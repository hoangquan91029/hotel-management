import { Prisma } from "../generated/prisma/client";
import { db, type Transaction } from "./db";
import {
  AppError,
  type Context,
  digest,
  encrypt,
  lookupHash,
  hashPassword,
} from "./security";
import {
  zRoomStatus,
  pricingChangeInput,
  chargeInput,
  extendStayInput,
  checkInInput,
  checkoutInput,
  guestInput,
  paymentInput,
} from "./validation";
import { lockRoom } from "./repositories";
import {
  calculateStayPrice,
  type PricingChange,
  deadlineFor,
  localRange,
  type PriceSnapshot,
  type RentalType,
} from "../domain/pricing/engine";
import { Temporal } from "@js-temporal/polyfill";

export async function audit(
  tx: Transaction,
  ctx: Context,
  action: string,
  entityId: string,
) {
  await tx.auditLog.create({
    data: { hotelId: ctx.hotelId, userId: ctx.user.id, action, entityId },
  });
}
export async function snapshotFor(
  tx: Transaction,
  ctx: Context,
  roomId: string,
  planId: string,
  rentalType: RentalType,
) {
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${ctx.hotelId + ":configuration"}, 0))`;
  const hotel = await tx.hotel.findUniqueOrThrow({
    where: { id: ctx.hotelId },
  });
  const room = await lockRoom(tx, ctx.hotelId, roomId);
  const plan = room.category.plans.find((p) => p.planId === planId)?.plan;
  if (
    !room.active ||
    !room.floor.active ||
    !room.category.active ||
    room.operationalStatus !== "READY" ||
    !plan?.active
  )
    throw new AppError(409, "Phòng hoặc gói giá hiện không khả dụng.");
  const enabled =
    rentalType === "HOURLY"
      ? plan.hourlyEnabled
      : rentalType === "DAILY"
        ? plan.dailyEnabled
        : plan.overnightEnabled;
  if (!enabled) throw new AppError(400, "Gói giá không hỗ trợ loại thuê này.");
  const policy = await tx.rentalPolicy.findFirstOrThrow({
    where: { hotelId: ctx.hotelId },
    orderBy: { version: "desc" },
  });
  const custom = room.customPrices as Record<
    string,
    {
      firstHour: number;
      subsequentHour: number;
      daily: number;
      overnight: number;
    }
  > | null;
  const snapshot: PriceSnapshot = {
    planId: plan.id,
    roomCategory: room.category.name,
    name: plan.name,
    firstHour: plan.firstHour,
    subsequentHour: plan.subsequentHour,
    daily: plan.daily,
    overnight: plan.overnight,
    ...custom?.[plan.id],
    rentalType,
    timezone: hotel.timezone,
    currency: hotel.currency,
    hourlyGrace: policy.hourlyGrace,
    overtimeGrace: policy.overtimeGrace,
    overtimePrice: policy.overtimePrice,
    overnightCheckoutHour: policy.overnightCheckoutHour,
    policyVersion: policy.version,
    planVersion: plan.version,
  };
  if (
    policy.conversionAfterHours &&
    policy.conversionPlanId &&
    policy.conversionRentalType
  ) {
    const target = room.category.plans.find(
      (p) => p.planId === policy.conversionPlanId,
    )?.plan;
    if (target?.active)
      snapshot.conversion = {
        afterHours: policy.conversionAfterHours,
        rentalType: policy.conversionRentalType as "DAILY" | "OVERNIGHT",
        tariff: {
          name: target.name,
          firstHour: target.firstHour,
          subsequentHour: target.subsequentHour,
          daily: target.daily,
          overnight: target.overnight,
          ...custom?.[target.id],
        },
      };
  }
  return { room, snapshot };
}
export async function idempotent(
  ctx: Context,
  key: string,
  operation: string,
  payload: unknown,
  work: (tx: Transaction) => Promise<unknown>,
) {
  if (!/^[\w-]{8,100}$/.test(key))
    throw new AppError(400, "Cần Idempotency-Key hợp lệ.");
  const hash = digest(JSON.stringify(payload));
  const execute = async () =>
    db.$transaction(
      async (tx) => {
        // Serialize retries of the same operation across processes and connections.
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${ctx.hotelId + ":" + key}, 0))`;
        const previous = await tx.idempotency.findUnique({
          where: { hotelId_key: { hotelId: ctx.hotelId, key } },
        });
        if (previous) {
          if (previous.operation !== operation || previous.requestHash !== hash)
            throw new AppError(409, "Khóa gửi lặp đã dùng cho nội dung khác.");
          return previous.response;
        }
        const result = await work(tx);
        const response = JSON.parse(JSON.stringify(result));
        await tx.idempotency.create({
          data: {
            hotelId: ctx.hotelId,
            key,
            operation,
            requestHash: hash,
            response,
          },
        });
        return response;
      },
      { timeout: 15000 },
    );
  return execute();
}
export async function saveCustomer(
  tx: Transaction,
  hotelId: string,
  input: unknown,
) {
  if (
    typeof input === "object" &&
    input &&
    "id" in input &&
    typeof input.id === "string"
  ) {
    await tx.$queryRaw`SELECT id FROM "Customer" WHERE id=${input.id} AND "hotelId"=${hotelId} FOR UPDATE`;
    const customer = await tx.customer.findFirst({
      where: { id: input.id, hotelId, deletedAt: null },
    });
    if (!customer) throw new AppError(404, "Không tìm thấy khách.");
    return customer;
  }
  const data = guestInput.parse(input);
  const identityHash = lookupHash(hotelId, data.identity);
  const existing = await tx.customer.upsert({
    where: { hotelId_identityHash: { hotelId, identityHash } },
    update: {},
    create: {
      hotelId,
      name: data.name,
      identityHash,
      identityEncrypted: encrypt(data.identity),
      phoneEncrypted: data.phone ? encrypt(data.phone) : null,
      phoneHash: data.phone ? lookupHash(hotelId, data.phone) : null,
      birthDate: data.birthDate,
      notes: data.notes,
    },
  });
  if (existing.deletedAt)
    return tx.customer.update({
      where: { id: existing.id },
      data: {
        deletedAt: null,
        name: data.name,
        identityEncrypted: encrypt(data.identity),
        phoneEncrypted: data.phone ? encrypt(data.phone) : null,
        phoneHash: data.phone ? lookupHash(hotelId, data.phone) : null,
        birthDate: data.birthDate,
        notes: data.notes,
      },
    });
  return existing;
}
export async function checkIn(ctx: Context, input: unknown, key: string) {
  const data = checkInInput.parse(input);
  return idempotent(ctx, key, "check-in", data, async (tx) => {
    const { room, snapshot } = await snapshotFor(
      tx,
      ctx,
      data.roomId,
      data.planId,
      data.rentalType,
    );
    if (
      await tx.stay.findFirst({
        where: { hotelId: ctx.hotelId, roomId: room.id, status: "ACTIVE" },
      })
    )
      throw new AppError(409, "Phòng vừa được nhận bởi lễ tân khác.");
    if (data.guests.length > room.capacity)
      throw new AppError(400, "Số khách vượt sức chứa của phòng.");
    const now = new Date();
    if (data.plannedCheckout && new Date(data.plannedCheckout) < now)
      throw new AppError(400, "Giờ trả dự kiến phải sau giờ nhận.");
    const customers = [];
    for (const guest of data.guests)
      customers.push(await saveCustomer(tx, ctx.hotelId, guest));
    if (new Set(customers.map((c) => c.id)).size !== customers.length)
      throw new AppError(400, "Danh sách khách bị trùng.");
    const stay = await tx.stay.create({
      data: {
        hotelId: ctx.hotelId,
        roomId: room.id,
        rentalType: data.rentalType,
        checkIn: now,
        deadline: deadlineFor(
          now,
          data.rentalType,
          snapshot.timezone,
          snapshot.overnightCheckoutHour,
        ),
        plannedCheckout: data.plannedCheckout,
        createdBy: ctx.user.name,
        guests: {
          create: customers.map((c, i) => ({
            customerId: c.id,
            primary: i === 0,
          })),
        },
        snapshot: {
          create: { data: snapshot as unknown as Prisma.InputJsonValue },
        },
      },
    });
    await tx.customer.updateMany({
      where: { hotelId: ctx.hotelId, id: { in: customers.map((c) => c.id) } },
      data: { lastVisit: now },
    });
    await audit(tx, ctx, "CHECK_IN", stay.id);
    return stay;
  });
}
export async function checkout(
  ctx: Context,
  stayId: string,
  input: unknown,
  key: string,
) {
  const data = checkoutInput.parse(input);
  if (
    data.discount &&
    ctx.member.role !== "OWNER" &&
    !ctx.member.permissions.includes("discount")
  )
    throw new AppError(403, "Bạn không có quyền giảm giá.");
  return idempotent(ctx, key, `checkout:${stayId}`, data, async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;
    const stay = await tx.stay.findFirst({
      where: { id: stayId, hotelId: ctx.hotelId },
      include: {
        snapshot: true,
        pricingChanges: { orderBy: { startsAt: "asc" } },
        charges: { where: { voidedAt: null } },
      },
    });
    if (!stay) throw new AppError(404, "Không tìm thấy lượt ở.");
    const existing = await tx.invoice.findFirst({
      where: { stayId, hotelId: ctx.hotelId },
      include: { payments: true },
    });
    if (existing) return existing;
    const room = await lockRoom(tx, ctx.hotelId, stay.roomId);
    const now = new Date();
    const snapshot = stay.snapshot!.data as unknown as PriceSnapshot;
    const detail = calculateStayPrice(
      snapshot,
      stay.checkIn,
      now,
      stay.pricingChanges.map((c) => ({
        startsAt: c.startsAt,
        snapshot: c.snapshot as unknown as PriceSnapshot,
      })),
    );
    const invoiceExtras = [...stay.charges, ...data.extras];
    const extraTotal = invoiceExtras.reduce(
      (sum, item) => sum + item.amount,
      0,
    );
    const total = detail.total + extraTotal - data.discount;
    if (!Number.isSafeInteger(total) || total < 0 || total > 2147483647)
      throw new AppError(400, "Tổng tiền hoặc giảm giá không hợp lệ.");
    const paid = data.paymentAmount ?? total;
    // Read current debt settings under the transaction.
    const hotel = await tx.hotel.update({
      where: { id: ctx.hotelId },
      data: { invoiceSequence: { increment: 1 } },
    });
    if (paid > total || (!hotel.allowDebt && paid !== total))
      throw new AppError(400, "Cần thu đủ tiền theo chính sách khách sạn.");
    const number = `HY-${hotel.invoiceSequence.toString().padStart(6, "0")}`;
    const invoice = await tx.invoice.create({
      data: {
        hotelId: ctx.hotelId,
        stayId,
        number,
        total,
        discount: data.discount,
        issuedBy: ctx.user.name,
        hotelSnapshot: {
          name: hotel.name,
          address: hotel.address,
          phone: hotel.phone,
          currency: snapshot.currency,
          timezone: snapshot.timezone,
          roomName: room.name,
        },
        detail: detail as unknown as Prisma.InputJsonValue,
        items: {
          create: [
            ...(detail.segments.length
              ? detail.segments.map((segment, index) => ({
                  description: `Chặng ${index + 1} · ${segment.name} · ${{ HOURLY: "Theo giờ", DAILY: "Theo ngày", OVERNIGHT: "Qua đêm" }[segment.rentalType]}${segment.reclassified ? " (chốt theo giờ)" : ""} · ${new Date(segment.checkIn).toLocaleString("vi-VN", { timeZone: snapshot.timezone, hour12: false })} - ${new Date(segment.checkOut).toLocaleString("vi-VN", { timeZone: snapshot.timezone, hour12: false })}`,
                  amount: segment.total,
                }))
              : [
                  {
                    description: `Tiền phòng · ${detail.tariffName}`,
                    amount: detail.base,
                  },
                  { description: "Giờ tiếp theo", amount: detail.hourlyFee },
                  {
                    description: "Phụ thu quá giờ",
                    amount: detail.overtimeFee,
                  },
                ]),
            ...invoiceExtras.map(({ description, amount }) => ({
              description,
              amount,
            })),
            { description: "Giảm giá", amount: -data.discount },
          ].map((item) => ({ ...item })),
        },
        payments: {
          create: paid
            ? [
                {
                  amount: paid,
                  method: data.paymentMethod,
                  recordedBy: ctx.user.name,
                },
              ]
            : [],
        },
      },
      include: { payments: true, items: true },
    });
    await tx.stay.update({
      where: { id: stayId },
      data: { status: "CHECKED_OUT", checkOut: now },
    });
    await tx.room.update({
      where: { id: stay.roomId },
      data: {
        operationalStatus: "CLEANING",
      },
    });
    await audit(tx, ctx, "CHECK_OUT", invoice.id);
    return invoice;
  });
}
export async function recordPayment(
  ctx: Context,
  invoiceId: string,
  input: unknown,
  key: string,
) {
  const data = paymentInput.parse(input);
  return idempotent(ctx, key, `payment:${invoiceId}`, data, async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Invoice" WHERE id=${invoiceId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;
    const invoice = await tx.invoice.findFirst({
      where: { id: invoiceId, hotelId: ctx.hotelId },
      include: { payments: true },
    });
    if (!invoice) throw new AppError(404, "Không tìm thấy hóa đơn.");
    const remaining =
      invoice.total - invoice.payments.reduce((sum, p) => sum + p.amount, 0);
    if (data.amount > remaining)
      throw new AppError(400, "Số tiền vượt công nợ.");
    const payment = await tx.payment.create({
      data: {
        hotelId: ctx.hotelId,
        invoiceId,
        ...data,
        recordedBy: ctx.user.name,
      },
    });
    await audit(tx, ctx, "PAYMENT", payment.id);
    return payment;
  });
}
export async function roomDashboard(ctx: Context) {
  const rows = await db.room.findMany({
    where: { hotelId: ctx.hotelId },
    include: {
      floor: true,
      category: true,
      facilities: { include: { facility: true } },
      stays: {
        where: { status: "ACTIVE" },
        include: {
          snapshot: true,
          charges: { where: { voidedAt: null }, orderBy: { createdAt: "asc" } },
          pricingChanges: { orderBy: { startsAt: "asc" } },
          guests: {
            include: { customer: { select: { id: true, name: true } } },
          },
        },
      },
    },
    orderBy: { name: "asc" },
  });
  const now = new Date();
  return rows.map((room) => {
    const stay = room.stays[0];
    const snapshot = stay?.snapshot?.data as unknown as PriceSnapshot;
    const roomPrice = stay
      ? calculateStayPrice(
          snapshot,
          stay.checkIn,
          now,
          stay.pricingChanges.map((c) => ({
            startsAt: c.startsAt,
            snapshot: c.snapshot as unknown as PriceSnapshot,
          })),
        )
      : null;
    const extrasTotal =
      stay?.charges.reduce((sum, charge) => sum + charge.amount, 0) ?? 0;
    return {
      ...room,
      stays: undefined,
      stay: stay
        ? {
            ...stay,
            currentSnapshot: stay.pricingChanges.at(-1)?.snapshot ?? snapshot,
          }
        : null,
      estimate: roomPrice
        ? {
            ...roomPrice,
            roomTotal: roomPrice.total,
            extrasTotal,
            total: roomPrice.total + extrasTotal,
          }
        : null,
      status: stay
        ? roomPrice!.status
        : !room.active
          ? "INACTIVE"
          : room.operationalStatus === "READY"
            ? "AVAILABLE"
            : room.operationalStatus,
    };
  });
}
export async function reports(
  ctx: Context,
  from: string,
  to: string,
  filters: {
    roomId?: string;
    categoryId?: string;
    rentalType?: string;
    method?: string;
  } = {},
) {
  const { start, end } = localRange(from, to, ctx.hotel.timezone);
  const stayWhere = {
    hotelId: ctx.hotelId,
    ...(filters.roomId ? { roomId: filters.roomId } : {}),
    ...(filters.categoryId ? { room: { categoryId: filters.categoryId } } : {}),
    ...(filters.rentalType ? { rentalType: filters.rentalType } : {}),
  };
  const payments = await db.payment.findMany({
    where: {
      hotelId: ctx.hotelId,
      createdAt: { gte: start, lt: end },
      ...(filters.method ? { method: filters.method } : {}),
      invoice: { stay: stayWhere },
    },
    include: {
      invoice: {
        include: {
          stay: { include: { room: { include: { category: true } } } },
        },
      },
    },
  });
  const invoices = await db.invoice.findMany({
    where: {
      hotelId: ctx.hotelId,
      createdAt: { gte: start, lt: end },
      stay: stayWhere,
    },
    include: { payments: true },
  });
  const stays = await db.stay.findMany({
    where: {
      hotelId: ctx.hotelId,
      ...(filters.rentalType ? { rentalType: filters.rentalType } : {}),
      checkIn: { lt: end },
      OR: [{ checkOut: null }, { checkOut: { gt: start } }],
    },
    include: {
      room: true,
      moves: {
        orderBy: { startsAt: "asc" },
        include: { fromRoom: true, toRoom: true },
      },
    },
  });
  const phases = stays
    .flatMap((stay) => {
      let room = stay.moves[0]?.fromRoom ?? stay.room;
      let entered = stay.checkIn;
      const parts = [];
      for (const move of stay.moves) {
        parts.push({
          room,
          entered,
          left: move.startsAt,
          first: entered.getTime() === stay.checkIn.getTime(),
          last: false,
        });
        room = move.toRoom;
        entered = move.startsAt;
      }
      parts.push({
        room,
        entered,
        left: stay.checkOut,
        first: stay.moves.length === 0,
        last: true,
      });
      return parts;
    })
    .filter(
      (phase) =>
        (!filters.roomId || phase.room.id === filters.roomId) &&
        (!filters.categoryId || phase.room.categoryId === filters.categoryId),
    );
  const availability = await db.roomAvailability.findMany({
    where: {
      hotelId: ctx.hotelId,
      startedAt: { lt: end },
      OR: [{ endedAt: null }, { endedAt: { gt: start } }],
      ...(filters.roomId ? { roomId: filters.roomId } : {}),
      ...(filters.categoryId
        ? { room: { categoryId: filters.categoryId } }
        : {}),
    },
  });
  const occupiedMs = phases.reduce(
    (sum, phase) =>
      sum +
      Math.max(
        0,
        Math.min(
          phase.left?.getTime() ?? Date.now(),
          end.getTime(),
          Date.now(),
        ) - Math.max(phase.entered.getTime(), start.getTime()),
      ),
    0,
  );
  const daily: Record<string, number> = {};
  const roomRevenue: Record<string, number> = {};
  const rentalTypes: Record<string, number> = {};
  for (const payment of payments) {
    const date = Temporal.Instant.from(payment.createdAt.toISOString())
      .toZonedDateTimeISO(ctx.hotel.timezone)
      .toPlainDate()
      .toString();
    daily[date] = (daily[date] ?? 0) + payment.amount;
    const room = payment.invoice.stay.room.name;
    roomRevenue[room] = (roomRevenue[room] ?? 0) + payment.amount;
    const type = payment.invoice.stay.rentalType;
    rentalTypes[type] = (rentalTypes[type] ?? 0) + payment.amount;
  }
  const denominator = availability.reduce(
    (sum, interval) =>
      sum +
      Math.max(
        0,
        Math.min(
          interval.endedAt?.getTime() ?? Date.now(),
          end.getTime(),
          Date.now(),
        ) - Math.max(interval.startedAt.getTime(), start.getTime()),
      ),
    0,
  );
  return {
    collected: payments.reduce((sum, p) => sum + p.amount, 0),
    outstanding: invoices.reduce(
      (sum, i) => sum + i.total - i.payments.reduce((n, p) => n + p.amount, 0),
      0,
    ),
    occupancy: denominator
      ? Math.min(100, (occupiedMs / denominator) * 100)
      : 0,
    checkIns: phases.filter(
      (p) => p.first && p.entered >= start && p.entered < end,
    ).length,
    checkOuts: phases.filter(
      (p) => p.last && p.left && p.left >= start && p.left < end,
    ).length,
    daily: Object.entries(daily)
      .sort()
      .map(([date, revenue]) => ({ date, revenue })),
    roomRevenue,
    rentalTypes,
    payments: payments.map((p) => ({
      id: p.id,
      amount: p.amount,
      method: p.method,
      createdAt: p.createdAt,
      invoice: p.invoice.number,
      room: p.invoice.stay.room.name,
    })),
  };
}
export async function initializeHotel(
  tx: Transaction,
  name: string,
  userId: string,
  withRooms = false,
) {
  const hotel = await tx.hotel.create({
    data: {
      name,
      memberships: { create: { userId, role: "OWNER" } },
      policies: { create: {} },
    },
  });
  const categories: Record<string, string> = {};
  for (const category of ["Phòng thường", "Đôi lớn", "Đôi nhỏ", "P04"])
    categories[category] = (
      await tx.roomCategory.create({
        data: { hotelId: hotel.id, name: category },
      })
    ).id;
  const definitions = [
    ["Lạnh", 60000, 20000, 250000, 200000, ["Phòng thường"]],
    ["Quạt", 50000, 10000, 200000, 150000, ["Phòng thường"]],
    ["Đôi lớn", 80000, 20000, 350000, 300000, ["Đôi lớn"]],
    ["Đôi nhỏ", 80000, 20000, 300000, 250000, ["Đôi nhỏ"]],
    ["P04 · Lạnh", 60000, 20000, 150000, 100000, ["P04"]],
    ["P04 · Quạt", 50000, 10000, 150000, 100000, ["P04"]],
  ] as const;
  for (const [
    plan,
    firstHour,
    subsequentHour,
    daily,
    overnight,
    eligible,
  ] of definitions)
    await tx.pricingPlan.create({
      data: {
        hotelId: hotel.id,
        name: plan,
        firstHour,
        subsequentHour,
        daily,
        overnight,
        categories: {
          create: eligible.map((c) => ({ categoryId: categories[c] })),
        },
      },
    });
  const ac = await tx.facility.create({
    data: { hotelId: hotel.id, name: "Máy lạnh" },
  });
  const fan = await tx.facility.create({
    data: { hotelId: hotel.id, name: "Quạt" },
  });
  if (withRooms)
    for (let floorNumber = 1; floorNumber <= 3; floorNumber++) {
      const floor = await tx.floor.create({
        data: {
          hotelId: hotel.id,
          name: `Tầng ${floorNumber}`,
          sortOrder: floorNumber,
        },
      });
      for (let roomNumber = 1; roomNumber <= 8; roomNumber++) {
        const category =
          roomNumber === 1
            ? "Đôi lớn"
            : roomNumber === 8
              ? "Đôi nhỏ"
              : roomNumber === 4
                ? "P04"
                : "Phòng thường";
        await tx.room.create({
          data: {
            hotelId: hotel.id,
            floorId: floor.id,
            categoryId: categories[category],
            name: `${floorNumber}0${roomNumber}`,
            capacity: category.startsWith("Đôi") ? 4 : 2,
            facilities: {
              create: [ac.id, fan.id].map((facilityId) => ({ facilityId })),
            },
          },
        });
      }
    }
  return hotel;
}
export async function createOwner(
  email: string,
  name: string,
  password: string,
) {
  return db.user.create({
    data: {
      email: email.toLowerCase(),
      name,
      passwordHash: await hashPassword(password),
    },
  });
}

