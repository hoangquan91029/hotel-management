import { Temporal } from "@js-temporal/polyfill";

export class PricingError extends Error {}

export type RentalType = "HOURLY" | "DAILY" | "OVERNIGHT";
export interface Tariff {
  name: string;
  firstHour: number;
  subsequentHour: number;
  daily: number;
  overnight: number;
}
export interface PriceSnapshot extends Tariff {
  /** A physical room transfer starts an independent hourly cycle. */
  restartHourlyCycle?: boolean;
  planId?: string;
  roomCategory?: string;
  rentalType: RentalType;
  timezone: string;
  currency: string;
  hourlyGrace: number;
  overtimeGrace: number;
  overtimePrice: number;
  overnightCheckoutHour: number;
  policyVersion: number;
  planVersion: number;
  conversion?: {
    afterHours: number;
    rentalType: "DAILY" | "OVERNIGHT";
    tariff: Tariff;
  };
}
export function deadlineFor(
  checkIn: string | Date,
  type: RentalType,
  timezone: string,
  hour = 12,
): Date | null {
  const instant = Temporal.Instant.from(new Date(checkIn).toISOString());
  if (type === "HOURLY") return null;
  if (type === "DAILY")
    return new Date(instant.add({ hours: 24 }).epochMilliseconds);
  const local = instant
    .toZonedDateTimeISO(timezone)
    .add({ days: 1 })
    .with({ hour, minute: 0, second: 0, millisecond: 0 });
  return new Date(local.epochMilliseconds);
}
export function calculatePrice(
  snapshot: PriceSnapshot,
  checkIn: string | Date,
  checkOut: string | Date,
) {
  const elapsedMs = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  if (!Number.isFinite(elapsedMs) || elapsedMs < 0)
    throw new PricingError("Thời gian trả phải sau thời gian nhận phòng.");
  const elapsedMinutes = Math.floor(elapsedMs / 60000);
  const converted =
    snapshot.rentalType === "HOURLY" &&
    snapshot.conversion &&
    elapsedMinutes >= snapshot.conversion.afterHours * 60;
  const rentalType = converted
    ? snapshot.conversion!.rentalType
    : snapshot.rentalType;
  const tariff = converted ? snapshot.conversion!.tariff : snapshot;
  const deadline = deadlineFor(
    checkIn,
    rentalType,
    snapshot.timezone,
    snapshot.overnightCheckoutHour,
  );
  const billableHours =
    rentalType === "HOURLY"
      ? Math.max(1, Math.ceil((elapsedMinutes - snapshot.hourlyGrace) / 60))
      : 0;
  const overdueMinutes = deadline
    ? Math.max(
        0,
        Math.floor((new Date(checkOut).getTime() - deadline.getTime()) / 60000),
      )
    : 0;
  const overtimeHours = Math.max(
    0,
    Math.ceil((overdueMinutes - snapshot.overtimeGrace) / 60),
  );
  const base =
    rentalType === "HOURLY"
      ? tariff.firstHour
      : rentalType === "DAILY"
        ? tariff.daily
        : tariff.overnight;
  const hourlyFee =
    rentalType === "HOURLY" ? (billableHours - 1) * tariff.subsequentHour : 0;
  const overtimeFee = overtimeHours * snapshot.overtimePrice;
  const total = base + hourlyFee + overtimeFee;
  if (!Number.isSafeInteger(total) || total > 2147483647)
    throw new PricingError("Số tiền vượt giới hạn cho phép.");
  return {
    elapsedMinutes,
    billableHours,
    overdueMinutes,
    overtimeHours,
    base,
    hourlyFee,
    overtimeFee,
    total,
    deadline: deadline?.toISOString() ?? null,
    rentalType,
    converted: Boolean(converted),
    tariffName: tariff.name,
  };
}
export function pricingStatus(
  snapshot: PriceSnapshot,
  checkIn: Date | string,
  at = new Date(),
) {
  const price = calculatePrice(snapshot, checkIn, at);
  if (price.rentalType === "HOURLY") {
    const minuteInHour = price.elapsedMinutes % 60;
    if (price.elapsedMinutes >= 60 && minuteInHour <= snapshot.hourlyGrace)
      return "GRACE";
    return price.billableHours > 1 ? "OVERDUE" : "OCCUPIED";
  }
  if (price.overdueMinutes > snapshot.overtimeGrace) return "OVERDUE";
  if (price.deadline && at.getTime() >= new Date(price.deadline).getTime())
    return "GRACE";
  return "OCCUPIED";
}
export function localRange(from: string, to: string, timezone: string) {
  const start = Temporal.PlainDate.from(from)
    .toZonedDateTime(timezone)
    .toInstant();
  const end = Temporal.PlainDate.from(to)
    .add({ days: 1 })
    .toZonedDateTime(timezone)
    .toInstant();
  if (end.epochMilliseconds <= start.epochMilliseconds)
    throw new PricingError("Khoảng ngày không hợp lệ.");
  return {
    start: new Date(start.epochMilliseconds),
    end: new Date(end.epochMilliseconds),
  };
}

