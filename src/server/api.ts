import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z, ZodError } from "zod";
import { db } from "./db";
import {
  AppError,
  authorize,
  checkOrigin,
  currentUser,
  decrypt,
  digest,
  hashPassword,
  login,
  permissions,
  rateLimit,
} from "./security";
import {
  setRoomStatus,
  audit,
  addCharge,
  changeStayPricing,
  extendStay,
  deleteCustomer,
  voidCharge,
  checkIn,
  checkout,
  initializeHotel,
  recordPayment,
  reports,
  roomDashboard,
  saveCustomer,
  snapshotFor,
} from "./services";
import { customerHistory, findCustomers, lockRoom } from "./repositories";
import {
  moveRoomInput,
  guestInput,
  planInput,
  policyInput,
  roomInput,
  roomPatch,
  settingsInput,
} from "./validation";
import { PricingError, calculatePrice } from "../domain/pricing/engine";
import { Temporal } from "@js-temporal/polyfill";

function csv(rows: unknown[][]) {
  return (
    "\uFEFF" +
    rows
      .map((row) =>
        row
          .map(
            (value) =>
              '"' +
              String(value ?? "")
                .replace(/^[=+@-]/, "'$&")
                .replaceAll('"', '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n")
  );
}
const nameInput = z.object({
  name: z.string().trim().min(1).max(100),
  active: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});
export async function handle(request: Request, path: string[]) {
  try {
    checkOrigin(request);
    const method = request.method;
    const url = new URL(request.url);
    if (path.join("/") === "auth/login" && method === "POST") {
      const data = z
        .object({ email: z.email(), password: z.string().min(1).max(200) })
        .parse(await request.json());
      return NextResponse.json(await login(data.email, data.password));
    }
    if (path.join("/") === "auth/logout" && method === "POST") {
      const token = (await cookies()).get("hy_session")?.value;
      if (token) await db.session.deleteMany({ where: { id: digest(token) } });
      (await cookies()).delete("hy_session");
      return NextResponse.json({ ok: true });
    }
    const user = await currentUser();
    if (method !== "GET") await rateLimit(`write:${user.id}`, 200, 60000);
    if (path[0] !== "hotels") throw new AppError(404, "Không tìm thấy API.");
    if (path.length === 1) {
      if (method === "GET")
        return NextResponse.json({
          user: { id: user.id, name: user.name },
          memberships: await db.hotelMembership.findMany({
            where: { userId: user.id, active: true },
            include: { hotel: true },
          }),
        });
      if (method === "POST") {
        const owned = await db.hotelMembership.count({
          where: { userId: user.id, role: "OWNER", active: true },
        });
        if (!owned)
          throw new AppError(403, "Chỉ chủ khách sạn có thể tạo cơ sở mới.");
        await rateLimit(`hotel:${user.id}`, 10, 3600000);
        const data = z
          .object({ name: z.string().trim().min(2).max(160) })
          .parse(await request.json());
        return NextResponse.json(
          await db.$transaction((tx) =>
            initializeHotel(tx, data.name, user.id),
          ),
          { status: 201 },
        );
      }
    }
    const hotelId = path[1];
    const resource = path[2];
    const entityId = path[3];
    const action = path[4];
    const required = ["settings", "policy"].includes(resource)
      ? "settings"
      : ["plans", "categories", "facilities", "floors"].includes(resource) &&
          method !== "GET"
        ? "pricing"
        : resource === "employees"
          ? "employees"
          : resource === "audit"
            ? "audit"
            : resource === "reports"
              ? "reports"
              : undefined;
    const ctx = await authorize(hotelId, required);
    const key = request.headers.get("idempotency-key") ?? "";
    const json = (value: unknown) => NextResponse.json(value);
    if (resource === "config" && method === "GET") {
      const [floors, categories, plans, facilities, policy] = await Promise.all(
        [
          db.floor.findMany({
            where: { hotelId },
            orderBy: { sortOrder: "asc" },
          }),
          db.roomCategory.findMany({ where: { hotelId } }),
          db.pricingPlan.findMany({
            where: { hotelId },
            include: { categories: true },
          }),
          db.facility.findMany({ where: { hotelId } }),
          db.rentalPolicy.findFirst({
            where: { hotelId },
            orderBy: { version: "desc" },
          }),
        ],
      );
      return json({
        hotel: ctx.hotel,
        member: ctx.member,
        floors,
        categories,
        plans,
        facilities,
        policy,
      });
    }
    if (
      resource === "rooms" &&
      entityId &&
      action === "status" &&
      method === "POST"
    )
      return json(
        await setRoomStatus(ctx, entityId, await request.json(), key),
      );
    if (resource === "operations" && method === "GET") {
      const from =
        url.searchParams.get("from") ??
        Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)
          .toPlainDate()
          .toString();
      z.string().date().parse(from);
      const start = Temporal.PlainDate.from(from)
        .toZonedDateTime(ctx.hotel.timezone)
        .toInstant();
      const end = Temporal.PlainDate.from(from)
        .add({ days: 7 })
        .toZonedDateTime(ctx.hotel.timezone)
        .toInstant();
      const stays = await db.stay.findMany({
        where: {
          hotelId,
          checkIn: { lt: new Date(end.epochMilliseconds) },
          OR: [
            { checkOut: null },
            { checkOut: { gt: new Date(start.epochMilliseconds) } },
          ],
        },
        include: {
          guests: {
            where: { primary: true },
            include: { customer: { select: { name: true } } },
          },
          moves: { orderBy: { startsAt: "asc" } },
        },
      });
      const segments = stays.flatMap((stay) => {
        let roomId = stay.moves[0]?.fromRoomId ?? stay.roomId;
        let entered = stay.checkIn;
        const parts = [];
        for (const move of stay.moves) {
          parts.push({ roomId, start: entered, end: move.startsAt });
          roomId = move.toRoomId;
          entered = move.startsAt;
        }
        parts.push({ roomId, start: entered, end: stay.checkOut });
        return parts.map((part, index) => ({
          ...part,
          id: stay.id + "-" + index,
          guest: stay.guests[0]?.customer.name ?? "Khách lưu trú",
          active: stay.status === "ACTIVE" && index === parts.length - 1,
          expected: stay.plannedCheckout ?? stay.deadline,
        }));
      });
      return json({ segments });
    }
    if (resource === "rooms") {
      if (method === "GET") return json(await roomDashboard(ctx));
      const allowedCleaning = method === "PATCH" && entityId;
      const data =
        method === "POST"
          ? roomInput.parse(await request.json())
          : roomPatch.parse(await request.json());
      if (
        ctx.member.role !== "OWNER" &&
        !ctx.member.permissions.includes("pricing")
      ) {
        if (
          !allowedCleaning ||
          Object.keys(data).some((k) => k !== "operationalStatus") ||
          !("operationalStatus" in data) ||
          data.operationalStatus !== "READY"
        )
          throw new AppError(403, "Bạn không có quyền sửa cấu hình phòng.");
      }
      return json(
        await db.$transaction(async (tx) => {
          const floor =
            "floorId" in data && data.floorId
              ? await tx.floor.findFirst({
                  where: { id: data.floorId, hotelId, active: true },
                })
              : null;
          if ("floorId" in data && data.floorId && !floor)
            throw new AppError(400, "Tầng không hợp lệ.");
          if (
            "categoryId" in data &&
            data.categoryId &&
            !(await tx.roomCategory.findFirst({
              where: { id: data.categoryId, hotelId, active: true },
            }))
          )
            throw new AppError(400, "Loại phòng không hợp lệ.");
          if (
            data.facilityIds &&
            (await tx.facility.count({
              where: { hotelId, id: { in: data.facilityIds } },
            })) !== new Set(data.facilityIds).size
          )
            throw new AppError(400, "Tiện nghi không hợp lệ.");
          if ("names" in data) {
            const { names, facilityIds, ...fields } = data;
            const result = [];
            for (const name of names)
              result.push(
                await tx.room.create({
                  data: {
                    hotelId,
                    name,
                    ...fields,
                    facilities: {
                      create: facilityIds.map((facilityId) => ({ facilityId })),
                    },
                  },
                }),
              );
            await audit(tx, ctx, "ROOMS_CREATED", result[0].id);
            return result;
          }
          const room = await lockRoom(tx, hotelId, entityId);
          if (
            await tx.stay.count({
              where: { hotelId, roomId: entityId, status: "ACTIVE" },
            })
          )
            throw new AppError(
              409,
              "Phòng đang có khách. Hãy hoàn tất lượt ở trước khi sửa.",
            );
          if (
            ctx.member.role !== "OWNER" &&
            !ctx.member.permissions.includes("pricing") &&
            room.operationalStatus !== "CLEANING"
          )
            throw new AppError(403, "Chỉ có thể xác nhận phòng đã dọn.");
          const { facilityIds, customPrices, ...fields } = data;
          if (
            customPrices &&
            Object.keys(customPrices).some(
              (planId) => !room.category.plans.some((p) => p.planId === planId),
            )
          )
            throw new AppError(400, "Gói giá riêng không thuộc loại phòng.");
          if (facilityIds) {
            await tx.roomFacility.deleteMany({
              where: { hotelId, roomId: entityId },
            });
            await tx.roomFacility.createMany({
              data: facilityIds.map((facilityId) => ({
                hotelId,
                roomId: entityId,
                facilityId,
              })),
            });
          }
          const result = await tx.room.update({
            where: { id: entityId },
            data: {
              ...fields,
              ...(customPrices !== undefined
                ? {
                    customPrices:
                      customPrices === null
                        ? (await import("../generated/prisma/client")).Prisma
                            .DbNull
                        : customPrices,
                  }
                : {}),
            },
          });
          await audit(tx, ctx, "ROOM_UPDATED", result.id);
          return result;
        }),
      );
    }
    if (resource === "quotes" && method === "POST") {
      const data = z
        .object({
          roomId: z.string(),
          planId: z.string(),
          rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]),
          checkout: z.string().datetime().optional(),
        })
        .parse(await request.json());
      return json(
        await db.$transaction(async (tx) => {
          const { snapshot } = await snapshotFor(
            tx,
            ctx,
            data.roomId,
            data.planId,
            data.rentalType,
          );
          const checkIn = new Date();
          return {
            snapshot,
            checkIn,
            ...calculatePrice(snapshot, checkIn, data.checkout ?? checkIn),
          };
        }),
      );
    }
    if (resource === "stays" && method === "POST") {
      if (!entityId) return json(await checkIn(ctx, await request.json(), key));
      if (action === "extend")
        return json(await extendStay(ctx, entityId, await request.json(), key));
      if (action === "move" || action === "move-quote") {
        const data = moveRoomInput.parse(await request.json());
        return json(
          await changeStayPricing(
            ctx,
            entityId,
            data,
            key,
            action === "move-quote",
            data.roomId,
          ),
        );
      }
      if (action === "pricing-quote" || action === "pricing-change")
        return json(
          await changeStayPricing(
            ctx,
            entityId,
            await request.json(),
            key,
            action === "pricing-quote",
          ),
        );
      if (action === "charges") {
        if (path[5] && path[6] === "void")
          return json(await voidCharge(ctx, entityId, path[5], key));
        if (!path[5])
          return json(
            await addCharge(ctx, entityId, await request.json(), key),
          );
      }
      if (action === "checkout")
        return json(await checkout(ctx, entityId, await request.json(), key));
    }
    if (resource === "customers") {
      if (entityId && action === "delete" && method === "POST")
        return json(await deleteCustomer(ctx, entityId, key));
      if (action === "sensitive" && method === "GET") {
        await authorize(hotelId, "sensitive");
        const row = await db.customer.findFirst({
          where: { id: entityId, hotelId },
        });
        if (!row) throw new AppError(404, "Không tìm thấy khách.");
        await db.$transaction((tx) =>
          audit(tx, ctx, "CUSTOMER_SENSITIVE_VIEW", entityId),
        );
        return json({
          identity: decrypt(row.identityEncrypted),
          phone: row.phoneEncrypted ? decrypt(row.phoneEncrypted) : "",
        });
      }
      if (entityId && method === "GET")
        return json(await customerHistory(hotelId, entityId));
      if (method === "GET")
        return json(
          await findCustomers(hotelId, url.searchParams.get("q") ?? ""),
        );
      if (method === "POST") {
        const data = guestInput.parse(await request.json());
        const customer = await db.$transaction(async (tx) => {
          const saved = await saveCustomer(tx, hotelId, data);
          await audit(tx, ctx, "CUSTOMER_CREATED", saved.id);
          return saved;
        });
        return json({ id: customer.id, name: customer.name });
      }
    }
    if (resource === "guest-export" && method === "GET") {
      await authorize(hotelId, "guestExport");
      const range = z
        .object({ from: z.string().date(), to: z.string().date() })
        .parse(Object.fromEntries(url.searchParams));
      const { localRange } = await import("../domain/pricing/engine");
      const { start, end } = localRange(
        range.from,
        range.to,
        ctx.hotel.timezone,
      );
      const guests = await db.stayGuest.findMany({
        where: { hotelId, stay: { checkIn: { gte: start, lt: end } } },
        include: { customer: true, stay: { include: { room: true } } },
      });
      await db.$transaction((tx) => audit(tx, ctx, "GUEST_EXPORT", hotelId));
      return new Response(
        csv([
          ["Họ tên", "Giấy tờ", "Phòng", "Nhận phòng", "Trả phòng"],
          ...guests.map((g) => [
            g.customer.name,
            decrypt(g.customer.identityEncrypted),
            g.stay.room.name,
            g.stay.checkIn.toLocaleString("vi-VN", {
              timeZone: ctx.hotel.timezone,
              hour12: false,
            }),
            g.stay.checkOut?.toLocaleString("vi-VN", {
              timeZone: ctx.hotel.timezone,
              hour12: false,
            }) ?? "",
          ]),
        ]),
        {
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition":
              'attachment; filename="guest-registration.csv"',
            "Cache-Control": "no-store",
          },
        },
      );
    }
    if (resource === "invoices") {
      if (method === "POST" && action === "payments")
        return json(
          await recordPayment(ctx, entityId, await request.json(), key),
        );
      if (method === "GET") {
        const include = {
          payments: true,
          items: true,
          stay: { include: { room: true } },
        };
        if (entityId) {
          const invoice = await db.invoice.findFirst({
            where: { id: entityId, hotelId },
            include,
          });
          if (!invoice) throw new AppError(404, "Không tìm thấy hóa đơn.");
          return json(invoice);
        }
        const cursor = url.searchParams.get("cursor");
        if (
          cursor &&
          !(await db.invoice.findFirst({ where: { id: cursor, hotelId } }))
        )
          throw new AppError(404, "Không tìm thấy hóa đơn.");
        return json(
          await db.invoice.findMany({
            where: { hotelId },
            include,
            orderBy: [{ createdAt: "desc" }, { id: "desc" }],
            take: 200,
            ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
          }),
        );
      }
    }
    if (resource === "dashboard" && method === "GET") {
      const today = Temporal.Now.zonedDateTimeISO(
        ctx.hotel.timezone,
      ).toPlainDate();
      const [rooms, todayReport, trend, recent] = await Promise.all([
        roomDashboard(ctx),
        reports(ctx, today.toString(), today.toString()),
        reports(ctx, today.subtract({ days: 6 }).toString(), today.toString()),
        db.auditLog.findMany({
          where: { hotelId },
          orderBy: { createdAt: "desc" },
          take: 10,
        }),
      ]);
      return json({
        rooms,
        today: todayReport,
        trend,
        recent,
        now: new Date(),
      });
    }
    if (resource === "reports" && method === "GET") {
      const params = z
        .object({
          from: z.string().date(),
          to: z.string().date(),
          roomId: z.string().optional(),
          categoryId: z.string().optional(),
          rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]).optional(),
          method: z.enum(["CASH", "TRANSFER"]).optional(),
        })
        .parse(
          Object.fromEntries(
            [...url.searchParams].filter(([k]) => k !== "format"),
          ),
        );
      const result = await reports(ctx, params.from, params.to, params);
      if (url.searchParams.get("format") === "csv")
        return new Response(
          csv([
            [
              "Hóa đơn",
              "Phòng",
              `Thời gian thu (${ctx.hotel.timezone})`,
              "Phương thức",
              "Số tiền",
            ],
            ...result.payments.map((p) => [
              p.invoice,
              p.room,
              p.createdAt.toLocaleString("vi-VN", {
                timeZone: ctx.hotel.timezone,
                hour12: false,
              }),
              p.method,
              p.amount,
            ]),
          ]),
          {
            headers: {
              "Content-Type": "text/csv; charset=utf-8",
              "Content-Disposition": 'attachment; filename="revenue.csv"',
            },
          },
        );
      return json(result);
    }
    if (resource === "settings" && method === "PATCH") {
      const data = settingsInput.parse(await request.json());
      return json(
        await db.$transaction(async (tx) => {
          await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${hotelId + ":configuration"}, 0))`;
          const currentHotel = await tx.hotel.findUniqueOrThrow({
            where: { id: hotelId },
          });
          if (
            data.currency !== currentHotel.currency &&
            (await tx.stay.count({ where: { hotelId } }))
          )
            throw new AppError(409, "Tiền tệ được cố định khi đã có lượt ở.");
          const hotel = await tx.hotel.update({ where: { id: hotelId }, data });
          await audit(tx, ctx, "SETTINGS_UPDATED", hotelId);
          return hotel;
        }),
      );
    }
    if (resource === "policy" && method === "POST") {
      const data = policyInput.parse(await request.json());
      return json(
        await db.$transaction(async (tx) => {
          await tx.$queryRaw`SELECT id FROM "Hotel" WHERE id=${hotelId} FOR UPDATE`;
          if (data.conversionPlanId) {
            const plan = await tx.pricingPlan.findFirst({
              where: { hotelId, id: data.conversionPlanId, active: true },
            });
            if (
              !plan ||
              (data.conversionRentalType === "DAILY"
                ? !plan.dailyEnabled
                : !plan.overnightEnabled)
            )
              throw new AppError(400, "Gói chuyển đổi không hợp lệ.");
          }
          const previous = await tx.rentalPolicy.findFirstOrThrow({
            where: { hotelId },
            orderBy: { version: "desc" },
          });
          const policy = await tx.rentalPolicy.create({
            data: { hotelId, ...data, version: previous.version + 1 },
          });
          await audit(tx, ctx, "POLICY_CREATED", policy.id);
          return policy;
        }),
      );
    }
    if (resource === "plans" && ["POST", "PATCH"].includes(method)) {
      const { categoryIds, ...data } = planInput.parse(await request.json());
      return json(
        await db.$transaction(async (tx) => {
          if (
            (await tx.roomCategory.count({
              where: { hotelId, id: { in: categoryIds } },
            })) !== new Set(categoryIds).size
          )
            throw new AppError(400, "Loại phòng không hợp lệ.");
          if (
            entityId &&
            !(await tx.pricingPlan.findFirst({
              where: { hotelId, id: entityId },
            }))
          )
            throw new AppError(404, "Không tìm thấy gói.");
          const plan = entityId
            ? await tx.pricingPlan.update({
                where: { id: entityId },
                data: { ...data, version: { increment: 1 } },
              })
            : await tx.pricingPlan.create({ data: { hotelId, ...data } });
          await tx.roomCategoryPricingPlan.deleteMany({
            where: { hotelId, planId: plan.id },
          });
          await tx.roomCategoryPricingPlan.createMany({
            data: categoryIds.map((categoryId) => ({
              hotelId,
              planId: plan.id,
              categoryId,
            })),
          });
          await audit(tx, ctx, "PLAN_SAVED", plan.id);
          return plan;
        }),
      );
    }
    if (
      ["floors", "categories", "facilities"].includes(resource) &&
      ["POST", "PATCH"].includes(method)
    ) {
      const data = nameInput.parse(await request.json());
      return json(
        await db.$transaction(async (tx) => {
          if (entityId) {
            if (resource === "facilities")
              throw new AppError(400, "Tiện nghi chỉ hỗ trợ thêm mới.");
            if (resource === "floors")
              await tx.$queryRaw`SELECT id FROM "Room" WHERE "hotelId"=${hotelId} AND "floorId"=${entityId} ORDER BY id FOR UPDATE`;
            else
              await tx.$queryRaw`SELECT id FROM "Room" WHERE "hotelId"=${hotelId} AND "categoryId"=${entityId} ORDER BY id FOR UPDATE`;
            const where =
              resource === "floors"
                ? { floorId: entityId }
                : { categoryId: entityId };
            if (
              await tx.stay.count({
                where: { hotelId, status: "ACTIVE", room: where },
              })
            )
              throw new AppError(409, "Còn phòng đang có khách.");
            if (resource === "floors") {
              const row = await tx.floor.updateMany({
                where: { hotelId, id: entityId },
                data,
              });
              if (!row.count) throw new AppError(404, "Không tìm thấy tầng.");
            } else
              await tx.roomCategory.updateMany({
                where: { hotelId, id: entityId },
                data: { name: data.name, active: data.active },
              });
            if (data.active === false)
              await tx.room.updateMany({
                where: { hotelId, ...where },
                data: { active: false },
              });
          } else if (resource === "floors")
            await tx.floor.create({ data: { hotelId, ...data } });
          else if (resource === "categories")
            await tx.roomCategory.create({
              data: { hotelId, name: data.name },
            });
          else await tx.facility.create({ data: { hotelId, name: data.name } });
          await audit(tx, ctx, "CONFIG_SAVED", entityId ?? resource);
          return { ok: true };
        }),
      );
    }
    if (resource === "employees") {
      if (method === "GET")
        return json(
          await db.hotelMembership.findMany({
            where: { hotelId },
            select: {
              id: true,
              userId: true,
              role: true,
              permissions: true,
              active: true,
              user: { select: { name: true, email: true } },
            },
          }),
        );
      if (method === "POST") {
        const data = z
          .object({
            email: z.email(),
            name: z.string().min(2).max(160),
            password: z.string().min(12).max(128).optional(),
            permissions: z.array(z.enum(permissions)).default([]),
            active: z.boolean().default(true),
          })
          .parse(await request.json());
        return json(
          await db.$transaction(async (tx) => {
            let employee = await tx.user.findUnique({
              where: { email: data.email.toLowerCase() },
            });
            if (!employee) {
              if (!data.password)
                throw new AppError(
                  400,
                  "Tài khoản mới cần mật khẩu ít nhất 12 ký tự.",
                );
              employee = await tx.user.create({
                data: {
                  email: data.email.toLowerCase(),
                  name: data.name,
                  passwordHash: await hashPassword(data.password),
                },
              });
            }
            const existing = await tx.hotelMembership.findUnique({
              where: { hotelId_userId: { hotelId, userId: employee.id } },
            });
            if (existing?.role === "OWNER")
              throw new AppError(400, "Không thể sửa quyền chủ tại đây.");
            const result = await tx.hotelMembership.upsert({
              where: { hotelId_userId: { hotelId, userId: employee.id } },
              update: { permissions: data.permissions, active: data.active },
              create: {
                hotelId,
                userId: employee.id,
                permissions: data.permissions,
                active: data.active,
              },
            });
            await audit(tx, ctx, "EMPLOYEE_SAVED", result.id);
            return { id: result.id };
          }),
        );
      }
    }
    if (resource === "audit" && method === "GET")
      return json(
        await db.auditLog.findMany({
          where: { hotelId },
          orderBy: { createdAt: "desc" },
          take: 200,
        }),
      );
    throw new AppError(404, "Không tìm thấy API.");
  } catch (error) {
    if (error instanceof SyntaxError)
      return NextResponse.json(
        { error: "JSON không hợp lệ." },
        { status: 400 },
      );
    if (error instanceof PricingError)
      return NextResponse.json({ error: error.message }, { status: 400 });
    if (error instanceof ZodError)
      return NextResponse.json(
        {
          error: error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join(" · "),
        },
        { status: 400 },
      );
    if (error instanceof AppError)
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    const code = (error as { code?: string }).code;
    if (code === "P2002")
      return NextResponse.json(
        { error: "Dữ liệu bị trùng hoặc thao tác đồng thời. Hãy tải lại." },
        { status: 409 },
      );
    if (code === "P2003" || code === "P2025")
      return NextResponse.json(
        { error: "Dữ liệu liên quan không hợp lệ." },
        { status: 400 },
      );
    console.error("Request failed", {
      type: error instanceof Error ? error.name : "unknown",
      code,
    });
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu. Vui lòng thử lại." },
      { status: 500 },
    );
  }
}