export async function addCharge(
  ctx: Context,
  stayId: string,
  input: unknown,
  key: string,
) {
  const data = chargeInput.parse(input);
  return idempotent(ctx, key, `charge:${stayId}`, data, async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;
    const stay = await tx.stay.findFirst({
      where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },
    });
    if (!stay)
      throw new AppError(409, "Lượt ở đã kết thúc hoặc không tồn tại.");
    const charge = await tx.stayCharge.create({
      data: { hotelId: ctx.hotelId, stayId, ...data, createdBy: ctx.user.name },
    });
    await audit(tx, ctx, "CHARGE_ADDED", charge.id);
    return charge;
  });
}
export async function voidCharge(
  ctx: Context,
  stayId: string,
  chargeId: string,
  key: string,
) {
  return idempotent(
    ctx,
    key,
    `void-charge:${stayId}:${chargeId}`,
    {},
    async (tx) => {
      await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;
      if (
        !(await tx.stay.findFirst({
          where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },
        }))
      )
        throw new AppError(409, "Chỉ được bỏ khoản khi khách còn đang ở.");
      const charge = await tx.stayCharge.findFirst({
        where: { id: chargeId, stayId, hotelId: ctx.hotelId },
      });
      if (!charge) throw new AppError(404, "Không tìm thấy khoản phát sinh.");
      await tx.stayCharge.updateMany({
        where: { id: chargeId, hotelId: ctx.hotelId, voidedAt: null },
        data: { voidedAt: new Date() },
      });
      await audit(tx, ctx, "CHARGE_VOIDED", chargeId);
      return { ok: true };
    },
  );
}