export interface PricingChange {
  startsAt: string | Date;
  snapshot: PriceSnapshot;
}
/** Manual changes retain hourly boundaries and close previous day/night blocks hourly. */
export function calculateStayPrice(
  initial: PriceSnapshot,
  checkIn: string | Date,
  at: string | Date,
  changes: PricingChange[] = [],
) {
  if (!changes.length)
    return {
      ...calculatePrice(initial, checkIn, at),
      status: pricingStatus(initial, checkIn, new Date(at)),
      segments: [] as PricingSegment[],
    };
  let current = initial;
  let start = new Date(checkIn);
  let hourlyOrigin = start;
  let billedHours = 0;
  let hourlyGrace = initial.hourlyGrace;
  const segments: PricingSegment[] = [];
  function hourly(end: Date) {
    const hourlySnapshot = {
      ...current,
      rentalType: "HOURLY" as const,
      hourlyGrace,
      conversion: undefined,
    };
    const result = calculatePrice(hourlySnapshot, hourlyOrigin, end);
    const hours = Math.max(0, result.billableHours - billedHours);
    const base = billedHours === 0 ? current.firstHour : 0;
    const hourlyFee =
      (billedHours === 0 ? hours - 1 : hours) * current.subsequentHour;
    return {
      ...result,
      base,
      hourlyFee,
      total: base + hourlyFee,
      billableHours: hours,
    };
  }
  for (const change of changes) {
    const end = new Date(change.startsAt);
    if (
      end.getTime() < start.getTime() ||
      end.getTime() > new Date(at).getTime()
    )
      throw new PricingError("Mốc đổi gói không hợp lệ.");
    if (current.rentalType !== "HOURLY") {
      hourlyOrigin = start;
      billedHours = 0;
      hourlyGrace = current.hourlyGrace;
    }
    const result = hourly(end);
    segments.push({
      ...result,
      elapsedMinutes: Math.floor((end.getTime() - start.getTime()) / 60000),
      checkIn: start.toISOString(),
      checkOut: end.toISOString(),
      name: current.name,
      reclassified: current.rentalType !== "HOURLY",
    });
    billedHours += result.billableHours;
    start = end;
    current = change.snapshot;
    if (current.rentalType !== "HOURLY" || current.restartHourlyCycle) {
      hourlyOrigin = end;
      billedHours = 0;
      hourlyGrace = current.hourlyGrace;
    }
  }
  const final =
    current.rentalType === "HOURLY"
      ? hourly(new Date(at))
      : calculatePrice({ ...current, conversion: undefined }, start, at);
  segments.push({
    ...final,
    elapsedMinutes: Math.floor(
      (new Date(at).getTime() - start.getTime()) / 60000,
    ),
    checkIn: start.toISOString(),
    checkOut: new Date(at).toISOString(),
    name: current.name,
    reclassified: false,
  });
  const total = segments.reduce((sum, segment) => sum + segment.total, 0);
  if (!Number.isSafeInteger(total) || total > 2147483647)
    throw new PricingError("Số tiền vượt giới hạn cho phép.");
  return {
    ...final,
    total,
    base: segments.reduce((sum, s) => sum + s.base, 0),
    hourlyFee: segments.reduce((sum, s) => sum + s.hourlyFee, 0),
    overtimeFee: segments.reduce((sum, s) => sum + s.overtimeFee, 0),
    billableHours: segments.reduce((sum, s) => sum + s.billableHours, 0),
    elapsedMinutes: Math.floor(
      (new Date(at).getTime() - new Date(checkIn).getTime()) / 60000,
    ),
    status: pricingStatus(
      { ...current, hourlyGrace, conversion: undefined },
      current.rentalType === "HOURLY" ? hourlyOrigin : start,
      new Date(at),
    ),
    segments,
  };
}
export type PricingSegment = ReturnType<typeof calculatePrice> & {
  checkIn: string;
  checkOut: string;
  name: string;
  reclassified: boolean;
};
