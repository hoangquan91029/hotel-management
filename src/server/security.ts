import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
  createHash,
} from "node:crypto";
import { cookies } from "next/headers.js";
import argon2 from "argon2";
import { db } from "./db";

export class AppError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
function key() {
  const value = process.env.DATA_KEY;
  if (!value || !/^[a-f0-9]{64}$/i.test(value))
    throw new Error("DATA_KEY phải có 64 ký tự hex.");
  return Buffer.from(value, "hex");
}
export function encrypt(value: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const bytes = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), bytes]).toString("base64");
}
export function decrypt(value: string) {
  const bytes = Buffer.from(value, "base64");
  const cipher = createDecipheriv("aes-256-gcm", key(), bytes.subarray(0, 12));
  cipher.setAuthTag(bytes.subarray(12, 28));
  return Buffer.concat([
    cipher.update(bytes.subarray(28)),
    cipher.final(),
  ]).toString("utf8");
}
export function lookupHash(hotelId: string, value: string) {
  return createHmac("sha256", key())
    .update(`${hotelId}:${value.replace(/[\s-]/g, "").toLowerCase()}`)
    .digest("hex");
}
export function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}
export const hashPassword = (value: string) =>
  argon2.hash(value, { type: argon2.argon2id });
export const permissions = [
  "reports",
  "discount",
  "sensitive",
  "guestExport",
  "pricing",
  "employees",
  "settings",
  "audit",
] as const;
export async function currentUser() {
  const token = (await cookies()).get("hy_session")?.value;
  if (!token) throw new AppError(401, "Vui lòng đăng nhập.");
  const session = await db.session.findUnique({
    where: { id: digest(token) },
    include: { user: true },
  });
  if (!session || session.expiresAt < new Date() || !session.user.active)
    throw new AppError(401, "Phiên đăng nhập đã hết hạn.");
  return session.user;
}
export async function authorize(hotelId: string, permission?: string) {
  const user = await currentUser();
  const member = await db.hotelMembership.findUnique({
    where: { hotelId_userId: { hotelId, userId: user.id } },
    include: { hotel: true },
  });
  if (
    !member?.active ||
    (permission &&
      member.role !== "OWNER" &&
      !member.permissions.includes(permission))
  )
    throw new AppError(403, "Bạn không có quyền thực hiện thao tác này.");
  return { user, member, hotel: member.hotel, hotelId };
}
export type Context = Awaited<ReturnType<typeof authorize>>;
export async function rateLimit(id: string, maximum: number, windowMs: number) {
  const now = new Date();
  await db.rateLimit.deleteMany({ where: { expiresAt: { lt: now } } });
  const row = await db.$queryRaw<Array<{ count: number }>>`
    INSERT INTO "RateLimit" (id, count, "expiresAt") VALUES (${id}, 1, ${new Date(now.getTime() + windowMs)})
    ON CONFLICT (id) DO UPDATE SET count = CASE WHEN "RateLimit"."expiresAt" < ${now} THEN 1 ELSE "RateLimit".count + 1 END,
    "expiresAt" = CASE WHEN "RateLimit"."expiresAt" < ${now} THEN EXCLUDED."expiresAt" ELSE "RateLimit"."expiresAt" END RETURNING count`;
  if (row[0].count > maximum)
    throw new AppError(429, "Quá nhiều yêu cầu. Vui lòng thử lại sau.");
}
export async function login(email: string, password: string) {
  await rateLimit(`login:${digest(email)}`, 10, 15 * 60000);
  const user = await db.user.findUnique({
    where: { email: email.toLowerCase() },
  });
  const valid = await argon2.verify(
    user?.passwordHash ?? (await hashPassword("dummy-password-check")),
    password,
  );
  if (!user?.active || !valid)
    throw new AppError(401, "Email hoặc mật khẩu không đúng.");
  const token = randomBytes(32).toString("hex");
  await db.session.create({
    data: {
      id: digest(token),
      userId: user.id,
      expiresAt: new Date(Date.now() + 12 * 3600000),
    },
  });
  (await cookies()).set("hy_session", token, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "lax",
    path: "/",
    maxAge: 12 * 3600,
  });
  return { id: user.id, name: user.name };
}
export function checkOrigin(request: Request) {
  if (request.method === "GET" || request.method === "HEAD") return;
  if (request.headers.get("origin") !== process.env.APP_ORIGIN)
    throw new AppError(403, "Nguồn yêu cầu không hợp lệ.");
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    throw new AppError(415, "Yêu cầu JSON.");
}
