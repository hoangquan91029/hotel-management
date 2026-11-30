import { beforeAll, afterAll, describe, it, expect } from "vitest";
import { randomUUID } from "node:crypto";
import { db } from "../src/server/db";
import {
  extendStay,
  addCharge,
  changeStayPricing,
  deleteCustomer,
  saveCustomer,
  voidCharge,
  roomDashboard,
  checkIn,
  checkout as checkoutService,
  setRoomStatus,
  initializeHotel,
  recordPayment,
  reports,
} from "../src/server/services";
import { findCustomers } from "../src/server/repositories";
import { decrypt, type Context } from "../src/server/security";
import {
  calculatePrice,
  type PriceSnapshot,
} from "../src/domain/pricing/engine";
import { Temporal } from "@js-temporal/polyfill";
// Complete the housekeeping step when a fixture releases a room for reuse.
async function checkout(...args: Parameters<typeof checkoutService>) {
  const result = await checkoutService(...args);
  const stay = await db.stay.findUniqueOrThrow({ where: { id: args[1] } });
  await setRoomStatus(
    args[0],
    stay.roomId,
    { operationalStatus: "READY" },
    randomUUID(),
  );
  return result;
}
let ctx: Context;
let roomId: string;
let planId: string;
let fanId: string;
let secondHotel: string;
const key = () => randomUUID();
beforeAll(async () => {
  const user = await db.user.create({
    data: {
      email: `test-${key()}@example.test`,
      name: "Synthetic QA",
      passwordHash: "unused-in-service-tests",
    },
  });
  const hotel = await db.$transaction(
    (tx) => initializeHotel(tx, "Synthetic integration hotel", user.id, true),
    { timeout: 30000 },
  );
  const member = await db.hotelMembership.findFirstOrThrow({
    where: { hotelId: hotel.id, userId: user.id },
  });
  ctx = { user, hotel, member: { ...member, hotel }, hotelId: hotel.id };
  roomId = (
    await db.room.findFirstOrThrow({
      where: { hotelId: hotel.id, name: "207" },
    })
  ).id;
  planId = (
    await db.pricingPlan.findFirstOrThrow({
      where: { hotelId: hotel.id, name: "Lạnh" },
    })
  ).id;
  fanId = (
    await db.pricingPlan.findFirstOrThrow({
      where: { hotelId: hotel.id, name: "Quạt" },
    })
  ).id;
  secondHotel = (
    await db.$transaction((tx) =>
      initializeHotel(tx, "Other synthetic hotel", user.id),
    )
  ).id;
});
afterAll(() => db.$disconnect());
const guest = () => ({
  name: "Khách giả lập",
  identity: `SYN-${key()}`,
  phone: "0000000000",
});
describe("PostgreSQL transactions and isolation", () => {
  it("seeds exact physical room categories", async () => {
    const rooms = await db.room.findMany({
      where: { hotelId: ctx.hotelId },
      include: { category: true },
    });
    expect(rooms).toHaveLength(24);
    expect(rooms.filter((r) => r.category.name === "P04")).toHaveLength(3);
    expect(
      rooms.filter((r) => r.category.name === "Phòng thường"),
    ).toHaveLength(15);
  });
  it("prevents concurrent check-in, snapshots, and duplicate invoices", async () => {
    const data = { roomId, planId, rentalType: "HOURLY", guests: [guest()] };
    const attempts = await Promise.allSettled([
      checkIn(ctx, data, key()),
      checkIn(ctx, { ...data, guests: [guest()] }, key()),
    ]);
    expect(attempts.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const stay = await db.stay.findFirstOrThrow({
      where: { hotelId: ctx.hotelId, roomId, status: "ACTIVE" },
      include: { snapshot: true },
    });
    const snapshot = stay.snapshot!.data as unknown as PriceSnapshot;
    await db.pricingPlan.update({
      where: { id: planId },
      data: { firstHour: 99000 },
    });
    expect(calculatePrice(snapshot, stay.checkIn, stay.checkIn).total).toBe(
      60000,
    );
    const checkoutKey = key();
    const attemptsOut = await Promise.all([
      checkout(ctx, stay.id, { paymentMethod: "CASH" }, checkoutKey),
      checkout(ctx, stay.id, { paymentMethod: "CASH" }, checkoutKey),
    ]);
    expect(attemptsOut[0]).toEqual(attemptsOut[1]);
    expect(await db.invoice.count({ where: { stayId: stay.id } })).toBe(1);
    expect(
      await db.payment.count({ where: { invoice: { stayId: stay.id } } }),
    ).toBe(1);
    const again = await checkout(
      ctx,
      stay.id,
      { paymentMethod: "CASH" },
      key(),
    );
    expect((again as { id: string }).id).toBe(
      (attemptsOut[0] as { id: string }).id,
    );
  });
  it("returns same customer and permits fan on the same physical room", async () => {
    const customers = await findCustomers(ctx.hotelId, "Khách giả lập");
    expect(customers.length).toBeGreaterThan(0);
    expect(customers[0]).not.toHaveProperty("identityEncrypted");
    const sensitive = await db.customer.findUniqueOrThrow({
      where: { id: customers[0].id },
    });
    expect(
      (
        await findCustomers(ctx.hotelId, decrypt(sensitive.identityEncrypted))
      )[0].id,
    ).toBe(sensitive.id);
    const stay = (await checkIn(
      ctx,
      {
        roomId,
        planId: fanId,
        rentalType: "HOURLY",
        guests: [{ id: sensitive.id }],
      },
      key(),
    )) as { id: string };
    const snap = await db.stayPriceSnapshot.findUniqueOrThrow({
      where: { stayId: stay.id },
    });
    expect((snap.data as unknown as PriceSnapshot).firstHour).toBe(50000);
    await expect(
      checkout(
        ctx,
        stay.id,
        { paymentMethod: "CASH", paymentAmount: 0 },
        key(),
      ),
    ).rejects.toThrow("thu đủ");
    expect(await db.invoice.count({ where: { stayId: stay.id } })).toBe(0);
    expect(
      (await db.stay.findUniqueOrThrow({ where: { id: stay.id } })).status,
    ).toBe("ACTIVE");
    await db.hotel.update({
      where: { id: ctx.hotelId },
      data: { allowDebt: true },
    });
    const invoice = (await checkout(
      ctx,
      stay.id,
      { paymentMethod: "TRANSFER", paymentAmount: 10000 },
      key(),
    )) as { id: string };
    const payKey = key();
    await Promise.all([
      recordPayment(
        ctx,
        invoice.id,
        { amount: 40000, method: "TRANSFER" },
        payKey,
      ),
      recordPayment(
        ctx,
        invoice.id,
        { amount: 40000, method: "TRANSFER" },
        payKey,
      ),
    ]);
    expect(await db.payment.count({ where: { invoiceId: invoice.id } })).toBe(
      2,
    );
    await expect(
      recordPayment(ctx, invoice.id, { amount: 1, method: "CASH" }, key()),
    ).rejects.toThrow("công nợ");
  });
  it("rejects a foreign room, plan, and customer", async () => {
    const foreignPlan = await db.pricingPlan.findFirstOrThrow({
      where: { hotelId: secondHotel },
    });
    await expect(
      checkIn(
        ctx,
        {
          roomId,
          planId: foreignPlan.id,
          rentalType: "HOURLY",
          guests: [guest()],
        },
        key(),
      ),
    ).rejects.toThrow("khả dụng");
    await expect(
      checkIn(
        { ...ctx, hotelId: secondHotel },
        { roomId, planId, rentalType: "HOURLY", guests: [guest()] },
        key(),
      ),
    ).rejects.toThrow("phòng");
    const foreign = await db.customer.findFirstOrThrow({
      where: { hotelId: ctx.hotelId },
    });
    expect(await findCustomers(secondHotel, foreign.name)).toHaveLength(0);
    const localRoom = await db.room.findFirstOrThrow({
      where: { hotelId: ctx.hotelId, name: "206" },
    });
    await expect(
      db.room.update({
        where: { id: localRoom.id },
        data: { categoryId: foreignPlan.id },
      }),
    ).rejects.toThrow();
  });
  it("allows dynamic names, invoices and reports agree", async () => {
    const original = await db.room.findUniqueOrThrow({ where: { id: roomId } });
    const room = await db.room.create({
      data: {
        hotelId: ctx.hotelId,
        floorId: original.floorId,
        categoryId: original.categoryId,
        name: `Garden-${key()}`,
        capacity: 3,
      },
    });
    expect(room.name).toContain("Garden");
    const today = Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)
      .toPlainDate()
      .toString();
    const report = await reports(ctx, today, today);
    expect(report.collected).toBe(110000);
    expect(report.outstanding).toBe(0);
    expect(report.checkIns).toBe(2);
    expect(report.roomRevenue["207"]).toBe(110000);
  });
  it("database unique constraint protects active rooms without services", async () => {
    const first = await db.stay.create({
      data: {
        hotelId: ctx.hotelId,
        roomId,
        rentalType: "HOURLY",
        checkIn: new Date(),
        createdBy: "Synthetic",
      },
    });
    await expect(
      db.stay.create({
        data: {
          hotelId: ctx.hotelId,
          roomId,
          rentalType: "HOURLY",
          checkIn: new Date(),
          createdBy: "Synthetic",
        },
      }),
    ).rejects.toThrow();
    await db.stay.update({
      where: { id: first.id },
      data: { status: "CHECKED_OUT", checkOut: new Date() },
    });
  });
  it("keeps occupancy history across room deactivation and reactivation", async () => {
    const original = await db.room.findUniqueOrThrow({ where: { id: roomId } });
    const room = await db.room.create({
      data: {
        hotelId: ctx.hotelId,
        floorId: original.floorId,
        categoryId: original.categoryId,
        name: `History-${key()}`,
      },
    });
    await db.roomAvailability.updateMany({
      where: { roomId: room.id },
      data: { startedAt: new Date("2026-11-28T17:00:00Z") },
    });
    await db.stay.create({
      data: {
        hotelId: ctx.hotelId,
        roomId: room.id,
        rentalType: "HOURLY",
        createdBy: "Synthetic",
        status: "CHECKED_OUT",
        checkIn: new Date("2026-11-29T01:00:00Z"),
        checkOut: new Date("2026-11-29T03:00:00Z"),
      },
    });
    await db.room.update({ where: { id: room.id }, data: { active: false } });
    const report = await reports(ctx, "2026-11-29", "2026-11-29", {
      roomId: room.id,
    });
    expect(report.occupancy).toBeCloseTo((2 / 24) * 100, 3);
    await db.room.update({ where: { id: room.id }, data: { active: true } });
    expect(
      await db.roomAvailability.count({ where: { roomId: room.id } }),
    ).toBe(2);
  });
  it("attributes collection to payment date even when invoice was issued earlier", async () => {
    const invoice = await db.invoice.findFirstOrThrow({
      where: { hotelId: ctx.hotelId },
    });
    await db.invoice.update({
      where: { id: invoice.id },
      data: { createdAt: new Date(Date.now() - 86400000) },
    });
    const today = Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)
      .toPlainDate()
      .toString();
    expect((await reports(ctx, today, today)).collected).toBe(110000);
  });
  it("persists extras independently and includes them once in checkout", async () => {
    const stay = (await checkIn(
      ctx,
      { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },
      key(),
    )) as { id: string };
    const chargeKey = key();
    const a = (await addCharge(
      ctx,
      stay.id,
      { description: "Nước uống", amount: 10000 },
      chargeKey,
    )) as { id: string };
    const retry = (await addCharge(
      ctx,
      stay.id,
      { description: "Nước uống", amount: 10000 },
      chargeKey,
    )) as { id: string };
    expect(retry.id).toBe(a.id);
    const b = (await addCharge(
      ctx,
      stay.id,
      { description: "Thêm nhầm", amount: 5000 },
      key(),
    )) as { id: string };
    await voidCharge(ctx, stay.id, b.id, key());
    const rooms = await roomDashboard(ctx);
    expect(rooms.find((r) => r.id === roomId)!.estimate!.total).toBe(60000);
    expect(rooms.find((r) => r.id === roomId)!.stay!.charges).toHaveLength(1);
    await expect(
      addCharge(
        { ...ctx, hotelId: secondHotel },
        stay.id,
        { description: "Sai cơ sở", amount: 10000 },
        key(),
      ),
    ).rejects.toThrow();
    const invoice = (await checkout(
      ctx,
      stay.id,
      { paymentMethod: "CASH" },
      key(),
    )) as { id: string; total: number; items: { description: string }[] };
    expect(invoice.total).toBe(60000);
    expect(
      invoice.items.filter((i) => i.description === "Nước uống"),
    ).toHaveLength(1);
    await expect(voidCharge(ctx, stay.id, a.id, key())).rejects.toThrow();
  });
  it("previews, persists and invoices tariff changes with concurrency protection", async () => {
    const stay = (await checkIn(
      ctx,
      { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },
      key(),
    )) as { id: string };
    await db.stay.update({
      where: { id: stay.id },
      data: { checkIn: new Date(Date.now() - 3600000) },
    });
    const input = { planId, rentalType: "HOURLY", expectedChangeId: null };
    const quote = (await changeStayPricing(ctx, stay.id, input, "", true)) as {
      after: { total: number };
    };
    expect(quote.after.total).toBe(50000);
    expect(
      await db.stayPricingChange.count({ where: { stayId: stay.id } }),
    ).toBe(0);
    const changeKey = key();
    const changed = (await changeStayPricing(
      ctx,
      stay.id,
      input,
      changeKey,
    )) as { id: string };
    expect(
      (
        (await changeStayPricing(ctx, stay.id, input, changeKey)) as {
          id: string;
        }
      ).id,
    ).toBe(changed.id);
    await expect(
      changeStayPricing(
        ctx,
        stay.id,
        { planId: fanId, rentalType: "DAILY", expectedChangeId: null },
        key(),
      ),
    ).rejects.toThrow("máy khác");
    await expect(
      changeStayPricing(
        { ...ctx, hotelId: secondHotel },
        stay.id,
        input,
        key(),
      ),
    ).rejects.toThrow();
    await db.stay.update({
      where: { id: stay.id },
      data: { checkIn: new Date(Date.now() - 7200000) },
    });
    const savedChange = await db.stayPricingChange.findUniqueOrThrow({
      where: { id: changed.id },
    });
    await db.stayPricingChange.update({
      where: { id: changed.id },
      data: { startsAt: new Date(savedChange.startsAt.getTime() - 3600000) },
    });
    const currentRooms = await roomDashboard(ctx);
    expect(currentRooms.find((r) => r.id === roomId)!.estimate!.total).toBe(
      70000,
    );
    const invoice = (await checkout(
      ctx,
      stay.id,
      { paymentMethod: "CASH" },
      key(),
    )) as { total: number; items: { description: string }[] };
    expect(invoice.total).toBe(70000);
    expect(
      invoice.items.filter((i) => i.description.startsWith("Chặng")),
    ).toHaveLength(2);
    await expect(
      changeStayPricing(ctx, stay.id, input, key()),
    ).rejects.toThrow();
  });
  it("starts a new daily deadline at change time and closes the previous block hourly", async () => {
    const stay = (await checkIn(
      ctx,
      { roomId, planId: fanId, rentalType: "OVERNIGHT", guests: [guest()] },
      key(),
    )) as { id: string };
    await db.stay.update({
      where: { id: stay.id },
      data: { checkIn: new Date(Date.now() - 7200000) },
    });
    const before = Date.now();
    const change = (await changeStayPricing(
      ctx,
      stay.id,
      { planId, rentalType: "DAILY", expectedChangeId: null },
      key(),
    )) as { after: { total: number; deadline: string } };
    expect(change.after.total).toBe(310000);
    expect(new Date(change.after.deadline).getTime()).toBeGreaterThanOrEqual(
      before + 86400000,
    );
    await checkout(ctx, stay.id, { paymentMethod: "CASH" }, key());
  });
  it("deletes mistaken unused customers and hides customers with preserved stay history", async () => {
    const customer = await db.$transaction((tx) =>
      saveCustomer(tx, ctx.hotelId, guest()),
    );
    await expect(
      deleteCustomer({ ...ctx, hotelId: secondHotel }, customer.id, key()),
    ).rejects.toThrow();
    const deleteKey = key();
    await deleteCustomer(ctx, customer.id, deleteKey);
    await deleteCustomer(ctx, customer.id, deleteKey);
    expect(
      await db.customer.findUnique({ where: { id: customer.id } }),
    ).toBeNull();
    const used = await db.customer.findFirstOrThrow({
      where: { hotelId: ctx.hotelId, guests: { some: {} } },
    });
    const result = (await deleteCustomer(ctx, used.id, key())) as {
      archived: boolean;
    };
    expect(result.archived).toBe(true);
    expect(
      (await db.customer.findUniqueOrThrow({ where: { id: used.id } }))
        .deletedAt,
    ).not.toBeNull();
    expect(
      await findCustomers(ctx.hotelId, decrypt(used.identityEncrypted)),
    ).toHaveLength(0);
    expect(
      await db.stayGuest.count({
        where: { hotelId: ctx.hotelId, customerId: used.id },
      }),
    ).toBeGreaterThan(0);
  });
  it("moves atomically, retries safely, and attributes occupancy to physical room phases", async () => {
    const rooms = await db.room.findMany({
      where: {
        hotelId: ctx.hotelId,
        stays: { none: { status: "ACTIVE" } },
        operationalStatus: "READY",
      },
      orderBy: { name: "asc" },
    });
    const category = (
      await db.room.findUniqueOrThrow({ where: { id: roomId } })
    ).categoryId;
    const [source, target, third] = rooms.filter(
      (r) => r.categoryId === category,
    );
    const stay = (await checkIn(
      ctx,
      {
        roomId: source.id,
        planId: fanId,
        rentalType: "HOURLY",
        guests: [guest()],
      },
      key(),
    )) as { id: string };
    const start = new Date(Date.now() - 3600000);
    await db.roomAvailability.updateMany({
      where: { hotelId: ctx.hotelId, roomId: source.id, endedAt: null },
      data: { startedAt: new Date(start.getTime() - 3600000) },
    });
    await db.stay.update({ where: { id: stay.id }, data: { checkIn: start } });
    const payload = {
      planId: fanId,
      rentalType: "HOURLY",
      expectedChangeId: null,
    };
    const foreignFloor = await db.floor.create({
      data: { hotelId: secondHotel, name: "Foreign QA" },
    });
    const foreignCategory = await db.roomCategory.findFirstOrThrow({
      where: { hotelId: secondHotel },
    });
    const foreign = await db.room.create({
      data: {
        hotelId: secondHotel,
        floorId: foreignFloor.id,
        categoryId: foreignCategory.id,
        name: "Foreign QA",
      },
    });
    await expect(
      changeStayPricing(ctx, stay.id, payload, key(), false, foreign.id),
    ).rejects.toThrow("Không tìm thấy phòng");
    const large = rooms.find((r) => r.capacity === 4)!;
    const largePlan = await db.pricingPlan.findFirstOrThrow({
      where: {
        hotelId: ctx.hotelId,
        categories: { some: { categoryId: large.categoryId } },
      },
    });
    const family = (await checkIn(
      ctx,
      {
        roomId: large.id,
        planId: largePlan.id,
        rentalType: "HOURLY",
        guests: [guest(), guest(), guest()],
      },
      key(),
    )) as { id: string };
    await expect(
      changeStayPricing(ctx, family.id, payload, key(), false, target.id),
    ).rejects.toThrow("không đủ sức chứa");
    await checkout(ctx, family.id, { paymentMethod: "CASH" }, key());
    const blocking = (await checkIn(
      ctx,
      {
        roomId: target.id,
        planId: fanId,
        rentalType: "HOURLY",
        guests: [guest()],
      },
      key(),
    )) as { id: string };
    await expect(
      changeStayPricing(ctx, stay.id, payload, key(), false, target.id),
    ).rejects.toThrow("đã có khách");
    await checkout(ctx, blocking.id, { paymentMethod: "CASH" }, key());
    const moveKey = key();
    const preview = (await changeStayPricing(
      ctx,
      stay.id,
      payload,
      key(),
      true,
      target.id,
    )) as { after: { total: number } };
    expect(preview.after.total).toBe(100000);
    const result = await changeStayPricing(
      ctx,
      stay.id,
      payload,
      moveKey,
      false,
      target.id,
    );
    expect(
      await changeStayPricing(ctx, stay.id, payload, moveKey, false, target.id),
    ).toEqual(result);
    expect(await db.roomMove.count({ where: { stayId: stay.id } })).toBe(1);
    expect(
      (await db.stay.findUniqueOrThrow({ where: { id: stay.id } })).roomId,
    ).toBe(target.id);
    const board = await roomDashboard(ctx);
    expect(board.find((r) => r.id === source.id)?.status).toBe("CLEANING");
    expect(board.find((r) => r.id === target.id)?.stay?.id).toBe(stay.id);
    await expect(
      changeStayPricing(ctx, stay.id, payload, key(), false, third.id),
    ).rejects.toThrow("máy khác");
    const day = Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)
      .toPlainDate()
      .toString();
    const oldRoom = await reports(ctx, day, day, { roomId: source.id });
    expect(oldRoom.occupancy).toBeGreaterThan(0);
    expect(oldRoom.checkIns).toBe(1);
    expect(oldRoom.checkOuts).toBe(0);
    await checkout(ctx, stay.id, { paymentMethod: "CASH" }, key());
  });
  it("extends the planned return without changing the tariff deadline and rejects stale edits", async () => {
    const stay = (await checkIn(
      ctx,
      { roomId, planId: fanId, rentalType: "DAILY", guests: [guest()] },
      key(),
    )) as { id: string; deadline: string };
    const planned = new Date(Date.now() + 90000000).toISOString();
    const data = { plannedCheckout: planned, expectedPlannedCheckout: null };
    const extendKey = key();
    const result = await extendStay(ctx, stay.id, data, extendKey);
    expect(await extendStay(ctx, stay.id, data, extendKey)).toEqual(result);
    const saved = await db.stay.findUniqueOrThrow({ where: { id: stay.id } });
    expect(saved.deadline?.toISOString()).toBe(stay.deadline);
    expect(saved.plannedCheckout?.toISOString()).toBe(planned);
    await expect(
      extendStay(
        ctx,
        stay.id,
        {
          ...data,
          plannedCheckout: new Date(Date.now() + 100000000).toISOString(),
        },
        key(),
      ),
    ).rejects.toThrow("tải lại");
    await expect(
      extendStay({ ...ctx, hotelId: secondHotel }, stay.id, data, key()),
    ).rejects.toThrow();
    await checkout(ctx, stay.id, { paymentMethod: "CASH" }, key());
  });
  it("checkout requires cleaning and maintenance changes only operational status", async () => {
    await setRoomStatus(ctx, roomId, { operationalStatus: "READY" }, key());
    const stay = (await checkIn(
      ctx,
      { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },
      key(),
    )) as { id: string };
    await expect(
      setRoomStatus(ctx, roomId, { operationalStatus: "MAINTENANCE" }, key()),
    ).rejects.toThrow("đang có khách");
    await checkoutService(ctx, stay.id, { paymentMethod: "CASH" }, key());
    expect(
      (await db.room.findUniqueOrThrow({ where: { id: roomId } }))
        .operationalStatus,
    ).toBe("CLEANING");
    await expect(
      checkIn(
        ctx,
        { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },
        key(),
      ),
    ).rejects.toThrow();
    const invoices = await db.invoice.count({
      where: { hotelId: ctx.hotelId },
    });
    const statusKey = key();
    await setRoomStatus(
      ctx,
      roomId,
      { operationalStatus: "MAINTENANCE" },
      statusKey,
    );
    await setRoomStatus(
      ctx,
      roomId,
      { operationalStatus: "MAINTENANCE" },
      statusKey,
    );
    expect(await db.invoice.count({ where: { hotelId: ctx.hotelId } })).toBe(
      invoices,
    );
    await expect(
      setRoomStatus(
        { ...ctx, hotelId: secondHotel },
        roomId,
        { operationalStatus: "READY" },
        key(),
      ),
    ).rejects.toThrow();
    await setRoomStatus(ctx, roomId, { operationalStatus: "READY" }, key());
  });
});
