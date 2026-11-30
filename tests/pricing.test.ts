import { describe, it, expect } from "vitest";
import {
  calculatePrice,
  calculateStayPrice,
  deadlineFor,
  pricingStatus,
  type PriceSnapshot,
} from "../src/domain/pricing/engine";
const base: PriceSnapshot = {
  name: "Lạnh",
  firstHour: 60000,
  subsequentHour: 20000,
  daily: 250000,
  overnight: 200000,
  rentalType: "HOURLY",
  timezone: "Asia/Ho_Chi_Minh",
  currency: "VND",
  hourlyGrace: 10,
  overtimeGrace: 30,
  overtimePrice: 20000,
  overnightCheckoutHour: 12,
  policyVersion: 1,
  planVersion: 1,
};
const start = "2026-11-30T08:00:00+07:00";
const after = (minutes: number) =>
  new Date(new Date(start).getTime() + minutes * 60000);
describe("Server pricing boundaries", () => {
  it.each([
    [0, 60000],
    [60, 60000],
    [70, 60000],
    [71, 80000],
    [130, 80000],
    [131, 100000],
    [191, 120000],
  ])("hourly %i minutes = %i", (m, total) =>
    expect(calculatePrice(base, start, after(m)).total).toBe(total),
  );
  it("floors seconds to completed minutes", () =>
    expect(
      calculatePrice(base, start, new Date(after(70).getTime() + 59999)).total,
    ).toBe(60000));
  it("rejects negative and invalid durations", () => {
    expect(() => calculatePrice(base, start, after(-1))).toThrow();
    expect(() => calculatePrice(base, start, "invalid")).toThrow();
  });
  const tariffs = [
    ["Lạnh", 60000, 20000, 250000, 200000],
    ["Quạt", 50000, 10000, 200000, 150000],
    ["Đôi lớn", 80000, 20000, 350000, 300000],
    ["Đôi nhỏ", 80000, 20000, 300000, 250000],
    ["P04 · Lạnh", 60000, 20000, 150000, 100000],
    ["P04 · Quạt", 50000, 10000, 150000, 100000],
  ] as const;
  for (const [name, firstHour, subsequentHour, daily, overnight] of tariffs) {
    const snapshot = {
      ...base,
      name,
      firstHour,
      subsequentHour,
      daily,
      overnight,
    };
    it.each(["HOURLY", "DAILY", "OVERNIGHT"] as const)(
      `${name} supports %s`,
      (type) => {
        const s = { ...snapshot, rentalType: type };
        expect(calculatePrice(s, start, start).total).toBe(
          type === "HOURLY" ? firstHour : type === "DAILY" ? daily : overnight,
        );
      },
    );
    it.each(["DAILY", "OVERNIGHT"] as const)(
      `${name} overtime 20,000 in %s`,
      (type) => {
        const s = { ...snapshot, rentalType: type };
        const deadline = deadlineFor(start, type, s.timezone)!;
        for (const [minutes, fee] of [
          [0, 0],
          [30, 0],
          [31, 20000],
          [90, 20000],
          [91, 40000],
          [151, 60000],
        ])
          expect(
            calculatePrice(
              s,
              start,
              new Date(deadline.getTime() + minutes * 60000),
            ).total,
          ).toBe((type === "DAILY" ? daily : overnight) + fee);
      },
    );
  }
  it("daily deadline is exactly 24 hours", () =>
    expect(
      deadlineFor(
        "2026-11-30T05:00:00+07:00",
        "DAILY",
        base.timezone,
      )?.toISOString(),
    ).toBe("2026-11-30T22:00:00.000Z"));
  it("overnight deadline is next calendar noon", () =>
    expect(deadlineFor(start, "OVERNIGHT", base.timezone)?.toISOString()).toBe(
      "2026-12-01T05:00:00.000Z",
    ));
  it("overnight timezone handles DST", () =>
    expect(
      deadlineFor(
        "2026-10-31T23:00:00-04:00",
        "OVERNIGHT",
        "America/New_York",
      )?.toISOString(),
    ).toBe("2026-11-01T17:00:00.000Z"));
  it("daily across DST remains 24 elapsed hours", () => {
    const from = "2026-10-31T12:00:00-04:00";
    expect(
      deadlineFor(from, "DAILY", "America/New_York")!.getTime() -
        new Date(from).getTime(),
    ).toBe(86400000);
  });
  it("conversion applies at exact threshold from original check-in", () => {
    const s = {
      ...base,
      conversion: {
        afterHours: 6,
        rentalType: "DAILY" as const,
        tariff: { ...base, daily: 200000 },
      },
    };
    expect(calculatePrice(s, start, after(359)).converted).toBe(false);
    expect(calculatePrice(s, start, after(360)).total).toBe(200000);
    expect(calculatePrice(s, start, after(1471)).total).toBe(220000);
  });
  it("hourly statuses follow billing boundaries", () => {
    expect(pricingStatus(base, start, after(70))).toBe("GRACE");
    expect(pricingStatus(base, start, after(71))).toBe("OVERDUE");
    expect(pricingStatus(base, start, after(120))).toBe("GRACE");
  });
});