export async function changeStayPricing(
  ctx: Context,
  stayId: string,
  input: unknown,
  key: string,
  preview = false,
  targetRoomId?: string,
) {
  const data = pricingChangeInput.parse(input);
  const work = async (tx: Transaction) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${ctx.hotelId + ":configuration"}, 0))`;
    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;
    const stay = await tx.stay.findFirst({
      where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },
      include: {
        snapshot: true,
        pricingChanges: { orderBy: { startsAt: "asc" } },
      },
    });
    if (!stay)
      throw new AppError(409, "Lượt ở đã kết thúc hoặc không tồn tại.");
    if (targetRoomId) {
      if (targetRoomId === stay.roomId)
        throw new AppError(400, "Hãy chọn phòng khác.");
      for (const roomId of [stay.roomId, targetRoomId].sort())
        await lockRoom(tx, ctx.hotelId, roomId);
      const destination = await tx.room.findFirstOrThrow({
        where: { id: targetRoomId, hotelId: ctx.hotelId },
      });
      if (
        await tx.stay.count({
          where: {
            hotelId: ctx.hotelId,
            roomId: targetRoomId,
            status: "ACTIVE",
          },
        })
      )
        throw new AppError(409, "Phòng đích đã có khách.");
      const guests = await tx.stayGuest.count({
        where: { hotelId: ctx.hotelId, stayId },
      });
      if (destination.capacity < guests)
        throw new AppError(400, "Phòng đích không đủ sức chứa.");
    }
    const last = stay.pricingChanges.at(-1);
    if ((last?.id ?? null) !== data.expectedChangeId)
      throw new AppError(409, "Gói đã được đổi ở máy khác. Hãy tải lại phòng.");
    const initial = stay.snapshot!.data as unknown as PriceSnapshot;
    const current = (last?.snapshot ?? initial) as unknown as PriceSnapshot;
    if (
      !targetRoomId &&
      current.planId === data.planId &&
      current.rentalType === data.rentalType
    )
      throw new AppError(400, "Hãy chọn gói hoặc loại thuê mới.");
    const { snapshot } = await snapshotFor(
      tx,
      ctx,
      targetRoomId ?? stay.roomId,
      data.planId,
      data.rentalType,
    );
    snapshot.conversion = undefined;
    if (targetRoomId) snapshot.restartHourlyCycle = true;
    if (!targetRoomId && data.rentalType === "HOURLY")
      snapshot.hourlyGrace = current.hourlyGrace;
    const now = new Date();
    if (last && now <= last.startsAt)
      throw new AppError(409, "Hãy thử lại sau một lát.");
    const changes: PricingChange[] = stay.pricingChanges.map((c) => ({
      startsAt: c.startsAt,
      snapshot: c.snapshot as unknown as PriceSnapshot,
    }));
    const before = calculateStayPrice(initial, stay.checkIn, now, changes);
    const after = calculateStayPrice(initial, stay.checkIn, now, [
      ...changes,
      { startsAt: now, snapshot },
    ]);
    if (preview)
      return {
        startsAt: now,
        before,
        after,
        snapshot,
        expectedChangeId: last?.id ?? null,
      };
    const saved = await tx.stayPricingChange.create({
      data: {
        hotelId: ctx.hotelId,
        stayId,
        startsAt: now,
        snapshot: JSON.parse(JSON.stringify(snapshot)),
        changedBy: ctx.user.name,
      },
    });
    await tx.stay.update({
      where: { id: stayId },
      data: {
        ...(targetRoomId ? { roomId: targetRoomId } : {}),
        rentalType: data.rentalType,
        deadline: deadlineFor(
          now,
          data.rentalType,
          snapshot.timezone,
          snapshot.overnightCheckoutHour,
        ),
      },
    });
    if (targetRoomId) {
      await tx.roomMove.create({
        data: {
          hotelId: ctx.hotelId,
          stayId,
          fromRoomId: stay.roomId,
          toRoomId: targetRoomId,
          startsAt: now,
          movedBy: ctx.user.name,
        },
      });
      const hotel = await tx.hotel.findUniqueOrThrow({
        where: { id: ctx.hotelId },
      });
      await tx.room.update({
        where: { id: stay.roomId },
        data: {
          operationalStatus: hotel.cleaningRequired ? "CLEANING" : "READY",
        },
      });
      await audit(tx, ctx, "ROOM_MOVED", stayId);
    }
    await audit(tx, ctx, "STAY_PRICING_CHANGED", saved.id);
    return { id: saved.id, startsAt: now, after };
  };
  return preview
    ? db.$transaction(work)
    : idempotent(
        ctx,
        key,
        targetRoomId ? `move-room:${stayId}` : `change-pricing:${stayId}`,
        targetRoomId ? { ...data, roomId: targetRoomId } : data,
        work,
      );
}
export async function deleteCustomer(
  ctx: Context,
  customerId: string,
  key: string,
) {
  return idempotent(
    ctx,
    key,
    `delete-customer:${customerId}`,
    {},
    async (tx) => {
      await tx.$queryRaw`SELECT id FROM "Customer" WHERE id=${customerId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;
      const customer = await tx.customer.findFirst({
        where: { id: customerId, hotelId: ctx.hotelId, deletedAt: null },
      });
      if (!customer) throw new AppError(404, "Không tìm thấy khách.");
      const hasHistory = await tx.stayGuest.count({
        where: { hotelId: ctx.hotelId, customerId },
      });
      if (hasHistory)
        await tx.customer.update({
          where: { id: customerId },
          data: { deletedAt: new Date() },
        });
      else await tx.customer.delete({ where: { id: customerId } });
      await audit(
        tx,
        ctx,
        hasHistory ? "CUSTOMER_ARCHIVED" : "CUSTOMER_DELETED",
        customerId,
      );
      return { id: customerId, archived: Boolean(hasHistory) };
    },
  );
}

