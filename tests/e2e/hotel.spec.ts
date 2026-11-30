import { test, expect, type APIRequestContext } from "@playwright/test";
import type { Config, Dashboard } from "../../src/lib/types";
import path from "node:path";
import { db } from "../../src/server/db";
import { checkout, initializeHotel } from "../../src/server/services";
test.beforeAll(async () => {
  if (!process.env.DATABASE_URL?.includes("/hoangyen_test"))
    throw new Error("Test database required");
  await db.rateLimit.deleteMany();
  const user = await db.user.findUniqueOrThrow({
    where: { email: "owner@hoangyen.local" },
  });
  const member = await db.hotelMembership.findFirstOrThrow({
    where: { userId: user.id, role: "OWNER" },
    include: { hotel: true },
  });
  const ctx = { user, member, hotel: member.hotel, hotelId: member.hotelId };
  const active = await db.stay.findMany({
    where: { hotelId: ctx.hotelId, status: "ACTIVE" },
  });
  for (const stay of active)
    await checkout(
      ctx,
      stay.id,
      { paymentMethod: "CASH" },
      crypto.randomUUID(),
    );
  await db.room.updateMany({
    where: { hotelId: ctx.hotelId },
    data: { operationalStatus: "READY" },
  });
});
test.afterAll(async () => {
  await db.$disconnect();
});
const password = process.env.DEMO_PASSWORD!;
async function login(
  request: APIRequestContext,
  email = "owner@hoangyen.local",
) {
  const response = await request.post("/api/auth/login", {
    data: { email, password },
  });
  expect(response.ok()).toBeTruthy();
  const result = await (await request.get("/api/hotels")).json();
  return result.memberships[0].hotelId as string;
}
test("receptionist completes check-in, returning lookup, checkout and invoice", async ({
  page,
}) => {
  await page.goto("/login");
  await page
    .getByLabel("Email", { exact: true })
    .fill("reception@hoangyen.local");
  await page.getByLabel("Mật khẩu", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Sơ đồ phòng", exact: true }),
  ).toBeVisible();
  await page
    .locator(".room-card")
    .filter({
      has: page.locator(".room-card-head strong", { hasText: /^207$/ }),
    })
    .click();
  await page
    .getByRole("dialog")
    .getByLabel("Họ tên", { exact: true })
    .fill("Khách UI giả lập");
  await page
    .getByRole("dialog")
    .getByLabel("CCCD / Hộ chiếu / Giấy tờ")
    .fill(`SYN-UI-${Date.now()}`);
  await page
    .getByRole("button", { name: "Xác nhận nhận phòng", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const card = page.locator(".room-card").filter({
    has: page.locator(".room-card-head strong", { hasText: /^207$/ }),
  });
  await expect(card).toContainText("Khách UI giả lập");
  await page.screenshot({
    path: "test-results/desktop-rooms.png",
    fullPage: true,
  });
  await card.click();
  await page.getByRole("button", { name: "Thêm khoản", exact: true }).click();
  await page.getByLabel("Nội dung khoản", { exact: true }).fill("Nước uống UI");
  await page.getByLabel("Số tiền khoản", { exact: true }).fill("10000");
  // Closing a completed extra entry saves it without checking the guest out.
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Đóng", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(card).toContainText("70.000");
  await page.reload();
  await card.waitFor();
  await card.click();
  await expect(page.getByRole("dialog")).toContainText("Nước uống UI");
  await page.getByRole("button", { name: "Bỏ khoản Nước uống UI" }).click();
  await expect(page.getByRole("dialog")).not.toContainText("Nước uống UI");
  await page
    .getByRole("button", { name: "Đổi gói / loại thuê", exact: true })
    .click();
  await page
    .getByLabel("Gói mới", { exact: true })
    .selectOption({ label: "Quạt" });
  await page
    .getByRole("button", { name: "Xem tiền sau khi đổi", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Xác nhận đổi gói", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Chặng 1");
  await page.getByRole("button", { name: "Trả phòng", exact: true }).click();
  await page
    .getByRole("button", { name: "Xác nhận trả phòng & thu tiền", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(card).toContainText("Chờ dọn");
  await card.click();
  await page
    .getByRole("button", { name: "Xác nhận đã dọn", exact: true })
    .click();
  await expect(card).toContainText("Sẵn sàng");
  const beforeInvoices = await db.invoice.count();
  await card.click();
  await page.getByRole("button", { name: "Bảo trì", exact: true }).click();
  await expect(card).toContainText("Bảo trì");
  expect(await db.invoice.count()).toBe(beforeInvoices);
  await card.click();
  await page.getByRole("button", { name: "Sẵn sàng", exact: true }).click();
  await page.getByRole("button", { name: "Hóa đơn", exact: true }).click();
  await expect(page.locator("table")).toContainText("HY-");
  const invoice = page.locator("table a").first();
  const invoiceUrl = await invoice.getAttribute("href");
  await page.goto(invoiceUrl!);
  await expect(page.getByText(/Chặng 2/)).toBeVisible();
  await expect(
    page.getByText("HÓA ĐƠN THANH TOÁN", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("60.000", { exact: false }).first(),
  ).toBeVisible();
});
test("authentication, permission, CSRF and cross-hotel isolation", async ({
  request,
  playwright,
}) => {
  const hotel = await login(request);
  const config = (await (
    await request.get(`/api/hotels/${hotel}/config`)
  ).json()) as Config;
  const foreign = (
    await (
      await request.post("/api/hotels", {
        data: { name: `QA Hotel ${Date.now()}` },
      })
    ).json()
  ).id;
  const reception = await playwright.request.newContext({
    baseURL: "http://127.0.0.1:3100",
    extraHTTPHeaders: { Origin: "http://127.0.0.1:3100" },
  });
  await login(reception, "reception@hoangyen.local");
  expect((await reception.get(`/api/hotels/${foreign}/rooms`)).status()).toBe(
    403,
  );
  expect(
    (
      await reception.patch(`/api/hotels/${hotel}/settings`, { data: {} })
    ).status(),
  ).toBe(403);
  expect(
    (await reception.post(`/api/hotels/${hotel}/plans`, { data: {} })).status(),
  ).toBe(403);
  expect(
    (
      await request.post(`/api/hotels/${hotel}/stays`, {
        headers: { Origin: "https://foreign.invalid" },
        data: {},
      })
    ).status(),
  ).toBe(403);
  const noSession = await playwright.request.newContext({
    baseURL: "http://127.0.0.1:3100",
  });
  expect((await noSession.get(`/api/hotels/${hotel}/rooms`)).status()).toBe(
    401,
  );
  const rooms = (await (
    await request.get(`/api/hotels/${hotel}/rooms`)
  ).json()) as Dashboard["rooms"];
  const target = rooms.find((r) => r.name === "206")!;
  const key = crypto.randomUUID();
  const payload = {
    roomId: target.id,
    planId: config.plans.find((p) => p.name === "Lạnh")!.id,
    rentalType: "HOURLY",
    guests: [
      {
        name: "Synthetic permission guest",
        identity: `SYN-AUTH-${Date.now()}`,
      },
    ],
  };
  const created = await request.post(`/api/hotels/${hotel}/stays`, {
    headers: { "Idempotency-Key": key },
    data: payload,
  });
  expect(created.ok()).toBeTruthy();
  const stay = await created.json();
  const forbiddenDiscount = await reception.post(
    `/api/hotels/${hotel}/stays/${stay.id}/checkout`,
    {
      headers: { "Idempotency-Key": crypto.randomUUID() },
      data: { paymentMethod: "CASH", discount: 1 },
    },
  );
  expect(forbiddenDiscount.status()).toBe(403);
  expect(
    (
      await request.patch(`/api/hotels/${hotel}/rooms/${target.id}`, {
        data: { active: false },
      })
    ).status(),
  ).toBe(409);
  expect(
    (
      await request.post(`/api/hotels/${hotel}/stays/${stay.id}/checkout`, {
        headers: { "Idempotency-Key": crypto.randomUUID() },
        data: { paymentMethod: "CASH" },
      })
    ).ok(),
  ).toBeTruthy();
  await reception.dispose();
  await noSession.dispose();
});
test("owner creates arbitrary floor and bulk rooms with live pricing", async ({
  request,
}) => {
  const hotel = await login(request);
  const config = (await (
    await request.get(`/api/hotels/${hotel}/config`)
  ).json()) as Config;
  const name = `Sân vườn ${Date.now()}`;
  expect(
    (
      await request.post(`/api/hotels/${hotel}/floors`, { data: { name } })
    ).ok(),
  ).toBeTruthy();
  const after = (await (
    await request.get(`/api/hotels/${hotel}/config`)
  ).json()) as Config;
  const floor = after.floors.find((f) => f.name === name)!;
  const created = await request.post(`/api/hotels/${hotel}/rooms`, {
    data: {
      names: ["Garden-A", "Garden-B"].map((n) => `${n}-${Date.now()}`),
      floorId: floor.id,
      categoryId: config.categories.find((c) => c.name === "Phòng thường")!.id,
      capacity: 3,
      facilityIds: config.facilities.map((f) => f.id),
    },
  });
  expect(created.ok()).toBeTruthy();
  const rooms = await created.json();
  expect(rooms).toHaveLength(2);
  const quote = await request.post(`/api/hotels/${hotel}/quotes`, {
    data: {
      roomId: rooms[0].id,
      planId: config.plans.find((p) => p.name === "Quạt")!.id,
      rentalType: "OVERNIGHT",
    },
  });
  expect(quote.ok()).toBeTruthy();
  expect((await quote.json()).total).toBe(150000);
});
test("mobile room board and all admin tabs remain usable", async ({ page }) => {
  await login(page.request);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Sơ đồ phòng", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".room-card").first()).toBeVisible();
  const firstCard = page.locator(".room-card").first();
  await firstCard.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Tab");
  expect(
    await page
      .getByRole("dialog")
      .evaluate((element) => element.contains(document.activeElement)),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(firstCard).toBeFocused();

  await page.screenshot({
    path: "test-results/mobile-rooms.png",
    fullPage: true,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.getByRole("button", { name: "Mở menu" }).click();
  await page.getByRole("button", { name: "Quản trị", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Thiết lập không gian vận hành" }),
  ).toBeVisible();
  for (const label of [
    "Giá & chính sách",
    "Khách sạn",
    "Nhân viên",
    "Nhật ký",
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.locator(".panel").first()).toBeVisible();
  }
});
test("offline course supports pricing, real boundary runner, ERD and progress", async ({
  page,
}) => {
  await page.goto(`file://${path.resolve("learning-artifact/index.html")}`);
  await expect(
    page.getByRole("heading", { name: "Nền tảng ứng dụng web", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Pricing Engine", exact: true })
    .click();
  await expect(page.locator("#price-result")).toContainText("80.000");
  await page.locator("#out").fill("2026-11-30T09:10");
  await expect(page.locator("#price-result")).toContainText("60.000");
  await page
    .getByRole("button", { name: "Kiểm thử & chất lượng", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Chạy kiểm tra", exact: true })
    .click();
  await expect(page.locator("#test-result")).toContainText("PASS");
  expect(
    (await page.locator("#test-result").innerText()).match(/PASS/g),
  ).toHaveLength(8);
  await page
    .getByRole("button", { name: "Cơ sở dữ liệu quan hệ", exact: true })
    .click();
  await expect(page.locator("#erd button")).toHaveCount(26);
  await page
    .locator("#erd button")
    .filter({ hasText: /^Stay\n/ })
    .click();
  await expect(page.locator("#table-code")).toContainText("hotelId");
  await page.getByRole("button", { name: "Đánh dấu đã học" }).click();
  await page.reload();
  await expect(page.locator(".aside-bottom")).toContainText("1/12");
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  for (let index = 0; index < 12; index++) {
    await page.locator("#module-nav button").nth(index).click();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
  await page.screenshot({
    path: "test-results/offline-course-mobile.png",
    fullPage: true,
  });
});

test("deletes a mistaken customer profile through the customer list", async ({
  page,
}) => {
  await login(page.request);
  await page.goto("/");
  await page.locator(".room-card").first().waitFor();
  await page.getByRole("button", { name: "Khách hàng", exact: true }).click();
  await page.getByRole("button", { name: "Thêm khách", exact: true }).click();
  const name = `Khách tạo nhầm ${Date.now()}`;
  await page
    .getByRole("dialog")
    .getByLabel("Họ tên", { exact: true })
    .fill(name);
  await page
    .getByRole("dialog")
    .getByLabel("Giấy tờ", { exact: true })
    .fill(`SYN-DELETE-${Date.now()}`);
  await page.getByRole("button", { name: "Lưu khách", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByLabel("Tìm khách", { exact: true }).fill(name);
  const row = page.locator("tbody tr").filter({ hasText: name });
  await row.getByRole("button", { name: "Xóa hồ sơ", exact: true }).click();
  await page
    .getByRole("button", { name: "Xác nhận xóa hồ sơ", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(row).toHaveCount(0);
});

test("rose room board, drawer, extension and room transfer work across screen sizes", async ({
  page,
}) => {
  await login(page.request);
  const owner = await db.user.findUniqueOrThrow({
    where: { email: "owner@hoangyen.local" },
  });
  const hotel = (
    await db.$transaction(
      (tx) => initializeHotel(tx, "Hoàng Yến", owner.id, true),
      { timeout: 30000 },
    )
  ).id;
  await page.addInitScript((id) => localStorage.setItem("hy-hotel", id), hotel);
  const config = (await (
    await page.request.get(`/api/hotels/${hotel}/config`)
  ).json()) as Config;
  const board = (await (
    await page.request.get(`/api/hotels/${hotel}/dashboard`)
  ).json()) as Dashboard;
  const find = (name: string) => board.rooms.find((r) => r.name === name)!;
  for (const [name, type, minutes, guestName] of [
    ["102", "HOURLY", 39, "Nguyễn Minh Anh"],
    ["103", "HOURLY", 65, "Trần Hoàng Nam"],
    ["104", "OVERNIGHT", 80, "Lê Thanh Hà"],
    ["105", "DAILY", 1485, "Phạm Ngọc Lan"],
  ] as const) {
    const room = find(name);
    const plan = config.plans.find(
      (p) =>
        p.active &&
        p.categories.some((c) => c.categoryId === room.categoryId) &&
        p.hourlyEnabled,
    )!;
    const created = await page.request.post(`/api/hotels/${hotel}/stays`, {
      headers: { "Idempotency-Key": crypto.randomUUID() },
      data: {
        roomId: room.id,
        planId: plan.id,
        rentalType: type,
        guests: [
          { name: guestName, identity: `SYN-DESIGN-${crypto.randomUUID()}` },
        ],
      },
    });
    expect(created.ok()).toBeTruthy();
    const stay = await created.json();
    await db.stay.update({
      where: { id: stay.id },
      data: { checkIn: new Date(Date.now() - minutes * 60000) },
    });
  }
  await db.room.update({
    where: { id: find("106").id },
    data: { operationalStatus: "MAINTENANCE" },
  });
  await db.room.update({
    where: { id: find("108").id },
    data: { operationalStatus: "CLEANING" },
  });
  for (const [days, extra] of [
    [2, 0],
    [1, 80000],
    [0, 160000],
  ]) {
    const temp = find("101");
    const plan = config.plans.find((p) =>
      p.categories.some((c) => c.categoryId === temp.categoryId),
    )!;
    const created = await page.request.post(`/api/hotels/${hotel}/stays`, {
      headers: { "Idempotency-Key": crypto.randomUUID() },
      data: {
        roomId: temp.id,
        planId: plan.id,
        rentalType: "HOURLY",
        guests: [
          {
            name: "Khách kiểm thử biểu đồ",
            identity: `SYN-CHART-${crypto.randomUUID()}`,
          },
        ],
      },
    });
    expect(created.ok()).toBeTruthy();
    const stay = await created.json();
    const out = await page.request.post(
      `/api/hotels/${hotel}/stays/${stay.id}/checkout`,
      {
        headers: { "Idempotency-Key": crypto.randomUUID() },
        data: {
          paymentMethod: "CASH",
          extras: extra
            ? [{ description: "Dịch vụ kiểm thử", amount: extra }]
            : [],
        },
      },
    );
    expect(out.ok()).toBeTruthy();
    const invoice = await out.json();
    await page.request.post(`/api/hotels/${hotel}/rooms/${temp.id}/status`, {
      headers: { "Idempotency-Key": crypto.randomUUID() },
      data: { operationalStatus: "READY" },
    });
    await db.payment.updateMany({
      where: { invoiceId: invoice.id },
      data: { createdAt: new Date(Date.now() - days * 86400000) },
    });
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("button", { name: /Phòng 102,/ }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".room-card.GRACE")).toContainText("Ân hạn");
  await expect(
    page.locator(".room-card.OVERDUE").filter({ hasText: "105" }),
  ).toContainText("Quá hạn");
  await page.screenshot({
    path: "docs/screenshots/rose-desktop.png",
    fullPage: false,
  });
  for (const [width, height, file] of [
    [900, 1000, "tablet"],
    [390, 844, "mobile"],
  ] as const) {
    await page.setViewportSize({ width, height });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.screenshot({ path: `docs/screenshots/rose-${file}.png` });
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole("button", { name: "Thêm phòng", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText("Tên phòng");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Có khách", exact: true }).click();
  await expect(page.locator(".room-card")).toHaveCount(4);
  await page.getByRole("button", { name: "Tất cả phòng", exact: true }).click();
  const open102 = () =>
    page.getByRole("button", { name: /Phòng 102,/ }).click();
  const clock = page
    .getByRole("button", { name: /Phòng 102,/ })
    .locator(".room-clock strong");
  const beforeClock = await clock.innerText();
  await expect(clock).not.toHaveText(beforeClock);
  await open102();
  const drawer = page.getByRole("dialog");
  await expect(drawer).toContainText("Nguyễn Minh Anh");
  const bounds = await drawer.boundingBox();
  expect(Math.round(bounds!.x + bounds!.width)).toBe(1440);
  await page.screenshot({ path: "docs/screenshots/rose-drawer.png" });
  await page.getByRole("button", { name: "Gia hạn", exact: true }).click();
  await page
    .getByRole("button", { name: "Lưu giờ hẹn trả", exact: true })
    .click();
  await expect(drawer.locator(".details")).not.toContainText("Hẹn trả—");
  await expect(drawer.locator(".details")).toContainText("Hẹn trả");
  const extended = await db.stay.findFirstOrThrow({
    where: { roomId: find("102").id, status: "ACTIVE" },
  });
  expect(extended.plannedCheckout).not.toBeNull();
  await page.getByRole("button", { name: "Chuyển phòng", exact: true }).click();
  await page
    .getByLabel("Phòng đích", { exact: true })
    .selectOption(find("107").id);
  await page
    .getByLabel("Gói giá phòng đích", { exact: true })
    .selectOption({ label: "Quạt" });
  await page
    .getByRole("button", { name: "Xem tiền sau chuyển phòng", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Xác nhận chuyển phòng", exact: true })
    .click();
  await expect(drawer).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Phòng 107,/ })).toContainText(
    "Nguyễn Minh Anh",
  );
  await expect(page.getByRole("button", { name: /Phòng 102,/ })).toContainText(
    "Chờ dọn",
  );
  await page.locator(".banner button").click();
  await page.getByRole("button", { name: "Vận hành", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Vận hành", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Lịch lưu trú theo phòng", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".calendar-stay").first()).toBeVisible();
  await page.locator(".calendar-stay").first().click();
  await expect(page.locator(".calendar-selection")).toBeVisible();
  await page
    .getByRole("button", { name: "Đóng chi tiết lượt ở", exact: true })
    .click();
  await page.screenshot({
    path: "docs/screenshots/operations-timeline.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.screenshot({
    path: "docs/screenshots/operations-mobile.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.locator(".hotel-select")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Thêm cơ sở", exact: true }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Doanh thu", exact: true }).click();
  await expect(
    page.getByText("Tổng quan tài chính", { exact: true }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".recharts-bar-rectangle")
        .evaluateAll(
          (els) =>
            els.filter((el) => el.getBoundingClientRect().height > 0).length,
        ),
    )
    .toBe(3);
  await page.screenshot({
    path: "docs/screenshots/rose-finances.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Sơ đồ phòng", exact: true }).click();
  for (const [width, height] of [
    [900, 1000],
    [390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    const filters = page.getByRole("button", { name: "Bộ lọc chi tiết" });
    if ((await filters.getAttribute("aria-expanded")) === "false")
      await filters.click();
    await page
      .getByRole("button", { name: "Dạng danh sách", exact: true })
      .click();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.getByRole("button", { name: "Dạng lưới", exact: true }).click();
  }
  await page.getByRole("button", { name: /Phòng 107,/ }).click();
  await page.screenshot({ path: "docs/screenshots/rose-mobile-drawer.png" });
  expect(
    await drawer.evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  // Test fixtures stay confined to the isolated test database.
  await db.room.updateMany({
    where: { id: { in: [find("106").id, find("108").id] } },
    data: { operationalStatus: "READY" },
  });
});

test("hourly check-in has no scheduled return and previews current tariff", async ({
  page,
}) => {
  const hotel = await login(page.request);
  await page.goto("/");
  await page.getByRole("button", { name: /Phòng 101,/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(
    dialog.locator(
      'input[type="datetime-local"],input[type="time"],input[type="date"]',
    ),
  ).toHaveCount(0);
  await expect(
    dialog.getByRole("button", { name: "Chọn ngày giờ", exact: true }),
  ).toHaveCount(0);
  const config = (await (
    await page.request.get(`/api/hotels/${hotel}/config`)
  ).json()) as Config;
  const planId = await dialog
    .getByLabel("Gói giá", { exact: true })
    .inputValue();
  const plan = config.plans.find((p) => p.id === planId)!;
  const { money } = await import("../../src/lib/client");
  await expect(dialog.locator(".checkin-total strong")).toHaveText(
    money(plan.firstHour, config.hotel.currency),
  );
  await dialog.getByLabel("Loại thuê", { exact: true }).selectOption("DAILY");
  await expect(dialog.locator(".checkin-total strong")).toHaveText(
    money(plan.daily, config.hotel.currency),
  );
  await dialog.getByLabel("Loại thuê", { exact: true }).selectOption("HOURLY");
  await expect(dialog.locator(".checkin-total strong")).toHaveText(
    money(plan.firstHour, config.hotel.currency),
  );
  await dialog.getByLabel("Họ tên", { exact: true }).fill("Khách thuê giờ");
  await dialog
    .getByLabel("CCCD / Hộ chiếu / Giấy tờ")
    .fill("SYN-HOURLY-" + Date.now());
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "docs/screenshots/hourly-checkin.png" });
  const sent = page.waitForRequest(
    (req) =>
      req.method() === "POST" && req.url().endsWith(`/hotels/${hotel}/stays`),
  );
  await dialog
    .getByRole("button", { name: "Xác nhận nhận phòng", exact: true })
    .click();
  const payload = (await sent).postDataJSON();
  expect(payload).not.toHaveProperty("plannedCheckout");
  await expect(dialog).toHaveCount(0);
  const stay = await db.stay.findFirstOrThrow({
    where: { hotelId: hotel, roomId: payload.roomId, status: "ACTIVE" },
  });
  expect(stay.plannedCheckout).toBeNull();
});