describe("Manual tariff changes", () => {
  const fan = {
    ...base,
    name: "Quạt",
    planId: "fan",
    firstHour: 50000,
    subsequentHour: 10000,
    daily: 200000,
    overnight: 150000,
  };
  const ac = { ...base, planId: "ac" };
  it("charges fan first hour and AC next hour without restarting first hour", () => {
    const price = calculateStayPrice(fan, start, after(120), [
      { startsAt: after(60), snapshot: ac },
    ]);
    expect(price.total).toBe(70000);
    expect(price.segments.map((s) => s.total)).toEqual([50000, 20000]);
  });
  it("keeps original grace and billed hours when switching mid-hour", () => {
    expect(
      calculateStayPrice(fan, start, after(70), [
        { startsAt: after(30), snapshot: ac },
      ]).total,
    ).toBe(50000);
    expect(
      calculateStayPrice(fan, start, after(71), [
        { startsAt: after(30), snapshot: ac },
      ]).total,
    ).toBe(70000);
    expect(
      calculateStayPrice(fan, start, after(131), [
        { startsAt: after(71), snapshot: ac },
      ]).total,
    ).toBe(80000);
  });
  it("keeps the existing hourly grace even when the next plan has a changed policy", () => {
    expect(
      calculateStayPrice(fan, start, after(70), [
        { startsAt: after(60), snapshot: { ...ac, hourlyGrace: 0 } },
      ]).total,
    ).toBe(50000);
    expect(
      calculateStayPrice(fan, start, after(71), [
        { startsAt: after(60), snapshot: { ...ac, hourlyGrace: 0 } },
      ]).total,
    ).toBe(70000);
  });
  it("handles multiple switches and retains historical tariff snapshots", () => {
    const price = calculateStayPrice(fan, start, after(191), [
      { startsAt: after(60), snapshot: ac },
      { startsAt: after(131), snapshot: fan },
    ]);
    expect(price.total).toBe(100000); // Fan 50k, two AC subsequent hours 40k, fan subsequent 10k.
  });
  it.each(["DAILY", "OVERNIGHT"] as const)(
    "closes an old %s block hourly before starting a new daily block",
    (oldType) => {
      const price = calculateStayPrice(
        { ...fan, rentalType: oldType },
        start,
        after(180),
        [{ startsAt: after(120), snapshot: { ...ac, rentalType: "DAILY" } }],
      );
      expect(price.total).toBe(310000); // old fan 2h=60k + new AC daily=250k
      expect(price.segments[0].reclassified).toBe(true);
      expect(price.deadline).toBe(
        new Date(after(120).getTime() + 86400000).toISOString(),
      );
    },
  );
  it("starts new overnight deadline from change date in hotel timezone", () => {
    const price = calculateStayPrice(fan, start, after(180), [
      { startsAt: after(120), snapshot: { ...ac, rentalType: "OVERNIGHT" } },
    ]);
    expect(price.total).toBe(260000);
    expect(price.deadline).toBe("2026-12-01T05:00:00.000Z");
  });
  it("continues hourly billing after reclassifying a daily stay", () => {
    expect(
      calculateStayPrice({ ...fan, rentalType: "DAILY" }, start, after(180), [
        { startsAt: after(120), snapshot: ac },
      ]).total,
    ).toBe(80000);
  });
  it("settles the previous room and starts a new hourly cycle only for a room move", () => {
    const price = calculateStayPrice(fan, start, after(120), [
      { startsAt: after(60), snapshot: { ...ac, restartHourlyCycle: true } },
    ]);
    expect(price.segments.map((s) => s.total)).toEqual([50000, 60000]);
    expect(price.total).toBe(110000);
    // A later tariff change within the new room retains its hourly boundary.
    const later = calculateStayPrice(fan, start, after(180), [
      { startsAt: after(60), snapshot: { ...ac, restartHourlyCycle: true } },
      { startsAt: after(120), snapshot: fan },
    ]);
    expect(later.total).toBe(120000);
  });
  it("rejects future or reverse change times", () => {
    expect(() =>
      calculateStayPrice(fan, start, after(120), [
        { startsAt: after(121), snapshot: ac },
      ]),
    ).toThrow();
    expect(() =>
      calculateStayPrice(fan, start, after(120), [
        { startsAt: after(60), snapshot: ac },
        { startsAt: after(59), snapshot: fan },
      ]),
    ).toThrow();
  });
});