export async function extendStay(
  ctx: Context,
  stayId: string,
  input: unknown,
  key: string,
) {
  const data = extendStayInput.parse(input);
  return idempotent(ctx, key, `extend-stay:${stayId}`, data, async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;
    const stay = await tx.stay.findFirst({
      where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },
    });
    if (!stay)
      throw new AppError(409, "Lượt ở đã kết thúc hoặc không tồn tại.");
    if (
      (stay.plannedCheckout?.toISOString() ?? null) !==
      data.expectedPlannedCheckout
    )
      throw new AppError(
        409,
        "Giờ hẹn trả đã được cập nhật. Hãy tải lại phòng.",
      );
    const next = new Date(data.plannedCheckout);
    if (
      next.getTime() <=
      Math.max(
        Date.now(),
        (stay.plannedCheckout ?? stay.deadline ?? stay.checkIn).getTime(),
      )
    )
      throw new AppError(
        400,
        "Giờ hẹn mới phải sau giờ hẹn hiện tại và thời điểm hiện tại.",
      );
    await tx.stay.update({
      where: { id: stayId },
      data: { plannedCheckout: next },
    });
    await audit(tx, ctx, "STAY_EXTENDED", stayId);
    return { id: stayId, plannedCheckout: next };
  });
}

export async function setRoomStatus(
  ctx: Context,
  roomId: string,
  input: unknown,
  key: string,
) {
  const data = zRoomStatus.parse(input);
  return idempotent(ctx, key, `room-status:${roomId}`, data, async (tx) => {
    await lockRoom(tx, ctx.hotelId, roomId);
    if (
      await tx.stay.count({
        where: { hotelId: ctx.hotelId, roomId, status: "ACTIVE" },
      })
    )
      throw new AppError(
        409,
        "Phòng đang có khách. Hãy trả hoặc chuyển phòng trước.",
      );
    const room = await tx.room.update({
      where: { id: roomId },
      data: { operationalStatus: data.operationalStatus },
    });
    await audit(tx, ctx, "ROOM_STATUS_CHANGED", room.id);
    return room;
  });
}
