"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn2, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
    } catch (e2) {
      throw err = [e2], e2;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e2) {
      throw mod = 0, e2;
    }
  };
  var __copyProps = (to2, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to2, key) && key !== except)
          __defProp(to2, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to2;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // <define:__MODELS__>
  var define_MODELS_default;
  var init_define_MODELS = __esm({
    "<define:__MODELS__>"() {
      define_MODELS_default = [{ name: "User", code: "model User {\n  id String @id @default(uuid())\n  email String @unique\n  name String\n  passwordHash String\n  active Boolean @default(true)\n  sessions Session[]\n  memberships HotelMembership[]\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n}", relations: ["String", "String", "String", "String", "Boolean", "Session", "HotelMembership", "DateTime"] }, { name: "Session", code: "model Session {\n  id String @id\n  userId String\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n  expiresAt DateTime @db.Timestamptz(3)\n  @@index([expiresAt])\n}", relations: ["String", "String", "User", "DateTime"] }, { name: "RateLimit", code: "model RateLimit {\n  id String @id\n  count Int @default(1)\n  expiresAt DateTime @db.Timestamptz(3)\n}", relations: ["String", "Int", "DateTime"] }, { name: "Hotel", code: 'model Hotel {\n  id String @id @default(uuid())\n  name String\n  address String @default("")\n  phone String @default("")\n  logo String @default("")\n  primaryColor String @default("#91425D")\n  currency String @default("VND")\n  timezone String @default("Asia/Ho_Chi_Minh")\n  allowDebt Boolean @default(false)\n  cleaningRequired Boolean @default(true)\n  invoiceSequence Int @default(0)\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  memberships HotelMembership[]\n  floors Floor[]\n  categories RoomCategory[]\n  plans PricingPlan[]\n  policies RentalPolicy[]\n  facilities Facility[]\n  customers Customer[]\n}', relations: ["String", "String", "String", "String", "String", "String", "String", "String", "Boolean", "Boolean", "Int", "DateTime", "HotelMembership", "Floor", "RoomCategory", "PricingPlan", "RentalPolicy", "Facility", "Customer"] }, { name: "HotelMembership", code: 'model HotelMembership {\n  id String @id @default(uuid())\n  hotelId String\n  userId String\n  role String @default("RECEPTIONIST")\n  permissions String[] @default([])\n  active Boolean @default(true)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  user User @relation(fields: [userId], references: [id], onDelete: Restrict)\n  @@unique([hotelId, userId])\n}', relations: ["String", "String", "String", "String", "String", "Boolean", "Hotel", "User"] }, { name: "Floor", code: "model Floor {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  sortOrder Int @default(0)\n  active Boolean @default(true)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  rooms Room[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}", relations: ["String", "String", "String", "Int", "Boolean", "Hotel", "Room"] }, { name: "RoomCategory", code: "model RoomCategory {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  active Boolean @default(true)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  rooms Room[]\n  plans RoomCategoryPricingPlan[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}", relations: ["String", "String", "String", "Boolean", "Hotel", "Room", "RoomCategoryPricingPlan"] }, { name: "Room", code: 'model Room {\n  id String @id @default(uuid())\n  hotelId String\n  floorId String\n  categoryId String\n  name String\n  capacity Int @default(2)\n  notes String @default("")\n  active Boolean @default(true)\n  operationalStatus String @default("READY")\n  customPrices Json?\n  floor Floor @relation(fields: [floorId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  category RoomCategory @relation(fields: [categoryId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  facilities RoomFacility[]\n  stays Stay[]\n  availability RoomAvailability[]\n  movesFrom RoomMove[] @relation("MoveFrom")\n  movesTo RoomMove[] @relation("MoveTo")\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n  @@index([hotelId, active, operationalStatus])\n}', relations: ["String", "String", "String", "String", "String", "Int", "String", "Boolean", "String", "Json", "Floor", "RoomCategory", "RoomFacility", "Stay", "RoomAvailability", "RoomMove", "RoomMove"] }, { name: "Facility", code: "model Facility {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  rooms RoomFacility[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}", relations: ["String", "String", "String", "Hotel", "RoomFacility"] }, { name: "RoomFacility", code: "model RoomFacility {\n  hotelId String\n  roomId String\n  facilityId String\n  room Room @relation(fields: [roomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  facility Facility @relation(fields: [facilityId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@id([roomId, facilityId])\n}", relations: ["String", "String", "String", "Room", "Facility"] }, { name: "PricingPlan", code: "model PricingPlan {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  hourlyEnabled Boolean @default(true)\n  dailyEnabled Boolean @default(true)\n  overnightEnabled Boolean @default(true)\n  firstHour Int\n  subsequentHour Int\n  daily Int\n  overnight Int\n  active Boolean @default(true)\n  version Int @default(1)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  categories RoomCategoryPricingPlan[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}", relations: ["String", "String", "String", "Boolean", "Boolean", "Boolean", "Int", "Int", "Int", "Int", "Boolean", "Int", "Hotel", "RoomCategoryPricingPlan"] }, { name: "RoomCategoryPricingPlan", code: "model RoomCategoryPricingPlan {\n  hotelId String\n  categoryId String\n  planId String\n  category RoomCategory @relation(fields: [categoryId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  plan PricingPlan @relation(fields: [planId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@id([categoryId, planId])\n}", relations: ["String", "String", "String", "RoomCategory", "PricingPlan"] }, { name: "RentalPolicy", code: "model RentalPolicy {\n  id String @id @default(uuid())\n  hotelId String\n  version Int @default(1)\n  hourlyGrace Int @default(10)\n  overtimeGrace Int @default(30)\n  overtimePrice Int @default(20000)\n  overnightCheckoutHour Int @default(12)\n  conversionAfterHours Int?\n  conversionRentalType String?\n  conversionPlanId String?\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  @@unique([hotelId, version])\n}", relations: ["String", "String", "Int", "Int", "Int", "Int", "Int", "Int", "String", "String", "Hotel"] }, { name: "Customer", code: 'model Customer {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  deletedAt DateTime? @db.Timestamptz(3)\n  identityEncrypted String\n  identityHash String\n  phoneEncrypted String?\n  phoneHash String?\n  birthDate String?\n  notes String @default("")\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  lastVisit DateTime? @db.Timestamptz(3)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  guests StayGuest[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, identityHash])\n  @@index([hotelId, phoneHash])\n  @@index([hotelId, name])\n}', relations: ["String", "String", "String", "DateTime", "String", "String", "String", "String", "String", "String", "DateTime", "DateTime", "Hotel", "StayGuest"] }, { name: "Stay", code: 'model Stay {\n  id String @id @default(uuid())\n  hotelId String\n  roomId String\n  rentalType String\n  status String @default("ACTIVE")\n  checkIn DateTime @db.Timestamptz(3)\n  checkOut DateTime? @db.Timestamptz(3)\n  deadline DateTime? @db.Timestamptz(3)\n  plannedCheckout DateTime? @db.Timestamptz(3)\n  createdBy String\n  room Room @relation(fields: [roomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  guests StayGuest[]\n  moves RoomMove[]\n  pricingChanges StayPricingChange[]\n  charges StayCharge[]\n  snapshot StayPriceSnapshot?\n  invoice Invoice?\n  @@unique([id, hotelId])\n  @@index([hotelId, status, checkIn])\n}', relations: ["String", "String", "String", "String", "String", "DateTime", "DateTime", "DateTime", "DateTime", "String", "Room", "StayGuest", "RoomMove", "StayPricingChange", "StayCharge", "StayPriceSnapshot", "Invoice"] }, { name: "StayGuest", code: "model StayGuest {\n  hotelId String\n  stayId String\n  customerId String\n  primary Boolean @default(false)\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  customer Customer @relation(fields: [customerId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@id([stayId, customerId])\n}", relations: ["String", "String", "String", "Boolean", "Stay", "Customer"] }, { name: "StayPriceSnapshot", code: "model StayPriceSnapshot {\n  @@unique([stayId, hotelId])\n  id String @id @default(uuid())\n  hotelId String\n  stayId String @unique\n  data Json\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n}", relations: ["String", "String", "String", "Json", "Stay"] }, { name: "Invoice", code: "model Invoice {\n  @@unique([stayId, hotelId])\n  id String @id @default(uuid())\n  hotelId String\n  stayId String @unique\n  number String\n  total Int\n  discount Int @default(0)\n  issuedBy String\n  hotelSnapshot Json\n  detail Json\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  items InvoiceItem[]\n  payments Payment[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, number])\n  @@index([hotelId, createdAt])\n}", relations: ["String", "String", "String", "String", "Int", "Int", "String", "Json", "Json", "DateTime", "Stay", "InvoiceItem", "Payment"] }, { name: "InvoiceItem", code: "model InvoiceItem {\n  id String @id @default(uuid())\n  hotelId String\n  invoiceId String\n  description String\n  amount Int\n  invoice Invoice @relation(fields: [invoiceId, hotelId], references: [id, hotelId], onDelete: Restrict)\n}", relations: ["String", "String", "String", "String", "Int", "Invoice"] }, { name: "Payment", code: "model Payment {\n  id String @id @default(uuid())\n  hotelId String\n  invoiceId String\n  amount Int\n  method String\n  recordedBy String\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  invoice Invoice @relation(fields: [invoiceId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, createdAt])\n}", relations: ["String", "String", "String", "Int", "String", "String", "DateTime", "Invoice"] }, { name: "AuditLog", code: "model AuditLog {\n  id String @id @default(uuid())\n  hotelId String\n  userId String\n  action String\n  entityId String\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  @@index([hotelId, createdAt])\n}", relations: ["String", "String", "String", "String", "String", "DateTime"] }, { name: "Idempotency", code: "model Idempotency {\n  id String @id @default(uuid())\n  hotelId String\n  key String\n  operation String\n  requestHash String\n  response Json\n  @@unique([hotelId, key])\n}", relations: ["String", "String", "String", "String", "String", "Json"] }, { name: "RoomAvailability", code: "model RoomAvailability {\n  id String @id @default(uuid())\n  hotelId String\n  roomId String\n  startedAt DateTime @default(now()) @db.Timestamptz(3)\n  endedAt DateTime? @db.Timestamptz(3)\n  room Room @relation(fields: [roomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, startedAt])\n}", relations: ["String", "String", "String", "DateTime", "DateTime", "Room"] }, { name: "StayCharge", code: "model StayCharge {\n  id String @id @default(uuid())\n  hotelId String\n  stayId String\n  description String\n  amount Int\n  createdBy String\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  voidedAt DateTime? @db.Timestamptz(3)\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, stayId])\n}", relations: ["String", "String", "String", "String", "Int", "String", "DateTime", "DateTime", "Stay"] }, { name: "StayPricingChange", code: "model StayPricingChange {\n  id String @id @default(uuid())\n  hotelId String\n  stayId String\n  startsAt DateTime @db.Timestamptz(3)\n  snapshot Json\n  changedBy String\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@unique([stayId, startsAt])\n  @@index([hotelId, stayId])\n}", relations: ["String", "String", "String", "DateTime", "Json", "String", "Stay"] }, { name: "RoomMove", code: 'model RoomMove {\n  id String @id @default(uuid())\n  hotelId String\n  stayId String\n  fromRoomId String\n  toRoomId String\n  startsAt DateTime @db.Timestamptz(3)\n  movedBy String\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  fromRoom Room @relation("MoveFrom", fields: [fromRoomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  toRoom Room @relation("MoveTo", fields: [toRoomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, stayId, startsAt])\n}', relations: ["String", "String", "String", "String", "String", "DateTime", "String", "Stay", "Room", "Room"] }];
    }
  });

  // <define:__SOURCES__>
  var define_SOURCES_default;
  var init_define_SOURCES = __esm({
    "<define:__SOURCES__>"() {
      define_SOURCES_default = { "src/app/api/[...path]/route.ts": 'import { handle } from "@/server/api";\nexport const runtime = "nodejs";\nexport const dynamic = "force-dynamic";\nconst route = async (\n  request: Request,\n  context: { params: Promise<{ path: string[] }> },\n) => {\n  const response = await handle(request, (await context.params).path);\n  response.headers.set("Cache-Control", "private, no-store");\n  return response;\n};\nexport { route as GET, route as POST, route as PATCH };\n', "src/app/invoices/[id]/page.tsx": 'import Link from "next/link";\nimport { authorize } from "@/server/security";\nimport { db } from "@/server/db";\nimport { notFound, redirect } from "next/navigation";\nimport { money, rentalLabels, time } from "@/lib/client";\nimport type { Estimate, Hotel } from "@/lib/types";\nimport { PrintButton } from "@/components/print-button";\nexport const dynamic = "force-dynamic";\nexport default async function InvoicePage({\n  params,\n  searchParams,\n}: {\n  params: Promise<{ id: string }>;\n  searchParams: Promise<{ hotel?: string }>;\n}) {\n  const { id } = await params;\n  const { hotel } = await searchParams;\n  if (!hotel) notFound();\n  try {\n    await authorize(hotel);\n  } catch {\n    redirect("/login");\n  }\n  const invoice = await db.invoice.findFirst({\n    where: { id, hotelId: hotel },\n    include: { items: true, payments: true, stay: true },\n  });\n  if (!invoice) notFound();\n  const info = invoice.hotelSnapshot as unknown as Hotel & { roomName: string };\n  const detail = invoice.detail as unknown as Estimate;\n  const paid = invoice.payments.reduce((s, p) => s + p.amount, 0);\n  return (\n    <main className="invoice-page">\n      <div className="print-actions">\n        <Link href="/">V\u1EC1 qu\u1EA3n l\xFD</Link>\n        <PrintButton />\n      </div>\n      <header>\n        <span className="eyebrow">H\xD3A \u0110\u01A0N THANH TO\xC1N</span>\n        <h1>{info.name}</h1>\n        <p>\n          {info.address} \xB7 {info.phone}\n        </p>\n        <h2>{invoice.number}</h2>\n      </header>\n      <dl className="details">\n        <dt>Ph\xF2ng</dt>\n        <dd>{info.roomName}</dd>\n        <dt>Lo\u1EA1i thu\xEA</dt>\n        <dd>{rentalLabels[detail.rentalType]}</dd>\n        <dt>Nh\u1EADn ph\xF2ng</dt>\n        <dd>{time(invoice.stay.checkIn.toISOString(), info.timezone)}</dd>\n        <dt>Tr\u1EA3 ph\xF2ng</dt>\n        <dd>{time(invoice.stay.checkOut?.toISOString(), info.timezone)}</dd>\n        <dt>Th\u1EDDi l\u01B0\u1EE3ng</dt>\n        <dd>\n          {detail.elapsedMinutes} ph\xFAt \xB7 {detail.billableHours} gi\u1EDD t\xEDnh ph\xED \xB7{" "}\n          {detail.overtimeHours} gi\u1EDD ph\u1EE5 thu\n        </dd>\n        <dt>L\u1EC5 t\xE2n</dt>\n        <dd>{invoice.issuedBy}</dd>\n      </dl>\n      <table>\n        <thead>\n          <tr>\n            <th>N\u1ED9i dung</th>\n            <th>S\u1ED1 ti\u1EC1n</th>\n          </tr>\n        </thead>\n        <tbody>\n          {invoice.items\n            .filter((i) => i.amount !== 0 || i.description.startsWith("Ch\u1EB7ng "))\n            .map((i) => (\n              <tr key={i.id}>\n                <td>{i.description}</td>\n                <td>{money(i.amount, info.currency)}</td>\n              </tr>\n            ))}\n        </tbody>\n      </table>\n      <div className="invoice-total">\n        <span>T\u1ED5ng thanh to\xE1n</span>\n        <strong>{money(invoice.total, info.currency)}</strong>\n      </div>\n      <dl className="details">\n        <dt>\u0110\xE3 thu</dt>\n        <dd>{money(paid, info.currency)}</dd>\n        <dt>C\xF2n l\u1EA1i</dt>\n        <dd>{money(invoice.total - paid, info.currency)}</dd>\n      </dl>\n      <h3>L\u1ECBch s\u1EED thanh to\xE1n</h3>\n      {invoice.payments.map((p) => (\n        <div className="row-button" key={p.id}>\n          <span>\n            {time(p.createdAt.toISOString(), info.timezone)} \xB7{" "}\n            {p.method === "CASH" ? "Ti\u1EC1n m\u1EB7t" : "Chuy\u1EC3n kho\u1EA3n"}\n          </span>\n          <strong>{money(p.amount, info.currency)}</strong>\n        </div>\n      ))}\n      <footer>C\u1EA3m \u01A1n qu\xFD kh\xE1ch \u0111\xE3 l\u01B0u tr\xFA t\u1EA1i {info.name}.</footer>\n    </main>\n  );\n}\n', "src/app/layout.tsx": 'import "./globals.css";\nimport "./inventory.css";\nimport type { Metadata } from "next";\nexport const metadata: Metadata = {\n  title: "Ho\xE0ng Y\u1EBFn \xB7 Qu\u1EA3n l\xFD kh\xE1ch s\u1EA1n",\n  description: "Kh\xF4ng gian v\u1EADn h\xE0nh d\xE0nh cho l\u1EC5 t\xE2n v\xE0 ch\u1EE7 kh\xE1ch s\u1EA1n.",\n};\nexport default function Layout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="vi">\n      <body>{children}</body>\n    </html>\n  );\n}\n', "src/app/login/page.tsx": '"use client";\nimport { useState } from "react";\nimport { KeyRound, Hotel } from "lucide-react";\nimport { api } from "@/lib/client";\nimport { Button } from "@/components/ui/button";\nexport default function Login() {\n  const [error, setError] = useState("");\n  const [busy, setBusy] = useState(false);\n  return (\n    <main className="login-page">\n      <section className="login-brand">\n        <Hotel size={48} />\n        <span className="eyebrow">HO\xC0NG Y\u1EBEN</span>\n        <h1>\n          Ch\u0103m ch\xFAt t\u1EEBng\n          <br />\n          l\u01B0\u1EE3t kh\xE1ch gh\xE9 th\u0103m.\n        </h1>\n        <p>M\u1ED9t kh\xF4ng gian g\u1ECDn g\xE0ng cho m\u1ECDi ho\u1EA1t \u0111\u1ED9ng c\u1EE7a kh\xE1ch s\u1EA1n.</p>\n        <div className="brand-rule" />\n      </section>\n      <section className="login-form">\n        <div className="login-box">\n          <KeyRound className="rose" size={28} />\n          <h2>Ch\xE0o b\u1EA1n tr\u1EDF l\u1EA1i</h2>\n          <p className="muted">\u0110\u0103ng nh\u1EADp \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u ca l\xE0m vi\u1EC7c.</p>\n          <form\n            onSubmit={async (e) => {\n              e.preventDefault();\n              setBusy(true);\n              setError("");\n              const data = new FormData(e.currentTarget);\n              try {\n                await api("auth/login", "POST", {\n                  email: data.get("email"),\n                  password: data.get("password"),\n                });\n                window.location.assign("/");\n              } catch (err) {\n                setError((err as Error).message);\n                setBusy(false);\n              }\n            }}\n          >\n            <label>\n              Email\n              <input\n                name="email"\n                type="email"\n                autoComplete="username"\n                required\n              />\n            </label>\n            <label>\n              M\u1EADt kh\u1EA9u\n              <input\n                name="password"\n                type="password"\n                autoComplete="current-password"\n                required\n              />\n            </label>\n            {error && (\n              <p role="alert" className="error">\n                {error}\n              </p>\n            )}\n            <Button disabled={busy}>\n              {busy ? "\u0110ang \u0111\u0103ng nh\u1EADp\u2026" : "\u0110\u0103ng nh\u1EADp"}\n            </Button>\n          </form>\n          <p className="muted small">\n            Li\xEAn h\u1EC7 ch\u1EE7 kh\xE1ch s\u1EA1n \u0111\u1EC3 \u0111\u01B0\u1EE3c c\u1EA5p t\xE0i kho\u1EA3n.\n          </p>\n        </div>\n      </section>\n    </main>\n  );\n}\n', "src/app/page.tsx": 'import { redirect } from "next/navigation";\nimport { currentUser } from "@/server/security";\nimport { HotelApp } from "@/components/hotel-app";\nexport const dynamic = "force-dynamic";\nexport default async function Page() {\n  try {\n    await currentUser();\n  } catch {\n    redirect("/login");\n  }\n  return <HotelApp />;\n}\n', "src/components/admin.tsx": '"use client";\nimport { useEffect, useState } from "react";\nimport { actionLabels, api, money, time } from "@/lib/client";\nimport type { Audit, Config, Plan, Room } from "@/lib/types";\nimport { Button } from "./ui/button";\nimport { Modal } from "./ui/dialog";\ntype Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;\nconst permissionLabels: Record<string, string> = {\n  reports: "B\xE1o c\xE1o",\n  discount: "Gi\u1EA3m gi\xE1",\n  sensitive: "Xem gi\u1EA5y t\u1EDD",\n  guestExport: "Xu\u1EA5t l\u01B0u tr\xFA",\n  pricing: "Qu\u1EA3n tr\u1ECB ph\xF2ng v\xE0 gi\xE1",\n  employees: "Qu\u1EA3n l\xFD nh\xE2n vi\xEAn",\n  settings: "C\u1EA5u h\xECnh kh\xE1ch s\u1EA1n",\n  audit: "Xem nh\u1EADt k\xFD",\n};\nexport function AdminPanel({\n  config,\n  rooms,\n  run,\n  busy,\n}: {\n  config: Config;\n  rooms: Room[];\n  run: Run;\n  busy: boolean;\n}) {\n  const [tab, setTab] = useState("rooms");\n  const [room, setRoom] = useState<Room | null>();\n  const [plan, setPlan] = useState<Plan | null>();\n  const [error, setError] = useState("");\n  const base = `hotels/${config.hotel.id}`;\n  const allowed = (p: string) =>\n    config.member.role === "OWNER" || config.member.permissions.includes(p);\n  async function save(resource: string, data: unknown, method = "POST") {\n    try {\n      await run(() => api(`${base}/${resource}`, method, data));\n      setError("");\n      return true;\n    } catch (e) {\n      setError((e as Error).message);\n      return false;\n    }\n  }\n  return (\n    <>\n      <div className="section-heading">\n        <div>\n          <h2>Thi\u1EBFt l\u1EADp kh\xF4ng gian v\u1EADn h\xE0nh</h2>\n          <p className="muted">C\u1EA5u h\xECnh theo th\u1EF1c t\u1EBF c\u1EE7a t\u1EEBng c\u01A1 s\u1EDF.</p>\n        </div>\n      </div>\n      <div className="tabs">\n        {[\n          ["rooms", "Ph\xF2ng & t\u1EA7ng", "pricing"],\n          ["pricing", "Gi\xE1 & ch\xEDnh s\xE1ch", "pricing"],\n          ["hotel", "Kh\xE1ch s\u1EA1n", "settings"],\n          ["employees", "Nh\xE2n vi\xEAn", "employees"],\n          ["audit", "Nh\u1EADt k\xFD", "audit"],\n        ]\n          .filter(([, , p]) => allowed(p))\n          .map(([id, label]) => (\n            <button\n              key={id}\n              className={tab === id ? "active" : ""}\n              onClick={() => setTab(id)}\n            >\n              {label}\n            </button>\n          ))}\n      </div>\n      {error && <p className="error">{error}</p>}\n      {tab === "rooms" && allowed("pricing") && (\n        <>\n          <div className="overview-grid">\n            <section className="panel">\n              <h3>T\u1EA7ng</h3>\n              <ConfigNames resource="floors" rows={config.floors} save={save} />\n            </section>\n            <section className="panel">\n              <h3>Lo\u1EA1i ph\xF2ng</h3>\n              <ConfigNames\n                resource="categories"\n                rows={config.categories}\n                save={save}\n              />\n              <h3>Ti\u1EC7n nghi</h3>\n              <p className="muted">\n                {config.facilities.map((f) => f.name).join(" \xB7 ")}\n              </p>\n              <form\n                className="inline-fields"\n                onSubmit={(e) => {\n                  e.preventDefault();\n                  const form = e.currentTarget;\n                  void save("facilities", {\n                    name: new FormData(form).get("name"),\n                  }).then((ok) => {\n                    if (ok) form.reset();\n                  });\n                }}\n              >\n                <input\n                  name="name"\n                  aria-label="T\xEAn ti\u1EC7n nghi m\u1EDBi"\n                  placeholder="Ti\u1EC7n nghi m\u1EDBi"\n                  required\n                />\n                <Button>Th\xEAm</Button>\n              </form>\n            </section>\n          </div>\n          <section className="panel">\n            <div className="section-heading">\n              <h3>Danh s\xE1ch ph\xF2ng</h3>\n              <Button onClick={() => setRoom(null)}>\n                T\u1EA1o ph\xF2ng / t\u1EA1o h\xE0ng lo\u1EA1t\n              </Button>\n            </div>\n            <div className="table-wrap">\n              <table>\n                <thead>\n                  <tr>\n                    <th>Ph\xF2ng</th>\n                    <th>T\u1EA7ng</th>\n                    <th>Lo\u1EA1i</th>\n                    <th>T\xECnh tr\u1EA1ng</th>\n                    <th />\n                  </tr>\n                </thead>\n                <tbody>\n                  {rooms.map((r) => (\n                    <tr key={r.id}>\n                      <td>{r.name}</td>\n                      <td>{r.floor.name}</td>\n                      <td>{r.category.name}</td>\n                      <td>\n                        {r.active\n                          ? r.stay\n                            ? "\u0110ang \u1EDF"\n                            : r.operationalStatus\n                          : "Ng\u1EEBng ho\u1EA1t \u0111\u1ED9ng"}\n                      </td>\n                      <td>\n                        <Button\n                          variant="ghost"\n                          disabled={Boolean(r.stay)}\n                          onClick={() => setRoom(r)}\n                        >\n                          Ch\u1EC9nh s\u1EEDa\n                        </Button>\n                      </td>\n                    </tr>\n                  ))}\n                </tbody>\n              </table>\n            </div>\n          </section>\n        </>\n      )}\n      {tab === "pricing" && allowed("pricing") && (\n        <>\n          <section className="panel">\n            <div className="section-heading">\n              <h3>G\xF3i gi\xE1</h3>\n              <Button onClick={() => setPlan(null)}>Th\xEAm g\xF3i gi\xE1</Button>\n            </div>\n            <div className="table-wrap">\n              <table>\n                <thead>\n                  <tr>\n                    <th>G\xF3i</th>\n                    <th>Gi\u1EDD \u0111\u1EA7u</th>\n                    <th>Gi\u1EDD sau</th>\n                    <th>Ng\xE0y</th>\n                    <th>\u0110\xEAm</th>\n                    <th />\n                  </tr>\n                </thead>\n                <tbody>\n                  {config.plans.map((p) => (\n                    <tr key={p.id}>\n                      <td>\n                        {p.name}\n                        {!p.active ? " \xB7 T\u1EA1m d\u1EEBng" : ""}\n                      </td>\n                      {[\n                        p.firstHour,\n                        p.subsequentHour,\n                        p.daily,\n                        p.overnight,\n                      ].map((v, i) => (\n                        <td key={i}>{money(v, config.hotel.currency)}</td>\n                      ))}\n                      <td>\n                        <Button variant="ghost" onClick={() => setPlan(p)}>\n                          Ch\u1EC9nh gi\xE1\n                        </Button>\n                      </td>\n                    </tr>\n                  ))}\n                </tbody>\n              </table>\n            </div>\n            <p className="muted small">\n              Gi\xE1 m\u1EDBi \xE1p d\u1EE5ng cho l\u01B0\u1EE3t nh\u1EADn ti\u1EBFp theo. L\u01B0\u1EE3t \u0111ang \u1EDF d\xF9ng snapshot\n              l\xFAc nh\u1EADn.\n            </p>\n          </section>\n          <section className="panel">\n            <h3>Ch\xEDnh s\xE1ch \xB7 phi\xEAn b\u1EA3n {config.policy.version}</h3>\n            <form\n              onSubmit={(e) => {\n                e.preventDefault();\n                const f = new FormData(e.currentTarget);\n                void save("policy", {\n                  hourlyGrace: Number(f.get("hourlyGrace")),\n                  overtimeGrace: Number(f.get("overtimeGrace")),\n                  overtimePrice: Number(f.get("overtimePrice")),\n                  overnightCheckoutHour: Number(f.get("overnightCheckoutHour")),\n                  conversionAfterHours: f.get("conversionAfterHours")\n                    ? Number(f.get("conversionAfterHours"))\n                    : null,\n                  conversionRentalType: f.get("conversionAfterHours")\n                    ? f.get("conversionRentalType")\n                    : null,\n                  conversionPlanId: f.get("conversionAfterHours")\n                    ? f.get("conversionPlanId")\n                    : null,\n                });\n              }}\n              key={config.policy.version}\n            >\n              <div className="form-grid">\n                {[\n                  ["hourlyGrace", "\xC2n h\u1EA1n thu\xEA gi\u1EDD (ph\xFAt)"],\n                  ["overtimeGrace", "\xC2n h\u1EA1n ng\xE0y / \u0111\xEAm (ph\xFAt)"],\n                  ["overtimePrice", "Ph\u1EE5 thu m\u1ED7i gi\u1EDD"],\n                  ["overnightCheckoutHour", "Gi\u1EDD tr\u1EA3 qua \u0111\xEAm (0\u201323)"],\n                ].map(([key, label]) => (\n                  <label key={key}>\n                    {label}\n                    <input\n                      name={key}\n                      type="number"\n                      min="0"\n                      defaultValue={\n                        config.policy[key as keyof typeof config.policy] ?? 0\n                      }\n                      required\n                    />\n                  </label>\n                ))}\n                <label>\n                  T\u1EF1 \u0111\u1ED5i sau s\u1ED1 gi\u1EDD, \u0111\u1EC3 tr\u1ED1ng \u0111\u1EC3 t\u1EAFt\n                  <input\n                    name="conversionAfterHours"\n                    type="number"\n                    min="1"\n                    defaultValue={config.policy.conversionAfterHours ?? ""}\n                  />\n                </label>\n                <label>\n                  Lo\u1EA1i thu\xEA \u0111\xEDch\n                  <select\n                    name="conversionRentalType"\n                    defaultValue={config.policy.conversionRentalType ?? "DAILY"}\n                  >\n                    <option value="DAILY">Theo ng\xE0y</option>\n                    <option value="OVERNIGHT">Qua \u0111\xEAm</option>\n                  </select>\n                </label>\n                <label>\n                  G\xF3i gi\xE1 \u0111\xEDch\n                  <select\n                    name="conversionPlanId"\n                    defaultValue={config.policy.conversionPlanId ?? ""}\n                  >\n                    <option value="">Ch\u1ECDn g\xF3i</option>\n                    {config.plans\n                      .filter((p) => p.active)\n                      .map((p) => (\n                        <option key={p.id} value={p.id}>\n                          {p.name}\n                        </option>\n                      ))}\n                  </select>\n                </label>\n              </div>\n              <p className="muted small">\n                Quy t\u1EAFc chuy\u1EC3n \xE1p d\u1EE5ng cho lo\u1EA1i ph\xF2ng \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n d\xF9ng g\xF3i\n                \u0111\xEDch. To\xE0n l\u01B0\u1EE3t \u0111\u01B0\u1EE3c t\xEDnh t\u1EEB gi\u1EDD nh\u1EADn ph\xF2ng g\u1ED1c.\n              </p>\n              <Button disabled={busy}>L\u01B0u phi\xEAn b\u1EA3n ch\xEDnh s\xE1ch m\u1EDBi</Button>\n            </form>\n          </section>\n        </>\n      )}\n      {tab === "hotel" && allowed("settings") && (\n        <section className="panel">\n          <h3>Th\xF4ng tin c\u01A1 s\u1EDF</h3>\n          <form\n            key={config.hotel.id}\n            onSubmit={(e) => {\n              e.preventDefault();\n              const f = new FormData(e.currentTarget);\n              void save(\n                "settings",\n                {\n                  name: f.get("name"),\n                  address: f.get("address"),\n                  phone: f.get("phone"),\n                  logo: f.get("logo"),\n                  primaryColor: f.get("primaryColor"),\n                  currency: f.get("currency"),\n                  timezone: f.get("timezone"),\n                  allowDebt: f.has("allowDebt"),\n                  cleaningRequired: true,\n                },\n                "PATCH",\n              );\n            }}\n          >\n            <div className="form-grid">\n              {[\n                ["name", "T\xEAn c\u01A1 s\u1EDF"],\n                ["address", "\u0110\u1ECBa ch\u1EC9"],\n                ["phone", "\u0110i\u1EC7n tho\u1EA1i"],\n                ["currency", "Ti\u1EC1n t\u1EC7 ISO (VND, USD\u2026)"],\n                ["timezone", "M\xFAi gi\u1EDD IANA"],\n                ["primaryColor", "M\xE0u th\u01B0\u01A1ng hi\u1EC7u (#RRGGBB)"],\n              ].map(([key, label]) => (\n                <label key={key}>\n                  {label}\n                  <input\n                    name={key}\n                    defaultValue={String(\n                      config.hotel[key as keyof typeof config.hotel],\n                    )}\n                    required={[\n                      "name",\n                      "currency",\n                      "timezone",\n                      "primaryColor",\n                    ].includes(key)}\n                  />\n                </label>\n              ))}\n            </div>\n            <label>\n              Logo d\u1EA1ng data URI PNG / JPEG / WebP\n              <textarea\n                name="logo"\n                defaultValue={config.hotel.logo}\n                placeholder="D\xE1n data:image/png;base64,\u2026"\n              />\n            </label>\n            <label className="checkbox">\n              <input\n                type="checkbox"\n                name="allowDebt"\n                defaultChecked={config.hotel.allowDebt}\n              />\n              Cho ph\xE9p tr\u1EA3 ph\xF2ng khi c\xF2n n\u1EE3\n            </label>\n            <p className="muted small">\n              Tr\u1EA3 ph\xF2ng xong s\u1EBD t\u1EF1 chuy\u1EC3n sang ch\u1EDD d\u1ECDn.\n            </p>\n            <Button disabled={busy}>L\u01B0u th\xF4ng tin kh\xE1ch s\u1EA1n</Button>\n          </form>\n        </section>\n      )}\n      {tab === "employees" && allowed("employees") && (\n        <Employees base={base} run={run} />\n      )}\n      {tab === "audit" && allowed("audit") && (\n        <AuditPanel base={base} timezone={config.hotel.timezone} />\n      )}\n      {room !== undefined && (\n        <RoomEditor\n          room={room}\n          config={config}\n          run={run}\n          busy={busy}\n          onClose={() => setRoom(undefined)}\n        />\n      )}\n      {plan !== undefined && (\n        <Modal\n          title={plan ? "Ch\u1EC9nh g\xF3i gi\xE1" : "Th\xEAm g\xF3i gi\xE1"}\n          onClose={() => setPlan(undefined)}\n        >\n          <form\n            onSubmit={async (e) => {\n              e.preventDefault();\n              const f = new FormData(e.currentTarget);\n              const data = {\n                name: f.get("name"),\n                firstHour: Number(f.get("firstHour")),\n                subsequentHour: Number(f.get("subsequentHour")),\n                daily: Number(f.get("daily")),\n                overnight: Number(f.get("overnight")),\n                active: f.has("active"),\n                hourlyEnabled: f.has("hourlyEnabled"),\n                dailyEnabled: f.has("dailyEnabled"),\n                overnightEnabled: f.has("overnightEnabled"),\n                categoryIds: f.getAll("categoryIds"),\n              };\n              if (\n                await save(\n                  plan ? `plans/${plan.id}` : "plans",\n                  data,\n                  plan ? "PATCH" : "POST",\n                )\n              )\n                setPlan(undefined);\n            }}\n          >\n            <label>\n              T\xEAn g\xF3i\n              <input name="name" defaultValue={plan?.name} required />\n            </label>\n            <div className="form-grid">\n              {[\n                ["firstHour", "Gi\u1EDD \u0111\u1EA7u"],\n                ["subsequentHour", "Gi\u1EDD sau"],\n                ["daily", "Theo ng\xE0y"],\n                ["overnight", "Qua \u0111\xEAm"],\n              ].map(([key, label]) => (\n                <label key={key}>\n                  {label}\n                  <input\n                    name={key}\n                    type="number"\n                    min="0"\n                    defaultValue={plan?.[key as "daily"] ?? 0}\n                    required\n                  />\n                </label>\n              ))}\n            </div>\n            <fieldset>\n              <legend>Lo\u1EA1i ph\xF2ng \u0111\u01B0\u1EE3c d\xF9ng</legend>\n              {config.categories.map((c) => (\n                <label key={c.id} className="checkbox">\n                  <input\n                    type="checkbox"\n                    name="categoryIds"\n                    value={c.id}\n                    defaultChecked={plan?.categories.some(\n                      (x) => x.categoryId === c.id,\n                    )}\n                  />\n                  {c.name}\n                </label>\n              ))}\n            </fieldset>\n            {[\n              ["active", "G\xF3i \u0111ang ho\u1EA1t \u0111\u1ED9ng"],\n              ["hourlyEnabled", "Cho thu\xEA gi\u1EDD"],\n              ["dailyEnabled", "Cho thu\xEA ng\xE0y"],\n              ["overnightEnabled", "Cho thu\xEA qua \u0111\xEAm"],\n            ].map(([key, label]) => (\n              <label className="checkbox" key={key}>\n                <input\n                  type="checkbox"\n                  name={key}\n                  defaultChecked={plan?.[key as "active"] ?? true}\n                />\n                {label}\n              </label>\n            ))}\n            <Button disabled={busy}>L\u01B0u g\xF3i gi\xE1</Button>\n          </form>\n          {error && <p className="error">{error}</p>}\n        </Modal>\n      )}\n    </>\n  );\n}\nfunction ConfigNames({\n  resource,\n  rows,\n  save,\n}: {\n  resource: string;\n  rows: { id: string; name: string; active?: boolean }[];\n  save: (r: string, d: unknown, m?: string) => Promise<boolean>;\n}) {\n  return (\n    <>\n      {rows.map((row) => (\n        <form\n          className="inline-fields"\n          key={row.id}\n          onSubmit={(e) => {\n            e.preventDefault();\n            const f = new FormData(e.currentTarget);\n            void save(\n              `${resource}/${row.id}`,\n              { name: f.get("name"), active: f.has("active") },\n              "PATCH",\n            );\n          }}\n        >\n          <input\n            aria-label={`T\xEAn ${row.name}`}\n            name="name"\n            defaultValue={row.name}\n            required\n          />\n          <label className="checkbox">\n            <input type="checkbox" name="active" defaultChecked={row.active} />\n            D\xF9ng\n          </label>\n          <Button variant="ghost">L\u01B0u</Button>\n        </form>\n      ))}\n      <form\n        className="inline-fields"\n        onSubmit={(e) => {\n          e.preventDefault();\n          const form = e.currentTarget;\n          void save(resource, { name: new FormData(form).get("name") }).then(\n            (ok) => {\n              if (ok) form.reset();\n            },\n          );\n        }}\n      >\n        <input\n          name="name"\n          placeholder="T\xEAn m\u1EDBi"\n          aria-label={`Th\xEAm ${resource}`}\n          required\n        />\n        <Button>Th\xEAm</Button>\n      </form>\n    </>\n  );\n}\nfunction Employees({ base, run }: { base: string; run: Run }) {\n  const [rows, setRows] = useState<\n    {\n      id: string;\n      user: { name: string; email: string };\n      role: string;\n      permissions: string[];\n      active: boolean;\n    }[]\n  >([]);\n  const [error, setError] = useState("");\n  useEffect(() => {\n    api<typeof rows>(`${base}/employees`)\n      .then(setRows)\n      .catch((e) => setError(e.message));\n  }, [base]);\n  return (\n    <section className="panel">\n      <h3>Nh\xE2n vi\xEAn & quy\u1EC1n truy c\u1EADp</h3>\n      {rows.map((r) => (\n        <div className="history-row" key={r.id}>\n          <strong>{r.user.name}</strong> \xB7 {r.user.email}\n          <p>\n            {r.role === "OWNER"\n              ? "Ch\u1EE7 kh\xE1ch s\u1EA1n"\n              : r.active\n                ? "L\u1EC5 t\xE2n \u0111ang ho\u1EA1t \u0111\u1ED9ng"\n                : "\u0110\xE3 kh\xF3a quy\u1EC1n c\u01A1 s\u1EDF"}{" "}\n            \xB7 {r.permissions.map((p) => permissionLabels[p]).join(", ")}\n          </p>\n        </div>\n      ))}\n      <form\n        onSubmit={async (e) => {\n          e.preventDefault();\n          const f = new FormData(e.currentTarget);\n          try {\n            await run(() =>\n              api(`${base}/employees`, "POST", {\n                email: f.get("email"),\n                name: f.get("name"),\n                ...(f.get("password") ? { password: f.get("password") } : {}),\n                permissions: f.getAll("permissions"),\n                active: f.has("active"),\n              }),\n            );\n            setRows(await api(`${base}/employees`));\n          } catch (e) {\n            setError((e as Error).message);\n          }\n        }}\n      >\n        <h3>C\u1EA5p ho\u1EB7c c\u1EADp nh\u1EADt quy\u1EC1n l\u1EC5 t\xE2n</h3>\n        <p className="muted small">\n          D\xF9ng c\xF9ng email \u0111\u1EC3 c\u1EADp nh\u1EADt quy\u1EC1n ho\u1EB7c kh\xF3a t\xE0i kho\u1EA3n t\u1EA1i c\u01A1 s\u1EDF n\xE0y.\n          M\u1EADt kh\u1EA9u ch\u1EC9 \u0111\u01B0\u1EE3c \u0111\u1EB7t khi t\u1EA1o t\xE0i kho\u1EA3n m\u1EDBi.\n        </p>\n        <div className="form-grid">\n          <label>\n            H\u1ECD t\xEAn\n            <input name="name" required minLength={2} />\n          </label>\n          <label>\n            Email\n            <input name="email" type="email" required />\n          </label>\n          <label>\n            M\u1EADt kh\u1EA9u t\xE0i kho\u1EA3n m\u1EDBi\n            <input\n              name="password"\n              type="password"\n              minLength={12}\n              autoComplete="new-password"\n            />\n          </label>\n        </div>\n        <div className="form-grid">\n          {Object.entries(permissionLabels).map(([key, label]) => (\n            <label className="checkbox" key={key}>\n              <input type="checkbox" name="permissions" value={key} />\n              {label}\n            </label>\n          ))}\n        </div>\n        <label className="checkbox">\n          <input type="checkbox" name="active" defaultChecked />\n          C\xF3 quy\u1EC1n l\xE0m vi\u1EC7c t\u1EA1i c\u01A1 s\u1EDF n\xE0y\n        </label>\n        {error && <p className="error">{error}</p>}\n        <Button>L\u01B0u nh\xE2n vi\xEAn</Button>\n      </form>\n    </section>\n  );\n}\nfunction AuditPanel({ base, timezone }: { base: string; timezone: string }) {\n  const [rows, setRows] = useState<Audit[]>([]);\n  const [error, setError] = useState("");\n  useEffect(() => {\n    api<Audit[]>(`${base}/audit`)\n      .then(setRows)\n      .catch((e) => setError(e.message));\n  }, [base]);\n  return (\n    <section className="panel">\n      <h3>Nh\u1EADt k\xFD h\u1EC7 th\u1ED1ng</h3>\n      {error && <p className="error">{error}</p>}\n      <div className="table-wrap">\n        <table>\n          <thead>\n            <tr>\n              <th>Th\u1EDDi gian</th>\n              <th>Thao t\xE1c</th>\n              <th>M\xE3 b\u1EA3n ghi</th>\n            </tr>\n          </thead>\n          <tbody>\n            {rows.map((r) => (\n              <tr key={r.id}>\n                <td>{time(r.createdAt, timezone)}</td>\n                <td>{actionLabels[r.action] ?? r.action}</td>\n                <td>{r.entityId}</td>\n              </tr>\n            ))}\n          </tbody>\n        </table>\n      </div>\n    </section>\n  );\n}\n\nexport function RoomEditor({\n  room,\n  config,\n  run,\n  busy,\n  onClose,\n}: {\n  room: Room | null;\n  config: Config;\n  run: Run;\n  busy: boolean;\n  onClose: () => void;\n}) {\n  const [error, setError] = useState("");\n  return (\n    <Modal\n      title={room ? `S\u1EEDa ph\xF2ng ${room.name}` : "T\u1EA1o ph\xF2ng"}\n      onClose={onClose}\n    >\n      <form\n        onSubmit={async (e) => {\n          e.preventDefault();\n          const f = new FormData(e.currentTarget);\n          const facilities = f.getAll("facilityIds");\n          const common = {\n            floorId: f.get("floorId"),\n            categoryId: f.get("categoryId"),\n            capacity: Number(f.get("capacity")),\n            notes: f.get("notes"),\n            facilityIds: facilities,\n          };\n          const data = room\n            ? {\n                ...common,\n                name: f.get("names"),\n                active: f.has("active"),\n                operationalStatus: f.get("operationalStatus"),\n                ...(f.get("customPlan")\n                  ? {\n                      customPrices: {\n                        [String(f.get("customPlan"))]: {\n                          firstHour: Number(f.get("customFirst")),\n                          subsequentHour: Number(f.get("customNext")),\n                          daily: Number(f.get("customDaily")),\n                          overnight: Number(f.get("customNight")),\n                        },\n                      },\n                    }\n                  : { customPrices: null }),\n              }\n            : {\n                ...common,\n                names: String(f.get("names"))\n                  .split(",")\n                  .map((v) => v.trim())\n                  .filter(Boolean),\n              };\n          try {\n            await run(() =>\n              api(\n                `hotels/${config.hotel.id}/rooms${room ? "/" + room.id : ""}`,\n                room ? "PATCH" : "POST",\n                data,\n              ),\n            );\n            onClose();\n          } catch (e) {\n            setError((e as Error).message);\n          }\n        }}\n      >\n        <label>\n          {room ? "T\xEAn ph\xF2ng" : "T\xEAn ph\xF2ng, ng\u0103n c\xE1ch b\u1EB1ng d\u1EA5u ph\u1EA9y"}\n          <input\n            name="names"\n            defaultValue={room?.name}\n            required\n            placeholder="A01, A02, A03"\n          />\n        </label>\n        <div className="form-grid">\n          <label>\n            T\u1EA7ng\n            <select name="floorId" defaultValue={room?.floorId} required>\n              {config.floors\n                .filter((f) => f.active)\n                .map((f) => (\n                  <option key={f.id} value={f.id}>\n                    {f.name}\n                  </option>\n                ))}\n            </select>\n          </label>\n          <label>\n            Lo\u1EA1i ph\xF2ng\n            <select name="categoryId" defaultValue={room?.categoryId} required>\n              {config.categories\n                .filter((c) => c.active)\n                .map((c) => (\n                  <option key={c.id} value={c.id}>\n                    {c.name}\n                  </option>\n                ))}\n            </select>\n          </label>\n          <label>\n            S\u1EE9c ch\u1EE9a\n            <input\n              name="capacity"\n              type="number"\n              min="1"\n              max="20"\n              defaultValue={room?.capacity ?? 2}\n            />\n          </label>\n        </div>\n        <label>\n          Ghi ch\xFA\n          <textarea name="notes" defaultValue={room?.notes} />\n        </label>\n        <div className="inline-fields">\n          {config.facilities.map((f) => (\n            <label className="checkbox" key={f.id}>\n              <input\n                name="facilityIds"\n                type="checkbox"\n                value={f.id}\n                defaultChecked={room?.facilities.some(\n                  (x) => x.facilityId === f.id,\n                )}\n              />\n              {f.name}\n            </label>\n          ))}\n        </div>\n        {room && (\n          <>\n            <label className="checkbox">\n              <input\n                type="checkbox"\n                name="active"\n                defaultChecked={room.active}\n              />\n              \u0110ang ho\u1EA1t \u0111\u1ED9ng\n            </label>\n            <label>\n              T\xECnh tr\u1EA1ng\n              <select\n                name="operationalStatus"\n                defaultValue={room.operationalStatus}\n              >\n                <option value="READY">S\u1EB5n s\xE0ng</option>\n                <option value="MAINTENANCE">B\u1EA3o tr\xEC</option>\n                <option value="CLEANING">Ch\u1EDD d\u1ECDn</option>\n              </select>\n            </label>\n            <details>\n              <summary>Gi\xE1 ri\xEAng cho ph\xF2ng</summary>\n              <label>\n                G\xF3i \xE1p d\u1EE5ng\n                <select\n                  name="customPlan"\n                  defaultValue={Object.keys(room.customPrices ?? {})[0] ?? ""}\n                >\n                  <option value="">D\xF9ng gi\xE1 chung</option>\n                  {config.plans\n                    .filter((p) =>\n                      p.categories.some(\n                        (c) => c.categoryId === room.categoryId,\n                      ),\n                    )\n                    .map((p) => (\n                      <option key={p.id} value={p.id}>\n                        {p.name}\n                      </option>\n                    ))}\n                </select>\n              </label>\n              <div className="form-grid">\n                {[\n                  ["customFirst", "Gi\u1EDD \u0111\u1EA7u", "firstHour"],\n                  ["customNext", "Gi\u1EDD sau", "subsequentHour"],\n                  ["customDaily", "Theo ng\xE0y", "daily"],\n                  ["customNight", "Qua \u0111\xEAm", "overnight"],\n                ].map(([key, label, field]) => (\n                  <label key={key}>\n                    {label}\n                    <input\n                      type="number"\n                      min="0"\n                      name={key}\n                      defaultValue={\n                        Object.values(room.customPrices ?? {})[0]?.[\n                          field as "daily"\n                        ] ?? 0\n                      }\n                    />\n                  </label>\n                ))}\n              </div>\n            </details>\n          </>\n        )}\n        <Button disabled={busy}>L\u01B0u ph\xF2ng</Button>\n      </form>\n      {error && <p className="error">{error}</p>}\n    </Modal>\n  );\n}\n', "src/components/hotel-app.tsx": '"use client";\nimport Link from "next/link";\nimport { Temporal } from "@js-temporal/polyfill";\nimport Image from "next/image";\nimport { useCallback, useEffect, useRef, useState } from "react";\nimport {\n  Hotel,\n  LayoutDashboard,\n  BedDouble,\n  Users,\n  Receipt,\n  ChartNoAxesCombined,\n  Settings,\n  LogOut,\n  Plus,\n  RefreshCw,\n  Clock3,\n  Wallet,\n  Menu,\n} from "lucide-react";\nimport {\n  ResponsiveContainer,\n  BarChart,\n  CartesianGrid,\n  Bar,\n  XAxis,\n  YAxis,\n  Tooltip,\n} from "recharts";\nimport {\n  accessibleBrand,\n  actionLabels,\n  api,\n  money,\n  rentalLabels,\n  time,\n} from "@/lib/client";\nimport type { Config, Dashboard, Member, Room } from "@/lib/types";\nimport { Button } from "./ui/button";\n\nimport { OperationsTimeline } from "./operations-timeline";\nimport { RoomBoard } from "./room-board";\nimport { StayDialog } from "./stay-dialog";\nimport { CustomersPanel, InvoicesPanel, ReportsPanel } from "./operations";\nimport { RoomEditor, AdminPanel } from "./admin";\nconst nav = [\n  ["rooms", "S\u01A1 \u0111\u1ED3 ph\xF2ng", BedDouble],\n  ["dashboard", "V\u1EADn h\xE0nh", LayoutDashboard],\n  ["finances", "Doanh thu", Wallet],\n  ["customers", "Kh\xE1ch h\xE0ng", Users],\n  ["invoices", "H\xF3a \u0111\u01A1n", Receipt],\n  ["reports", "B\xE1o c\xE1o", ChartNoAxesCombined],\n  ["settings", "Qu\u1EA3n tr\u1ECB", Settings],\n] as const;\nexport function HotelApp() {\n  const [hotelId, setHotelId] = useState("");\n  const selection = useRef({ id: "", version: 0 });\n  const chooseHotel = useCallback((id: string) => {\n    if (selection.current.id === id) return;\n    selection.current = { id, version: selection.current.version + 1 };\n    setHotelId(id);\n  }, []);\n  const [name, setName] = useState("");\n  const [config, setConfig] = useState<Config>();\n  const [dashboard, setDashboard] = useState<Dashboard>();\n  const [view, setView] = useState("rooms");\n  const [error, setError] = useState("");\n  const [notice, setNotice] = useState("");\n  const [busy, setBusy] = useState(false);\n  const [room, setRoom] = useState<Room | null>(null);\n  const [addRoom, setAddRoom] = useState(false);\n\n  const [mobile, setMobile] = useState(false);\n  useEffect(() => {\n    api<{ memberships: Member[]; user: { name: string } }>("hotels")\n      .then((result) => {\n        setName(result.user.name);\n        const saved = localStorage.getItem("hy-hotel");\n        chooseHotel(\n          result.memberships.find((m) => m.hotelId === saved)?.hotelId ??\n            result.memberships[0]?.hotelId ??\n            "",\n        );\n      })\n      .catch((e) => setError(e.message));\n  }, [chooseHotel]);\n  const refresh = useCallback(async () => {\n    if (!hotelId || selection.current.id !== hotelId) return;\n    const version = selection.current.version;\n    try {\n      const [c, d] = await Promise.all([\n        api<Config>(`hotels/${hotelId}/config`),\n        api<Dashboard>(`hotels/${hotelId}/dashboard`),\n      ]);\n      if (selection.current.version !== version) return;\n      setConfig(c);\n      setDashboard(d);\n      setError("");\n    } catch (e) {\n      if (selection.current.version === version) setError((e as Error).message);\n    }\n  }, [hotelId]);\n  useEffect(() => {\n    void refresh();\n    const timer = setInterval(() => void refresh(), 15000);\n    return () => clearInterval(timer);\n  }, [refresh]);\n  async function run(\n    work: () => Promise<unknown>,\n    message = "\u0110\xE3 l\u01B0u thay \u0111\u1ED5i.",\n  ) {\n    setBusy(true);\n    setError("");\n    try {\n      await work();\n      setNotice(message);\n      await refresh();\n    } catch (e) {\n      setError((e as Error).message);\n      throw e;\n    } finally {\n      setBusy(false);\n    }\n  }\n  const allowed = (permission: string) =>\n    config?.member.role === "OWNER" ||\n    config?.member.permissions.includes(permission);\n  const title = nav.find((n) => n[0] === view)?.[1] ?? "S\u01A1 \u0111\u1ED3 ph\xF2ng";\n  return (\n    <div\n      className="app-shell"\n      style={\n        {\n          "--primary": config?.hotel.primaryColor,\n          "--primary-dark": accessibleBrand(\n            config?.hotel.primaryColor ?? "#91425D",\n          ),\n        } as React.CSSProperties\n      }\n    >\n      {mobile && (\n        <button\n          className="sidebar-backdrop"\n          aria-label="\u0110\xF3ng menu"\n          onClick={() => setMobile(false)}\n        />\n      )}\n      <aside className={`sidebar ${mobile ? "sidebar-open" : ""}`}>\n        <Link href="/" className="brand">\n          {config?.hotel.logo ? (\n            <Image\n              src={config.hotel.logo}\n              alt="Logo"\n              className="logo"\n              width={36}\n              height={36}\n              unoptimized\n            />\n          ) : (\n            <Hotel size={28} />\n          )}\n          <div>\n            <strong>{config?.hotel.name ?? "Ho\xE0ng Y\u1EBFn"}</strong>\n            <small>Hotel Management</small>\n          </div>\n        </Link>\n        <nav aria-label="\u0110i\u1EC1u h\u01B0\u1EDBng ch\xEDnh">\n          {[\n            ["V\u1EADn h\xE0nh", ["rooms", "dashboard", "customers"]],\n            ["T\xE0i ch\xEDnh", ["finances", "invoices", "reports"]],\n            ["Thi\u1EBFt l\u1EADp", ["settings"]],\n          ].map(([group, ids]) => (\n            <div className="nav-group" key={String(group)}>\n              <span className="nav-group-label">{group}</span>\n              {nav\n                .filter(\n                  ([id]) =>\n                    (ids as string[]).includes(id) &&\n                    (!["finances", "reports"].includes(id) ||\n                      allowed("reports")) &&\n                    (id !== "settings" ||\n                      ["pricing", "settings", "employees", "audit"].some(\n                        allowed,\n                      )),\n                )\n                .map(([id, label, Icon]) => (\n                  <button\n                    key={id}\n                    className={view === id ? "nav-active" : ""}\n                    onClick={() => {\n                      setView(id);\n                      setMobile(false);\n                    }}\n                  >\n                    <Icon size={18} />\n                    {label}\n                  </button>\n                ))}\n            </div>\n          ))}\n        </nav>\n        <div className="sidebar-bottom">\n          <div className="user-block">\n            <div className="avatar">{name.slice(0, 1)}</div>\n            <div>\n              <strong>{name}</strong>\n              <small>\n                {config?.member.role === "OWNER" ? "Ch\u1EE7 kh\xE1ch s\u1EA1n" : "L\u1EC5 t\xE2n"}\n              </small>\n            </div>\n            <button\n              aria-label="\u0110\u0103ng xu\u1EA5t"\n              onClick={async () => {\n                await api("auth/logout", "POST", {});\n                location.assign("/login");\n              }}\n            >\n              <LogOut size={18} />\n            </button>\n          </div>\n        </div>\n      </aside>\n      <main className="main-area">\n        <header\n          className={view === "rooms" ? "topbar inventory-title" : "topbar"}\n        >\n          <button\n            className="icon-button mobile-menu"\n            aria-label="M\u1EDF menu"\n            onClick={() => setMobile(!mobile)}\n          >\n            <Menu />\n          </button>\n          <div>\n            <span className="eyebrow">{config?.hotel.name ?? "Ho\xE0ng Y\u1EBFn"}</span>\n            <h1>{title}</h1>\n            {view === "rooms" && (\n              <p>Theo d\xF5i t\xECnh tr\u1EA1ng ph\xF2ng v\xE0 kh\xE1ch l\u01B0u tr\xFA theo t\u1EA7ng.</p>\n            )}\n          </div>\n          <div className="topbar-right">\n            {view === "rooms" && allowed("pricing") && (\n              <Button onClick={() => setAddRoom(true)} aria-label="Th\xEAm ph\xF2ng">\n                <Plus size={16} />\n                Th\xEAm ph\xF2ng\n              </Button>\n            )}\n            <span className="muted small">\n              {dashboard && time(dashboard.now, config?.hotel.timezone)}\n            </span>\n            <Button\n              variant="secondary"\n              onClick={() => void refresh()}\n              aria-label="L\xE0m m\u1EDBi"\n            >\n              <RefreshCw size={16} />\n              <span>L\xE0m m\u1EDBi</span>\n            </Button>\n          </div>\n        </header>\n        <div className="page-content">\n          {error && (\n            <div className="error banner" role="alert">\n              {error}\n              <button onClick={() => setError("")}>\u0110\xF3ng</button>\n            </div>\n          )}\n          {notice && (\n            <div className="success banner" role="status">\n              {notice}\n              <button onClick={() => setNotice("")}>\u0110\xF3ng</button>\n            </div>\n          )}\n          {!config || !dashboard ? (\n            <div className="empty-state">\n              {error\n                ? "Ch\u01B0a th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u."\n                : "\u0110ang t\u1EA3i kh\xF4ng gian kh\xE1ch s\u1EA1n\u2026"}\n            </div>\n          ) : (\n            <>\n              {view === "dashboard" && (\n                <OperationsOverview\n                  data={dashboard}\n                  config={config}\n                  openRoom={setRoom}\n                />\n              )}\n              {view === "finances" && allowed("reports") && (\n                <Overview data={dashboard} config={config} />\n              )}\n              {view === "rooms" && (\n                <RoomBoard\n                  rooms={dashboard.rooms}\n                  config={config}\n                  openRoom={setRoom}\n                />\n              )}\n              {view === "customers" && (\n                <CustomersPanel config={config} run={run} />\n              )}\n              {view === "invoices" && (\n                <InvoicesPanel config={config} run={run} />\n              )}\n              {view === "reports" && allowed("reports") && (\n                <ReportsPanel config={config} />\n              )}\n              {view === "settings" && (\n                <AdminPanel\n                  config={config}\n                  rooms={dashboard.rooms}\n                  run={run}\n                  busy={busy}\n                />\n              )}\n            </>\n          )}\n        </div>\n      </main>\n      {room && config && (\n        <StayDialog\n          room={dashboard?.rooms.find((r) => r.id === room.id) ?? room}\n          config={config}\n          onClose={() => setRoom(null)}\n          run={run}\n          rooms={dashboard?.rooms ?? []}\n        />\n      )}\n      {addRoom && config && allowed("pricing") && (\n        <RoomEditor\n          room={null}\n          config={config}\n          busy={busy}\n          run={run}\n          onClose={() => setAddRoom(false)}\n        />\n      )}\n    </div>\n  );\n}\nfunction Overview({ data, config }: { data: Dashboard; config: Config }) {\n  const today = Temporal.Instant.from(data.now)\n    .toZonedDateTimeISO(config.hotel.timezone)\n    .toPlainDate();\n  const revenueDays = Array.from({ length: 7 }, (_, index) => {\n    const date = today.subtract({ days: 6 - index }).toString();\n    return {\n      date,\n      revenue: data.trend.daily.find((day) => day.date === date)?.revenue ?? 0,\n    };\n  });\n  const occupied = data.rooms.filter((r) => r.active && r.stay);\n  const estimated = occupied.reduce((s, r) => s + (r.estimate?.total ?? 0), 0);\n  const stats = [\n    [\n      "Th\u1EF1c thu h\xF4m nay",\n      money(data.today.collected, config.hotel.currency),\n      Wallet,\n    ],\n    [\n      "C\xF4ng n\u1EE3 h\xF3a \u0111\u01A1n trong ng\xE0y",\n      money(data.today.outstanding, config.hotel.currency),\n      Receipt,\n    ],\n    [\n      "Th\u1EF1c thu 7 ng\xE0y",\n      money(data.trend.collected, config.hotel.currency),\n      Wallet,\n    ],\n    ["T\u1EA1m t\xEDnh \u0111ang \u1EDF", money(estimated, config.hotel.currency), Clock3],\n  ] as const;\n  return (\n    <>\n      <div className="section-heading">\n        <div>\n          <h2>T\u1ED5ng quan t\xE0i ch\xEDnh</h2>\n          <p className="muted">\n            Ti\u1EC1n \u0111\xE3 thu, c\xF4ng n\u1EE3 v\xE0 ti\u1EC1n ph\xF2ng t\u1EA1m t\xEDnh \u0111\u01B0\u1EE3c tr\xECnh b\xE0y ri\xEAng.\n          </p>\n        </div>\n      </div>\n      <div className="stats-grid">\n        {stats.map(([label, value, Icon]) => (\n          <section className="stat" key={label}>\n            <div>\n              <span>{label}</span>\n              <Icon size={19} />\n            </div>\n            <strong>{value}</strong>\n          </section>\n        ))}\n      </div>\n      <div className="overview-grid">\n        <section className="panel">\n          <div className="section-heading">\n            <h3>Doanh thu 7 ng\xE0y</h3>\n            <span className="muted small">Ti\u1EC1n th\u1EF1c thu</span>\n          </div>\n          <div className="chart">\n            <ResponsiveContainer width="100%" height="100%">\n              <BarChart data={revenueDays}>\n                <CartesianGrid\n                  strokeDasharray="3 3"\n                  vertical={false}\n                  stroke="#eee"\n                />\n                <XAxis\n                  dataKey="date"\n                  tick={{ fontSize: 11 }}\n                  tickFormatter={(value) =>\n                    String(value).slice(5).split("-").reverse().join("/")\n                  }\n                  axisLine={false}\n                  tickLine={false}\n                  minTickGap={16}\n                />\n                <YAxis\n                  tick={{ fontSize: 11 }}\n                  axisLine={false}\n                  tickLine={false}\n                  width={55}\n                  domain={[\n                    0,\n                    (max: number) =>\n                      Math.max(\n                        config.hotel.currency === "VND" ? 100000 : 10000,\n                        max,\n                      ),\n                  ]}\n                  tickFormatter={(v) =>\n                    config.hotel.currency === "VND"\n                      ? `${Number(v) / 1000}k`\n                      : money(Number(v), config.hotel.currency)\n                  }\n                />\n                <Tooltip\n                  formatter={(v) => money(Number(v), config.hotel.currency)}\n                />\n                <Bar\n                  isAnimationActive={false}\n                  dataKey="revenue"\n                  name="\u0110\xE3 thu"\n                  fill="var(--primary)"\n                  maxBarSize={44}\n                  radius={[5, 5, 0, 0]}\n                />\n              </BarChart>\n            </ResponsiveContainer>\n          </div>\n          {data.trend.daily.length === 0 && (\n            <p className="muted">Ch\u01B0a c\xF3 thanh to\xE1n trong kho\u1EA3ng n\xE0y.</p>\n          )}\n        </section>\n        <section className="panel">\n          <h3>Doanh thu theo lo\u1EA1i thu\xEA</h3>\n          {!Object.keys(data.trend.rentalTypes).length && (\n            <p className="muted small">\n              Ch\u01B0a c\xF3 kho\u1EA3n thu trong 7 ng\xE0y g\u1EA7n nh\u1EA5t.\n            </p>\n          )}\n          <dl className="details">\n            <dt>7 ng\xE0y g\u1EA7n nh\u1EA5t</dt>\n            <dd>\n              {Object.entries(data.trend.rentalTypes).map(([type, sum]) => (\n                <div key={type}>\n                  {rentalLabels[type]} \xB7 {money(sum, config.hotel.currency)}\n                </div>\n              ))}\n            </dd>\n          </dl>\n        </section>\n      </div>\n    </>\n  );\n}\n\nfunction OperationsOverview({\n  data,\n  config,\n  openRoom,\n}: {\n  data: Dashboard;\n  config: Config;\n  openRoom: (room: Room) => void;\n}) {\n  const active = data.rooms.filter((room) => room.active);\n  const occupied = active.filter((room) => room.stay);\n  return (\n    <>\n      <div className="section-heading">\n        <div>\n          <h2>V\u1EADn h\xE0nh h\xF4m nay</h2>\n          <p className="muted">\n            T\xECnh tr\u1EA1ng ph\xF2ng, l\u1ECBch tr\u1EA3 v\xE0 ho\u1EA1t \u0111\u1ED9ng c\u1EE7a c\u01A1 s\u1EDF.\n          </p>\n        </div>\n      </div>\n      <div className="stats-grid">\n        {[\n          [\n            "Ph\xF2ng s\u1EB5n s\xE0ng",\n            active.filter((r) => r.status === "AVAILABLE").length,\n          ],\n          ["\u0110ang c\xF3 kh\xE1ch", occupied.length],\n          [\n            "Nh\u1EADn / tr\u1EA3 h\xF4m nay",\n            `${data.today.checkIns} / ${data.today.checkOuts}`,\n          ],\n          [\n            "Ch\u1EDD d\u1ECDn / b\u1EA3o tr\xEC",\n            active.filter((r) => ["CLEANING", "MAINTENANCE"].includes(r.status))\n              .length,\n          ],\n        ].map(([label, value]) => (\n          <section className="stat" key={label}>\n            <span>{label}</span>\n            <strong>{value}</strong>\n          </section>\n        ))}\n      </div>\n      <OperationsTimeline data={data} config={config} openRoom={openRoom} />\n      <div className="overview-grid">\n        <section className="panel">\n          <h3>L\u1ECBch tr\u1EA3 ph\xF2ng</h3>\n          {occupied\n            .filter((r) => r.estimate?.deadline || r.stay?.plannedCheckout)\n            .sort(\n              (a, b) =>\n                new Date(\n                  a.estimate?.deadline ?? a.stay!.plannedCheckout!,\n                ).getTime() -\n                new Date(\n                  b.estimate?.deadline ?? b.stay!.plannedCheckout!,\n                ).getTime(),\n            )\n            .slice(0, 8)\n            .map((r) => (\n              <button\n                className="row-button"\n                key={r.id}\n                onClick={() => openRoom(r)}\n              >\n                <strong>Ph\xF2ng {r.name}</strong>\n                <span>\n                  {time(\n                    r.estimate?.deadline ?? r.stay?.plannedCheckout,\n                    config.hotel.timezone,\n                  )}\n                </span>\n              </button>\n            ))}\n          {!occupied.length && <p className="muted">Ch\u01B0a c\xF3 kh\xE1ch \u0111ang \u1EDF.</p>}\n        </section>\n        <section className="panel">\n          <h3>Ho\u1EA1t \u0111\u1ED9ng g\u1EA7n \u0111\xE2y</h3>\n          {data.recent.map((a) => (\n            <div className="activity" key={a.id}>\n              <span>{actionLabels[a.action] ?? a.action}</span>\n              <small>{time(a.createdAt, config.hotel.timezone)}</small>\n            </div>\n          ))}\n          {!data.recent.length && (\n            <p className="muted">C\xE1c thao t\xE1c s\u1EBD xu\u1EA5t hi\u1EC7n t\u1EA1i \u0111\xE2y.</p>\n          )}\n        </section>\n      </div>\n    </>\n  );\n}\n', "src/components/operations-timeline.tsx": '"use client";\nimport { useEffect, useState, useRef } from "react";\nimport { Temporal } from "@js-temporal/polyfill";\nimport { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";\nimport { api, time } from "@/lib/client";\nimport type { Config, Dashboard, Room } from "@/lib/types";\ntype Segment = {\n  id: string;\n  roomId: string;\n  start: string;\n  end: string | null;\n  expected: string | null;\n  guest: string;\n  active: boolean;\n};\nexport function OperationsTimeline({\n  data,\n  config,\n  openRoom,\n}: {\n  data: Dashboard;\n  config: Config;\n  openRoom: (room: Room) => void;\n}) {\n  const today = Temporal.Instant.from(data.now)\n    .toZonedDateTimeISO(config.hotel.timezone)\n    .toPlainDate();\n  const [span, setSpan] = useState(1);\n  const scroll = useRef<HTMLDivElement>(null);\n  const [from, setFrom] = useState(() => today.toString());\n  const [floor, setFloor] = useState("");\n  const [selected, setSelected] = useState<Segment | null>(null);\n  const [segments, setSegments] = useState<Segment[]>([]);\n  const [error, setError] = useState("");\n  const [loading, setLoading] = useState(true);\n  useEffect(() => {\n    let cancelled = false;\n    api<{ segments: Segment[] }>(\n      `hotels/${config.hotel.id}/operations?from=${from}`,\n    )\n      .then((result) => {\n        if (!cancelled) {\n          setSegments(result.segments);\n          setError("");\n          setLoading(false);\n        }\n      })\n      .catch((e) => {\n        if (!cancelled) {\n          setError(e.message);\n          setLoading(false);\n        }\n      });\n    return () => {\n      cancelled = true;\n    };\n  }, [from, config.hotel.id, data.now]);\n  const startDate = Temporal.PlainDate.from(from);\n  const dates = Array.from({ length: 7 }, (_, i) => startDate.add({ days: i }));\n  const start = startDate.toZonedDateTime(\n    config.hotel.timezone,\n  ).epochMilliseconds;\n  const end = startDate\n    .add({ days: span })\n    .toZonedDateTime(config.hotel.timezone).epochMilliseconds;\n  const rooms = data.rooms.filter(\n    (r) => r.active && (!floor || r.floorId === floor),\n  );\n  useEffect(() => {\n    if (\n      !loading &&\n      scroll.current &&\n      span === 1 &&\n      scroll.current.dataset.range !== from\n    ) {\n      scroll.current.dataset.range = from;\n      scroll.current.scrollLeft = Math.max(\n        0,\n        Temporal.Instant.from(data.now).toZonedDateTimeISO(\n          config.hotel.timezone,\n        ).hour *\n          67 -\n          350,\n      );\n    }\n  }, [loading, span, from, data.now, config.hotel.timezone]);\n  return (\n    <section className="panel operations-calendar">\n      <div className="section-heading">\n        <div>\n          <h3>\n            <CalendarDays size={18} />\n            L\u1ECBch l\u01B0u tr\xFA theo ph\xF2ng\n          </h3>\n          <p className="muted small">\n            L\u01B0\u1EE3t \u0111ang \u1EDF v\xE0 l\u1ECBch s\u1EED th\u1EF1c t\u1EBF \xB7 gi\u1EDD h\u1EB9n tr\u1EA3 hi\u1EC3n th\u1ECB n\xE9t \u0111\u1EE9t\n          </p>\n        </div>\n        <div className="calendar-navigation">\n          <button\n            className={span === 1 ? "active" : ""}\n            onClick={() => {\n              setSpan(1);\n              setFrom(today.toString());\n            }}\n          >\n            Ng\xE0y\n          </button>\n          <button\n            className={span === 7 ? "active" : ""}\n            onClick={() => {\n              setSpan(7);\n              setFrom(today.subtract({ days: 2 }).toString());\n            }}\n          >\n            Tu\u1EA7n\n          </button>\n          <button\n            aria-label="Tu\u1EA7n tr\u01B0\u1EDBc"\n            onClick={() => {\n              setLoading(true);\n              setFrom(startDate.subtract({ days: span }).toString());\n            }}\n          >\n            <ChevronLeft size={16} />\n          </button>\n          <button\n            onClick={() => {\n              setLoading(true);\n              setFrom(today.toString());\n            }}\n          >\n            H\xF4m nay\n          </button>\n          <button\n            aria-label="Tu\u1EA7n sau"\n            onClick={() => {\n              setLoading(true);\n              setFrom(startDate.add({ days: span }).toString());\n            }}\n          >\n            <ChevronRight size={16} />\n          </button>\n        </div>\n      </div>\n      <label className="calendar-floor">\n        T\u1EA7ng\n        <select\n          aria-label="T\u1EA7ng trong l\u1ECBch"\n          value={floor}\n          onChange={(e) => setFloor(e.target.value)}\n        >\n          <option value="">T\u1EA5t c\u1EA3 t\u1EA7ng</option>\n          {config.floors\n            .filter((f) => f.active)\n            .map((f) => (\n              <option value={f.id} key={f.id}>\n                {f.name}\n              </option>\n            ))}\n        </select>\n      </label>\n      {selected && (\n        <div className="calendar-selection">\n          <div>\n            <strong>{selected.guest}</strong>\n            <p>\n              {time(selected.start, config.hotel.timezone)} \u2192{" "}\n              {selected.end\n                ? time(selected.end, config.hotel.timezone)\n                : selected.expected\n                  ? "H\u1EB9n tr\u1EA3 " + time(selected.expected, config.hotel.timezone)\n                  : "\u0110ang \u1EDF, ch\u01B0a h\u1EB9n tr\u1EA3"}\n            </p>\n          </div>\n          <button\n            type="button"\n            aria-label="\u0110\xF3ng chi ti\u1EBFt l\u01B0\u1EE3t \u1EDF"\n            onClick={() => setSelected(null)}\n          >\n            \xD7\n          </button>\n        </div>\n      )}\n      {error && (\n        <p role="alert" className="error">\n          {error}\n        </p>\n      )}\n      <div className="calendar-scroll" ref={scroll} aria-busy={loading}>\n        <div\n          className={span === 1 ? "calendar-grid day-view" : "calendar-grid"}\n        >\n          <div className="calendar-head">\n            <span>Ph\xF2ng</span>\n            <div>\n              {span === 1\n                ? Array.from({ length: 24 }, (_, hour) => (\n                    <span key={hour}>\n                      <strong>{hour}:00</strong>\n                      <small>\n                        {startDate.day}/{startDate.month}\n                      </small>\n                    </span>\n                  ))\n                : dates.map((date) => (\n                    <span\n                      className={date.equals(today) ? "today" : ""}\n                      key={date.toString()}\n                    >\n                      <strong>\n                        {date.day}/{date.month}\n                      </strong>\n                      <small>\n                        {date.equals(today)\n                          ? "H\xF4m nay"\n                          : ["", "T2", "T3", "T4", "T5", "T6", "T7", "CN"][\n                              date.dayOfWeek\n                            ]}\n                      </small>\n                    </span>\n                  ))}\n            </div>\n          </div>\n          {rooms.map((room) => {\n            const items = segments.filter(\n              (s) =>\n                s.roomId === room.id &&\n                new Date(s.start).getTime() < end &&\n                (s.end\n                  ? new Date(s.end).getTime()\n                  : Math.max(\n                      new Date(s.expected ?? data.now).getTime(),\n                      new Date(data.now).getTime(),\n                    )) > start,\n            );\n            const lanes: number[] = [];\n            const bars = items\n              .sort((a, b) => a.start.localeCompare(b.start))\n              .map((s) => {\n                const entered = Math.max(start, new Date(s.start).getTime());\n                const finish = Math.max(\n                  entered + 900000,\n                  Math.min(\n                    end,\n                    new Date(\n                      s.end ??\n                        (s.expected && new Date(s.expected) > new Date(data.now)\n                          ? s.expected\n                          : data.now),\n                    ).getTime(),\n                  ),\n                );\n                let lane = lanes.findIndex((last) => last <= entered);\n                if (lane < 0) lane = lanes.length;\n                lanes[lane] = finish;\n                return { ...s, entered, finish, lane };\n              });\n            return (\n              <div className="calendar-row" key={room.id}>\n                <button\n                  className="calendar-room"\n                  onClick={() => openRoom(room)}\n                >\n                  <strong>{room.name}</strong>\n                  <small>{room.floor.name}</small>\n                </button>\n                <div\n                  className="calendar-track"\n                  style={{ minHeight: Math.max(62, lanes.length * 45 + 14) }}\n                >\n                  {bars.map((s) => (\n                    <button\n                      type="button"\n                      onClick={() => setSelected(s)}\n                      key={s.id}\n                      className={`calendar-stay ${s.active ? "active" : ""} ${!s.end && s.expected ? "expected" : ""}`}\n                      style={{\n                        left: `${((s.entered - start) / (end - start)) * 100}%`,\n                        width: `${Math.max(0.6, ((s.finish - s.entered) / (end - start)) * 100)}%`,\n                        top: 7 + s.lane * 45,\n                      }}\n                      title={`${s.guest} \xB7 ${time(s.start, config.hotel.timezone)} \u2192 ${s.end ? time(s.end, config.hotel.timezone) : s.expected ? "H\u1EB9n " + time(s.expected, config.hotel.timezone) : "\u0110ang \u1EDF, ch\u01B0a h\u1EB9n tr\u1EA3"}`}\n                    >\n                      <strong>{s.guest}</strong>\n                      <small>{s.active ? "\u0110ang \u1EDF" : "\u0110\xE3 k\u1EBFt th\xFAc"}</small>\n                    </button>\n                  ))}\n                  {!bars.length && (\n                    <span className="calendar-blank">\n                      {room.status === "CLEANING"\n                        ? "Hi\u1EC7n ch\u1EDD d\u1ECDn"\n                        : room.status === "MAINTENANCE"\n                          ? "Hi\u1EC7n b\u1EA3o tr\xEC"\n                          : "Ch\u01B0a c\xF3 l\u01B0\u1EE3t trong kho\u1EA3ng n\xE0y"}\n                    </span>\n                  )}\n                </div>\n              </div>\n            );\n          })}\n        </div>\n      </div>\n      {loading && <p className="muted small">\u0110ang c\u1EADp nh\u1EADt l\u1ECBch\u2026</p>}\n    </section>\n  );\n}\n', "src/components/operations.tsx": '"use client";\nimport { useCallback, useEffect, useState } from "react";\nimport { Temporal } from "@js-temporal/polyfill";\nimport { api, money, rentalLabels, time } from "@/lib/client";\nimport type { Config, Customer, Invoice, Report } from "@/lib/types";\nimport { Button } from "./ui/button";\nimport { Modal } from "./ui/dialog";\ntype Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;\nexport function CustomersPanel({ config, run }: { config: Config; run: Run }) {\n  const [query, setQuery] = useState("");\n  const [customers, setCustomers] = useState<Customer[]>([]);\n  const [selected, setSelected] = useState<Customer>();\n  const [history, setHistory] = useState<\n    {\n      stay: {\n        id: string;\n        checkIn: string;\n        checkOut: string;\n        room: { name: string; category: { name: string } };\n        invoice: Invoice | null;\n      };\n    }[]\n  >([]);\n  const [sensitive, setSensitive] = useState<{\n    identity: string;\n    phone: string;\n  }>();\n  const [deleting, setDeleting] = useState<Customer>();\n  const [deleteKey, setDeleteKey] = useState("");\n  const [deletingBusy, setDeletingBusy] = useState(false);\n  const [create, setCreate] = useState(false);\n  const [error, setError] = useState("");\n  const base = `hotels/${config.hotel.id}/customers`;\n  const load = useCallback(\n    () =>\n      api<Customer[]>(`${base}?q=${encodeURIComponent(query)}`)\n        .then(setCustomers)\n        .catch((e) => setError(e.message)),\n    [base, query],\n  );\n  useEffect(() => {\n    const timer = setTimeout(() => void load(), 250);\n    return () => clearTimeout(timer);\n  }, [load]);\n  return (\n    <>\n      <div className="section-heading">\n        <div>\n          <h2>Nh\u1EEFng v\u1ECB kh\xE1ch quen</h2>\n          <p className="muted">\n            Tra c\u1EE9u, theo d\xF5i l\u1ECBch s\u1EED v\xE0 chu\u1EA9n b\u1ECB cho l\u1EA7n gh\xE9 th\u0103m ti\u1EBFp theo.\n          </p>\n        </div>\n        <Button onClick={() => setCreate(true)}>Th\xEAm kh\xE1ch</Button>\n      </div>\n      {error && (\n        <p className="error" role="alert">\n          {error}\n        </p>\n      )}\n      <label className="search-field">\n        <input\n          aria-label="T\xECm kh\xE1ch"\n          value={query}\n          onChange={(e) => setQuery(e.target.value)}\n          placeholder="T\xECm theo t\xEAn, \u0111i\u1EC7n tho\u1EA1i ho\u1EB7c gi\u1EA5y t\u1EDD \u0111\u1EA7y \u0111\u1EE7"\n        />\n      </label>\n      <div className="panel table-wrap">\n        <table>\n          <thead>\n            <tr>\n              <th>Kh\xE1ch h\xE0ng</th>\n              <th>Gi\u1EA5y t\u1EDD</th>\n              <th>\u0110i\u1EC7n tho\u1EA1i</th>\n              <th>S\u1ED1 l\u01B0\u1EE3t</th>\n              <th>L\u1EA7n g\u1EA7n nh\u1EA5t</th>\n              <th />\n            </tr>\n          </thead>\n          <tbody>\n            {customers.map((c) => (\n              <tr key={c.id}>\n                <td>\n                  <strong>{c.name}</strong>\n                </td>\n                <td>{c.identityMasked}</td>\n                <td>{c.phoneMasked}</td>\n                <td>{c.visits}</td>\n                <td>{time(c.lastVisit, config.hotel.timezone)}</td>\n                <td>\n                  <Button\n                    variant="ghost"\n                    onClick={async () => {\n                      setSelected(c);\n                      setSensitive(undefined);\n                      try {\n                        setHistory(await api(`${base}/${c.id}`));\n                      } catch (e) {\n                        setError((e as Error).message);\n                      }\n                    }}\n                  >\n                    L\u1ECBch s\u1EED\n                  </Button>\n                  <Button\n                    variant="ghost"\n                    onClick={() => {\n                      setDeleting(c);\n                      setDeleteKey(crypto.randomUUID());\n                    }}\n                  >\n                    X\xF3a h\u1ED3 s\u01A1\n                  </Button>\n                </td>\n              </tr>\n            ))}\n          </tbody>\n        </table>\n        {!customers.length && (\n          <div className="empty-state">Ch\u01B0a c\xF3 kh\xE1ch ph\xF9 h\u1EE3p.</div>\n        )}\n      </div>\n      {deleting && (\n        <Modal\n          title={`X\xF3a h\u1ED3 s\u01A1 ${deleting.name}`}\n          description={\n            deleting.visits\n              ? "H\u1ED3 s\u01A1 c\xF3 l\u1ECBch s\u1EED l\u01B0u tr\xFA s\u1EBD \u0111\u01B0\u1EE3c \u1EA9n kh\u1ECFi danh s\xE1ch. Ch\u1EE9ng t\u1EEB v\xE0 l\u1ECBch s\u1EED \u0111\u01B0\u1EE3c gi\u1EEF \u0111\u1EC3 \u0111\u1ED1i chi\u1EBFu."\n              : "H\u1ED3 s\u01A1 ch\u01B0a c\xF3 l\u01B0\u1EE3t l\u01B0u tr\xFA s\u1EBD \u0111\u01B0\u1EE3c x\xF3a kh\u1ECFi kh\xE1ch s\u1EA1n n\xE0y."\n          }\n          onClose={() => {\n            if (!deletingBusy) setDeleting(undefined);\n          }}\n        >\n          <p>X\xE1c nh\u1EADn x\xF3a h\u1ED3 s\u01A1 kh\xE1ch \u0111\xE3 t\u1EA1o nh\u1EA7m?</p>\n          {error && (\n            <p role="alert" className="error">\n              {error}\n            </p>\n          )}\n          <Button\n            variant="danger"\n            disabled={deletingBusy}\n            onClick={async () => {\n              setDeletingBusy(true);\n              try {\n                await run(\n                  () =>\n                    api(`${base}/${deleting.id}/delete`, "POST", {}, deleteKey),\n                  deleting.visits\n                    ? "\u0110\xE3 \u1EA9n h\u1ED3 s\u01A1 kh\xE1ch c\xF3 l\u1ECBch s\u1EED."\n                    : "\u0110\xE3 x\xF3a h\u1ED3 s\u01A1 kh\xE1ch t\u1EA1o nh\u1EA7m.",\n                );\n                setDeleting(undefined);\n                await load();\n              } catch (e) {\n                setError((e as Error).message);\n              } finally {\n                setDeletingBusy(false);\n              }\n            }}\n          >\n            X\xE1c nh\u1EADn x\xF3a h\u1ED3 s\u01A1\n          </Button>\n        </Modal>\n      )}\n      {selected && (\n        <Modal title={selected.name} onClose={() => setSelected(undefined)}>\n          <p>\n            {selected.visits} l\u01B0\u1EE3t l\u01B0u tr\xFA \xB7{" "}\n            {selected.notes || "Ch\u01B0a c\xF3 ghi ch\xFA"}\n          </p>\n          <p className="muted">\n            Lo\u1EA1i ph\xF2ng th\u01B0\u1EDDng d\xF9ng \xB7{" "}\n            {Object.entries(\n              history.reduce<Record<string, number>>((s, h) => {\n                const name = h.stay.room.category.name;\n                s[name] = (s[name] ?? 0) + 1;\n                return s;\n              }, {}),\n            )\n              .sort((a, b) => b[1] - a[1])\n              .map(([name, count]) => `${name} (${count})`)\n              .join(", ") || "\u2014"}\n          </p>\n          {(config.member.role === "OWNER" ||\n            config.member.permissions.includes("sensitive")) && (\n            <Button\n              variant="secondary"\n              onClick={() =>\n                api<{ identity: string; phone: string }>(\n                  `${base}/${selected.id}/sensitive`,\n                )\n                  .then(setSensitive)\n                  .catch((e) => setError(e.message))\n              }\n            >\n              Xem gi\u1EA5y t\u1EDD v\xE0 \u0111i\u1EC7n tho\u1EA1i\n            </Button>\n          )}\n          {sensitive && (\n            <p>\n              Gi\u1EA5y t\u1EDD {sensitive.identity} \xB7 \u0110i\u1EC7n tho\u1EA1i {sensitive.phone || "\u2014"}\n            </p>\n          )}\n          {history.map((h) => (\n            <div className="history-row" key={h.stay.id}>\n              <strong>Ph\xF2ng {h.stay.room.name}</strong>\n              <p>\n                {time(h.stay.checkIn, config.hotel.timezone)} \u2014{" "}\n                {time(h.stay.checkOut, config.hotel.timezone)}\n              </p>\n              {h.stay.invoice && (\n                <a\n                  href={`/invoices/${h.stay.invoice.id}?hotel=${config.hotel.id}`}\n                  target="_blank"\n                >\n                  {h.stay.invoice.number} \xB7{" "}\n                  {money(h.stay.invoice.total, config.hotel.currency)}\n                </a>\n              )}\n            </div>\n          ))}\n        </Modal>\n      )}\n      {create && (\n        <Modal title="Th\xEAm kh\xE1ch h\xE0ng" onClose={() => setCreate(false)}>\n          <form\n            onSubmit={async (e) => {\n              e.preventDefault();\n              const data = Object.fromEntries(new FormData(e.currentTarget));\n              if (!data.birthDate) delete data.birthDate;\n              await run(async () => {\n                await api(base, "POST", data);\n                setCreate(false);\n                await load();\n              }).catch(() => {});\n            }}\n          >\n            <label>\n              H\u1ECD t\xEAn\n              <input name="name" required minLength={2} />\n            </label>\n            <label>\n              Gi\u1EA5y t\u1EDD\n              <input name="identity" required minLength={3} />\n            </label>\n            <label>\n              \u0110i\u1EC7n tho\u1EA1i\n              <input name="phone" />\n            </label>\n            <label>\n              Ng\xE0y sinh\n              <input name="birthDate" type="date" />\n            </label>\n            <label>\n              Ghi ch\xFA\n              <textarea name="notes" />\n            </label>\n            <Button>L\u01B0u kh\xE1ch</Button>\n          </form>\n        </Modal>\n      )}\n    </>\n  );\n}\nexport function InvoicesPanel({ config, run }: { config: Config; run: Run }) {\n  const [rows, setRows] = useState<Invoice[]>([]);\n  const [selected, setSelected] = useState<Invoice>();\n  const [error, setError] = useState("");\n  const [key, setKey] = useState("");\n  const [busy, setBusy] = useState(false);\n  const base = `hotels/${config.hotel.id}/invoices`;\n  const load = useCallback(\n    () =>\n      api<Invoice[]>(base)\n        .then(setRows)\n        .catch((e) => setError(e.message)),\n    [base],\n  );\n  useEffect(() => {\n    void load();\n  }, [load]);\n  return (\n    <>\n      <div className="section-heading">\n        <div>\n          <h2>H\xF3a \u0111\u01A1n & thanh to\xE1n</h2>\n          <p className="muted">\n            L\u1ECBch s\u1EED ti\u1EC1n ph\xF2ng, kho\u1EA3n th\u1EF1c thu v\xE0 c\xF4ng n\u1EE3.\n          </p>\n        </div>\n        <Button variant="secondary" onClick={() => void load()}>\n          L\xE0m m\u1EDBi h\xF3a \u0111\u01A1n\n        </Button>\n      </div>\n      {error && <p className="error">{error}</p>}\n      <div className="panel table-wrap">\n        <table>\n          <thead>\n            <tr>\n              <th>H\xF3a \u0111\u01A1n</th>\n              <th>Ph\xF2ng</th>\n              <th>Ng\xE0y l\u1EADp</th>\n              <th>T\u1ED5ng ti\u1EC1n</th>\n              <th>C\xF2n n\u1EE3</th>\n              <th />\n            </tr>\n          </thead>\n          <tbody>\n            {rows.map((i) => {\n              const debt =\n                i.total - i.payments.reduce((s, p) => s + p.amount, 0);\n              return (\n                <tr key={i.id}>\n                  <td>\n                    <a\n                      href={`/invoices/${i.id}?hotel=${config.hotel.id}`}\n                      target="_blank"\n                    >\n                      {i.number}\n                    </a>\n                  </td>\n                  <td>{i.stay.room.name}</td>\n                  <td>{time(i.createdAt, config.hotel.timezone)}</td>\n                  <td>{money(i.total, i.hotelSnapshot.currency)}</td>\n                  <td className={debt ? "rose" : ""}>\n                    {money(debt, i.hotelSnapshot.currency)}\n                  </td>\n                  <td>\n                    {debt > 0 && (\n                      <Button\n                        variant="secondary"\n                        onClick={() => {\n                          setSelected(i);\n                          setKey(crypto.randomUUID());\n                        }}\n                      >\n                        Thu c\xF4ng n\u1EE3\n                      </Button>\n                    )}\n                  </td>\n                </tr>\n              );\n            })}\n          </tbody>\n        </table>\n        {!rows.length && (\n          <div className="empty-state">\n            H\xF3a \u0111\u01A1n xu\u1EA5t hi\u1EC7n sau khi tr\u1EA3 ph\xF2ng.\n          </div>\n        )}\n      </div>\n      {rows.length >= 200 && (\n        <Button\n          variant="secondary"\n          onClick={async () => {\n            try {\n              const more = await api<Invoice[]>(\n                `${base}?cursor=${rows.at(-1)!.id}`,\n              );\n              setRows([...rows, ...more]);\n            } catch (e) {\n              setError((e as Error).message);\n            }\n          }}\n        >\n          T\u1EA3i h\xF3a \u0111\u01A1n c\u0169 h\u01A1n\n        </Button>\n      )}\n      {selected && (\n        <Modal\n          title={`Thu ti\u1EC1n \xB7 ${selected.number}`}\n          onClose={() => setSelected(undefined)}\n        >\n          <form\n            onSubmit={async (e) => {\n              e.preventDefault();\n              const f = new FormData(e.currentTarget);\n              setBusy(true);\n              try {\n                await run(async () => {\n                  await api(\n                    `${base}/${selected.id}/payments`,\n                    "POST",\n                    {\n                      amount: Number(f.get("amount")),\n                      method: f.get("method"),\n                    },\n                    key,\n                  );\n                  await load();\n                  setSelected(undefined);\n                }, "\u0110\xE3 ghi nh\u1EADn thanh to\xE1n.");\n              } catch {\n              } finally {\n                setBusy(false);\n              }\n            }}\n          >\n            <label>\n              S\u1ED1 ti\u1EC1n\n              <input\n                name="amount"\n                type="number"\n                min="1"\n                max={\n                  selected.total -\n                  selected.payments.reduce((s, p) => s + p.amount, 0)\n                }\n                required\n              />\n            </label>\n            <label>\n              Ph\u01B0\u01A1ng th\u1EE9c\n              <select name="method">\n                <option value="CASH">Ti\u1EC1n m\u1EB7t</option>\n                <option value="TRANSFER">Chuy\u1EC3n kho\u1EA3n</option>\n              </select>\n            </label>\n            <Button disabled={busy}>Ghi nh\u1EADn thu ti\u1EC1n</Button>\n          </form>\n        </Modal>\n      )}\n    </>\n  );\n}\nexport function ReportsPanel({ config }: { config: Config }) {\n  const today = Temporal.Now.zonedDateTimeISO(\n    config.hotel.timezone,\n  ).toPlainDate();\n  const [from, setFrom] = useState(today.with({ day: 1 }).toString());\n  const [to, setTo] = useState(today.toString());\n  const [room, setRoom] = useState("");\n  const [category, setCategory] = useState("");\n  const [type, setType] = useState("");\n  const [method, setMethod] = useState("");\n  const [data, setData] = useState<Report>();\n  const [error, setError] = useState("");\n  const params = new URLSearchParams({\n    from,\n    to,\n    ...(room ? { roomId: room } : {}),\n    ...(category ? { categoryId: category } : {}),\n    ...(type ? { rentalType: type } : {}),\n    ...(method ? { method } : {}),\n  }).toString();\n  const base = `hotels/${config.hotel.id}/reports?${params}`;\n  const [rooms, setRooms] = useState<{ id: string; name: string }[]>([]);\n  useEffect(() => {\n    api<{ id: string; name: string }[]>(`hotels/${config.hotel.id}/rooms`)\n      .then(setRooms)\n      .catch((e) => setError(e.message));\n  }, [config.hotel.id]);\n  useEffect(() => {\n    api<Report>(base)\n      .then((result) => {\n        setData(result);\n        setError("");\n      })\n      .catch((e) => setError(e.message));\n  }, [base]);\n  function period(value: string) {\n    let start = today;\n    let end = today;\n    if (value === "week") start = today.subtract({ days: today.dayOfWeek - 1 });\n    if (value === "month") start = today.with({ day: 1 });\n    if (value === "year") start = today.with({ month: 1, day: 1 });\n    if (value === "previous") {\n      end = today.with({ day: 1 }).subtract({ days: 1 });\n      start = end.with({ day: 1 });\n    }\n    setFrom(start.toString());\n    setTo(end.toString());\n  }\n  return (\n    <>\n      <div className="section-heading">\n        <div>\n          <h2>B\xE1o c\xE1o kinh doanh</h2>\n          <p className="muted">\n            Theo ng\xE0y \u0111\u1ECBa ph\u01B0\u01A1ng \xB7 {config.hotel.timezone}\n          </p>\n        </div>\n        <div className="inline-fields">\n          <a\n            className="button button-secondary"\n            href={`/api/${base}&format=csv`}\n          >\n            Xu\u1EA5t CSV\n          </a>\n          <Button variant="secondary" onClick={() => window.print()}>\n            In b\xE1o c\xE1o\n          </Button>\n        </div>\n      </div>\n      <div className="panel">\n        <div className="toolbar">\n          <select\n            aria-label="K\u1EF3 b\xE1o c\xE1o"\n            defaultValue="month"\n            onChange={(e) => period(e.target.value)}\n          >\n            <option value="day">H\xF4m nay</option>\n            <option value="week">Tu\u1EA7n n\xE0y</option>\n            <option value="month">Th\xE1ng n\xE0y</option>\n            <option value="year">N\u0103m nay</option>\n            <option value="previous">Th\xE1ng tr\u01B0\u1EDBc</option>\n          </select>\n          <label>\n            T\u1EEB ng\xE0y\n            <input\n              type="date"\n              value={from}\n              onChange={(e) => setFrom(e.target.value)}\n            />\n          </label>\n          <label>\n            \u0110\u1EBFn ng\xE0y\n            <input\n              type="date"\n              value={to}\n              onChange={(e) => setTo(e.target.value)}\n            />\n          </label>\n        </div>\n        <div className="toolbar">\n          <select\n            aria-label="Ph\xF2ng b\xE1o c\xE1o"\n            value={room}\n            onChange={(e) => setRoom(e.target.value)}\n          >\n            <option value="">M\u1ECDi ph\xF2ng</option>\n            {rooms.map((r) => (\n              <option key={r.id} value={r.id}>\n                {r.name}\n              </option>\n            ))}\n          </select>\n          <select\n            aria-label="Lo\u1EA1i ph\xF2ng b\xE1o c\xE1o"\n            value={category}\n            onChange={(e) => setCategory(e.target.value)}\n          >\n            <option value="">M\u1ECDi lo\u1EA1i ph\xF2ng</option>\n            {config.categories.map((c) => (\n              <option key={c.id} value={c.id}>\n                {c.name}\n              </option>\n            ))}\n          </select>\n          <select\n            aria-label="Lo\u1EA1i thu\xEA b\xE1o c\xE1o"\n            value={type}\n            onChange={(e) => setType(e.target.value)}\n          >\n            <option value="">M\u1ECDi lo\u1EA1i thu\xEA</option>\n            {Object.entries(rentalLabels).map(([k, v]) => (\n              <option key={k} value={k}>\n                {v}\n              </option>\n            ))}\n          </select>\n          <select\n            aria-label="Ph\u01B0\u01A1ng th\u1EE9c b\xE1o c\xE1o"\n            value={method}\n            onChange={(e) => setMethod(e.target.value)}\n          >\n            <option value="">M\u1ECDi thanh to\xE1n</option>\n            <option value="CASH">Ti\u1EC1n m\u1EB7t</option>\n            <option value="TRANSFER">Chuy\u1EC3n kho\u1EA3n</option>\n          </select>\n        </div>\n      </div>\n      {error && <p className="error">{error}</p>}\n      {data && (\n        <>\n          <div className="stats-grid">\n            {[\n              ["\u0110\xE3 thu", money(data.collected, config.hotel.currency)],\n              [\n                "N\u1EE3 h\xF3a \u0111\u01A1n l\u1EADp trong k\u1EF3",\n                money(data.outstanding, config.hotel.currency),\n              ],\n              ["C\xF4ng su\u1EA5t theo th\u1EDDi gian", `${data.occupancy.toFixed(1)}%`],\n              ["L\u01B0\u1EE3t nh\u1EADn / tr\u1EA3", `${data.checkIns} / ${data.checkOuts}`],\n            ].map(([label, value]) => (\n              <section className="stat" key={label}>\n                <span>{label}</span>\n                <strong>{value}</strong>\n              </section>\n            ))}\n          </div>\n          <div className="overview-grid">\n            <section className="panel">\n              <h3>Thu theo ng\xE0y</h3>\n              {data.daily.map((d) => (\n                <div className="row-button" key={d.date}>\n                  <span>{d.date}</span>\n                  <strong>{money(d.revenue, config.hotel.currency)}</strong>\n                </div>\n              ))}\n            </section>\n            <section className="panel">\n              <h3>Hi\u1EC7u qu\u1EA3 ph\xF2ng</h3>\n              {Object.entries(data.roomRevenue).map(([r, amount]) => (\n                <div className="row-button" key={r}>\n                  <span>Ph\xF2ng {r}</span>\n                  <strong>{money(amount, config.hotel.currency)}</strong>\n                </div>\n              ))}\n            </section>\n          </div>\n        </>\n      )}\n      {(config.member.role === "OWNER" ||\n        config.member.permissions.includes("guestExport")) && (\n        <a\n          className="button button-secondary"\n          href={`/api/hotels/${config.hotel.id}/guest-export?from=${from}&to=${to}`}\n        >\n          Xu\u1EA5t danh s\xE1ch l\u01B0u tr\xFA \u0111\u01B0\u1EE3c ph\xE2n quy\u1EC1n\n        </a>\n      )}\n    </>\n  );\n}\n', "src/components/print-button.tsx": '"use client";\nimport { Button } from "./ui/button";\nexport function PrintButton() {\n  return <Button onClick={() => window.print()}>In h\xF3a \u0111\u01A1n</Button>;\n}\n', "src/components/room-board.tsx": '"use client";\nimport { useState } from "react";\nimport {\n  BedDouble,\n  Search,\n  Grid2X2,\n  List,\n  Clock3,\n  Users,\n  Plus,\n  AlertCircle,\n  SlidersHorizontal,\n  Building2,\n  CircleCheck,\n  Brush,\n  UserRound,\n  Ellipsis,\n  Wrench,\n} from "lucide-react";\nimport { useNow } from "@/hooks/use-now";\nimport { calculateStayPrice } from "@/domain/pricing/engine";\nimport { money, rentalLabels, statusLabels, time } from "@/lib/client";\nimport type { Config, Room } from "@/lib/types";\n\nexport function liveRoom(room: Room, now: Date): Room {\n  if (!room.stay) return room;\n  try {\n    const price = calculateStayPrice(\n      room.stay.snapshot.data,\n      room.stay.checkIn,\n      now,\n      room.stay.pricingChanges.map((change) => ({\n        startsAt: change.startsAt,\n        snapshot: change.snapshot,\n      })),\n    );\n    const extrasTotal = room.stay.charges.reduce(\n      (sum, charge) => sum + charge.amount,\n      0,\n    );\n    return {\n      ...room,\n      status: price.status,\n      estimate: {\n        ...price,\n        roomTotal: price.total,\n        extrasTotal,\n        total: price.total + extrasTotal,\n      },\n    };\n  } catch {\n    return room;\n  }\n}\nexport function elapsed(checkIn: string, now: Date) {\n  const seconds = Math.max(\n    0,\n    Math.floor((now.getTime() - new Date(checkIn).getTime()) / 1000),\n  );\n  return [\n    Math.floor(seconds / 3600),\n    Math.floor(seconds / 60) % 60,\n    seconds % 60,\n  ]\n    .map((v) => String(v).padStart(2, "0"))\n    .join(":");\n}\nconst statuses = [\n  "AVAILABLE",\n  "OCCUPIED",\n  "GRACE",\n  "OVERDUE",\n  "CLEANING",\n  "MAINTENANCE",\n] as const;\nexport function RoomBoard({\n  rooms,\n  config,\n  openRoom,\n}: {\n  rooms: Room[];\n  config: Config;\n  openRoom: (room: Room) => void;\n}) {\n  const now = useNow();\n  const [search, setSearch] = useState("");\n  const [floor, setFloor] = useState("");\n  const [status, setStatus] = useState("");\n  const [category, setCategory] = useState("");\n  const [filtersOpen, setFiltersOpen] = useState(false);\n  const [list, setList] = useState(false);\n  const current = rooms\n    .filter((r) => r.active && r.floor.active && r.category.active)\n    .map((r) => liveRoom(r, now));\n  const occupied = current.filter((r) => r.stay).length;\n  const visible = current.filter(\n    (r) =>\n      (!floor || r.floorId === floor) &&\n      (!status ||\n        (status === "IN_USE" ? Boolean(r.stay) : r.status === status)) &&\n      (!category || r.categoryId === category) &&\n      (\n        r.name +\n        " " +\n        (r.stay?.guests.find((g) => g.primary)?.customer.name ?? "")\n      )\n        .toLowerCase()\n        .includes(search.toLowerCase()),\n  );\n  return (\n    <>\n      <div className="inventory-stats">\n        {(\n          [\n            ["T\u1ED5ng s\u1ED1 ph\xF2ng", current.length, Building2, "total"],\n            ["\u0110ang c\xF3 kh\xE1ch", occupied, UserRound, "occupied"],\n            [\n              "S\u1EB5n s\xE0ng",\n              current.filter((r) => r.status === "AVAILABLE").length,\n              CircleCheck,\n              "ready",\n            ],\n            [\n              "Ch\u1EDD d\u1ECDn",\n              current.filter((r) => r.status === "CLEANING").length,\n              Brush,\n              "cleaning",\n            ],\n          ] as const\n        ).map(([label, value, Icon, tone]) => (\n          <div className={`inventory-stat ${tone}`} key={tone}>\n            <div>\n              <span>{label}</span>\n              <strong>{value}</strong>\n            </div>\n            <i>\n              <Icon size={20} />\n            </i>\n          </div>\n        ))}\n      </div>\n      <div className="inventory-tools">\n        <label className="search-field">\n          <Search size={18} />\n          <input\n            aria-label="T\xECm ph\xF2ng"\n            placeholder="T\xECm ph\xF2ng ho\u1EB7c t\xEAn kh\xE1ch\u2026"\n            value={search}\n            onChange={(e) => setSearch(e.target.value)}\n          />\n        </label>\n        <div className="inventory-shortcuts">\n          {(\n            [\n              ["", "T\u1EA5t c\u1EA3 ph\xF2ng"],\n              ["AVAILABLE", "S\u1EB5n s\xE0ng"],\n              ["IN_USE", "C\xF3 kh\xE1ch"],\n              ["CLEANING", "Ch\u1EDD d\u1ECDn"],\n            ] as const\n          ).map(([id, label]) => (\n            <button\n              key={id}\n              aria-pressed={status === id}\n              onClick={() => setStatus(id)}\n            >\n              {id ? (\n                <i className={`dot ${id === "IN_USE" ? "OCCUPIED" : id}`} />\n              ) : (\n                <Grid2X2 size={15} />\n              )}{" "}\n              {label}\n            </button>\n          ))}\n          <button\n            aria-label="B\u1ED9 l\u1ECDc chi ti\u1EBFt"\n            aria-expanded={filtersOpen}\n            onClick={() => setFiltersOpen(!filtersOpen)}\n          >\n            <SlidersHorizontal size={16} />\n          </button>\n        </div>\n      </div>\n      <div className="inventory-options" hidden={!filtersOpen}>\n        <div className="board-selects">\n          <select\n            aria-label="L\u1ECDc t\u1EA7ng"\n            value={floor}\n            onChange={(e) => setFloor(e.target.value)}\n          >\n            <option value="">T\u1EA5t c\u1EA3 t\u1EA7ng</option>\n            {config.floors.map((f) => (\n              <option key={f.id} value={f.id}>\n                {f.name}\n              </option>\n            ))}\n          </select>\n          <select\n            aria-label="L\u1ECDc lo\u1EA1i ph\xF2ng"\n            value={category}\n            onChange={(e) => setCategory(e.target.value)}\n          >\n            <option value="">T\u1EA5t c\u1EA3 lo\u1EA1i ph\xF2ng</option>\n            {config.categories.map((c) => (\n              <option key={c.id} value={c.id}>\n                {c.name}\n              </option>\n            ))}\n          </select>\n          <select\n            aria-label="L\u1ECDc tr\u1EA1ng th\xE1i"\n            value={status}\n            onChange={(e) => setStatus(e.target.value)}\n          >\n            <option value="">M\u1ECDi tr\u1EA1ng th\xE1i</option>\n            <option value="IN_USE">T\u1EA5t c\u1EA3 ph\xF2ng c\xF3 kh\xE1ch</option>\n            {statuses.map((s) => (\n              <option key={s} value={s}>\n                {statusLabels[s]}\n              </option>\n            ))}\n          </select>\n        </div>\n        <div className="segmented">\n          <button\n            aria-label="D\u1EA1ng l\u01B0\u1EDBi"\n            aria-pressed={!list}\n            onClick={() => setList(false)}\n          >\n            <Grid2X2 size={17} />\n          </button>\n          <button\n            aria-label="D\u1EA1ng danh s\xE1ch"\n            aria-pressed={list}\n            onClick={() => setList(true)}\n          >\n            <List size={17} />\n          </button>\n        </div>\n      </div>\n      {config.floors\n        .filter((f) => !floor || f.id === floor)\n        .map((f) => {\n          const group = visible.filter((r) => r.floorId === f.id);\n          if (!group.length) return null;\n          return (\n            <section className="floor-section" key={f.id}>\n              <div className="floor-heading">\n                <h2>{f.name}</h2>\n                <span>\n                  {group.filter((r) => r.status === "AVAILABLE").length} tr\u1ED1ng /{" "}\n                  {group.length} ph\xF2ng\n                </span>\n                <div />\n              </div>\n              <div className={list ? "room-list" : "room-grid"}>\n                {group.map((r) => {\n                  const expected =\n                    r.stay?.plannedCheckout ?? r.estimate?.deadline;\n                  const late =\n                    expected && now.getTime() > new Date(expected).getTime();\n                  const label =\n                    r.status === "OVERDUE" &&\n                    r.estimate?.rentalType === "HOURLY"\n                      ? "Gi\u1EDD ti\u1EBFp theo"\n                      : statusLabels[r.status];\n                  return (\n                    <button\n                      key={r.id}\n                      className={`room-card ${r.status}`}\n                      onClick={() => openRoom(r)}\n                      aria-label={`Ph\xF2ng ${r.name}, ${label}`}\n                    >\n                      <div className="room-card-tag">\n                        <span>{r.category.name}</span>\n                        <Ellipsis aria-hidden size={16} />\n                      </div>\n                      <div className="room-card-head">\n                        <strong>{r.name}</strong>\n                        <span className={`status-pill ${r.status}`}>\n                          <i className={`dot ${r.status}`} />\n                          {label}\n                        </span>\n                      </div>\n                      {r.stay ? (\n                        <>\n                          <div className="room-guest">\n                            <i className="initial-avatar">\n                              {r.stay.guests\n                                .find((g) => g.primary)\n                                ?.customer.name.trim()\n                                .split(/\\s+/)\n                                .at(-1)\n                                ?.slice(0, 1)}\n                            </i>\n                            <span>\n                              {\n                                r.stay.guests.find((g) => g.primary)?.customer\n                                  .name\n                              }\n                            </span>\n                            <small>\n                              {\n                                rentalLabels[\n                                  r.estimate?.rentalType ?? r.stay.rentalType\n                                ]\n                              }\n                            </small>\n                          </div>\n                          <dl className="room-times">\n                            <dt>Nh\u1EADn ph\xF2ng</dt>\n                            <dd>\n                              {time(r.stay.checkIn, config.hotel.timezone)}\n                            </dd>\n                            <dt>\n                              {r.stay.plannedCheckout ? "H\u1EB9n tr\u1EA3" : "H\u1EA1n tr\u1EA3"}\n                            </dt>\n                            <dd>\n                              {expected\n                                ? time(expected, config.hotel.timezone)\n                                : "Ch\u01B0a h\u1EB9n gi\u1EDD tr\u1EA3"}\n                            </dd>\n                          </dl>\n                          <div className={`room-clock ${late ? "late" : ""}`}>\n                            <Clock3 size={14} />\n                            <span>\u0110\xE3 \u1EDF</span>\n                            <strong>{elapsed(r.stay.checkIn, now)}</strong>\n                          </div>\n                          {late && (\n                            <div className="room-warning">\n                              <AlertCircle size={13} />\n                              Qu\xE1 {r.stay.plannedCheckout ? "h\u1EB9n" : "h\u1EA1n"}{" "}\n                              {Math.floor(\n                                (now.getTime() -\n                                  new Date(expected!).getTime()) /\n                                  60000,\n                              )}{" "}\n                              ph\xFAt\n                            </div>\n                          )}\n                          {!late && r.status === "GRACE" && (\n                            <div className="room-warning grace">\n                              <Clock3 size={13} />\n                              \u0110ang trong th\u1EDDi gian \xE2n h\u1EA1n\n                            </div>\n                          )}\n                          <div className="room-amount">\n                            <span>T\u1EA1m t\xEDnh</span>\n                            <strong>\n                              {money(\n                                r.estimate?.total ?? 0,\n                                r.stay.currentSnapshot.currency,\n                              )}\n                            </strong>\n                          </div>\n                        </>\n                      ) : (\n                        <>\n                          <div className="room-empty">\n                            <Users size={15} />\n                            <span>T\u1ED1i \u0111a {r.capacity} kh\xE1ch</span>\n                          </div>\n                          <p className="room-facilities">\n                            {r.facilities\n                              .map((x) => x.facility.name)\n                              .join(" \xB7 ") || r.category.name}\n                          </p>\n                          <div className="room-action">\n                            {r.status === "AVAILABLE" ? (\n                              <>\n                                <Plus size={15} />\n                                Nh\u1EADn ph\xF2ng\n                              </>\n                            ) : r.status === "CLEANING" ? (\n                              <>\n                                <Brush size={15} />\n                                X\xE1c nh\u1EADn \u0111\xE3 d\u1ECDn\n                              </>\n                            ) : (\n                              <>\n                                <Wrench size={15} />\n                                Xem b\u1EA3o tr\xEC\n                              </>\n                            )}\n                          </div>\n                        </>\n                      )}\n                    </button>\n                  );\n                })}\n              </div>\n            </section>\n          );\n        })}\n      {!visible.length && (\n        <div className="empty-state">\n          <BedDouble size={32} />\n          <h3>Kh\xF4ng t\xECm th\u1EA5y ph\xF2ng ph\xF9 h\u1EE3p</h3>\n          <p>Th\u1EED \u0111\u1ED5i b\u1ED9 l\u1ECDc ho\u1EB7c t\u1EA1o th\xEAm ph\xF2ng trong Qu\u1EA3n tr\u1ECB.</p>\n        </div>\n      )}\n    </>\n  );\n}\n', "src/components/stay-actions.tsx": '"use client";\nimport { useState } from "react";\nimport { Temporal } from "@js-temporal/polyfill";\nimport { api, money, time, rentalLabels } from "@/lib/client";\nimport type { Room, Config, Estimate } from "@/lib/types";\nimport { Button } from "./ui/button";\ntype Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;\nexport function StayActions({\n  mode,\n  room,\n  rooms,\n  config,\n  run,\n  onClose,\n  onDone,\n}: {\n  mode: "move" | "extend";\n  room: Room;\n  rooms: Room[];\n  config: Config;\n  run: Run;\n  onClose: () => void;\n  onDone: () => void;\n}) {\n  const stay = room.stay!;\n  const base = `hotels/${config.hotel.id}/stays/${stay.id}`;\n  const [destination, setDestination] = useState("");\n  const [planId, setPlanId] = useState("");\n  const [rentalType, setRentalType] = useState(stay.rentalType);\n  const [expectedPlanned] = useState(stay.plannedCheckout ?? null);\n  const [planned, setPlanned] = useState(() =>\n    Temporal.Instant.from(\n      new Date(\n        Math.max(\n          Date.now(),\n          new Date(\n            stay.plannedCheckout ?? room.estimate?.deadline ?? Date.now(),\n          ).getTime(),\n        ) + 3600000,\n      ).toISOString(),\n    )\n      .toZonedDateTimeISO(config.hotel.timezone)\n      .toPlainDateTime()\n      .toString({ smallestUnit: "minute" }),\n  );\n  const [quote, setQuote] = useState<{\n    after: Estimate;\n    expectedChangeId: string | null;\n  }>();\n  const [busy, setBusy] = useState(false);\n  const [error, setError] = useState("");\n  const [key] = useState(() => crypto.randomUUID());\n  const target = rooms.find((r) => r.id === destination);\n  const plans = config.plans.filter(\n    (p) =>\n      p.active && p.categories.some((c) => c.categoryId === target?.categoryId),\n  );\n  const payload = {\n    roomId: destination,\n    planId,\n    rentalType,\n    expectedChangeId: quote\n      ? quote.expectedChangeId\n      : (stay.pricingChanges.at(-1)?.id ?? null),\n  };\n  return (\n    <section className="drawer-action-panel">\n      <div className="section-heading">\n        <h3>{mode === "move" ? "Chuy\u1EC3n ph\xF2ng" : "Gia h\u1EA1n d\u1EF1 ki\u1EBFn"}</h3>\n        <Button type="button" variant="ghost" onClick={onDone}>\n          Quay l\u1EA1i\n        </Button>\n      </div>\n      {error && (\n        <p className="error" role="alert">\n          {error}\n        </p>\n      )}\n      {mode === "extend" ? (\n        <>\n          <p className="muted">\n            C\u1EADp nh\u1EADt gi\u1EDD h\u1EB9n tr\u1EA3 m\u1EDBi. Ti\u1EC1n ph\xF2ng ti\u1EBFp t\u1EE5c t\xEDnh theo g\xF3i \u0111ang \xE1p\n            d\u1EE5ng.\n          </p>\n          <label>\n            Gi\u1EDD h\u1EB9n tr\u1EA3 m\u1EDBi ({config.hotel.timezone})\n            <input\n              type="datetime-local"\n              value={planned}\n              onChange={(e) => setPlanned(e.target.value)}\n            />\n          </label>\n          <Button\n            type="button"\n            disabled={busy || !planned}\n            onClick={async () => {\n              setBusy(true);\n              try {\n                const next = Temporal.PlainDateTime.from(planned)\n                  .toZonedDateTime(config.hotel.timezone)\n                  .toInstant()\n                  .toString();\n                await run(\n                  () =>\n                    api(\n                      `${base}/extend`,\n                      "POST",\n                      {\n                        plannedCheckout: next,\n                        expectedPlannedCheckout: expectedPlanned,\n                      },\n                      key,\n                    ),\n                  "\u0110\xE3 c\u1EADp nh\u1EADt gi\u1EDD h\u1EB9n tr\u1EA3.",\n                );\n                onDone();\n              } catch (e) {\n                setError((e as Error).message);\n              } finally {\n                setBusy(false);\n              }\n            }}\n          >\n            L\u01B0u gi\u1EDD h\u1EB9n tr\u1EA3\n          </Button>\n        </>\n      ) : (\n        <>\n          <p className="muted">\n            Ch\u1ECDn ph\xF2ng v\xE0 g\xF3i m\u1EDBi. H\u1EC7 th\u1ED1ng ch\u1ED1t ch\u1EB7ng c\u0169 t\u1EA1i th\u1EDDi \u0111i\u1EC3m x\xE1c nh\u1EADn\n            chuy\u1EC3n.\n          </p>\n          <label>\n            Ph\xF2ng \u0111\xEDch\n            <select\n              aria-label="Ph\xF2ng \u0111\xEDch"\n              value={destination}\n              onChange={(e) => {\n                setDestination(e.target.value);\n                setPlanId("");\n                setQuote(undefined);\n              }}\n            >\n              <option value="">Ch\u1ECDn ph\xF2ng s\u1EB5n s\xE0ng</option>\n              {rooms\n                .filter(\n                  (r) =>\n                    r.id !== room.id && r.active && r.status === "AVAILABLE",\n                )\n                .map((r) => (\n                  <option key={r.id} value={r.id}>\n                    {r.name} \xB7 {r.category.name} \xB7 {r.capacity} kh\xE1ch\n                  </option>\n                ))}\n            </select>\n          </label>\n          <label>\n            G\xF3i gi\xE1 ph\xF2ng \u0111\xEDch\n            <select\n              aria-label="G\xF3i gi\xE1 ph\xF2ng \u0111\xEDch"\n              value={planId}\n              onChange={(e) => {\n                setPlanId(e.target.value);\n                setQuote(undefined);\n              }}\n            >\n              <option value="">Ch\u1ECDn g\xF3i gi\xE1</option>\n              {plans.map((p) => (\n                <option key={p.id} value={p.id}>\n                  {p.name}\n                </option>\n              ))}\n            </select>\n          </label>\n          <label>\n            Lo\u1EA1i thu\xEA ph\xF2ng \u0111\xEDch\n            <select\n              aria-label="Lo\u1EA1i thu\xEA ph\xF2ng \u0111\xEDch"\n              value={rentalType}\n              onChange={(e) => {\n                setRentalType(e.target.value);\n                setQuote(undefined);\n              }}\n            >\n              {Object.entries(rentalLabels).map(([k, v]) => (\n                <option key={k} value={k}>\n                  {v}\n                </option>\n              ))}\n            </select>\n          </label>\n          <Button\n            type="button"\n            variant="secondary"\n            disabled={busy || !destination || !planId}\n            onClick={async () => {\n              setBusy(true);\n              try {\n                setQuote(await api(`${base}/move-quote`, "POST", payload));\n                setError("");\n              } catch (e) {\n                setError((e as Error).message);\n              } finally {\n                setBusy(false);\n              }\n            }}\n          >\n            Xem ti\u1EC1n sau chuy\u1EC3n ph\xF2ng\n          </Button>\n          {quote && (\n            <div className="quote-box">\n              <span>Ti\u1EC1n ph\xF2ng t\u1EA1m t\xEDnh sau chuy\u1EC3n</span>\n              <strong>{money(quote.after.total, config.hotel.currency)}</strong>\n              <small>\n                Gi\xE1 \u0111\u01B0\u1EE3c ch\u1ED1t theo th\u1EDDi \u0111i\u1EC3m x\xE1c nh\u1EADn. H\u1EA1n g\xF3i m\u1EDBi{" "}\n                {time(quote.after.deadline, config.hotel.timezone)}.\n              </small>\n              <Button\n                type="button"\n                disabled={busy}\n                onClick={async () => {\n                  setBusy(true);\n                  try {\n                    await run(\n                      () => api(`${base}/move`, "POST", payload, key),\n                      "\u0110\xE3 chuy\u1EC3n ph\xF2ng v\xE0 ghi nh\u1EADn ch\u1EB7ng gi\xE1 m\u1EDBi.",\n                    );\n                    onClose();\n                  } catch (e) {\n                    setError((e as Error).message);\n                  } finally {\n                    setBusy(false);\n                  }\n                }}\n              >\n                X\xE1c nh\u1EADn chuy\u1EC3n ph\xF2ng\n              </Button>\n            </div>\n          )}\n        </>\n      )}\n    </section>\n  );\n}\n', "src/components/stay-dialog.tsx": '"use client";\nimport { useEffect, useState } from "react";\nimport {\n  Plus,\n  Trash2,\n  LogOut,\n  Clock3,\n  ArrowRightLeft,\n  Utensils,\n  Wallet,\n  Settings2,\n  BedDouble,\n} from "lucide-react";\nimport { calculatePrice, type PriceSnapshot } from "@/domain/pricing/engine";\nimport { useNow } from "@/hooks/use-now";\nimport { liveRoom } from "./room-board";\nimport { StayActions } from "./stay-actions";\nimport { Modal } from "./ui/dialog";\nimport { Button } from "./ui/button";\nimport { api, money, rentalLabels, statusLabels, time } from "@/lib/client";\nimport type { Config, Customer, Estimate, Invoice, Room } from "@/lib/types";\ntype Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;\ntype GuestDraft = {\n  id?: string;\n  name: string;\n  identity: string;\n  phone: string;\n};\nexport function StayDialog({\n  room: sourceRoom,\n  config,\n  onClose,\n  run,\n  rooms,\n}: {\n  room: Room;\n  config: Config;\n  onClose: () => void;\n  run: Run;\n  rooms: Room[];\n}) {\n  const now = useNow();\n  const room = liveRoom(sourceRoom, now);\n  const [panel, setPanel] = useState<\n    "details" | "services" | "checkout" | "pricing" | "extend" | "move"\n  >("details");\n  function navigate(next: typeof panel) {\n    if (\n      addingCharge &&\n      (chargeDescription.trim() || chargeAmount) &&\n      next !== "services"\n    ) {\n      setError(\n        "L\u01B0u ho\u1EB7c h\u1EE7y kho\u1EA3n \u0111ang nh\u1EADp trong D\u1ECBch v\u1EE5 tr\u01B0\u1EDBc khi chuy\u1EC3n thao t\xE1c.",\n      );\n      return;\n    }\n    setError("");\n    setPanel(next);\n    if (next !== "pricing") setChangingPricing(false);\n  }\n  const base = `hotels/${config.hotel.id}`;\n  const plans = config.plans.filter(\n    (p) =>\n      p.active && p.categories.some((c) => c.categoryId === room.categoryId),\n  );\n  const [type, setType] = useState("HOURLY");\n  const [planId, setPlanId] = useState(plans[0]?.id ?? "");\n  const [quote, setQuote] = useState<Estimate & { snapshot: PriceSnapshot }>();\n  const [error, setError] = useState("");\n  const [guests, setGuests] = useState<GuestDraft[]>([\n    { name: "", identity: "", phone: "" },\n  ]);\n  const [query, setQuery] = useState("");\n  const [matches, setMatches] = useState<Customer[]>([]);\n  const [busy, setBusy] = useState(false);\n  const [addingCharge, setAddingCharge] = useState(false);\n  const [chargeDescription, setChargeDescription] = useState("");\n  const [chargeAmount, setChargeAmount] = useState("");\n  const [chargeKey, setChargeKey] = useState(() => crypto.randomUUID());\n  const [changingPricing, setChangingPricing] = useState(false);\n  const [nextPlan, setNextPlan] = useState(\n    room.stay?.currentSnapshot.planId ?? plans[0]?.id ?? "",\n  );\n  const [nextType, setNextType] = useState(room.stay?.rentalType ?? "HOURLY");\n  const [changeQuote, setChangeQuote] = useState<{\n    startsAt: string;\n    expectedChangeId: string | null;\n    before: Estimate;\n    after: Estimate;\n    snapshot: import("@/domain/pricing/engine").PriceSnapshot;\n  }>();\n  const [changeKey, setChangeKey] = useState(() => crypto.randomUUID());\n  const [discount, setDiscount] = useState(0);\n  const [key] = useState(() => crypto.randomUUID());\n  useEffect(() => {\n    if (room.stay || room.status !== "AVAILABLE" || !planId) return;\n    setQuote(undefined);\n    let disposed = false;\n    api<Estimate & { snapshot: PriceSnapshot }>(`${base}/quotes`, "POST", {\n      roomId: room.id,\n      planId,\n      rentalType: type,\n    })\n      .then((q) => {\n        if (!disposed) {\n          setQuote(q);\n          setError("");\n        }\n      })\n      .catch((e) => {\n        if (!disposed) setError(e.message);\n      });\n    return () => {\n      disposed = true;\n    };\n  }, [base, room.id, room.stay, room.status, planId, type]);\n  const preview = quote ? calculatePrice(quote.snapshot, now, now) : undefined;\n  async function submit(work: () => Promise<unknown>, message: string) {\n    setBusy(true);\n    setError("");\n    try {\n      await run(work, message);\n      onClose();\n    } catch (e) {\n      setError((e as Error).message);\n    } finally {\n      setBusy(false);\n    }\n  }\n  async function saveCharge(close = false) {\n    if (\n      !chargeDescription.trim() ||\n      !Number.isInteger(Number(chargeAmount)) ||\n      Number(chargeAmount) <= 0\n    ) {\n      setError(\n        "Nh\u1EADp n\u1ED9i dung v\xE0 s\u1ED1 ti\u1EC1n l\u1EDBn h\u01A1n 0, ho\u1EB7c h\u1EE7y nh\u1EADp kho\u1EA3n tr\u01B0\u1EDBc khi \u0111\xF3ng.",\n      );\n      return;\n    }\n    setBusy(true);\n    setError("");\n    try {\n      await run(\n        () =>\n          api(\n            `${base}/stays/${room.stay!.id}/charges`,\n            "POST",\n            { description: chargeDescription, amount: Number(chargeAmount) },\n            chargeKey,\n          ),\n        "\u0110\xE3 l\u01B0u kho\u1EA3n v\xE0o l\u01B0\u1EE3t \u1EDF.",\n      );\n      setAddingCharge(false);\n      setChargeDescription("");\n      setChargeAmount("");\n      setChargeKey(crypto.randomUUID());\n      if (close) onClose();\n    } catch (e) {\n      setError((e as Error).message);\n    } finally {\n      setBusy(false);\n    }\n  }\n  function closeDialog() {\n    if (busy) return;\n    if (\n      room.stay &&\n      addingCharge &&\n      (chargeDescription.trim() || chargeAmount)\n    ) {\n      void saveCharge(true);\n      return;\n    }\n    onClose();\n  }\n  const total = Math.max(0, (room.estimate?.total ?? 0) - discount);\n  return (\n    <Modal\n      title={`Ph\xF2ng ${room.name}`}\n      variant="drawer"\n      description={`${room.category.name} \xB7 ${room.capacity} kh\xE1ch t\u1ED1i \u0111a`}\n      onClose={closeDialog}\n    >\n      <div className="drawer-room-summary">\n        <span className={`status-pill ${room.status}`}>\n          <i className={`dot ${room.status}`} />\n          {room.stay\n            ? statusLabels[room.status] +\n              " \xB7 " +\n              rentalLabels[room.estimate?.rentalType ?? room.stay.rentalType]\n            : room.status === "AVAILABLE"\n              ? "S\u1EB5n s\xE0ng"\n              : room.status === "CLEANING"\n                ? "Ch\u1EDD d\u1ECDn"\n                : "B\u1EA3o tr\xEC"}\n        </span>\n        <div>\n          <BedDouble size={17} />\n          <span>{room.stay?.currentSnapshot.name ?? room.category.name}</span>\n        </div>\n        {room.stay && (\n          <strong>\n            {money(room.estimate?.total ?? 0, config.hotel.currency)}\n            <small>T\u1EA1m t\xEDnh</small>\n          </strong>\n        )}\n      </div>\n      {room.stay && (\n        <>\n          <div className="drawer-actions" aria-label="Thao t\xE1c ph\xF2ng">\n            {[\n              ["checkout", "Tr\u1EA3 ph\xF2ng", LogOut],\n              ["extend", "Gia h\u1EA1n", Clock3],\n              ["move", "Chuy\u1EC3n ph\xF2ng", ArrowRightLeft],\n              ["services", "Th\xEAm kho\u1EA3n", Utensils],\n              ["pricing", "\u0110\u1ED5i g\xF3i / lo\u1EA1i thu\xEA", Settings2],\n              ["checkout", "Thanh to\xE1n", Wallet],\n            ].map(([id, label, Icon], index) => {\n              const ActionIcon = Icon as typeof LogOut;\n              return (\n                <button\n                  type="button"\n                  key={index}\n                  disabled={busy}\n                  className={panel === id ? "selected" : ""}\n                  onClick={() => {\n                    navigate(id as typeof panel);\n                    if (id === "services") setAddingCharge(true);\n                    if (id === "pricing") setChangingPricing(true);\n                  }}\n                >\n                  <ActionIcon size={18} />\n                  <span>{String(label)}</span>\n                </button>\n              );\n            })}\n          </div>\n          <div className="drawer-tabs">\n            {[\n              ["details", "L\u01B0u tr\xFA"],\n              ["services", "D\u1ECBch v\u1EE5"],\n              ["checkout", "Thanh to\xE1n"],\n            ].map(([id, label]) => (\n              <button\n                type="button"\n                key={id}\n                className={panel === id ? "active" : ""}\n                onClick={() => navigate(id as typeof panel)}\n              >\n                {label}\n              </button>\n            ))}\n          </div>\n        </>\n      )}\n      {!room.stay && (\n        <fieldset>\n          <legend>T\xECnh tr\u1EA1ng v\u1EADn h\xE0nh</legend>\n          <p className="muted small">\n            Ch\u1ECDn tr\u1EA1ng th\xE1i ph\xF2ng \u0111\u1EC3 l\u1EC5 t\xE2n theo d\xF5i.\n          </p>\n          <div className="operational-buttons">\n            {[\n              ["READY", "S\u1EB5n s\xE0ng"],\n              ["CLEANING", "Ch\u1EDD d\u1ECDn"],\n              ["MAINTENANCE", "B\u1EA3o tr\xEC"],\n            ].map(([value, label]) => (\n              <Button\n                key={value}\n                type="button"\n                variant={\n                  room.operationalStatus === value ? "primary" : "secondary"\n                }\n                disabled={busy || room.operationalStatus === value}\n                onClick={() =>\n                  void submit(\n                    () =>\n                      api(\n                        `${base}/rooms/${room.id}/status`,\n                        "POST",\n                        { operationalStatus: value },\n                        crypto.randomUUID(),\n                      ),\n                    "\u0110\xE3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i ph\xF2ng.",\n                  )\n                }\n              >\n                {label}\n              </Button>\n            ))}\n          </div>\n        </fieldset>\n      )}\n      {error && (\n        <p className="error" role="alert">\n          {error}\n        </p>\n      )}\n      {room.stay ? (\n        <form\n          onSubmit={(e) => {\n            e.preventDefault();\n            if (panel !== "checkout") return;\n            const data = new FormData(e.currentTarget);\n            void submit(async () => {\n              const invoice = await api<Invoice>(\n                `${base}/stays/${room.stay!.id}/checkout`,\n                "POST",\n                {\n                  paymentMethod: data.get("method"),\n                  ...(data.has("paid") && data.get("paid") !== ""\n                    ? { paymentAmount: Number(data.get("paid")) }\n                    : {}),\n                  discount,\n                },\n                key,\n              );\n              window.open(\n                `/invoices/${invoice.id}?hotel=${config.hotel.id}`,\n                "_blank",\n              );\n            }, "\u0110\xE3 tr\u1EA3 ph\xF2ng v\xE0 l\u1EADp h\xF3a \u0111\u01A1n.");\n          }}\n        >\n          {panel === "details" && (\n            <>\n              <dl className="details">\n                <dt>Kh\xE1ch ch\xEDnh</dt>\n                <dd>\n                  {room.stay.guests.find((g) => g.primary)?.customer.name}\n                </dd>\n                <dt>Kh\xE1ch c\xF9ng \u1EDF</dt>\n                <dd>\n                  {room.stay.guests\n                    .filter((g) => !g.primary)\n                    .map((g) => g.customer.name)\n                    .join(", ") || "\u2014"}\n                </dd>\n                <dt>G\xF3i gi\xE1</dt>\n                <dd>\n                  {room.stay.currentSnapshot.name} \xB7{" "}\n                  {rentalLabels[room.estimate!.rentalType]}\n                </dd>\n                <dt>Nh\u1EADn ph\xF2ng</dt>\n                <dd>{time(room.stay.checkIn, config.hotel.timezone)}</dd>\n                <dt>H\u1EA1n tr\u1EA3</dt>\n                <dd>{time(room.estimate?.deadline, config.hotel.timezone)}</dd>\n                <dt>H\u1EB9n tr\u1EA3</dt>\n                <dd>\n                  {time(room.stay.plannedCheckout, config.hotel.timezone)}\n                </dd>\n                <dt>Th\u1EDDi gian</dt>\n                <dd>\n                  {room.estimate?.elapsedMinutes} ph\xFAt \xB7{" "}\n                  {room.estimate?.billableHours || 0} gi\u1EDD t\xEDnh ph\xED \xB7{" "}\n                  {room.estimate?.overtimeHours || 0} gi\u1EDD ph\u1EE5 thu\n                </dd>\n                <dt>Ph\xED g\u1ED1c</dt>\n                <dd>{money(room.estimate!.base, config.hotel.currency)}</dd>\n                <dt>Gi\u1EDD ti\u1EBFp theo</dt>\n                <dd>\n                  {money(room.estimate!.hourlyFee, config.hotel.currency)}\n                </dd>\n                <dt>Ph\u1EE5 thu qu\xE1 gi\u1EDD</dt>\n                <dd>\n                  {money(room.estimate!.overtimeFee, config.hotel.currency)}\n                </dd>\n              </dl>\n            </>\n          )}\n          {panel === "details" &&\n            room.estimate?.segments?.map((segment, index) => (\n              <div className="history-row" key={index}>\n                <strong>\n                  Ch\u1EB7ng {index + 1} \xB7 {segment.name} \xB7{" "}\n                  {rentalLabels[segment.rentalType]}\n                  {segment.reclassified ? " (ch\u1ED1t theo gi\u1EDD)" : ""}\n                </strong>\n                <p>\n                  {time(segment.checkIn, config.hotel.timezone)} -{" "}\n                  {time(segment.checkOut, config.hotel.timezone)} \xB7{" "}\n                  {money(segment.total, config.hotel.currency)}\n                </p>\n              </div>\n            ))}\n          {panel === "pricing" &&\n            (changingPricing ? (\n              <fieldset>\n                <legend>\u0110\u1ED5i g\xF3i / lo\u1EA1i thu\xEA t\u1EEB l\xFAc x\xE1c nh\u1EADn</legend>\n                <p className="muted small">\n                  \u0110\u1ED5i qu\u1EA1t/l\u1EA1nh khi thu\xEA gi\u1EDD gi\u1EEF m\u1ED1c gi\u1EDD v\xE0 \xE2n h\u1EA1n hi\u1EC7n t\u1EA1i.\n                  Ph\u1EA7n ng\xE0y/\u0111\xEAm tr\u01B0\u1EDBc khi \u0111\u1ED5i \u0111\u01B0\u1EE3c ch\u1ED1t theo gi\xE1 gi\u1EDD. G\xF3i\n                  ng\xE0y/\u0111\xEAm m\u1EDBi b\u1EAFt \u0111\u1EA7u t\u1EEB l\xFAc x\xE1c nh\u1EADn.\n                </p>\n                <label>\n                  G\xF3i m\u1EDBi\n                  <select\n                    aria-label="G\xF3i m\u1EDBi"\n                    value={nextPlan}\n                    onChange={(e) => {\n                      setNextPlan(e.target.value);\n                      setChangeQuote(undefined);\n                    }}\n                  >\n                    {plans.map((p) => (\n                      <option key={p.id} value={p.id}>\n                        {p.name}\n                      </option>\n                    ))}\n                  </select>\n                </label>\n                <label>\n                  Lo\u1EA1i thu\xEA m\u1EDBi\n                  <select\n                    aria-label="Lo\u1EA1i thu\xEA m\u1EDBi"\n                    value={nextType}\n                    onChange={(e) => {\n                      setNextType(e.target.value);\n                      setChangeQuote(undefined);\n                    }}\n                  >\n                    {Object.entries(rentalLabels).map(([k, v]) => (\n                      <option key={k} value={k}>\n                        {v}\n                      </option>\n                    ))}\n                  </select>\n                </label>\n                <Button\n                  type="button"\n                  variant="secondary"\n                  disabled={busy}\n                  onClick={async () => {\n                    setBusy(true);\n                    setError("");\n                    try {\n                      setChangeQuote(\n                        await api(\n                          `${base}/stays/${room.stay!.id}/pricing-quote`,\n                          "POST",\n                          {\n                            planId: nextPlan,\n                            rentalType: nextType,\n                            expectedChangeId:\n                              room.stay!.pricingChanges.at(-1)?.id ?? null,\n                          },\n                        ),\n                      );\n                    } catch (e) {\n                      setError((e as Error).message);\n                    } finally {\n                      setBusy(false);\n                    }\n                  }}\n                >\n                  Xem ti\u1EC1n sau khi \u0111\u1ED5i\n                </Button>\n                {changeQuote && (\n                  <div className="quote-box">\n                    <span>Ti\u1EC1n ph\xF2ng sau khi \u0111\u1ED5i t\u1EA1i th\u1EDDi \u0111i\u1EC3m xem</span>\n                    <strong>\n                      {money(changeQuote.after.total, config.hotel.currency)}\n                    </strong>\n                    <small>\n                      Ch\u01B0a g\u1ED3m kho\u1EA3n ph\xE1t sinh. M\xE1y ch\u1EE7 ch\u1ED1t l\u1EA1i m\u1ED1c th\u1EDDi gian\n                      khi x\xE1c nh\u1EADn.\n                    </small>\n                    {nextType === "HOURLY" && (\n                      <small>\n                        Gi\u1EDD ti\u1EBFp theo theo g\xF3i m\u1EDBi \xB7{" "}\n                        {money(\n                          changeQuote.snapshot.subsequentHour,\n                          config.hotel.currency,\n                        )}\n                      </small>\n                    )}\n                    <Button\n                      type="button"\n                      disabled={busy}\n                      onClick={async () => {\n                        setBusy(true);\n                        try {\n                          await run(\n                            () =>\n                              api(\n                                `${base}/stays/${room.stay!.id}/pricing-change`,\n                                "POST",\n                                {\n                                  planId: nextPlan,\n                                  rentalType: nextType,\n                                  expectedChangeId:\n                                    changeQuote.expectedChangeId,\n                                },\n                                changeKey,\n                              ),\n                            "\u0110\xE3 \u0111\u1ED5i g\xF3i v\xE0 l\u01B0u l\u1ECBch s\u1EED t\xEDnh ti\u1EC1n.",\n                          );\n                          navigate("details");\n                          setChangeQuote(undefined);\n                          setChangeKey(crypto.randomUUID());\n                        } catch (e) {\n                          setError((e as Error).message);\n                        } finally {\n                          setBusy(false);\n                        }\n                      }}\n                    >\n                      X\xE1c nh\u1EADn \u0111\u1ED5i g\xF3i\n                    </Button>\n                  </div>\n                )}\n                <Button\n                  type="button"\n                  variant="ghost"\n                  onClick={() => navigate("details")}\n                >\n                  H\u1EE7y \u0111\u1ED5i g\xF3i\n                </Button>\n              </fieldset>\n            ) : (\n              <Button\n                type="button"\n                variant="secondary"\n                onClick={() => setChangingPricing(true)}\n              >\n                \u0110\u1ED5i g\xF3i / lo\u1EA1i thu\xEA\n              </Button>\n            ))}\n          {(panel === "details" || panel === "services") && (\n            <>\n              <h3>Kho\u1EA3n ph\xE1t sinh</h3>\n              <p className="muted small">\n                Kho\u1EA3n \u0111\xE3 l\u01B0u \u0111\u01B0\u1EE3c t\xEDnh ngay v\xE0o l\u01B0\u1EE3t \u1EDF, k\u1EC3 c\u1EA3 khi ch\u01B0a tr\u1EA3\n                ph\xF2ng.\n              </p>\n              {room.stay.charges.map((charge) => (\n                <div className="row-button" key={charge.id}>\n                  <span>{charge.description}</span>\n                  <strong>{money(charge.amount, config.hotel.currency)}</strong>\n                  <Button\n                    type="button"\n                    variant="ghost"\n                    disabled={busy}\n                    aria-label={`B\u1ECF kho\u1EA3n ${charge.description}`}\n                    onClick={async () => {\n                      setBusy(true);\n                      try {\n                        await run(\n                          () =>\n                            api(\n                              `${base}/stays/${room.stay!.id}/charges/${charge.id}/void`,\n                              "POST",\n                              {},\n                              crypto.randomUUID(),\n                            ),\n                          "\u0110\xE3 b\u1ECF kho\u1EA3n ph\xE1t sinh.",\n                        );\n                      } catch (e) {\n                        setError((e as Error).message);\n                      } finally {\n                        setBusy(false);\n                      }\n                    }}\n                  >\n                    <Trash2 size={16} />\n                  </Button>\n                </div>\n              ))}\n              {addingCharge ? (\n                <fieldset\n                  onKeyDown={(e) => {\n                    if (e.key === "Enter") e.preventDefault();\n                  }}\n                >\n                  <legend>Th\xEAm kho\u1EA3n v\xE0o l\u01B0\u1EE3t \u1EDF</legend>\n                  <label>\n                    N\u1ED9i dung kho\u1EA3n\n                    <input\n                      value={chargeDescription}\n                      maxLength={200}\n                      onChange={(e) => setChargeDescription(e.target.value)}\n                    />\n                  </label>\n                  <label>\n                    S\u1ED1 ti\u1EC1n kho\u1EA3n\n                    <input\n                      type="number"\n                      min="1"\n                      max="100000000"\n                      value={chargeAmount}\n                      onChange={(e) => setChargeAmount(e.target.value)}\n                    />\n                  </label>\n                  <div className="inline-fields">\n                    <Button\n                      type="button"\n                      disabled={\n                        busy ||\n                        !chargeDescription.trim() ||\n                        !Number.isInteger(Number(chargeAmount)) ||\n                        Number(chargeAmount) <= 0\n                      }\n                      onClick={() => void saveCharge()}\n                    >\n                      L\u01B0u kho\u1EA3n ph\xE1t sinh\n                    </Button>\n                    <Button\n                      variant="ghost"\n                      type="button"\n                      onClick={() => setAddingCharge(false)}\n                    >\n                      H\u1EE7y nh\u1EADp kho\u1EA3n\n                    </Button>\n                  </div>\n                </fieldset>\n              ) : (\n                <Button\n                  type="button"\n                  variant="secondary"\n                  onClick={() => setAddingCharge(true)}\n                >\n                  <Plus size={15} />\n                  Th\xEAm kho\u1EA3n kh\xE1c\n                </Button>\n              )}\n            </>\n          )}\n          {panel === "checkout" && (\n            <>\n              <h3>Chi ti\u1EBFt thanh to\xE1n</h3>\n              <dl className="details checkout-breakdown">\n                <dt>Ph\xED ph\xF2ng g\u1ED1c</dt>\n                <dd>{money(room.estimate!.base, config.hotel.currency)}</dd>\n                <dt>Gi\u1EDD ti\u1EBFp theo</dt>\n                <dd>\n                  {money(room.estimate!.hourlyFee, config.hotel.currency)}\n                </dd>\n                <dt>Ph\u1EE5 thu qu\xE1 gi\u1EDD</dt>\n                <dd>\n                  {money(room.estimate!.overtimeFee, config.hotel.currency)}\n                </dd>\n                <dt>Kho\u1EA3n ph\xE1t sinh \u0111\xE3 l\u01B0u</dt>\n                <dd>\n                  {money(\n                    room.estimate!.extrasTotal ?? 0,\n                    config.hotel.currency,\n                  )}\n                </dd>\n              </dl>\n              {(config.member.role === "OWNER" ||\n                config.member.permissions.includes("discount")) && (\n                <label>\n                  Gi\u1EA3m gi\xE1\n                  <input\n                    type="number"\n                    min="0"\n                    max={room.estimate?.total ?? 0}\n                    value={discount}\n                    onChange={(e) => setDiscount(Number(e.target.value))}\n                  />\n                </label>\n              )}\n              <div className="quote-box">\n                <span>T\u1ED5ng t\u1EA1m t\xEDnh</span>\n                <strong>{money(total, config.hotel.currency)}</strong>\n                <small>\n                  M\xE1y ch\u1EE7 ch\u1ED1t l\u1EA1i theo th\u1EDDi \u0111i\u1EC3m x\xE1c nh\u1EADn tr\u1EA3 ph\xF2ng.\n                </small>\n              </div>\n              <div className="inline-fields">\n                <label>\n                  Ph\u01B0\u01A1ng th\u1EE9c thu\n                  <select name="method">\n                    <option value="CASH">Ti\u1EC1n m\u1EB7t</option>\n                    <option value="TRANSFER">Chuy\u1EC3n kho\u1EA3n</option>\n                  </select>\n                </label>\n                {config.hotel.allowDebt && (\n                  <label>\n                    Thu l\u1EA7n n\xE0y\n                    <input\n                      type="number"\n                      name="paid"\n                      min="0"\n                      max={total}\n                      placeholder="\u0110\u1EC3 tr\u1ED1ng \u0111\u1EC3 thu \u0111\u1EE7"\n                    />\n                  </label>\n                )}\n              </div>\n              {addingCharge && (\n                <p className="error">\n                  L\u01B0u ho\u1EB7c h\u1EE7y kho\u1EA3n \u0111ang nh\u1EADp trong D\u1ECBch v\u1EE5 tr\u01B0\u1EDBc khi thanh\n                  to\xE1n.\n                </p>\n              )}\n              <Button disabled={busy || addingCharge || changingPricing}>\n                {busy ? "\u0110ang x\u1EED l\xFD\u2026" : "X\xE1c nh\u1EADn tr\u1EA3 ph\xF2ng & thu ti\u1EC1n"}\n              </Button>\n            </>\n          )}\n          {(panel === "extend" || panel === "move") && (\n            <StayActions\n              key={panel}\n              mode={panel}\n              room={room}\n              rooms={rooms}\n              config={config}\n              run={run}\n              onClose={onClose}\n              onDone={() => navigate("details")}\n            />\n          )}\n          {panel === "details" && (\n            <div className="drawer-footer">\n              <div>\n                <span>T\u1EA1m t\xEDnh</span>\n                <strong>{money(total, config.hotel.currency)}</strong>\n              </div>\n              <Button type="button" onClick={() => navigate("checkout")}>\n                Tr\u1EA3 ph\xF2ng & thanh to\xE1n\n              </Button>\n            </div>\n          )}\n        </form>\n      ) : room.status === "AVAILABLE" ? (\n        <form\n          onSubmit={(e) => {\n            e.preventDefault();\n            void submit(\n              () =>\n                api(\n                  `${base}/stays`,\n                  "POST",\n                  {\n                    roomId: room.id,\n                    planId,\n                    rentalType: type,\n                    guests: guests.map((g) => (g.id ? { id: g.id } : g)),\n                  },\n                  key,\n                ),\n              "\u0110\xE3 nh\u1EADn ph\xF2ng.",\n            );\n          }}\n        >\n          <div className="inline-fields">\n            <label>\n              Lo\u1EA1i thu\xEA\n              <select\n                aria-label="Lo\u1EA1i thu\xEA"\n                value={type}\n                onChange={(e) => {\n                  setQuote(undefined);\n                  setType(e.target.value);\n                }}\n              >\n                {Object.entries(rentalLabels).map(([key, label]) => (\n                  <option key={key} value={key}>\n                    {label}\n                  </option>\n                ))}\n              </select>\n            </label>\n            <label>\n              G\xF3i gi\xE1\n              <select\n                aria-label="G\xF3i gi\xE1"\n                value={planId}\n                required\n                onChange={(e) => {\n                  setQuote(undefined);\n                  setPlanId(e.target.value);\n                }}\n              >\n                {plans.map((p) => (\n                  <option\n                    key={p.id}\n                    value={p.id}\n                    disabled={\n                      type === "HOURLY"\n                        ? !p.hourlyEnabled\n                        : type === "DAILY"\n                          ? !p.dailyEnabled\n                          : !p.overnightEnabled\n                    }\n                  >\n                    {p.name}\n                  </option>\n                ))}\n              </select>\n            </label>\n          </div>\n          {preview && (\n            <div className="quote-box checkin-price-details">\n              <span>\n                {type === "HOURLY"\n                  ? "Gi\xE1 gi\u1EDD \u0111\u1EA7u"\n                  : rentalLabels[preview.rentalType]}\n              </span>\n              <strong>{money(preview.total, config.hotel.currency)}</strong>\n              <small>\n                {preview.deadline\n                  ? "H\u1EA1n tr\u1EA3 " + time(preview.deadline, config.hotel.timezone)\n                  : `${preview.billableHours} gi\u1EDD t\xEDnh ph\xED \xB7 \xE2n h\u1EA1n ${quote!.snapshot.hourlyGrace} ph\xFAt`}\n              </small>\n              <dl>\n                <dt>Ph\xED g\u1ED1c</dt>\n                <dd>{money(preview.base, config.hotel.currency)}</dd>\n                <dt>Gi\u1EDD ti\u1EBFp theo</dt>\n                <dd>{money(preview.hourlyFee, config.hotel.currency)}</dd>\n                <dt>Ph\u1EE5 thu qu\xE1 gi\u1EDD</dt>\n                <dd>{money(preview.overtimeFee, config.hotel.currency)}</dd>\n              </dl>\n            </div>\n          )}\n          <label>\n            T\xECm kh\xE1ch \u0111\xE3 t\u1EEBng l\u01B0u tr\xFA\n            <div className="inline-fields">\n              <input\n                value={query}\n                placeholder="T\xEAn, s\u1ED1 \u0111i\u1EC7n tho\u1EA1i ho\u1EB7c gi\u1EA5y t\u1EDD \u0111\u1EA7y \u0111\u1EE7"\n                onChange={(e) => setQuery(e.target.value)}\n              />\n              <Button\n                type="button"\n                variant="secondary"\n                onClick={() =>\n                  api<Customer[]>(\n                    `${base}/customers?q=${encodeURIComponent(query)}`,\n                  )\n                    .then(setMatches)\n                    .catch((e) => setError(e.message))\n                }\n              >\n                T\xECm\n              </Button>\n            </div>\n          </label>\n          {matches.map((c) => (\n            <button\n              type="button"\n              className="row-button"\n              key={c.id}\n              onClick={() => {\n                setGuests([\n                  {\n                    id: c.id,\n                    name: c.name,\n                    identity: c.identityMasked,\n                    phone: c.phoneMasked,\n                  },\n                  ...guests.slice(1),\n                ]);\n                setMatches([]);\n              }}\n            >\n              <strong>{c.name}</strong>\n              <span>\n                {c.identityMasked} \xB7 {c.visits} l\u01B0\u1EE3t\n              </span>\n            </button>\n          ))}\n          {guests.map((g, index) => (\n            <fieldset key={index}>\n              <legend>\n                {index === 0 ? "Kh\xE1ch ch\xEDnh" : `Kh\xE1ch c\xF9ng \u1EDF ${index}`}\n              </legend>\n              {g.id ? (\n                <div className="inline-fields">\n                  <p>\n                    {g.name} \xB7 {g.identity}\n                  </p>\n                  <Button\n                    variant="ghost"\n                    type="button"\n                    onClick={() =>\n                      setGuests(\n                        guests.map((x, i) =>\n                          i === index\n                            ? { name: "", identity: "", phone: "" }\n                            : x,\n                        ),\n                      )\n                    }\n                  >\n                    B\u1ECF ch\u1ECDn kh\xE1ch\n                  </Button>\n                </div>\n              ) : (\n                <>\n                  <label>\n                    H\u1ECD t\xEAn\n                    <input\n                      required\n                      minLength={2}\n                      autoComplete="name"\n                      placeholder="V\xED d\u1EE5: Nguy\u1EC5n V\u0103n An"\n                      value={g.name}\n                      onChange={(e) =>\n                        setGuests(\n                          guests.map((x, i) =>\n                            i === index ? { ...x, name: e.target.value } : x,\n                          ),\n                        )\n                      }\n                    />\n                  </label>\n                  <div className="inline-fields">\n                    <label>\n                      CCCD / H\u1ED9 chi\u1EBFu / Gi\u1EA5y t\u1EDD\n                      <input\n                        required\n                        minLength={3}\n                        placeholder="S\u1ED1 gi\u1EA5y t\u1EDD c\u1EE7a kh\xE1ch"\n                        autoComplete="off"\n                        value={g.identity}\n                        onChange={(e) =>\n                          setGuests(\n                            guests.map((x, i) =>\n                              i === index\n                                ? { ...x, identity: e.target.value }\n                                : x,\n                            ),\n                          )\n                        }\n                      />\n                    </label>\n                    <label>\n                      \u0110i\u1EC7n tho\u1EA1i\n                      <input\n                        type="tel"\n                        inputMode="tel"\n                        autoComplete="tel"\n                        placeholder="Kh\xF4ng b\u1EAFt bu\u1ED9c"\n                        value={g.phone}\n                        onChange={(e) =>\n                          setGuests(\n                            guests.map((x, i) =>\n                              i === index ? { ...x, phone: e.target.value } : x,\n                            ),\n                          )\n                        }\n                      />\n                    </label>\n                  </div>\n                </>\n              )}\n              {index > 0 && (\n                <Button\n                  type="button"\n                  variant="ghost"\n                  onClick={() =>\n                    setGuests(guests.filter((_, i) => i !== index))\n                  }\n                >\n                  B\u1ECF kh\xE1ch n\xE0y\n                </Button>\n              )}\n            </fieldset>\n          ))}\n          {guests.length < room.capacity && (\n            <Button\n              type="button"\n              variant="secondary"\n              onClick={() =>\n                setGuests([...guests, { name: "", identity: "", phone: "" }])\n              }\n            >\n              <Plus size={16} />\n              Th\xEAm ng\u01B0\u1EDDi c\xF9ng \u1EDF\n            </Button>\n          )}\n          <div className="dialog-actions checkin-actions">\n            <div className="checkin-total" aria-live="polite">\n              <span>{type === "HOURLY" ? "Gi\xE1 gi\u1EDD \u0111\u1EA7u" : "Gi\xE1 ph\xF2ng"}</span>\n              <strong>\n                {preview\n                  ? money(preview.total, config.hotel.currency)\n                  : "\u0110ang t\xEDnh\u2026"}\n              </strong>\n              {type === "HOURLY" && quote && (\n                <small>\n                  Gi\u1EDD ti\u1EBFp theo{" "}\n                  {money(quote.snapshot.subsequentHour, config.hotel.currency)}\n                  /gi\u1EDD\n                </small>\n              )}\n            </div>\n            <Button disabled={busy || !preview || !planId}>\n              {busy ? "\u0110ang nh\u1EADn ph\xF2ng\u2026" : "X\xE1c nh\u1EADn nh\u1EADn ph\xF2ng"}\n            </Button>\n          </div>\n        </form>\n      ) : (\n        <>\n          <p>{room.notes || "Ph\xF2ng hi\u1EC7n ch\u01B0a s\u1EB5n s\xE0ng \u0111\u1EC3 nh\u1EADn kh\xE1ch."}</p>\n          {room.status === "CLEANING" && (\n            <Button\n              disabled={busy}\n              onClick={() =>\n                void submit(\n                  () =>\n                    api(\n                      `${base}/rooms/${room.id}/status`,\n                      "POST",\n                      { operationalStatus: "READY" },\n                      crypto.randomUUID(),\n                    ),\n                  "\u0110\xE3 x\xE1c nh\u1EADn ph\xF2ng s\u1EA1ch.",\n                ).catch(() => {})\n              }\n            >\n              X\xE1c nh\u1EADn \u0111\xE3 d\u1ECDn\n            </Button>\n          )}\n        </>\n      )}\n    </Modal>\n  );\n}\n', "src/components/ui/button.tsx": 'import { cva, type VariantProps } from "class-variance-authority";\nimport { clsx } from "clsx";\nimport type { ButtonHTMLAttributes } from "react";\nconst variants = cva("button", {\n  variants: {\n    variant: {\n      primary: "button-primary",\n      secondary: "button-secondary",\n      ghost: "button-ghost",\n      danger: "button-danger",\n    },\n  },\n  defaultVariants: { variant: "primary" },\n});\nexport function Button({\n  className,\n  variant,\n  ...props\n}: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof variants>) {\n  return (\n    <button className={clsx(variants({ variant }), className)} {...props} />\n  );\n}\n', "src/components/ui/dialog.tsx": '"use client";\nimport * as Dialog from "@radix-ui/react-dialog";\nimport { X } from "lucide-react";\nimport { useRef, type ReactNode } from "react";\nexport function Modal({\n  title,\n  description,\n  children,\n  onClose,\n  variant = "modal",\n}: {\n  title: string;\n  description?: string;\n  children: ReactNode;\n  onClose: () => void;\n  variant?: "modal" | "drawer";\n}) {\n  const opener = useRef<HTMLElement | null>(null);\n  return (\n    <Dialog.Root\n      open\n      onOpenChange={(open) => {\n        if (!open) onClose();\n      }}\n    >\n      <Dialog.Portal>\n        <Dialog.Overlay className="dialog-overlay" />\n        <Dialog.Content\n          className={\n            variant === "drawer"\n              ? "dialog-content drawer-content"\n              : "dialog-content"\n          }\n          onOpenAutoFocus={() => {\n            opener.current = document.activeElement as HTMLElement;\n          }}\n          onCloseAutoFocus={(event) => {\n            event.preventDefault();\n            opener.current?.focus();\n          }}\n        >\n          <header className="dialog-header">\n            <div>\n              <Dialog.Title>{title}</Dialog.Title>\n              <Dialog.Description>\n                {description ??\n                  "Qu\u1EA3n l\xFD th\xF4ng tin v\xE0 x\xE1c nh\u1EADn thao t\xE1c b\xEAn d\u01B0\u1EDBi."}\n              </Dialog.Description>\n            </div>\n            <Dialog.Close className="icon-button" aria-label="\u0110\xF3ng">\n              <X size={20} />\n            </Dialog.Close>\n          </header>\n          {children}\n        </Dialog.Content>\n      </Dialog.Portal>\n    </Dialog.Root>\n  );\n}\n', "src/domain/pricing/engine.ts": 'import { Temporal } from "@js-temporal/polyfill";\n\nexport class PricingError extends Error {}\n\nexport type RentalType = "HOURLY" | "DAILY" | "OVERNIGHT";\nexport interface Tariff {\n  name: string;\n  firstHour: number;\n  subsequentHour: number;\n  daily: number;\n  overnight: number;\n}\nexport interface PriceSnapshot extends Tariff {\n  /** A physical room transfer starts an independent hourly cycle. */\n  restartHourlyCycle?: boolean;\n  planId?: string;\n  roomCategory?: string;\n  rentalType: RentalType;\n  timezone: string;\n  currency: string;\n  hourlyGrace: number;\n  overtimeGrace: number;\n  overtimePrice: number;\n  overnightCheckoutHour: number;\n  policyVersion: number;\n  planVersion: number;\n  conversion?: {\n    afterHours: number;\n    rentalType: "DAILY" | "OVERNIGHT";\n    tariff: Tariff;\n  };\n}\nexport function deadlineFor(\n  checkIn: string | Date,\n  type: RentalType,\n  timezone: string,\n  hour = 12,\n): Date | null {\n  const instant = Temporal.Instant.from(new Date(checkIn).toISOString());\n  if (type === "HOURLY") return null;\n  if (type === "DAILY")\n    return new Date(instant.add({ hours: 24 }).epochMilliseconds);\n  const local = instant\n    .toZonedDateTimeISO(timezone)\n    .add({ days: 1 })\n    .with({ hour, minute: 0, second: 0, millisecond: 0 });\n  return new Date(local.epochMilliseconds);\n}\nexport function calculatePrice(\n  snapshot: PriceSnapshot,\n  checkIn: string | Date,\n  checkOut: string | Date,\n) {\n  const elapsedMs = new Date(checkOut).getTime() - new Date(checkIn).getTime();\n  if (!Number.isFinite(elapsedMs) || elapsedMs < 0)\n    throw new PricingError("Th\u1EDDi gian tr\u1EA3 ph\u1EA3i sau th\u1EDDi gian nh\u1EADn ph\xF2ng.");\n  const elapsedMinutes = Math.floor(elapsedMs / 60000);\n  const converted =\n    snapshot.rentalType === "HOURLY" &&\n    snapshot.conversion &&\n    elapsedMinutes >= snapshot.conversion.afterHours * 60;\n  const rentalType = converted\n    ? snapshot.conversion!.rentalType\n    : snapshot.rentalType;\n  const tariff = converted ? snapshot.conversion!.tariff : snapshot;\n  const deadline = deadlineFor(\n    checkIn,\n    rentalType,\n    snapshot.timezone,\n    snapshot.overnightCheckoutHour,\n  );\n  const billableHours =\n    rentalType === "HOURLY"\n      ? Math.max(1, Math.ceil((elapsedMinutes - snapshot.hourlyGrace) / 60))\n      : 0;\n  const overdueMinutes = deadline\n    ? Math.max(\n        0,\n        Math.floor((new Date(checkOut).getTime() - deadline.getTime()) / 60000),\n      )\n    : 0;\n  const overtimeHours = Math.max(\n    0,\n    Math.ceil((overdueMinutes - snapshot.overtimeGrace) / 60),\n  );\n  const base =\n    rentalType === "HOURLY"\n      ? tariff.firstHour\n      : rentalType === "DAILY"\n        ? tariff.daily\n        : tariff.overnight;\n  const hourlyFee =\n    rentalType === "HOURLY" ? (billableHours - 1) * tariff.subsequentHour : 0;\n  const overtimeFee = overtimeHours * snapshot.overtimePrice;\n  const total = base + hourlyFee + overtimeFee;\n  if (!Number.isSafeInteger(total) || total > 2147483647)\n    throw new PricingError("S\u1ED1 ti\u1EC1n v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n cho ph\xE9p.");\n  return {\n    elapsedMinutes,\n    billableHours,\n    overdueMinutes,\n    overtimeHours,\n    base,\n    hourlyFee,\n    overtimeFee,\n    total,\n    deadline: deadline?.toISOString() ?? null,\n    rentalType,\n    converted: Boolean(converted),\n    tariffName: tariff.name,\n  };\n}\nexport function pricingStatus(\n  snapshot: PriceSnapshot,\n  checkIn: Date | string,\n  at = new Date(),\n) {\n  const price = calculatePrice(snapshot, checkIn, at);\n  if (price.rentalType === "HOURLY") {\n    const minuteInHour = price.elapsedMinutes % 60;\n    if (price.elapsedMinutes >= 60 && minuteInHour <= snapshot.hourlyGrace)\n      return "GRACE";\n    return price.billableHours > 1 ? "OVERDUE" : "OCCUPIED";\n  }\n  if (price.overdueMinutes > snapshot.overtimeGrace) return "OVERDUE";\n  if (price.deadline && at.getTime() >= new Date(price.deadline).getTime())\n    return "GRACE";\n  return "OCCUPIED";\n}\nexport function localRange(from: string, to: string, timezone: string) {\n  const start = Temporal.PlainDate.from(from)\n    .toZonedDateTime(timezone)\n    .toInstant();\n  const end = Temporal.PlainDate.from(to)\n    .add({ days: 1 })\n    .toZonedDateTime(timezone)\n    .toInstant();\n  if (end.epochMilliseconds <= start.epochMilliseconds)\n    throw new PricingError("Kho\u1EA3ng ng\xE0y kh\xF4ng h\u1EE3p l\u1EC7.");\n  return {\n    start: new Date(start.epochMilliseconds),\n    end: new Date(end.epochMilliseconds),\n  };\n}\n\nexport interface PricingChange {\n  startsAt: string | Date;\n  snapshot: PriceSnapshot;\n}\n/** Manual changes retain hourly boundaries and close previous day/night blocks hourly. */\nexport function calculateStayPrice(\n  initial: PriceSnapshot,\n  checkIn: string | Date,\n  at: string | Date,\n  changes: PricingChange[] = [],\n) {\n  if (!changes.length)\n    return {\n      ...calculatePrice(initial, checkIn, at),\n      status: pricingStatus(initial, checkIn, new Date(at)),\n      segments: [] as PricingSegment[],\n    };\n  let current = initial;\n  let start = new Date(checkIn);\n  let hourlyOrigin = start;\n  let billedHours = 0;\n  let hourlyGrace = initial.hourlyGrace;\n  const segments: PricingSegment[] = [];\n  function hourly(end: Date) {\n    const hourlySnapshot = {\n      ...current,\n      rentalType: "HOURLY" as const,\n      hourlyGrace,\n      conversion: undefined,\n    };\n    const result = calculatePrice(hourlySnapshot, hourlyOrigin, end);\n    const hours = Math.max(0, result.billableHours - billedHours);\n    const base = billedHours === 0 ? current.firstHour : 0;\n    const hourlyFee =\n      (billedHours === 0 ? hours - 1 : hours) * current.subsequentHour;\n    return {\n      ...result,\n      base,\n      hourlyFee,\n      total: base + hourlyFee,\n      billableHours: hours,\n    };\n  }\n  for (const change of changes) {\n    const end = new Date(change.startsAt);\n    if (\n      end.getTime() < start.getTime() ||\n      end.getTime() > new Date(at).getTime()\n    )\n      throw new PricingError("M\u1ED1c \u0111\u1ED5i g\xF3i kh\xF4ng h\u1EE3p l\u1EC7.");\n    if (current.rentalType !== "HOURLY") {\n      hourlyOrigin = start;\n      billedHours = 0;\n      hourlyGrace = current.hourlyGrace;\n    }\n    const result = hourly(end);\n    segments.push({\n      ...result,\n      elapsedMinutes: Math.floor((end.getTime() - start.getTime()) / 60000),\n      checkIn: start.toISOString(),\n      checkOut: end.toISOString(),\n      name: current.name,\n      reclassified: current.rentalType !== "HOURLY",\n    });\n    billedHours += result.billableHours;\n    start = end;\n    current = change.snapshot;\n    if (current.rentalType !== "HOURLY" || current.restartHourlyCycle) {\n      hourlyOrigin = end;\n      billedHours = 0;\n      hourlyGrace = current.hourlyGrace;\n    }\n  }\n  const final =\n    current.rentalType === "HOURLY"\n      ? hourly(new Date(at))\n      : calculatePrice({ ...current, conversion: undefined }, start, at);\n  segments.push({\n    ...final,\n    elapsedMinutes: Math.floor(\n      (new Date(at).getTime() - start.getTime()) / 60000,\n    ),\n    checkIn: start.toISOString(),\n    checkOut: new Date(at).toISOString(),\n    name: current.name,\n    reclassified: false,\n  });\n  const total = segments.reduce((sum, segment) => sum + segment.total, 0);\n  if (!Number.isSafeInteger(total) || total > 2147483647)\n    throw new PricingError("S\u1ED1 ti\u1EC1n v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n cho ph\xE9p.");\n  return {\n    ...final,\n    total,\n    base: segments.reduce((sum, s) => sum + s.base, 0),\n    hourlyFee: segments.reduce((sum, s) => sum + s.hourlyFee, 0),\n    overtimeFee: segments.reduce((sum, s) => sum + s.overtimeFee, 0),\n    billableHours: segments.reduce((sum, s) => sum + s.billableHours, 0),\n    elapsedMinutes: Math.floor(\n      (new Date(at).getTime() - new Date(checkIn).getTime()) / 60000,\n    ),\n    status: pricingStatus(\n      { ...current, hourlyGrace, conversion: undefined },\n      current.rentalType === "HOURLY" ? hourlyOrigin : start,\n      new Date(at),\n    ),\n    segments,\n  };\n}\nexport type PricingSegment = ReturnType<typeof calculatePrice> & {\n  checkIn: string;\n  checkOut: string;\n  name: string;\n  reclassified: boolean;\n};\n', "src/hooks/use-now.ts": '"use client";\nimport { useEffect, useState } from "react";\nexport function useNow() {\n  const [now, setNow] = useState(() => new Date());\n  useEffect(() => {\n    const timer = setInterval(() => setNow(new Date()), 1000);\n    return () => clearInterval(timer);\n  }, []);\n  return now;\n}\n', "src/lib/client.ts": 'export async function api<T>(\n  path: string,\n  method = "GET",\n  body?: unknown,\n  key?: string,\n): Promise<T> {\n  const response = await fetch(`/api/${path}`, {\n    method,\n    headers: {\n      "Content-Type": "application/json",\n      ...(key ? { "Idempotency-Key": key } : {}),\n    },\n    ...(body === undefined ? {} : { body: JSON.stringify(body) }),\n    cache: "no-store",\n  });\n  const result = await response.json();\n  if (!response.ok) {\n    if (response.status === 401 && window.location.pathname !== "/login")\n      window.location.assign("/login");\n    throw new Error(result.error ?? "Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u.");\n  }\n  return result as T;\n}\nexport function money(value: number, currency = "VND") {\n  return new Intl.NumberFormat("vi-VN", { style: "currency", currency }).format(\n    value /\n      (currency === "VND"\n        ? 1\n        : 10 **\n          (new Intl.NumberFormat("vi", {\n            style: "currency",\n            currency,\n          }).resolvedOptions().maximumFractionDigits ?? 2)),\n  );\n}\nexport function time(\n  value: string | null | undefined,\n  timezone = "Asia/Ho_Chi_Minh",\n) {\n  return value\n    ? new Intl.DateTimeFormat("vi-VN", {\n        dateStyle: "short",\n        timeStyle: "short",\n        timeZone: timezone,\n      }).format(new Date(value))\n    : "\u2014";\n}\nexport const rentalLabels: Record<string, string> = {\n  HOURLY: "Theo gi\u1EDD",\n  DAILY: "Theo ng\xE0y",\n  OVERNIGHT: "Qua \u0111\xEAm",\n};\nexport const statusLabels: Record<string, string> = {\n  AVAILABLE: "S\u1EB5n s\xE0ng",\n  OCCUPIED: "\u0110ang \u1EDF",\n  GRACE: "\xC2n h\u1EA1n",\n  OVERDUE: "Sang gi\u1EDD / qu\xE1 h\u1EA1n",\n  MAINTENANCE: "B\u1EA3o tr\xEC",\n  CLEANING: "Ch\u1EDD d\u1ECDn",\n  INACTIVE: "Ng\u1EEBng ho\u1EA1t \u0111\u1ED9ng",\n};\n\nexport function accessibleBrand(hex: string) {\n  let rgb = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));\n  const luminance = () =>\n    rgb\n      .map((channel) => channel / 255)\n      .map((channel) =>\n        channel <= 0.04045\n          ? channel / 12.92\n          : ((channel + 0.055) / 1.055) ** 2.4,\n      )\n      .reduce(\n        (sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index],\n        0,\n      );\n  while (1.05 / (luminance() + 0.05) < 4.5)\n    rgb = rgb.map((channel) => Math.floor(channel * 0.9));\n  return `#${rgb.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;\n}\n\nexport const actionLabels: Record<string, string> = {\n  ROOM_STATUS_CHANGED: "C\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i ph\xF2ng",\n  ROOM_MOVED: "Chuy\u1EC3n ph\xF2ng",\n  STAY_EXTENDED: "C\u1EADp nh\u1EADt gi\u1EDD h\u1EB9n tr\u1EA3",\n  STAY_PRICING_CHANGED: "\u0110\u1ED5i g\xF3i c\u1EE7a l\u01B0\u1EE3t \u1EDF",\n  CUSTOMER_DELETED: "X\xF3a h\u1ED3 s\u01A1 kh\xE1ch t\u1EA1o nh\u1EA7m",\n  CUSTOMER_ARCHIVED: "\u1EA8n h\u1ED3 s\u01A1 kh\xE1ch c\xF3 l\u1ECBch s\u1EED",\n  CHARGE_ADDED: "Th\xEAm kho\u1EA3n ph\xE1t sinh",\n  CHARGE_VOIDED: "B\u1ECF kho\u1EA3n ph\xE1t sinh",\n  CHECK_IN: "Nh\u1EADn ph\xF2ng",\n  CHECK_OUT: "Tr\u1EA3 ph\xF2ng",\n  PAYMENT: "Ghi nh\u1EADn thanh to\xE1n",\n  ROOMS_CREATED: "T\u1EA1o ph\xF2ng",\n  ROOM_UPDATED: "C\u1EADp nh\u1EADt ph\xF2ng",\n  PLAN_SAVED: "L\u01B0u g\xF3i gi\xE1",\n  SETTINGS_UPDATED: "C\u1EADp nh\u1EADt kh\xE1ch s\u1EA1n",\n  POLICY_CREATED: "T\u1EA1o ch\xEDnh s\xE1ch gi\xE1",\n  CUSTOMER_CREATED: "L\u01B0u kh\xE1ch h\xE0ng",\n  CUSTOMER_SENSITIVE_VIEW: "Xem gi\u1EA5y t\u1EDD kh\xE1ch",\n  GUEST_EXPORT: "Xu\u1EA5t danh s\xE1ch l\u01B0u tr\xFA",\n  CONFIG_SAVED: "C\u1EADp nh\u1EADt danh m\u1EE5c",\n  EMPLOYEE_SAVED: "C\u1EADp nh\u1EADt nh\xE2n vi\xEAn",\n};\n', "src/lib/types.ts": 'import type { PriceSnapshot, PricingSegment } from "../domain/pricing/engine";\nexport interface Hotel {\n  id: string;\n  name: string;\n  currency: string;\n  timezone: string;\n  address: string;\n  phone: string;\n  logo: string;\n  primaryColor: string;\n  allowDebt: boolean;\n  cleaningRequired: boolean;\n}\nexport interface Member {\n  id: string;\n  hotelId: string;\n  role: string;\n  permissions: string[];\n  active: boolean;\n  hotel: Hotel;\n}\nexport interface Floor {\n  id: string;\n  name: string;\n  active: boolean;\n  sortOrder: number;\n}\nexport interface Category {\n  id: string;\n  name: string;\n  active: boolean;\n}\nexport interface Plan {\n  id: string;\n  name: string;\n  firstHour: number;\n  subsequentHour: number;\n  daily: number;\n  overnight: number;\n  active: boolean;\n  hourlyEnabled: boolean;\n  dailyEnabled: boolean;\n  overnightEnabled: boolean;\n  categories: { categoryId: string }[];\n}\nexport interface Policy {\n  hourlyGrace: number;\n  overtimeGrace: number;\n  overtimePrice: number;\n  overnightCheckoutHour: number;\n  version: number;\n  conversionAfterHours: number | null;\n  conversionRentalType: string | null;\n  conversionPlanId: string | null;\n}\nexport interface Config {\n  hotel: Hotel;\n  member: Member;\n  floors: Floor[];\n  categories: Category[];\n  plans: Plan[];\n  facilities: { id: string; name: string }[];\n  policy: Policy;\n}\nexport interface Estimate {\n  segments?: PricingSegment[];\n  total: number;\n  roomTotal?: number;\n  extrasTotal?: number;\n  base: number;\n  hourlyFee: number;\n  overtimeFee: number;\n  elapsedMinutes: number;\n  billableHours: number;\n  overtimeHours: number;\n  overdueMinutes: number;\n  deadline: string | null;\n  rentalType: string;\n  tariffName: string;\n  converted: boolean;\n}\nexport interface Room {\n  id: string;\n  name: string;\n  floorId: string;\n  categoryId: string;\n  capacity: number;\n  active: boolean;\n  notes: string;\n  operationalStatus: string;\n  customPrices: Record<\n    string,\n    {\n      firstHour: number;\n      subsequentHour: number;\n      daily: number;\n      overnight: number;\n    }\n  > | null;\n  floor: Floor;\n  category: Category;\n  status: string;\n  facilities: { facilityId: string; facility: { name: string } }[];\n  estimate: Estimate | null;\n  stay: {\n    id: string;\n    rentalType: string;\n    checkIn: string;\n    deadline: string | null;\n    plannedCheckout: string | null;\n    charges: { id: string; description: string; amount: number }[];\n    guests: { customer: { id: string; name: string }; primary: boolean }[];\n    currentSnapshot: PriceSnapshot;\n    pricingChanges: { id: string; startsAt: string; snapshot: PriceSnapshot }[];\n    snapshot: { data: PriceSnapshot };\n  } | null;\n}\nexport interface Customer {\n  id: string;\n  name: string;\n  identityMasked: string;\n  phoneMasked: string;\n  notes: string;\n  visits: number;\n  lastVisit: string | null;\n}\nexport interface Invoice {\n  id: string;\n  number: string;\n  total: number;\n  discount: number;\n  issuedBy: string;\n  createdAt: string;\n  payments: { id: string; amount: number; method: string; createdAt: string }[];\n  items: { id: string; description: string; amount: number }[];\n  hotelSnapshot: Hotel & { roomName: string };\n  detail: Estimate;\n  stay: { checkIn: string; checkOut: string; rentalType: string; room: Room };\n}\nexport interface Report {\n  collected: number;\n  outstanding: number;\n  occupancy: number;\n  checkIns: number;\n  checkOuts: number;\n  daily: { date: string; revenue: number }[];\n  roomRevenue: Record<string, number>;\n  rentalTypes: Record<string, number>;\n}\nexport interface Audit {\n  id: string;\n  action: string;\n  entityId: string;\n  createdAt: string;\n}\nexport interface Dashboard {\n  rooms: Room[];\n  today: Report;\n  trend: Report;\n  recent: Audit[];\n  now: string;\n}\n', "src/server/api.ts": 'import { NextResponse } from "next/server";\nimport { cookies } from "next/headers";\nimport { z, ZodError } from "zod";\nimport { db } from "./db";\nimport {\n  AppError,\n  authorize,\n  checkOrigin,\n  currentUser,\n  decrypt,\n  digest,\n  hashPassword,\n  login,\n  permissions,\n  rateLimit,\n} from "./security";\nimport {\n  setRoomStatus,\n  audit,\n  addCharge,\n  changeStayPricing,\n  extendStay,\n  deleteCustomer,\n  voidCharge,\n  checkIn,\n  checkout,\n  initializeHotel,\n  recordPayment,\n  reports,\n  roomDashboard,\n  saveCustomer,\n  snapshotFor,\n} from "./services";\nimport { customerHistory, findCustomers, lockRoom } from "./repositories";\nimport {\n  moveRoomInput,\n  guestInput,\n  planInput,\n  policyInput,\n  roomInput,\n  roomPatch,\n  settingsInput,\n} from "./validation";\nimport { PricingError, calculatePrice } from "../domain/pricing/engine";\nimport { Temporal } from "@js-temporal/polyfill";\n\nfunction csv(rows: unknown[][]) {\n  return (\n    "\\uFEFF" +\n    rows\n      .map((row) =>\n        row\n          .map(\n            (value) =>\n              \'"\' +\n              String(value ?? "")\n                .replace(/^[=+@-]/, "\'$&")\n                .replaceAll(\'"\', \'""\') +\n              \'"\',\n          )\n          .join(","),\n      )\n      .join("\\r\\n")\n  );\n}\nconst nameInput = z.object({\n  name: z.string().trim().min(1).max(100),\n  active: z.boolean().optional(),\n  sortOrder: z.number().int().optional(),\n});\nexport async function handle(request: Request, path: string[]) {\n  try {\n    checkOrigin(request);\n    const method = request.method;\n    const url = new URL(request.url);\n    if (path.join("/") === "auth/login" && method === "POST") {\n      const data = z\n        .object({ email: z.email(), password: z.string().min(1).max(200) })\n        .parse(await request.json());\n      return NextResponse.json(await login(data.email, data.password));\n    }\n    if (path.join("/") === "auth/logout" && method === "POST") {\n      const token = (await cookies()).get("hy_session")?.value;\n      if (token) await db.session.deleteMany({ where: { id: digest(token) } });\n      (await cookies()).delete("hy_session");\n      return NextResponse.json({ ok: true });\n    }\n    const user = await currentUser();\n    if (method !== "GET") await rateLimit(`write:${user.id}`, 200, 60000);\n    if (path[0] !== "hotels") throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y API.");\n    if (path.length === 1) {\n      if (method === "GET")\n        return NextResponse.json({\n          user: { id: user.id, name: user.name },\n          memberships: await db.hotelMembership.findMany({\n            where: { userId: user.id, active: true },\n            include: { hotel: true },\n          }),\n        });\n      if (method === "POST") {\n        const owned = await db.hotelMembership.count({\n          where: { userId: user.id, role: "OWNER", active: true },\n        });\n        if (!owned)\n          throw new AppError(403, "Ch\u1EC9 ch\u1EE7 kh\xE1ch s\u1EA1n c\xF3 th\u1EC3 t\u1EA1o c\u01A1 s\u1EDF m\u1EDBi.");\n        await rateLimit(`hotel:${user.id}`, 10, 3600000);\n        const data = z\n          .object({ name: z.string().trim().min(2).max(160) })\n          .parse(await request.json());\n        return NextResponse.json(\n          await db.$transaction((tx) =>\n            initializeHotel(tx, data.name, user.id),\n          ),\n          { status: 201 },\n        );\n      }\n    }\n    const hotelId = path[1];\n    const resource = path[2];\n    const entityId = path[3];\n    const action = path[4];\n    const required = ["settings", "policy"].includes(resource)\n      ? "settings"\n      : ["plans", "categories", "facilities", "floors"].includes(resource) &&\n          method !== "GET"\n        ? "pricing"\n        : resource === "employees"\n          ? "employees"\n          : resource === "audit"\n            ? "audit"\n            : resource === "reports"\n              ? "reports"\n              : undefined;\n    const ctx = await authorize(hotelId, required);\n    const key = request.headers.get("idempotency-key") ?? "";\n    const json = (value: unknown) => NextResponse.json(value);\n    if (resource === "config" && method === "GET") {\n      const [floors, categories, plans, facilities, policy] = await Promise.all(\n        [\n          db.floor.findMany({\n            where: { hotelId },\n            orderBy: { sortOrder: "asc" },\n          }),\n          db.roomCategory.findMany({ where: { hotelId } }),\n          db.pricingPlan.findMany({\n            where: { hotelId },\n            include: { categories: true },\n          }),\n          db.facility.findMany({ where: { hotelId } }),\n          db.rentalPolicy.findFirst({\n            where: { hotelId },\n            orderBy: { version: "desc" },\n          }),\n        ],\n      );\n      return json({\n        hotel: ctx.hotel,\n        member: ctx.member,\n        floors,\n        categories,\n        plans,\n        facilities,\n        policy,\n      });\n    }\n    if (\n      resource === "rooms" &&\n      entityId &&\n      action === "status" &&\n      method === "POST"\n    )\n      return json(\n        await setRoomStatus(ctx, entityId, await request.json(), key),\n      );\n    if (resource === "operations" && method === "GET") {\n      const from =\n        url.searchParams.get("from") ??\n        Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)\n          .toPlainDate()\n          .toString();\n      z.string().date().parse(from);\n      const start = Temporal.PlainDate.from(from)\n        .toZonedDateTime(ctx.hotel.timezone)\n        .toInstant();\n      const end = Temporal.PlainDate.from(from)\n        .add({ days: 7 })\n        .toZonedDateTime(ctx.hotel.timezone)\n        .toInstant();\n      const stays = await db.stay.findMany({\n        where: {\n          hotelId,\n          checkIn: { lt: new Date(end.epochMilliseconds) },\n          OR: [\n            { checkOut: null },\n            { checkOut: { gt: new Date(start.epochMilliseconds) } },\n          ],\n        },\n        include: {\n          guests: {\n            where: { primary: true },\n            include: { customer: { select: { name: true } } },\n          },\n          moves: { orderBy: { startsAt: "asc" } },\n        },\n      });\n      const segments = stays.flatMap((stay) => {\n        let roomId = stay.moves[0]?.fromRoomId ?? stay.roomId;\n        let entered = stay.checkIn;\n        const parts = [];\n        for (const move of stay.moves) {\n          parts.push({ roomId, start: entered, end: move.startsAt });\n          roomId = move.toRoomId;\n          entered = move.startsAt;\n        }\n        parts.push({ roomId, start: entered, end: stay.checkOut });\n        return parts.map((part, index) => ({\n          ...part,\n          id: stay.id + "-" + index,\n          guest: stay.guests[0]?.customer.name ?? "Kh\xE1ch l\u01B0u tr\xFA",\n          active: stay.status === "ACTIVE" && index === parts.length - 1,\n          expected: stay.plannedCheckout ?? stay.deadline,\n        }));\n      });\n      return json({ segments });\n    }\n    if (resource === "rooms") {\n      if (method === "GET") return json(await roomDashboard(ctx));\n      const allowedCleaning = method === "PATCH" && entityId;\n      const data =\n        method === "POST"\n          ? roomInput.parse(await request.json())\n          : roomPatch.parse(await request.json());\n      if (\n        ctx.member.role !== "OWNER" &&\n        !ctx.member.permissions.includes("pricing")\n      ) {\n        if (\n          !allowedCleaning ||\n          Object.keys(data).some((k) => k !== "operationalStatus") ||\n          !("operationalStatus" in data) ||\n          data.operationalStatus !== "READY"\n        )\n          throw new AppError(403, "B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n s\u1EEDa c\u1EA5u h\xECnh ph\xF2ng.");\n      }\n      return json(\n        await db.$transaction(async (tx) => {\n          const floor =\n            "floorId" in data && data.floorId\n              ? await tx.floor.findFirst({\n                  where: { id: data.floorId, hotelId, active: true },\n                })\n              : null;\n          if ("floorId" in data && data.floorId && !floor)\n            throw new AppError(400, "T\u1EA7ng kh\xF4ng h\u1EE3p l\u1EC7.");\n          if (\n            "categoryId" in data &&\n            data.categoryId &&\n            !(await tx.roomCategory.findFirst({\n              where: { id: data.categoryId, hotelId, active: true },\n            }))\n          )\n            throw new AppError(400, "Lo\u1EA1i ph\xF2ng kh\xF4ng h\u1EE3p l\u1EC7.");\n          if (\n            data.facilityIds &&\n            (await tx.facility.count({\n              where: { hotelId, id: { in: data.facilityIds } },\n            })) !== new Set(data.facilityIds).size\n          )\n            throw new AppError(400, "Ti\u1EC7n nghi kh\xF4ng h\u1EE3p l\u1EC7.");\n          if ("names" in data) {\n            const { names, facilityIds, ...fields } = data;\n            const result = [];\n            for (const name of names)\n              result.push(\n                await tx.room.create({\n                  data: {\n                    hotelId,\n                    name,\n                    ...fields,\n                    facilities: {\n                      create: facilityIds.map((facilityId) => ({ facilityId })),\n                    },\n                  },\n                }),\n              );\n            await audit(tx, ctx, "ROOMS_CREATED", result[0].id);\n            return result;\n          }\n          const room = await lockRoom(tx, hotelId, entityId);\n          if (\n            await tx.stay.count({\n              where: { hotelId, roomId: entityId, status: "ACTIVE" },\n            })\n          )\n            throw new AppError(\n              409,\n              "Ph\xF2ng \u0111ang c\xF3 kh\xE1ch. H\xE3y ho\xE0n t\u1EA5t l\u01B0\u1EE3t \u1EDF tr\u01B0\u1EDBc khi s\u1EEDa.",\n            );\n          if (\n            ctx.member.role !== "OWNER" &&\n            !ctx.member.permissions.includes("pricing") &&\n            room.operationalStatus !== "CLEANING"\n          )\n            throw new AppError(403, "Ch\u1EC9 c\xF3 th\u1EC3 x\xE1c nh\u1EADn ph\xF2ng \u0111\xE3 d\u1ECDn.");\n          const { facilityIds, customPrices, ...fields } = data;\n          if (\n            customPrices &&\n            Object.keys(customPrices).some(\n              (planId) => !room.category.plans.some((p) => p.planId === planId),\n            )\n          )\n            throw new AppError(400, "G\xF3i gi\xE1 ri\xEAng kh\xF4ng thu\u1ED9c lo\u1EA1i ph\xF2ng.");\n          if (facilityIds) {\n            await tx.roomFacility.deleteMany({\n              where: { hotelId, roomId: entityId },\n            });\n            await tx.roomFacility.createMany({\n              data: facilityIds.map((facilityId) => ({\n                hotelId,\n                roomId: entityId,\n                facilityId,\n              })),\n            });\n          }\n          const result = await tx.room.update({\n            where: { id: entityId },\n            data: {\n              ...fields,\n              ...(customPrices !== undefined\n                ? {\n                    customPrices:\n                      customPrices === null\n                        ? (await import("../generated/prisma/client")).Prisma\n                            .DbNull\n                        : customPrices,\n                  }\n                : {}),\n            },\n          });\n          await audit(tx, ctx, "ROOM_UPDATED", result.id);\n          return result;\n        }),\n      );\n    }\n    if (resource === "quotes" && method === "POST") {\n      const data = z\n        .object({\n          roomId: z.string(),\n          planId: z.string(),\n          rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]),\n          checkout: z.string().datetime().optional(),\n        })\n        .parse(await request.json());\n      return json(\n        await db.$transaction(async (tx) => {\n          const { snapshot } = await snapshotFor(\n            tx,\n            ctx,\n            data.roomId,\n            data.planId,\n            data.rentalType,\n          );\n          const checkIn = new Date();\n          return {\n            snapshot,\n            checkIn,\n            ...calculatePrice(snapshot, checkIn, data.checkout ?? checkIn),\n          };\n        }),\n      );\n    }\n    if (resource === "stays" && method === "POST") {\n      if (!entityId) return json(await checkIn(ctx, await request.json(), key));\n      if (action === "extend")\n        return json(await extendStay(ctx, entityId, await request.json(), key));\n      if (action === "move" || action === "move-quote") {\n        const data = moveRoomInput.parse(await request.json());\n        return json(\n          await changeStayPricing(\n            ctx,\n            entityId,\n            data,\n            key,\n            action === "move-quote",\n            data.roomId,\n          ),\n        );\n      }\n      if (action === "pricing-quote" || action === "pricing-change")\n        return json(\n          await changeStayPricing(\n            ctx,\n            entityId,\n            await request.json(),\n            key,\n            action === "pricing-quote",\n          ),\n        );\n      if (action === "charges") {\n        if (path[5] && path[6] === "void")\n          return json(await voidCharge(ctx, entityId, path[5], key));\n        if (!path[5])\n          return json(\n            await addCharge(ctx, entityId, await request.json(), key),\n          );\n      }\n      if (action === "checkout")\n        return json(await checkout(ctx, entityId, await request.json(), key));\n    }\n    if (resource === "customers") {\n      if (entityId && action === "delete" && method === "POST")\n        return json(await deleteCustomer(ctx, entityId, key));\n      if (action === "sensitive" && method === "GET") {\n        await authorize(hotelId, "sensitive");\n        const row = await db.customer.findFirst({\n          where: { id: entityId, hotelId },\n        });\n        if (!row) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch.");\n        await db.$transaction((tx) =>\n          audit(tx, ctx, "CUSTOMER_SENSITIVE_VIEW", entityId),\n        );\n        return json({\n          identity: decrypt(row.identityEncrypted),\n          phone: row.phoneEncrypted ? decrypt(row.phoneEncrypted) : "",\n        });\n      }\n      if (entityId && method === "GET")\n        return json(await customerHistory(hotelId, entityId));\n      if (method === "GET")\n        return json(\n          await findCustomers(hotelId, url.searchParams.get("q") ?? ""),\n        );\n      if (method === "POST") {\n        const data = guestInput.parse(await request.json());\n        const customer = await db.$transaction(async (tx) => {\n          const saved = await saveCustomer(tx, hotelId, data);\n          await audit(tx, ctx, "CUSTOMER_CREATED", saved.id);\n          return saved;\n        });\n        return json({ id: customer.id, name: customer.name });\n      }\n    }\n    if (resource === "guest-export" && method === "GET") {\n      await authorize(hotelId, "guestExport");\n      const range = z\n        .object({ from: z.string().date(), to: z.string().date() })\n        .parse(Object.fromEntries(url.searchParams));\n      const { localRange } = await import("../domain/pricing/engine");\n      const { start, end } = localRange(\n        range.from,\n        range.to,\n        ctx.hotel.timezone,\n      );\n      const guests = await db.stayGuest.findMany({\n        where: { hotelId, stay: { checkIn: { gte: start, lt: end } } },\n        include: { customer: true, stay: { include: { room: true } } },\n      });\n      await db.$transaction((tx) => audit(tx, ctx, "GUEST_EXPORT", hotelId));\n      return new Response(\n        csv([\n          ["H\u1ECD t\xEAn", "Gi\u1EA5y t\u1EDD", "Ph\xF2ng", "Nh\u1EADn ph\xF2ng", "Tr\u1EA3 ph\xF2ng"],\n          ...guests.map((g) => [\n            g.customer.name,\n            decrypt(g.customer.identityEncrypted),\n            g.stay.room.name,\n            g.stay.checkIn.toLocaleString("vi-VN", {\n              timeZone: ctx.hotel.timezone,\n              hour12: false,\n            }),\n            g.stay.checkOut?.toLocaleString("vi-VN", {\n              timeZone: ctx.hotel.timezone,\n              hour12: false,\n            }) ?? "",\n          ]),\n        ]),\n        {\n          headers: {\n            "Content-Type": "text/csv; charset=utf-8",\n            "Content-Disposition":\n              \'attachment; filename="guest-registration.csv"\',\n            "Cache-Control": "no-store",\n          },\n        },\n      );\n    }\n    if (resource === "invoices") {\n      if (method === "POST" && action === "payments")\n        return json(\n          await recordPayment(ctx, entityId, await request.json(), key),\n        );\n      if (method === "GET") {\n        const include = {\n          payments: true,\n          items: true,\n          stay: { include: { room: true } },\n        };\n        if (entityId) {\n          const invoice = await db.invoice.findFirst({\n            where: { id: entityId, hotelId },\n            include,\n          });\n          if (!invoice) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y h\xF3a \u0111\u01A1n.");\n          return json(invoice);\n        }\n        const cursor = url.searchParams.get("cursor");\n        if (\n          cursor &&\n          !(await db.invoice.findFirst({ where: { id: cursor, hotelId } }))\n        )\n          throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y h\xF3a \u0111\u01A1n.");\n        return json(\n          await db.invoice.findMany({\n            where: { hotelId },\n            include,\n            orderBy: [{ createdAt: "desc" }, { id: "desc" }],\n            take: 200,\n            ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),\n          }),\n        );\n      }\n    }\n    if (resource === "dashboard" && method === "GET") {\n      const today = Temporal.Now.zonedDateTimeISO(\n        ctx.hotel.timezone,\n      ).toPlainDate();\n      const [rooms, todayReport, trend, recent] = await Promise.all([\n        roomDashboard(ctx),\n        reports(ctx, today.toString(), today.toString()),\n        reports(ctx, today.subtract({ days: 6 }).toString(), today.toString()),\n        db.auditLog.findMany({\n          where: { hotelId },\n          orderBy: { createdAt: "desc" },\n          take: 10,\n        }),\n      ]);\n      return json({\n        rooms,\n        today: todayReport,\n        trend,\n        recent,\n        now: new Date(),\n      });\n    }\n    if (resource === "reports" && method === "GET") {\n      const params = z\n        .object({\n          from: z.string().date(),\n          to: z.string().date(),\n          roomId: z.string().optional(),\n          categoryId: z.string().optional(),\n          rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]).optional(),\n          method: z.enum(["CASH", "TRANSFER"]).optional(),\n        })\n        .parse(\n          Object.fromEntries(\n            [...url.searchParams].filter(([k]) => k !== "format"),\n          ),\n        );\n      const result = await reports(ctx, params.from, params.to, params);\n      if (url.searchParams.get("format") === "csv")\n        return new Response(\n          csv([\n            [\n              "H\xF3a \u0111\u01A1n",\n              "Ph\xF2ng",\n              `Th\u1EDDi gian thu (${ctx.hotel.timezone})`,\n              "Ph\u01B0\u01A1ng th\u1EE9c",\n              "S\u1ED1 ti\u1EC1n",\n            ],\n            ...result.payments.map((p) => [\n              p.invoice,\n              p.room,\n              p.createdAt.toLocaleString("vi-VN", {\n                timeZone: ctx.hotel.timezone,\n                hour12: false,\n              }),\n              p.method,\n              p.amount,\n            ]),\n          ]),\n          {\n            headers: {\n              "Content-Type": "text/csv; charset=utf-8",\n              "Content-Disposition": \'attachment; filename="revenue.csv"\',\n            },\n          },\n        );\n      return json(result);\n    }\n    if (resource === "settings" && method === "PATCH") {\n      const data = settingsInput.parse(await request.json());\n      return json(\n        await db.$transaction(async (tx) => {\n          await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${hotelId + ":configuration"}, 0))`;\n          const currentHotel = await tx.hotel.findUniqueOrThrow({\n            where: { id: hotelId },\n          });\n          if (\n            data.currency !== currentHotel.currency &&\n            (await tx.stay.count({ where: { hotelId } }))\n          )\n            throw new AppError(409, "Ti\u1EC1n t\u1EC7 \u0111\u01B0\u1EE3c c\u1ED1 \u0111\u1ECBnh khi \u0111\xE3 c\xF3 l\u01B0\u1EE3t \u1EDF.");\n          const hotel = await tx.hotel.update({ where: { id: hotelId }, data });\n          await audit(tx, ctx, "SETTINGS_UPDATED", hotelId);\n          return hotel;\n        }),\n      );\n    }\n    if (resource === "policy" && method === "POST") {\n      const data = policyInput.parse(await request.json());\n      return json(\n        await db.$transaction(async (tx) => {\n          await tx.$queryRaw`SELECT id FROM "Hotel" WHERE id=${hotelId} FOR UPDATE`;\n          if (data.conversionPlanId) {\n            const plan = await tx.pricingPlan.findFirst({\n              where: { hotelId, id: data.conversionPlanId, active: true },\n            });\n            if (\n              !plan ||\n              (data.conversionRentalType === "DAILY"\n                ? !plan.dailyEnabled\n                : !plan.overnightEnabled)\n            )\n              throw new AppError(400, "G\xF3i chuy\u1EC3n \u0111\u1ED5i kh\xF4ng h\u1EE3p l\u1EC7.");\n          }\n          const previous = await tx.rentalPolicy.findFirstOrThrow({\n            where: { hotelId },\n            orderBy: { version: "desc" },\n          });\n          const policy = await tx.rentalPolicy.create({\n            data: { hotelId, ...data, version: previous.version + 1 },\n          });\n          await audit(tx, ctx, "POLICY_CREATED", policy.id);\n          return policy;\n        }),\n      );\n    }\n    if (resource === "plans" && ["POST", "PATCH"].includes(method)) {\n      const { categoryIds, ...data } = planInput.parse(await request.json());\n      return json(\n        await db.$transaction(async (tx) => {\n          if (\n            (await tx.roomCategory.count({\n              where: { hotelId, id: { in: categoryIds } },\n            })) !== new Set(categoryIds).size\n          )\n            throw new AppError(400, "Lo\u1EA1i ph\xF2ng kh\xF4ng h\u1EE3p l\u1EC7.");\n          if (\n            entityId &&\n            !(await tx.pricingPlan.findFirst({\n              where: { hotelId, id: entityId },\n            }))\n          )\n            throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y g\xF3i.");\n          const plan = entityId\n            ? await tx.pricingPlan.update({\n                where: { id: entityId },\n                data: { ...data, version: { increment: 1 } },\n              })\n            : await tx.pricingPlan.create({ data: { hotelId, ...data } });\n          await tx.roomCategoryPricingPlan.deleteMany({\n            where: { hotelId, planId: plan.id },\n          });\n          await tx.roomCategoryPricingPlan.createMany({\n            data: categoryIds.map((categoryId) => ({\n              hotelId,\n              planId: plan.id,\n              categoryId,\n            })),\n          });\n          await audit(tx, ctx, "PLAN_SAVED", plan.id);\n          return plan;\n        }),\n      );\n    }\n    if (\n      ["floors", "categories", "facilities"].includes(resource) &&\n      ["POST", "PATCH"].includes(method)\n    ) {\n      const data = nameInput.parse(await request.json());\n      return json(\n        await db.$transaction(async (tx) => {\n          if (entityId) {\n            if (resource === "facilities")\n              throw new AppError(400, "Ti\u1EC7n nghi ch\u1EC9 h\u1ED7 tr\u1EE3 th\xEAm m\u1EDBi.");\n            if (resource === "floors")\n              await tx.$queryRaw`SELECT id FROM "Room" WHERE "hotelId"=${hotelId} AND "floorId"=${entityId} ORDER BY id FOR UPDATE`;\n            else\n              await tx.$queryRaw`SELECT id FROM "Room" WHERE "hotelId"=${hotelId} AND "categoryId"=${entityId} ORDER BY id FOR UPDATE`;\n            const where =\n              resource === "floors"\n                ? { floorId: entityId }\n                : { categoryId: entityId };\n            if (\n              await tx.stay.count({\n                where: { hotelId, status: "ACTIVE", room: where },\n              })\n            )\n              throw new AppError(409, "C\xF2n ph\xF2ng \u0111ang c\xF3 kh\xE1ch.");\n            if (resource === "floors") {\n              const row = await tx.floor.updateMany({\n                where: { hotelId, id: entityId },\n                data,\n              });\n              if (!row.count) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y t\u1EA7ng.");\n            } else\n              await tx.roomCategory.updateMany({\n                where: { hotelId, id: entityId },\n                data: { name: data.name, active: data.active },\n              });\n            if (data.active === false)\n              await tx.room.updateMany({\n                where: { hotelId, ...where },\n                data: { active: false },\n              });\n          } else if (resource === "floors")\n            await tx.floor.create({ data: { hotelId, ...data } });\n          else if (resource === "categories")\n            await tx.roomCategory.create({\n              data: { hotelId, name: data.name },\n            });\n          else await tx.facility.create({ data: { hotelId, name: data.name } });\n          await audit(tx, ctx, "CONFIG_SAVED", entityId ?? resource);\n          return { ok: true };\n        }),\n      );\n    }\n    if (resource === "employees") {\n      if (method === "GET")\n        return json(\n          await db.hotelMembership.findMany({\n            where: { hotelId },\n            select: {\n              id: true,\n              userId: true,\n              role: true,\n              permissions: true,\n              active: true,\n              user: { select: { name: true, email: true } },\n            },\n          }),\n        );\n      if (method === "POST") {\n        const data = z\n          .object({\n            email: z.email(),\n            name: z.string().min(2).max(160),\n            password: z.string().min(12).max(128).optional(),\n            permissions: z.array(z.enum(permissions)).default([]),\n            active: z.boolean().default(true),\n          })\n          .parse(await request.json());\n        return json(\n          await db.$transaction(async (tx) => {\n            let employee = await tx.user.findUnique({\n              where: { email: data.email.toLowerCase() },\n            });\n            if (!employee) {\n              if (!data.password)\n                throw new AppError(\n                  400,\n                  "T\xE0i kho\u1EA3n m\u1EDBi c\u1EA7n m\u1EADt kh\u1EA9u \xEDt nh\u1EA5t 12 k\xFD t\u1EF1.",\n                );\n              employee = await tx.user.create({\n                data: {\n                  email: data.email.toLowerCase(),\n                  name: data.name,\n                  passwordHash: await hashPassword(data.password),\n                },\n              });\n            }\n            const existing = await tx.hotelMembership.findUnique({\n              where: { hotelId_userId: { hotelId, userId: employee.id } },\n            });\n            if (existing?.role === "OWNER")\n              throw new AppError(400, "Kh\xF4ng th\u1EC3 s\u1EEDa quy\u1EC1n ch\u1EE7 t\u1EA1i \u0111\xE2y.");\n            const result = await tx.hotelMembership.upsert({\n              where: { hotelId_userId: { hotelId, userId: employee.id } },\n              update: { permissions: data.permissions, active: data.active },\n              create: {\n                hotelId,\n                userId: employee.id,\n                permissions: data.permissions,\n                active: data.active,\n              },\n            });\n            await audit(tx, ctx, "EMPLOYEE_SAVED", result.id);\n            return { id: result.id };\n          }),\n        );\n      }\n    }\n    if (resource === "audit" && method === "GET")\n      return json(\n        await db.auditLog.findMany({\n          where: { hotelId },\n          orderBy: { createdAt: "desc" },\n          take: 200,\n        }),\n      );\n    throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y API.");\n  } catch (error) {\n    if (error instanceof SyntaxError)\n      return NextResponse.json(\n        { error: "JSON kh\xF4ng h\u1EE3p l\u1EC7." },\n        { status: 400 },\n      );\n    if (error instanceof PricingError)\n      return NextResponse.json({ error: error.message }, { status: 400 });\n    if (error instanceof ZodError)\n      return NextResponse.json(\n        {\n          error: error.issues\n            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)\n            .join(" \xB7 "),\n        },\n        { status: 400 },\n      );\n    if (error instanceof AppError)\n      return NextResponse.json(\n        { error: error.message },\n        { status: error.status },\n      );\n    const code = (error as { code?: string }).code;\n    if (code === "P2002")\n      return NextResponse.json(\n        { error: "D\u1EEF li\u1EC7u b\u1ECB tr\xF9ng ho\u1EB7c thao t\xE1c \u0111\u1ED3ng th\u1EDDi. H\xE3y t\u1EA3i l\u1EA1i." },\n        { status: 409 },\n      );\n    if (code === "P2003" || code === "P2025")\n      return NextResponse.json(\n        { error: "D\u1EEF li\u1EC7u li\xEAn quan kh\xF4ng h\u1EE3p l\u1EC7." },\n        { status: 400 },\n      );\n    console.error("Request failed", {\n      type: error instanceof Error ? error.name : "unknown",\n      code,\n    });\n    return NextResponse.json(\n      { error: "Kh\xF4ng th\u1EC3 x\u1EED l\xFD y\xEAu c\u1EA7u. Vui l\xF2ng th\u1EED l\u1EA1i." },\n      { status: 500 },\n    );\n  }\n}\n', "src/server/db.ts": 'import "dotenv/config";\nimport { PrismaClient } from "../generated/prisma/client";\nimport { PrismaPg } from "@prisma/adapter-pg";\nconst globalDb = globalThis as unknown as { db?: PrismaClient };\nexport const db =\n  globalDb.db ??\n  new PrismaClient({\n    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),\n  });\nif (process.env.NODE_ENV !== "production") globalDb.db = db;\nexport type Transaction = Parameters<Parameters<typeof db.$transaction>[0]>[0];\n', "src/server/repositories.ts": 'import { db, type Transaction } from "./db";\nimport { AppError, decrypt, lookupHash } from "./security";\n\n// Every hotel-owned query receives the authenticated tenant explicitly.\nexport async function lockRoom(\n  tx: Transaction,\n  hotelId: string,\n  roomId: string,\n) {\n  const rows = await tx.$queryRaw<\n    Array<{ id: string }>\n  >`SELECT id FROM "Room" WHERE id = ${roomId} AND "hotelId" = ${hotelId} FOR UPDATE`;\n  if (!rows.length) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y ph\xF2ng.");\n  return tx.room.findFirstOrThrow({\n    where: { id: roomId, hotelId },\n    include: {\n      floor: true,\n      category: { include: { plans: { include: { plan: true } } } },\n    },\n  });\n}\nexport async function findCustomers(hotelId: string, query: string) {\n  const hash = lookupHash(hotelId, query);\n  const rows = await db.customer.findMany({\n    where: {\n      hotelId,\n      deletedAt: null,\n      OR: [\n        { name: { contains: query, mode: "insensitive" } },\n        { identityHash: hash },\n        { phoneHash: hash },\n      ],\n    },\n    orderBy: { lastVisit: "desc" },\n    take: 50,\n    include: { _count: { select: { guests: true } } },\n  });\n  return rows.map(\n    ({\n      identityEncrypted,\n      phoneEncrypted,\n      identityHash: _identityHash,\n      phoneHash: _phoneHash,\n      ...customer\n    }) => ({\n      ...customer,\n      identityMasked: `\u2022\u2022\u2022\u2022${decrypt(identityEncrypted).slice(-4)}`,\n      phoneMasked: phoneEncrypted\n        ? `\u2022\u2022\u2022${decrypt(phoneEncrypted).slice(-3)}`\n        : "",\n      visits: customer._count.guests,\n    }),\n  );\n}\nexport async function customerHistory(hotelId: string, customerId: string) {\n  const customer = await db.customer.findFirst({\n    where: { id: customerId, hotelId },\n  });\n  if (!customer) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch.");\n  return db.stayGuest.findMany({\n    where: { hotelId, customerId },\n    include: {\n      stay: {\n        include: {\n          room: { include: { category: true } },\n          invoice: { include: { payments: true } },\n        },\n      },\n    },\n    orderBy: { stay: { checkIn: "desc" } },\n  });\n}\n', "src/server/security.ts": 'import {\n  createCipheriv,\n  createDecipheriv,\n  createHmac,\n  randomBytes,\n  createHash,\n} from "node:crypto";\nimport { cookies } from "next/headers.js";\nimport argon2 from "argon2";\nimport { db } from "./db";\n\nexport class AppError extends Error {\n  constructor(\n    public status: number,\n    message: string,\n  ) {\n    super(message);\n  }\n}\nfunction key() {\n  const value = process.env.DATA_KEY;\n  if (!value || !/^[a-f0-9]{64}$/i.test(value))\n    throw new Error("DATA_KEY ph\u1EA3i c\xF3 64 k\xFD t\u1EF1 hex.");\n  return Buffer.from(value, "hex");\n}\nexport function encrypt(value: string) {\n  const iv = randomBytes(12);\n  const cipher = createCipheriv("aes-256-gcm", key(), iv);\n  const bytes = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);\n  return Buffer.concat([iv, cipher.getAuthTag(), bytes]).toString("base64");\n}\nexport function decrypt(value: string) {\n  const bytes = Buffer.from(value, "base64");\n  const cipher = createDecipheriv("aes-256-gcm", key(), bytes.subarray(0, 12));\n  cipher.setAuthTag(bytes.subarray(12, 28));\n  return Buffer.concat([\n    cipher.update(bytes.subarray(28)),\n    cipher.final(),\n  ]).toString("utf8");\n}\nexport function lookupHash(hotelId: string, value: string) {\n  return createHmac("sha256", key())\n    .update(`${hotelId}:${value.replace(/[\\s-]/g, "").toLowerCase()}`)\n    .digest("hex");\n}\nexport function digest(value: string) {\n  return createHash("sha256").update(value).digest("hex");\n}\nexport const hashPassword = (value: string) =>\n  argon2.hash(value, { type: argon2.argon2id });\nexport const permissions = [\n  "reports",\n  "discount",\n  "sensitive",\n  "guestExport",\n  "pricing",\n  "employees",\n  "settings",\n  "audit",\n] as const;\nexport async function currentUser() {\n  const token = (await cookies()).get("hy_session")?.value;\n  if (!token) throw new AppError(401, "Vui l\xF2ng \u0111\u0103ng nh\u1EADp.");\n  const session = await db.session.findUnique({\n    where: { id: digest(token) },\n    include: { user: true },\n  });\n  if (!session || session.expiresAt < new Date() || !session.user.active)\n    throw new AppError(401, "Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n.");\n  return session.user;\n}\nexport async function authorize(hotelId: string, permission?: string) {\n  const user = await currentUser();\n  const member = await db.hotelMembership.findUnique({\n    where: { hotelId_userId: { hotelId, userId: user.id } },\n    include: { hotel: true },\n  });\n  if (\n    !member?.active ||\n    (permission &&\n      member.role !== "OWNER" &&\n      !member.permissions.includes(permission))\n  )\n    throw new AppError(403, "B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n th\u1EF1c hi\u1EC7n thao t\xE1c n\xE0y.");\n  return { user, member, hotel: member.hotel, hotelId };\n}\nexport type Context = Awaited<ReturnType<typeof authorize>>;\nexport async function rateLimit(id: string, maximum: number, windowMs: number) {\n  const now = new Date();\n  await db.rateLimit.deleteMany({ where: { expiresAt: { lt: now } } });\n  const row = await db.$queryRaw<Array<{ count: number }>>`\n    INSERT INTO "RateLimit" (id, count, "expiresAt") VALUES (${id}, 1, ${new Date(now.getTime() + windowMs)})\n    ON CONFLICT (id) DO UPDATE SET count = CASE WHEN "RateLimit"."expiresAt" < ${now} THEN 1 ELSE "RateLimit".count + 1 END,\n    "expiresAt" = CASE WHEN "RateLimit"."expiresAt" < ${now} THEN EXCLUDED."expiresAt" ELSE "RateLimit"."expiresAt" END RETURNING count`;\n  if (row[0].count > maximum)\n    throw new AppError(429, "Qu\xE1 nhi\u1EC1u y\xEAu c\u1EA7u. Vui l\xF2ng th\u1EED l\u1EA1i sau.");\n}\nexport async function login(email: string, password: string) {\n  await rateLimit(`login:${digest(email)}`, 10, 15 * 60000);\n  const user = await db.user.findUnique({\n    where: { email: email.toLowerCase() },\n  });\n  const valid = await argon2.verify(\n    user?.passwordHash ?? (await hashPassword("dummy-password-check")),\n    password,\n  );\n  if (!user?.active || !valid)\n    throw new AppError(401, "Email ho\u1EB7c m\u1EADt kh\u1EA9u kh\xF4ng \u0111\xFAng.");\n  const token = randomBytes(32).toString("hex");\n  await db.session.create({\n    data: {\n      id: digest(token),\n      userId: user.id,\n      expiresAt: new Date(Date.now() + 12 * 3600000),\n    },\n  });\n  (await cookies()).set("hy_session", token, {\n    httpOnly: true,\n    secure: process.env.COOKIE_SECURE === "true",\n    sameSite: "lax",\n    path: "/",\n    maxAge: 12 * 3600,\n  });\n  return { id: user.id, name: user.name };\n}\nexport function checkOrigin(request: Request) {\n  if (request.method === "GET" || request.method === "HEAD") return;\n  if (request.headers.get("origin") !== process.env.APP_ORIGIN)\n    throw new AppError(403, "Ngu\u1ED3n y\xEAu c\u1EA7u kh\xF4ng h\u1EE3p l\u1EC7.");\n  if (!request.headers.get("content-type")?.startsWith("application/json"))\n    throw new AppError(415, "Y\xEAu c\u1EA7u JSON.");\n}\n', "src/server/services.ts": 'import { Prisma } from "../generated/prisma/client";\nimport { db, type Transaction } from "./db";\nimport {\n  AppError,\n  type Context,\n  digest,\n  encrypt,\n  lookupHash,\n  hashPassword,\n} from "./security";\nimport {\n  zRoomStatus,\n  pricingChangeInput,\n  chargeInput,\n  extendStayInput,\n  checkInInput,\n  checkoutInput,\n  guestInput,\n  paymentInput,\n} from "./validation";\nimport { lockRoom } from "./repositories";\nimport {\n  calculateStayPrice,\n  type PricingChange,\n  deadlineFor,\n  localRange,\n  type PriceSnapshot,\n  type RentalType,\n} from "../domain/pricing/engine";\nimport { Temporal } from "@js-temporal/polyfill";\n\nexport async function audit(\n  tx: Transaction,\n  ctx: Context,\n  action: string,\n  entityId: string,\n) {\n  await tx.auditLog.create({\n    data: { hotelId: ctx.hotelId, userId: ctx.user.id, action, entityId },\n  });\n}\nexport async function snapshotFor(\n  tx: Transaction,\n  ctx: Context,\n  roomId: string,\n  planId: string,\n  rentalType: RentalType,\n) {\n  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${ctx.hotelId + ":configuration"}, 0))`;\n  const hotel = await tx.hotel.findUniqueOrThrow({\n    where: { id: ctx.hotelId },\n  });\n  const room = await lockRoom(tx, ctx.hotelId, roomId);\n  const plan = room.category.plans.find((p) => p.planId === planId)?.plan;\n  if (\n    !room.active ||\n    !room.floor.active ||\n    !room.category.active ||\n    room.operationalStatus !== "READY" ||\n    !plan?.active\n  )\n    throw new AppError(409, "Ph\xF2ng ho\u1EB7c g\xF3i gi\xE1 hi\u1EC7n kh\xF4ng kh\u1EA3 d\u1EE5ng.");\n  const enabled =\n    rentalType === "HOURLY"\n      ? plan.hourlyEnabled\n      : rentalType === "DAILY"\n        ? plan.dailyEnabled\n        : plan.overnightEnabled;\n  if (!enabled) throw new AppError(400, "G\xF3i gi\xE1 kh\xF4ng h\u1ED7 tr\u1EE3 lo\u1EA1i thu\xEA n\xE0y.");\n  const policy = await tx.rentalPolicy.findFirstOrThrow({\n    where: { hotelId: ctx.hotelId },\n    orderBy: { version: "desc" },\n  });\n  const custom = room.customPrices as Record<\n    string,\n    {\n      firstHour: number;\n      subsequentHour: number;\n      daily: number;\n      overnight: number;\n    }\n  > | null;\n  const snapshot: PriceSnapshot = {\n    planId: plan.id,\n    roomCategory: room.category.name,\n    name: plan.name,\n    firstHour: plan.firstHour,\n    subsequentHour: plan.subsequentHour,\n    daily: plan.daily,\n    overnight: plan.overnight,\n    ...custom?.[plan.id],\n    rentalType,\n    timezone: hotel.timezone,\n    currency: hotel.currency,\n    hourlyGrace: policy.hourlyGrace,\n    overtimeGrace: policy.overtimeGrace,\n    overtimePrice: policy.overtimePrice,\n    overnightCheckoutHour: policy.overnightCheckoutHour,\n    policyVersion: policy.version,\n    planVersion: plan.version,\n  };\n  if (\n    policy.conversionAfterHours &&\n    policy.conversionPlanId &&\n    policy.conversionRentalType\n  ) {\n    const target = room.category.plans.find(\n      (p) => p.planId === policy.conversionPlanId,\n    )?.plan;\n    if (target?.active)\n      snapshot.conversion = {\n        afterHours: policy.conversionAfterHours,\n        rentalType: policy.conversionRentalType as "DAILY" | "OVERNIGHT",\n        tariff: {\n          name: target.name,\n          firstHour: target.firstHour,\n          subsequentHour: target.subsequentHour,\n          daily: target.daily,\n          overnight: target.overnight,\n          ...custom?.[target.id],\n        },\n      };\n  }\n  return { room, snapshot };\n}\nexport async function idempotent(\n  ctx: Context,\n  key: string,\n  operation: string,\n  payload: unknown,\n  work: (tx: Transaction) => Promise<unknown>,\n) {\n  if (!/^[\\w-]{8,100}$/.test(key))\n    throw new AppError(400, "C\u1EA7n Idempotency-Key h\u1EE3p l\u1EC7.");\n  const hash = digest(JSON.stringify(payload));\n  const execute = async () =>\n    db.$transaction(\n      async (tx) => {\n        // Serialize retries of the same operation across processes and connections.\n        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${ctx.hotelId + ":" + key}, 0))`;\n        const previous = await tx.idempotency.findUnique({\n          where: { hotelId_key: { hotelId: ctx.hotelId, key } },\n        });\n        if (previous) {\n          if (previous.operation !== operation || previous.requestHash !== hash)\n            throw new AppError(409, "Kh\xF3a g\u1EEDi l\u1EB7p \u0111\xE3 d\xF9ng cho n\u1ED9i dung kh\xE1c.");\n          return previous.response;\n        }\n        const result = await work(tx);\n        const response = JSON.parse(JSON.stringify(result));\n        await tx.idempotency.create({\n          data: {\n            hotelId: ctx.hotelId,\n            key,\n            operation,\n            requestHash: hash,\n            response,\n          },\n        });\n        return response;\n      },\n      { timeout: 15000 },\n    );\n  return execute();\n}\nexport async function saveCustomer(\n  tx: Transaction,\n  hotelId: string,\n  input: unknown,\n) {\n  if (\n    typeof input === "object" &&\n    input &&\n    "id" in input &&\n    typeof input.id === "string"\n  ) {\n    await tx.$queryRaw`SELECT id FROM "Customer" WHERE id=${input.id} AND "hotelId"=${hotelId} FOR UPDATE`;\n    const customer = await tx.customer.findFirst({\n      where: { id: input.id, hotelId, deletedAt: null },\n    });\n    if (!customer) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch.");\n    return customer;\n  }\n  const data = guestInput.parse(input);\n  const identityHash = lookupHash(hotelId, data.identity);\n  const existing = await tx.customer.upsert({\n    where: { hotelId_identityHash: { hotelId, identityHash } },\n    update: {},\n    create: {\n      hotelId,\n      name: data.name,\n      identityHash,\n      identityEncrypted: encrypt(data.identity),\n      phoneEncrypted: data.phone ? encrypt(data.phone) : null,\n      phoneHash: data.phone ? lookupHash(hotelId, data.phone) : null,\n      birthDate: data.birthDate,\n      notes: data.notes,\n    },\n  });\n  if (existing.deletedAt)\n    return tx.customer.update({\n      where: { id: existing.id },\n      data: {\n        deletedAt: null,\n        name: data.name,\n        identityEncrypted: encrypt(data.identity),\n        phoneEncrypted: data.phone ? encrypt(data.phone) : null,\n        phoneHash: data.phone ? lookupHash(hotelId, data.phone) : null,\n        birthDate: data.birthDate,\n        notes: data.notes,\n      },\n    });\n  return existing;\n}\nexport async function checkIn(ctx: Context, input: unknown, key: string) {\n  const data = checkInInput.parse(input);\n  return idempotent(ctx, key, "check-in", data, async (tx) => {\n    const { room, snapshot } = await snapshotFor(\n      tx,\n      ctx,\n      data.roomId,\n      data.planId,\n      data.rentalType,\n    );\n    if (\n      await tx.stay.findFirst({\n        where: { hotelId: ctx.hotelId, roomId: room.id, status: "ACTIVE" },\n      })\n    )\n      throw new AppError(409, "Ph\xF2ng v\u1EEBa \u0111\u01B0\u1EE3c nh\u1EADn b\u1EDFi l\u1EC5 t\xE2n kh\xE1c.");\n    if (data.guests.length > room.capacity)\n      throw new AppError(400, "S\u1ED1 kh\xE1ch v\u01B0\u1EE3t s\u1EE9c ch\u1EE9a c\u1EE7a ph\xF2ng.");\n    const now = new Date();\n    if (data.plannedCheckout && new Date(data.plannedCheckout) < now)\n      throw new AppError(400, "Gi\u1EDD tr\u1EA3 d\u1EF1 ki\u1EBFn ph\u1EA3i sau gi\u1EDD nh\u1EADn.");\n    const customers = [];\n    for (const guest of data.guests)\n      customers.push(await saveCustomer(tx, ctx.hotelId, guest));\n    if (new Set(customers.map((c) => c.id)).size !== customers.length)\n      throw new AppError(400, "Danh s\xE1ch kh\xE1ch b\u1ECB tr\xF9ng.");\n    const stay = await tx.stay.create({\n      data: {\n        hotelId: ctx.hotelId,\n        roomId: room.id,\n        rentalType: data.rentalType,\n        checkIn: now,\n        deadline: deadlineFor(\n          now,\n          data.rentalType,\n          snapshot.timezone,\n          snapshot.overnightCheckoutHour,\n        ),\n        plannedCheckout: data.plannedCheckout,\n        createdBy: ctx.user.name,\n        guests: {\n          create: customers.map((c, i) => ({\n            customerId: c.id,\n            primary: i === 0,\n          })),\n        },\n        snapshot: {\n          create: { data: snapshot as unknown as Prisma.InputJsonValue },\n        },\n      },\n    });\n    await tx.customer.updateMany({\n      where: { hotelId: ctx.hotelId, id: { in: customers.map((c) => c.id) } },\n      data: { lastVisit: now },\n    });\n    await audit(tx, ctx, "CHECK_IN", stay.id);\n    return stay;\n  });\n}\nexport async function checkout(\n  ctx: Context,\n  stayId: string,\n  input: unknown,\n  key: string,\n) {\n  const data = checkoutInput.parse(input);\n  if (\n    data.discount &&\n    ctx.member.role !== "OWNER" &&\n    !ctx.member.permissions.includes("discount")\n  )\n    throw new AppError(403, "B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n gi\u1EA3m gi\xE1.");\n  return idempotent(ctx, key, `checkout:${stayId}`, data, async (tx) => {\n    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;\n    const stay = await tx.stay.findFirst({\n      where: { id: stayId, hotelId: ctx.hotelId },\n      include: {\n        snapshot: true,\n        pricingChanges: { orderBy: { startsAt: "asc" } },\n        charges: { where: { voidedAt: null } },\n      },\n    });\n    if (!stay) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y l\u01B0\u1EE3t \u1EDF.");\n    const existing = await tx.invoice.findFirst({\n      where: { stayId, hotelId: ctx.hotelId },\n      include: { payments: true },\n    });\n    if (existing) return existing;\n    const room = await lockRoom(tx, ctx.hotelId, stay.roomId);\n    const now = new Date();\n    const snapshot = stay.snapshot!.data as unknown as PriceSnapshot;\n    const detail = calculateStayPrice(\n      snapshot,\n      stay.checkIn,\n      now,\n      stay.pricingChanges.map((c) => ({\n        startsAt: c.startsAt,\n        snapshot: c.snapshot as unknown as PriceSnapshot,\n      })),\n    );\n    const invoiceExtras = [...stay.charges, ...data.extras];\n    const extraTotal = invoiceExtras.reduce(\n      (sum, item) => sum + item.amount,\n      0,\n    );\n    const total = detail.total + extraTotal - data.discount;\n    if (!Number.isSafeInteger(total) || total < 0 || total > 2147483647)\n      throw new AppError(400, "T\u1ED5ng ti\u1EC1n ho\u1EB7c gi\u1EA3m gi\xE1 kh\xF4ng h\u1EE3p l\u1EC7.");\n    const paid = data.paymentAmount ?? total;\n    // Read current debt settings under the transaction.\n    const hotel = await tx.hotel.update({\n      where: { id: ctx.hotelId },\n      data: { invoiceSequence: { increment: 1 } },\n    });\n    if (paid > total || (!hotel.allowDebt && paid !== total))\n      throw new AppError(400, "C\u1EA7n thu \u0111\u1EE7 ti\u1EC1n theo ch\xEDnh s\xE1ch kh\xE1ch s\u1EA1n.");\n    const number = `HY-${hotel.invoiceSequence.toString().padStart(6, "0")}`;\n    const invoice = await tx.invoice.create({\n      data: {\n        hotelId: ctx.hotelId,\n        stayId,\n        number,\n        total,\n        discount: data.discount,\n        issuedBy: ctx.user.name,\n        hotelSnapshot: {\n          name: hotel.name,\n          address: hotel.address,\n          phone: hotel.phone,\n          currency: snapshot.currency,\n          timezone: snapshot.timezone,\n          roomName: room.name,\n        },\n        detail: detail as unknown as Prisma.InputJsonValue,\n        items: {\n          create: [\n            ...(detail.segments.length\n              ? detail.segments.map((segment, index) => ({\n                  description: `Ch\u1EB7ng ${index + 1} \xB7 ${segment.name} \xB7 ${{ HOURLY: "Theo gi\u1EDD", DAILY: "Theo ng\xE0y", OVERNIGHT: "Qua \u0111\xEAm" }[segment.rentalType]}${segment.reclassified ? " (ch\u1ED1t theo gi\u1EDD)" : ""} \xB7 ${new Date(segment.checkIn).toLocaleString("vi-VN", { timeZone: snapshot.timezone, hour12: false })} - ${new Date(segment.checkOut).toLocaleString("vi-VN", { timeZone: snapshot.timezone, hour12: false })}`,\n                  amount: segment.total,\n                }))\n              : [\n                  {\n                    description: `Ti\u1EC1n ph\xF2ng \xB7 ${detail.tariffName}`,\n                    amount: detail.base,\n                  },\n                  { description: "Gi\u1EDD ti\u1EBFp theo", amount: detail.hourlyFee },\n                  {\n                    description: "Ph\u1EE5 thu qu\xE1 gi\u1EDD",\n                    amount: detail.overtimeFee,\n                  },\n                ]),\n            ...invoiceExtras.map(({ description, amount }) => ({\n              description,\n              amount,\n            })),\n            { description: "Gi\u1EA3m gi\xE1", amount: -data.discount },\n          ].map((item) => ({ ...item })),\n        },\n        payments: {\n          create: paid\n            ? [\n                {\n                  amount: paid,\n                  method: data.paymentMethod,\n                  recordedBy: ctx.user.name,\n                },\n              ]\n            : [],\n        },\n      },\n      include: { payments: true, items: true },\n    });\n    await tx.stay.update({\n      where: { id: stayId },\n      data: { status: "CHECKED_OUT", checkOut: now },\n    });\n    await tx.room.update({\n      where: { id: stay.roomId },\n      data: {\n        operationalStatus: "CLEANING",\n      },\n    });\n    await audit(tx, ctx, "CHECK_OUT", invoice.id);\n    return invoice;\n  });\n}\nexport async function recordPayment(\n  ctx: Context,\n  invoiceId: string,\n  input: unknown,\n  key: string,\n) {\n  const data = paymentInput.parse(input);\n  return idempotent(ctx, key, `payment:${invoiceId}`, data, async (tx) => {\n    await tx.$queryRaw`SELECT id FROM "Invoice" WHERE id=${invoiceId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;\n    const invoice = await tx.invoice.findFirst({\n      where: { id: invoiceId, hotelId: ctx.hotelId },\n      include: { payments: true },\n    });\n    if (!invoice) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y h\xF3a \u0111\u01A1n.");\n    const remaining =\n      invoice.total - invoice.payments.reduce((sum, p) => sum + p.amount, 0);\n    if (data.amount > remaining)\n      throw new AppError(400, "S\u1ED1 ti\u1EC1n v\u01B0\u1EE3t c\xF4ng n\u1EE3.");\n    const payment = await tx.payment.create({\n      data: {\n        hotelId: ctx.hotelId,\n        invoiceId,\n        ...data,\n        recordedBy: ctx.user.name,\n      },\n    });\n    await audit(tx, ctx, "PAYMENT", payment.id);\n    return payment;\n  });\n}\nexport async function roomDashboard(ctx: Context) {\n  const rows = await db.room.findMany({\n    where: { hotelId: ctx.hotelId },\n    include: {\n      floor: true,\n      category: true,\n      facilities: { include: { facility: true } },\n      stays: {\n        where: { status: "ACTIVE" },\n        include: {\n          snapshot: true,\n          charges: { where: { voidedAt: null }, orderBy: { createdAt: "asc" } },\n          pricingChanges: { orderBy: { startsAt: "asc" } },\n          guests: {\n            include: { customer: { select: { id: true, name: true } } },\n          },\n        },\n      },\n    },\n    orderBy: { name: "asc" },\n  });\n  const now = new Date();\n  return rows.map((room) => {\n    const stay = room.stays[0];\n    const snapshot = stay?.snapshot?.data as unknown as PriceSnapshot;\n    const roomPrice = stay\n      ? calculateStayPrice(\n          snapshot,\n          stay.checkIn,\n          now,\n          stay.pricingChanges.map((c) => ({\n            startsAt: c.startsAt,\n            snapshot: c.snapshot as unknown as PriceSnapshot,\n          })),\n        )\n      : null;\n    const extrasTotal =\n      stay?.charges.reduce((sum, charge) => sum + charge.amount, 0) ?? 0;\n    return {\n      ...room,\n      stays: undefined,\n      stay: stay\n        ? {\n            ...stay,\n            currentSnapshot: stay.pricingChanges.at(-1)?.snapshot ?? snapshot,\n          }\n        : null,\n      estimate: roomPrice\n        ? {\n            ...roomPrice,\n            roomTotal: roomPrice.total,\n            extrasTotal,\n            total: roomPrice.total + extrasTotal,\n          }\n        : null,\n      status: stay\n        ? roomPrice!.status\n        : !room.active\n          ? "INACTIVE"\n          : room.operationalStatus === "READY"\n            ? "AVAILABLE"\n            : room.operationalStatus,\n    };\n  });\n}\nexport async function reports(\n  ctx: Context,\n  from: string,\n  to: string,\n  filters: {\n    roomId?: string;\n    categoryId?: string;\n    rentalType?: string;\n    method?: string;\n  } = {},\n) {\n  const { start, end } = localRange(from, to, ctx.hotel.timezone);\n  const stayWhere = {\n    hotelId: ctx.hotelId,\n    ...(filters.roomId ? { roomId: filters.roomId } : {}),\n    ...(filters.categoryId ? { room: { categoryId: filters.categoryId } } : {}),\n    ...(filters.rentalType ? { rentalType: filters.rentalType } : {}),\n  };\n  const payments = await db.payment.findMany({\n    where: {\n      hotelId: ctx.hotelId,\n      createdAt: { gte: start, lt: end },\n      ...(filters.method ? { method: filters.method } : {}),\n      invoice: { stay: stayWhere },\n    },\n    include: {\n      invoice: {\n        include: {\n          stay: { include: { room: { include: { category: true } } } },\n        },\n      },\n    },\n  });\n  const invoices = await db.invoice.findMany({\n    where: {\n      hotelId: ctx.hotelId,\n      createdAt: { gte: start, lt: end },\n      stay: stayWhere,\n    },\n    include: { payments: true },\n  });\n  const stays = await db.stay.findMany({\n    where: {\n      hotelId: ctx.hotelId,\n      ...(filters.rentalType ? { rentalType: filters.rentalType } : {}),\n      checkIn: { lt: end },\n      OR: [{ checkOut: null }, { checkOut: { gt: start } }],\n    },\n    include: {\n      room: true,\n      moves: {\n        orderBy: { startsAt: "asc" },\n        include: { fromRoom: true, toRoom: true },\n      },\n    },\n  });\n  const phases = stays\n    .flatMap((stay) => {\n      let room = stay.moves[0]?.fromRoom ?? stay.room;\n      let entered = stay.checkIn;\n      const parts = [];\n      for (const move of stay.moves) {\n        parts.push({\n          room,\n          entered,\n          left: move.startsAt,\n          first: entered.getTime() === stay.checkIn.getTime(),\n          last: false,\n        });\n        room = move.toRoom;\n        entered = move.startsAt;\n      }\n      parts.push({\n        room,\n        entered,\n        left: stay.checkOut,\n        first: stay.moves.length === 0,\n        last: true,\n      });\n      return parts;\n    })\n    .filter(\n      (phase) =>\n        (!filters.roomId || phase.room.id === filters.roomId) &&\n        (!filters.categoryId || phase.room.categoryId === filters.categoryId),\n    );\n  const availability = await db.roomAvailability.findMany({\n    where: {\n      hotelId: ctx.hotelId,\n      startedAt: { lt: end },\n      OR: [{ endedAt: null }, { endedAt: { gt: start } }],\n      ...(filters.roomId ? { roomId: filters.roomId } : {}),\n      ...(filters.categoryId\n        ? { room: { categoryId: filters.categoryId } }\n        : {}),\n    },\n  });\n  const occupiedMs = phases.reduce(\n    (sum, phase) =>\n      sum +\n      Math.max(\n        0,\n        Math.min(\n          phase.left?.getTime() ?? Date.now(),\n          end.getTime(),\n          Date.now(),\n        ) - Math.max(phase.entered.getTime(), start.getTime()),\n      ),\n    0,\n  );\n  const daily: Record<string, number> = {};\n  const roomRevenue: Record<string, number> = {};\n  const rentalTypes: Record<string, number> = {};\n  for (const payment of payments) {\n    const date = Temporal.Instant.from(payment.createdAt.toISOString())\n      .toZonedDateTimeISO(ctx.hotel.timezone)\n      .toPlainDate()\n      .toString();\n    daily[date] = (daily[date] ?? 0) + payment.amount;\n    const room = payment.invoice.stay.room.name;\n    roomRevenue[room] = (roomRevenue[room] ?? 0) + payment.amount;\n    const type = payment.invoice.stay.rentalType;\n    rentalTypes[type] = (rentalTypes[type] ?? 0) + payment.amount;\n  }\n  const denominator = availability.reduce(\n    (sum, interval) =>\n      sum +\n      Math.max(\n        0,\n        Math.min(\n          interval.endedAt?.getTime() ?? Date.now(),\n          end.getTime(),\n          Date.now(),\n        ) - Math.max(interval.startedAt.getTime(), start.getTime()),\n      ),\n    0,\n  );\n  return {\n    collected: payments.reduce((sum, p) => sum + p.amount, 0),\n    outstanding: invoices.reduce(\n      (sum, i) => sum + i.total - i.payments.reduce((n, p) => n + p.amount, 0),\n      0,\n    ),\n    occupancy: denominator\n      ? Math.min(100, (occupiedMs / denominator) * 100)\n      : 0,\n    checkIns: phases.filter(\n      (p) => p.first && p.entered >= start && p.entered < end,\n    ).length,\n    checkOuts: phases.filter(\n      (p) => p.last && p.left && p.left >= start && p.left < end,\n    ).length,\n    daily: Object.entries(daily)\n      .sort()\n      .map(([date, revenue]) => ({ date, revenue })),\n    roomRevenue,\n    rentalTypes,\n    payments: payments.map((p) => ({\n      id: p.id,\n      amount: p.amount,\n      method: p.method,\n      createdAt: p.createdAt,\n      invoice: p.invoice.number,\n      room: p.invoice.stay.room.name,\n    })),\n  };\n}\nexport async function initializeHotel(\n  tx: Transaction,\n  name: string,\n  userId: string,\n  withRooms = false,\n) {\n  const hotel = await tx.hotel.create({\n    data: {\n      name,\n      memberships: { create: { userId, role: "OWNER" } },\n      policies: { create: {} },\n    },\n  });\n  const categories: Record<string, string> = {};\n  for (const category of ["Ph\xF2ng th\u01B0\u1EDDng", "\u0110\xF4i l\u1EDBn", "\u0110\xF4i nh\u1ECF", "P04"])\n    categories[category] = (\n      await tx.roomCategory.create({\n        data: { hotelId: hotel.id, name: category },\n      })\n    ).id;\n  const definitions = [\n    ["L\u1EA1nh", 60000, 20000, 250000, 200000, ["Ph\xF2ng th\u01B0\u1EDDng"]],\n    ["Qu\u1EA1t", 50000, 10000, 200000, 150000, ["Ph\xF2ng th\u01B0\u1EDDng"]],\n    ["\u0110\xF4i l\u1EDBn", 80000, 20000, 350000, 300000, ["\u0110\xF4i l\u1EDBn"]],\n    ["\u0110\xF4i nh\u1ECF", 80000, 20000, 300000, 250000, ["\u0110\xF4i nh\u1ECF"]],\n    ["P04 \xB7 L\u1EA1nh", 60000, 20000, 150000, 100000, ["P04"]],\n    ["P04 \xB7 Qu\u1EA1t", 50000, 10000, 150000, 100000, ["P04"]],\n  ] as const;\n  for (const [\n    plan,\n    firstHour,\n    subsequentHour,\n    daily,\n    overnight,\n    eligible,\n  ] of definitions)\n    await tx.pricingPlan.create({\n      data: {\n        hotelId: hotel.id,\n        name: plan,\n        firstHour,\n        subsequentHour,\n        daily,\n        overnight,\n        categories: {\n          create: eligible.map((c) => ({ categoryId: categories[c] })),\n        },\n      },\n    });\n  const ac = await tx.facility.create({\n    data: { hotelId: hotel.id, name: "M\xE1y l\u1EA1nh" },\n  });\n  const fan = await tx.facility.create({\n    data: { hotelId: hotel.id, name: "Qu\u1EA1t" },\n  });\n  if (withRooms)\n    for (let floorNumber = 1; floorNumber <= 3; floorNumber++) {\n      const floor = await tx.floor.create({\n        data: {\n          hotelId: hotel.id,\n          name: `T\u1EA7ng ${floorNumber}`,\n          sortOrder: floorNumber,\n        },\n      });\n      for (let roomNumber = 1; roomNumber <= 8; roomNumber++) {\n        const category =\n          roomNumber === 1\n            ? "\u0110\xF4i l\u1EDBn"\n            : roomNumber === 8\n              ? "\u0110\xF4i nh\u1ECF"\n              : roomNumber === 4\n                ? "P04"\n                : "Ph\xF2ng th\u01B0\u1EDDng";\n        await tx.room.create({\n          data: {\n            hotelId: hotel.id,\n            floorId: floor.id,\n            categoryId: categories[category],\n            name: `${floorNumber}0${roomNumber}`,\n            capacity: category.startsWith("\u0110\xF4i") ? 4 : 2,\n            facilities: {\n              create: [ac.id, fan.id].map((facilityId) => ({ facilityId })),\n            },\n          },\n        });\n      }\n    }\n  return hotel;\n}\nexport async function createOwner(\n  email: string,\n  name: string,\n  password: string,\n) {\n  return db.user.create({\n    data: {\n      email: email.toLowerCase(),\n      name,\n      passwordHash: await hashPassword(password),\n    },\n  });\n}\n\nexport async function addCharge(\n  ctx: Context,\n  stayId: string,\n  input: unknown,\n  key: string,\n) {\n  const data = chargeInput.parse(input);\n  return idempotent(ctx, key, `charge:${stayId}`, data, async (tx) => {\n    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;\n    const stay = await tx.stay.findFirst({\n      where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },\n    });\n    if (!stay)\n      throw new AppError(409, "L\u01B0\u1EE3t \u1EDF \u0111\xE3 k\u1EBFt th\xFAc ho\u1EB7c kh\xF4ng t\u1ED3n t\u1EA1i.");\n    const charge = await tx.stayCharge.create({\n      data: { hotelId: ctx.hotelId, stayId, ...data, createdBy: ctx.user.name },\n    });\n    await audit(tx, ctx, "CHARGE_ADDED", charge.id);\n    return charge;\n  });\n}\nexport async function voidCharge(\n  ctx: Context,\n  stayId: string,\n  chargeId: string,\n  key: string,\n) {\n  return idempotent(\n    ctx,\n    key,\n    `void-charge:${stayId}:${chargeId}`,\n    {},\n    async (tx) => {\n      await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;\n      if (\n        !(await tx.stay.findFirst({\n          where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },\n        }))\n      )\n        throw new AppError(409, "Ch\u1EC9 \u0111\u01B0\u1EE3c b\u1ECF kho\u1EA3n khi kh\xE1ch c\xF2n \u0111ang \u1EDF.");\n      const charge = await tx.stayCharge.findFirst({\n        where: { id: chargeId, stayId, hotelId: ctx.hotelId },\n      });\n      if (!charge) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y kho\u1EA3n ph\xE1t sinh.");\n      await tx.stayCharge.updateMany({\n        where: { id: chargeId, hotelId: ctx.hotelId, voidedAt: null },\n        data: { voidedAt: new Date() },\n      });\n      await audit(tx, ctx, "CHARGE_VOIDED", chargeId);\n      return { ok: true };\n    },\n  );\n}\n\nexport async function changeStayPricing(\n  ctx: Context,\n  stayId: string,\n  input: unknown,\n  key: string,\n  preview = false,\n  targetRoomId?: string,\n) {\n  const data = pricingChangeInput.parse(input);\n  const work = async (tx: Transaction) => {\n    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${ctx.hotelId + ":configuration"}, 0))`;\n    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;\n    const stay = await tx.stay.findFirst({\n      where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },\n      include: {\n        snapshot: true,\n        pricingChanges: { orderBy: { startsAt: "asc" } },\n      },\n    });\n    if (!stay)\n      throw new AppError(409, "L\u01B0\u1EE3t \u1EDF \u0111\xE3 k\u1EBFt th\xFAc ho\u1EB7c kh\xF4ng t\u1ED3n t\u1EA1i.");\n    if (targetRoomId) {\n      if (targetRoomId === stay.roomId)\n        throw new AppError(400, "H\xE3y ch\u1ECDn ph\xF2ng kh\xE1c.");\n      for (const roomId of [stay.roomId, targetRoomId].sort())\n        await lockRoom(tx, ctx.hotelId, roomId);\n      const destination = await tx.room.findFirstOrThrow({\n        where: { id: targetRoomId, hotelId: ctx.hotelId },\n      });\n      if (\n        await tx.stay.count({\n          where: {\n            hotelId: ctx.hotelId,\n            roomId: targetRoomId,\n            status: "ACTIVE",\n          },\n        })\n      )\n        throw new AppError(409, "Ph\xF2ng \u0111\xEDch \u0111\xE3 c\xF3 kh\xE1ch.");\n      const guests = await tx.stayGuest.count({\n        where: { hotelId: ctx.hotelId, stayId },\n      });\n      if (destination.capacity < guests)\n        throw new AppError(400, "Ph\xF2ng \u0111\xEDch kh\xF4ng \u0111\u1EE7 s\u1EE9c ch\u1EE9a.");\n    }\n    const last = stay.pricingChanges.at(-1);\n    if ((last?.id ?? null) !== data.expectedChangeId)\n      throw new AppError(409, "G\xF3i \u0111\xE3 \u0111\u01B0\u1EE3c \u0111\u1ED5i \u1EDF m\xE1y kh\xE1c. H\xE3y t\u1EA3i l\u1EA1i ph\xF2ng.");\n    const initial = stay.snapshot!.data as unknown as PriceSnapshot;\n    const current = (last?.snapshot ?? initial) as unknown as PriceSnapshot;\n    if (\n      !targetRoomId &&\n      current.planId === data.planId &&\n      current.rentalType === data.rentalType\n    )\n      throw new AppError(400, "H\xE3y ch\u1ECDn g\xF3i ho\u1EB7c lo\u1EA1i thu\xEA m\u1EDBi.");\n    const { snapshot } = await snapshotFor(\n      tx,\n      ctx,\n      targetRoomId ?? stay.roomId,\n      data.planId,\n      data.rentalType,\n    );\n    snapshot.conversion = undefined;\n    if (targetRoomId) snapshot.restartHourlyCycle = true;\n    if (!targetRoomId && data.rentalType === "HOURLY")\n      snapshot.hourlyGrace = current.hourlyGrace;\n    const now = new Date();\n    if (last && now <= last.startsAt)\n      throw new AppError(409, "H\xE3y th\u1EED l\u1EA1i sau m\u1ED9t l\xE1t.");\n    const changes: PricingChange[] = stay.pricingChanges.map((c) => ({\n      startsAt: c.startsAt,\n      snapshot: c.snapshot as unknown as PriceSnapshot,\n    }));\n    const before = calculateStayPrice(initial, stay.checkIn, now, changes);\n    const after = calculateStayPrice(initial, stay.checkIn, now, [\n      ...changes,\n      { startsAt: now, snapshot },\n    ]);\n    if (preview)\n      return {\n        startsAt: now,\n        before,\n        after,\n        snapshot,\n        expectedChangeId: last?.id ?? null,\n      };\n    const saved = await tx.stayPricingChange.create({\n      data: {\n        hotelId: ctx.hotelId,\n        stayId,\n        startsAt: now,\n        snapshot: JSON.parse(JSON.stringify(snapshot)),\n        changedBy: ctx.user.name,\n      },\n    });\n    await tx.stay.update({\n      where: { id: stayId },\n      data: {\n        ...(targetRoomId ? { roomId: targetRoomId } : {}),\n        rentalType: data.rentalType,\n        deadline: deadlineFor(\n          now,\n          data.rentalType,\n          snapshot.timezone,\n          snapshot.overnightCheckoutHour,\n        ),\n      },\n    });\n    if (targetRoomId) {\n      await tx.roomMove.create({\n        data: {\n          hotelId: ctx.hotelId,\n          stayId,\n          fromRoomId: stay.roomId,\n          toRoomId: targetRoomId,\n          startsAt: now,\n          movedBy: ctx.user.name,\n        },\n      });\n      const hotel = await tx.hotel.findUniqueOrThrow({\n        where: { id: ctx.hotelId },\n      });\n      await tx.room.update({\n        where: { id: stay.roomId },\n        data: {\n          operationalStatus: hotel.cleaningRequired ? "CLEANING" : "READY",\n        },\n      });\n      await audit(tx, ctx, "ROOM_MOVED", stayId);\n    }\n    await audit(tx, ctx, "STAY_PRICING_CHANGED", saved.id);\n    return { id: saved.id, startsAt: now, after };\n  };\n  return preview\n    ? db.$transaction(work)\n    : idempotent(\n        ctx,\n        key,\n        targetRoomId ? `move-room:${stayId}` : `change-pricing:${stayId}`,\n        targetRoomId ? { ...data, roomId: targetRoomId } : data,\n        work,\n      );\n}\nexport async function deleteCustomer(\n  ctx: Context,\n  customerId: string,\n  key: string,\n) {\n  return idempotent(\n    ctx,\n    key,\n    `delete-customer:${customerId}`,\n    {},\n    async (tx) => {\n      await tx.$queryRaw`SELECT id FROM "Customer" WHERE id=${customerId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;\n      const customer = await tx.customer.findFirst({\n        where: { id: customerId, hotelId: ctx.hotelId, deletedAt: null },\n      });\n      if (!customer) throw new AppError(404, "Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch.");\n      const hasHistory = await tx.stayGuest.count({\n        where: { hotelId: ctx.hotelId, customerId },\n      });\n      if (hasHistory)\n        await tx.customer.update({\n          where: { id: customerId },\n          data: { deletedAt: new Date() },\n        });\n      else await tx.customer.delete({ where: { id: customerId } });\n      await audit(\n        tx,\n        ctx,\n        hasHistory ? "CUSTOMER_ARCHIVED" : "CUSTOMER_DELETED",\n        customerId,\n      );\n      return { id: customerId, archived: Boolean(hasHistory) };\n    },\n  );\n}\n\nexport async function extendStay(\n  ctx: Context,\n  stayId: string,\n  input: unknown,\n  key: string,\n) {\n  const data = extendStayInput.parse(input);\n  return idempotent(ctx, key, `extend-stay:${stayId}`, data, async (tx) => {\n    await tx.$queryRaw`SELECT id FROM "Stay" WHERE id=${stayId} AND "hotelId"=${ctx.hotelId} FOR UPDATE`;\n    const stay = await tx.stay.findFirst({\n      where: { id: stayId, hotelId: ctx.hotelId, status: "ACTIVE" },\n    });\n    if (!stay)\n      throw new AppError(409, "L\u01B0\u1EE3t \u1EDF \u0111\xE3 k\u1EBFt th\xFAc ho\u1EB7c kh\xF4ng t\u1ED3n t\u1EA1i.");\n    if (\n      (stay.plannedCheckout?.toISOString() ?? null) !==\n      data.expectedPlannedCheckout\n    )\n      throw new AppError(\n        409,\n        "Gi\u1EDD h\u1EB9n tr\u1EA3 \u0111\xE3 \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt. H\xE3y t\u1EA3i l\u1EA1i ph\xF2ng.",\n      );\n    const next = new Date(data.plannedCheckout);\n    if (\n      next.getTime() <=\n      Math.max(\n        Date.now(),\n        (stay.plannedCheckout ?? stay.deadline ?? stay.checkIn).getTime(),\n      )\n    )\n      throw new AppError(\n        400,\n        "Gi\u1EDD h\u1EB9n m\u1EDBi ph\u1EA3i sau gi\u1EDD h\u1EB9n hi\u1EC7n t\u1EA1i v\xE0 th\u1EDDi \u0111i\u1EC3m hi\u1EC7n t\u1EA1i.",\n      );\n    await tx.stay.update({\n      where: { id: stayId },\n      data: { plannedCheckout: next },\n    });\n    await audit(tx, ctx, "STAY_EXTENDED", stayId);\n    return { id: stayId, plannedCheckout: next };\n  });\n}\n\nexport async function setRoomStatus(\n  ctx: Context,\n  roomId: string,\n  input: unknown,\n  key: string,\n) {\n  const data = zRoomStatus.parse(input);\n  return idempotent(ctx, key, `room-status:${roomId}`, data, async (tx) => {\n    await lockRoom(tx, ctx.hotelId, roomId);\n    if (\n      await tx.stay.count({\n        where: { hotelId: ctx.hotelId, roomId, status: "ACTIVE" },\n      })\n    )\n      throw new AppError(\n        409,\n        "Ph\xF2ng \u0111ang c\xF3 kh\xE1ch. H\xE3y tr\u1EA3 ho\u1EB7c chuy\u1EC3n ph\xF2ng tr\u01B0\u1EDBc.",\n      );\n    const room = await tx.room.update({\n      where: { id: roomId },\n      data: { operationalStatus: data.operationalStatus },\n    });\n    await audit(tx, ctx, "ROOM_STATUS_CHANGED", room.id);\n    return room;\n  });\n}\n', "src/server/validation.ts": 'import { z } from "zod";\nconst amount = z.number().int().min(0).max(100_000_000);\nconst id = z.string().min(1).max(100);\nexport const guestInput = z.object({\n  id: id.optional(),\n  name: z.string().trim().min(2).max(160),\n  identity: z.string().trim().min(3).max(64),\n  phone: z.string().trim().max(30).optional(),\n  birthDate: z.string().date().optional(),\n  notes: z.string().max(2000).default(""),\n});\nexport const checkInInput = z.object({\n  roomId: id,\n  planId: id,\n  rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]),\n  guests: z\n    .array(z.union([z.object({ id }), guestInput]))\n    .min(1)\n    .max(20),\n  plannedCheckout: z.string().datetime().optional(),\n});\nexport const checkoutInput = z.object({\n  paymentMethod: z.enum(["CASH", "TRANSFER"]),\n  paymentAmount: amount.optional(),\n  discount: amount.default(0),\n  extras: z\n    .array(z.object({ description: z.string().trim().min(1).max(200), amount }))\n    .max(30)\n    .default([]),\n});\nexport const paymentInput = z.object({\n  amount: amount.refine((n) => n > 0),\n  method: z.enum(["CASH", "TRANSFER"]),\n});\nexport const planInput = z.object({\n  name: z.string().trim().min(1).max(100),\n  firstHour: amount,\n  subsequentHour: amount,\n  daily: amount,\n  overnight: amount,\n  hourlyEnabled: z.boolean().default(true),\n  dailyEnabled: z.boolean().default(true),\n  overnightEnabled: z.boolean().default(true),\n  active: z.boolean().default(true),\n  categoryIds: z.array(id).min(1),\n});\nexport const roomInput = z.object({\n  names: z.array(z.string().trim().min(1).max(60)).min(1).max(100),\n  floorId: id,\n  categoryId: id,\n  capacity: z.number().int().min(1).max(20).default(2),\n  notes: z.string().max(2000).default(""),\n  facilityIds: z.array(id).default([]),\n});\nexport const roomPatch = z.object({\n  name: z.string().trim().min(1).max(60).optional(),\n  floorId: id.optional(),\n  categoryId: id.optional(),\n  capacity: z.number().int().min(1).max(20).optional(),\n  notes: z.string().max(2000).optional(),\n  active: z.boolean().optional(),\n  operationalStatus: z.enum(["READY", "MAINTENANCE", "CLEANING"]).optional(),\n  facilityIds: z.array(id).optional(),\n  customPrices: z\n    .record(\n      id,\n      z.object({\n        firstHour: amount,\n        subsequentHour: amount,\n        daily: amount,\n        overnight: amount,\n      }),\n    )\n    .nullable()\n    .optional(),\n});\nexport const settingsInput = z.object({\n  name: z.string().trim().min(2).max(160),\n  address: z.string().max(300),\n  phone: z.string().max(40),\n  logo: z\n    .string()\n    .max(500000)\n    .refine(\n      (v) =>\n        v === "" ||\n        /^data:image\\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v),\n      "Ch\u1EC9 ch\u1EA5p nh\u1EADn \u1EA3nh PNG, JPEG ho\u1EB7c WebP.",\n    ),\n  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),\n  timezone: z.string().refine((v) => {\n    try {\n      new Intl.DateTimeFormat("vi", { timeZone: v });\n      return true;\n    } catch {\n      return false;\n    }\n  }),\n  currency: z\n    .string()\n    .regex(/^[A-Z]{3}$/)\n    .refine((v) => {\n      try {\n        return Intl.supportedValuesOf("currency").includes(v);\n      } catch {\n        return false;\n      }\n    }),\n  allowDebt: z.boolean(),\n  cleaningRequired: z.literal(true).default(true),\n});\nexport const policyInput = z\n  .object({\n    hourlyGrace: z.number().int().min(0).max(59),\n    overtimeGrace: z.number().int().min(0).max(120),\n    overtimePrice: amount,\n    overnightCheckoutHour: z.number().int().min(0).max(23),\n    conversionAfterHours: z.number().int().min(1).max(720).nullable(),\n    conversionRentalType: z.enum(["DAILY", "OVERNIGHT"]).nullable(),\n    conversionPlanId: id.nullable(),\n  })\n  .refine(\n    (v) =>\n      v.conversionAfterHours === null ||\n      (v.conversionRentalType !== null && v.conversionPlanId !== null),\n    "C\u1EA7n ch\u1ECDn g\xF3i v\xE0 lo\u1EA1i thu\xEA \u0111\xEDch.",\n  );\n\nexport const chargeInput = z.object({\n  description: z.string().trim().min(1).max(200),\n  amount: amount.refine((n) => n > 0, "S\u1ED1 ti\u1EC1n ph\u1EA3i l\u1EDBn h\u01A1n 0."),\n});\n\nexport const pricingChangeInput = z.object({\n  planId: z.string().min(1),\n  rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]),\n  expectedChangeId: z.string().nullable(),\n});\nexport const moveRoomInput = pricingChangeInput.extend({\n  roomId: z.string().min(1),\n});\nexport const extendStayInput = z.object({\n  plannedCheckout: z.string().datetime(),\n  expectedPlannedCheckout: z.string().datetime().nullable(),\n});\n\nexport const zRoomStatus = z.object({\n  operationalStatus: z.enum(["READY", "CLEANING", "MAINTENANCE"]),\n});\n', "prisma/migrations/202611300001_initial/migration.sql": `-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RateLimit" (
    "id" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,
    "expiresAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "RateLimit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Hotel" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT NOT NULL DEFAULT '',
    "phone" TEXT NOT NULL DEFAULT '',
    "logo" TEXT NOT NULL DEFAULT '',
    "primaryColor" TEXT NOT NULL DEFAULT '#BE607F',
    "currency" TEXT NOT NULL DEFAULT 'VND',
    "timezone" TEXT NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
    "allowDebt" BOOLEAN NOT NULL DEFAULT false,
    "cleaningRequired" BOOLEAN NOT NULL DEFAULT false,
    "invoiceSequence" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Hotel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HotelMembership" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'RECEPTIONIST',
    "permissions" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "HotelMembership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Floor" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Floor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoomCategory" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "RoomCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Room" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "floorId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL DEFAULT 2,
    "notes" TEXT NOT NULL DEFAULT '',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "operationalStatus" TEXT NOT NULL DEFAULT 'READY',
    "customPrices" JSONB,

    CONSTRAINT "Room_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Facility" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Facility_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoomFacility" (
    "hotelId" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "facilityId" TEXT NOT NULL,

    CONSTRAINT "RoomFacility_pkey" PRIMARY KEY ("roomId","facilityId")
);

-- CreateTable
CREATE TABLE "PricingPlan" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "hourlyEnabled" BOOLEAN NOT NULL DEFAULT true,
    "dailyEnabled" BOOLEAN NOT NULL DEFAULT true,
    "overnightEnabled" BOOLEAN NOT NULL DEFAULT true,
    "firstHour" INTEGER NOT NULL,
    "subsequentHour" INTEGER NOT NULL,
    "daily" INTEGER NOT NULL,
    "overnight" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "version" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "PricingPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoomCategoryPricingPlan" (
    "hotelId" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "planId" TEXT NOT NULL,

    CONSTRAINT "RoomCategoryPricingPlan_pkey" PRIMARY KEY ("categoryId","planId")
);

-- CreateTable
CREATE TABLE "RentalPolicy" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "hourlyGrace" INTEGER NOT NULL DEFAULT 10,
    "overtimeGrace" INTEGER NOT NULL DEFAULT 30,
    "overtimePrice" INTEGER NOT NULL DEFAULT 20000,
    "overnightCheckoutHour" INTEGER NOT NULL DEFAULT 12,
    "conversionAfterHours" INTEGER,
    "conversionRentalType" TEXT,
    "conversionPlanId" TEXT,

    CONSTRAINT "RentalPolicy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Customer" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "identityEncrypted" TEXT NOT NULL,
    "identityHash" TEXT NOT NULL,
    "phoneEncrypted" TEXT,
    "phoneHash" TEXT,
    "birthDate" TEXT,
    "notes" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastVisit" TIMESTAMPTZ(3),

    CONSTRAINT "Customer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Stay" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "rentalType" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "checkIn" TIMESTAMPTZ(3) NOT NULL,
    "checkOut" TIMESTAMPTZ(3),
    "deadline" TIMESTAMPTZ(3),
    "plannedCheckout" TIMESTAMPTZ(3),
    "createdBy" TEXT NOT NULL,

    CONSTRAINT "Stay_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StayGuest" (
    "hotelId" TEXT NOT NULL,
    "stayId" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "primary" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "StayGuest_pkey" PRIMARY KEY ("stayId","customerId")
);

-- CreateTable
CREATE TABLE "StayPriceSnapshot" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "stayId" TEXT NOT NULL,
    "data" JSONB NOT NULL,

    CONSTRAINT "StayPriceSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Invoice" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "stayId" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "total" INTEGER NOT NULL,
    "discount" INTEGER NOT NULL DEFAULT 0,
    "issuedBy" TEXT NOT NULL,
    "hotelSnapshot" JSONB NOT NULL,
    "detail" JSONB NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Invoice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InvoiceItem" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "invoiceId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,

    CONSTRAINT "InvoiceItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Payment" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "invoiceId" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "method" TEXT NOT NULL,
    "recordedBy" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Idempotency" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "operation" TEXT NOT NULL,
    "requestHash" TEXT NOT NULL,
    "response" JSONB NOT NULL,

    CONSTRAINT "Idempotency_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Session_expiresAt_idx" ON "Session"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "HotelMembership_hotelId_userId_key" ON "HotelMembership"("hotelId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "Floor_id_hotelId_key" ON "Floor"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "Floor_hotelId_name_key" ON "Floor"("hotelId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "RoomCategory_id_hotelId_key" ON "RoomCategory"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "RoomCategory_hotelId_name_key" ON "RoomCategory"("hotelId", "name");

-- CreateIndex
CREATE INDEX "Room_hotelId_active_operationalStatus_idx" ON "Room"("hotelId", "active", "operationalStatus");

-- CreateIndex
CREATE UNIQUE INDEX "Room_id_hotelId_key" ON "Room"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "Room_hotelId_name_key" ON "Room"("hotelId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Facility_id_hotelId_key" ON "Facility"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "Facility_hotelId_name_key" ON "Facility"("hotelId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "PricingPlan_id_hotelId_key" ON "PricingPlan"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "PricingPlan_hotelId_name_key" ON "PricingPlan"("hotelId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "RentalPolicy_hotelId_version_key" ON "RentalPolicy"("hotelId", "version");

-- CreateIndex
CREATE INDEX "Customer_hotelId_phoneHash_idx" ON "Customer"("hotelId", "phoneHash");

-- CreateIndex
CREATE INDEX "Customer_hotelId_name_idx" ON "Customer"("hotelId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_id_hotelId_key" ON "Customer"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "Customer_hotelId_identityHash_key" ON "Customer"("hotelId", "identityHash");

-- CreateIndex
CREATE INDEX "Stay_hotelId_status_checkIn_idx" ON "Stay"("hotelId", "status", "checkIn");

-- CreateIndex
CREATE UNIQUE INDEX "Stay_id_hotelId_key" ON "Stay"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "StayPriceSnapshot_stayId_key" ON "StayPriceSnapshot"("stayId");

-- CreateIndex
CREATE UNIQUE INDEX "StayPriceSnapshot_stayId_hotelId_key" ON "StayPriceSnapshot"("stayId", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_stayId_key" ON "Invoice"("stayId");

-- CreateIndex
CREATE INDEX "Invoice_hotelId_createdAt_idx" ON "Invoice"("hotelId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_stayId_hotelId_key" ON "Invoice"("stayId", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_id_hotelId_key" ON "Invoice"("id", "hotelId");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_hotelId_number_key" ON "Invoice"("hotelId", "number");

-- CreateIndex
CREATE INDEX "Payment_hotelId_createdAt_idx" ON "Payment"("hotelId", "createdAt");

-- CreateIndex
CREATE INDEX "AuditLog_hotelId_createdAt_idx" ON "AuditLog"("hotelId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Idempotency_hotelId_key_key" ON "Idempotency"("hotelId", "key");

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HotelMembership" ADD CONSTRAINT "HotelMembership_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HotelMembership" ADD CONSTRAINT "HotelMembership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Floor" ADD CONSTRAINT "Floor_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoomCategory" ADD CONSTRAINT "RoomCategory_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_floorId_hotelId_fkey" FOREIGN KEY ("floorId", "hotelId") REFERENCES "Floor"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_categoryId_hotelId_fkey" FOREIGN KEY ("categoryId", "hotelId") REFERENCES "RoomCategory"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Facility" ADD CONSTRAINT "Facility_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoomFacility" ADD CONSTRAINT "RoomFacility_roomId_hotelId_fkey" FOREIGN KEY ("roomId", "hotelId") REFERENCES "Room"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoomFacility" ADD CONSTRAINT "RoomFacility_facilityId_hotelId_fkey" FOREIGN KEY ("facilityId", "hotelId") REFERENCES "Facility"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PricingPlan" ADD CONSTRAINT "PricingPlan_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoomCategoryPricingPlan" ADD CONSTRAINT "RoomCategoryPricingPlan_categoryId_hotelId_fkey" FOREIGN KEY ("categoryId", "hotelId") REFERENCES "RoomCategory"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoomCategoryPricingPlan" ADD CONSTRAINT "RoomCategoryPricingPlan_planId_hotelId_fkey" FOREIGN KEY ("planId", "hotelId") REFERENCES "PricingPlan"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RentalPolicy" ADD CONSTRAINT "RentalPolicy_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Stay" ADD CONSTRAINT "Stay_roomId_hotelId_fkey" FOREIGN KEY ("roomId", "hotelId") REFERENCES "Room"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StayGuest" ADD CONSTRAINT "StayGuest_stayId_hotelId_fkey" FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StayGuest" ADD CONSTRAINT "StayGuest_customerId_hotelId_fkey" FOREIGN KEY ("customerId", "hotelId") REFERENCES "Customer"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StayPriceSnapshot" ADD CONSTRAINT "StayPriceSnapshot_stayId_hotelId_fkey" FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_stayId_hotelId_fkey" FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InvoiceItem" ADD CONSTRAINT "InvoiceItem_invoiceId_hotelId_fkey" FOREIGN KEY ("invoiceId", "hotelId") REFERENCES "Invoice"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_invoiceId_hotelId_fkey" FOREIGN KEY ("invoiceId", "hotelId") REFERENCES "Invoice"("id", "hotelId") ON DELETE RESTRICT ON UPDATE CASCADE;


-- Only one open stay per physical room, across all application processes.
CREATE UNIQUE INDEX "Stay_one_active_room" ON "Stay" ("hotelId", "roomId") WHERE status = 'ACTIVE';
CREATE UNIQUE INDEX "StayGuest_one_primary" ON "StayGuest" ("stayId") WHERE "primary" = true;
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_positive_amount" CHECK (amount > 0);
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_nonnegative_total" CHECK (total >= 0 AND discount >= 0);
ALTER TABLE "Room" ADD CONSTRAINT "Room_positive_capacity" CHECK (capacity > 0);
ALTER TABLE "PricingPlan" ADD CONSTRAINT "PricingPlan_nonnegative" CHECK ("firstHour" >= 0 AND "subsequentHour" >= 0 AND daily >= 0 AND overnight >= 0);
ALTER TABLE "Stay" ADD CONSTRAINT "Stay_time_order" CHECK ("checkOut" IS NULL OR "checkOut" >= "checkIn");
`, "prisma/migrations/202611300002_room_availability/migration.sql": `CREATE TABLE "RoomAvailability" (
  id TEXT NOT NULL DEFAULT gen_random_uuid()::text,
  "hotelId" TEXT NOT NULL,
  "roomId" TEXT NOT NULL,
  "startedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "endedAt" TIMESTAMPTZ(3),
  CONSTRAINT "RoomAvailability_pkey" PRIMARY KEY (id),
  CONSTRAINT "RoomAvailability_room_fkey" FOREIGN KEY ("roomId", "hotelId") REFERENCES "Room" (id, "hotelId") ON DELETE RESTRICT,
  CONSTRAINT "RoomAvailability_time_order" CHECK ("endedAt" IS NULL OR "endedAt" >= "startedAt")
);
CREATE INDEX "RoomAvailability_hotelId_startedAt_idx" ON "RoomAvailability" ("hotelId", "startedAt");
CREATE UNIQUE INDEX "RoomAvailability_one_open" ON "RoomAvailability" ("roomId") WHERE "endedAt" IS NULL;
INSERT INTO "RoomAvailability" ("hotelId", "roomId", "startedAt")
SELECT r."hotelId", r.id, COALESCE((SELECT min(s."checkIn") FROM "Stay" s WHERE s."roomId"=r.id), CURRENT_TIMESTAMP) FROM "Room" r WHERE r.active;
CREATE FUNCTION track_room_availability() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.active THEN INSERT INTO "RoomAvailability" ("hotelId", "roomId") VALUES (NEW."hotelId", NEW.id); END IF;
  ELSIF OLD.active IS DISTINCT FROM NEW.active THEN
    IF NEW.active THEN INSERT INTO "RoomAvailability" ("hotelId", "roomId") VALUES (NEW."hotelId", NEW.id);
    ELSE UPDATE "RoomAvailability" SET "endedAt"=CURRENT_TIMESTAMP WHERE "roomId"=NEW.id AND "endedAt" IS NULL;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER "Room_availability_history" AFTER INSERT OR UPDATE OF active ON "Room" FOR EACH ROW EXECUTE FUNCTION track_room_availability();
`, "prisma/migrations/202611300003_stay_charges/migration.sql": 'CREATE TABLE "StayCharge" (\n  id TEXT NOT NULL,\n  "hotelId" TEXT NOT NULL,\n  "stayId" TEXT NOT NULL,\n  description TEXT NOT NULL,\n  amount INTEGER NOT NULL CHECK (amount > 0),\n  "createdBy" TEXT NOT NULL,\n  "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,\n  "voidedAt" TIMESTAMPTZ(3),\n  PRIMARY KEY (id),\n  FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay" (id, "hotelId") ON DELETE RESTRICT\n);\nCREATE INDEX "StayCharge_hotelId_stayId_idx" ON "StayCharge" ("hotelId", "stayId");\n', "prisma/migrations/202611300004_pricing_changes_customer_deletion/migration.sql": 'ALTER TABLE "Customer" ADD COLUMN "deletedAt" TIMESTAMPTZ(3);\nCREATE TABLE "StayPricingChange" (\n  id TEXT NOT NULL PRIMARY KEY,\n  "hotelId" TEXT NOT NULL,\n  "stayId" TEXT NOT NULL,\n  "startsAt" TIMESTAMPTZ(3) NOT NULL,\n  snapshot JSONB NOT NULL,\n  "changedBy" TEXT NOT NULL,\n  FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay" (id, "hotelId") ON DELETE RESTRICT\n);\nCREATE UNIQUE INDEX "StayPricingChange_stayId_startsAt_key" ON "StayPricingChange" ("stayId", "startsAt");\nCREATE INDEX "StayPricingChange_hotelId_stayId_idx" ON "StayPricingChange" ("hotelId", "stayId");\n', "prisma/migrations/202611300005_room_moves_rose_brand/migration.sql": `ALTER TABLE "Hotel" ALTER COLUMN "primaryColor" SET DEFAULT '#91425D';
UPDATE "Hotel" SET "primaryColor"='#91425D' WHERE lower("primaryColor")='#be607f';
CREATE TABLE "RoomMove" (
 id TEXT PRIMARY KEY,
 "hotelId" TEXT NOT NULL,
 "stayId" TEXT NOT NULL,
 "fromRoomId" TEXT NOT NULL,
 "toRoomId" TEXT NOT NULL,
 "startsAt" TIMESTAMPTZ(3) NOT NULL,
 "movedBy" TEXT NOT NULL,
 FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay" (id,"hotelId") ON DELETE RESTRICT,
 FOREIGN KEY ("fromRoomId", "hotelId") REFERENCES "Room" (id,"hotelId") ON DELETE RESTRICT,
 FOREIGN KEY ("toRoomId", "hotelId") REFERENCES "Room" (id,"hotelId") ON DELETE RESTRICT,
 CHECK ("fromRoomId" <> "toRoomId")
);
CREATE INDEX "RoomMove_hotelId_stayId_startsAt_idx" ON "RoomMove" ("hotelId","stayId","startsAt");
`, "prisma/migrations/202611300006_cleaning_default/migration.sql": 'ALTER TABLE "Hotel" ALTER COLUMN "cleaningRequired" SET DEFAULT true;\nUPDATE "Hotel" SET "cleaningRequired"=true;\n', "prisma/schema.prisma": 'generator client {\n  provider = "prisma-client"\n  output = "../src/generated/prisma"\n}\ndatasource db {\n  provider = "postgresql"\n}\nmodel User {\n  id String @id @default(uuid())\n  email String @unique\n  name String\n  passwordHash String\n  active Boolean @default(true)\n  sessions Session[]\n  memberships HotelMembership[]\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n}\nmodel Session {\n  id String @id\n  userId String\n  user User @relation(fields: [userId], references: [id], onDelete: Cascade)\n  expiresAt DateTime @db.Timestamptz(3)\n  @@index([expiresAt])\n}\nmodel RateLimit {\n  id String @id\n  count Int @default(1)\n  expiresAt DateTime @db.Timestamptz(3)\n}\nmodel Hotel {\n  id String @id @default(uuid())\n  name String\n  address String @default("")\n  phone String @default("")\n  logo String @default("")\n  primaryColor String @default("#91425D")\n  currency String @default("VND")\n  timezone String @default("Asia/Ho_Chi_Minh")\n  allowDebt Boolean @default(false)\n  cleaningRequired Boolean @default(true)\n  invoiceSequence Int @default(0)\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  memberships HotelMembership[]\n  floors Floor[]\n  categories RoomCategory[]\n  plans PricingPlan[]\n  policies RentalPolicy[]\n  facilities Facility[]\n  customers Customer[]\n}\nmodel HotelMembership {\n  id String @id @default(uuid())\n  hotelId String\n  userId String\n  role String @default("RECEPTIONIST")\n  permissions String[] @default([])\n  active Boolean @default(true)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  user User @relation(fields: [userId], references: [id], onDelete: Restrict)\n  @@unique([hotelId, userId])\n}\nmodel Floor {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  sortOrder Int @default(0)\n  active Boolean @default(true)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  rooms Room[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}\nmodel RoomCategory {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  active Boolean @default(true)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  rooms Room[]\n  plans RoomCategoryPricingPlan[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}\nmodel Room {\n  id String @id @default(uuid())\n  hotelId String\n  floorId String\n  categoryId String\n  name String\n  capacity Int @default(2)\n  notes String @default("")\n  active Boolean @default(true)\n  operationalStatus String @default("READY")\n  customPrices Json?\n  floor Floor @relation(fields: [floorId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  category RoomCategory @relation(fields: [categoryId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  facilities RoomFacility[]\n  stays Stay[]\n  availability RoomAvailability[]\n  movesFrom RoomMove[] @relation("MoveFrom")\n  movesTo RoomMove[] @relation("MoveTo")\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n  @@index([hotelId, active, operationalStatus])\n}\nmodel Facility {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  rooms RoomFacility[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}\nmodel RoomFacility {\n  hotelId String\n  roomId String\n  facilityId String\n  room Room @relation(fields: [roomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  facility Facility @relation(fields: [facilityId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@id([roomId, facilityId])\n}\nmodel PricingPlan {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  hourlyEnabled Boolean @default(true)\n  dailyEnabled Boolean @default(true)\n  overnightEnabled Boolean @default(true)\n  firstHour Int\n  subsequentHour Int\n  daily Int\n  overnight Int\n  active Boolean @default(true)\n  version Int @default(1)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  categories RoomCategoryPricingPlan[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, name])\n}\nmodel RoomCategoryPricingPlan {\n  hotelId String\n  categoryId String\n  planId String\n  category RoomCategory @relation(fields: [categoryId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  plan PricingPlan @relation(fields: [planId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@id([categoryId, planId])\n}\nmodel RentalPolicy {\n  id String @id @default(uuid())\n  hotelId String\n  version Int @default(1)\n  hourlyGrace Int @default(10)\n  overtimeGrace Int @default(30)\n  overtimePrice Int @default(20000)\n  overnightCheckoutHour Int @default(12)\n  conversionAfterHours Int?\n  conversionRentalType String?\n  conversionPlanId String?\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  @@unique([hotelId, version])\n}\nmodel Customer {\n  id String @id @default(uuid())\n  hotelId String\n  name String\n  deletedAt DateTime? @db.Timestamptz(3)\n  identityEncrypted String\n  identityHash String\n  phoneEncrypted String?\n  phoneHash String?\n  birthDate String?\n  notes String @default("")\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  lastVisit DateTime? @db.Timestamptz(3)\n  hotel Hotel @relation(fields: [hotelId], references: [id], onDelete: Restrict)\n  guests StayGuest[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, identityHash])\n  @@index([hotelId, phoneHash])\n  @@index([hotelId, name])\n}\nmodel Stay {\n  id String @id @default(uuid())\n  hotelId String\n  roomId String\n  rentalType String\n  status String @default("ACTIVE")\n  checkIn DateTime @db.Timestamptz(3)\n  checkOut DateTime? @db.Timestamptz(3)\n  deadline DateTime? @db.Timestamptz(3)\n  plannedCheckout DateTime? @db.Timestamptz(3)\n  createdBy String\n  room Room @relation(fields: [roomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  guests StayGuest[]\n  moves RoomMove[]\n  pricingChanges StayPricingChange[]\n  charges StayCharge[]\n  snapshot StayPriceSnapshot?\n  invoice Invoice?\n  @@unique([id, hotelId])\n  @@index([hotelId, status, checkIn])\n}\nmodel StayGuest {\n  hotelId String\n  stayId String\n  customerId String\n  primary Boolean @default(false)\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  customer Customer @relation(fields: [customerId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@id([stayId, customerId])\n}\nmodel StayPriceSnapshot {\n  @@unique([stayId, hotelId])\n  id String @id @default(uuid())\n  hotelId String\n  stayId String @unique\n  data Json\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n}\nmodel Invoice {\n  @@unique([stayId, hotelId])\n  id String @id @default(uuid())\n  hotelId String\n  stayId String @unique\n  number String\n  total Int\n  discount Int @default(0)\n  issuedBy String\n  hotelSnapshot Json\n  detail Json\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  items InvoiceItem[]\n  payments Payment[]\n  @@unique([id, hotelId])\n  @@unique([hotelId, number])\n  @@index([hotelId, createdAt])\n}\nmodel InvoiceItem {\n  id String @id @default(uuid())\n  hotelId String\n  invoiceId String\n  description String\n  amount Int\n  invoice Invoice @relation(fields: [invoiceId, hotelId], references: [id, hotelId], onDelete: Restrict)\n}\nmodel Payment {\n  id String @id @default(uuid())\n  hotelId String\n  invoiceId String\n  amount Int\n  method String\n  recordedBy String\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  invoice Invoice @relation(fields: [invoiceId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, createdAt])\n}\nmodel AuditLog {\n  id String @id @default(uuid())\n  hotelId String\n  userId String\n  action String\n  entityId String\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  @@index([hotelId, createdAt])\n}\nmodel Idempotency {\n  id String @id @default(uuid())\n  hotelId String\n  key String\n  operation String\n  requestHash String\n  response Json\n  @@unique([hotelId, key])\n}\n\nmodel RoomAvailability {\n  id String @id @default(uuid())\n  hotelId String\n  roomId String\n  startedAt DateTime @default(now()) @db.Timestamptz(3)\n  endedAt DateTime? @db.Timestamptz(3)\n  room Room @relation(fields: [roomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, startedAt])\n}\n\nmodel StayCharge {\n  id String @id @default(uuid())\n  hotelId String\n  stayId String\n  description String\n  amount Int\n  createdBy String\n  createdAt DateTime @default(now()) @db.Timestamptz(3)\n  voidedAt DateTime? @db.Timestamptz(3)\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, stayId])\n}\n\nmodel StayPricingChange {\n  id String @id @default(uuid())\n  hotelId String\n  stayId String\n  startsAt DateTime @db.Timestamptz(3)\n  snapshot Json\n  changedBy String\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@unique([stayId, startsAt])\n  @@index([hotelId, stayId])\n}\n\nmodel RoomMove {\n  id String @id @default(uuid())\n  hotelId String\n  stayId String\n  fromRoomId String\n  toRoomId String\n  startsAt DateTime @db.Timestamptz(3)\n  movedBy String\n  stay Stay @relation(fields: [stayId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  fromRoom Room @relation("MoveFrom", fields: [fromRoomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  toRoom Room @relation("MoveTo", fields: [toRoomId, hotelId], references: [id, hotelId], onDelete: Restrict)\n  @@index([hotelId, stayId, startsAt])\n}\n', "prisma/seed.ts": "import 'dotenv/config';\nimport { db } from '../src/server/db';\nimport { createOwner, initializeHotel } from '../src/server/services';\nimport { hashPassword } from '../src/server/security';\nasync function main() {\n  const password = process.env.DEMO_PASSWORD;\n  if (!password || password.length < 12) throw new Error('Set DEMO_PASSWORD (12+ characters) explicitly to enable demo accounts.');\n  let owner = await db.user.findUnique({ where: { email: 'owner@hoangyen.local' } });\n  if (!owner) owner = await createOwner('owner@hoangyen.local','Ch\u1EE7 Ho\xE0ng Y\u1EBFn',password);\n  const existing = await db.hotelMembership.findFirst({ where: { userId: owner.id, role: 'OWNER' } });\n  if (!existing) await db.$transaction(tx => initializeHotel(tx,'Nh\xE0 ngh\u1EC9 Ho\xE0ng Y\u1EBFn',owner.id,true), { timeout: 30000 });\n  const hotelId = (await db.hotelMembership.findFirstOrThrow({ where: { userId: owner.id, role: 'OWNER' } })).hotelId;\n  const receptionist = await db.user.upsert({ where: { email: 'reception@hoangyen.local' }, update: {}, create: { email: 'reception@hoangyen.local', name:'L\u1EC5 t\xE2n demo', passwordHash:await hashPassword(password) } });\n  await db.hotelMembership.upsert({ where: { hotelId_userId: { hotelId,userId:receptionist.id } }, update: {}, create: { hotelId,userId:receptionist.id, permissions:['reports'] } });\n  console.log('Seed ready. 24 rooms and two demo accounts. Password comes from DEMO_PASSWORD.');\n}\nmain().finally(() => db.$disconnect());\n", "tests/e2e/hotel.spec.ts": 'import { test, expect, type APIRequestContext } from "@playwright/test";\nimport type { Config, Dashboard } from "../../src/lib/types";\nimport path from "node:path";\nimport { db } from "../../src/server/db";\nimport { checkout, initializeHotel } from "../../src/server/services";\ntest.beforeAll(async () => {\n  if (!process.env.DATABASE_URL?.includes("/hoangyen_test"))\n    throw new Error("Test database required");\n  await db.rateLimit.deleteMany();\n  const user = await db.user.findUniqueOrThrow({\n    where: { email: "owner@hoangyen.local" },\n  });\n  const member = await db.hotelMembership.findFirstOrThrow({\n    where: { userId: user.id, role: "OWNER" },\n    include: { hotel: true },\n  });\n  const ctx = { user, member, hotel: member.hotel, hotelId: member.hotelId };\n  const active = await db.stay.findMany({\n    where: { hotelId: ctx.hotelId, status: "ACTIVE" },\n  });\n  for (const stay of active)\n    await checkout(\n      ctx,\n      stay.id,\n      { paymentMethod: "CASH" },\n      crypto.randomUUID(),\n    );\n  await db.room.updateMany({\n    where: { hotelId: ctx.hotelId },\n    data: { operationalStatus: "READY" },\n  });\n});\ntest.afterAll(async () => {\n  await db.$disconnect();\n});\nconst password = process.env.DEMO_PASSWORD!;\nasync function login(\n  request: APIRequestContext,\n  email = "owner@hoangyen.local",\n) {\n  const response = await request.post("/api/auth/login", {\n    data: { email, password },\n  });\n  expect(response.ok()).toBeTruthy();\n  const result = await (await request.get("/api/hotels")).json();\n  return result.memberships[0].hotelId as string;\n}\ntest("receptionist completes check-in, returning lookup, checkout and invoice", async ({\n  page,\n}) => {\n  await page.goto("/login");\n  await page\n    .getByLabel("Email", { exact: true })\n    .fill("reception@hoangyen.local");\n  await page.getByLabel("M\u1EADt kh\u1EA9u", { exact: true }).fill(password);\n  await page.getByRole("button", { name: "\u0110\u0103ng nh\u1EADp", exact: true }).click();\n  await expect(\n    page.getByRole("heading", { name: "S\u01A1 \u0111\u1ED3 ph\xF2ng", exact: true }),\n  ).toBeVisible();\n  await page\n    .locator(".room-card")\n    .filter({\n      has: page.locator(".room-card-head strong", { hasText: /^207$/ }),\n    })\n    .click();\n  await page\n    .getByRole("dialog")\n    .getByLabel("H\u1ECD t\xEAn", { exact: true })\n    .fill("Kh\xE1ch UI gi\u1EA3 l\u1EADp");\n  await page\n    .getByRole("dialog")\n    .getByLabel("CCCD / H\u1ED9 chi\u1EBFu / Gi\u1EA5y t\u1EDD")\n    .fill(`SYN-UI-${Date.now()}`);\n  await page\n    .getByRole("button", { name: "X\xE1c nh\u1EADn nh\u1EADn ph\xF2ng", exact: true })\n    .click();\n  await expect(page.getByRole("dialog")).toHaveCount(0);\n  const card = page.locator(".room-card").filter({\n    has: page.locator(".room-card-head strong", { hasText: /^207$/ }),\n  });\n  await expect(card).toContainText("Kh\xE1ch UI gi\u1EA3 l\u1EADp");\n  await page.screenshot({\n    path: "test-results/desktop-rooms.png",\n    fullPage: true,\n  });\n  await card.click();\n  await page.getByRole("button", { name: "Th\xEAm kho\u1EA3n", exact: true }).click();\n  await page.getByLabel("N\u1ED9i dung kho\u1EA3n", { exact: true }).fill("N\u01B0\u1EDBc u\u1ED1ng UI");\n  await page.getByLabel("S\u1ED1 ti\u1EC1n kho\u1EA3n", { exact: true }).fill("10000");\n  // Closing a completed extra entry saves it without checking the guest out.\n  await page\n    .getByRole("dialog")\n    .getByRole("button", { name: "\u0110\xF3ng", exact: true })\n    .click();\n  await expect(page.getByRole("dialog")).toHaveCount(0);\n  await expect(card).toContainText("70.000");\n  await page.reload();\n  await card.waitFor();\n  await card.click();\n  await expect(page.getByRole("dialog")).toContainText("N\u01B0\u1EDBc u\u1ED1ng UI");\n  await page.getByRole("button", { name: "B\u1ECF kho\u1EA3n N\u01B0\u1EDBc u\u1ED1ng UI" }).click();\n  await expect(page.getByRole("dialog")).not.toContainText("N\u01B0\u1EDBc u\u1ED1ng UI");\n  await page\n    .getByRole("button", { name: "\u0110\u1ED5i g\xF3i / lo\u1EA1i thu\xEA", exact: true })\n    .click();\n  await page\n    .getByLabel("G\xF3i m\u1EDBi", { exact: true })\n    .selectOption({ label: "Qu\u1EA1t" });\n  await page\n    .getByRole("button", { name: "Xem ti\u1EC1n sau khi \u0111\u1ED5i", exact: true })\n    .click();\n  await page\n    .getByRole("button", { name: "X\xE1c nh\u1EADn \u0111\u1ED5i g\xF3i", exact: true })\n    .click();\n  await expect(page.getByRole("dialog")).toContainText("Ch\u1EB7ng 1");\n  await page.getByRole("button", { name: "Tr\u1EA3 ph\xF2ng", exact: true }).click();\n  await page\n    .getByRole("button", { name: "X\xE1c nh\u1EADn tr\u1EA3 ph\xF2ng & thu ti\u1EC1n", exact: true })\n    .click();\n  await expect(page.getByRole("dialog")).toHaveCount(0);\n  await expect(card).toContainText("Ch\u1EDD d\u1ECDn");\n  await card.click();\n  await page\n    .getByRole("button", { name: "X\xE1c nh\u1EADn \u0111\xE3 d\u1ECDn", exact: true })\n    .click();\n  await expect(card).toContainText("S\u1EB5n s\xE0ng");\n  const beforeInvoices = await db.invoice.count();\n  await card.click();\n  await page.getByRole("button", { name: "B\u1EA3o tr\xEC", exact: true }).click();\n  await expect(card).toContainText("B\u1EA3o tr\xEC");\n  expect(await db.invoice.count()).toBe(beforeInvoices);\n  await card.click();\n  await page.getByRole("button", { name: "S\u1EB5n s\xE0ng", exact: true }).click();\n  await page.getByRole("button", { name: "H\xF3a \u0111\u01A1n", exact: true }).click();\n  await expect(page.locator("table")).toContainText("HY-");\n  const invoice = page.locator("table a").first();\n  const invoiceUrl = await invoice.getAttribute("href");\n  await page.goto(invoiceUrl!);\n  await expect(page.getByText(/Ch\u1EB7ng 2/)).toBeVisible();\n  await expect(\n    page.getByText("H\xD3A \u0110\u01A0N THANH TO\xC1N", { exact: true }),\n  ).toBeVisible();\n  await expect(\n    page.getByText("60.000", { exact: false }).first(),\n  ).toBeVisible();\n});\ntest("authentication, permission, CSRF and cross-hotel isolation", async ({\n  request,\n  playwright,\n}) => {\n  const hotel = await login(request);\n  const config = (await (\n    await request.get(`/api/hotels/${hotel}/config`)\n  ).json()) as Config;\n  const foreign = (\n    await (\n      await request.post("/api/hotels", {\n        data: { name: `QA Hotel ${Date.now()}` },\n      })\n    ).json()\n  ).id;\n  const reception = await playwright.request.newContext({\n    baseURL: "http://127.0.0.1:3100",\n    extraHTTPHeaders: { Origin: "http://127.0.0.1:3100" },\n  });\n  await login(reception, "reception@hoangyen.local");\n  expect((await reception.get(`/api/hotels/${foreign}/rooms`)).status()).toBe(\n    403,\n  );\n  expect(\n    (\n      await reception.patch(`/api/hotels/${hotel}/settings`, { data: {} })\n    ).status(),\n  ).toBe(403);\n  expect(\n    (await reception.post(`/api/hotels/${hotel}/plans`, { data: {} })).status(),\n  ).toBe(403);\n  expect(\n    (\n      await request.post(`/api/hotels/${hotel}/stays`, {\n        headers: { Origin: "https://foreign.invalid" },\n        data: {},\n      })\n    ).status(),\n  ).toBe(403);\n  const noSession = await playwright.request.newContext({\n    baseURL: "http://127.0.0.1:3100",\n  });\n  expect((await noSession.get(`/api/hotels/${hotel}/rooms`)).status()).toBe(\n    401,\n  );\n  const rooms = (await (\n    await request.get(`/api/hotels/${hotel}/rooms`)\n  ).json()) as Dashboard["rooms"];\n  const target = rooms.find((r) => r.name === "206")!;\n  const key = crypto.randomUUID();\n  const payload = {\n    roomId: target.id,\n    planId: config.plans.find((p) => p.name === "L\u1EA1nh")!.id,\n    rentalType: "HOURLY",\n    guests: [\n      {\n        name: "Synthetic permission guest",\n        identity: `SYN-AUTH-${Date.now()}`,\n      },\n    ],\n  };\n  const created = await request.post(`/api/hotels/${hotel}/stays`, {\n    headers: { "Idempotency-Key": key },\n    data: payload,\n  });\n  expect(created.ok()).toBeTruthy();\n  const stay = await created.json();\n  const forbiddenDiscount = await reception.post(\n    `/api/hotels/${hotel}/stays/${stay.id}/checkout`,\n    {\n      headers: { "Idempotency-Key": crypto.randomUUID() },\n      data: { paymentMethod: "CASH", discount: 1 },\n    },\n  );\n  expect(forbiddenDiscount.status()).toBe(403);\n  expect(\n    (\n      await request.patch(`/api/hotels/${hotel}/rooms/${target.id}`, {\n        data: { active: false },\n      })\n    ).status(),\n  ).toBe(409);\n  expect(\n    (\n      await request.post(`/api/hotels/${hotel}/stays/${stay.id}/checkout`, {\n        headers: { "Idempotency-Key": crypto.randomUUID() },\n        data: { paymentMethod: "CASH" },\n      })\n    ).ok(),\n  ).toBeTruthy();\n  await reception.dispose();\n  await noSession.dispose();\n});\ntest("owner creates arbitrary floor and bulk rooms with live pricing", async ({\n  request,\n}) => {\n  const hotel = await login(request);\n  const config = (await (\n    await request.get(`/api/hotels/${hotel}/config`)\n  ).json()) as Config;\n  const name = `S\xE2n v\u01B0\u1EDDn ${Date.now()}`;\n  expect(\n    (\n      await request.post(`/api/hotels/${hotel}/floors`, { data: { name } })\n    ).ok(),\n  ).toBeTruthy();\n  const after = (await (\n    await request.get(`/api/hotels/${hotel}/config`)\n  ).json()) as Config;\n  const floor = after.floors.find((f) => f.name === name)!;\n  const created = await request.post(`/api/hotels/${hotel}/rooms`, {\n    data: {\n      names: ["Garden-A", "Garden-B"].map((n) => `${n}-${Date.now()}`),\n      floorId: floor.id,\n      categoryId: config.categories.find((c) => c.name === "Ph\xF2ng th\u01B0\u1EDDng")!.id,\n      capacity: 3,\n      facilityIds: config.facilities.map((f) => f.id),\n    },\n  });\n  expect(created.ok()).toBeTruthy();\n  const rooms = await created.json();\n  expect(rooms).toHaveLength(2);\n  const quote = await request.post(`/api/hotels/${hotel}/quotes`, {\n    data: {\n      roomId: rooms[0].id,\n      planId: config.plans.find((p) => p.name === "Qu\u1EA1t")!.id,\n      rentalType: "OVERNIGHT",\n    },\n  });\n  expect(quote.ok()).toBeTruthy();\n  expect((await quote.json()).total).toBe(150000);\n});\ntest("mobile room board and all admin tabs remain usable", async ({ page }) => {\n  await login(page.request);\n  await page.setViewportSize({ width: 390, height: 844 });\n  await page.goto("/");\n  await expect(\n    page.getByRole("heading", { name: "S\u01A1 \u0111\u1ED3 ph\xF2ng", exact: true }),\n  ).toBeVisible();\n  await expect(page.locator(".room-card").first()).toBeVisible();\n  const firstCard = page.locator(".room-card").first();\n  await firstCard.focus();\n  await page.keyboard.press("Enter");\n  await expect(page.getByRole("dialog")).toBeVisible();\n  await page.keyboard.press("Tab");\n  expect(\n    await page\n      .getByRole("dialog")\n      .evaluate((element) => element.contains(document.activeElement)),\n  ).toBeTruthy();\n  await page.keyboard.press("Escape");\n  await expect(page.getByRole("dialog")).toHaveCount(0);\n  await expect(firstCard).toBeFocused();\n\n  await page.screenshot({\n    path: "test-results/mobile-rooms.png",\n    fullPage: true,\n  });\n  expect(\n    await page.evaluate(\n      () => document.documentElement.scrollWidth <= innerWidth,\n    ),\n  ).toBeTruthy();\n  await page.getByRole("button", { name: "M\u1EDF menu" }).click();\n  await page.getByRole("button", { name: "Qu\u1EA3n tr\u1ECB", exact: true }).click();\n  await expect(\n    page.getByRole("heading", { name: "Thi\u1EBFt l\u1EADp kh\xF4ng gian v\u1EADn h\xE0nh" }),\n  ).toBeVisible();\n  for (const label of [\n    "Gi\xE1 & ch\xEDnh s\xE1ch",\n    "Kh\xE1ch s\u1EA1n",\n    "Nh\xE2n vi\xEAn",\n    "Nh\u1EADt k\xFD",\n  ]) {\n    await page.getByRole("button", { name: label, exact: true }).click();\n    await expect(page.locator(".panel").first()).toBeVisible();\n  }\n});\ntest("offline course supports pricing, real boundary runner, ERD and progress", async ({\n  page,\n}) => {\n  await page.goto(`file://${path.resolve("learning-artifact/index.html")}`);\n  await expect(\n    page.getByRole("heading", { name: "N\u1EC1n t\u1EA3ng \u1EE9ng d\u1EE5ng web", exact: true }),\n  ).toBeVisible();\n  await page\n    .getByRole("button", { name: "Pricing Engine", exact: true })\n    .click();\n  await expect(page.locator("#price-result")).toContainText("80.000");\n  await page.locator("#out").fill("2026-11-30T09:10");\n  await expect(page.locator("#price-result")).toContainText("60.000");\n  await page\n    .getByRole("button", { name: "Ki\u1EC3m th\u1EED & ch\u1EA5t l\u01B0\u1EE3ng", exact: true })\n    .click();\n  await page\n    .getByRole("button", { name: "Ch\u1EA1y ki\u1EC3m tra", exact: true })\n    .click();\n  await expect(page.locator("#test-result")).toContainText("PASS");\n  expect(\n    (await page.locator("#test-result").innerText()).match(/PASS/g),\n  ).toHaveLength(8);\n  await page\n    .getByRole("button", { name: "C\u01A1 s\u1EDF d\u1EEF li\u1EC7u quan h\u1EC7", exact: true })\n    .click();\n  await expect(page.locator("#erd button")).toHaveCount(26);\n  await page\n    .locator("#erd button")\n    .filter({ hasText: /^Stay\\n/ })\n    .click();\n  await expect(page.locator("#table-code")).toContainText("hotelId");\n  await page.getByRole("button", { name: "\u0110\xE1nh d\u1EA5u \u0111\xE3 h\u1ECDc" }).click();\n  await page.reload();\n  await expect(page.locator(".aside-bottom")).toContainText("1/12");\n  await page.setViewportSize({ width: 390, height: 844 });\n  expect(\n    await page.evaluate(\n      () => document.documentElement.scrollWidth <= innerWidth,\n    ),\n  ).toBeTruthy();\n  for (let index = 0; index < 12; index++) {\n    await page.locator("#module-nav button").nth(index).click();\n    expect(\n      await page.evaluate(\n        () => document.documentElement.scrollWidth <= innerWidth,\n      ),\n    ).toBeTruthy();\n  }\n  await page.screenshot({\n    path: "test-results/offline-course-mobile.png",\n    fullPage: true,\n  });\n});\n\ntest("deletes a mistaken customer profile through the customer list", async ({\n  page,\n}) => {\n  await login(page.request);\n  await page.goto("/");\n  await page.locator(".room-card").first().waitFor();\n  await page.getByRole("button", { name: "Kh\xE1ch h\xE0ng", exact: true }).click();\n  await page.getByRole("button", { name: "Th\xEAm kh\xE1ch", exact: true }).click();\n  const name = `Kh\xE1ch t\u1EA1o nh\u1EA7m ${Date.now()}`;\n  await page\n    .getByRole("dialog")\n    .getByLabel("H\u1ECD t\xEAn", { exact: true })\n    .fill(name);\n  await page\n    .getByRole("dialog")\n    .getByLabel("Gi\u1EA5y t\u1EDD", { exact: true })\n    .fill(`SYN-DELETE-${Date.now()}`);\n  await page.getByRole("button", { name: "L\u01B0u kh\xE1ch", exact: true }).click();\n  await expect(page.getByRole("dialog")).toHaveCount(0);\n  await page.getByLabel("T\xECm kh\xE1ch", { exact: true }).fill(name);\n  const row = page.locator("tbody tr").filter({ hasText: name });\n  await row.getByRole("button", { name: "X\xF3a h\u1ED3 s\u01A1", exact: true }).click();\n  await page\n    .getByRole("button", { name: "X\xE1c nh\u1EADn x\xF3a h\u1ED3 s\u01A1", exact: true })\n    .click();\n  await expect(page.getByRole("dialog")).toHaveCount(0);\n  await expect(row).toHaveCount(0);\n});\n\ntest("rose room board, drawer, extension and room transfer work across screen sizes", async ({\n  page,\n}) => {\n  await login(page.request);\n  const owner = await db.user.findUniqueOrThrow({\n    where: { email: "owner@hoangyen.local" },\n  });\n  const hotel = (\n    await db.$transaction(\n      (tx) => initializeHotel(tx, "Ho\xE0ng Y\u1EBFn", owner.id, true),\n      { timeout: 30000 },\n    )\n  ).id;\n  await page.addInitScript((id) => localStorage.setItem("hy-hotel", id), hotel);\n  const config = (await (\n    await page.request.get(`/api/hotels/${hotel}/config`)\n  ).json()) as Config;\n  const board = (await (\n    await page.request.get(`/api/hotels/${hotel}/dashboard`)\n  ).json()) as Dashboard;\n  const find = (name: string) => board.rooms.find((r) => r.name === name)!;\n  for (const [name, type, minutes, guestName] of [\n    ["102", "HOURLY", 39, "Nguy\u1EC5n Minh Anh"],\n    ["103", "HOURLY", 65, "Tr\u1EA7n Ho\xE0ng Nam"],\n    ["104", "OVERNIGHT", 80, "L\xEA Thanh H\xE0"],\n    ["105", "DAILY", 1485, "Ph\u1EA1m Ng\u1ECDc Lan"],\n  ] as const) {\n    const room = find(name);\n    const plan = config.plans.find(\n      (p) =>\n        p.active &&\n        p.categories.some((c) => c.categoryId === room.categoryId) &&\n        p.hourlyEnabled,\n    )!;\n    const created = await page.request.post(`/api/hotels/${hotel}/stays`, {\n      headers: { "Idempotency-Key": crypto.randomUUID() },\n      data: {\n        roomId: room.id,\n        planId: plan.id,\n        rentalType: type,\n        guests: [\n          { name: guestName, identity: `SYN-DESIGN-${crypto.randomUUID()}` },\n        ],\n      },\n    });\n    expect(created.ok()).toBeTruthy();\n    const stay = await created.json();\n    await db.stay.update({\n      where: { id: stay.id },\n      data: { checkIn: new Date(Date.now() - minutes * 60000) },\n    });\n  }\n  await db.room.update({\n    where: { id: find("106").id },\n    data: { operationalStatus: "MAINTENANCE" },\n  });\n  await db.room.update({\n    where: { id: find("108").id },\n    data: { operationalStatus: "CLEANING" },\n  });\n  for (const [days, extra] of [\n    [2, 0],\n    [1, 80000],\n    [0, 160000],\n  ]) {\n    const temp = find("101");\n    const plan = config.plans.find((p) =>\n      p.categories.some((c) => c.categoryId === temp.categoryId),\n    )!;\n    const created = await page.request.post(`/api/hotels/${hotel}/stays`, {\n      headers: { "Idempotency-Key": crypto.randomUUID() },\n      data: {\n        roomId: temp.id,\n        planId: plan.id,\n        rentalType: "HOURLY",\n        guests: [\n          {\n            name: "Kh\xE1ch ki\u1EC3m th\u1EED bi\u1EC3u \u0111\u1ED3",\n            identity: `SYN-CHART-${crypto.randomUUID()}`,\n          },\n        ],\n      },\n    });\n    expect(created.ok()).toBeTruthy();\n    const stay = await created.json();\n    const out = await page.request.post(\n      `/api/hotels/${hotel}/stays/${stay.id}/checkout`,\n      {\n        headers: { "Idempotency-Key": crypto.randomUUID() },\n        data: {\n          paymentMethod: "CASH",\n          extras: extra\n            ? [{ description: "D\u1ECBch v\u1EE5 ki\u1EC3m th\u1EED", amount: extra }]\n            : [],\n        },\n      },\n    );\n    expect(out.ok()).toBeTruthy();\n    const invoice = await out.json();\n    await page.request.post(`/api/hotels/${hotel}/rooms/${temp.id}/status`, {\n      headers: { "Idempotency-Key": crypto.randomUUID() },\n      data: { operationalStatus: "READY" },\n    });\n    await db.payment.updateMany({\n      where: { invoiceId: invoice.id },\n      data: { createdAt: new Date(Date.now() - days * 86400000) },\n    });\n  }\n  await page.setViewportSize({ width: 1440, height: 1000 });\n  await page.goto("/");\n  await page.getByRole("button", { name: /Ph\xF2ng 102,/ }).waitFor();\n  await page.evaluate(() => document.fonts.ready);\n  await expect(page.locator(".room-card.GRACE")).toContainText("\xC2n h\u1EA1n");\n  await expect(\n    page.locator(".room-card.OVERDUE").filter({ hasText: "105" }),\n  ).toContainText("Qu\xE1 h\u1EA1n");\n  await page.screenshot({\n    path: "docs/screenshots/rose-desktop.png",\n    fullPage: false,\n  });\n  for (const [width, height, file] of [\n    [900, 1000, "tablet"],\n    [390, 844, "mobile"],\n  ] as const) {\n    await page.setViewportSize({ width, height });\n    expect(\n      await page.evaluate(\n        () => document.documentElement.scrollWidth <= innerWidth,\n      ),\n    ).toBeTruthy();\n    await page.screenshot({ path: `docs/screenshots/rose-${file}.png` });\n  }\n  await page.setViewportSize({ width: 1440, height: 1000 });\n  await page.getByRole("button", { name: "Th\xEAm ph\xF2ng", exact: true }).click();\n  await expect(page.getByRole("dialog")).toContainText("T\xEAn ph\xF2ng");\n  await page.keyboard.press("Escape");\n  await page.getByRole("button", { name: "C\xF3 kh\xE1ch", exact: true }).click();\n  await expect(page.locator(".room-card")).toHaveCount(4);\n  await page.getByRole("button", { name: "T\u1EA5t c\u1EA3 ph\xF2ng", exact: true }).click();\n  const open102 = () =>\n    page.getByRole("button", { name: /Ph\xF2ng 102,/ }).click();\n  const clock = page\n    .getByRole("button", { name: /Ph\xF2ng 102,/ })\n    .locator(".room-clock strong");\n  const beforeClock = await clock.innerText();\n  await expect(clock).not.toHaveText(beforeClock);\n  await open102();\n  const drawer = page.getByRole("dialog");\n  await expect(drawer).toContainText("Nguy\u1EC5n Minh Anh");\n  const bounds = await drawer.boundingBox();\n  expect(Math.round(bounds!.x + bounds!.width)).toBe(1440);\n  await page.screenshot({ path: "docs/screenshots/rose-drawer.png" });\n  await page.getByRole("button", { name: "Gia h\u1EA1n", exact: true }).click();\n  await page\n    .getByRole("button", { name: "L\u01B0u gi\u1EDD h\u1EB9n tr\u1EA3", exact: true })\n    .click();\n  await expect(drawer.locator(".details")).not.toContainText("H\u1EB9n tr\u1EA3\u2014");\n  await expect(drawer.locator(".details")).toContainText("H\u1EB9n tr\u1EA3");\n  const extended = await db.stay.findFirstOrThrow({\n    where: { roomId: find("102").id, status: "ACTIVE" },\n  });\n  expect(extended.plannedCheckout).not.toBeNull();\n  await page.getByRole("button", { name: "Chuy\u1EC3n ph\xF2ng", exact: true }).click();\n  await page\n    .getByLabel("Ph\xF2ng \u0111\xEDch", { exact: true })\n    .selectOption(find("107").id);\n  await page\n    .getByLabel("G\xF3i gi\xE1 ph\xF2ng \u0111\xEDch", { exact: true })\n    .selectOption({ label: "Qu\u1EA1t" });\n  await page\n    .getByRole("button", { name: "Xem ti\u1EC1n sau chuy\u1EC3n ph\xF2ng", exact: true })\n    .click();\n  await page\n    .getByRole("button", { name: "X\xE1c nh\u1EADn chuy\u1EC3n ph\xF2ng", exact: true })\n    .click();\n  await expect(drawer).toHaveCount(0);\n  await expect(page.getByRole("button", { name: /Ph\xF2ng 107,/ })).toContainText(\n    "Nguy\u1EC5n Minh Anh",\n  );\n  await expect(page.getByRole("button", { name: /Ph\xF2ng 102,/ })).toContainText(\n    "Ch\u1EDD d\u1ECDn",\n  );\n  await page.locator(".banner button").click();\n  await page.getByRole("button", { name: "V\u1EADn h\xE0nh", exact: true }).click();\n  await expect(\n    page.getByRole("heading", { name: "V\u1EADn h\xE0nh", exact: true }),\n  ).toBeVisible();\n  await expect(\n    page.getByText("L\u1ECBch l\u01B0u tr\xFA theo ph\xF2ng", { exact: true }),\n  ).toBeVisible();\n  await expect(page.locator(".calendar-stay").first()).toBeVisible();\n  await page.locator(".calendar-stay").first().click();\n  await expect(page.locator(".calendar-selection")).toBeVisible();\n  await page\n    .getByRole("button", { name: "\u0110\xF3ng chi ti\u1EBFt l\u01B0\u1EE3t \u1EDF", exact: true })\n    .click();\n  await page.screenshot({\n    path: "docs/screenshots/operations-timeline.png",\n    fullPage: true,\n  });\n  await page.setViewportSize({ width: 390, height: 844 });\n  expect(\n    await page.evaluate(\n      () => document.documentElement.scrollWidth <= innerWidth,\n    ),\n  ).toBeTruthy();\n  await page.screenshot({\n    path: "docs/screenshots/operations-mobile.png",\n    fullPage: true,\n  });\n  await page.setViewportSize({ width: 1440, height: 1000 });\n  await expect(page.locator(".hotel-select")).toHaveCount(0);\n  await expect(\n    page.getByRole("button", { name: "Th\xEAm c\u01A1 s\u1EDF", exact: true }),\n  ).toHaveCount(0);\n  await page.getByRole("button", { name: "Doanh thu", exact: true }).click();\n  await expect(\n    page.getByText("T\u1ED5ng quan t\xE0i ch\xEDnh", { exact: true }),\n  ).toBeVisible();\n  await expect\n    .poll(() =>\n      page\n        .locator(".recharts-bar-rectangle")\n        .evaluateAll(\n          (els) =>\n            els.filter((el) => el.getBoundingClientRect().height > 0).length,\n        ),\n    )\n    .toBe(3);\n  await page.screenshot({\n    path: "docs/screenshots/rose-finances.png",\n    fullPage: true,\n  });\n  await page.getByRole("button", { name: "S\u01A1 \u0111\u1ED3 ph\xF2ng", exact: true }).click();\n  for (const [width, height] of [\n    [900, 1000],\n    [390, 844],\n  ] as const) {\n    await page.setViewportSize({ width, height });\n    expect(\n      await page.evaluate(\n        () => document.documentElement.scrollWidth <= innerWidth,\n      ),\n    ).toBeTruthy();\n    const filters = page.getByRole("button", { name: "B\u1ED9 l\u1ECDc chi ti\u1EBFt" });\n    if ((await filters.getAttribute("aria-expanded")) === "false")\n      await filters.click();\n    await page\n      .getByRole("button", { name: "D\u1EA1ng danh s\xE1ch", exact: true })\n      .click();\n    expect(\n      await page.evaluate(\n        () => document.documentElement.scrollWidth <= innerWidth,\n      ),\n    ).toBeTruthy();\n    await page.getByRole("button", { name: "D\u1EA1ng l\u01B0\u1EDBi", exact: true }).click();\n  }\n  await page.getByRole("button", { name: /Ph\xF2ng 107,/ }).click();\n  await page.screenshot({ path: "docs/screenshots/rose-mobile-drawer.png" });\n  expect(\n    await drawer.evaluate((el) => el.scrollWidth <= el.clientWidth),\n  ).toBeTruthy();\n  await page.keyboard.press("Escape");\n  // Test fixtures stay confined to the isolated test database.\n  await db.room.updateMany({\n    where: { id: { in: [find("106").id, find("108").id] } },\n    data: { operationalStatus: "READY" },\n  });\n});\n\ntest("hourly check-in has no scheduled return and previews current tariff", async ({\n  page,\n}) => {\n  const hotel = await login(page.request);\n  await page.goto("/");\n  await page.getByRole("button", { name: /Ph\xF2ng 101,/ }).click();\n  const dialog = page.getByRole("dialog");\n  await expect(\n    dialog.locator(\n      \'input[type="datetime-local"],input[type="time"],input[type="date"]\',\n    ),\n  ).toHaveCount(0);\n  await expect(\n    dialog.getByRole("button", { name: "Ch\u1ECDn ng\xE0y gi\u1EDD", exact: true }),\n  ).toHaveCount(0);\n  const config = (await (\n    await page.request.get(`/api/hotels/${hotel}/config`)\n  ).json()) as Config;\n  const planId = await dialog\n    .getByLabel("G\xF3i gi\xE1", { exact: true })\n    .inputValue();\n  const plan = config.plans.find((p) => p.id === planId)!;\n  const { money } = await import("../../src/lib/client");\n  await expect(dialog.locator(".checkin-total strong")).toHaveText(\n    money(plan.firstHour, config.hotel.currency),\n  );\n  await dialog.getByLabel("Lo\u1EA1i thu\xEA", { exact: true }).selectOption("DAILY");\n  await expect(dialog.locator(".checkin-total strong")).toHaveText(\n    money(plan.daily, config.hotel.currency),\n  );\n  await dialog.getByLabel("Lo\u1EA1i thu\xEA", { exact: true }).selectOption("HOURLY");\n  await expect(dialog.locator(".checkin-total strong")).toHaveText(\n    money(plan.firstHour, config.hotel.currency),\n  );\n  await dialog.getByLabel("H\u1ECD t\xEAn", { exact: true }).fill("Kh\xE1ch thu\xEA gi\u1EDD");\n  await dialog\n    .getByLabel("CCCD / H\u1ED9 chi\u1EBFu / Gi\u1EA5y t\u1EDD")\n    .fill("SYN-HOURLY-" + Date.now());\n  await page.setViewportSize({ width: 390, height: 844 });\n  await page.screenshot({ path: "docs/screenshots/hourly-checkin.png" });\n  const sent = page.waitForRequest(\n    (req) =>\n      req.method() === "POST" && req.url().endsWith(`/hotels/${hotel}/stays`),\n  );\n  await dialog\n    .getByRole("button", { name: "X\xE1c nh\u1EADn nh\u1EADn ph\xF2ng", exact: true })\n    .click();\n  const payload = (await sent).postDataJSON();\n  expect(payload).not.toHaveProperty("plannedCheckout");\n  await expect(dialog).toHaveCount(0);\n  const stay = await db.stay.findFirstOrThrow({\n    where: { hotelId: hotel, roomId: payload.roomId, status: "ACTIVE" },\n  });\n  expect(stay.plannedCheckout).toBeNull();\n});\n', "tests/integration.test.ts": 'import { beforeAll, afterAll, describe, it, expect } from "vitest";\nimport { randomUUID } from "node:crypto";\nimport { db } from "../src/server/db";\nimport {\n  extendStay,\n  addCharge,\n  changeStayPricing,\n  deleteCustomer,\n  saveCustomer,\n  voidCharge,\n  roomDashboard,\n  checkIn,\n  checkout as checkoutService,\n  setRoomStatus,\n  initializeHotel,\n  recordPayment,\n  reports,\n} from "../src/server/services";\nimport { findCustomers } from "../src/server/repositories";\nimport { decrypt, type Context } from "../src/server/security";\nimport {\n  calculatePrice,\n  type PriceSnapshot,\n} from "../src/domain/pricing/engine";\nimport { Temporal } from "@js-temporal/polyfill";\n// Complete the housekeeping step when a fixture releases a room for reuse.\nasync function checkout(...args: Parameters<typeof checkoutService>) {\n  const result = await checkoutService(...args);\n  const stay = await db.stay.findUniqueOrThrow({ where: { id: args[1] } });\n  await setRoomStatus(\n    args[0],\n    stay.roomId,\n    { operationalStatus: "READY" },\n    randomUUID(),\n  );\n  return result;\n}\nlet ctx: Context;\nlet roomId: string;\nlet planId: string;\nlet fanId: string;\nlet secondHotel: string;\nconst key = () => randomUUID();\nbeforeAll(async () => {\n  const user = await db.user.create({\n    data: {\n      email: `test-${key()}@example.test`,\n      name: "Synthetic QA",\n      passwordHash: "unused-in-service-tests",\n    },\n  });\n  const hotel = await db.$transaction(\n    (tx) => initializeHotel(tx, "Synthetic integration hotel", user.id, true),\n    { timeout: 30000 },\n  );\n  const member = await db.hotelMembership.findFirstOrThrow({\n    where: { hotelId: hotel.id, userId: user.id },\n  });\n  ctx = { user, hotel, member: { ...member, hotel }, hotelId: hotel.id };\n  roomId = (\n    await db.room.findFirstOrThrow({\n      where: { hotelId: hotel.id, name: "207" },\n    })\n  ).id;\n  planId = (\n    await db.pricingPlan.findFirstOrThrow({\n      where: { hotelId: hotel.id, name: "L\u1EA1nh" },\n    })\n  ).id;\n  fanId = (\n    await db.pricingPlan.findFirstOrThrow({\n      where: { hotelId: hotel.id, name: "Qu\u1EA1t" },\n    })\n  ).id;\n  secondHotel = (\n    await db.$transaction((tx) =>\n      initializeHotel(tx, "Other synthetic hotel", user.id),\n    )\n  ).id;\n});\nafterAll(() => db.$disconnect());\nconst guest = () => ({\n  name: "Kh\xE1ch gi\u1EA3 l\u1EADp",\n  identity: `SYN-${key()}`,\n  phone: "0000000000",\n});\ndescribe("PostgreSQL transactions and isolation", () => {\n  it("seeds exact physical room categories", async () => {\n    const rooms = await db.room.findMany({\n      where: { hotelId: ctx.hotelId },\n      include: { category: true },\n    });\n    expect(rooms).toHaveLength(24);\n    expect(rooms.filter((r) => r.category.name === "P04")).toHaveLength(3);\n    expect(\n      rooms.filter((r) => r.category.name === "Ph\xF2ng th\u01B0\u1EDDng"),\n    ).toHaveLength(15);\n  });\n  it("prevents concurrent check-in, snapshots, and duplicate invoices", async () => {\n    const data = { roomId, planId, rentalType: "HOURLY", guests: [guest()] };\n    const attempts = await Promise.allSettled([\n      checkIn(ctx, data, key()),\n      checkIn(ctx, { ...data, guests: [guest()] }, key()),\n    ]);\n    expect(attempts.filter((r) => r.status === "fulfilled")).toHaveLength(1);\n    const stay = await db.stay.findFirstOrThrow({\n      where: { hotelId: ctx.hotelId, roomId, status: "ACTIVE" },\n      include: { snapshot: true },\n    });\n    const snapshot = stay.snapshot!.data as unknown as PriceSnapshot;\n    await db.pricingPlan.update({\n      where: { id: planId },\n      data: { firstHour: 99000 },\n    });\n    expect(calculatePrice(snapshot, stay.checkIn, stay.checkIn).total).toBe(\n      60000,\n    );\n    const checkoutKey = key();\n    const attemptsOut = await Promise.all([\n      checkout(ctx, stay.id, { paymentMethod: "CASH" }, checkoutKey),\n      checkout(ctx, stay.id, { paymentMethod: "CASH" }, checkoutKey),\n    ]);\n    expect(attemptsOut[0]).toEqual(attemptsOut[1]);\n    expect(await db.invoice.count({ where: { stayId: stay.id } })).toBe(1);\n    expect(\n      await db.payment.count({ where: { invoice: { stayId: stay.id } } }),\n    ).toBe(1);\n    const again = await checkout(\n      ctx,\n      stay.id,\n      { paymentMethod: "CASH" },\n      key(),\n    );\n    expect((again as { id: string }).id).toBe(\n      (attemptsOut[0] as { id: string }).id,\n    );\n  });\n  it("returns same customer and permits fan on the same physical room", async () => {\n    const customers = await findCustomers(ctx.hotelId, "Kh\xE1ch gi\u1EA3 l\u1EADp");\n    expect(customers.length).toBeGreaterThan(0);\n    expect(customers[0]).not.toHaveProperty("identityEncrypted");\n    const sensitive = await db.customer.findUniqueOrThrow({\n      where: { id: customers[0].id },\n    });\n    expect(\n      (\n        await findCustomers(ctx.hotelId, decrypt(sensitive.identityEncrypted))\n      )[0].id,\n    ).toBe(sensitive.id);\n    const stay = (await checkIn(\n      ctx,\n      {\n        roomId,\n        planId: fanId,\n        rentalType: "HOURLY",\n        guests: [{ id: sensitive.id }],\n      },\n      key(),\n    )) as { id: string };\n    const snap = await db.stayPriceSnapshot.findUniqueOrThrow({\n      where: { stayId: stay.id },\n    });\n    expect((snap.data as unknown as PriceSnapshot).firstHour).toBe(50000);\n    await expect(\n      checkout(\n        ctx,\n        stay.id,\n        { paymentMethod: "CASH", paymentAmount: 0 },\n        key(),\n      ),\n    ).rejects.toThrow("thu \u0111\u1EE7");\n    expect(await db.invoice.count({ where: { stayId: stay.id } })).toBe(0);\n    expect(\n      (await db.stay.findUniqueOrThrow({ where: { id: stay.id } })).status,\n    ).toBe("ACTIVE");\n    await db.hotel.update({\n      where: { id: ctx.hotelId },\n      data: { allowDebt: true },\n    });\n    const invoice = (await checkout(\n      ctx,\n      stay.id,\n      { paymentMethod: "TRANSFER", paymentAmount: 10000 },\n      key(),\n    )) as { id: string };\n    const payKey = key();\n    await Promise.all([\n      recordPayment(\n        ctx,\n        invoice.id,\n        { amount: 40000, method: "TRANSFER" },\n        payKey,\n      ),\n      recordPayment(\n        ctx,\n        invoice.id,\n        { amount: 40000, method: "TRANSFER" },\n        payKey,\n      ),\n    ]);\n    expect(await db.payment.count({ where: { invoiceId: invoice.id } })).toBe(\n      2,\n    );\n    await expect(\n      recordPayment(ctx, invoice.id, { amount: 1, method: "CASH" }, key()),\n    ).rejects.toThrow("c\xF4ng n\u1EE3");\n  });\n  it("rejects a foreign room, plan, and customer", async () => {\n    const foreignPlan = await db.pricingPlan.findFirstOrThrow({\n      where: { hotelId: secondHotel },\n    });\n    await expect(\n      checkIn(\n        ctx,\n        {\n          roomId,\n          planId: foreignPlan.id,\n          rentalType: "HOURLY",\n          guests: [guest()],\n        },\n        key(),\n      ),\n    ).rejects.toThrow("kh\u1EA3 d\u1EE5ng");\n    await expect(\n      checkIn(\n        { ...ctx, hotelId: secondHotel },\n        { roomId, planId, rentalType: "HOURLY", guests: [guest()] },\n        key(),\n      ),\n    ).rejects.toThrow("ph\xF2ng");\n    const foreign = await db.customer.findFirstOrThrow({\n      where: { hotelId: ctx.hotelId },\n    });\n    expect(await findCustomers(secondHotel, foreign.name)).toHaveLength(0);\n    const localRoom = await db.room.findFirstOrThrow({\n      where: { hotelId: ctx.hotelId, name: "206" },\n    });\n    await expect(\n      db.room.update({\n        where: { id: localRoom.id },\n        data: { categoryId: foreignPlan.id },\n      }),\n    ).rejects.toThrow();\n  });\n  it("allows dynamic names, invoices and reports agree", async () => {\n    const original = await db.room.findUniqueOrThrow({ where: { id: roomId } });\n    const room = await db.room.create({\n      data: {\n        hotelId: ctx.hotelId,\n        floorId: original.floorId,\n        categoryId: original.categoryId,\n        name: `Garden-${key()}`,\n        capacity: 3,\n      },\n    });\n    expect(room.name).toContain("Garden");\n    const today = Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)\n      .toPlainDate()\n      .toString();\n    const report = await reports(ctx, today, today);\n    expect(report.collected).toBe(110000);\n    expect(report.outstanding).toBe(0);\n    expect(report.checkIns).toBe(2);\n    expect(report.roomRevenue["207"]).toBe(110000);\n  });\n  it("database unique constraint protects active rooms without services", async () => {\n    const first = await db.stay.create({\n      data: {\n        hotelId: ctx.hotelId,\n        roomId,\n        rentalType: "HOURLY",\n        checkIn: new Date(),\n        createdBy: "Synthetic",\n      },\n    });\n    await expect(\n      db.stay.create({\n        data: {\n          hotelId: ctx.hotelId,\n          roomId,\n          rentalType: "HOURLY",\n          checkIn: new Date(),\n          createdBy: "Synthetic",\n        },\n      }),\n    ).rejects.toThrow();\n    await db.stay.update({\n      where: { id: first.id },\n      data: { status: "CHECKED_OUT", checkOut: new Date() },\n    });\n  });\n  it("keeps occupancy history across room deactivation and reactivation", async () => {\n    const original = await db.room.findUniqueOrThrow({ where: { id: roomId } });\n    const room = await db.room.create({\n      data: {\n        hotelId: ctx.hotelId,\n        floorId: original.floorId,\n        categoryId: original.categoryId,\n        name: `History-${key()}`,\n      },\n    });\n    await db.roomAvailability.updateMany({\n      where: { roomId: room.id },\n      data: { startedAt: new Date("2026-11-28T17:00:00Z") },\n    });\n    await db.stay.create({\n      data: {\n        hotelId: ctx.hotelId,\n        roomId: room.id,\n        rentalType: "HOURLY",\n        createdBy: "Synthetic",\n        status: "CHECKED_OUT",\n        checkIn: new Date("2026-11-29T01:00:00Z"),\n        checkOut: new Date("2026-11-29T03:00:00Z"),\n      },\n    });\n    await db.room.update({ where: { id: room.id }, data: { active: false } });\n    const report = await reports(ctx, "2026-11-29", "2026-11-29", {\n      roomId: room.id,\n    });\n    expect(report.occupancy).toBeCloseTo((2 / 24) * 100, 3);\n    await db.room.update({ where: { id: room.id }, data: { active: true } });\n    expect(\n      await db.roomAvailability.count({ where: { roomId: room.id } }),\n    ).toBe(2);\n  });\n  it("attributes collection to payment date even when invoice was issued earlier", async () => {\n    const invoice = await db.invoice.findFirstOrThrow({\n      where: { hotelId: ctx.hotelId },\n    });\n    await db.invoice.update({\n      where: { id: invoice.id },\n      data: { createdAt: new Date(Date.now() - 86400000) },\n    });\n    const today = Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)\n      .toPlainDate()\n      .toString();\n    expect((await reports(ctx, today, today)).collected).toBe(110000);\n  });\n  it("persists extras independently and includes them once in checkout", async () => {\n    const stay = (await checkIn(\n      ctx,\n      { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },\n      key(),\n    )) as { id: string };\n    const chargeKey = key();\n    const a = (await addCharge(\n      ctx,\n      stay.id,\n      { description: "N\u01B0\u1EDBc u\u1ED1ng", amount: 10000 },\n      chargeKey,\n    )) as { id: string };\n    const retry = (await addCharge(\n      ctx,\n      stay.id,\n      { description: "N\u01B0\u1EDBc u\u1ED1ng", amount: 10000 },\n      chargeKey,\n    )) as { id: string };\n    expect(retry.id).toBe(a.id);\n    const b = (await addCharge(\n      ctx,\n      stay.id,\n      { description: "Th\xEAm nh\u1EA7m", amount: 5000 },\n      key(),\n    )) as { id: string };\n    await voidCharge(ctx, stay.id, b.id, key());\n    const rooms = await roomDashboard(ctx);\n    expect(rooms.find((r) => r.id === roomId)!.estimate!.total).toBe(60000);\n    expect(rooms.find((r) => r.id === roomId)!.stay!.charges).toHaveLength(1);\n    await expect(\n      addCharge(\n        { ...ctx, hotelId: secondHotel },\n        stay.id,\n        { description: "Sai c\u01A1 s\u1EDF", amount: 10000 },\n        key(),\n      ),\n    ).rejects.toThrow();\n    const invoice = (await checkout(\n      ctx,\n      stay.id,\n      { paymentMethod: "CASH" },\n      key(),\n    )) as { id: string; total: number; items: { description: string }[] };\n    expect(invoice.total).toBe(60000);\n    expect(\n      invoice.items.filter((i) => i.description === "N\u01B0\u1EDBc u\u1ED1ng"),\n    ).toHaveLength(1);\n    await expect(voidCharge(ctx, stay.id, a.id, key())).rejects.toThrow();\n  });\n  it("previews, persists and invoices tariff changes with concurrency protection", async () => {\n    const stay = (await checkIn(\n      ctx,\n      { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },\n      key(),\n    )) as { id: string };\n    await db.stay.update({\n      where: { id: stay.id },\n      data: { checkIn: new Date(Date.now() - 3600000) },\n    });\n    const input = { planId, rentalType: "HOURLY", expectedChangeId: null };\n    const quote = (await changeStayPricing(ctx, stay.id, input, "", true)) as {\n      after: { total: number };\n    };\n    expect(quote.after.total).toBe(50000);\n    expect(\n      await db.stayPricingChange.count({ where: { stayId: stay.id } }),\n    ).toBe(0);\n    const changeKey = key();\n    const changed = (await changeStayPricing(\n      ctx,\n      stay.id,\n      input,\n      changeKey,\n    )) as { id: string };\n    expect(\n      (\n        (await changeStayPricing(ctx, stay.id, input, changeKey)) as {\n          id: string;\n        }\n      ).id,\n    ).toBe(changed.id);\n    await expect(\n      changeStayPricing(\n        ctx,\n        stay.id,\n        { planId: fanId, rentalType: "DAILY", expectedChangeId: null },\n        key(),\n      ),\n    ).rejects.toThrow("m\xE1y kh\xE1c");\n    await expect(\n      changeStayPricing(\n        { ...ctx, hotelId: secondHotel },\n        stay.id,\n        input,\n        key(),\n      ),\n    ).rejects.toThrow();\n    await db.stay.update({\n      where: { id: stay.id },\n      data: { checkIn: new Date(Date.now() - 7200000) },\n    });\n    const savedChange = await db.stayPricingChange.findUniqueOrThrow({\n      where: { id: changed.id },\n    });\n    await db.stayPricingChange.update({\n      where: { id: changed.id },\n      data: { startsAt: new Date(savedChange.startsAt.getTime() - 3600000) },\n    });\n    const currentRooms = await roomDashboard(ctx);\n    expect(currentRooms.find((r) => r.id === roomId)!.estimate!.total).toBe(\n      70000,\n    );\n    const invoice = (await checkout(\n      ctx,\n      stay.id,\n      { paymentMethod: "CASH" },\n      key(),\n    )) as { total: number; items: { description: string }[] };\n    expect(invoice.total).toBe(70000);\n    expect(\n      invoice.items.filter((i) => i.description.startsWith("Ch\u1EB7ng")),\n    ).toHaveLength(2);\n    await expect(\n      changeStayPricing(ctx, stay.id, input, key()),\n    ).rejects.toThrow();\n  });\n  it("starts a new daily deadline at change time and closes the previous block hourly", async () => {\n    const stay = (await checkIn(\n      ctx,\n      { roomId, planId: fanId, rentalType: "OVERNIGHT", guests: [guest()] },\n      key(),\n    )) as { id: string };\n    await db.stay.update({\n      where: { id: stay.id },\n      data: { checkIn: new Date(Date.now() - 7200000) },\n    });\n    const before = Date.now();\n    const change = (await changeStayPricing(\n      ctx,\n      stay.id,\n      { planId, rentalType: "DAILY", expectedChangeId: null },\n      key(),\n    )) as { after: { total: number; deadline: string } };\n    expect(change.after.total).toBe(310000);\n    expect(new Date(change.after.deadline).getTime()).toBeGreaterThanOrEqual(\n      before + 86400000,\n    );\n    await checkout(ctx, stay.id, { paymentMethod: "CASH" }, key());\n  });\n  it("deletes mistaken unused customers and hides customers with preserved stay history", async () => {\n    const customer = await db.$transaction((tx) =>\n      saveCustomer(tx, ctx.hotelId, guest()),\n    );\n    await expect(\n      deleteCustomer({ ...ctx, hotelId: secondHotel }, customer.id, key()),\n    ).rejects.toThrow();\n    const deleteKey = key();\n    await deleteCustomer(ctx, customer.id, deleteKey);\n    await deleteCustomer(ctx, customer.id, deleteKey);\n    expect(\n      await db.customer.findUnique({ where: { id: customer.id } }),\n    ).toBeNull();\n    const used = await db.customer.findFirstOrThrow({\n      where: { hotelId: ctx.hotelId, guests: { some: {} } },\n    });\n    const result = (await deleteCustomer(ctx, used.id, key())) as {\n      archived: boolean;\n    };\n    expect(result.archived).toBe(true);\n    expect(\n      (await db.customer.findUniqueOrThrow({ where: { id: used.id } }))\n        .deletedAt,\n    ).not.toBeNull();\n    expect(\n      await findCustomers(ctx.hotelId, decrypt(used.identityEncrypted)),\n    ).toHaveLength(0);\n    expect(\n      await db.stayGuest.count({\n        where: { hotelId: ctx.hotelId, customerId: used.id },\n      }),\n    ).toBeGreaterThan(0);\n  });\n  it("moves atomically, retries safely, and attributes occupancy to physical room phases", async () => {\n    const rooms = await db.room.findMany({\n      where: {\n        hotelId: ctx.hotelId,\n        stays: { none: { status: "ACTIVE" } },\n        operationalStatus: "READY",\n      },\n      orderBy: { name: "asc" },\n    });\n    const category = (\n      await db.room.findUniqueOrThrow({ where: { id: roomId } })\n    ).categoryId;\n    const [source, target, third] = rooms.filter(\n      (r) => r.categoryId === category,\n    );\n    const stay = (await checkIn(\n      ctx,\n      {\n        roomId: source.id,\n        planId: fanId,\n        rentalType: "HOURLY",\n        guests: [guest()],\n      },\n      key(),\n    )) as { id: string };\n    const start = new Date(Date.now() - 3600000);\n    await db.roomAvailability.updateMany({\n      where: { hotelId: ctx.hotelId, roomId: source.id, endedAt: null },\n      data: { startedAt: new Date(start.getTime() - 3600000) },\n    });\n    await db.stay.update({ where: { id: stay.id }, data: { checkIn: start } });\n    const payload = {\n      planId: fanId,\n      rentalType: "HOURLY",\n      expectedChangeId: null,\n    };\n    const foreignFloor = await db.floor.create({\n      data: { hotelId: secondHotel, name: "Foreign QA" },\n    });\n    const foreignCategory = await db.roomCategory.findFirstOrThrow({\n      where: { hotelId: secondHotel },\n    });\n    const foreign = await db.room.create({\n      data: {\n        hotelId: secondHotel,\n        floorId: foreignFloor.id,\n        categoryId: foreignCategory.id,\n        name: "Foreign QA",\n      },\n    });\n    await expect(\n      changeStayPricing(ctx, stay.id, payload, key(), false, foreign.id),\n    ).rejects.toThrow("Kh\xF4ng t\xECm th\u1EA5y ph\xF2ng");\n    const large = rooms.find((r) => r.capacity === 4)!;\n    const largePlan = await db.pricingPlan.findFirstOrThrow({\n      where: {\n        hotelId: ctx.hotelId,\n        categories: { some: { categoryId: large.categoryId } },\n      },\n    });\n    const family = (await checkIn(\n      ctx,\n      {\n        roomId: large.id,\n        planId: largePlan.id,\n        rentalType: "HOURLY",\n        guests: [guest(), guest(), guest()],\n      },\n      key(),\n    )) as { id: string };\n    await expect(\n      changeStayPricing(ctx, family.id, payload, key(), false, target.id),\n    ).rejects.toThrow("kh\xF4ng \u0111\u1EE7 s\u1EE9c ch\u1EE9a");\n    await checkout(ctx, family.id, { paymentMethod: "CASH" }, key());\n    const blocking = (await checkIn(\n      ctx,\n      {\n        roomId: target.id,\n        planId: fanId,\n        rentalType: "HOURLY",\n        guests: [guest()],\n      },\n      key(),\n    )) as { id: string };\n    await expect(\n      changeStayPricing(ctx, stay.id, payload, key(), false, target.id),\n    ).rejects.toThrow("\u0111\xE3 c\xF3 kh\xE1ch");\n    await checkout(ctx, blocking.id, { paymentMethod: "CASH" }, key());\n    const moveKey = key();\n    const preview = (await changeStayPricing(\n      ctx,\n      stay.id,\n      payload,\n      key(),\n      true,\n      target.id,\n    )) as { after: { total: number } };\n    expect(preview.after.total).toBe(100000);\n    const result = await changeStayPricing(\n      ctx,\n      stay.id,\n      payload,\n      moveKey,\n      false,\n      target.id,\n    );\n    expect(\n      await changeStayPricing(ctx, stay.id, payload, moveKey, false, target.id),\n    ).toEqual(result);\n    expect(await db.roomMove.count({ where: { stayId: stay.id } })).toBe(1);\n    expect(\n      (await db.stay.findUniqueOrThrow({ where: { id: stay.id } })).roomId,\n    ).toBe(target.id);\n    const board = await roomDashboard(ctx);\n    expect(board.find((r) => r.id === source.id)?.status).toBe("CLEANING");\n    expect(board.find((r) => r.id === target.id)?.stay?.id).toBe(stay.id);\n    await expect(\n      changeStayPricing(ctx, stay.id, payload, key(), false, third.id),\n    ).rejects.toThrow("m\xE1y kh\xE1c");\n    const day = Temporal.Now.zonedDateTimeISO(ctx.hotel.timezone)\n      .toPlainDate()\n      .toString();\n    const oldRoom = await reports(ctx, day, day, { roomId: source.id });\n    expect(oldRoom.occupancy).toBeGreaterThan(0);\n    expect(oldRoom.checkIns).toBe(1);\n    expect(oldRoom.checkOuts).toBe(0);\n    await checkout(ctx, stay.id, { paymentMethod: "CASH" }, key());\n  });\n  it("extends the planned return without changing the tariff deadline and rejects stale edits", async () => {\n    const stay = (await checkIn(\n      ctx,\n      { roomId, planId: fanId, rentalType: "DAILY", guests: [guest()] },\n      key(),\n    )) as { id: string; deadline: string };\n    const planned = new Date(Date.now() + 90000000).toISOString();\n    const data = { plannedCheckout: planned, expectedPlannedCheckout: null };\n    const extendKey = key();\n    const result = await extendStay(ctx, stay.id, data, extendKey);\n    expect(await extendStay(ctx, stay.id, data, extendKey)).toEqual(result);\n    const saved = await db.stay.findUniqueOrThrow({ where: { id: stay.id } });\n    expect(saved.deadline?.toISOString()).toBe(stay.deadline);\n    expect(saved.plannedCheckout?.toISOString()).toBe(planned);\n    await expect(\n      extendStay(\n        ctx,\n        stay.id,\n        {\n          ...data,\n          plannedCheckout: new Date(Date.now() + 100000000).toISOString(),\n        },\n        key(),\n      ),\n    ).rejects.toThrow("t\u1EA3i l\u1EA1i");\n    await expect(\n      extendStay({ ...ctx, hotelId: secondHotel }, stay.id, data, key()),\n    ).rejects.toThrow();\n    await checkout(ctx, stay.id, { paymentMethod: "CASH" }, key());\n  });\n  it("checkout requires cleaning and maintenance changes only operational status", async () => {\n    await setRoomStatus(ctx, roomId, { operationalStatus: "READY" }, key());\n    const stay = (await checkIn(\n      ctx,\n      { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },\n      key(),\n    )) as { id: string };\n    await expect(\n      setRoomStatus(ctx, roomId, { operationalStatus: "MAINTENANCE" }, key()),\n    ).rejects.toThrow("\u0111ang c\xF3 kh\xE1ch");\n    await checkoutService(ctx, stay.id, { paymentMethod: "CASH" }, key());\n    expect(\n      (await db.room.findUniqueOrThrow({ where: { id: roomId } }))\n        .operationalStatus,\n    ).toBe("CLEANING");\n    await expect(\n      checkIn(\n        ctx,\n        { roomId, planId: fanId, rentalType: "HOURLY", guests: [guest()] },\n        key(),\n      ),\n    ).rejects.toThrow();\n    const invoices = await db.invoice.count({\n      where: { hotelId: ctx.hotelId },\n    });\n    const statusKey = key();\n    await setRoomStatus(\n      ctx,\n      roomId,\n      { operationalStatus: "MAINTENANCE" },\n      statusKey,\n    );\n    await setRoomStatus(\n      ctx,\n      roomId,\n      { operationalStatus: "MAINTENANCE" },\n      statusKey,\n    );\n    expect(await db.invoice.count({ where: { hotelId: ctx.hotelId } })).toBe(\n      invoices,\n    );\n    await expect(\n      setRoomStatus(\n        { ...ctx, hotelId: secondHotel },\n        roomId,\n        { operationalStatus: "READY" },\n        key(),\n      ),\n    ).rejects.toThrow();\n    await setRoomStatus(ctx, roomId, { operationalStatus: "READY" }, key());\n  });\n});\n', "tests/pricing.test.ts": 'import { describe, it, expect } from "vitest";\nimport {\n  calculatePrice,\n  calculateStayPrice,\n  deadlineFor,\n  pricingStatus,\n  type PriceSnapshot,\n} from "../src/domain/pricing/engine";\nconst base: PriceSnapshot = {\n  name: "L\u1EA1nh",\n  firstHour: 60000,\n  subsequentHour: 20000,\n  daily: 250000,\n  overnight: 200000,\n  rentalType: "HOURLY",\n  timezone: "Asia/Ho_Chi_Minh",\n  currency: "VND",\n  hourlyGrace: 10,\n  overtimeGrace: 30,\n  overtimePrice: 20000,\n  overnightCheckoutHour: 12,\n  policyVersion: 1,\n  planVersion: 1,\n};\nconst start = "2026-11-30T08:00:00+07:00";\nconst after = (minutes: number) =>\n  new Date(new Date(start).getTime() + minutes * 60000);\ndescribe("Server pricing boundaries", () => {\n  it.each([\n    [0, 60000],\n    [60, 60000],\n    [70, 60000],\n    [71, 80000],\n    [130, 80000],\n    [131, 100000],\n    [191, 120000],\n  ])("hourly %i minutes = %i", (m, total) =>\n    expect(calculatePrice(base, start, after(m)).total).toBe(total),\n  );\n  it("floors seconds to completed minutes", () =>\n    expect(\n      calculatePrice(base, start, new Date(after(70).getTime() + 59999)).total,\n    ).toBe(60000));\n  it("rejects negative and invalid durations", () => {\n    expect(() => calculatePrice(base, start, after(-1))).toThrow();\n    expect(() => calculatePrice(base, start, "invalid")).toThrow();\n  });\n  const tariffs = [\n    ["L\u1EA1nh", 60000, 20000, 250000, 200000],\n    ["Qu\u1EA1t", 50000, 10000, 200000, 150000],\n    ["\u0110\xF4i l\u1EDBn", 80000, 20000, 350000, 300000],\n    ["\u0110\xF4i nh\u1ECF", 80000, 20000, 300000, 250000],\n    ["P04 \xB7 L\u1EA1nh", 60000, 20000, 150000, 100000],\n    ["P04 \xB7 Qu\u1EA1t", 50000, 10000, 150000, 100000],\n  ] as const;\n  for (const [name, firstHour, subsequentHour, daily, overnight] of tariffs) {\n    const snapshot = {\n      ...base,\n      name,\n      firstHour,\n      subsequentHour,\n      daily,\n      overnight,\n    };\n    it.each(["HOURLY", "DAILY", "OVERNIGHT"] as const)(\n      `${name} supports %s`,\n      (type) => {\n        const s = { ...snapshot, rentalType: type };\n        expect(calculatePrice(s, start, start).total).toBe(\n          type === "HOURLY" ? firstHour : type === "DAILY" ? daily : overnight,\n        );\n      },\n    );\n    it.each(["DAILY", "OVERNIGHT"] as const)(\n      `${name} overtime 20,000 in %s`,\n      (type) => {\n        const s = { ...snapshot, rentalType: type };\n        const deadline = deadlineFor(start, type, s.timezone)!;\n        for (const [minutes, fee] of [\n          [0, 0],\n          [30, 0],\n          [31, 20000],\n          [90, 20000],\n          [91, 40000],\n          [151, 60000],\n        ])\n          expect(\n            calculatePrice(\n              s,\n              start,\n              new Date(deadline.getTime() + minutes * 60000),\n            ).total,\n          ).toBe((type === "DAILY" ? daily : overnight) + fee);\n      },\n    );\n  }\n  it("daily deadline is exactly 24 hours", () =>\n    expect(\n      deadlineFor(\n        "2026-11-30T05:00:00+07:00",\n        "DAILY",\n        base.timezone,\n      )?.toISOString(),\n    ).toBe("2026-11-30T22:00:00.000Z"));\n  it("overnight deadline is next calendar noon", () =>\n    expect(deadlineFor(start, "OVERNIGHT", base.timezone)?.toISOString()).toBe(\n      "2026-12-01T05:00:00.000Z",\n    ));\n  it("overnight timezone handles DST", () =>\n    expect(\n      deadlineFor(\n        "2026-10-31T23:00:00-04:00",\n        "OVERNIGHT",\n        "America/New_York",\n      )?.toISOString(),\n    ).toBe("2026-11-01T17:00:00.000Z"));\n  it("daily across DST remains 24 elapsed hours", () => {\n    const from = "2026-10-31T12:00:00-04:00";\n    expect(\n      deadlineFor(from, "DAILY", "America/New_York")!.getTime() -\n        new Date(from).getTime(),\n    ).toBe(86400000);\n  });\n  it("conversion applies at exact threshold from original check-in", () => {\n    const s = {\n      ...base,\n      conversion: {\n        afterHours: 6,\n        rentalType: "DAILY" as const,\n        tariff: { ...base, daily: 200000 },\n      },\n    };\n    expect(calculatePrice(s, start, after(359)).converted).toBe(false);\n    expect(calculatePrice(s, start, after(360)).total).toBe(200000);\n    expect(calculatePrice(s, start, after(1471)).total).toBe(220000);\n  });\n  it("hourly statuses follow billing boundaries", () => {\n    expect(pricingStatus(base, start, after(70))).toBe("GRACE");\n    expect(pricingStatus(base, start, after(71))).toBe("OVERDUE");\n    expect(pricingStatus(base, start, after(120))).toBe("GRACE");\n  });\n});\n\ndescribe("Manual tariff changes", () => {\n  const fan = {\n    ...base,\n    name: "Qu\u1EA1t",\n    planId: "fan",\n    firstHour: 50000,\n    subsequentHour: 10000,\n    daily: 200000,\n    overnight: 150000,\n  };\n  const ac = { ...base, planId: "ac" };\n  it("charges fan first hour and AC next hour without restarting first hour", () => {\n    const price = calculateStayPrice(fan, start, after(120), [\n      { startsAt: after(60), snapshot: ac },\n    ]);\n    expect(price.total).toBe(70000);\n    expect(price.segments.map((s) => s.total)).toEqual([50000, 20000]);\n  });\n  it("keeps original grace and billed hours when switching mid-hour", () => {\n    expect(\n      calculateStayPrice(fan, start, after(70), [\n        { startsAt: after(30), snapshot: ac },\n      ]).total,\n    ).toBe(50000);\n    expect(\n      calculateStayPrice(fan, start, after(71), [\n        { startsAt: after(30), snapshot: ac },\n      ]).total,\n    ).toBe(70000);\n    expect(\n      calculateStayPrice(fan, start, after(131), [\n        { startsAt: after(71), snapshot: ac },\n      ]).total,\n    ).toBe(80000);\n  });\n  it("keeps the existing hourly grace even when the next plan has a changed policy", () => {\n    expect(\n      calculateStayPrice(fan, start, after(70), [\n        { startsAt: after(60), snapshot: { ...ac, hourlyGrace: 0 } },\n      ]).total,\n    ).toBe(50000);\n    expect(\n      calculateStayPrice(fan, start, after(71), [\n        { startsAt: after(60), snapshot: { ...ac, hourlyGrace: 0 } },\n      ]).total,\n    ).toBe(70000);\n  });\n  it("handles multiple switches and retains historical tariff snapshots", () => {\n    const price = calculateStayPrice(fan, start, after(191), [\n      { startsAt: after(60), snapshot: ac },\n      { startsAt: after(131), snapshot: fan },\n    ]);\n    expect(price.total).toBe(100000); // Fan 50k, two AC subsequent hours 40k, fan subsequent 10k.\n  });\n  it.each(["DAILY", "OVERNIGHT"] as const)(\n    "closes an old %s block hourly before starting a new daily block",\n    (oldType) => {\n      const price = calculateStayPrice(\n        { ...fan, rentalType: oldType },\n        start,\n        after(180),\n        [{ startsAt: after(120), snapshot: { ...ac, rentalType: "DAILY" } }],\n      );\n      expect(price.total).toBe(310000); // old fan 2h=60k + new AC daily=250k\n      expect(price.segments[0].reclassified).toBe(true);\n      expect(price.deadline).toBe(\n        new Date(after(120).getTime() + 86400000).toISOString(),\n      );\n    },\n  );\n  it("starts new overnight deadline from change date in hotel timezone", () => {\n    const price = calculateStayPrice(fan, start, after(180), [\n      { startsAt: after(120), snapshot: { ...ac, rentalType: "OVERNIGHT" } },\n    ]);\n    expect(price.total).toBe(260000);\n    expect(price.deadline).toBe("2026-12-01T05:00:00.000Z");\n  });\n  it("continues hourly billing after reclassifying a daily stay", () => {\n    expect(\n      calculateStayPrice({ ...fan, rentalType: "DAILY" }, start, after(180), [\n        { startsAt: after(120), snapshot: ac },\n      ]).total,\n    ).toBe(80000);\n  });\n  it("settles the previous room and starts a new hourly cycle only for a room move", () => {\n    const price = calculateStayPrice(fan, start, after(120), [\n      { startsAt: after(60), snapshot: { ...ac, restartHourlyCycle: true } },\n    ]);\n    expect(price.segments.map((s) => s.total)).toEqual([50000, 60000]);\n    expect(price.total).toBe(110000);\n    // A later tariff change within the new room retains its hourly boundary.\n    const later = calculateStayPrice(fan, start, after(180), [\n      { startsAt: after(60), snapshot: { ...ac, restartHourlyCycle: true } },\n      { startsAt: after(120), snapshot: fan },\n    ]);\n    expect(later.total).toBe(120000);\n  });\n  it("rejects future or reverse change times", () => {\n    expect(() =>\n      calculateStayPrice(fan, start, after(120), [\n        { startsAt: after(121), snapshot: ac },\n      ]),\n    ).toThrow();\n    expect(() =>\n      calculateStayPrice(fan, start, after(120), [\n        { startsAt: after(60), snapshot: ac },\n        { startsAt: after(59), snapshot: fan },\n      ]),\n    ).toThrow();\n  });\n});\n', "tests/setup.ts": 'import "dotenv/config";\nconst url = new URL(process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL!);\nurl.pathname = "/hoangyen_test";\nprocess.env.DATABASE_URL = url.toString();\n', "scripts/backup.sh": `#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p backups
chmod 700 backups
node --input-type=module <<'JS'
import 'dotenv/config';
import { spawnSync } from 'node:child_process';
import { chmodSync } from 'node:fs';
const file=\`backups/hotel-\${new Date().toISOString().replaceAll(':','-')}.dump\`;
const url=new URL(process.env.DATABASE_URL);
const result=spawnSync('pg_dump',['--format=custom','--file',file,'--dbname',url.pathname.slice(1)],{stdio:'inherit',env:{...process.env,PGHOST:url.hostname,PGPORT:url.port||'5432',PGUSER:decodeURIComponent(url.username),PGPASSWORD:decodeURIComponent(url.password)}});
if(result.status!==0)process.exit(result.status??1);
chmodSync(file,0o600);console.log(file);
JS
`, "scripts/create-owner.ts": 'import "dotenv/config";\nimport { z } from "zod";\nimport { initializeHotel } from "../src/server/services";\nimport { hashPassword } from "../src/server/security";\nimport { db } from "../src/server/db";\nconst [email, name, hotelName] = process.argv.slice(2);\nconst input = z\n  .object({\n    email: z.email(),\n    name: z.string().min(2).max(160),\n    hotelName: z.string().min(2).max(160),\n    password: z.string().min(12).max(128),\n  })\n  .parse({ email, name, hotelName, password: process.env.OWNER_PASSWORD });\ntry {\n  const passwordHash = await hashPassword(input.password);\n  await db.$transaction(\n    async (tx) => {\n      const owner = await tx.user.create({\n        data: {\n          email: input.email.toLowerCase(),\n          name: input.name,\n          passwordHash,\n        },\n      });\n      await initializeHotel(tx, input.hotelName, owner.id);\n    },\n    { timeout: 15000 },\n  );\n  console.log("Owner and hotel created.");\n} finally {\n  await db.$disconnect();\n}\n', "scripts/prepare-tests.ts": `import "dotenv/config";
import { Client } from "pg";
import { spawnSync } from "node:child_process";
const url = new URL(process.env.DATABASE_URL!);
url.pathname = "/postgres";
const client = new Client({ connectionString: url.toString() });
await client.connect();
if (
  !(
    await client.query(
      "SELECT 1 FROM pg_database WHERE datname='hoangyen_test'",
    )
  ).rowCount
)
  await client.query("CREATE DATABASE hoangyen_test");
await client.end();
url.pathname = "/hoangyen_test";
for (const args of [
  ["prisma", "migrate", "deploy"],
  ["tsx", "prisma/seed.ts"],
]) {
  const result = spawnSync("npx", args, {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: url.toString() },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
`, "scripts/restore-check.ts": 'import "dotenv/config";\nimport { Client } from "pg";\nimport { spawnSync } from "node:child_process";\nimport { decrypt } from "../src/server/security";\nimport { db } from "../src/server/db";\nconst file = process.argv[2];\nif (!file)\n  throw new Error("Usage: npx tsx scripts/restore-check.ts backups/file.dump");\nconst url = new URL(process.env.DATABASE_URL!);\nurl.pathname = "/postgres";\nconst admin = new Client({ connectionString: url.toString() });\nawait admin.connect();\nconst name = `hoangyen_restore_${Date.now()}`;\nawait admin.query(`CREATE DATABASE "${name}"`);\nawait admin.end();\nurl.pathname = `/${name}`;\nconst result = spawnSync(\n  "pg_restore",\n  ["--exit-on-error", "--no-owner", "--dbname", name, file],\n  {\n    stdio: "inherit",\n    env: {\n      ...process.env,\n      PGHOST: url.hostname,\n      PGPORT: url.port || "5432",\n      PGUSER: decodeURIComponent(url.username),\n      PGPASSWORD: decodeURIComponent(url.password),\n    },\n  },\n);\nif (result.status !== 0) process.exit(result.status ?? 1);\nconst restored = new Client({ connectionString: url.toString() });\nawait restored.connect();\nconst counts = await restored.query(\n  \'SELECT (SELECT COUNT(*) FROM "Room") AS rooms, (SELECT COUNT(*) FROM "Customer") AS customers, (SELECT COUNT(*) FROM "Invoice") AS invoices, (SELECT COUNT(*) FROM "Payment") AS payments\',\n);\nconst customer = await restored.query(\n  \'SELECT "identityEncrypted" FROM "Customer" LIMIT 1\',\n);\nif (customer.rowCount) decrypt(customer.rows[0].identityEncrypted);\nconsole.log(\n  `Restore verified into ${name}. Counts ${JSON.stringify(counts.rows[0])}. PII decryption ${customer.rowCount ? "verified" : "no customer records"}.`,\n);\nawait restored.end();\nawait db.$disconnect();\n', "scripts/setup-local.sh": `#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .local
if [ ! -f .env ]; then
  node --input-type=module <<'JS'
import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';
const secret = randomBytes(24).toString('hex');
writeFileSync('.local/pgpass', secret, { mode: 0o600 });
writeFileSync('.env', \`DATABASE_URL=postgresql://hoangyen:\${secret}@127.0.0.1:55432/hoangyen\\nDATA_KEY=\${randomBytes(32).toString('hex')}\\nAPP_ORIGIN=http://127.0.0.1:3000\\nCOOKIE_SECURE=false\\nDEMO_PASSWORD=Demo-HoangYen-2026!\\n\`, { mode: 0o600 });
JS
fi
PG_BIN="$(pg_config --bindir)"
if [ ! -f .local/pgdata/PG_VERSION ]; then
  "$PG_BIN/initdb" -D "$PWD/.local/pgdata" -U hoangyen --pwfile="$PWD/.local/pgpass" --auth-host=scram-sha-256 --auth-local=trust >/dev/null
fi
if ! "$PG_BIN/pg_ctl" -D "$PWD/.local/pgdata" status >/dev/null; then
  "$PG_BIN/pg_ctl" -D "$PWD/.local/pgdata" -l "$PWD/.local/postgres.log" -o '-p 55432 -h 127.0.0.1 -k /tmp' start
fi
if ! "$PG_BIN/psql" -h /tmp -p 55432 -U hoangyen -d postgres -Atqc "SELECT 1 FROM pg_database WHERE datname='hoangyen'" | rg -q 1; then
  "$PG_BIN/createdb" -h /tmp -p 55432 -U hoangyen hoangyen
fi
npm run db:generate
npm run db:migrate
npm run db:seed
`, "docs/API.md": "# API contract\n\nM\u1ECDi response l\xE0 JSON tr\u1EEB export CSV. M\u1ECDi request ghi c\xF3 Content-Type application/json v\xE0 Origin kh\u1EDBp APP_ORIGIN. Login tr\u1EA3 cookie HttpOnly. API kh\xE1ch s\u1EA1n x\xE1c th\u1EF1c session v\xE0 membership theo hotelId. Nh\u1EADn ph\xF2ng, tr\u1EA3 ph\xF2ng v\xE0 thu n\u1EE3 c\u1EA7n Idempotency-Key 8\u2013100 k\xFD t\u1EF1 ch\u1EEF, s\u1ED1, g\u1EA1ch d\u01B0\u1EDBi ho\u1EB7c g\u1EA1ch ngang.\n\n| Method | Path d\u01B0\u1EDBi /api | Payload / k\u1EBFt qu\u1EA3 |\n|---|---|---|\n| POST | auth/login | email, password \u2192 cookie session |\n| POST | auth/logout | {} \u2192 thu h\u1ED3i phi\xEAn |\n| GET | hotels | danh s\xE1ch membership c\u1EE7a ng\u01B0\u1EDDi \u0111ang \u0111\u0103ng nh\u1EADp |\n| POST | hotels | name \u2192 t\u1EA1o c\u01A1 s\u1EDF, y\xEAu c\u1EA7u ng\u01B0\u1EDDi d\xF9ng l\xE0 ch\u1EE7 |\n| GET | hotels/{hotelId}/config | hotel, member, floors, categories, plans, facilities, policy |\n| GET | hotels/{hotelId}/dashboard | rooms, today, trend, recent, now |\n| GET/POST | hotels/{hotelId}/rooms | danh s\xE1ch / names[], floorId, categoryId, capacity, facilityIds[], notes |\n| PATCH | hotels/{hotelId}/rooms/{id} | name, floorId, categoryId, active, operationalStatus, customPrices, capacity, facilityIds, notes |\n| POST | hotels/{hotelId}/quotes | roomId, planId, rentalType, checkout? \u2192 snapshot v\xE0 estimate |\n| POST | hotels/{hotelId}/stays | roomId, planId, rentalType, guests[], plannedCheckout? |\n| POST | hotels/{hotelId}/stays/{id}/checkout | paymentMethod, paymentAmount?, discount, extras[] \u2192 Invoice |\n| GET/POST | hotels/{hotelId}/customers | ?q= t\xEAn/\u0111i\u1EC7n tho\u1EA1i/gi\u1EA5y t\u1EDD \u0111\u1EA7y \u0111\u1EE7 / kh\xE1ch m\u1EDBi |\n| GET | hotels/{hotelId}/customers/{id} | l\u1ECBch s\u1EED l\u01B0\u1EE3t \u1EDF v\xE0 h\xF3a \u0111\u01A1n |\n| GET | hotels/{hotelId}/customers/{id}/sensitive | identity, phone, c\u1EA7n sensitive |\n| GET | hotels/{hotelId}/guest-export | from,to \u2192 CSV, c\u1EA7n guestExport |\n| GET | hotels/{hotelId}/invoices | t\u1ED1i \u0111a 200 h\xF3a \u0111\u01A1n g\u1EA7n nh\u1EA5t |\n| GET | hotels/{hotelId}/invoices/{id} | chi ti\u1EBFt, items, payments |\n| POST | hotels/{hotelId}/invoices/{id}/payments | amount, method \u2192 payment, kh\xF4ng v\u01B0\u1EE3t c\xF4ng n\u1EE3 |\n| GET | hotels/{hotelId}/reports | from,to,roomId?,categoryId?,rentalType?,method?,format=csv? |\n| PATCH | hotels/{hotelId}/settings | th\xF4ng tin kh\xE1ch s\u1EA1n, allowDebt, cleaningRequired |\n| POST | hotels/{hotelId}/policy | hourlyGrace,overtimeGrace,overtimePrice,overnightCheckoutHour,conversionAfterHours,conversionRentalType,conversionPlanId |\n| POST/PATCH | hotels/{hotelId}/plans[/{id}] | name, firstHour, subsequentHour, daily, overnight, categoryIds[], flags |\n| POST/PATCH | hotels/{hotelId}/floors[/{id}] | name, active?, sortOrder? |\n| POST/PATCH | hotels/{hotelId}/categories[/{id}] | name, active? |\n| POST | hotels/{hotelId}/facilities | name |\n| GET/POST | hotels/{hotelId}/employees | email,name,password,permissions[],active \u2192 membership |\n| GET | hotels/{hotelId}/audit | t\u1ED1i \u0111a 200 s\u1EF1 ki\u1EC7n g\u1EA7n nh\u1EA5t |\n\nGuest m\u1EDBi c\xF3 name, identity b\u1EAFt bu\u1ED9c, phone, birthDate YYYY-MM-DD, notes t\xF9y ch\u1ECDn. Kh\xE1ch c\u0169 d\xF9ng {id}. Ph\u1EA7n t\u1EED \u0111\u1EA7u guests l\xE0 kh\xE1ch ch\xEDnh. RentalType l\xE0 HOURLY, DAILY ho\u1EB7c OVERNIGHT. PaymentMethod l\xE0 CASH ho\u1EB7c TRANSFER. S\u1ED1 ti\u1EC1n l\xE0 integer \u0111\u01A1n v\u1ECB nh\u1ECF nh\u1EA5t c\u1EE7a currency. Timestamp \u0111\u1EA7u v\xE0o ISO c\xF3 timezone.\n\n400 \u0111\u1EA7u v\xE0o sai, 401 thi\u1EBFu phi\xEAn, 403 thi\u1EBFu quy\u1EC1n ho\u1EB7c Origin sai, 404 kh\xF4ng t\xECm th\u1EA5y trong tenant, 409 xung \u0111\u1ED9t tr\u1EA1ng th\xE1i/d\u1EEF li\u1EC7u/key, 415 content type, 429 v\u01B0\u1EE3t t\u1EA7n su\u1EA5t, 500 l\u1ED7i h\u1EC7 th\u1ED1ng. Client gi\u1EEF c\xF9ng idempotency key v\xE0 n\u1ED9i dung khi th\u1EED l\u1EA1i sau l\u1ED7i m\u1EA1ng. N\u1ED9i dung \u0111\u1ED5i c\u1EA7n key m\u1EDBi. Checkout l\u1EA1i c\xF9ng Stay tr\u1EA3 Invoice \u0111\xE3 t\u1EA1o v\xE0 kh\xF4ng ghi th\xEAm payment.\n\nCollected d\xF9ng th\u1EDDi \u0111i\u1EC3m Payment.createdAt trong m\xFAi gi\u1EDD hotel. Outstanding b\xE1o c\xE1o l\xE0 s\u1ED1 d\u01B0 hi\u1EC7n t\u1EA1i c\u1EE7a c\xE1c Invoice ph\xE1t h\xE0nh trong k\u1EF3. Occupancy t\xEDnh s\u1ED1 milliseconds ph\xF2ng c\xF3 kh\xE1ch chia s\u1ED1 milliseconds ph\xF2ng ho\u1EA1t \u0111\u1ED9ng trong kho\u1EA3ng \u0111\xE3 qua. Kho\u1EA3n t\u1EA1m t\xEDnh t\u1EEB active Stay l\xE0 \u01B0\u1EDBc t\xEDnh \u0111\u1EBFn th\u1EDDi \u0111i\u1EC3m truy v\u1EA5n.\n\n## Kho\u1EA3n ph\xE1t sinh \u0111\xE3 l\u01B0u\n\nPOST /api/hotels/{hotelId}/stays/{stayId}/charges nh\u1EADn description v\xE0 amount nguy\xEAn d\u01B0\u01A1ng, k\xE8m Idempotency-Key. Kho\u1EA3n \u0111\u01B0\u1EE3c ghi ngay cho l\u01B0\u1EE3t \u1EDF ACTIVE. POST /api/hotels/{hotelId}/stays/{stayId}/charges/{chargeId}/void b\u1ECF kho\u1EA3n tr\u01B0\u1EDBc tr\u1EA3 ph\xF2ng, c\xF3 audit. C\u1EA3 hai thao t\xE1c kh\xF3a Stay v\xE0 ki\u1EC3m tra tenant. Dashboard c\u1ED9ng c\xE1c kho\u1EA3n ch\u01B0a b\u1ECF v\xE0o estimate.total. Checkout \u0111\u1ECDc ch\xFAng t\u1EEB database \u0111\u1EC3 l\u1EADp InvoiceItem. Tr\u01B0\u1EDDng extras c\u0169 c\u1EE7a checkout v\u1EABn \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3 cho client c\u0169.\n\n## \u0110\u1ED5i g\xF3i gi\u1EEFa l\u01B0\u1EE3t \u1EDF v\xE0 x\xF3a h\u1ED3 s\u01A1 kh\xE1ch\n\nPOST /api/hotels/{hotelId}/stays/{id}/pricing-quote nh\u1EADn planId, rentalType v\xE0 expectedChangeId (null khi ch\u01B0a \u0111\u1ED5i), tr\u1EA3 before/after c\xF9ng expectedChangeId cho l\u1EA7n x\xE1c nh\u1EADn. POST .../pricing-change nh\u1EADn c\xF9ng d\u1EEF li\u1EC7u v\xE0 Idempotency-Key. L\u1EA7n x\xE1c nh\u1EADn l\u1EA5y th\u1EDDi \u0111i\u1EC3m server hi\u1EC7n t\u1EA1i. L\u1ECBch s\u1EED StayPricingChange gi\u1EEF snapshot t\u1EEBng m\u1ED1c. Hourly \u0111\u1ED5i qu\u1EA1t/l\u1EA1nh gi\u1EEF \u0111\u1ED3ng h\u1ED3 v\xE0 s\u1ED1 gi\u1EDD \u0111\xE3 t\xEDnh, gi\u1EDD m\u1EDBi d\xF9ng subsequentHour m\u1EDBi. \u0110\u1ED5i kh\u1ECFi ng\xE0y/\u0111\xEAm ch\u1ED1t ph\u1EA7n tr\u01B0\u1EDBc theo gi\u1EDD, ng\xE0y/\u0111\xEAm m\u1EDBi b\u1EAFt \u0111\u1EA7u \u1EDF m\u1ED1c chuy\u1EC3n. C\xE1c l\u01B0\u1EE3t kh\xF4ng \u0111\u1ED5i v\u1EABn d\xF9ng quy t\u1EAFc c\u0169. H\xF3a \u0111\u01A1n ph\xE2n d\xF2ng t\u1EEBng ch\u1EB7ng. B\xE1o c\xE1o theo lo\u1EA1i thu\xEA d\xF9ng lo\u1EA1i thu\xEA cu\u1ED1i c\xF9ng c\u1EE7a Stay.\n\nPOST /api/hotels/{hotelId}/customers/{id}/delete c\u1EA7n Idempotency-Key. Customer ch\u01B0a c\xF3 l\u01B0\u1EE3t \u1EDF \u0111\u01B0\u1EE3c x\xF3a. Customer \u0111\xE3 c\xF3 l\u1ECBch s\u1EED \u0111\u01B0\u1EE3c \u1EA9n b\u1EB1ng deletedAt. T\xECm ki\u1EBFm b\u1ECF c\xE1c h\u1ED3 s\u01A1 \u1EA9n, l\u1ECBch s\u1EED ch\u1EE9ng t\u1EEB \u0111\u01B0\u1EE3c gi\u1EEF. T\u1EA1o l\u1EA1i b\u1EB1ng gi\u1EA5y t\u1EDD \u0111\u1EA7y \u0111\u1EE7 c\xF3 th\u1EC3 kh\xF4i ph\u1EE5c h\u1ED3 s\u01A1 \u1EA9n. Thao t\xE1c kh\xF3a Customer \u0111\u1EC3 tu\u1EA7n t\u1EF1 v\u1EDBi nh\u1EADn ph\xF2ng v\xE0 ghi audit.\n\n## Chuy\u1EC3n ph\xF2ng v\xE0 gia h\u1EA1n d\u1EF1 ki\u1EBFn\n\nPOST /api/hotels/{hotelId}/stays/{id}/move-quote nh\u1EADn roomId (ph\xF2ng \u0111\xEDch), planId, rentalType, expectedChangeId. POST .../move nh\u1EADn c\xF9ng payload k\xE8m Idempotency-Key. Ph\xF2ng \u0111\xEDch ph\u1EA3i s\u1EB5n s\xE0ng, \u0111\u1EE7 s\u1EE9c ch\u1EE9a v\xE0 c\xF3 g\xF3i t\u01B0\u01A1ng th\xEDch. Server kh\xF3a c\u1EA5u h\xECnh, Stay v\xE0 hai ph\xF2ng theo th\u1EE9 t\u1EF1 ID. Ch\u1EB7ng c\u0169 k\u1EBFt th\xFAc \u1EDF th\u1EDDi \u0111i\u1EC3m x\xE1c nh\u1EADn theo quy t\u1EAFc \u0111\u1ED5i g\xF3i hi\u1EC7n h\xE0nh, ph\u1EA7n ng\xE0y/\u0111\xEAm c\u0169 ch\u1ED1t theo gi\u1EDD. G\xF3i ph\xF2ng \u0111\xEDch b\u1EAFt \u0111\u1EA7u ch\u1EB7ng \u0111\u1ED9c l\u1EADp t\u1EA1i m\u1ED1c chuy\u1EC3n, bao g\u1ED3m gi\u1EDD \u0111\u1EA7u m\u1EDBi n\u1EBFu thu\xEA gi\u1EDD. Kh\xE1c v\u1EDBi \u0111\u1ED5i qu\u1EA1t/l\u1EA1nh t\u1EA1i c\xF9ng ph\xF2ng, chuy\u1EC3n ph\xF2ng kh\u1EDFi \u0111\u1ED9ng l\u1EA1i chu k\u1EF3 gi\u1EDD. RoomMove gi\u1EEF l\u1ECBch s\u1EED v\u1ECB tr\xED v\u1EADt l\xFD. Kho\u1EA3n ph\xE1t sinh, kh\xE1ch c\xF9ng \u1EDF v\xE0 gi\u1EDD h\u1EB9n \u0111\u01B0\u1EE3c gi\u1EEF tr\xEAn c\xF9ng Stay. Ph\xF2ng c\u0169 chuy\u1EC3n READY ho\u1EB7c CLEANING theo c\u1EA5u h\xECnh c\u01A1 s\u1EDF. Kh\xF4ng thu ti\u1EC1n hay ph\xE1t h\xE0nh h\xF3a \u0111\u01A1n khi chuy\u1EC3n.\n\nPOST .../extend nh\u1EADn plannedCheckout ISO c\xF3 timezone v\xE0 expectedPlannedCheckout (null n\u1EBFu ch\u01B0a h\u1EB9n), k\xE8m Idempotency-Key. Ch\u1EC9 c\u1EADp nh\u1EADt gi\u1EDD h\u1EB9n tr\u1EA3 sau gi\u1EDD h\u1EB9n hi\u1EC7n t\u1EA1i v\xE0 hi\u1EC7n t\u1EA1i server. H\u1EA1n t\xEDnh ph\xED v\xE0 snapshot kh\xF4ng \u0111\u1ED5i. M\u1ED9t ch\u1EC9nh s\u1EEDa gi\u1EDD h\u1EB9n \u0111\u1ED3ng th\u1EDDi nh\u1EADn 409. Gia h\u1EA1n kh\xF4ng mi\u1EC5n ph\u1EE5 thu; l\u1EC5 t\xE2n d\xF9ng \u0111\u1ED5i g\xF3i n\u1EBFu mu\u1ED1n \u0111\u1ED5i c\xE1ch t\xEDnh ti\u1EC1n.\n\nC\xF4ng su\u1EA5t chia th\u1EDDi gian Stay theo RoomMove v\xE0 t\xEDnh ph\u1EA7n giao t\u1EA1i t\u1EEBng ph\xF2ng. Chuy\u1EC3n ph\xF2ng kh\xF4ng t\u0103ng s\u1ED1 kh\xE1ch nh\u1EADn/tr\u1EA3. B\u1ED9 l\u1ECDc doanh thu ph\xF2ng v\u1EABn g\xE1n to\xE0n h\xF3a \u0111\u01A1n v\xE0o ph\xF2ng cu\u1ED1i c\xF9ng c\u1EE7a Stay, c\xF9ng quy t\u1EAFc \u0111\xE3 c\xF3; ch\u01B0a ph\xE2n b\u1ED5 doanh thu theo ch\u1EB7ng. B\u1ED9 l\u1ECDc rentalType ti\u1EBFp t\u1EE5c d\xF9ng lo\u1EA1i thu\xEA cu\u1ED1i c\xF9ng.\n\n## V\u1EADn h\xE0nh m\u1ED9t c\u01A1 s\u1EDF\n\nGiao di\u1EC7n b\u1ECF ch\u1ECDn/th\xEAm c\u01A1 s\u1EDF. Checkout lu\xF4n \u0111\u1EB7t ph\xF2ng CLEANING. POST /hotels/{hotelId}/rooms/{id}/status nh\u1EADn operationalStatus READY, CLEANING ho\u1EB7c MAINTENANCE v\xE0 Idempotency-Key. L\u1EC5 t\xE2n v\u1EADn h\xE0nh \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i, server kh\xF3a ph\xF2ng v\xE0 t\u1EEB ch\u1ED1i ph\xF2ng c\xF3 Stay ACTIVE. B\u1EA3o tr\xEC ch\u1EC9 \u0111\u1ED5i Room v\xE0 ghi audit, kh\xF4ng t\u1EA1o h\xF3a \u0111\u01A1n ho\u1EB7c l\u01B0\u1EE3t \u1EDF.\n\nGET /hotels/{hotelId}/operations?from=YYYY-MM-DD tr\u1EA3 segments trong b\u1EA3y ng\xE0y t\u1EEB \u0111\u1EA7u ng\xE0y \u0111\u1ECBa ph\u01B0\u01A1ng. T\u1EEBng segment ch\u1EE9a roomId, start/end, t\xEAn kh\xE1ch ch\xEDnh, active v\xE0 expected. RoomMove chia l\u1ECBch theo v\u1ECB tr\xED th\u1EF1c t\u1EBF. Client hi\u1EC3n th\u1ECB theo Ng\xE0y/Tu\u1EA7n v\xE0 \u0111\xE1nh d\u1EA5u gi\u1EDD h\u1EB9n b\u1EB1ng vi\u1EC1n n\xE9t \u0111\u1EE9t.\n", "docs/ARCHITECTURE.md": "# Ki\u1EBFn tr\xFAc Ho\xE0ng Y\u1EBFn\n\nNext.js ph\u1EE5c v\u1EE5 UI v\xE0 API trong m\u1ED9t modular monolith. Route Handler g\u1ECDi authentication, authorization v\xE0 validation tr\u01B0\u1EDBc service. Service ph\u1ED1i h\u1EE3p transaction. Repository nh\u1EADn hotelId \u0111\xE3 x\xE1c th\u1EF1c. Domain Pricing Engine thu\u1EA7n TypeScript nh\u1EADn snapshot v\xE0 hai th\u1EDDi \u0111i\u1EC3m.\n\n```mermaid\nflowchart TD\n  UI[React room dashboard] --> API[Next.js Route Handler]\n  API --> AUTH[Session and membership authorization]\n  AUTH --> SERVICE[Check-in / checkout services]\n  SERVICE --> PRICE[Pure pricing engine]\n  SERVICE --> REPO[Tenant-scoped repository]\n  REPO --> PG[(PostgreSQL)]\n```\n\n## D\u1EEF li\u1EC7u v\xE0 tenant\n\nUser c\xF3 danh t\xEDnh d\xF9ng chung. HotelMembership c\xF3 role OWNER ho\u1EB7c RECEPTIONIST c\xF9ng permission theo c\u01A1 s\u1EDF. C\xE1c quan h\u1EC7 ph\xF2ng, kh\xE1ch, l\u01B0\u1EE3t \u1EDF, invoice v\xE0 payment d\xF9ng kh\xF3a ngo\u1EA1i gh\xE9p hotelId. Repository v\xE0 API \u0111\u1EC1u gi\u1EDBi h\u1EA1n tenant. Database role c\u1EE7a \u1EE9ng d\u1EE5ng c\xF3 quy\u1EC1n \u0111\u1ECDc schema, n\xEAn g\u1ECDi tr\u1EF1c ti\u1EBFp database c\u1EA7n \u0111\u01B0\u1EE3c b\u1EA3o v\u1EC7 nh\u01B0 quy\u1EC1n qu\u1EA3n tr\u1ECB h\u1EC7 th\u1ED1ng.\n\n## Transaction\n\nNh\u1EADn ph\xF2ng kh\xF3a h\xE0ng Room b\u1EB1ng FOR UPDATE r\u1ED3i ki\u1EC3m tra tr\u1EA1ng th\xE1i. Ch\u1EC9 m\u1EE5c partial unique Stay_one_active_room b\u1EA3o v\u1EC7 m\u1ECDi \u0111\u01B0\u1EDDng ghi. M\u1ED9t transaction t\u1EA1o Customer n\u1EBFu c\u1EA7n, Stay, StayGuest, snapshot v\xE0 audit.\n\nTr\u1EA3 ph\xF2ng kh\xF3a Stay, ki\u1EC3m tra invoice c\u0169, kh\xF3a Room, t\xEDnh gi\xE1 b\u1EB1ng snapshot r\u1ED3i t\u1EA1o Invoice, InvoiceItem, Payment, c\u1EADp nh\u1EADt Stay/Room v\xE0 ghi audit. Unique stayId c\u1EE7a Invoice ch\u1ED1ng h\xF3a \u0111\u01A1n tr\xF9ng. G\u1EEDi l\u1EB7p c\xF9ng key v\xE0 n\u1ED9i dung tr\u1EA3 k\u1EBFt qu\u1EA3 \u0111\xE3 l\u01B0u. Key \u0111\u1ED5i n\u1ED9i dung nh\u1EADn 409. Advisory transaction lock ph\u1ED1i h\u1EE3p nhi\u1EC1u process theo key. Thu n\u1EE3 kh\xF3a Invoice tr\u01B0\u1EDBc khi ki\u1EC3m tra s\u1ED1 d\u01B0.\n\n## Ti\u1EC1n v\xE0 th\u1EDDi gian\n\nVND l\u01B0u integer \u0111\u1ED3ng. Ti\u1EC1n t\u1EC7 kh\xE1c l\u01B0u integer \u0111\u01A1n v\u1ECB nh\u1ECF nh\u1EA5t theo ISO. C\xE1c timestamp l\xE0 timestamptz UTC. Daily c\u1ED9ng \u0111\xFAng 24 gi\u1EDD th\u1EF1c. Overnight l\u1EA5y 12 gi\u1EDD ng\xE0y l\u1ECBch k\u1EBF ti\u1EBFp trong timezone snapshot. Completed minutes d\xF9ng floor tr\u01B0\u1EDBc t\xEDnh ph\xED. Snapshot gi\u1EEF gi\xE1 g\u1ED1c v\xE0 gi\xE1 chuy\u1EC3n g\xF3i n\u1EBFu c\xF3. Invoice gi\u1EEF th\xF4ng tin c\u01A1 s\u1EDF, t\xEAn ph\xF2ng, ti\u1EC1n t\u1EC7 v\xE0 timezone khi ph\xE1t h\xE0nh.\n\n## Giao di\u1EC7n v\xE0 l\xE0m m\u1EDBi\n\nServer Component ki\u1EC3m tra phi\xEAn. Client Components hi\u1EC3n th\u1ECB form v\xE0 d\u1EEF li\u1EC7u JSON t\u1EEB API. Dashboard poll 15 gi\xE2y v\xE0 refresh sau mutation. C\xE1c thao t\xE1c ghi v\u1EABn ki\u1EC3m tra l\u1EA1i tr\u1EA1ng th\xE1i trong transaction. Recharts d\xF9ng payment th\u1EADt, UI hi\u1EC7n ri\xEAng collected, estimate v\xE0 invoice debt.\n\n## Quy\u1EC1n\n\nOWNER c\xF3 m\u1ECDi quy\u1EC1n t\u1EA1i c\u01A1 s\u1EDF. RECEPTIONIST c\xF3 v\u1EADn h\xE0nh ph\xF2ng, kh\xE1ch, invoice, payment v\xE0 c\xE1c permission \u0111\u01B0\u1EE3c ch\u1EE7 c\u1EA5p. pricing qu\u1EA3n tr\u1ECB c\u1EA5u h\xECnh ph\xF2ng v\xE0 gi\xE1, settings qu\u1EA3n tr\u1ECB ch\xEDnh s\xE1ch v\xE0 c\u01A1 s\u1EDF, reports xem b\xE1o c\xE1o, discount gi\u1EA3m gi\xE1, sensitive xem PII, guestExport xu\u1EA5t l\u01B0u tr\xFA, employees qu\u1EA3n l\xFD nh\xE2n vi\xEAn, audit xem nh\u1EADt k\xFD. Ch\u1EE7 \u0111\xE3 \u0111\u0103ng nh\u1EADp c\xF3 th\u1EC3 t\u1EA1o c\u01A1 s\u1EDF m\u1EDBi. CLI d\xF9ng cho ch\u1EE7 \u0111\u1EA7u ti\xEAn.\n\n## B\u1EA3o m\u1EADt\n\nArgon2id b\u1EA3o v\u1EC7 password. Cookie session HttpOnly/SameSite=Lax/Secure tr\xEAn HTTPS. Origin ch\xEDnh x\xE1c v\xE0 JSON content-type b\u1EAFt bu\u1ED9c cho request ghi. Kh\xF4ng tin forwarded headers \u0111\u1EC3 x\xE1c \u0111\u1ECBnh ng\u01B0\u1EDDi d\xF9ng. Rate limit t\xE0i kho\u1EA3n d\xF9ng PostgreSQL. AES-GCM m\xE3 h\xF3a gi\u1EA5y t\u1EDD/\u0111i\u1EC7n tho\u1EA1i. HMAC tenant-scoped cho exact lookup. Audit ch\u1EC9 l\u01B0u actor/action/entity/time. DATA_KEY l\xE0 b\xED m\u1EADt c\u1EA7n sao l\u01B0u t\xE1ch database. HTTP localhost d\xF9ng COOKIE_SECURE=false. Reverse proxy production c\u1EA7n gi\u1EDBi h\u1EA1n request size, request rate theo IP v\xE0 k\u1EBFt th\xFAc TLS.\n\n## Gi\xE1 v\xE0 c\u1EA5u h\xECnh\n\nPh\xF2ng v\u1EADt l\xFD c\xF3 lo\u1EA1i ph\xF2ng. PricingPlan th\u1EC3 hi\u1EC7n l\u1EF1a ch\u1ECDn gi\xE1, quan h\u1EC7 RoomCategoryPricingPlan x\xE1c \u0111\u1ECBnh \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n. P04 c\xF3 hai g\xF3i theo l\u1EF1a ch\u1ECDn gi\u1EDD, c\xF9ng gi\xE1 ng\xE0y/\u0111\xEAm. Gi\xE1 ri\xEAng theo ph\xF2ng ghi \u0111\xE8 tariff khi snapshot. M\u1ED7i l\u1EA7n l\u01B0u ch\xEDnh s\xE1ch t\u1EA1o version m\u1EDBi. Ch\u1EE7 c\xF3 th\u1EC3 b\u1EADt chuy\u1EC3n g\xF3i sau s\u1ED1 gi\u1EDD th\u1EF1c t\u1EBF \u0111\xE3 c\u1EA5u h\xECnh, t\xEDnh l\u1EA1i to\xE0n l\u01B0\u1EE3t t\u1EEB check-in g\u1ED1c. Quy t\u1EAFc ch\u1EC9 \xE1p d\u1EE5ng cho ph\xF2ng \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n d\xF9ng g\xF3i \u0111\xEDch. Seed kh\xF4ng t\u1EA1o d\u1EEF li\u1EC7u kh\xE1ch ho\u1EB7c ti\u1EC1n thu gi\u1EA3.\n\n## S\u01A1 \u0111\u1ED3 ph\xF2ng Luxury Rose\n\nS\u01A1 \u0111\u1ED3 ph\xF2ng l\xE0 trang m\u1EB7c \u0111\u1ECBnh, nh\xF3m ph\xF2ng theo t\u1EA7ng trong c\u1EA5u h\xECnh. Sidebar t\xE1ch V\u1EADn h\xE0nh, T\xE0i ch\xEDnh, Thi\u1EBFt l\u1EADp. RoomBoard ch\u1EA1y \u0111\u1ED3ng h\u1ED3 m\u1ED7i gi\xE2y v\xE0 d\xF9ng c\xF9ng calculateStayPrice cho \u01B0\u1EDBc t\xEDnh; poll server m\u1ED7i 15 gi\xE2y v\xE0 refresh sau thao t\xE1c. S\u1ED1 ti\u1EC1n ch\xEDnh th\u1EE9c v\u1EABn \u0111\u01B0\u1EE3c ch\u1ED1t trong transaction server. StayDialog d\xF9ng Radix Dialog variant drawer, gi\u1EEF focus trap, Escape v\xE0 tr\u1EA3 focus v\u1EC1 th\u1EBB ph\xF2ng. H\xE0nh \u0111\u1ED9ng nh\u1EADn/tr\u1EA3, d\u1ECBch v\u1EE5, \u0111\u1ED5i gi\xE1, gia h\u1EA1n v\xE0 chuy\u1EC3n ph\xF2ng g\u1ECDi API th\u1EADt.\n\nRoomMove ghi v\u1ECB tr\xED v\u1EADt l\xFD t\u1EEB ph\xF2ng c\u0169 sang ph\xF2ng m\u1EDBi trong c\xF9ng transaction v\u1EDBi StayPricingChange. Snapshot t\u1EA1i l\u1EA7n chuy\u1EC3n c\xF3 restartHourlyCycle \u0111\u1EC3 ph\xE2n bi\u1EC7t v\u1EDBi vi\u1EC7c \u0111\u1ED5i ti\u1EC7n nghi t\u1EA1i c\xF9ng ph\xF2ng. Ch\u1EC9 l\u1EA7n chuy\u1EC3n \u0111\xF3 m\u1EDF chu k\u1EF3 gi\u1EDD m\u1EDBi; \u0111\u1ED5i g\xF3i sau \u0111\xF3 ti\u1EBFp t\u1EE5c chu k\u1EF3 m\u1EDBi. C\xF4ng su\u1EA5t d\xF9ng c\xE1c \u0111o\u1EA1n v\u1ECB tr\xED v\u1EADt l\xFD, ti\u1EC1n h\xF3a \u0111\u01A1n ti\u1EBFp t\u1EE5c theo c\xE1c \u0111o\u1EA1n snapshot gi\xE1. Gia h\u1EA1n ch\u1EC9 s\u1EEDa plannedCheckout v\u1EDBi optimistic concurrency v\xE0 kh\xF4ng thay h\u1EA1n t\xEDnh ph\xED.\n", "docs/CHECKLIST.md": "# Implementation and verification checklist\n\nVerified locally on November 30, 2026. This file records implemented behavior and executed checks. The final verification section is updated after the release checks.\n\n## Application\n\n| Requirement | Status | Implementation and evidence |\n|---|---|---|\n| Next.js, React, TypeScript, Tailwind, shadcn-style Radix components, Lucide, Recharts | Complete | App Router UI, typed API client, Button/Dialog, responsive room dashboard |\n| PostgreSQL, Prisma, migrations and repeatable seed | Complete | Versioned migrations, Ho\xE0ng Y\u1EBFn 24-room seed, separate test database |\n| Modular monolith and independent domain pricing | Complete | Route Handler \u2192 auth/validation \u2192 service \u2192 repository \u2192 database, pure engine |\n| Multi-hotel data isolation and owner onboarding | Complete | Session membership checks, hotel-scoped repositories, composite tenant FKs, owner web creation |\n| Secure sessions, password hashing, server-side RBAC | Complete | Argon2id, hashed session tokens, expiring cookies, independent endpoint authorization |\n| PII protection, audit, CSRF, rate limits | Complete | AES-GCM + tenant HMAC lookup, masked customer lists, authorized reveal/export, Origin validation, PostgreSQL counters |\n| Ho\xE0ng Y\u1EBFn categories and tariffs | Complete | Standard, large double, small double, P04; fan/AC belong to each stay; both P04 hourly choices |\n| Hourly, daily, overnight, grace and overtime | Complete | Completed-minute arithmetic, hotel timezone, exact boundary unit tests |\n| Immutable stay pricing and policy versions | Complete | Full tariff snapshot, currency/timezone, plan/category identity, policy and conversion rule |\n| Configurable threshold conversion | Complete | Explicit target plan/type, original check-in basis, disabled by default |\n| Floors, categories, facilities and arbitrary bulk room names | Complete | Administration screens and scoped APIs, deactivate/maintenance/cleaning, custom prices |\n| Receptionist room dashboard | Complete | Floor/status/category/search filters, list/grid, timestamp-derived states, 15-second refresh |\n| Fast check-in with returning and multiple guests | Complete | Existing guest selection or encrypted creation, primary guest, capacity check, server quote |\n| Concurrent check-in protection | Complete | Transaction row lock and partial unique index, concurrent integration test |\n| Customer search, history, frequent categories and registration export | Complete | Name/phone/identity lookup, visits, invoices, authorized CSV |\n| Atomic checkout, invoices and payments | Complete | Stay/room/invoice/payment/audit committed together, idempotent retries and unique stay invoice |\n| Discounts, extras, payment methods and configurable debt | Complete | Server permission checks, cash/transfer records, partial collection and later debt collection |\n| Printing and invoice history | Complete | Printable immutable invoice information, paginated older invoices |\n| Revenue and operational dashboard | Complete | Actual database data, collected vs estimated vs outstanding, trends, rental mix, activities and deadlines |\n| Reports and exports | Complete | Local day/week/month/year/custom dates, room/category/type/method filters, CSV and print |\n| Historical occupancy after deactivation | Complete | Database-triggered room availability intervals, integration regression test |\n| Employee configuration and tenant permissions | Complete | Owner membership provisioning, per-hotel permissions and deactivation |\n| Branding, currency and timezone | Complete | Configurable logo, accessible brand color, hotel details, currency and IANA timezone |\n| Responsive and keyboard access | Complete | Radix focus-managed dialog, focus styles, mobile navigation, long room name wrapping |\n| Docker Compose and deployment documentation | Complete | PostgreSQL healthcheck \u2192 migrate \u2192 non-root standalone Next.js server, HTTPS proxy example |\n| Backup/restore and CI configuration | Complete | Protected custom dump, isolated restore drill, CI checks and browser-test artifacts |\n\n## Independent learning artifact\n\nAll 12 modules are implemented in Vietnamese with English terminology, intuition, mechanisms, real-source examples, common mistakes, exercises and quizzes.\n\n| Module | Interactive implementation |\n|---|---|\n| Web fundamentals | Step-controlled request/response flow |\n| Architecture | Clickable layers linked to actual source |\n| Relational database | Schema-derived ERD explorer, fields/types/keys, synthetic records and SQL JOIN |\n| Multi-tenancy | Two-hotel scope simulation |\n| Frontend | Component/state/event flow linked to actual React files |\n| Backend | Check-in/checkout request inspector and source viewer |\n| Pricing | Actual shared engine, editable tariffs/times, timeline, intermediate values and highlighted code |\n| Transactions | Two-receptionist race, lock/wait/commit/conflict steps |\n| Security | Session, membership, scope and permission gates |\n| Testing | Browser execution of eight actual pricing boundaries and links to project tests |\n| Deployment | Clickable Docker/request deployment path and configuration source |\n| Source explorer | Project directory groups, syntax highlighting, line commentary, dependencies and callers |\n\nThe artifact includes light/dark modes, device-local progress and notes, responsive layout, locally bundled fonts and JavaScript. It opens via file URL with no production data access. Request, SQL and transaction visualizations use synthetic simulation data. Pricing and browser boundary checks execute the project's actual engine.\n\n## Executed verification\n\n- Prisma migration deployed to the isolated local cluster and test database.\n- Ho\xE0ng Y\u1EBFn seed executed twice without duplicate rooms or users.\n- 53 Vitest unit and PostgreSQL integration tests passed before final packaging.\n- Five Playwright scenarios passed with Chrome headless, covering full check-in/checkout/invoice flow, auth/RBAC/tenant/CSRF, dynamic rooms, 390px layout and offline course behavior. The course test checks all 12 module layouts at 390px. A separate browser pass confirmed zero external requests and zero uncaught errors across those modules.\n- TypeScript, ESLint and production Next.js build passed before final packaging.\n- Local custom backup restored into a separate database and verified 24 physical rooms. A separate financial test backup restored 166 rooms, 18 synthetic customers, 23 invoices and 28 payments, and successfully decrypted a synthetic identity record.\n- Docker images built, migrations completed and PostgreSQL/web healthchecks succeeded. The final standalone source image was rebuilt successfully. Ten live smoke checks on an isolated PostgreSQL 16 Compose deployment passed, covering login, 24 rooms, cache protection, concurrent check-in, duplicate checkout, room release, masked PII, revenue, malformed JSON and revoked sessions.\n\n## External deployment items\n\nPublic domain, HTTPS certificate and remote host configuration require the deployment destination. Local Docker delivery and deployment instructions are included. The CI workflow is supplied and has not been executed on a remote GitHub runner. Official government registration, automatic bank reconciliation and external e-invoice providers require their own authorized integrations.\n\n## Local delivery\n\n- Application runs through Docker Compose at http://127.0.0.1:3000.\n- Main delivery volume contains 24 rooms, zero customers and zero invoices at handoff. Smoke transactions were confined to a temporary verification project, which was removed after testing.\n- Offline course opens at learning-artifact/index.html or http://127.0.0.1:3000/learn/index.html.\n- Reviewed screenshots are included under docs/screenshots.\n- Relevant Next.js guides bundled with the installed 16.4.6 package were read and checked against Route Handlers, async cookies, Server/Client Component boundaries and standalone Docker output.\n\n## November 30 follow-up\n\n- Persisted StayCharge records support saving and voiding extras during an active stay. Closing a completed extra form saves it before closing. Room estimates and checkout include saved, unvoided charges.\n- Revenue trends use seven daily columns with zero-income days included.\n- Selected returning guests have a visible B\u1ECF ch\u1ECDn kh\xE1ch control.\n- 54 unit/integration tests and five browser scenarios passed, including persistence across dialog closure and page reload, voiding before checkout and preventing duplicate charges.\n- Fan-to-AC switching uses continuous hourly boundaries and new subsequent-hour rates. Day/night blocks are closed hourly before a manual change, and the new day/night deadline starts at the switch. Immutable pricing-change history, optimistic concurrency and segmented invoices are implemented.\n- Mistaken unused customer profiles can be deleted. Customers with historical stays are hidden from the list while their history is retained.\n- White background and the separate entry-level PDF are available. The updated PDF contains 214 pages with 34 bookmarks.\n\n## Confirmed manual-switch behavior\n\nThe user confirmed a 50,000 VND fan first hour followed by a 20,000 VND AC subsequent hour. Manual changes preserve billed hourly boundaries and grace. Previous day/night periods are settled hourly when changed, with the new day/night deadline anchored at the change instant. StayPricingChange keeps immutable snapshots and the invoice lists all phases, including zero-increment phases. Unused mistaken customer profiles can be removed, while profiles tied to historical stays are hidden with deletedAt. Current verification includes 66 unit/integration checks and six browser workflows.\n\n## Luxury Rose redesign, November 30\n\n- Default floor-based RoomBoard with live one-second elapsed time and local estimates using the shared engine; server refresh every 15 seconds.\n- White surfaces, exact requested rose palette, locally bundled Be Vietnam Pro and Lucide, restrained borders and shadows, responsive grid/list and mobile menu.\n- Right-side Radix drawer with working check-in, checkout/payment, saved services, tariff change, planned extension and physical room transfer.\n- Room transfers choose a new plan and settle the previous phase at confirmation. RoomMove preserves physical history and occupancy; the new room starts an independent hourly cycle. Same-room fan/AC changes retain their existing hourly boundaries.\n- Planned extension changes the promised return time without changing the billing deadline. API uses tenant scope, row locks, optimistic concurrency, idempotency and audit.\n- Operations and financial analytics are separate. No room/floor/brand or tariff data is hard-coded into the UI.\n- 69 pricing/PostgreSQL tests and seven browser workflows pass. TypeScript and ESLint checked. Chrome screenshots reviewed at 1440, 900 and 390 pixels, including room status variants and desktop/mobile drawers. Synthetic screenshots and transactions are confined to the test database.\n- Separate entry-level PDF rebuilt from the updated source, including the new design and transfer/extension chapter. Page count and visual verification are recorded at final delivery.\n", "docs/DEPLOYMENT.md": "# Tri\u1EC3n khai v\xE0 kh\xF4i ph\u1EE5c\n\n## Docker Compose\n\nT\u1EA1o `.env` t\u1EEB `.env.example`. \u0110\u1EB7t DB_PASSWORD v\u1EDBi chu\u1ED7i ng\u1EABu nhi\xEAn ch\u1EC9 g\u1ED3m ch\u1EEF/s\u1ED1, DATA_KEY 64 k\xFD t\u1EF1 hex, APP_ORIGIN \u0111\xFAng URL tr\xECnh duy\u1EC7t v\xE0 COOKIE_SECURE=true khi c\xF3 HTTPS. DATABASE_URL trong service \u0111\u01B0\u1EE3c Compose t\u1EA1o t\u1EEB DB_PASSWORD. Ch\u1EA1y c\xE1c l\u1EC7nh t\u1EEB th\u01B0 m\u1EE5c d\u1EF1 \xE1n.\n\n```bash\nnpm ci\nnpm run learn:build\ndocker compose up -d --build\ndocker compose ps\n```\n\nCompose kh\u1EDFi \u0111\u1ED9ng PostgreSQL, ch\u1EDD healthcheck, ch\u1EA1y migration r\u1ED3i m\u1EDF web tr\xEAn 127.0.0.1:3000. APP_PORT \u0111\u1ED5i c\u1ED5ng host. D\xF9ng reverse proxy nh\u01B0 Caddy ph\xEDa tr\u01B0\u1EDBc.\n\n```caddyfile\nhotel.example.com {\n    request_body {\n        max_size 1MB\n    }\n    reverse_proxy 127.0.0.1:3000\n}\n```\n\nHTTPS v\xE0 domain c\u1EA7n h\u1EA1 t\u1EA7ng c\u1EE7a ng\u01B0\u1EDDi v\u1EADn h\xE0nh. Sau khi c\u1EA5u h\xECnh domain, \u0111\u1ED5i APP_ORIGIN=https://hotel.example.com v\xE0 COOKIE_SECURE=true r\u1ED3i recreate web.\n\nT\u1EA1o ch\u1EE7 \u0111\u1EA7u ti\xEAn b\u1EB1ng service tooling. OWNER_PASSWORD \u0111\u01B0\u1EE3c truy\u1EC1n qua environment c\u1EE7a shell, kh\xF4ng ghi v\xE0o \u0111\u1ED1i s\u1ED1 l\u1EC7nh ho\u1EB7c source.\n\n```bash\nread -rs OWNER_PASSWORD\nexport OWNER_PASSWORD\ndocker compose run --rm -e OWNER_PASSWORD migrate npx tsx scripts/create-owner.ts owner@example.com 'Ch\u1EE7 kh\xE1ch s\u1EA1n' 'Kh\xE1ch s\u1EA1n c\u1EE7a t\xF4i'\nunset OWNER_PASSWORD\n```\n\nC\u01A1 s\u1EDF m\u1EDBi c\xF3 danh m\u1EE5c v\xE0 gi\xE1 m\u1EABu, ch\u1EE7 t\u1EA1o t\u1EA7ng v\xE0 ph\xF2ng tr\xEAn web. N\u1EBFu c\u1EA7n demo Ho\xE0ng Y\u1EBFn ri\xEAng bi\u1EC7t, ch\u1EA1y seed c\xF3 DEMO_PASSWORD do ng\u01B0\u1EDDi v\u1EADn h\xE0nh cung c\u1EA5p. Seed t\u1EA1o owner@hoangyen.local v\xE0 reception@hoangyen.local, kh\xF4ng ghi \u0111\xE8 m\u1EADt kh\u1EA9u \u0111\xE3 t\u1ED3n t\u1EA1i.\n\n```bash\nread -rs DEMO_PASSWORD\nexport DEMO_PASSWORD\ndocker compose run --rm -e DEMO_PASSWORD migrate npx tsx prisma/seed.ts\nunset DEMO_PASSWORD\n```\n\n## Backup\n\nV\u1EDBi m\xF4i tr\u01B0\u1EDDng local \u0111\xE3 c\u1EA5u h\xECnh DATABASE_URL, `bash scripts/backup.sh` t\u1EA1o custom dump v\u1EDBi permission 0600. V\u1EDBi Compose, d\xF9ng pg_dump trong container v\xE0 \u0111\u1EB7t quy\u1EC1n file sau \u0111\xF3.\n\n```bash\nmkdir -p backups\nchmod 700 backups\ndocker compose exec -T db pg_dump -U hoangyen -d hoangyen -Fc > backups/hotel.dump\nchmod 600 backups/hotel.dump\n```\n\nSao l\u01B0u DATA_KEY trong kho b\xED m\u1EADt ri\xEAng, c\xF3 ki\u1EC3m so\xE1t truy c\u1EADp. B\u1EA3n dump ch\u1EE9a d\u1EEF li\u1EC7u c\xE1 nh\xE2n \u0111\xE3 m\xE3 h\xF3a v\xE0 th\xF4ng tin giao d\u1ECBch, c\u1EA7n \u0111\u01B0\u1EE3c b\u1EA3o v\u1EC7. Ch\xEDnh s\xE1ch v\u1EADn h\xE0nh m\u1EB7c \u0111\u1ECBnh \u0111\u1EC1 xu\u1EA5t backup m\u1ED7i ng\xE0y, l\u01B0u 7 b\u1EA3n ng\xE0y v\xE0 4 b\u1EA3n tu\u1EA7n, ki\u1EC3m tra ph\u1EE5c h\u1ED3i h\xE0ng th\xE1ng. Ng\u01B0\u1EDDi v\u1EADn h\xE0nh x\xE1c \u0111\u1ECBnh l\u1ECBch th\u1EF1c t\u1EBF theo nhu c\u1EA7u.\n\n## Di\u1EC5n t\u1EADp restore local\n\n```bash\nnpx tsx scripts/restore-check.ts backups/hotel.dump\n```\n\nScript lu\xF4n t\u1EA1o database m\u1EDBi c\xF3 t\xEAn hoangyen_restore_<timestamp>, restore v\u1EDBi exit-on-error, \u0111\u1EBFm ph\xF2ng/kh\xE1ch/h\xF3a \u0111\u01A1n/thanh to\xE1n v\xE0 th\u1EED gi\u1EA3i m\xE3 m\u1ED9t b\u1EA3n ghi n\u1EBFu c\xF3 kh\xE1ch. Ki\u1EC3m tra th\xEAm invoice/payment v\xE0 gi\u1EA3i m\xE3 m\u1ED9t b\u1EA3n ghi gi\u1EA3 khi database c\xF3 d\u1EEF li\u1EC7u gi\u1EA3. Gi\u1EEF database th\u1EED \u0111\u1EC3 \u0111\u1ED1i chi\u1EBFu. Ch\u1EC9 \u0111\u1ED5i DATABASE_URL sau khi \u0111\xE3 ki\u1EC3m ch\u1EE9ng b\u1EA3n ph\u1EE5c h\u1ED3i v\xE0 chu\u1EA9n b\u1ECB kho\u1EA3ng d\u1EEBng ghi d\u1EEF li\u1EC7u.\n\n## Ki\u1EC3m tra ph\xE1t h\xE0nh\n\nCh\u1EA1y typecheck, lint, unit/integration, E2E v\xE0 production build. Migrate deploy tr\xEAn database s\u1EA1ch, seed hai l\u1EA7n v\xE0 ki\u1EC3m tra s\u1ED1 ph\xF2ng. Healthcheck x\xE1c nh\u1EADn /login ph\u1EE5c v\u1EE5 \u0111\u01B0\u1EE3c. Ki\u1EC3m tra th\xEAm \u0111\u0103ng nh\u1EADp v\xE0 m\u1ED9t giao d\u1ECBch gi\u1EA3 \u1EDF m\xF4i tr\u01B0\u1EDDng staging. Theo d\xF5i m\xE3 5xx, \u0111\u1ED9 tr\u1EC5 API, dung l\u01B0\u1EE3ng volume, tu\u1ED5i backup v\xE0 l\u1ED7i login. Log m\u1EB7c \u0111\u1ECBnh kh\xF4ng ghi body y\xEAu c\u1EA7u ho\u1EB7c PII.\n", "docs/DESIGN.md": "# Luxury Rose \xD7 Modern SaaS\n\nN\u1EC1n ch\xEDnh #FAF7F8, b\u1EC1 m\u1EB7t #FFFFFF, ch\u1EEF #30252C. M\xE0u primary #91425D, secondary #C987A1, accent #F4DDE5. M\xE0u primary c\u1EE7a t\u1EEBng c\u01A1 s\u1EDF v\u1EABn c\u1EA5u h\xECnh \u0111\u01B0\u1EE3c; n\xFAt ch\xEDnh t\u1EF1 l\xE0m \u0111\u1EADm n\u1EBFu c\u1EA7n \u0111\u1EE7 t\u01B0\u01A1ng ph\u1EA3n. Be Vietnam Pro 400/500/600/700 l\u01B0u c\xF9ng license trong public/fonts. Lucide l\xE0 h\u1EC7 icon th\u1ED1ng nh\u1EA5t.\n\nThang kho\u1EA3ng c\xE1ch 4/8/12/16/24/28. Sidebar 232px, header 88px. Th\u1EBB ph\xF2ng vi\u1EC1n m\u1EA3nh, radius 10px, kh\xF4ng di chuy\u1EC3n khi hover. Desktop b\u1ED1n c\u1ED9t, m\xE0n h\xECnh l\u1EDBn n\u0103m c\u1ED9t, tablet hai ho\u1EB7c ba c\u1ED9t, \u0111i\u1EC7n tho\u1EA1i hai c\u1ED9t v\xE0 m\u1ED9t c\u1ED9t d\u01B0\u1EDBi 360px. Ng\u0103n chi ti\u1EBFt b\xEAn ph\u1EA3i r\u1ED9ng t\u1ED1i \u0111a 560px, cao to\xE0n viewport, header/footer sticky. Dialog gi\u1EEF focus, h\u1ED7 tr\u1EE3 Escape v\xE0 kh\xF4i ph\u1EE5c focus. Menu mobile c\xF3 backdrop \u0111\xF3ng \u0111\u01B0\u1EE3c, \u1EA9n kh\u1ECFi keyboard khi \u0111\xF3ng.\n\nTr\u1EA1ng th\xE1i c\xF3 ch\u1EEF, ch\u1EA5m v\xE0 m\xE0u ri\xEAng: s\u1EB5n s\xE0ng xanh l\xE1, \u0111ang \u1EDF xanh d\u01B0\u01A1ng, \xE2n h\u1EA1n v\xE0ng, qu\xE1 h\u1EA1n \u0111\u1ECF, ch\u1EDD d\u1ECDn n\xE2u, b\u1EA3o tr\xEC t\xEDm x\xE1m. Sang gi\u1EDD c\u1EE7a thu\xEA gi\u1EDD c\xF3 nh\xE3n ri\xEAng tr\xEAn th\u1EBB. Ti\u1EC1n ch\xEDnh th\u1EE9c ch\u1ED1t server; \u0111\u1ED3ng h\u1ED3/\u01B0\u1EDBc t\xEDnh live ch\u1EC9 h\u1ED7 tr\u1EE3 quan s\xE1t.\n\nS\u01A1 \u0111\u1ED3 ph\xF2ng l\xE0 trang m\u1EB7c \u0111\u1ECBnh. B\u1ED9 l\u1ECDc tr\u1EA1ng th\xE1i/t\u1EA7ng/lo\u1EA1i, t\xECm t\xEAn kh\xE1ch/ph\xF2ng v\xE0 ch\u1EBF \u0111\u1ED9 l\u01B0\u1EDBi/danh s\xE1ch h\u1ED7 tr\u1EE3 nhi\u1EC1u quy m\xF4. Ph\xF2ng/t\u1EA7ng/lo\u1EA1i/g\xF3i/ti\u1EC7n nghi/th\u01B0\u01A1ng hi\u1EC7u \u0111\u1EC1u t\u1EEB API c\u1EA5u h\xECnh. V\u1EADn h\xE0nh ch\u1EC9 hi\u1EC3n th\u1ECB t\xECnh tr\u1EA1ng, l\u1ECBch v\xE0 ho\u1EA1t \u0111\u1ED9ng; Doanh thu v\xE0 B\xE1o c\xE1o d\xE0nh cho t\xE0i ch\xEDnh theo quy\u1EC1n.\n\nTham kh\u1EA3o nguy\xEAn t\u1EAFc b\u1ED1 c\u1EE5c v\xE0 workflow, kh\xF4ng sao ch\xE9p th\u01B0\u01A1ng hi\u1EC7u:\n\n- KiotViet Hotel: https://www.kiotviet.vn/kiotviet-ra-mat-phan-mem-quan-ly-nha-nghi-khach-san-homestay-villa/\n- NagaDesk floor map: https://nagadesk.com/hotel.html\n- Linear hierarchy: https://linear.app/now/behind-the-latest-design-refresh\n- Apple HIG: https://developer.apple.com/design/human-interface-guidelines/\n\n\u1EA2nh QA trong docs/screenshots/rose-*.png \u0111\u01B0\u1EE3c ch\u1EE5p b\u1EB1ng Chrome th\u1EADt v\u1EDBi d\u1EEF li\u1EC7u t\u1ED5ng h\u1EE3p \u1EDF database test ri\xEAng, t\u1EA1i 1440px, 900px v\xE0 390px. G\u1ED3m tr\u1EA1ng th\xE1i s\u1EB5n s\xE0ng/\u0111ang \u1EDF/\xE2n h\u1EA1n/qu\xE1 h\u1EA1n/ch\u1EDD d\u1ECDn/b\u1EA3o tr\xEC, ng\u0103n chi ti\u1EBFt v\xE0 bi\u1EC3u \u0111\u1ED3 c\u1ED9t. Kh\xF4ng \u0111\u01B0a giao d\u1ECBch t\u1ED5ng h\u1EE3p v\xE0o d\u1EEF li\u1EC7u Docker \u0111ang s\u1EED d\u1EE5ng.\n\nB\u1ED1 c\u1EE5c trang ch\u1EE7 theo \u1EA3nh Rooms Inventory: ti\xEAu \u0111\u1EC1 v\xE0 n\xFAt Th\xEAm ph\xF2ng, b\u1ED1n th\u1EBB th\u1ED1ng k\xEA, t\xECm ki\u1EBFm c\xF9ng b\u1ED9 l\u1ECDc nhanh, l\u01B0\u1EDBi th\u1EBB theo t\u1EA7ng. Th\u1EBB \u0111ang \u1EDF c\xF3 n\u1EC1n rose nh\u1EA1t v\xE0 ch\u1EEF c\xE1i \u0111\u1EA7u t\xEAn kh\xE1ch. N\xFAt b\u1ED9 l\u1ECDc chi ti\u1EBFt m\u1EDF l\u1EF1a ch\u1ECDn t\u1EA7ng, lo\u1EA1i, tr\u1EA1ng th\xE1i ho\u1EB7c danh s\xE1ch.\n", "docs/ERD.md": '# Database ERD\n\n```mermaid\nerDiagram\n  User {\n    String id PK\n    String email\n    String name\n    String passwordHash\n    Boolean active\n    DateTime createdAt\n  }\n  User ||--o{ Session : "user"\n  Session {\n    String id PK\n    String userId FK\n    DateTime expiresAt\n  }\n  RateLimit {\n    String id PK\n    Int count\n    DateTime expiresAt\n  }\n  Hotel {\n    String id PK\n    String name\n    String address\n    String phone\n    String logo\n    String primaryColor\n    String currency\n    String timezone\n    Boolean allowDebt\n    Boolean cleaningRequired\n    Int invoiceSequence\n    DateTime createdAt\n  }\n  Hotel ||--o{ HotelMembership : "hotel"\n  User ||--o{ HotelMembership : "user"\n  HotelMembership {\n    String id PK\n    String hotelId FK\n    String userId FK\n    String role\n    String permissions\n    Boolean active\n  }\n  Hotel ||--o{ Floor : "hotel"\n  Floor {\n    String id PK\n    String hotelId FK\n    String name\n    Int sortOrder\n    Boolean active\n  }\n  Hotel ||--o{ RoomCategory : "hotel"\n  RoomCategory {\n    String id PK\n    String hotelId FK\n    String name\n    Boolean active\n  }\n  Floor ||--o{ Room : "floor"\n  RoomCategory ||--o{ Room : "category"\n  Room {\n    String id PK\n    String hotelId FK\n    String floorId FK\n    String categoryId FK\n    String name\n    Int capacity\n    String notes\n    Boolean active\n    String operationalStatus\n    Json customPrices\n  }\n  Hotel ||--o{ Facility : "hotel"\n  Facility {\n    String id PK\n    String hotelId FK\n    String name\n  }\n  Room ||--o{ RoomFacility : "room"\n  Facility ||--o{ RoomFacility : "facility"\n  RoomFacility {\n    String hotelId FK\n    String roomId PK,FK\n    String facilityId PK,FK\n  }\n  Hotel ||--o{ PricingPlan : "hotel"\n  PricingPlan {\n    String id PK\n    String hotelId FK\n    String name\n    Boolean hourlyEnabled\n    Boolean dailyEnabled\n    Boolean overnightEnabled\n    Int firstHour\n    Int subsequentHour\n    Int daily\n    Int overnight\n    Boolean active\n    Int version\n  }\n  RoomCategory ||--o{ RoomCategoryPricingPlan : "category"\n  PricingPlan ||--o{ RoomCategoryPricingPlan : "plan"\n  RoomCategoryPricingPlan {\n    String hotelId FK\n    String categoryId PK,FK\n    String planId PK,FK\n  }\n  Hotel ||--o{ RentalPolicy : "hotel"\n  RentalPolicy {\n    String id PK\n    String hotelId FK\n    Int version\n    Int hourlyGrace\n    Int overtimeGrace\n    Int overtimePrice\n    Int overnightCheckoutHour\n    Int conversionAfterHours\n    String conversionRentalType\n    String conversionPlanId\n  }\n  Hotel ||--o{ Customer : "hotel"\n  Customer {\n    String id PK\n    String hotelId FK\n    String name\n    DateTime deletedAt\n    String identityEncrypted\n    String identityHash\n    String phoneEncrypted\n    String phoneHash\n    String birthDate\n    String notes\n    DateTime createdAt\n    DateTime lastVisit\n  }\n  Room ||--o{ Stay : "room"\n  Stay {\n    String id PK\n    String hotelId FK\n    String roomId FK\n    String rentalType\n    String status\n    DateTime checkIn\n    DateTime checkOut\n    DateTime deadline\n    DateTime plannedCheckout\n    String createdBy\n  }\n  Stay ||--o{ StayGuest : "stay"\n  Customer ||--o{ StayGuest : "customer"\n  StayGuest {\n    String hotelId FK\n    String stayId PK,FK\n    String customerId PK,FK\n    Boolean primary\n  }\n  Stay ||--o| StayPriceSnapshot : "stay"\n  StayPriceSnapshot {\n    String id PK\n    String hotelId FK\n    String stayId FK\n    Json data\n  }\n  Stay ||--o| Invoice : "stay"\n  Invoice {\n    String id PK\n    String hotelId FK\n    String stayId FK\n    String number\n    Int total\n    Int discount\n    String issuedBy\n    Json hotelSnapshot\n    Json detail\n    DateTime createdAt\n  }\n  Invoice ||--o{ InvoiceItem : "invoice"\n  InvoiceItem {\n    String id PK\n    String hotelId FK\n    String invoiceId FK\n    String description\n    Int amount\n  }\n  Invoice ||--o{ Payment : "invoice"\n  Payment {\n    String id PK\n    String hotelId FK\n    String invoiceId FK\n    Int amount\n    String method\n    String recordedBy\n    DateTime createdAt\n  }\n  AuditLog {\n    String id PK\n    String hotelId\n    String userId\n    String action\n    String entityId\n    DateTime createdAt\n  }\n  Idempotency {\n    String id PK\n    String hotelId\n    String key\n    String operation\n    String requestHash\n    Json response\n  }\n  Room ||--o{ RoomAvailability : "room"\n  RoomAvailability {\n    String id PK\n    String hotelId FK\n    String roomId FK\n    DateTime startedAt\n    DateTime endedAt\n  }\n  Stay ||--o{ RoomMove : "physical history"\n  Room ||--o{ RoomMove : "fromRoom / toRoom"\n  RoomMove {\n    String id PK\n    String hotelId FK\n    String stayId FK\n    String fromRoomId FK\n    String toRoomId FK\n    DateTime startsAt\n    String movedBy\n  }\n  Stay ||--o{ StayCharge : "stay"\n  StayCharge {\n    String id PK\n    String hotelId FK\n    String stayId FK\n    String description\n    Int amount\n    String createdBy\n    DateTime createdAt\n    DateTime voidedAt\n  }\n  Stay ||--o{ StayPricingChange : "stay"\n  StayPricingChange {\n    String id PK\n    String hotelId FK\n    String stayId FK\n    DateTime startsAt\n    Json snapshot\n    String changedBy\n  }\n```\n\nComposite foreign keys include hotelId for tenant relationships. StayPricingChange records immutable change events. Customer.deletedAt hides archived profiles with historical stays.\n', Dockerfile: 'FROM node:24-bookworm-slim AS tooling\nWORKDIR /app\nENV NEXT_TELEMETRY_DISABLED=1\nRUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*\nCOPY package.json package-lock.json ./\nRUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund --fetch-retries=5 --fetch-retry-mintimeout=2000 --fetch-retry-maxtimeout=10000\nCOPY . .\nRUN DATABASE_URL=postgresql://build:build@localhost/build npx prisma generate\n\nFROM tooling AS builder\nRUN DATABASE_URL=postgresql://build:build@localhost/build npm run build\n\nFROM node:24-bookworm-slim AS runner\nWORKDIR /app\nENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000\nRUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/* && groupadd --system --gid 1001 nodejs && useradd --system --uid 1001 --gid nodejs nextjs\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./\nCOPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static\nCOPY --from=builder --chown=nextjs:nodejs /app/public ./public\nUSER nextjs\nEXPOSE 3000\nCMD ["node", "server.js"]\n', "docker-compose.yml": 'services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: hoangyen\n      POSTGRES_PASSWORD: ${DB_PASSWORD:?Set DB_PASSWORD}\n      POSTGRES_DB: hoangyen\n    volumes:\n      - postgres_data:/var/lib/postgresql/data\n    healthcheck:\n      test: [CMD-SHELL, pg_isready -U hoangyen -d hoangyen]\n      interval: 5s\n      timeout: 3s\n      retries: 20\n    restart: unless-stopped\n  migrate:\n    build:\n      context: .\n      target: tooling\n    environment:\n      DATABASE_URL: postgresql://hoangyen:${DB_PASSWORD}@db:5432/hoangyen\n    command: [npx, prisma, migrate, deploy]\n    depends_on:\n      db:\n        condition: service_healthy\n  web:\n    build:\n      context: .\n      target: runner\n    environment:\n      DATABASE_URL: postgresql://hoangyen:${DB_PASSWORD}@db:5432/hoangyen\n      DATA_KEY: ${DATA_KEY:?Set DATA_KEY}\n      APP_ORIGIN: ${APP_ORIGIN:?Set APP_ORIGIN}\n      COOKIE_SECURE: ${COOKIE_SECURE:-true}\n    ports:\n      - "127.0.0.1:${APP_PORT:-3000}:3000"\n    depends_on:\n      migrate:\n        condition: service_completed_successfully\n    healthcheck:\n      test:\n        [\n          CMD,\n          node,\n          -e,\n          "fetch(\'http://127.0.0.1:3000/login\').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))",\n        ]\n      interval: 15s\n      timeout: 5s\n      retries: 10\n    restart: unless-stopped\nvolumes:\n  postgres_data:\n', "next.config.ts": `import type { NextConfig } from "next";
const config: NextConfig = {
  output: "standalone",
  devIndicators: false,
  serverExternalPackages: ["argon2", "pg"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
          {
            key: "Content-Security-Policy",
            value: \`default-src 'self'; script-src 'self' 'unsafe-inline'\${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'\`,
          },
        ],
      },
    ];
  },
};
export default config;
`, "package.json": '{\n  "name": "hoang-yen-hotel-management",\n  "version": "1.0.0",\n  "private": true,\n  "engines": {\n    "node": ">=24"\n  },\n  "scripts": {\n    "dev": "next dev --hostname 127.0.0.1",\n    "build": "prisma generate && next build",\n    "start": "next start --hostname 0.0.0.0",\n    "typecheck": "tsc --noEmit",\n    "lint": "eslint .",\n    "db:generate": "prisma generate",\n    "db:migrate": "prisma migrate deploy",\n    "db:seed": "tsx prisma/seed.ts",\n    "setup:local": "bash scripts/setup-local.sh",\n    "test": "vitest run",\n    "test:e2e": "playwright test",\n    "learn:build": "tsx scripts/build-learning.ts",\n    "learn:serve": "python3 -m http.server 4174 --directory learning-artifact",\n    "owner:create": "tsx scripts/create-owner.ts"\n  },\n  "dependencies": {\n    "@js-temporal/polyfill": "^0.5.1",\n    "@prisma/adapter-pg": "7.10.1",\n    "@prisma/client": "7.10.1",\n    "@radix-ui/react-dialog": "^1.1.15",\n    "argon2": "^0.44.0",\n    "class-variance-authority": "^0.7.1",\n    "clsx": "^2.1.1",\n    "dotenv": "^17.2.3",\n    "lucide-react": "^0.468.0",\n    "next": "16.4.6",\n    "pg": "^8.16.3",\n    "react": "19.3.1",\n    "react-dom": "19.3.1",\n    "recharts": "^3.4.1",\n    "tailwind-merge": "^3.3.1",\n    "zod": "^4.1.12"\n  },\n  "devDependencies": {\n    "@playwright/test": "1.65.1",\n    "@tailwindcss/postcss": "^4.1.17",\n    "@types/node": "^24.10.0",\n    "@types/pg": "^8.15.6",\n    "@types/react": "^19.2.2",\n    "@types/react-dom": "^19.2.2",\n    "esbuild": "^0.28.2",\n    "eslint": "^9.39.1",\n    "eslint-config-next": "16.4.6",\n    "prettier": "^3.10.1",\n    "prisma": "7.10.1",\n    "tailwindcss": "^4.1.17",\n    "tsx": "^4.20.6",\n    "typescript": "^5.9.3",\n    "vitest": "5.1.2"\n  },\n  "type": "module"\n}\n' };
    }
  });

  // node_modules/jsbi/dist/jsbi-umd.js
  var require_jsbi_umd = __commonJS({
    "node_modules/jsbi/dist/jsbi-umd.js"(exports, module) {
      init_define_MODELS();
      init_define_SOURCES();
      (function(e2, t2) {
        "object" == typeof exports && "undefined" != typeof module ? module.exports = t2() : "function" == typeof define && define.amd ? define(t2) : (e2 = e2 || self, e2.JSBI = t2());
      })(exports, function() {
        "use strict";
        var e2 = Math.imul, t2 = Math.clz32;
        function i2(t3, i3) {
          (null == i3 || i3 > t3.length) && (i3 = t3.length);
          for (var _3 = 0, o3 = Array(i3); _3 < i3; _3++) o3[_3] = t3[_3];
          return o3;
        }
        function _2(e3) {
          if (Array.isArray(e3)) return e3;
        }
        function n2(t3) {
          if (void 0 === t3) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          return t3;
        }
        function o2(i3, t3, _3) {
          return t3 = r2(t3), v2(i3, b2() ? Reflect.construct(t3, _3 || [], r2(i3).constructor) : t3.apply(i3, _3));
        }
        function l2(e3, t3) {
          if (!(e3 instanceof t3)) throw new TypeError("Cannot call a class as a function");
        }
        function g2(i3, t3, e3) {
          if (b2()) return Reflect.construct.apply(null, arguments);
          var _3 = [null];
          _3.push.apply(_3, t3);
          var n3 = new (i3.bind.apply(i3, _3))();
          return e3 && y2(n3, e3.prototype), n3;
        }
        function a2(i3, e3) {
          for (var _3, n3 = 0; n3 < e3.length; n3++) _3 = e3[n3], _3.enumerable = _3.enumerable || false, _3.configurable = true, "value" in _3 && (_3.writable = true), Object.defineProperty(i3, D2(_3.key), _3);
        }
        function s2(i3, e3, _3) {
          return e3 && a2(i3.prototype, e3), _3 && a2(i3, _3), Object.defineProperty(i3, "prototype", { writable: false }), i3;
        }
        function u2(i3, _3) {
          var e3 = "undefined" != typeof Symbol && i3[Symbol.iterator] || i3["@@iterator"];
          if (!e3) {
            if (Array.isArray(i3) || (e3 = B2(i3)) || _3 && i3 && "number" == typeof i3.length) {
              e3 && (i3 = e3);
              var l3 = 0, g3 = function() {
              };
              return { s: g3, n: function() {
                return l3 >= i3.length ? { done: true } : { done: false, value: i3[l3++] };
              }, e: function(e4) {
                throw e4;
              }, f: g3 };
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          }
          var s3, d3 = true, h3 = false;
          return { s: function() {
            e3 = e3.call(i3);
          }, n: function() {
            var t3 = e3.next();
            return d3 = t3.done, t3;
          }, e: function(e4) {
            h3 = true, s3 = e4;
          }, f: function() {
            try {
              d3 || null == e3.return || e3.return();
            } finally {
              if (h3) throw s3;
            }
          } };
        }
        function r2(e3) {
          return r2 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e4) {
            return e4.__proto__ || Object.getPrototypeOf(e4);
          }, r2(e3);
        }
        function d2(i3, t3) {
          if ("function" != typeof t3 && null !== t3) throw new TypeError("Super expression must either be null or a function");
          i3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: i3, writable: true, configurable: true } }), Object.defineProperty(i3, "prototype", { writable: false }), t3 && y2(i3, t3);
        }
        function h2(e3) {
          try {
            return -1 !== Function.toString.call(e3).indexOf("[native code]");
          } catch (t3) {
            return "function" == typeof e3;
          }
        }
        function b2() {
          try {
            var e3 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
            }));
          } catch (e4) {
          }
          return (b2 = function() {
            return !!e3;
          })();
        }
        function m2(_3, g3) {
          var l3 = null == _3 ? null : "undefined" != typeof Symbol && _3[Symbol.iterator] || _3["@@iterator"];
          if (null != l3) {
            var s3, d3, r3, h3, b3 = [], a3 = true, m3 = false;
            try {
              if (r3 = (l3 = l3.call(_3)).next, 0 === g3) {
                if (Object(l3) !== l3) return;
                a3 = false;
              } else for (; !(a3 = (s3 = r3.call(l3)).done) && (b3.push(s3.value), b3.length !== g3); a3 = true) ;
            } catch (e3) {
              m3 = true, d3 = e3;
            } finally {
              try {
                if (!a3 && null != l3.return && (h3 = l3.return(), Object(h3) !== h3)) return;
              } finally {
                if (m3) throw d3;
              }
            }
            return b3;
          }
        }
        function c2() {
          throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        }
        function v2(i3, t3) {
          if (t3 && ("object" == typeof t3 || "function" == typeof t3)) return t3;
          if (void 0 !== t3) throw new TypeError("Derived constructors may only return object or undefined");
          return n2(i3);
        }
        function y2(i3, t3) {
          return y2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(i4, t4) {
            return i4.__proto__ = t4, i4;
          }, y2(i3, t3);
        }
        function f2(t3, i3) {
          return _2(t3) || m2(t3, i3) || B2(t3, i3) || c2();
        }
        function k2(_3, t3) {
          if ("object" != typeof _3 || !_3) return _3;
          var n3 = _3[Symbol.toPrimitive];
          if (void 0 !== n3) {
            var e3 = n3.call(_3, t3 || "default");
            if ("object" != typeof e3) return e3;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return ("string" === t3 ? String : Number)(_3);
        }
        function D2(e3) {
          var t3 = k2(e3, "string");
          return "symbol" == typeof t3 ? t3 : t3 + "";
        }
        function p2(e3) {
          "@babel/helpers - typeof";
          return p2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
            return typeof e4;
          } : function(e4) {
            return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
          }, p2(e3);
        }
        function B2(e3, _3) {
          if (e3) {
            if ("string" == typeof e3) return i2(e3, _3);
            var n3 = {}.toString.call(e3).slice(8, -1);
            return "Object" === n3 && e3.constructor && (n3 = e3.constructor.name), "Map" === n3 || "Set" === n3 ? Array.from(e3) : "Arguments" === n3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n3) ? i2(e3, _3) : void 0;
          }
        }
        function S2(e3) {
          var i3 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
          return S2 = function(e4) {
            function t3() {
              return g2(e4, arguments, r2(this).constructor);
            }
            if (null === e4 || !h2(e4)) return e4;
            if ("function" != typeof e4) throw new TypeError("Super expression must either be null or a function");
            if (void 0 !== i3) {
              if (i3.has(e4)) return i3.get(e4);
              i3.set(e4, t3);
            }
            return t3.prototype = Object.create(e4.prototype, { constructor: { value: t3, enumerable: false, writable: true, configurable: true } }), y2(t3, e4);
          }, S2(e3);
        }
        var C2 = (function(e3) {
          var t3 = Math.abs, i3 = Math.max, _3 = Math.floor;
          function g3(e4, t4) {
            var i4;
            if (l2(this, g3), i4 = o2(this, g3, [e4]), i4.sign = t4, Object.setPrototypeOf(i4, g3.prototype), e4 > g3.__kMaxLength) throw new RangeError("Maximum BigInt size exceeded");
            return i4;
          }
          return d2(g3, e3), s2(g3, [{ key: "toDebugString", value: function e4() {
            var t4, i4 = ["BigInt["], _4 = u2(this);
            try {
              for (_4.s(); !(t4 = _4.n()).done; ) {
                var n3 = t4.value;
                i4.push((n3 ? (n3 >>> 0).toString(16) : n3) + ", ");
              }
            } catch (e5) {
              _4.e(e5);
            } finally {
              _4.f();
            }
            return i4.push("]"), i4.join("");
          } }, { key: "toString", value: function e4() {
            var t4 = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : 10;
            if (2 > t4 || 36 < t4) throw new RangeError("toString() radix argument must be between 2 and 36");
            return 0 === this.length ? "0" : 0 == (t4 & t4 - 1) ? g3.__toStringBasePowerOfTwo(this, t4) : g3.__toStringGeneric(this, t4, false);
          } }, { key: "valueOf", value: function e4() {
            throw new Error("Convert JSBI instances to native numbers using `toNumber`.");
          } }, { key: "__copy", value: function e4() {
            for (var t4 = new g3(this.length, this.sign), _4 = 0; _4 < this.length; _4++) t4[_4] = this[_4];
            return t4;
          } }, { key: "__trim", value: function e4() {
            for (var t4 = this.length, i4 = this[t4 - 1]; 0 === i4; ) t4--, i4 = this[t4 - 1], this.pop();
            return 0 === t4 && (this.sign = false), this;
          } }, { key: "__initializeDigits", value: function e4() {
            for (var t4 = 0; t4 < this.length; t4++) this[t4] = 0;
          } }, { key: "__clzmsd", value: function e4() {
            return g3.__clz30(this.__digit(this.length - 1));
          } }, { key: "__inplaceMultiplyAdd", value: function n3(e4, t4, _4) {
            _4 > this.length && (_4 = this.length);
            for (var o3 = 32767 & e4, l3 = e4 >>> 15, a3 = 0, s3 = t4, u3 = 0; u3 < _4; u3++) {
              var r3 = this.__digit(u3), h3 = 32767 & r3, b3 = r3 >>> 15, m3 = g3.__imul(h3, o3), c3 = g3.__imul(h3, l3), v3 = g3.__imul(b3, o3), y3 = g3.__imul(b3, l3), f3 = s3 + m3 + a3;
              a3 = f3 >>> 30, f3 &= 1073741823, f3 += ((32767 & c3) << 15) + ((32767 & v3) << 15), a3 += f3 >>> 30, s3 = y3 + (c3 >>> 15) + (v3 >>> 15), this.__setDigit(u3, 1073741823 & f3);
            }
            if (0 !== a3 || 0 !== s3) throw new Error("implementation bug");
          } }, { key: "__inplaceAdd", value: function n3(e4, t4, _4) {
            for (var o3, l3 = 0, g4 = 0; g4 < _4; g4++) o3 = this.__halfDigit(t4 + g4) + e4.__halfDigit(g4) + l3, l3 = o3 >>> 15, this.__setHalfDigit(t4 + g4, 32767 & o3);
            return l3;
          } }, { key: "__inplaceSub", value: function n3(e4, t4, _4) {
            var o3 = _4 - 1 >>> 1, l3 = 0;
            if (1 & t4) {
              t4 >>= 1;
              for (var g4 = this.__digit(t4), a3 = 32767 & g4, s3 = 0; s3 < o3; s3++) {
                var u3 = e4.__digit(s3), r3 = (g4 >>> 15) - (32767 & u3) - l3;
                l3 = 1 & r3 >>> 15, this.__setDigit(t4 + s3, (32767 & r3) << 15 | 32767 & a3), g4 = this.__digit(t4 + s3 + 1), a3 = (32767 & g4) - (u3 >>> 15) - l3, l3 = 1 & a3 >>> 15;
              }
              var d3 = e4.__digit(s3), h3 = (g4 >>> 15) - (32767 & d3) - l3;
              l3 = 1 & h3 >>> 15, this.__setDigit(t4 + s3, (32767 & h3) << 15 | 32767 & a3);
              var b3 = d3 >>> 15;
              if (t4 + s3 + 1 >= this.length) throw new RangeError("out of bounds");
              0 == (1 & _4) && (g4 = this.__digit(t4 + s3 + 1), a3 = (32767 & g4) - b3 - l3, l3 = 1 & a3 >>> 15, this.__setDigit(t4 + e4.length, 1073709056 & g4 | 32767 & a3));
            } else {
              t4 >>= 1;
              for (var m3 = 0; m3 < e4.length - 1; m3++) {
                var c3 = this.__digit(t4 + m3), v3 = e4.__digit(m3), y3 = (32767 & c3) - (32767 & v3) - l3;
                l3 = 1 & y3 >>> 15;
                var f3 = (c3 >>> 15) - (v3 >>> 15) - l3;
                l3 = 1 & f3 >>> 15, this.__setDigit(t4 + m3, (32767 & f3) << 15 | 32767 & y3);
              }
              var k3 = this.__digit(t4 + m3), D3 = e4.__digit(m3), p3 = (32767 & k3) - (32767 & D3) - l3;
              l3 = 1 & p3 >>> 15;
              var B3 = 0;
              0 == (1 & _4) && (B3 = (k3 >>> 15) - (D3 >>> 15) - l3, l3 = 1 & B3 >>> 15), this.__setDigit(t4 + m3, (32767 & B3) << 15 | 32767 & p3);
            }
            return l3;
          } }, { key: "__inplaceRightShift", value: function t4(e4) {
            if (0 !== e4) {
              for (var _4, n3 = this.__digit(0) >>> e4, o3 = this.length - 1, l3 = 0; l3 < o3; l3++) _4 = this.__digit(l3 + 1), this.__setDigit(l3, 1073741823 & _4 << 30 - e4 | n3), n3 = _4 >>> e4;
              this.__setDigit(o3, n3);
            }
          } }, { key: "__digit", value: function t4(e4) {
            return this[e4];
          } }, { key: "__unsignedDigit", value: function t4(e4) {
            return this[e4] >>> 0;
          } }, { key: "__setDigit", value: function i4(e4, t4) {
            this[e4] = 0 | t4;
          } }, { key: "__setDigitGrow", value: function i4(e4, t4) {
            this[e4] = 0 | t4;
          } }, { key: "__halfDigitLength", value: function e4() {
            var t4 = this.length;
            return 32767 >= this.__unsignedDigit(t4 - 1) ? 2 * t4 - 1 : 2 * t4;
          } }, { key: "__halfDigit", value: function t4(e4) {
            return 32767 & this[e4 >>> 1] >>> 15 * (1 & e4);
          } }, { key: "__setHalfDigit", value: function i4(e4, t4) {
            var _4 = e4 >>> 1, n3 = this.__digit(_4), o3 = 1 & e4 ? 32767 & n3 | t4 << 15 : 1073709056 & n3 | 32767 & t4;
            this.__setDigit(_4, o3);
          } }], [{ key: "BigInt", value: function t4(e4) {
            var i4 = Number.isFinite;
            if ("number" == typeof e4) {
              if (0 === e4) return g3.__zero();
              if (g3.__isOneDigitInt(e4)) return 0 > e4 ? g3.__oneDigit(-e4, true) : g3.__oneDigit(e4, false);
              if (!i4(e4) || _3(e4) !== e4) throw new RangeError("The number " + e4 + " cannot be converted to BigInt because it is not an integer");
              return g3.__fromDouble(e4);
            }
            if ("string" == typeof e4) {
              var n3 = g3.__fromString(e4);
              if (null === n3) throw new SyntaxError("Cannot convert " + e4 + " to a BigInt");
              return n3;
            }
            if ("boolean" == typeof e4) return true === e4 ? g3.__oneDigit(1, false) : g3.__zero();
            if ("object" === p2(e4)) {
              if (e4.constructor === g3) return e4;
              var o3 = g3.__toPrimitive(e4);
              return g3.BigInt(o3);
            }
            throw new TypeError("Cannot convert " + e4 + " to a BigInt");
          } }, { key: "toNumber", value: function t4(e4) {
            var i4 = e4.length;
            if (0 === i4) return 0;
            if (1 === i4) {
              var _4 = e4.__unsignedDigit(0);
              return e4.sign ? -_4 : _4;
            }
            var n3 = e4.__digit(i4 - 1), o3 = g3.__clz30(n3), l3 = 30 * i4 - o3;
            if (1024 < l3) return e4.sign ? -Infinity : 1 / 0;
            var a3 = l3 - 1, s3 = n3, u3 = i4 - 1, r3 = o3 + 3, d3 = 32 === r3 ? 0 : s3 << r3;
            d3 >>>= 12;
            var h3 = r3 - 12, b3 = 12 <= r3 ? 0 : s3 << 20 + r3, m3 = 20 + r3;
            for (0 < h3 && 0 < u3 && (u3--, s3 = e4.__digit(u3), d3 |= s3 >>> 30 - h3, b3 = s3 << h3 + 2, m3 = h3 + 2); 0 < m3 && 0 < u3; ) u3--, s3 = e4.__digit(u3), b3 |= 30 <= m3 ? s3 << m3 - 30 : s3 >>> 30 - m3, m3 -= 30;
            var c3 = g3.__decideRounding(e4, m3, u3, s3);
            if ((1 === c3 || 0 === c3 && 1 == (1 & b3)) && (b3 = b3 + 1 >>> 0, 0 === b3 && (d3++, 0 != d3 >>> 20 && (d3 = 0, a3++, 1023 < a3)))) return e4.sign ? -Infinity : 1 / 0;
            var v3 = e4.sign ? -2147483648 : 0;
            return a3 = a3 + 1023 << 20, g3.__kBitConversionInts[g3.__kBitConversionIntHigh] = v3 | a3 | d3, g3.__kBitConversionInts[g3.__kBitConversionIntLow] = b3, g3.__kBitConversionDouble[0];
          } }, { key: "unaryMinus", value: function t4(e4) {
            if (0 === e4.length) return e4;
            var i4 = e4.__copy();
            return i4.sign = !e4.sign, i4;
          } }, { key: "bitwiseNot", value: function t4(e4) {
            return e4.sign ? g3.__absoluteSubOne(e4).__trim() : g3.__absoluteAddOne(e4, true);
          } }, { key: "exponentiate", value: function i4(e4, t4) {
            if (t4.sign) throw new RangeError("Exponent must be positive");
            if (0 === t4.length) return g3.__oneDigit(1, false);
            if (0 === e4.length) return e4;
            if (1 === e4.length && 1 === e4.__digit(0)) return e4.sign && 0 == (1 & t4.__digit(0)) ? g3.unaryMinus(e4) : e4;
            if (1 < t4.length) throw new RangeError("BigInt too big");
            var _4 = t4.__unsignedDigit(0);
            if (1 === _4) return e4;
            if (_4 >= g3.__kMaxLengthBits) throw new RangeError("BigInt too big");
            if (1 === e4.length && 2 === e4.__digit(0)) {
              var n3 = 1 + (0 | _4 / 30), o3 = e4.sign && 0 != (1 & _4), l3 = new g3(n3, o3);
              l3.__initializeDigits();
              var a3 = 1 << _4 % 30;
              return l3.__setDigit(n3 - 1, a3), l3;
            }
            var s3 = null, u3 = e4;
            for (0 != (1 & _4) && (s3 = e4), _4 >>= 1; 0 !== _4; _4 >>= 1) u3 = g3.multiply(u3, u3), 0 != (1 & _4) && (null === s3 ? s3 = u3 : s3 = g3.multiply(s3, u3));
            return s3;
          } }, { key: "multiply", value: function _4(e4, t4) {
            if (0 === e4.length) return e4;
            if (0 === t4.length) return t4;
            var n3 = e4.length + t4.length;
            30 <= e4.__clzmsd() + t4.__clzmsd() && n3--;
            var o3 = new g3(n3, e4.sign !== t4.sign);
            o3.__initializeDigits();
            for (var l3 = 0; l3 < e4.length; l3++) g3.__multiplyAccumulate(t4, e4.__digit(l3), o3, l3);
            return o3.__trim();
          } }, { key: "divide", value: function i4(e4, t4) {
            if (0 === t4.length) throw new RangeError("Division by zero");
            if (0 > g3.__absoluteCompare(e4, t4)) return g3.__zero();
            var _4, n3 = e4.sign !== t4.sign, o3 = t4.__unsignedDigit(0);
            if (1 === t4.length && 32767 >= o3) {
              if (1 === o3) return n3 === e4.sign ? e4 : g3.unaryMinus(e4);
              _4 = g3.__absoluteDivSmall(e4, o3, null);
            } else _4 = g3.__absoluteDivLarge(e4, t4, true, false);
            return _4.sign = n3, _4.__trim();
          } }, { key: "remainder", value: function i4(e4, t4) {
            if (0 === t4.length) throw new RangeError("Division by zero");
            if (0 > g3.__absoluteCompare(e4, t4)) return e4;
            var _4 = t4.__unsignedDigit(0);
            if (1 === t4.length && 32767 >= _4) {
              if (1 === _4) return g3.__zero();
              var n3 = g3.__absoluteModSmall(e4, _4);
              return 0 === n3 ? g3.__zero() : g3.__oneDigit(n3, e4.sign);
            }
            var i5 = g3.__absoluteDivLarge(e4, t4, false, true);
            return i5.sign = e4.sign, i5.__trim();
          } }, { key: "add", value: function i4(e4, t4) {
            var _4 = e4.sign;
            return _4 === t4.sign ? g3.__absoluteAdd(e4, t4, _4) : 0 <= g3.__absoluteCompare(e4, t4) ? g3.__absoluteSub(e4, t4, _4) : g3.__absoluteSub(t4, e4, !_4);
          } }, { key: "subtract", value: function i4(e4, t4) {
            var _4 = e4.sign;
            return _4 === t4.sign ? 0 <= g3.__absoluteCompare(e4, t4) ? g3.__absoluteSub(e4, t4, _4) : g3.__absoluteSub(t4, e4, !_4) : g3.__absoluteAdd(e4, t4, _4);
          } }, { key: "leftShift", value: function i4(e4, t4) {
            return 0 === t4.length || 0 === e4.length ? e4 : t4.sign ? g3.__rightShiftByAbsolute(e4, t4) : g3.__leftShiftByAbsolute(e4, t4);
          } }, { key: "signedRightShift", value: function i4(e4, t4) {
            return 0 === t4.length || 0 === e4.length ? e4 : t4.sign ? g3.__leftShiftByAbsolute(e4, t4) : g3.__rightShiftByAbsolute(e4, t4);
          } }, { key: "unsignedRightShift", value: function e4() {
            throw new TypeError("BigInts have no unsigned right shift; use >> instead");
          } }, { key: "lessThan", value: function i4(e4, t4) {
            return 0 > g3.__compareToBigInt(e4, t4);
          } }, { key: "lessThanOrEqual", value: function i4(e4, t4) {
            return 0 >= g3.__compareToBigInt(e4, t4);
          } }, { key: "greaterThan", value: function i4(e4, t4) {
            return 0 < g3.__compareToBigInt(e4, t4);
          } }, { key: "greaterThanOrEqual", value: function i4(e4, t4) {
            return 0 <= g3.__compareToBigInt(e4, t4);
          } }, { key: "equal", value: function _4(e4, t4) {
            if (e4.sign !== t4.sign) return false;
            if (e4.length !== t4.length) return false;
            for (var n3 = 0; n3 < e4.length; n3++) if (e4.__digit(n3) !== t4.__digit(n3)) return false;
            return true;
          } }, { key: "notEqual", value: function i4(e4, t4) {
            return !g3.equal(e4, t4);
          } }, { key: "bitwiseAnd", value: function _4(e4, t4) {
            if (!e4.sign && !t4.sign) return g3.__absoluteAnd(e4, t4).__trim();
            if (e4.sign && t4.sign) {
              var n3 = i3(e4.length, t4.length) + 1, o3 = g3.__absoluteSubOne(e4, n3), l3 = g3.__absoluteSubOne(t4);
              return o3 = g3.__absoluteOr(o3, l3, o3), g3.__absoluteAddOne(o3, true, o3).__trim();
            }
            if (e4.sign) {
              var a3 = [t4, e4];
              e4 = a3[0], t4 = a3[1];
            }
            return g3.__absoluteAndNot(e4, g3.__absoluteSubOne(t4)).__trim();
          } }, { key: "bitwiseXor", value: function _4(e4, t4) {
            if (!e4.sign && !t4.sign) return g3.__absoluteXor(e4, t4).__trim();
            if (e4.sign && t4.sign) {
              var n3 = i3(e4.length, t4.length), o3 = g3.__absoluteSubOne(e4, n3), l3 = g3.__absoluteSubOne(t4);
              return g3.__absoluteXor(o3, l3, o3).__trim();
            }
            var a3 = i3(e4.length, t4.length) + 1;
            if (e4.sign) {
              var s3 = [t4, e4];
              e4 = s3[0], t4 = s3[1];
            }
            var u3 = g3.__absoluteSubOne(t4, a3);
            return u3 = g3.__absoluteXor(u3, e4, u3), g3.__absoluteAddOne(u3, true, u3).__trim();
          } }, { key: "bitwiseOr", value: function _4(e4, t4) {
            var n3 = i3(e4.length, t4.length);
            if (!e4.sign && !t4.sign) return g3.__absoluteOr(e4, t4).__trim();
            if (e4.sign && t4.sign) {
              var o3 = g3.__absoluteSubOne(e4, n3), l3 = g3.__absoluteSubOne(t4);
              return o3 = g3.__absoluteAnd(o3, l3, o3), g3.__absoluteAddOne(o3, true, o3).__trim();
            }
            if (e4.sign) {
              var a3 = [t4, e4];
              e4 = a3[0], t4 = a3[1];
            }
            var s3 = g3.__absoluteSubOne(t4, n3);
            return s3 = g3.__absoluteAndNot(s3, e4, s3), g3.__absoluteAddOne(s3, true, s3).__trim();
          } }, { key: "asIntN", value: function o3(e4, t4) {
            if (0 === t4.length) return t4;
            if (e4 = _3(e4), 0 > e4) throw new RangeError("Invalid value: not (convertible to) a safe integer");
            if (0 === e4) return g3.__zero();
            if (e4 >= g3.__kMaxLengthBits) return t4;
            var l3 = 0 | (e4 + 29) / 30;
            if (t4.length < l3) return t4;
            var a3 = t4.__unsignedDigit(l3 - 1), s3 = 1 << (e4 - 1) % 30;
            if (t4.length === l3 && a3 < s3) return t4;
            var u3 = (a3 & s3) === s3;
            if (!u3) return g3.__truncateToNBits(e4, t4);
            if (!t4.sign) return g3.__truncateAndSubFromPowerOfTwo(e4, t4, true);
            if (0 == (a3 & s3 - 1)) {
              for (var r3 = l3 - 2; 0 <= r3; r3--) if (0 !== t4.__digit(r3)) return g3.__truncateAndSubFromPowerOfTwo(e4, t4, false);
              return t4.length === l3 && a3 === s3 ? t4 : g3.__truncateToNBits(e4, t4);
            }
            return g3.__truncateAndSubFromPowerOfTwo(e4, t4, false);
          } }, { key: "asUintN", value: function i4(e4, t4) {
            if (0 === t4.length) return t4;
            if (e4 = _3(e4), 0 > e4) throw new RangeError("Invalid value: not (convertible to) a safe integer");
            if (0 === e4) return g3.__zero();
            if (t4.sign) {
              if (e4 > g3.__kMaxLengthBits) throw new RangeError("BigInt too big");
              return g3.__truncateAndSubFromPowerOfTwo(e4, t4, false);
            }
            if (e4 >= g3.__kMaxLengthBits) return t4;
            var o3 = 0 | (e4 + 29) / 30;
            if (t4.length < o3) return t4;
            var l3 = e4 % 30;
            if (t4.length == o3) {
              if (0 === l3) return t4;
              var a3 = t4.__digit(o3 - 1);
              if (0 == a3 >>> l3) return t4;
            }
            return g3.__truncateToNBits(e4, t4);
          } }, { key: "ADD", value: function i4(e4, t4) {
            if (e4 = g3.__toPrimitive(e4), t4 = g3.__toPrimitive(t4), "string" == typeof e4) return "string" != typeof t4 && (t4 = t4.toString()), e4 + t4;
            if ("string" == typeof t4) return e4.toString() + t4;
            if (e4 = g3.__toNumeric(e4), t4 = g3.__toNumeric(t4), g3.__isBigInt(e4) && g3.__isBigInt(t4)) return g3.add(e4, t4);
            if ("number" == typeof e4 && "number" == typeof t4) return e4 + t4;
            throw new TypeError("Cannot mix BigInt and other types, use explicit conversions");
          } }, { key: "LT", value: function i4(e4, t4) {
            return g3.__compare(e4, t4, 0);
          } }, { key: "LE", value: function i4(e4, t4) {
            return g3.__compare(e4, t4, 1);
          } }, { key: "GT", value: function i4(e4, t4) {
            return g3.__compare(e4, t4, 2);
          } }, { key: "GE", value: function i4(e4, t4) {
            return g3.__compare(e4, t4, 3);
          } }, { key: "EQ", value: function i4(e4, t4) {
            for (; true; ) {
              if (g3.__isBigInt(e4)) return g3.__isBigInt(t4) ? g3.equal(e4, t4) : g3.EQ(t4, e4);
              if ("number" == typeof e4) {
                if (g3.__isBigInt(t4)) return g3.__equalToNumber(t4, e4);
                if ("object" !== p2(t4)) return e4 == t4;
                t4 = g3.__toPrimitive(t4);
              } else if ("string" == typeof e4) {
                if (g3.__isBigInt(t4)) return e4 = g3.__fromString(e4), null !== e4 && g3.equal(e4, t4);
                if ("object" !== p2(t4)) return e4 == t4;
                t4 = g3.__toPrimitive(t4);
              } else if ("boolean" == typeof e4) {
                if (g3.__isBigInt(t4)) return g3.__equalToNumber(t4, +e4);
                if ("object" !== p2(t4)) return e4 == t4;
                t4 = g3.__toPrimitive(t4);
              } else if ("symbol" === p2(e4)) {
                if (g3.__isBigInt(t4)) return false;
                if ("object" !== p2(t4)) return e4 == t4;
                t4 = g3.__toPrimitive(t4);
              } else if ("object" === p2(e4)) {
                if ("object" === p2(t4) && t4.constructor !== g3) return e4 == t4;
                e4 = g3.__toPrimitive(e4);
              } else return e4 == t4;
            }
          } }, { key: "NE", value: function i4(e4, t4) {
            return !g3.EQ(e4, t4);
          } }, { key: "DataViewGetBigInt64", value: function i4(e4, t4) {
            var _4 = !!(2 < arguments.length && void 0 !== arguments[2]) && arguments[2];
            return g3.asIntN(64, g3.DataViewGetBigUint64(e4, t4, _4));
          } }, { key: "DataViewGetBigUint64", value: function i4(e4, t4) {
            var _4 = !!(2 < arguments.length && void 0 !== arguments[2]) && arguments[2], n3 = _4 ? [4, 0] : [0, 4], o3 = f2(n3, 2), a3 = o3[0], s3 = o3[1], l3 = e4.getUint32(t4 + a3, _4), u3 = e4.getUint32(t4 + s3, _4), r3 = new g3(3, false);
            return r3.__setDigit(0, 1073741823 & u3), r3.__setDigit(1, (268435455 & l3) << 2 | u3 >>> 30), r3.__setDigit(2, l3 >>> 28), r3.__trim();
          } }, { key: "DataViewSetBigInt64", value: function _4(e4, t4, i4) {
            var n3 = !!(3 < arguments.length && void 0 !== arguments[3]) && arguments[3];
            g3.DataViewSetBigUint64(e4, t4, i4, n3);
          } }, { key: "DataViewSetBigUint64", value: function _4(e4, t4, i4) {
            var n3 = !!(3 < arguments.length && void 0 !== arguments[3]) && arguments[3];
            i4 = g3.asUintN(64, i4);
            var o3 = 0, a3 = 0;
            if (0 < i4.length && (a3 = i4.__digit(0), 1 < i4.length)) {
              var s3 = i4.__digit(1);
              a3 |= s3 << 30, o3 = s3 >>> 2, 2 < i4.length && (o3 |= i4.__digit(2) << 28);
            }
            var u3 = n3 ? [4, 0] : [0, 4], r3 = f2(u3, 2), d3 = r3[0], h3 = r3[1];
            e4.setUint32(t4 + d3, o3, n3), e4.setUint32(t4 + h3, a3, n3);
          } }, { key: "__zero", value: function e4() {
            return new g3(0, false);
          } }, { key: "__oneDigit", value: function i4(e4, t4) {
            var _4 = new g3(1, t4);
            return _4.__setDigit(0, e4), _4;
          } }, { key: "__decideRounding", value: function n3(e4, t4, i4, _4) {
            if (0 < t4) return -1;
            var o3;
            if (0 > t4) o3 = -t4 - 1;
            else {
              if (0 === i4) return -1;
              i4--, _4 = e4.__digit(i4), o3 = 29;
            }
            var l3 = 1 << o3;
            if (0 == (_4 & l3)) return -1;
            if (l3 -= 1, 0 != (_4 & l3)) return 1;
            for (; 0 < i4; ) if (i4--, 0 !== e4.__digit(i4)) return 1;
            return 0;
          } }, { key: "__fromDouble", value: function t4(e4) {
            var i4 = 0 > e4;
            g3.__kBitConversionDouble[0] = e4;
            var _4, n3 = 2047 & g3.__kBitConversionInts[g3.__kBitConversionIntHigh] >>> 20, o3 = n3 - 1023, l3 = (0 | o3 / 30) + 1, a3 = new g3(l3, i4), s3 = 1048576, u3 = 1048575 & g3.__kBitConversionInts[g3.__kBitConversionIntHigh] | s3, r3 = g3.__kBitConversionInts[g3.__kBitConversionIntLow], d3 = 20, h3 = o3 % 30, b3 = 0;
            if (h3 < d3) {
              var m3 = d3 - h3;
              b3 = m3 + 32, _4 = u3 >>> m3, u3 = u3 << 32 - m3 | r3 >>> m3, r3 <<= 32 - m3;
            } else if (h3 === d3) b3 = 32, _4 = u3, u3 = r3, r3 = 0;
            else {
              var c3 = h3 - d3;
              b3 = 32 - c3, _4 = u3 << c3 | r3 >>> 32 - c3, u3 = r3 << c3, r3 = 0;
            }
            a3.__setDigit(l3 - 1, _4);
            for (var v3 = l3 - 2; 0 <= v3; v3--) 0 < b3 ? (b3 -= 30, _4 = u3 >>> 2, u3 = u3 << 30 | r3 >>> 2, r3 <<= 30) : _4 = 0, a3.__setDigit(v3, _4);
            return a3.__trim();
          } }, { key: "__isWhitespace", value: function t4(e4) {
            return !!(13 >= e4 && 9 <= e4) || (159 >= e4 ? 32 == e4 : 131071 >= e4 ? 160 == e4 || 5760 == e4 : 196607 >= e4 ? (e4 &= 131071, 10 >= e4 || 40 == e4 || 41 == e4 || 47 == e4 || 95 == e4 || 4096 == e4) : 65279 == e4);
          } }, { key: "__fromString", value: function t4(e4) {
            var i4 = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : 0, _4 = 0, n3 = e4.length, o3 = 0;
            if (o3 === n3) return g3.__zero();
            for (var l3 = e4.charCodeAt(o3); g3.__isWhitespace(l3); ) {
              if (++o3 === n3) return g3.__zero();
              l3 = e4.charCodeAt(o3);
            }
            if (43 === l3) {
              if (++o3 === n3) return null;
              l3 = e4.charCodeAt(o3), _4 = 1;
            } else if (45 === l3) {
              if (++o3 === n3) return null;
              l3 = e4.charCodeAt(o3), _4 = -1;
            }
            if (0 === i4) {
              if (i4 = 10, 48 === l3) {
                if (++o3 === n3) return g3.__zero();
                if (l3 = e4.charCodeAt(o3), 88 === l3 || 120 === l3) {
                  if (i4 = 16, ++o3 === n3) return null;
                  l3 = e4.charCodeAt(o3);
                } else if (79 === l3 || 111 === l3) {
                  if (i4 = 8, ++o3 === n3) return null;
                  l3 = e4.charCodeAt(o3);
                } else if (66 === l3 || 98 === l3) {
                  if (i4 = 2, ++o3 === n3) return null;
                  l3 = e4.charCodeAt(o3);
                }
              }
            } else if (16 === i4 && 48 === l3) {
              if (++o3 === n3) return g3.__zero();
              if (l3 = e4.charCodeAt(o3), 88 === l3 || 120 === l3) {
                if (++o3 === n3) return null;
                l3 = e4.charCodeAt(o3);
              }
            }
            if (0 !== _4 && 10 !== i4) return null;
            for (; 48 === l3; ) {
              if (++o3 === n3) return g3.__zero();
              l3 = e4.charCodeAt(o3);
            }
            var a3 = n3 - o3, s3 = g3.__kMaxBitsPerChar[i4], u3 = g3.__kBitsPerCharTableMultiplier - 1;
            if (a3 > 1073741824 / s3) return null;
            var r3 = s3 * a3 + u3 >>> g3.__kBitsPerCharTableShift, h3 = 0 | (r3 + 29) / 30, b3 = new g3(h3, false), c3 = 10 > i4 ? i4 : 10, v3 = 10 < i4 ? i4 - 10 : 0;
            if (0 == (i4 & i4 - 1)) {
              s3 >>= g3.__kBitsPerCharTableShift;
              var y3 = [], f3 = [], k3 = false;
              do {
                for (var D3, p3 = 0, B3 = 0; true; ) {
                  if (D3 = void 0, l3 - 48 >>> 0 < c3) D3 = l3 - 48;
                  else if ((32 | l3) - 97 >>> 0 < v3) D3 = (32 | l3) - 87;
                  else {
                    k3 = true;
                    break;
                  }
                  if (B3 += s3, p3 = p3 << s3 | D3, ++o3 === n3) {
                    k3 = true;
                    break;
                  }
                  if (l3 = e4.charCodeAt(o3), 30 < B3 + s3) break;
                }
                y3.push(p3), f3.push(B3);
              } while (!k3);
              g3.__fillFromParts(b3, y3, f3);
            } else {
              b3.__initializeDigits();
              var S3 = false, C3 = 0;
              do {
                for (var I2, A2 = 0, T2 = 1; true; ) {
                  if (I2 = void 0, l3 - 48 >>> 0 < c3) I2 = l3 - 48;
                  else if ((32 | l3) - 97 >>> 0 < v3) I2 = (32 | l3) - 87;
                  else {
                    S3 = true;
                    break;
                  }
                  var P2 = T2 * i4;
                  if (1073741823 < P2) break;
                  if (T2 = P2, A2 = A2 * i4 + I2, C3++, ++o3 === n3) {
                    S3 = true;
                    break;
                  }
                  l3 = e4.charCodeAt(o3);
                }
                u3 = 30 * g3.__kBitsPerCharTableMultiplier - 1;
                var O2 = 0 | (s3 * C3 + u3 >>> g3.__kBitsPerCharTableShift) / 30;
                b3.__inplaceMultiplyAdd(T2, A2, O2);
              } while (!S3);
            }
            if (o3 !== n3) {
              if (!g3.__isWhitespace(l3)) return null;
              for (o3++; o3 < n3; o3++) if (l3 = e4.charCodeAt(o3), !g3.__isWhitespace(l3)) return null;
            }
            return b3.sign = -1 === _4, b3.__trim();
          } }, { key: "__fillFromParts", value: function n3(e4, t4, _4) {
            for (var o3 = 0, l3 = 0, g4 = 0, a3 = t4.length - 1; 0 <= a3; a3--) {
              var s3 = t4[a3], u3 = _4[a3];
              l3 |= s3 << g4, g4 += u3, 30 === g4 ? (e4.__setDigit(o3++, l3), g4 = 0, l3 = 0) : 30 < g4 && (e4.__setDigit(o3++, 1073741823 & l3), g4 -= 30, l3 = s3 >>> u3 - g4);
            }
            if (0 !== l3) {
              if (o3 >= e4.length) throw new Error("implementation bug");
              e4.__setDigit(o3++, l3);
            }
            for (; o3 < e4.length; o3++) e4.__setDigit(o3, 0);
          } }, { key: "__toStringBasePowerOfTwo", value: function _4(e4, t4) {
            var n3 = e4.length, o3 = t4 - 1;
            o3 = (85 & o3 >>> 1) + (85 & o3), o3 = (51 & o3 >>> 2) + (51 & o3), o3 = (15 & o3 >>> 4) + (15 & o3);
            var l3 = o3, a3 = t4 - 1, s3 = e4.__digit(n3 - 1), u3 = g3.__clz30(s3), r3 = 30 * n3 - u3, d3 = 0 | (r3 + l3 - 1) / l3;
            if (e4.sign && d3++, 268435456 < d3) throw new Error("string too long");
            for (var h3 = Array(d3), b3 = d3 - 1, m3 = 0, c3 = 0, v3 = 0; v3 < n3 - 1; v3++) {
              var y3 = e4.__digit(v3), f3 = (m3 | y3 << c3) & a3;
              h3[b3--] = g3.__kConversionChars[f3];
              var k3 = l3 - c3;
              for (m3 = y3 >>> k3, c3 = 30 - k3; c3 >= l3; ) h3[b3--] = g3.__kConversionChars[m3 & a3], m3 >>>= l3, c3 -= l3;
            }
            var D3 = (m3 | s3 << c3) & a3;
            for (h3[b3--] = g3.__kConversionChars[D3], m3 = s3 >>> l3 - c3; 0 !== m3; ) h3[b3--] = g3.__kConversionChars[m3 & a3], m3 >>>= l3;
            if (e4.sign && (h3[b3--] = "-"), -1 !== b3) throw new Error("implementation bug");
            return h3.join("");
          } }, { key: "__toStringGeneric", value: function n3(e4, t4, _4) {
            var o3 = e4.length;
            if (0 === o3) return "";
            if (1 === o3) {
              var l3 = e4.__unsignedDigit(0).toString(t4);
              return false === _4 && e4.sign && (l3 = "-" + l3), l3;
            }
            var a3 = 30 * o3 - g3.__clz30(e4.__digit(o3 - 1)), s3 = g3.__kMaxBitsPerChar[t4], u3 = s3 - 1, r3 = a3 * g3.__kBitsPerCharTableMultiplier;
            r3 += u3 - 1, r3 = 0 | r3 / u3;
            var d3, h3, b3 = r3 + 1 >> 1, m3 = g3.exponentiate(g3.__oneDigit(t4, false), g3.__oneDigit(b3, false)), c3 = m3.__unsignedDigit(0);
            if (1 === m3.length && 32767 >= c3) {
              d3 = new g3(e4.length, false), d3.__initializeDigits();
              for (var v3, y3 = 0, f3 = 2 * e4.length - 1; 0 <= f3; f3--) v3 = y3 << 15 | e4.__halfDigit(f3), d3.__setHalfDigit(f3, 0 | v3 / c3), y3 = 0 | v3 % c3;
              h3 = y3.toString(t4);
            } else {
              var k3 = g3.__absoluteDivLarge(e4, m3, true, true);
              d3 = k3.quotient;
              var D3 = k3.remainder.__trim();
              h3 = g3.__toStringGeneric(D3, t4, true);
            }
            d3.__trim();
            for (var p3 = g3.__toStringGeneric(d3, t4, true); h3.length < b3; ) h3 = "0" + h3;
            return false === _4 && e4.sign && (p3 = "-" + p3), p3 + h3;
          } }, { key: "__unequalSign", value: function t4(e4) {
            return e4 ? -1 : 1;
          } }, { key: "__absoluteGreater", value: function t4(e4) {
            return e4 ? -1 : 1;
          } }, { key: "__absoluteLess", value: function t4(e4) {
            return e4 ? 1 : -1;
          } }, { key: "__compareToBigInt", value: function i4(e4, t4) {
            var _4 = e4.sign;
            if (_4 !== t4.sign) return g3.__unequalSign(_4);
            var n3 = g3.__absoluteCompare(e4, t4);
            return 0 < n3 ? g3.__absoluteGreater(_4) : 0 > n3 ? g3.__absoluteLess(_4) : 0;
          } }, { key: "__compareToNumber", value: function _4(e4, i4) {
            if (g3.__isOneDigitInt(i4)) {
              var n3 = e4.sign, o3 = 0 > i4;
              if (n3 !== o3) return g3.__unequalSign(n3);
              if (0 === e4.length) {
                if (o3) throw new Error("implementation bug");
                return 0 === i4 ? 0 : -1;
              }
              if (1 < e4.length) return g3.__absoluteGreater(n3);
              var l3 = t3(i4), a3 = e4.__unsignedDigit(0);
              return a3 > l3 ? g3.__absoluteGreater(n3) : a3 < l3 ? g3.__absoluteLess(n3) : 0;
            }
            return g3.__compareToDouble(e4, i4);
          } }, { key: "__compareToDouble", value: function i4(e4, t4) {
            if (t4 !== t4) return t4;
            if (t4 === 1 / 0) return -1;
            if (t4 === -Infinity) return 1;
            var _4 = e4.sign, n3 = 0 > t4;
            if (_4 !== n3) return g3.__unequalSign(_4);
            if (0 === t4) throw new Error("implementation bug: should be handled elsewhere");
            if (0 === e4.length) return -1;
            g3.__kBitConversionDouble[0] = t4;
            var o3 = 2047 & g3.__kBitConversionInts[g3.__kBitConversionIntHigh] >>> 20;
            if (2047 == o3) throw new Error("implementation bug: handled elsewhere");
            var l3 = o3 - 1023;
            if (0 > l3) return g3.__absoluteGreater(_4);
            var a3 = e4.length, s3 = e4.__digit(a3 - 1), u3 = g3.__clz30(s3), r3 = 30 * a3 - u3, d3 = l3 + 1;
            if (r3 < d3) return g3.__absoluteLess(_4);
            if (r3 > d3) return g3.__absoluteGreater(_4);
            var h3 = 1048576, b3 = 1048576 | 1048575 & g3.__kBitConversionInts[g3.__kBitConversionIntHigh], m3 = g3.__kBitConversionInts[g3.__kBitConversionIntLow], c3 = 20, v3 = 29 - u3;
            if (v3 !== (0 | (r3 - 1) % 30)) throw new Error("implementation bug");
            var y3, f3 = 0;
            if (v3 < c3) {
              var k3 = c3 - v3;
              f3 = k3 + 32, y3 = b3 >>> k3, b3 = b3 << 32 - k3 | m3 >>> k3, m3 <<= 32 - k3;
            } else if (v3 === c3) f3 = 32, y3 = b3, b3 = m3, m3 = 0;
            else {
              var D3 = v3 - c3;
              f3 = 32 - D3, y3 = b3 << D3 | m3 >>> 32 - D3, b3 = m3 << D3, m3 = 0;
            }
            if (s3 >>>= 0, y3 >>>= 0, s3 > y3) return g3.__absoluteGreater(_4);
            if (s3 < y3) return g3.__absoluteLess(_4);
            for (var p3 = a3 - 2; 0 <= p3; p3--) {
              0 < f3 ? (f3 -= 30, y3 = b3 >>> 2, b3 = b3 << 30 | m3 >>> 2, m3 <<= 30) : y3 = 0;
              var B3 = e4.__unsignedDigit(p3);
              if (B3 > y3) return g3.__absoluteGreater(_4);
              if (B3 < y3) return g3.__absoluteLess(_4);
            }
            if (0 !== b3 || 0 !== m3) {
              if (0 === f3) throw new Error("implementation bug");
              return g3.__absoluteLess(_4);
            }
            return 0;
          } }, { key: "__equalToNumber", value: function _4(e4, i4) {
            return g3.__isOneDigitInt(i4) ? 0 === i4 ? 0 === e4.length : 1 === e4.length && e4.sign === 0 > i4 && e4.__unsignedDigit(0) === t3(i4) : 0 === g3.__compareToDouble(e4, i4);
          } }, { key: "__comparisonResultToBool", value: function i4(e4, t4) {
            return 0 === t4 ? 0 > e4 : 1 === t4 ? 0 >= e4 : 2 === t4 ? 0 < e4 : 3 === t4 ? 0 <= e4 : void 0;
          } }, { key: "__compare", value: function _4(e4, t4, i4) {
            if (e4 = g3.__toPrimitive(e4), t4 = g3.__toPrimitive(t4), "string" == typeof e4 && "string" == typeof t4) switch (i4) {
              case 0:
                return e4 < t4;
              case 1:
                return e4 <= t4;
              case 2:
                return e4 > t4;
              case 3:
                return e4 >= t4;
            }
            if (g3.__isBigInt(e4) && "string" == typeof t4) return t4 = g3.__fromString(t4), null !== t4 && g3.__comparisonResultToBool(g3.__compareToBigInt(e4, t4), i4);
            if ("string" == typeof e4 && g3.__isBigInt(t4)) return e4 = g3.__fromString(e4), null !== e4 && g3.__comparisonResultToBool(g3.__compareToBigInt(e4, t4), i4);
            if (e4 = g3.__toNumeric(e4), t4 = g3.__toNumeric(t4), g3.__isBigInt(e4)) {
              if (g3.__isBigInt(t4)) return g3.__comparisonResultToBool(g3.__compareToBigInt(e4, t4), i4);
              if ("number" != typeof t4) throw new Error("implementation bug");
              return g3.__comparisonResultToBool(g3.__compareToNumber(e4, t4), i4);
            }
            if ("number" != typeof e4) throw new Error("implementation bug");
            if (g3.__isBigInt(t4)) return g3.__comparisonResultToBool(g3.__compareToNumber(t4, e4), 2 ^ i4);
            if ("number" != typeof t4) throw new Error("implementation bug");
            return 0 === i4 ? e4 < t4 : 1 === i4 ? e4 <= t4 : 2 === i4 ? e4 > t4 : 3 === i4 ? e4 >= t4 : void 0;
          } }, { key: "__absoluteAdd", value: function n3(e4, t4, _4) {
            if (e4.length < t4.length) return g3.__absoluteAdd(t4, e4, _4);
            if (0 === e4.length) return e4;
            if (0 === t4.length) return e4.sign === _4 ? e4 : g3.unaryMinus(e4);
            var o3 = e4.length;
            (0 === e4.__clzmsd() || t4.length === e4.length && 0 === t4.__clzmsd()) && o3++;
            for (var l3, a3 = new g3(o3, _4), s3 = 0, u3 = 0; u3 < t4.length; u3++) l3 = e4.__digit(u3) + t4.__digit(u3) + s3, s3 = l3 >>> 30, a3.__setDigit(u3, 1073741823 & l3);
            for (; u3 < e4.length; u3++) {
              var d3 = e4.__digit(u3) + s3;
              s3 = d3 >>> 30, a3.__setDigit(u3, 1073741823 & d3);
            }
            return u3 < a3.length && a3.__setDigit(u3, s3), a3.__trim();
          } }, { key: "__absoluteSub", value: function n3(e4, t4, _4) {
            if (0 === e4.length) return e4;
            if (0 === t4.length) return e4.sign === _4 ? e4 : g3.unaryMinus(e4);
            for (var o3, l3 = new g3(e4.length, _4), a3 = 0, s3 = 0; s3 < t4.length; s3++) o3 = e4.__digit(s3) - t4.__digit(s3) - a3, a3 = 1 & o3 >>> 30, l3.__setDigit(s3, 1073741823 & o3);
            for (; s3 < e4.length; s3++) {
              var u3 = e4.__digit(s3) - a3;
              a3 = 1 & u3 >>> 30, l3.__setDigit(s3, 1073741823 & u3);
            }
            return l3.__trim();
          } }, { key: "__absoluteAddOne", value: function _4(e4, t4) {
            var n3 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null, o3 = e4.length;
            null === n3 ? n3 = new g3(o3, t4) : n3.sign = t4;
            for (var l3, a3 = 1, s3 = 0; s3 < o3; s3++) l3 = e4.__digit(s3) + a3, a3 = l3 >>> 30, n3.__setDigit(s3, 1073741823 & l3);
            return 0 !== a3 && n3.__setDigitGrow(o3, 1), n3;
          } }, { key: "__absoluteSubOne", value: function _4(e4, t4) {
            var n3 = e4.length;
            t4 = t4 || n3;
            for (var o3, l3 = new g3(t4, false), a3 = 1, s3 = 0; s3 < n3; s3++) o3 = e4.__digit(s3) - a3, a3 = 1 & o3 >>> 30, l3.__setDigit(s3, 1073741823 & o3);
            if (0 !== a3) throw new Error("implementation bug");
            for (var u3 = n3; u3 < t4; u3++) l3.__setDigit(u3, 0);
            return l3;
          } }, { key: "__absoluteAnd", value: function _4(e4, t4) {
            var n3 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null, o3 = e4.length, l3 = t4.length, a3 = l3;
            if (o3 < l3) {
              a3 = o3;
              var s3 = e4, u3 = o3;
              e4 = t4, o3 = l3, t4 = s3, l3 = u3;
            }
            var r3 = a3;
            null === n3 ? n3 = new g3(r3, false) : r3 = n3.length;
            for (var d3 = 0; d3 < a3; d3++) n3.__setDigit(d3, e4.__digit(d3) & t4.__digit(d3));
            for (; d3 < r3; d3++) n3.__setDigit(d3, 0);
            return n3;
          } }, { key: "__absoluteAndNot", value: function _4(e4, t4) {
            var n3 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null, o3 = e4.length, l3 = t4.length, a3 = l3;
            o3 < l3 && (a3 = o3);
            var s3 = o3;
            null === n3 ? n3 = new g3(s3, false) : s3 = n3.length;
            for (var u3 = 0; u3 < a3; u3++) n3.__setDigit(u3, e4.__digit(u3) & ~t4.__digit(u3));
            for (; u3 < o3; u3++) n3.__setDigit(u3, e4.__digit(u3));
            for (; u3 < s3; u3++) n3.__setDigit(u3, 0);
            return n3;
          } }, { key: "__absoluteOr", value: function _4(e4, t4) {
            var n3 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null, o3 = e4.length, l3 = t4.length, a3 = l3;
            if (o3 < l3) {
              a3 = o3;
              var s3 = e4, u3 = o3;
              e4 = t4, o3 = l3, t4 = s3, l3 = u3;
            }
            var r3 = o3;
            null === n3 ? n3 = new g3(r3, false) : r3 = n3.length;
            for (var d3 = 0; d3 < a3; d3++) n3.__setDigit(d3, e4.__digit(d3) | t4.__digit(d3));
            for (; d3 < o3; d3++) n3.__setDigit(d3, e4.__digit(d3));
            for (; d3 < r3; d3++) n3.__setDigit(d3, 0);
            return n3;
          } }, { key: "__absoluteXor", value: function _4(e4, t4) {
            var n3 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null, o3 = e4.length, l3 = t4.length, a3 = l3;
            if (o3 < l3) {
              a3 = o3;
              var s3 = e4, u3 = o3;
              e4 = t4, o3 = l3, t4 = s3, l3 = u3;
            }
            var r3 = o3;
            null === n3 ? n3 = new g3(r3, false) : r3 = n3.length;
            for (var d3 = 0; d3 < a3; d3++) n3.__setDigit(d3, e4.__digit(d3) ^ t4.__digit(d3));
            for (; d3 < o3; d3++) n3.__setDigit(d3, e4.__digit(d3));
            for (; d3 < r3; d3++) n3.__setDigit(d3, 0);
            return n3;
          } }, { key: "__absoluteCompare", value: function _4(e4, t4) {
            var n3 = e4.length - t4.length;
            if (0 != n3) return n3;
            for (var o3 = e4.length - 1; 0 <= o3 && e4.__digit(o3) === t4.__digit(o3); ) o3--;
            return 0 > o3 ? 0 : e4.__unsignedDigit(o3) > t4.__unsignedDigit(o3) ? 1 : -1;
          } }, { key: "__multiplyAccumulate", value: function o3(e4, t4, _4, n3) {
            if (0 !== t4) {
              for (var l3 = 32767 & t4, a3 = t4 >>> 15, s3 = 0, u3 = 0, r3 = 0; r3 < e4.length; r3++, n3++) {
                var d3 = _4.__digit(n3), h3 = e4.__digit(r3), b3 = 32767 & h3, m3 = h3 >>> 15, c3 = g3.__imul(b3, l3), v3 = g3.__imul(b3, a3), y3 = g3.__imul(m3, l3), f3 = g3.__imul(m3, a3);
                d3 += u3 + c3 + s3, s3 = d3 >>> 30, d3 &= 1073741823, d3 += ((32767 & v3) << 15) + ((32767 & y3) << 15), s3 += d3 >>> 30, u3 = f3 + (v3 >>> 15) + (y3 >>> 15), _4.__setDigit(n3, 1073741823 & d3);
              }
              for (; 0 !== s3 || 0 !== u3; n3++) {
                var k3 = _4.__digit(n3);
                k3 += s3 + u3, u3 = 0, s3 = k3 >>> 30, _4.__setDigit(n3, 1073741823 & k3);
              }
            }
          } }, { key: "__internalMultiplyAdd", value: function a3(e4, t4, _4, o3, l3) {
            for (var s3 = _4, u3 = 0, d3 = 0; d3 < o3; d3++) {
              var h3 = e4.__digit(d3), b3 = g3.__imul(32767 & h3, t4), m3 = g3.__imul(h3 >>> 15, t4), c3 = b3 + ((32767 & m3) << 15) + u3 + s3;
              s3 = c3 >>> 30, u3 = m3 >>> 15, l3.__setDigit(d3, 1073741823 & c3);
            }
            if (l3.length > o3) for (l3.__setDigit(o3++, s3 + u3); o3 < l3.length; ) l3.__setDigit(o3++, 0);
            else if (0 !== s3 + u3) throw new Error("implementation bug");
          } }, { key: "__absoluteDivSmall", value: function _4(e4, t4) {
            var n3 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
            null === n3 && (n3 = new g3(e4.length, false));
            for (var o3 = 0, l3 = 2 * e4.length - 1; 0 <= l3; l3 -= 2) {
              var a3 = (o3 << 15 | e4.__halfDigit(l3)) >>> 0, s3 = 0 | a3 / t4;
              o3 = 0 | a3 % t4, a3 = (o3 << 15 | e4.__halfDigit(l3 - 1)) >>> 0;
              var u3 = 0 | a3 / t4;
              o3 = 0 | a3 % t4, n3.__setDigit(l3 >>> 1, s3 << 15 | u3);
            }
            return n3;
          } }, { key: "__absoluteModSmall", value: function _4(e4, t4) {
            for (var n3, o3 = 0, l3 = 2 * e4.length - 1; 0 <= l3; l3--) n3 = (o3 << 15 | e4.__halfDigit(l3)) >>> 0, o3 = 0 | n3 % t4;
            return o3;
          } }, { key: "__absoluteDivLarge", value: function o3(e4, t4, i4, _4) {
            var l3 = t4.__halfDigitLength(), n3 = t4.length, a3 = e4.__halfDigitLength() - l3, s3 = null;
            i4 && (s3 = new g3(a3 + 2 >>> 1, false), s3.__initializeDigits());
            var r3 = new g3(l3 + 2 >>> 1, false);
            r3.__initializeDigits();
            var d3 = g3.__clz15(t4.__halfDigit(l3 - 1));
            0 < d3 && (t4 = g3.__specialLeftShift(t4, d3, 0));
            for (var h3 = g3.__specialLeftShift(e4, d3, 1), u3 = t4.__halfDigit(l3 - 1), b3 = 0, m3 = a3; 0 <= m3; m3--) {
              var v3 = 32767, y3 = h3.__halfDigit(m3 + l3);
              if (y3 !== u3) {
                var f3 = (y3 << 15 | h3.__halfDigit(m3 + l3 - 1)) >>> 0;
                v3 = 0 | f3 / u3;
                for (var k3 = 0 | f3 % u3, D3 = t4.__halfDigit(l3 - 2), p3 = h3.__halfDigit(m3 + l3 - 2); g3.__imul(v3, D3) >>> 0 > (k3 << 16 | p3) >>> 0 && (v3--, k3 += u3, !(32767 < k3)); ) ;
              }
              g3.__internalMultiplyAdd(t4, v3, 0, n3, r3);
              var B3 = h3.__inplaceSub(r3, m3, l3 + 1);
              0 !== B3 && (B3 = h3.__inplaceAdd(t4, m3, l3), h3.__setHalfDigit(m3 + l3, 32767 & h3.__halfDigit(m3 + l3) + B3), v3--), i4 && (1 & m3 ? b3 = v3 << 15 : s3.__setDigit(m3 >>> 1, b3 | v3));
            }
            if (_4) return h3.__inplaceRightShift(d3), i4 ? { quotient: s3, remainder: h3 } : h3;
            if (i4) return s3;
            throw new Error("unreachable");
          } }, { key: "__clz15", value: function t4(e4) {
            return g3.__clz30(e4) - 15;
          } }, { key: "__specialLeftShift", value: function o3(e4, t4, _4) {
            var l3 = e4.length, n3 = l3 + _4, a3 = new g3(n3, false);
            if (0 === t4) {
              for (var s3 = 0; s3 < l3; s3++) a3.__setDigit(s3, e4.__digit(s3));
              return 0 < _4 && a3.__setDigit(l3, 0), a3;
            }
            for (var u3, r3 = 0, h3 = 0; h3 < l3; h3++) u3 = e4.__digit(h3), a3.__setDigit(h3, 1073741823 & u3 << t4 | r3), r3 = u3 >>> 30 - t4;
            return 0 < _4 && a3.__setDigit(l3, r3), a3;
          } }, { key: "__leftShiftByAbsolute", value: function _4(e4, t4) {
            var n3 = g3.__toShiftAmount(t4);
            if (0 > n3) throw new RangeError("BigInt too big");
            var o3 = 0 | n3 / 30, l3 = n3 % 30, a3 = e4.length, s3 = 0 !== l3 && 0 != e4.__digit(a3 - 1) >>> 30 - l3, u3 = a3 + o3 + (s3 ? 1 : 0), r3 = new g3(u3, e4.sign);
            if (0 === l3) {
              for (var h3 = 0; h3 < o3; h3++) r3.__setDigit(h3, 0);
              for (; h3 < u3; h3++) r3.__setDigit(h3, e4.__digit(h3 - o3));
            } else {
              for (var b3 = 0, m3 = 0; m3 < o3; m3++) r3.__setDigit(m3, 0);
              for (var c3, v3 = 0; v3 < a3; v3++) c3 = e4.__digit(v3), r3.__setDigit(v3 + o3, 1073741823 & c3 << l3 | b3), b3 = c3 >>> 30 - l3;
              if (s3) r3.__setDigit(a3 + o3, b3);
              else if (0 !== b3) throw new Error("implementation bug");
            }
            return r3.__trim();
          } }, { key: "__rightShiftByAbsolute", value: function _4(e4, t4) {
            var n3 = e4.length, o3 = e4.sign, l3 = g3.__toShiftAmount(t4);
            if (0 > l3) return g3.__rightShiftByMaximum(o3);
            var a3 = 0 | l3 / 30, s3 = l3 % 30, u3 = n3 - a3;
            if (0 >= u3) return g3.__rightShiftByMaximum(o3);
            var r3 = false;
            if (o3) {
              var h3 = (1 << s3) - 1;
              if (0 != (e4.__digit(a3) & h3)) r3 = true;
              else for (var b3 = 0; b3 < a3; b3++) if (0 !== e4.__digit(b3)) {
                r3 = true;
                break;
              }
            }
            if (r3 && 0 === s3) {
              var m3 = e4.__digit(n3 - 1), c3 = 0 == ~m3;
              c3 && u3++;
            }
            var v3 = new g3(u3, o3);
            if (0 === s3) {
              v3.__setDigit(u3 - 1, 0);
              for (var y3 = a3; y3 < n3; y3++) v3.__setDigit(y3 - a3, e4.__digit(y3));
            } else {
              for (var f3, k3 = e4.__digit(a3) >>> s3, D3 = n3 - a3 - 1, p3 = 0; p3 < D3; p3++) f3 = e4.__digit(p3 + a3 + 1), v3.__setDigit(p3, 1073741823 & f3 << 30 - s3 | k3), k3 = f3 >>> s3;
              v3.__setDigit(D3, k3);
            }
            return r3 && (v3 = g3.__absoluteAddOne(v3, true, v3)), v3.__trim();
          } }, { key: "__rightShiftByMaximum", value: function t4(e4) {
            return e4 ? g3.__oneDigit(1, true) : g3.__zero();
          } }, { key: "__toShiftAmount", value: function t4(e4) {
            if (1 < e4.length) return -1;
            var i4 = e4.__unsignedDigit(0);
            return i4 > g3.__kMaxLengthBits ? -1 : i4;
          } }, { key: "__toPrimitive", value: function t4(e4) {
            var i4 = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : "default";
            if ("object" !== p2(e4)) return e4;
            if (e4.constructor === g3) return e4;
            if ("undefined" != typeof Symbol && "symbol" === p2(Symbol.toPrimitive) && e4[Symbol.toPrimitive]) {
              var _4 = e4[Symbol.toPrimitive](i4);
              if ("object" !== p2(_4)) return _4;
              throw new TypeError("Cannot convert object to primitive value");
            }
            var n3 = e4.valueOf;
            if (n3) {
              var o3 = n3.call(e4);
              if ("object" !== p2(o3)) return o3;
            }
            var l3 = e4.toString;
            if (l3) {
              var a3 = l3.call(e4);
              if ("object" !== p2(a3)) return a3;
            }
            throw new TypeError("Cannot convert object to primitive value");
          } }, { key: "__toNumeric", value: function t4(e4) {
            return g3.__isBigInt(e4) ? e4 : +e4;
          } }, { key: "__isBigInt", value: function t4(e4) {
            return "object" === p2(e4) && null !== e4 && e4.constructor === g3;
          } }, { key: "__truncateToNBits", value: function _4(e4, t4) {
            for (var n3 = 0 | (e4 + 29) / 30, o3 = new g3(n3, t4.sign), l3 = n3 - 1, a3 = 0; a3 < l3; a3++) o3.__setDigit(a3, t4.__digit(a3));
            var s3 = t4.__digit(l3);
            if (0 != e4 % 30) {
              var u3 = 32 - e4 % 30;
              s3 = s3 << u3 >>> u3;
            }
            return o3.__setDigit(l3, s3), o3.__trim();
          } }, { key: "__truncateAndSubFromPowerOfTwo", value: function n3(e4, t4, _4) {
            for (var o3 = Math.min, l3, a3 = 0 | (e4 + 29) / 30, s3 = new g3(a3, _4), u3 = 0, d3 = a3 - 1, h3 = 0, b3 = o3(d3, t4.length); u3 < b3; u3++) l3 = 0 - t4.__digit(u3) - h3, h3 = 1 & l3 >>> 30, s3.__setDigit(u3, 1073741823 & l3);
            for (; u3 < d3; u3++) s3.__setDigit(u3, 0 | 1073741823 & -h3);
            var m3, c3 = d3 < t4.length ? t4.__digit(d3) : 0, v3 = e4 % 30;
            if (0 === v3) m3 = 0 - c3 - h3, m3 &= 1073741823;
            else {
              var y3 = 32 - v3;
              c3 = c3 << y3 >>> y3;
              var f3 = 1 << 32 - y3;
              m3 = f3 - c3 - h3, m3 &= f3 - 1;
            }
            return s3.__setDigit(d3, m3), s3.__trim();
          } }, { key: "__digitPow", value: function i4(e4, t4) {
            for (var _4 = 1; 0 < t4; ) 1 & t4 && (_4 *= e4), t4 >>>= 1, e4 *= e4;
            return _4;
          } }, { key: "__detectBigEndian", value: function e4() {
            return g3.__kBitConversionDouble[0] = -0, 0 !== g3.__kBitConversionInts[0];
          } }, { key: "__isOneDigitInt", value: function t4(e4) {
            return (1073741823 & e4) === e4;
          } }]);
        })(S2(Array));
        return C2.__kMaxLength = 33554432, C2.__kMaxLengthBits = C2.__kMaxLength << 5, C2.__kMaxBitsPerChar = [0, 0, 32, 51, 64, 75, 83, 90, 96, 102, 107, 111, 115, 119, 122, 126, 128, 131, 134, 136, 139, 141, 143, 145, 147, 149, 151, 153, 154, 156, 158, 159, 160, 162, 163, 165, 166], C2.__kBitsPerCharTableShift = 5, C2.__kBitsPerCharTableMultiplier = 1 << C2.__kBitsPerCharTableShift, C2.__kConversionChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"], C2.__kBitConversionBuffer = new ArrayBuffer(8), C2.__kBitConversionDouble = new Float64Array(C2.__kBitConversionBuffer), C2.__kBitConversionInts = new Int32Array(C2.__kBitConversionBuffer), C2.__kBitConversionIntHigh = C2.__detectBigEndian() ? 0 : 1, C2.__kBitConversionIntLow = C2.__detectBigEndian() ? 1 : 0, C2.__clz30 = t2 ? function(e3) {
          return t2(e3) - 2;
        } : function(e3) {
          var t3 = Math.LN2, i3 = Math.log;
          return 0 === e3 ? 30 : 0 | 29 - (0 | i3(e3 >>> 0) / t3);
        }, C2.__imul = e2 || function(e3, t3) {
          return 0 | e3 * t3;
        }, C2;
      });
    }
  });

  // learning-artifact/src/main.ts
  init_define_MODELS();
  init_define_SOURCES();

  // learning-artifact/src/content.ts
  init_define_MODELS();
  init_define_SOURCES();
  var modules = [
    {
      title: "N\u1EC1n t\u1EA3ng \u1EE9ng d\u1EE5ng web",
      subtitle: "T\u1EEB c\xFA nh\u1EA5p chu\u1ED9t \u0111\u1EBFn m\u1ED9t l\u01B0\u1EE3t \u1EDF",
      kind: "flow",
      source: "src/server/api.ts",
      intuition: "L\u1EC5 t\xE2n ch\u1ECDn ph\xF2ng 207. Tr\xECnh duy\u1EC7t g\u1EEDi m\u1ED9t th\xF4ng \u0111i\u1EC7p \u0111\u1EBFn m\xE1y ch\u1EE7. M\xE1y ch\u1EE7 ki\u1EC3m tra ng\u01B0\u1EDDi g\u1EEDi, ki\u1EC3m tra ph\xF2ng v\xE0 nh\u1EDD database ghi nh\u1EADn l\u01B0\u1EE3t \u1EDF. Ch\u1EC9 khi vi\u1EC7c ghi ho\xE0n t\u1EA5t, giao di\u1EC7n m\u1EDBi cho bi\u1EBFt ph\xF2ng \u0111\xE3 c\xF3 kh\xE1ch.",
      why: "Frontend c\u1EA7n ph\u1EA3n h\u1ED3i nhanh v\xE0 d\u1EC5 thao t\xE1c. Backend gi\u1EEF c\xE1c quy\u1EBFt \u0111\u1ECBnh \u0111\xE1ng tin c\u1EADy. HTTP t\u1EA1o h\u1EE3p \u0111\u1ED3ng \u0111\u1EC3 hai b\xEAn trao \u0111\u1ED5i m\xE0 kh\xF4ng c\u1EA7n ch\u1EA1y tr\xEAn c\xF9ng m\u1ED9t m\xE1y.",
      mechanism: "Request c\xF3 method, URL, headers v\xE0 body. POST t\u1EA1o thay \u0111\u1ED5i. JSON bi\u1EC3u di\u1EC5n d\u1EEF li\u1EC7u b\u1EB1ng object v\xE0 array. Response c\xF3 status v\xE0 payload. HTTP l\xE0 stateless. \u1EE8ng d\u1EE5ng li\xEAn k\u1EBFt c\xE1c request v\u1EDBi c\xF9ng ng\u01B0\u1EDDi d\xF9ng qua cookie ch\u1EE9a session token, r\u1ED3i tra phi\xEAn \u1EDF m\xE1y ch\u1EE7.",
      example: "M\u1EDF l\u1EA7n l\u01B0\u1EE3t t\u1EEBng tr\u1EA1m trong s\u01A1 \u0111\u1ED3. Payload d\xF9ng m\xE3 v\xE0 kh\xE1ch ho\xE0n to\xE0n gi\u1EA3 l\u1EADp. Cookie \u0111\u01B0\u1EE3c tr\xECnh duy\u1EC7t g\u1EEDi c\xF9ng request. hotelId trong URL ch\u1EC9 l\xE0 y\xEAu c\u1EA7u ch\u1ECDn c\u01A1 s\u1EDF. Quy\u1EC1n truy c\u1EADp \u0111\u01B0\u1EE3c ki\u1EC3m tra t\u1EEB HotelMembership.",
      mistake: "N\u1EBFu giao di\u1EC7n \u0111\u1ED5i ph\xF2ng sang \u0110ang \u1EDF tr\u01B0\u1EDBc khi server x\xE1c nh\u1EADn, hai l\u1EC5 t\xE2n c\xF3 th\u1EC3 th\u1EA5y k\u1EBFt qu\u1EA3 sai. V\u1EDBi l\u1ED7i 409, t\u1EA3i l\u1EA1i d\u1EEF li\u1EC7u ph\xF2ng v\xE0 th\xF4ng b\xE1o xung \u0111\u1ED9t.",
      exercise: "T\xECm n\u01A1i API chuy\u1EC3n l\u1ED7i nghi\u1EC7p v\u1EE5 th\xE0nh HTTP status. Gi\u1EA3i th\xEDch s\u1EF1 kh\xE1c nhau gi\u1EEFa 400, 401, 403 v\xE0 409.",
      question: "M\u1ED9t request c\xF3 hotelId h\u1EE3p l\u1EC7 nh\u01B0ng ng\u01B0\u1EDDi d\xF9ng kh\xF4ng thu\u1ED9c c\u01A1 s\u1EDF \u0111\xF3 s\u1EBD nh\u1EADn g\xEC?",
      answers: [
        "403, v\xEC thi\u1EBFu quy\u1EC1n t\u1EA1i c\u01A1 s\u1EDF",
        "200, v\xEC hotelId t\u1ED3n t\u1EA1i",
        "401, trong m\u1ECDi tr\u01B0\u1EDDng h\u1EE3p"
      ],
      correct: 0,
      feedback: "Phi\xEAn \u0111\u0103ng nh\u1EADp h\u1EE3p l\u1EC7 ch\u1EC9 x\xE1c \u0111\u1ECBnh danh t\xEDnh. authorize ki\u1EC3m tra membership v\xE0 tr\u1EA3 403 khi thi\u1EBFu quy\u1EC1n t\u1EA1i kh\xE1ch s\u1EA1n."
    },
    {
      title: "Ki\u1EBFn tr\xFAc h\u1EC7 th\u1ED1ng",
      subtitle: "M\u1ED7i l\u1EDBp gi\u1EEF m\u1ED9t tr\xE1ch nhi\u1EC7m",
      kind: "architecture",
      source: "src/server/services.ts",
      intuition: "M\u1ED9t ca nh\u1EADn ph\xF2ng g\u1ED3m nhi\u1EC1u vi\u1EC7c. N\xFAt b\u1EA5m lo t\u01B0\u01A1ng t\xE1c, API ki\u1EC3m tra \u0111\u1EA7u v\xE0o, service ph\u1ED1i h\u1EE3p nghi\u1EC7p v\u1EE5, Pricing Engine t\xEDnh gi\xE1 v\xE0 repository giao ti\u1EBFp v\u1EDBi database.",
      why: "Khi \u0111\u1ED5i \xE2n h\u1EA1n t\u1EEB 10 sang 15 ph\xFAt, ta mu\u1ED1n quy t\u1EAFc m\u1EDBi c\xF3 m\u1ED9t n\u01A1i x\u1EED l\xFD. T\xE1ch tr\xE1ch nhi\u1EC7m gi\xFAp t\xECm \u0111\xFAng n\u01A1i s\u1EEDa, th\u1EED nghi\u1EC7m \u0111\u1ED9c l\u1EADp v\xE0 tr\xE1nh l\u1EB7p logic trong nhi\u1EC1u m\xE0n h\xECnh.",
      mechanism: "\u1EE8ng d\u1EE5ng l\xE0 modular monolith, ch\u1EA1y trong m\u1ED9t ti\u1EBFn tr\xECnh Next.js, t\u1ED5 ch\u1EE9c theo ranh gi\u1EDBi nghi\u1EC7p v\u1EE5. SOLID \u0111\u01B0\u1EE3c \xE1p d\u1EE5ng \u1EDF m\u1EE9c c\u1EA7n thi\u1EBFt. Pricing Engine nh\u1EADn d\u1EEF li\u1EC7u gi\xE1 thay v\xEC \u0111\u1ECDc UI ho\u1EB7c database. Service nh\u1EADn context \u0111\xE3 \u0111\u01B0\u1EE3c x\xE1c th\u1EF1c. Repository ch\u1EE9a query c\xF3 ph\u1EA1m vi tenant. Next.js App Router k\u1EBFt h\u1EE3p controller v\xE0 view theo c\u01A1 ch\u1EBF ri\xEAng, n\xEAn MVC l\xE0 c\xE1ch so s\xE1nh tr\xE1ch nhi\u1EC7m ch\u1EE9 kh\xF4ng ph\u1EA3i c\u1EA5u tr\xFAc th\u01B0 m\u1EE5c b\u1EAFt bu\u1ED9c.",
      example: "B\u1EA5m c\xE1c l\u1EDBp \u0111\u1EC3 xem m\xE3 th\u1EADt. checkIn g\u1ECDi snapshotFor \u0111\u1EC3 l\u1EA5y gi\xE1 h\u1EE3p l\u1EC7. calculatePrice c\xF3 th\u1EC3 ch\u1EA1y trong Vitest v\xE0 kh\xF3a h\u1ECDc m\xE0 kh\xF4ng kh\u1EDFi \u0111\u1ED9ng React ho\u1EB7c PostgreSQL.",
      mistake: "M\u1ED9t h\xE0m ti\u1EC7n \xEDch nh\u1EADn hotelId t\xF9y \xFD t\u1EEB tr\xECnh duy\u1EC7t m\xE0 b\u1ECF qua authorize ph\xE1 v\u1EE1 ranh gi\u1EDBi b\u1EA3o m\u1EADt. D\u1ED3n to\xE0n b\u1ED9 SQL v\xE0 t\xEDnh ti\u1EC1n v\xE0o component l\xE0m thay \u0111\u1ED5i kh\xF3 ki\u1EC3m ch\u1EE9ng.",
      exercise: "Theo d\xF5i \u0111\u01B0\u1EDDng \u0111i t\u1EEB StayDialog \u0111\u1EBFn checkIn r\u1ED3i lockRoom. Ch\u1EC9 ra d\u1EEF li\u1EC7u v\xE0o v\xE0 k\u1EBFt qu\u1EA3 c\u1EE7a t\u1EEBng b\u01B0\u1EDBc.",
      question: "V\xEC sao d\xF9ng modular monolith cho h\u1EC7 th\u1ED1ng n\xE0y?",
      answers: [
        "Tri\u1EC3n khai v\xE0 transaction \u0111\u01A1n gi\u1EA3n, v\u1EABn c\xF3 ranh gi\u1EDBi m\xE3 r\xF5 r\xE0ng",
        "M\u1ED7i module ph\u1EA3i c\xF3 m\u1ED9t database ri\xEAng",
        "\u0110\u1EC3 kh\xF4ng c\u1EA7n ki\u1EC3m tra quy\u1EC1n \u1EDF backend"
      ],
      correct: 0,
      feedback: "C\xE1c nghi\u1EC7p v\u1EE5 d\xF9ng chung transaction PostgreSQL v\xE0 m\u1ED9t l\u1EA7n tri\u1EC3n khai. T\xE1ch d\u1ECBch v\u1EE5 m\u1EA1ng ch\u1EC9 c\u1EA7n khi quy m\xF4 v\xE0 v\u1EADn h\xE0nh th\u1EF1c s\u1EF1 \u0111\xF2i h\u1ECFi."
    },
    {
      title: "C\u01A1 s\u1EDF d\u1EEF li\u1EC7u quan h\u1EC7",
      subtitle: "Nh\xECn th\u1EA5y c\xE1c kh\xF3a v\xE0 quan h\u1EC7 th\u1EADt",
      kind: "database",
      source: "prisma/schema.prisma",
      intuition: "Room m\xF4 t\u1EA3 ph\xF2ng v\u1EADt l\xFD. Stay m\xF4 t\u1EA3 m\u1ED9t l\u1EA7n kh\xE1ch d\xF9ng ph\xF2ng. M\u1ED9t ph\xF2ng c\xF3 nhi\u1EC1u l\u01B0\u1EE3t \u1EDF trong l\u1ECBch s\u1EED. StayGuest n\u1ED1i m\u1ED9t l\u01B0\u1EE3t \u1EDF v\u1EDBi nhi\u1EC1u kh\xE1ch, \u0111\u1ED3ng th\u1EDDi m\u1ED9t kh\xE1ch c\xF3 th\u1EC3 quay l\u1EA1i nhi\u1EC1u l\u1EA7n.",
      why: "T\xE1ch c\xE1c s\u1EF1 ki\u1EC7n kh\u1ECFi danh m\u1EE5c gi\xFAp \u0111\u1ED5i t\xEAn ph\xF2ng, tra l\u1ECBch s\u1EED v\xE0 tr\xE1nh ghi l\u1EA1i to\xE0n b\u1ED9 kh\xE1ch s\u1EA1n trong m\u1ED7i b\u1EA3n ghi. H\xF3a \u0111\u01A1n v\xE0 snapshot ch\u1EE7 \u0111\u1ED9ng l\u01B0u gi\xE1 tr\u1ECB l\u1ECBch s\u1EED \u0111\u1EC3 b\u1EA3o v\u1EC7 \xFD ngh\u0129a c\u1EE7a giao d\u1ECBch.",
      mechanism: "Primary key x\xE1c \u0111\u1ECBnh m\u1ED9t h\xE0ng. Foreign key b\u1EA3o \u0111\u1EA3m h\xE0ng li\xEAn quan t\u1ED3n t\u1EA1i. Unique constraint gi\u1EDBi h\u1EA1n tr\xF9ng l\u1EB7p. 1NF gi\u1EEF gi\xE1 tr\u1ECB nguy\xEAn t\u1EED, 2NF tr\xE1nh ph\u1EE5 thu\u1ED9c m\u1ED9t ph\u1EA7n kh\xF3a gh\xE9p, 3NF tr\xE1nh ph\u1EE5 thu\u1ED9c b\u1EAFc c\u1EA7u. JOIN k\u1EBFt h\u1EE3p h\xE0ng qua kh\xF3a. Index t\u0103ng t\u1ED1c l\u1ECDc v\xE0 c\xF3 chi ph\xED khi ghi. Prisma chuy\u1EC3n query c\xF3 ki\u1EC3u TypeScript th\xE0nh SQL. Migration l\u01B0u l\u1ECBch s\u1EED thay \u0111\u1ED5i schema.",
      example: "Ch\u1ECDn m\u1ED9t b\u1EA3ng trong ERD \u0111\u1EC3 xem \u0111\u1ECBnh ngh\u0129a Prisma th\u1EADt. B\u1EADt JOIN \u1EDF m\xF4 ph\u1ECFng ph\xF2ng 207 \u0111\u1EC3 gh\xE9p Room, Stay, StayGuest, Customer v\xE0 Invoice. Snapshot JSON l\xE0 d\u1EEF li\u1EC7u b\u1EA5t bi\u1EBFn c\u1EE7a giao d\u1ECBch, c\xF3 ch\u1EE7 \u0111\xEDch kh\xE1c v\u1EDBi d\u1EEF li\u1EC7u danh m\u1EE5c.",
      mistake: "N\u1EBFu t\xE1ch ki\u1EC3m tra ph\xF2ng tr\u1ED1ng v\xE0 ghi l\u01B0\u1EE3t \u1EDF th\xE0nh hai thao t\xE1c \u0111\u1ED9c l\u1EADp, k\u1EBFt qu\u1EA3 ki\u1EC3m tra c\xF3 th\u1EC3 l\u1ED7i th\u1EDDi tr\u01B0\u1EDBc khi ghi. M\u1ED9t foreign key ch\u1EC9 theo id c\u0169ng kh\xF4ng ng\u0103n n\u1ED1i b\u1EA3n ghi c\u1EE7a hai tenant.",
      exercise: "T\xECm kh\xF3a gh\xE9p [id, hotelId] v\xE0 gi\u1EA3i th\xEDch c\xE1ch quan h\u1EC7 Stay \u2192 Room s\u1EED d\u1EE5ng n\xF3. So s\xE1nh FK v\u1EDBi index m\u1ED9t c\xE1ch \u0111\u1ED9c l\u1EADp.",
      question: "Quan h\u1EC7 Customer v\u1EDBi Stay l\xE0 g\xEC?",
      answers: [
        "Nhi\u1EC1u\u2013nhi\u1EC1u qua StayGuest",
        "M\u1ED9t\u2013m\u1ED9t",
        "M\u1ED7i Customer ch\u1EC9 c\xF3 m\u1ED9t Stay"
      ],
      correct: 0,
      feedback: "StayGuest bi\u1EC3u di\u1EC5n nhi\u1EC1u kh\xE1ch trong m\u1ED9t l\u01B0\u1EE3t v\xE0 nhi\u1EC1u l\u01B0\u1EE3t cho m\u1ED9t kh\xE1ch. Thu\u1ED9c t\xEDnh primary x\xE1c \u0111\u1ECBnh kh\xE1ch ch\xEDnh."
    },
    {
      title: "Ki\u1EBFn tr\xFAc nhi\u1EC1u kh\xE1ch s\u1EA1n",
      subtitle: "M\u1ED9t h\u1EC7 th\u1ED1ng, quy\u1EC1n truy c\u1EADp theo c\u01A1 s\u1EDF",
      kind: "tenant",
      source: "src/server/security.ts",
      intuition: "Hai kh\xE1ch s\u1EA1n c\xF9ng c\xF3 ph\xF2ng t\xEAn 207. T\xEAn ph\xF2ng gi\u1ED1ng nhau kh\xF4ng c\xF3 ngh\u0129a \u0111\xF3 l\xE0 c\xF9ng m\u1ED9t ph\xF2ng. hotelId x\xE1c \u0111\u1ECBnh ph\u1EA1m vi m\xE0 m\u1ED7i truy v\u1EA5n v\xE0 quan h\u1EC7 \u0111\u01B0\u1EE3c ph\xE9p \u0111i qua.",
      why: "D\xF9ng chung \u1EE9ng d\u1EE5ng gi\xFAp tri\u1EC3n khai t\u1EADp trung. C\xE1ch ly d\u1EEF li\u1EC7u b\u1EA3o v\u1EC7 th\xF4ng tin kh\xE1ch, nh\xE2n vi\xEAn v\xE0 doanh thu c\u1EE7a t\u1EEBng c\u01A1 s\u1EDF.",
      mechanism: "User l\xE0 danh t\xEDnh to\xE0n h\u1EC7 th\u1ED1ng. HotelMembership n\u1ED1i User v\u1EDBi Hotel v\xE0 gi\u1EEF role, permissions, active. authorize ki\u1EC3m tra phi\xEAn v\xE0 membership tr\u01B0\u1EDBc nghi\u1EC7p v\u1EE5. Repository nh\u1EADn tenant \u0111\xE3 x\xE1c th\u1EF1c. FK gh\xE9p ng\u0103n n\u1ED1i d\u1EEF li\u1EC7u sai c\u01A1 s\u1EDF ngay trong database. \u0110\xE2y l\xE0 m\xF4 h\xECnh shared database, shared schema v\u1EDBi ph\u1EA1m vi tenant \u0111\u01B0\u1EE3c th\u1EF1c thi trong \u1EE9ng d\u1EE5ng v\xE0 r\xE0ng bu\u1ED9c quan h\u1EC7.",
      example: "Chuy\u1EC3n c\xF4ng t\u1EAFc ph\u1EA1m vi tenant \u0111\u1EC3 xem m\u1ED9t query thi\u1EBFu \u0111i\u1EC1u ki\u1EC7n c\xF3 th\u1EC3 tr\u1EA3 c\u1EA3 d\u1EEF li\u1EC7u kh\xE1ch s\u1EA1n B. B\u1EADt ki\u1EC3m tra quy\u1EC1n \u0111\u1EC3 th\u1EA5y request gi\u1EA3 m\u1EA1o b\u1ECB ch\u1EB7n tr\u01B0\u1EDBc khi \u0111\u1ECDc h\xE0ng.",
      mistake: "\u1EA8n c\u01A1 s\u1EDF B trong dropdown ch\u1EC9 c\u1EA3i thi\u1EC7n giao di\u1EC7n. Ng\u01B0\u1EDDi d\xF9ng v\u1EABn c\xF3 th\u1EC3 t\u1EF1 s\u1EEDa URL. M\u1ED7i API ph\u1EA3i ki\u1EC3m tra hotelId v\xE0 quy\u1EC1n ri\xEAng.",
      exercise: "Vi\u1EBFt \u0111i\u1EC1u ki\u1EC7n truy v\u1EA5n t\xECm Customer theo t\xEAn t\u1EA1i kh\xE1ch s\u1EA1n A. Sau \u0111\xF3 gi\u1EA3i th\xEDch v\xEC sao ki\u1EC3m tra membership v\u1EABn c\u1EA7n thi\u1EBFt.",
      question: "Client g\u1EEDi roomId c\u1EE7a kh\xE1ch s\u1EA1n B khi \u0111ang \u1EDF A. L\u1EDBp n\xE0o c\u1EA7n b\u1EA3o v\u1EC7?",
      answers: [
        "API, repository v\xE0 kh\xF3a ngo\u1EA1i \u0111\u1EC1u g\xF3p ph\u1EA7n",
        "Ch\u1EC9 dropdown ch\u1ECDn ph\xF2ng",
        "Ch\u1EC9 CSS \u1EA9n n\xFAt"
      ],
      correct: 0,
      feedback: "Quy\u1EC1n truy c\u1EADp, ph\u1EA1m vi truy v\u1EA5n v\xE0 t\xEDnh to\xE0n v\u1EB9n quan h\u1EC7 gi\u1EA3i quy\u1EBFt c\xE1c ph\u1EA7n kh\xE1c nhau c\u1EE7a c\xF9ng ranh gi\u1EDBi d\u1EEF li\u1EC7u."
    },
    {
      title: "K\u1EF9 thu\u1EADt frontend",
      subtitle: "State, component v\xE0 ph\u1EA3n h\u1ED3i c\u1EE7a giao di\u1EC7n",
      kind: "frontend",
      source: "src/components/stay-dialog.tsx",
      intuition: "Ch\u1ECDn ph\xF2ng \u0111\u1EB7t state room trong HotelApp. React render StayDialog t\u1EEB state \u0111\xF3. Thay g\xF3i gi\xE1 \u0111\u1EB7t state planId, r\u1ED3i t\u1EA3i l\u1EA1i quote t\u1EEB server. M\xE0n h\xECnh ph\u1EA3n \xE1nh d\u1EEF li\u1EC7u m\u1EDBi m\xE0 kh\xF4ng t\u1EA3i l\u1EA1i c\u1EA3 trang.",
      why: "Component chia m\xE0n h\xECnh th\xE0nh ph\u1EA7n d\u1EC5 hi\u1EC3u. Props truy\u1EC1n d\u1EEF li\u1EC7u xu\u1ED1ng. State gi\u1EEF l\u1EF1a ch\u1ECDn thay \u0111\u1ED5i theo t\u01B0\u01A1ng t\xE1c. Hooks li\xEAn k\u1EBFt v\xF2ng \u0111\u1EDDi component v\u1EDBi t\u1EA3i d\u1EEF li\u1EC7u v\xE0 \u0111\u1ED3ng h\u1ED3.",
      mechanism: "page.tsx l\xE0 Server Component ki\u1EC3m tra phi\xEAn. HotelApp v\xE0 c\xE1c form l\xE0 Client Components v\xEC c\u1EA7n s\u1EF1 ki\u1EC7n v\xE0 state. useEffect t\u1EA3i config v\xE0 dashboard, d\u1ECDn interval khi component thay \u0111\u1ED5i. Form validate \u1EDF tr\xECnh duy\u1EC7t \u0111\u1EC3 ph\u1EA3n h\u1ED3i s\u1EDBm, sau \u0111\xF3 Zod validate l\u1EA1i \u1EDF server. Loading, error v\xE0 disabled ng\u0103n thao t\xE1c thi\u1EBFu th\xF4ng tin. Responsive CSS \u0111\u1ED5i b\u1ED1 c\u1EE5c theo chi\u1EC1u r\u1ED9ng.",
      example: "B\u1EA5m t\u1EEBng node c\xE2y component. Trong StayDialog, theo d\xF5i submit \u2192 api \u2192 run \u2192 refresh \u2192 render. Quote ch\u1EC9 l\xE0 xem tr\u01B0\u1EDBc. Gi\xE1 ch\u1ED1t \u0111\u01B0\u1EE3c server t\xEDnh khi x\xE1c nh\u1EADn tr\u1EA3 ph\xF2ng.",
      mistake: "N\u1EBFu d\xF9ng gi\xE1 t\u1EEB field tr\xECnh duy\u1EC7t l\xE0m t\u1ED5ng h\xF3a \u0111\u01A1n \u0111\xE1ng tin c\u1EADy, ng\u01B0\u1EDDi d\xF9ng c\xF3 th\u1EC3 s\u1EEDa request. N\u1EBFu effect kh\xF4ng d\u1ECDn timer, c\xE1c l\u1EA7n chuy\u1EC3n c\u01A1 s\u1EDF c\xF3 th\u1EC3 gi\u1EEF nhi\u1EC1u interval.",
      exercise: "T\xECm dependency array c\u1EE7a effect t\u1EA3i quote. Thay \u0111\u1ED5i g\xF3i ho\u1EB7c lo\u1EA1i thu\xEA s\u1EBD t\xE1c \u0111\u1ED9ng ra sao?",
      question: "Thay state planId l\xE0m g\xEC?",
      answers: [
        "React render l\u1EA1i v\xE0 effect t\u1EA3i quote theo dependency",
        "T\u1EF1 s\u1EEDa gi\xE1 trong PostgreSQL",
        "T\u1EF1 ho\xE0n t\u1EA5t nh\u1EADn ph\xF2ng"
      ],
      correct: 0,
      feedback: "State thay \u0111\u1ED5i l\xE0 th\xF4ng tin giao di\u1EC7n. Ch\u1EC9 request ghi nghi\u1EC7p v\u1EE5 \u0111\xE3 x\xE1c nh\u1EADn m\u1EDBi t\u1EA1o l\u01B0\u1EE3t \u1EDF trong database."
    },
    {
      title: "K\u1EF9 thu\u1EADt backend",
      subtitle: "Ki\u1EC3m tra, \u0111i\u1EC1u ph\u1ED1i v\xE0 tr\u1EA3 k\u1EBFt qu\u1EA3",
      kind: "flow",
      source: "src/server/api.ts",
      intuition: "API gi\u1ED1ng b\xE0n ti\u1EBFp nh\u1EADn y\xEAu c\u1EA7u. N\xF3 c\u1EA7n bi\u1EBFt ai g\u1EEDi, ng\u01B0\u1EDDi \u0111\xF3 c\xF3 quy\u1EC1n g\xEC v\xE0 d\u1EEF li\u1EC7u c\xF3 \u0111\u1EE7 \u0111\u1EC3 x\u1EED l\xFD. Service sau \u0111\xF3 th\u1EF1c hi\u1EC7n m\u1ED9t c\xF4ng vi\u1EC7c c\xF3 \xFD ngh\u0129a nghi\u1EC7p v\u1EE5.",
      why: "C\xE1c client c\xF3 th\u1EC3 g\u1EEDi payload sai, g\u1EEDi l\u1EB7p ho\u1EB7c g\u1EEDi \u0111\u1EBFn sai c\u01A1 s\u1EDF. Backend t\u1EA1o m\u1ED9t \u0111i\u1EC3m x\xE1c th\u1EF1c nh\u1EA5t qu\xE1n tr\u01B0\u1EDBc khi thay \u0111\u1ED5i d\u1EEF li\u1EC7u.",
      mechanism: "Route Handler chuy\u1EC3n Request v\xE0o handle. checkOrigin x\u1EED l\xFD ngu\u1ED3n ghi v\xE0 content type. currentUser tra phi\xEAn. authorize ki\u1EC3m tra membership v\xE0 permission. Zod parse payload th\xE0nh d\u1EEF li\u1EC7u c\xF3 ki\u1EC3u. Service t\u1EA1o transaction. Repository th\u1EF1c hi\u1EC7n truy v\u1EA5n. JSON response ch\u1EC9 ch\u1EE9a d\u1EEF li\u1EC7u c\u1EA7n thi\u1EBFt. M\xE3 l\u1ED7i c\xF3 \xFD ngh\u0129a gi\xFAp client ch\u1ECDn t\u1EA3i l\u1EA1i, s\u1EEDa form ho\u1EB7c \u0111\u0103ng nh\u1EADp.",
      example: "Request inspector cho th\u1EA5y nh\u1EADn ph\xF2ng v\xE0 tr\u1EA3 ph\xF2ng d\xF9ng Idempotency-Key. Khi nh\u1EADn l\u1ED7i m\u1EA1ng sau khi \u0111\xE3 ghi, client c\xF3 th\u1EC3 g\u1EEDi l\u1EA1i c\xF9ng key v\xE0 n\u1ED9i dung \u0111\u1EC3 nh\u1EADn k\u1EBFt qu\u1EA3 \u0111\xE3 l\u01B0u. Key d\xF9ng cho n\u1ED9i dung kh\xE1c tr\u1EA3 409.",
      mistake: "Ghi m\u1ED9t ph\u1EA7n transaction r\u1ED3i tr\u1EA3 l\u1ED7i s\u1EBD l\xE0m tr\u1EA1ng th\xE1i ph\xF2ng v\xE0 h\xF3a \u0111\u01A1n l\u1EC7ch nhau. Ghi raw payload v\xE0o log c\xF3 th\u1EC3 l\xE0m l\u1ED9 CCCD.",
      exercise: "T\xECm catch cu\u1ED1i handle v\xE0 c\xE1ch ZodError \u0111\u01B0\u1EE3c chuy\u1EC3n th\xE0nh 400. Theo d\xF5i c\xE1ch AppError 409 \u0111\u1EBFn giao di\u1EC7n.",
      question: "Request h\u1EE3p l\u1EC7 v\u1EC1 JSON nh\u01B0ng ph\xF2ng \u0111\xE3 c\xF3 kh\xE1ch n\xEAn d\xF9ng l\u1ED7i n\xE0o?",
      answers: [
        "409 Conflict",
        "200 OK v\u1EDBi h\xF3a \u0111\u01A1n r\u1ED7ng",
        "404 trong m\u1ECDi tr\u01B0\u1EDDng h\u1EE3p"
      ],
      correct: 0,
      feedback: "409 di\u1EC5n t\u1EA3 xung \u0111\u1ED9t v\u1EDBi tr\u1EA1ng th\xE1i hi\u1EC7n t\u1EA1i, cho ph\xE9p l\u1EC5 t\xE2n t\u1EA3i l\u1EA1i v\xE0 ch\u1ECDn ph\xF2ng kh\xE1c."
    },
    {
      title: "Pricing Engine",
      subtitle: "T\xEDnh ti\u1EC1n t\u1EEBng b\u01B0\u1EDBc tr\xEAn timeline",
      kind: "pricing",
      source: "src/domain/pricing/engine.ts",
      intuition: "Kh\xE1ch thu\xEA gi\u1EDD tr\u1EA3 ti\u1EC1n gi\u1EDD \u0111\u1EA7u c\u1ED1 \u0111\u1ECBnh. M\u1ED7i gi\u1EDD ti\u1EBFp theo ch\u1EC9 ph\xE1t sinh sau khi v\u01B0\u1EE3t \xE2n h\u1EA1n \u1EDF ranh gi\u1EDBi. Thu\xEA ng\xE0y ho\u1EB7c \u0111\xEAm c\xF3 m\u1ED9t m\u1ED1c h\u1EA1n tr\u1EA3 v\xE0 t\xEDnh ph\u1EA7n qu\xE1 h\u1EA1n t\u1EEB m\u1ED1c \u0111\xF3.",
      why: "M\u1ED9t quy t\u1EAFc t\xEDnh ti\u1EC1n ph\u1EA3i cho c\xF9ng k\u1EBFt qu\u1EA3 \u1EDF b\xE1o gi\xE1, tr\u1EA3 ph\xF2ng v\xE0 ki\u1EC3m th\u1EED. Module \u0111\u1ED9c l\u1EADp nh\u1EADn snapshot gi\xFAp gi\xE1 l\u1ECBch s\u1EED kh\xF4ng ph\u1EE5 thu\u1ED9c c\u1EA5u h\xECnh m\u1EDBi.",
      mechanism: "elapsedMinutes l\xE0 floor c\u1EE7a ch\xEAnh l\u1EC7ch milliseconds chia 60.000. V\u1EDBi thu\xEA gi\u1EDD, billableHours=max(1,ceil((elapsedMinutes\u2212grace)/60)). V\u1EDBi ng\xE0y ho\u1EB7c \u0111\xEAm, overdueMinutes l\u1EA5y t\u1EEB deadline v\xE0 overtimeHours=max(0,ceil((overdueMinutes\u2212grace)/60)). Ti\u1EC1n d\xF9ng s\u1ED1 nguy\xEAn. Temporal t\xEDnh ng\xE0y l\u1ECBch trong m\xFAi gi\u1EDD c\u1EE7a kh\xE1ch s\u1EA1n. Gi\xE1 tr\u1ECB Date \u0111\u01B0\u1EE3c l\u01B0u UTC.",
      example: "\u0110\u1EB7t nh\u1EADn ph\xF2ng 08:00, tr\u1EA3 09:10 r\u1ED3i 09:11. So s\xE1nh billableHours v\xE0 hourlyFee. Chuy\u1EC3n sang qua \u0111\xEAm, \u0111\u1EB7t tr\u1EA3 12:30 v\xE0 12:31 ng\xE0y ti\u1EBFp theo \u0111\u1EC3 quan s\xE1t overtimeFee.",
      mistake: "Math.round l\xE0m 10 ph\xFAt 31 gi\xE2y tr\u1EDF th\xE0nh 11 ph\xFAt tr\u01B0\u1EDBc quy \u0111\u1ECBnh. C\u1ED9ng 24 gi\u1EDD cho thu\xEA \u0111\xEAm s\u1EBD b\u1ECF qua m\u1ED1c 12:00 c\u1EE7a ng\xE0y l\u1ECBch k\u1EBF ti\u1EBFp. Nh\u1EA7m gi\xE1 gi\u1EDD sau v\u1EDBi gi\xE1 ph\u1EE5 thu l\xE0m P04 t\xEDnh sai.",
      exercise: "T\u1EA1o snapshot Qu\u1EA1t v\xE0 t\xEDnh t\u1ED5ng cho 2 gi\u1EDD 11 ph\xFAt. Sau \u0111\xF3 \u0111\u1ED5i gi\xE1 hi\u1EC7n t\u1EA1i v\xE0 ch\u1EE9ng minh snapshot c\u0169 v\u1EABn gi\u1EEF k\u1EBFt qu\u1EA3.",
      question: "L\u1EA1nh t\u1EEB 08:00 \u0111\u1EBFn 09:10:59 c\xF3 gi\xE1 bao nhi\xEAu?",
      answers: ["60.000 \u0111\u1ED3ng", "80.000 \u0111\u1ED3ng", "70.000 \u0111\u1ED3ng"],
      correct: 0,
      feedback: "Th\u1EDDi gian \u0111\u01B0\u1EE3c chu\u1EA9n h\xF3a xu\u1ED1ng ph\xFAt ho\xE0n t\u1EA5t, n\xEAn v\u1EABn l\xE0 70 ph\xFAt. Gi\u1EDD th\u1EE9 hai ch\u1EC9 t\xEDnh t\u1EEB ph\xFAt 71."
    },
    {
      title: "Transaction & concurrency",
      subtitle: "Hai l\u1EC5 t\xE2n c\xF9ng ch\u1ECDn ph\xF2ng 207",
      kind: "concurrency",
      source: "src/server/services.ts",
      intuition: "Hai l\u1EC5 t\xE2n c\xF3 th\u1EC3 c\xF9ng nh\xECn th\u1EA5y ph\xF2ng tr\u1ED1ng. Database ph\u1EA3i quy\u1EBFt \u0111\u1ECBnh thao t\xE1c n\xE0o \u0111\u01B0\u1EE3c ghi tr\u01B0\u1EDBc. L\u1EA7n th\u1EE9 hai \u0111\u1ECDc l\u1EA1i tr\u1EA1ng th\xE1i sau khi gi\xE0nh \u0111\u01B0\u1EE3c kh\xF3a v\xE0 nh\u1EADn xung \u0111\u1ED9t.",
      why: "M\u1ED9t \u1EE9ng d\u1EE5ng nhi\u1EC1u ng\u01B0\u1EDDi d\xF9ng c\u1EA7n b\u1EA3o v\u1EC7 tr\u1EA1ng th\xE1i c\u1EA3 khi request ch\u1EA1y ch\u1ED3ng nhau, timeout ho\u1EB7c \u0111\u01B0\u1EE3c g\u1EEDi l\u1EA1i.",
      mechanism: "Transaction gom c\xE1c thay \u0111\u1ED5i th\xE0nh m\u1ED9t \u0111\u01A1n v\u1ECB ACID. Atomicity cho to\xE0n b\u1ED9 ho\u1EB7c rollback. Consistency gi\u1EEF r\xE0ng bu\u1ED9c. Isolation ki\u1EC3m so\xE1t giao thoa. Durability gi\u1EEF d\u1EEF li\u1EC7u \u0111\xE3 commit. FOR UPDATE kh\xF3a h\xE0ng Room trong su\u1ED1t transaction. Partial unique index tr\xEAn Stay \u0111ang ACTIVE l\xE0 r\xE0ng bu\u1ED9c cu\u1ED1i. Tr\u1EA3 ph\xF2ng kh\xF3a Stay, t\u1EA1o Invoice c\xF3 stayId unique v\xE0 ghi Payment trong c\xF9ng transaction. Advisory lock theo idempotency key tu\u1EA7n t\u1EF1 h\xF3a c\xE1c l\u1EA7n th\u1EED l\u1EA1i.",
      example: "Ch\u1EA1y m\xF4 ph\u1ECFng c\xF3 v\xE0 thi\u1EBFu kh\xF3a. Ch\u1EBF \u0111\u1ED9 thi\u1EBFu kh\xF3a minh h\u1ECDa l\u1ED7i \u1EDF c\u1EA5p \u1EE9ng d\u1EE5ng n\u1EBFu b\u1ECF c\u1EA3 r\xE0ng bu\u1ED9c database. Ch\u1EBF \u0111\u1ED9 c\xF3 kh\xF3a theo \u0111\xFAng th\u1EE9 t\u1EF1 \u0111\u1ECDc/ghi m\xE0 service \u0111ang d\xF9ng.",
      mistake: "N\xFAt b\u1ECB disable ch\u1EC9 b\u1EA3o v\u1EC7 m\u1ED9t tab. Unique key h\xF3a \u0111\u01A1n v\xE0 kh\xF3a database m\u1EDBi ph\u1ED1i h\u1EE3p \u0111\u01B0\u1EE3c nhi\u1EC1u tab, m\xE1y l\u1EC5 t\xE2n v\xE0 ti\u1EBFn tr\xECnh server.",
      exercise: "T\xECm b\xE0i integration test d\xF9ng Promise.allSettled cho hai l\u1EA7n nh\u1EADn ph\xF2ng. Gi\u1EA3i th\xEDch t\u1EA1i sao ch\u1EC9 m\u1ED9t promise \u0111\u01B0\u1EE3c fulfilled.",
      question: "L\u1ED7i ghi Payment \u1EDF gi\u1EEFa checkout n\xEAn d\u1EABn \u0111\u1EBFn \u0111i\u1EC1u g\xEC?",
      answers: [
        "Rollback l\u01B0\u1EE3t \u1EDF, h\xF3a \u0111\u01A1n v\xE0 tr\u1EA1ng th\xE1i ph\xF2ng",
        "Gi\u1EEF h\xF3a \u0111\u01A1n nh\u01B0ng gi\u1EA3i ph\xF3ng ph\xF2ng",
        "Ch\u1EC9 x\xF3a th\xF4ng b\xE1o l\u1ED7i"
      ],
      correct: 0,
      feedback: "Transaction b\u1EA3o v\u1EC7 c\u1EA3 t\u1EADp thay \u0111\u1ED5i. Kh\xF4ng c\xF3 checkout ho\xE0n t\u1EA5t m\u1ED9t ph\u1EA7n khi payment ch\u01B0a \u0111\u01B0\u1EE3c ghi theo quy tr\xECnh."
    },
    {
      title: "X\xE1c th\u1EF1c & b\u1EA3o m\u1EADt",
      subtitle: "Theo d\u1EA5u m\u1ED9t request \u0111\u01B0\u1EE3c b\u1EA3o v\u1EC7",
      kind: "security",
      source: "src/server/security.ts",
      intuition: "\u0110\u0103ng nh\u1EADp tr\u1EA3 l\u1EDDi B\u1EA1n l\xE0 ai. Ph\xE2n quy\u1EC1n tr\u1EA3 l\u1EDDi B\u1EA1n \u0111\u01B0\u1EE3c l\xE0m g\xEC t\u1EA1i c\u01A1 s\u1EDF n\xE0y. Hai c\xE2u h\u1ECFi di\u1EC5n ra \u1EDF nh\u1EEFng b\u01B0\u1EDBc kh\xE1c nhau.",
      why: "Ph\xF2ng, kh\xE1ch v\xE0 doanh thu l\xE0 d\u1EEF li\u1EC7u c\xF3 quy\u1EC1n truy c\u1EADp kh\xE1c nhau. Th\xF4ng tin gi\u1EA5y t\u1EDD c\u1EA7n h\u1EA1n ch\u1EBF c\u1EA3 trong giao di\u1EC7n, log v\xE0 xu\u1EA5t d\u1EEF li\u1EC7u.",
      mechanism: "Argon2id b\u0103m m\u1EADt kh\u1EA9u c\xF3 salt. Session token ng\u1EABu nhi\xEAn n\u1EB1m trong cookie HttpOnly, database l\u01B0u digest. Cookie Secure d\xF9ng v\u1EDBi HTTPS, SameSite v\xE0 ki\u1EC3m tra Origin b\u1EA3o v\u1EC7 request ghi kh\u1ECFi CSRF. SQL tham s\u1ED1 h\xF3a gi\u1EEF d\u1EEF li\u1EC7u t\xE1ch kh\u1ECFi c\xE2u l\u1EC7nh. React escape v\u0103n b\u1EA3n h\u1EA1n ch\u1EBF XSS. AES-256-GCM m\xE3 h\xF3a PII v\xE0 HMAC t\u1EA1o ch\u1EC9 m\u1EE5c tra c\u1EE9u ch\xEDnh x\xE1c. Rate limit d\xF9ng database \u0111\u1EC3 chia s\u1EBB b\u1ED9 \u0111\u1EBFm gi\u1EEFa c\xE1c ti\u1EBFn tr\xECnh.",
      example: "Th\u1EED c\xE1c c\xF4ng t\u1EAFc phi\xEAn, membership v\xE0 quy\u1EC1n xem gi\u1EA5y t\u1EDD. Request b\u1ECB d\u1EEBng t\u1EA1i \u0111i\u1EC1u ki\u1EC7n th\u1EA5t b\u1EA1i \u0111\u1EA7u ti\xEAn. M\u1ED7i l\u1EA7n xem \u0111\u1EA7y \u0111\u1EE7 gi\u1EA5y t\u1EDD \u0111\u01B0\u1EE3c ghi h\xE0nh \u0111\u1ED9ng audit m\xE0 kh\xF4ng l\u01B0u l\u1EA1i s\u1ED1 gi\u1EA5y t\u1EDD.",
      mistake: "M\xE3 h\xF3a v\xE0 b\u0103m ph\u1EE5c v\u1EE5 hai m\u1EE5c \u0111\xEDch kh\xE1c nhau. M\u1EADt kh\u1EA9u kh\xF4ng c\u1EA7n gi\u1EA3i m\xE3. Gi\u1EA5y t\u1EDD c\u1EA7n gi\u1EA3i m\xE3 trong m\u1ED9t s\u1ED1 t\xE1c v\u1EE5 \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n. M\u1EA5t DATA_KEY l\xE0m m\u1EA5t kh\u1EA3 n\u0103ng \u0111\u1ECDc d\u1EEF li\u1EC7u \u0111\xE3 m\xE3 h\xF3a.",
      exercise: "T\xECm cookie options v\xE0 gi\u1EA3i th\xEDch l\xFD do HttpOnly kh\xF4ng thay th\u1EBF CSRF protection. T\xECm n\u01A1i mask CCCD tr\u01B0\u1EDBc khi tr\u1EA3 danh s\xE1ch kh\xE1ch.",
      question: "Ai quy\u1EBFt \u0111\u1ECBnh quy\u1EC1n gi\u1EA3m gi\xE1?",
      answers: [
        "Backend t\u1EEB membership \u0111\xE3 x\xE1c th\u1EF1c",
        "Thu\u1ED9c t\xEDnh hidden c\u1EE7a n\xFAt",
        "Gi\xE1 tr\u1ECB role trong JSON client g\u1EEDi"
      ],
      correct: 0,
      feedback: "checkout ki\u1EC3m tra quy\u1EC1n \u1EDF server. \u1EA8n n\xFAt l\xE0 h\u1ED7 tr\u1EE3 tr\u1EA3i nghi\u1EC7m, kh\xF4ng th\u1EF1c thi quy\u1EC1n truy c\u1EADp."
    },
    {
      title: "Ki\u1EC3m th\u1EED & ch\u1EA5t l\u01B0\u1EE3ng",
      subtitle: "C\xE1c ph\xFAt ranh gi\u1EDBi quy\u1EBFt \u0111\u1ECBnh k\u1EBFt qu\u1EA3",
      kind: "tests",
      source: "tests/pricing.test.ts",
      intuition: "M\u1ED9t ph\xE9p t\xEDnh c\xF3 th\u1EC3 \u0111\xFAng v\u1EDBi 2 gi\u1EDD nh\u01B0ng sai ngay \u1EDF ph\xFAt th\u1EE9 71. Test bi\xEAn ch\u1ECDn c\xE1c \u0111i\u1EC3m ngay tr\u01B0\u1EDBc v\xE0 sau khi quy t\u1EAFc \u0111\u1ED5i k\u1EBFt qu\u1EA3.",
      why: "Unit test gi\u1EEF c\xF4ng th\u1EE9c \u1ED5n \u0111\u1ECBnh. Integration test ch\u1EE9ng minh transaction v\xE0 constraints tr\xEAn PostgreSQL th\u1EADt. E2E test ch\u1EE9ng minh l\u1EC5 t\xE2n \u0111i \u0111\u01B0\u1EE3c qua to\xE0n b\u1ED9 giao di\u1EC7n.",
      mechanism: "Vitest ch\u1EA1y calculatePrice v\u1EDBi fixture snapshot. Integration fixture t\u1EA1o kh\xE1ch s\u1EA1n gi\u1EA3 trong database test ri\xEAng. Playwright \u0111i\u1EC1u khi\u1EC3n tr\xECnh duy\u1EC7t, \u0111\u0103ng nh\u1EADp, nh\u1EADn v\xE0 tr\u1EA3 ph\xF2ng. Mocking thay m\u1ED9t ph\u1EE5 thu\u1ED9c \u0111\u1EC3 th\u1EED t\xECnh hu\u1ED1ng kh\xF3 t\u1EA1o, nh\u01B0ng ki\u1EC3m th\u1EED concurrency c\u1EA7n k\u1EBFt n\u1ED1i database th\u1EADt. Regression test gi\u1EEF l\u1ED7i \u0111\xE3 s\u1EEDa kh\xF4ng xu\u1EA5t hi\u1EC7n l\u1EA1i.",
      example: "B\u1EA5m Ch\u1EA1y ki\u1EC3m tra \u0111\u1EC3 g\u1ECDi Pricing Engine th\u1EADt v\u1EDBi c\xE1c ca 70/71 ph\xFAt v\xE0 overtime 30/31, 90/91 ph\xFAt. \u0110\xE2y l\xE0 ch\u1EA1y trong tr\xECnh duy\u1EC7t, c\xF2n k\u1EBFt qu\u1EA3 CI ho\u1EB7c Vitest ph\u1EA3i xem log l\u1EC7nh \u0111\xE3 th\u1EF1c thi.",
      mistake: "M\u1ED9t \u1EA3nh ch\u1EE5p \u0111\u1EB9p kh\xF4ng ch\u1EE9ng minh invoice \u0111\u01B0\u1EE3c ghi \u0111\xFAng. M\u1ED9t unit test xanh c\u0169ng kh\xF4ng ch\u1EE9ng minh session cookie ho\u1EB7c CSRF ho\u1EA1t \u0111\u1ED9ng trong tr\xECnh duy\u1EC7t.",
      exercise: "Th\xEAm b\u1EA3ng test cho 70 ph\xFAt 59 gi\xE2y v\xE0 gi\u1EA3i th\xEDch expected value. Sau \u0111\xF3 t\xECm integration test \u0111\u1ED5i gi\xE1 sau check-in.",
      question: "Test n\xE0o ph\xE1t hi\u1EC7n race condition t\u1ED1t nh\u1EA5t trong d\u1EF1 \xE1n?",
      answers: [
        "Hai k\u1EBFt n\u1ED1i PostgreSQL nh\u1EADn c\xF9ng ph\xF2ng \u0111\u1ED3ng th\u1EDDi",
        "Snapshot HTML c\u1EE7a n\xFAt nh\u1EADn ph\xF2ng",
        "M\u1ED9t h\xE0m mock lu\xF4n tr\u1EA3 th\xE0nh c\xF4ng"
      ],
      correct: 0,
      feedback: "Database th\u1EADt v\xE0 c\xE1c request ch\u1ED3ng nhau ki\u1EC3m ch\u1EE9ng \u0111\u01B0\u1EE3c c\u1EA3 kh\xF3a, ch\u1EDD kh\xF3a v\xE0 r\xE0ng bu\u1ED9c duy nh\u1EA5t."
    },
    {
      title: "Tri\u1EC3n khai & DevOps",
      subtitle: "T\u1EEB source \u0111\u1EBFn d\u1ECBch v\u1EE5 \u0111ang ch\u1EA1y",
      kind: "deployment",
      source: "docker-compose.yml",
      intuition: "Docker image ch\u1EE9a \u1EE9ng d\u1EE5ng v\xE0 dependency. Container l\xE0 ti\u1EBFn tr\xECnh ch\u1EA1y t\u1EEB image. Volume PostgreSQL gi\u1EEF d\u1EEF li\u1EC7u qua c\xE1c l\u1EA7n thay container.",
      why: "C\u1EA5u h\xECnh tri\u1EC3n khai c\xF3 th\u1EC3 l\u1EB7p l\u1EA1i gi\xFAp ng\u01B0\u1EDDi kh\xE1c ch\u1EA1y \u0111\xFAng \u1EE9ng d\u1EE5ng. Backup v\xE0 di\u1EC5n t\u1EADp restore gi\xFAp bi\u1EBFt d\u1EEF li\u1EC7u c\xF3 th\u1EC3 ph\u1EE5c h\u1ED3i.",
      mechanism: "Compose ch\u1EA1y PostgreSQL, migration m\u1ED9t l\u1EA7n v\xE0 web. Environment variables c\u1EA5p connection string v\xE0 kh\xF3a. Reverse proxy k\u1EBFt th\xFAc HTTPS, chuy\u1EC3n request \u0111\u1EBFn web qua loopback. Healthcheck ki\u1EC3m tra ti\u1EBFn tr\xECnh s\u1EB5n s\xE0ng. CI ch\u1EA1y typecheck, lint, build v\xE0 test tr\xEAn m\xF4i tr\u01B0\u1EDDng s\u1EA1ch. Log v\u1EADn h\xE0nh l\u01B0u m\xE3 l\u1ED7i v\xE0 lo\u1EA1i s\u1EF1 ki\u1EC7n, lo\u1EA1i b\u1ECF payload ch\u1EE9a PII.",
      example: "B\u1EA5m t\u1EEBng b\u01B0\u1EDBc tri\u1EC3n khai \u0111\u1EC3 xem vai tr\xF2 Browser, HTTPS proxy, Next.js, Prisma v\xE0 PostgreSQL. Kh\xF3a h\u1ECDc ngo\u1EA1i tuy\u1EBFn l\xE0 artifact t\u0129nh, m\u1EDF \u0111\u1ED9c l\u1EADp v\u1EDBi container \u1EE9ng d\u1EE5ng.",
      mistake: "Ch\u1EC9 backup database m\xE0 b\u1ECF DATA_KEY khi\u1EBFn PII kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c sau restore. D\xF9ng t\xE0i kho\u1EA3n demo trong production t\u1EA1o t\xE0i kho\u1EA3n c\xF3 m\u1EADt kh\u1EA9u d\u1EC5 \u0111o\xE1n. Migrate deploy ch\u1EC9 ch\u1EA1y migration \u0111\xE3 l\u01B0u, kh\xF4ng sinh schema m\u1EDBi.",
      exercise: "\u0110\u1ECDc h\u01B0\u1EDBng d\u1EABn restore v\xE0 ch\u1EC9 ra database \u0111\xEDch th\u1EED nghi\u1EC7m. T\xECm b\u01B0\u1EDBc migration tr\u01B0\u1EDBc khi web nh\u1EADn request.",
      question: "T\xE0i nguy\xEAn n\xE0o c\u1EA7n l\u01B0u b\u1EC1n qua l\u1EA7n c\u1EADp nh\u1EADt container?",
      answers: [
        "PostgreSQL volume v\xE0 b\u1EA3n sao kh\xF3a \u0111\u01B0\u1EE3c b\u1EA3o v\u1EC7",
        "Ch\u1EC9 file JavaScript trong container",
        "Ch\u1EC9 cache tr\xECnh duy\u1EC7t"
      ],
      correct: 0,
      feedback: "Image c\xF3 th\u1EC3 d\u1EF1ng l\u1EA1i t\u1EEB source v\xE0 lockfile. D\u1EEF li\u1EC7u giao d\u1ECBch v\xE0 kh\xF3a gi\u1EA3i m\xE3 c\u1EA7n chi\u1EBFn l\u01B0\u1EE3c sao l\u01B0u c\xF3 ki\u1EC3m ch\u1EE9ng."
    },
    {
      title: "Kh\xE1m ph\xE1 m\xE3 ngu\u1ED3n",
      subtitle: "\u0110\u1ECDc d\u1EF1 \xE1n theo \u0111\u01B0\u1EDDng \u0111i c\u1EE7a d\u1EEF li\u1EC7u",
      kind: "explorer",
      source: "src/server/services.ts",
      intuition: "\u0110\u1ECDc source hi\u1EC7u qu\u1EA3 b\u1EAFt \u0111\u1EA7u t\u1EEB m\u1ED9t h\xE0nh vi c\u1EE5 th\u1EC3. V\u1EDBi nh\u1EADn ph\xF2ng, t\xECm n\xFAt x\xE1c nh\u1EADn, theo h\xE0m g\u1ECDi API r\u1ED3i \u0111\u1EBFn checkIn, lockRoom v\xE0 c\xE1c model c\xF3 li\xEAn quan.",
      why: "Hi\u1EC3u input, output, caller v\xE0 dependency gi\xFAp s\u1EEDa \u0111\xFAng l\u1EDBp. C\xE2y source d\u01B0\u1EDBi \u0111\xE2y \u0111\u01B0\u1EE3c \u0111\xF3ng g\xF3i t\u1EEB phi\xEAn b\u1EA3n th\u1EF1c t\u1EBF c\u1EE7a d\u1EF1 \xE1n.",
      mechanism: "M\u1ED7i file c\xF3 layer, tr\xE1ch nhi\u1EC7m, import v\xE0 danh s\xE1ch file g\u1ECDi n\xF3. Ch\u1ECDn file \u0111\u1EC3 xem m\xE3 c\xF3 s\u1ED1 d\xF2ng v\xE0 t\xF4 s\xE1ng. B\u1EA5m m\u1ED9t d\xF2ng \u0111\u1EC3 xem vai tr\xF2 c\u1EE7a c\xE2u l\u1EC7nh. D\xF9ng \u0111\u01B0\u1EDDng d\u1EABn trong b\xE0i \u0111\u1EC3 m\u1EDF c\xF9ng file trong tr\xECnh so\u1EA1n th\u1EA3o c\u1EE7a b\u1EA1n.",
      example: "M\u1EDF tests/integration.test.ts v\xE0 t\xECm ca duplicate invoices. So s\xE1nh v\u1EDBi idempotent trong services.ts. Sau \u0111\xF3 m\u1EDF migration SQL \u0111\u1EC3 th\u1EA5y r\xE0ng bu\u1ED9c n\u1EB1m \u1EDF database.",
      mistake: "T\xE0i li\u1EC7u c\xF3 th\u1EC3 b\u1ECB l\u1EC7ch n\u1EBFu sao ch\xE9p m\xE3 r\u1ED3i qu\xEAn c\u1EADp nh\u1EADt. npm run learn:build t\u1EA1o l\u1EA1i c\xE2y m\xE3 v\xE0 schema t\u1EEB source hi\u1EC7n t\u1EA1i. Kh\xF4ng \u0111\xF3ng g\xF3i .env, database, generated client ho\u1EB7c th\xF4ng tin kh\xE1ch th\u1EF1c.",
      exercise: "Ch\u1ECDn m\u1ED9t thay \u0111\u1ED5i nh\u01B0 th\xEAm ph\u01B0\u01A1ng th\u1EE9c thanh to\xE1n m\u1EDBi. Li\u1EC7t k\xEA validation, service, UI, invoice, report v\xE0 test c\u1EA7n xem tr\u01B0\u1EDBc khi s\u1EEDa.",
      question: "Khi source thay \u0111\u1ED5i, c\xE1ch c\u1EADp nh\u1EADt kh\xF3a h\u1ECDc l\xE0 g\xEC?",
      answers: [
        "Ch\u1EA1y npm run learn:build \u0111\u1EC3 l\u1EA5y l\u1EA1i source v\xE0 schema",
        "Ch\u1EC9 \u0111\u1ED5i ti\xEAu \u0111\u1EC1 b\xE0i h\u1ECDc",
        "S\u1EEDa d\u1EEF li\u1EC7u production \u0111\u1EC3 t\u1EA1o v\xED d\u1EE5"
      ],
      correct: 0,
      feedback: "Build l\u1EA5y file trong danh s\xE1ch source \u0111\u01B0\u1EE3c ph\xE9p, bundle Pricing Engine v\xE0 xu\u1EA5t b\u1EA3n t\u0129nh t\u1EF1 ch\u1EE9a."
    }
  ];

  // src/domain/pricing/engine.ts
  init_define_MODELS();
  init_define_SOURCES();

  // node_modules/@js-temporal/polyfill/dist/index.esm.js
  init_define_MODELS();
  init_define_SOURCES();
  var import_jsbi = __toESM(require_jsbi_umd(), 1);
  var t = import_jsbi.default.BigInt(0);
  var n = import_jsbi.default.BigInt(1);
  var r = import_jsbi.default.BigInt(2);
  var o = import_jsbi.default.BigInt(10);
  var i = import_jsbi.default.BigInt(24);
  var a = import_jsbi.default.BigInt(60);
  var s = import_jsbi.default.BigInt(1e3);
  var c = import_jsbi.default.BigInt(1e6);
  var d = import_jsbi.default.BigInt(1e9);
  var h = import_jsbi.default.multiply(import_jsbi.default.BigInt(3600), d);
  var u = import_jsbi.default.multiply(a, d);
  var l = import_jsbi.default.multiply(h, i);
  function m(t2) {
    return "bigint" == typeof t2 ? import_jsbi.default.BigInt(t2.toString(10)) : t2;
  }
  function f(n2) {
    return import_jsbi.default.equal(import_jsbi.default.remainder(n2, r), t);
  }
  function y(n2) {
    return import_jsbi.default.lessThan(n2, t) ? import_jsbi.default.unaryMinus(n2) : n2;
  }
  function p(t2, n2) {
    return import_jsbi.default.lessThan(t2, n2) ? -1 : import_jsbi.default.greaterThan(t2, n2) ? 1 : 0;
  }
  function g(t2, n2) {
    return { quotient: import_jsbi.default.divide(t2, n2), remainder: import_jsbi.default.remainder(t2, n2) };
  }
  var w;
  var v;
  var b = "slot-epochNanoSeconds";
  var D = "slot-iso-date";
  var T = "slot-iso-date-time";
  var M = "slot-time";
  var E = "slot-calendar";
  var I = "slot-date-brand";
  var C = "slot-year-month-brand";
  var O = "slot-month-day-brand";
  var $ = "slot-time-zone";
  var Y = "slot-years";
  var R = "slot-months";
  var S = "slot-weeks";
  var j = "slot-days";
  var k = "slot-hours";
  var N = "slot-minutes";
  var x = "slot-seconds";
  var L = "slot-milliseconds";
  var P = "slot-microseconds";
  var U = "slot-nanoseconds";
  var B = "date";
  var Z = "ym";
  var F = "md";
  var H = "time";
  var z = "datetime";
  var A = "instant";
  var q = "original";
  var W = "timezone-canonical";
  var _ = "timezone-original";
  var J = "calendar-id";
  var G = "locale";
  var K = "options";
  var V = /* @__PURE__ */ new WeakMap();
  var X = /* @__PURE__ */ Symbol.for("@@Temporal__GetSlots");
  (w = globalThis)[X] || (w[X] = function(e2) {
    return V.get(e2);
  });
  var Q = globalThis[X];
  var ee = /* @__PURE__ */ Symbol.for("@@Temporal__CreateSlots");
  (v = globalThis)[ee] || (v[ee] = function(e2) {
    V.set(e2, /* @__PURE__ */ Object.create(null));
  });
  var te = globalThis[ee];
  function ne(e2, ...t2) {
    if (!e2 || "object" != typeof e2) return false;
    const n2 = Q(e2);
    return !!n2 && t2.every(((e3) => e3 in n2));
  }
  function re(e2, t2) {
    const n2 = Q(e2)?.[t2];
    if (void 0 === n2) throw new TypeError(`Missing internal slot ${t2}`);
    return n2;
  }
  function oe(e2, t2, n2) {
    const r2 = Q(e2);
    if (void 0 === r2) throw new TypeError("Missing slots for the given container");
    if (r2[t2]) throw new TypeError(`${t2} already has set`);
    r2[t2] = n2;
  }
  var ie = {};
  function ae(e2, t2) {
    Object.defineProperty(e2.prototype, Symbol.toStringTag, { value: t2, writable: false, enumerable: false, configurable: true });
    const n2 = Object.getOwnPropertyNames(e2);
    for (let t3 = 0; t3 < n2.length; t3++) {
      const r3 = n2[t3], o2 = Object.getOwnPropertyDescriptor(e2, r3);
      o2.configurable && o2.enumerable && (o2.enumerable = false, Object.defineProperty(e2, r3, o2));
    }
    const r2 = Object.getOwnPropertyNames(e2.prototype);
    for (let t3 = 0; t3 < r2.length; t3++) {
      const n3 = r2[t3], o2 = Object.getOwnPropertyDescriptor(e2.prototype, n3);
      o2.configurable && o2.enumerable && (o2.enumerable = false, Object.defineProperty(e2.prototype, n3, o2));
    }
    se(t2, e2), se(`${t2}.prototype`, e2.prototype);
  }
  function se(e2, t2) {
    const n2 = `%${e2}%`;
    if (void 0 !== ie[n2]) throw new Error(`intrinsic ${e2} already exists`);
    ie[n2] = t2;
  }
  function ce(e2) {
    return ie[e2];
  }
  function de(e2, t2) {
    let n2 = e2;
    if (0 === n2) return { div: n2, mod: n2 };
    const r2 = Math.sign(n2);
    n2 = Math.abs(n2);
    const o2 = Math.trunc(1 + Math.log10(n2));
    if (t2 >= o2) return { div: 0 * r2, mod: r2 * n2 };
    if (0 === t2) return { div: r2 * n2, mod: 0 * r2 };
    const i2 = n2.toPrecision(o2);
    return { div: r2 * Number.parseInt(i2.slice(0, o2 - t2), 10), mod: r2 * Number.parseInt(i2.slice(o2 - t2), 10) };
  }
  function he(e2, t2, n2) {
    let r2 = e2, o2 = n2;
    if (0 === r2) return o2;
    const i2 = Math.sign(r2) || Math.sign(o2);
    r2 = Math.abs(r2), o2 = Math.abs(o2);
    const a2 = r2.toPrecision(Math.trunc(1 + Math.log10(r2)));
    if (0 === o2) return i2 * Number.parseInt(a2 + "0".repeat(t2), 10);
    const s2 = a2 + o2.toPrecision(Math.trunc(1 + Math.log10(o2))).padStart(t2, "0");
    return i2 * Number.parseInt(s2, 10);
  }
  function ue(e2, t2) {
    const n2 = "negative" === t2;
    switch (e2) {
      case "ceil":
        return n2 ? "zero" : "infinity";
      case "floor":
        return n2 ? "infinity" : "zero";
      case "expand":
        return "infinity";
      case "trunc":
        return "zero";
      case "halfCeil":
        return n2 ? "half-zero" : "half-infinity";
      case "halfFloor":
        return n2 ? "half-infinity" : "half-zero";
      case "halfExpand":
        return "half-infinity";
      case "halfTrunc":
        return "half-zero";
      case "halfEven":
        return "half-even";
    }
  }
  function le(e2, t2, n2, r2, o2) {
    return "zero" === o2 ? e2 : "infinity" === o2 ? t2 : n2 < 0 ? e2 : n2 > 0 ? t2 : "half-zero" === o2 ? e2 : "half-infinity" === o2 ? t2 : r2 ? e2 : t2;
  }
  var TimeDuration = class _TimeDuration {
    constructor(t2) {
      this.totalNs = m(t2), this.sec = import_jsbi.default.toNumber(import_jsbi.default.divide(this.totalNs, d)), this.subsec = import_jsbi.default.toNumber(import_jsbi.default.remainder(this.totalNs, d));
    }
    static validateNew(t2, n2) {
      if (import_jsbi.default.greaterThan(y(t2), _TimeDuration.MAX)) throw new RangeError(`${n2} of duration time units cannot exceed ${_TimeDuration.MAX} s`);
      return new _TimeDuration(t2);
    }
    static fromEpochNsDiff(t2, n2) {
      const r2 = import_jsbi.default.subtract(m(t2), m(n2));
      return new _TimeDuration(r2);
    }
    static fromComponents(t2, n2, r2, o2, i2, a2) {
      const l2 = import_jsbi.default.add(import_jsbi.default.add(import_jsbi.default.add(import_jsbi.default.add(import_jsbi.default.add(import_jsbi.default.BigInt(a2), import_jsbi.default.multiply(import_jsbi.default.BigInt(i2), s)), import_jsbi.default.multiply(import_jsbi.default.BigInt(o2), c)), import_jsbi.default.multiply(import_jsbi.default.BigInt(r2), d)), import_jsbi.default.multiply(import_jsbi.default.BigInt(n2), u)), import_jsbi.default.multiply(import_jsbi.default.BigInt(t2), h));
      return _TimeDuration.validateNew(l2, "total");
    }
    abs() {
      return new _TimeDuration(y(this.totalNs));
    }
    add(t2) {
      return _TimeDuration.validateNew(import_jsbi.default.add(this.totalNs, t2.totalNs), "sum");
    }
    add24HourDays(t2) {
      return _TimeDuration.validateNew(import_jsbi.default.add(this.totalNs, import_jsbi.default.multiply(import_jsbi.default.BigInt(t2), l)), "sum");
    }
    addToEpochNs(t2) {
      return import_jsbi.default.add(m(t2), this.totalNs);
    }
    cmp(e2) {
      return p(this.totalNs, e2.totalNs);
    }
    divmod(t2) {
      const { quotient: n2, remainder: r2 } = g(this.totalNs, import_jsbi.default.BigInt(t2));
      return { quotient: import_jsbi.default.toNumber(n2), remainder: new _TimeDuration(r2) };
    }
    fdiv(n2) {
      const r2 = m(n2), i2 = import_jsbi.default.BigInt(r2);
      let { quotient: a2, remainder: s2 } = g(this.totalNs, i2);
      const c2 = [];
      let d2;
      const h2 = (import_jsbi.default.lessThan(this.totalNs, t) ? -1 : 1) * Math.sign(import_jsbi.default.toNumber(r2));
      for (; !import_jsbi.default.equal(s2, t) && c2.length < 50; ) s2 = import_jsbi.default.multiply(s2, o), { quotient: d2, remainder: s2 } = g(s2, i2), c2.push(Math.abs(import_jsbi.default.toNumber(d2)));
      return h2 * Number(y(a2).toString() + "." + c2.join(""));
    }
    isZero() {
      return import_jsbi.default.equal(this.totalNs, t);
    }
    round(o2, i2) {
      const a2 = m(o2);
      if (import_jsbi.default.equal(a2, n)) return this;
      const { quotient: s2, remainder: c2 } = g(this.totalNs, a2), d2 = import_jsbi.default.lessThan(this.totalNs, t) ? "negative" : "positive", h2 = import_jsbi.default.multiply(y(s2), a2), u2 = import_jsbi.default.add(h2, a2), l2 = p(y(import_jsbi.default.multiply(c2, r)), a2), w2 = ue(i2, d2), v2 = import_jsbi.default.equal(y(this.totalNs), h2) ? h2 : le(h2, u2, l2, f(s2), w2), b2 = "positive" === d2 ? v2 : import_jsbi.default.unaryMinus(v2);
      return _TimeDuration.validateNew(b2, "rounding");
    }
    sign() {
      return this.cmp(new _TimeDuration(t));
    }
    subtract(t2) {
      return _TimeDuration.validateNew(import_jsbi.default.subtract(this.totalNs, t2.totalNs), "difference");
    }
  };
  TimeDuration.MAX = import_jsbi.default.BigInt("9007199254740991999999999"), TimeDuration.ZERO = new TimeDuration(t);
  var me = /[A-Za-z._][A-Za-z._0-9+-]*/;
  var fe = new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${me.source})(?:\\/(?:${me.source}))*)`);
  var ye = /(?:[+-]\d{6}|\d{4})/;
  var pe = /(?:0[1-9]|1[0-2])/;
  var ge = /(?:0[1-9]|[12]\d|3[01])/;
  var we = new RegExp(`(${ye.source})(?:-(${pe.source})-(${ge.source})|(${pe.source})(${ge.source}))`);
  var ve = /(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/;
  var be = /((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/;
  var De = new RegExp(`([zZ])|${be.source}?`);
  var Te = /\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g;
  var Me = new RegExp([`^${we.source}`, `(?:(?:[tT]|\\s+)${ve.source}(?:${De.source})?)?`, `(?:\\[!?(${fe.source})\\])?`, `((?:${Te.source})*)$`].join(""));
  var Ee = new RegExp([`^[tT]?${ve.source}`, `(?:${De.source})?`, `(?:\\[!?${fe.source}\\])?`, `((?:${Te.source})*)$`].join(""));
  var Ie = new RegExp(`^(${ye.source})-?(${pe.source})(?:\\[!?${fe.source}\\])?((?:${Te.source})*)$`);
  var Ce = new RegExp(`^(?:--)?(${pe.source})-?(${ge.source})(?:\\[!?${fe.source}\\])?((?:${Te.source})*)$`);
  var Oe = /(\d+)(?:[.,](\d{1,9}))?/;
  var $e = new RegExp(`(?:${Oe.source}H)?(?:${Oe.source}M)?(?:${Oe.source}S)?`);
  var Ye = new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${$e.source})?$`, "i");
  var Re = 864e5;
  var Se = 1e6 * Re;
  var je = 6e10;
  var ke = 1e8 * Re;
  var Ne = xo(ke);
  var xe = import_jsbi.default.unaryMinus(Ne);
  var Le = import_jsbi.default.add(import_jsbi.default.subtract(xe, l), n);
  var Pe = import_jsbi.default.subtract(import_jsbi.default.add(Ne, l), n);
  var Ue = 146097 * Re;
  var Be = -271821;
  var Ze = 275760;
  var Fe = Date.UTC(1847, 0, 1);
  var He = ["iso8601", "hebrew", "islamic", "islamic-umalqura", "islamic-tbla", "islamic-civil", "islamic-rgsa", "islamicc", "persian", "ethiopic", "ethioaa", "ethiopic-amete-alem", "coptic", "chinese", "dangi", "roc", "indian", "buddhist", "japanese", "gregory"];
  var ze = /* @__PURE__ */ new Set(["ACT", "AET", "AGT", "ART", "AST", "BET", "BST", "CAT", "CNT", "CST", "CTT", "EAT", "ECT", "IET", "IST", "JST", "MIT", "NET", "NST", "PLT", "PNT", "PRT", "PST", "SST", "VST"]);
  function Ae(e2) {
    return "object" == typeof e2 && null !== e2 || "function" == typeof e2;
  }
  function qe(e2) {
    if ("bigint" == typeof e2) throw new TypeError("Cannot convert BigInt to number");
    return Number(e2);
  }
  function We(e2) {
    if ("symbol" == typeof e2) throw new TypeError("Cannot convert a Symbol value to a String");
    return String(e2);
  }
  function _e(e2) {
    const t2 = qe(e2);
    if (0 === t2) return 0;
    if (Number.isNaN(t2) || t2 === 1 / 0 || t2 === -1 / 0) throw new RangeError("invalid number value");
    const n2 = Math.trunc(t2);
    return 0 === n2 ? 0 : n2;
  }
  function Je(e2, t2) {
    const n2 = _e(e2);
    if (n2 <= 0) {
      if (void 0 !== t2) throw new RangeError(`property '${t2}' cannot be a a number less than one`);
      throw new RangeError("Cannot convert a number less than one to a positive integer");
    }
    return n2;
  }
  function Ge(e2) {
    const t2 = qe(e2);
    if (Number.isNaN(t2)) throw new RangeError("not a number");
    if (t2 === 1 / 0 || t2 === -1 / 0) throw new RangeError("infinity is out of range");
    if (!(function(e3) {
      if ("number" != typeof e3 || Number.isNaN(e3) || e3 === 1 / 0 || e3 === -1 / 0) return false;
      const t3 = Math.abs(e3);
      return Math.floor(t3) === t3;
    })(t2)) throw new RangeError(`unsupported fractional value ${e2}`);
    return 0 === t2 ? 0 : t2;
  }
  function Ke(e2, t2) {
    return String(e2).padStart(t2, "0");
  }
  function Ve(e2) {
    if ("string" != typeof e2) throw new TypeError(`expected a string, not ${String(e2)}`);
    return e2;
  }
  function Xe(e2, t2) {
    if (Ae(e2)) {
      const t3 = e2?.toString();
      if ("string" == typeof t3 || "number" == typeof t3) return t3;
      throw new TypeError("Cannot convert object to primitive value");
    }
    return e2;
  }
  var Qe = ["era", "eraYear", "year", "month", "monthCode", "day", "hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"];
  var et = { era: We, eraYear: _e, year: _e, month: Je, monthCode: function(e2) {
    const t2 = Ve(Xe(e2));
    if (t2.length < 3 || t2.length > 4 || "M" !== t2[0] || -1 === "0123456789".indexOf(t2[1]) || -1 === "0123456789".indexOf(t2[2]) || t2[1] + t2[2] === "00" && "L" !== t2[3] || "L" !== t2[3] && void 0 !== t2[3]) throw new RangeError(`bad month code ${t2}; must match M01-M99 or M00L-M99L`);
    return t2;
  }, day: Je, hour: _e, minute: _e, second: _e, millisecond: _e, microsecond: _e, nanosecond: _e, offset: function(e2) {
    const t2 = Ve(Xe(e2));
    return sr(t2), t2;
  }, timeZone: Bn };
  var tt = { hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 };
  var nt = [["years", "year", "date"], ["months", "month", "date"], ["weeks", "week", "date"], ["days", "day", "date"], ["hours", "hour", "time"], ["minutes", "minute", "time"], ["seconds", "second", "time"], ["milliseconds", "millisecond", "time"], ["microseconds", "microsecond", "time"], ["nanoseconds", "nanosecond", "time"]];
  var rt = Object.fromEntries(nt.map(((e2) => [e2[0], e2[1]])));
  var ot = Object.fromEntries(nt.map((([e2, t2]) => [t2, e2])));
  var it = nt.map((([, e2]) => e2));
  var at = { day: Se, hour: 36e11, minute: 6e10, second: 1e9, millisecond: 1e6, microsecond: 1e3, nanosecond: 1 };
  var st = ["days", "hours", "microseconds", "milliseconds", "minutes", "months", "nanoseconds", "seconds", "weeks", "years"];
  var ct = Intl.DateTimeFormat;
  var dt = /* @__PURE__ */ new Map();
  function ht(e2) {
    const t2 = Ao(e2);
    let n2 = dt.get(t2);
    return void 0 === n2 && (n2 = new ct("en-us", { timeZone: t2, hour12: false, era: "short", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }), dt.set(t2, n2)), n2;
  }
  function ut(e2) {
    return ne(e2, b) && !ne(e2, $, E);
  }
  function lt(e2) {
    return ne(e2, Y, R, j, k, N, x, L, P, U);
  }
  function mt(e2) {
    return ne(e2, I);
  }
  function ft(e2) {
    return ne(e2, M);
  }
  function yt(e2) {
    return ne(e2, T);
  }
  function pt(e2) {
    return ne(e2, C);
  }
  function gt(e2) {
    return ne(e2, O);
  }
  function wt(e2) {
    return ne(e2, b, $, E);
  }
  function vt(e2, t2) {
    if (!t2(e2)) throw new TypeError("invalid receiver: method called with the wrong type of this-object");
  }
  function bt(e2) {
    if (ne(e2, E) || ne(e2, $)) throw new TypeError("with() does not support a calendar or timeZone property");
    if (ft(e2)) throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");
    if (void 0 !== e2.calendar) throw new TypeError("with() does not support a calendar property");
    if (void 0 !== e2.timeZone) throw new TypeError("with() does not support a timeZone property");
  }
  function Dt(e2, t2) {
    return "never" === t2 || "auto" === t2 && "iso8601" === e2 ? "" : `[${"critical" === t2 ? "!" : ""}u-ca=${e2}]`;
  }
  function Tt(e2) {
    let t2, n2, r2 = false;
    for (Te.lastIndex = 0; n2 = Te.exec(e2); ) {
      const { 1: o2, 2: i2, 3: a2 } = n2;
      if ("u-ca" === i2) {
        if (void 0 === t2) t2 = a2, r2 = "!" === o2;
        else if ("!" === o2 || r2) throw new RangeError(`Invalid annotations in ${e2}: more than one u-ca present with critical flag`);
      } else if ("!" === o2) throw new RangeError(`Unrecognized annotation: !${i2}=${a2}`);
    }
    return t2;
  }
  function Mt(e2) {
    const t2 = Me.exec(e2);
    if (!t2) throw new RangeError(`invalid RFC 9557 string: ${e2}`);
    const n2 = Tt(t2[16]);
    let r2 = t2[1];
    if ("-000000" === r2) throw new RangeError(`invalid RFC 9557 string: ${e2}`);
    const o2 = +r2, i2 = +(t2[2] ?? t2[4] ?? 1), a2 = +(t2[3] ?? t2[5] ?? 1), s2 = void 0 !== t2[6], c2 = +(t2[6] ?? 0), d2 = +(t2[7] ?? t2[10] ?? 0);
    let h2 = +(t2[8] ?? t2[11] ?? 0);
    60 === h2 && (h2 = 59);
    const u2 = (t2[9] ?? t2[12] ?? "") + "000000000", l2 = +u2.slice(0, 3), m2 = +u2.slice(3, 6), f2 = +u2.slice(6, 9);
    let y2, p2 = false;
    t2[13] ? (y2 = void 0, p2 = true) : t2[14] && (y2 = t2[14]);
    const g2 = t2[15];
    return Ur(o2, i2, a2, c2, d2, h2, l2, m2, f2), { year: o2, month: i2, day: a2, time: s2 ? { hour: c2, minute: d2, second: h2, millisecond: l2, microsecond: m2, nanosecond: f2 } : "start-of-day", tzAnnotation: g2, offset: y2, z: p2, calendar: n2 };
  }
  function Et(e2) {
    const t2 = Ee.exec(e2);
    let n2, r2, o2, i2, a2, s2, c2;
    if (t2) {
      c2 = Tt(t2[10]), n2 = +(t2[1] ?? 0), r2 = +(t2[2] ?? t2[5] ?? 0), o2 = +(t2[3] ?? t2[6] ?? 0), 60 === o2 && (o2 = 59);
      const e3 = (t2[4] ?? t2[7] ?? "") + "000000000";
      if (i2 = +e3.slice(0, 3), a2 = +e3.slice(3, 6), s2 = +e3.slice(6, 9), t2[8]) throw new RangeError("Z designator not supported for PlainTime");
    } else {
      let t3, d2;
      if ({ time: t3, z: d2, calendar: c2 } = Mt(e2), "start-of-day" === t3) throw new RangeError(`time is missing in string: ${e2}`);
      if (d2) throw new RangeError("Z designator not supported for PlainTime");
      ({ hour: n2, minute: r2, second: o2, millisecond: i2, microsecond: a2, nanosecond: s2 } = t3);
    }
    if (Pr(n2, r2, o2, i2, a2, s2), /[tT ][0-9][0-9]/.test(e2)) return { hour: n2, minute: r2, second: o2, millisecond: i2, microsecond: a2, nanosecond: s2, calendar: c2 };
    try {
      const { month: t3, day: n3 } = Ct(e2);
      xr(1972, t3, n3);
    } catch {
      try {
        const { year: t3, month: n3 } = It(e2);
        xr(t3, n3, 1);
      } catch {
        return { hour: n2, minute: r2, second: o2, millisecond: i2, microsecond: a2, nanosecond: s2, calendar: c2 };
      }
    }
    throw new RangeError(`invalid RFC 9557 time-only string ${e2}; may need a T prefix`);
  }
  function It(e2) {
    const t2 = Ie.exec(e2);
    let n2, r2, o2, i2;
    if (t2) {
      o2 = Tt(t2[3]);
      let a2 = t2[1];
      if ("-000000" === a2) throw new RangeError(`invalid RFC 9557 string: ${e2}`);
      if (n2 = +a2, r2 = +t2[2], i2 = 1, void 0 !== o2 && "iso8601" !== o2) throw new RangeError("YYYY-MM format is only valid with iso8601 calendar");
    } else {
      let t3;
      if ({ year: n2, month: r2, calendar: o2, day: i2, z: t3 } = Mt(e2), t3) throw new RangeError("Z designator not supported for PlainYearMonth");
    }
    return { year: n2, month: r2, calendar: o2, referenceISODay: i2 };
  }
  function Ct(e2) {
    const t2 = Ce.exec(e2);
    let n2, r2, o2, i2;
    if (t2) {
      if (o2 = Tt(t2[3]), n2 = +t2[1], r2 = +t2[2], void 0 !== o2 && "iso8601" !== o2) throw new RangeError("MM-DD format is only valid with iso8601 calendar");
    } else {
      let t3;
      if ({ month: n2, day: r2, calendar: o2, year: i2, z: t3 } = Mt(e2), t3) throw new RangeError("Z designator not supported for PlainMonthDay");
    }
    return { month: n2, day: r2, calendar: o2, referenceISOYear: i2 };
  }
  var Ot = new RegExp(`^${fe.source}$`, "i");
  var $t = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);
  function Yt(e2) {
    const t2 = Wo.test(e2) ? "Seconds not allowed in offset time zone" : "Invalid time zone";
    throw new RangeError(`${t2}: ${e2}`);
  }
  function Rt(e2) {
    return Ot.test(e2) || Yt(e2), $t.test(e2) ? { offsetMinutes: sr(e2) / 6e10 } : { tzName: e2 };
  }
  function St(e2, t2, n2, r2) {
    let o2 = e2, i2 = t2, a2 = n2;
    switch (r2) {
      case "reject":
        xr(o2, i2, a2);
        break;
      case "constrain":
        ({ year: o2, month: i2, day: a2 } = kr(o2, i2, a2));
    }
    return { year: o2, month: i2, day: a2 };
  }
  function jt(e2, t2, n2, r2, o2, i2, a2) {
    let s2 = e2, c2 = t2, d2 = n2, h2 = r2, u2 = o2, l2 = i2;
    switch (a2) {
      case "reject":
        Pr(s2, c2, d2, h2, u2, l2);
        break;
      case "constrain":
        s2 = jr(s2, 0, 23), c2 = jr(c2, 0, 59), d2 = jr(d2, 0, 59), h2 = jr(h2, 0, 999), u2 = jr(u2, 0, 999), l2 = jr(l2, 0, 999);
    }
    return { hour: s2, minute: c2, second: d2, millisecond: h2, microsecond: u2, nanosecond: l2 };
  }
  function kt(e2) {
    if (!Ae(e2)) throw new TypeError("invalid duration-like");
    const t2 = { years: void 0, months: void 0, weeks: void 0, days: void 0, hours: void 0, minutes: void 0, seconds: void 0, milliseconds: void 0, microseconds: void 0, nanoseconds: void 0 };
    let n2 = false;
    for (let r2 = 0; r2 < st.length; r2++) {
      const o2 = st[r2], i2 = e2[o2];
      void 0 !== i2 && (n2 = true, t2[o2] = Ge(i2));
    }
    if (!n2) throw new TypeError("invalid duration-like");
    return t2;
  }
  function Nt({ years: e2, months: t2, weeks: n2, days: r2 }, o2, i2, a2) {
    return { years: e2, months: a2 ?? t2, weeks: i2 ?? n2, days: o2 ?? r2 };
  }
  function xt(e2, t2) {
    return { isoDate: e2, time: t2 };
  }
  function Lt(e2) {
    return Ho(e2, "overflow", ["constrain", "reject"], "constrain");
  }
  function Pt(e2) {
    return Ho(e2, "disambiguation", ["compatible", "earlier", "later", "reject"], "compatible");
  }
  function Ut(e2, t2) {
    return Ho(e2, "roundingMode", ["ceil", "floor", "expand", "trunc", "halfCeil", "halfFloor", "halfExpand", "halfTrunc", "halfEven"], t2);
  }
  function Bt(e2, t2) {
    return Ho(e2, "offset", ["prefer", "use", "ignore", "reject"], t2);
  }
  function Zt(e2) {
    return Ho(e2, "calendarName", ["auto", "always", "never", "critical"], "auto");
  }
  function Ft(e2) {
    let t2 = e2.roundingIncrement;
    if (void 0 === t2) return 1;
    const n2 = _e(t2);
    if (n2 < 1 || n2 > 1e9) throw new RangeError(`roundingIncrement must be at least 1 and at most 1e9, not ${t2}`);
    return n2;
  }
  function Ht(e2, t2, n2) {
    const r2 = n2 ? t2 : t2 - 1;
    if (e2 > r2) throw new RangeError(`roundingIncrement must be at least 1 and less than ${r2}, not ${e2}`);
    if (t2 % e2 != 0) throw new RangeError(`Rounding increment must divide evenly into ${t2}`);
  }
  function zt(e2) {
    const t2 = e2.fractionalSecondDigits;
    if (void 0 === t2) return "auto";
    if ("number" != typeof t2) {
      if ("auto" !== We(t2)) throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t2}`);
      return "auto";
    }
    const n2 = Math.floor(t2);
    if (!Number.isFinite(n2) || n2 < 0 || n2 > 9) throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t2}`);
    return n2;
  }
  function At(e2, t2) {
    switch (e2) {
      case "minute":
        return { precision: "minute", unit: "minute", increment: 1 };
      case "second":
        return { precision: 0, unit: "second", increment: 1 };
      case "millisecond":
        return { precision: 3, unit: "millisecond", increment: 1 };
      case "microsecond":
        return { precision: 6, unit: "microsecond", increment: 1 };
      case "nanosecond":
        return { precision: 9, unit: "nanosecond", increment: 1 };
    }
    switch (t2) {
      case "auto":
        return { precision: t2, unit: "nanosecond", increment: 1 };
      case 0:
        return { precision: t2, unit: "second", increment: 1 };
      case 1:
      case 2:
      case 3:
        return { precision: t2, unit: "millisecond", increment: 10 ** (3 - t2) };
      case 4:
      case 5:
      case 6:
        return { precision: t2, unit: "microsecond", increment: 10 ** (6 - t2) };
      case 7:
      case 8:
      case 9:
        return { precision: t2, unit: "nanosecond", increment: 10 ** (9 - t2) };
      default:
        throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t2}`);
    }
  }
  var qt = /* @__PURE__ */ Symbol("~required~");
  function Wt(e2, t2, n2, r2, o2 = []) {
    let i2 = [];
    for (let e3 = 0; e3 < nt.length; e3++) {
      const t3 = nt[e3], r3 = t3[1], o3 = t3[2];
      "datetime" !== n2 && n2 !== o3 || i2.push(r3);
    }
    i2 = i2.concat(o2);
    let a2 = r2;
    a2 === qt ? a2 = void 0 : void 0 !== a2 && i2.push(a2);
    let s2 = [];
    s2 = s2.concat(i2);
    for (let e3 = 0; e3 < i2.length; e3++) {
      const t3 = i2[e3], n3 = ot[t3];
      void 0 !== n3 && s2.push(n3);
    }
    let c2 = Ho(e2, t2, s2, a2);
    if (void 0 === c2 && r2 === qt) throw new RangeError(`${t2} is required`);
    return c2 && c2 in rt ? rt[c2] : c2;
  }
  function _t(e2) {
    const t2 = e2.relativeTo;
    if (void 0 === t2) return {};
    let n2, r2, o2, i2, a2, s2 = "option", c2 = false;
    if (Ae(t2)) {
      if (wt(t2)) return { zonedRelativeTo: t2 };
      if (mt(t2)) return { plainRelativeTo: t2 };
      if (yt(t2)) return { plainRelativeTo: pn(re(t2, T).isoDate, re(t2, E)) };
      o2 = Nn(t2);
      const e3 = tn(o2, t2, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], []);
      ({ isoDate: n2, time: r2 } = on(o2, e3, "constrain")), { offset: a2, timeZone: i2 } = e3, void 0 === a2 && (s2 = "wall");
    } else {
      let e3, d2, h2, u2, l2;
      if ({ year: h2, month: u2, day: l2, time: r2, calendar: o2, tzAnnotation: e3, offset: a2, z: d2 } = Mt(Ve(t2)), e3) i2 = Bn(e3), d2 ? s2 = "exact" : a2 || (s2 = "wall"), c2 = true;
      else if (d2) throw new RangeError("Z designator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");
      o2 || (o2 = "iso8601"), o2 = zo(o2), n2 = { year: h2, month: u2, day: l2 };
    }
    return void 0 === i2 ? { plainRelativeTo: pn(n2, o2) } : { zonedRelativeTo: $n(mn(n2, r2, s2, "option" === s2 ? sr(a2) : 0, i2, "compatible", "reject", c2), i2, o2) };
  }
  function Jt(e2) {
    return 0 !== re(e2, Y) ? "year" : 0 !== re(e2, R) ? "month" : 0 !== re(e2, S) ? "week" : 0 !== re(e2, j) ? "day" : 0 !== re(e2, k) ? "hour" : 0 !== re(e2, N) ? "minute" : 0 !== re(e2, x) ? "second" : 0 !== re(e2, L) ? "millisecond" : 0 !== re(e2, P) ? "microsecond" : "nanosecond";
  }
  function Gt(e2, t2) {
    return it.indexOf(e2) > it.indexOf(t2) ? t2 : e2;
  }
  function Kt(e2) {
    return "year" === e2 || "month" === e2 || "week" === e2;
  }
  function Vt(e2) {
    return Kt(e2) || "day" === e2 ? "date" : "time";
  }
  function Xt(e2) {
    return ce("%calendarImpl%")(e2);
  }
  function Qt(e2) {
    return ce("%calendarImpl%")(re(e2, E));
  }
  function en(e2, t2, n2 = "date") {
    const r2 = /* @__PURE__ */ Object.create(null), o2 = Xt(e2).isoToDate(t2, { year: true, monthCode: true, day: true });
    return r2.monthCode = o2.monthCode, "month-day" !== n2 && "date" !== n2 || (r2.day = o2.day), "year-month" !== n2 && "date" !== n2 || (r2.year = o2.year), r2;
  }
  function tn(e2, t2, n2, r2, o2) {
    const i2 = Xt(e2).extraFields(n2), a2 = n2.concat(r2, i2), s2 = /* @__PURE__ */ Object.create(null);
    let c2 = false;
    a2.sort();
    for (let e3 = 0; e3 < a2.length; e3++) {
      const n3 = a2[e3], r3 = t2[n3];
      if (void 0 !== r3) c2 = true, s2[n3] = (0, et[n3])(r3);
      else if ("partial" !== o2) {
        if (o2.includes(n3)) throw new TypeError(`required property '${n3}' missing or undefined`);
        s2[n3] = tt[n3];
      }
    }
    if ("partial" === o2 && !c2) throw new TypeError("no supported properties found");
    return s2;
  }
  function nn(e2, t2 = "complete") {
    const n2 = ["hour", "microsecond", "millisecond", "minute", "nanosecond", "second"];
    let r2 = false;
    const o2 = /* @__PURE__ */ Object.create(null);
    for (let i2 = 0; i2 < n2.length; i2++) {
      const a2 = n2[i2], s2 = e2[a2];
      void 0 !== s2 ? (o2[a2] = _e(s2), r2 = true) : "complete" === t2 && (o2[a2] = 0);
    }
    if (!r2) throw new TypeError("invalid time-like");
    return o2;
  }
  function rn(e2, t2) {
    if (Ae(e2)) {
      if (mt(e2)) return Lt(Zo(t2)), pn(re(e2, D), re(e2, E));
      if (wt(e2)) {
        const n4 = zn(re(e2, $), re(e2, b));
        return Lt(Zo(t2)), pn(n4.isoDate, re(e2, E));
      }
      if (yt(e2)) return Lt(Zo(t2)), pn(re(e2, T).isoDate, re(e2, E));
      const n3 = Nn(e2);
      return pn(Ln(n3, tn(n3, e2, ["year", "month", "monthCode", "day"], [], []), Lt(Zo(t2))), n3);
    }
    let { year: n2, month: r2, day: o2, calendar: i2, z: a2 } = Mt(Ve(e2));
    if (a2) throw new RangeError("Z designator not supported for PlainDate");
    return i2 || (i2 = "iso8601"), i2 = zo(i2), Lt(Zo(t2)), pn({ year: n2, month: r2, day: o2 }, i2);
  }
  function on(e2, t2, n2) {
    return xt(Ln(e2, t2, n2), jt(t2.hour, t2.minute, t2.second, t2.millisecond, t2.microsecond, t2.nanosecond, n2));
  }
  function an(e2, t2) {
    let n2, r2, o2;
    if (Ae(e2)) {
      if (yt(e2)) return Lt(Zo(t2)), wn(re(e2, T), re(e2, E));
      if (wt(e2)) {
        const n3 = zn(re(e2, $), re(e2, b));
        return Lt(Zo(t2)), wn(n3, re(e2, E));
      }
      if (mt(e2)) return Lt(Zo(t2)), wn(xt(re(e2, D), { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), re(e2, E));
      o2 = Nn(e2);
      const i2 = tn(o2, e2, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], []), a2 = Lt(Zo(t2));
      ({ isoDate: n2, time: r2 } = on(o2, i2, a2));
    } else {
      let i2, a2, s2, c2;
      if ({ year: a2, month: s2, day: c2, time: r2, calendar: o2, z: i2 } = Mt(Ve(e2)), i2) throw new RangeError("Z designator not supported for PlainDateTime");
      "start-of-day" === r2 && (r2 = { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), Ur(a2, s2, c2, r2.hour, r2.minute, r2.second, r2.millisecond, r2.microsecond, r2.nanosecond), o2 || (o2 = "iso8601"), o2 = zo(o2), Lt(Zo(t2)), n2 = { year: a2, month: s2, day: c2 };
    }
    return wn(xt(n2, r2), o2);
  }
  function sn(e2) {
    const t2 = ce("%Temporal.Duration%");
    if (lt(e2)) return new t2(re(e2, Y), re(e2, R), re(e2, S), re(e2, j), re(e2, k), re(e2, N), re(e2, x), re(e2, L), re(e2, P), re(e2, U));
    if (!Ae(e2)) return (function(e3) {
      const { years: t3, months: n3, weeks: r3, days: o2, hours: i2, minutes: a2, seconds: s2, milliseconds: c2, microseconds: d2, nanoseconds: h2 } = (function(e4) {
        const t4 = Ye.exec(e4);
        if (!t4) throw new RangeError(`invalid duration: ${e4}`);
        if (t4.every(((e5, t5) => t5 < 2 || void 0 === e5))) throw new RangeError(`invalid duration: ${e4}`);
        const n4 = "-" === t4[1] ? -1 : 1, r4 = void 0 === t4[2] ? 0 : _e(t4[2]) * n4, o3 = void 0 === t4[3] ? 0 : _e(t4[3]) * n4, i3 = void 0 === t4[4] ? 0 : _e(t4[4]) * n4, a3 = void 0 === t4[5] ? 0 : _e(t4[5]) * n4, s3 = void 0 === t4[6] ? 0 : _e(t4[6]) * n4, c3 = t4[7], d3 = t4[8], h3 = t4[9], u2 = t4[10], l2 = t4[11];
        let m2 = 0, f2 = 0, y2 = 0;
        if (void 0 !== c3) {
          if (d3 ?? h3 ?? u2 ?? l2) throw new RangeError("only the smallest unit can be fractional");
          y2 = 3600 * _e((c3 + "000000000").slice(0, 9)) * n4;
        } else if (m2 = void 0 === d3 ? 0 : _e(d3) * n4, void 0 !== h3) {
          if (u2 ?? l2) throw new RangeError("only the smallest unit can be fractional");
          y2 = 60 * _e((h3 + "000000000").slice(0, 9)) * n4;
        } else f2 = void 0 === u2 ? 0 : _e(u2) * n4, void 0 !== l2 && (y2 = _e((l2 + "000000000").slice(0, 9)) * n4);
        const p2 = y2 % 1e3, g2 = Math.trunc(y2 / 1e3) % 1e3, w2 = Math.trunc(y2 / 1e6) % 1e3;
        return f2 += Math.trunc(y2 / 1e9) % 60, m2 += Math.trunc(y2 / 6e10), zr(r4, o3, i3, a3, s3, m2, f2, w2, g2, p2), { years: r4, months: o3, weeks: i3, days: a3, hours: s3, minutes: m2, seconds: f2, milliseconds: w2, microseconds: g2, nanoseconds: p2 };
      })(e3);
      return new (ce("%Temporal.Duration%"))(t3, n3, r3, o2, i2, a2, s2, c2, d2, h2);
    })(Ve(e2));
    const n2 = { years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0, microseconds: 0, nanoseconds: 0 };
    let r2 = kt(e2);
    for (let e3 = 0; e3 < st.length; e3++) {
      const t3 = st[e3], o2 = r2[t3];
      void 0 !== o2 && (n2[t3] = o2);
    }
    return new t2(n2.years, n2.months, n2.weeks, n2.days, n2.hours, n2.minutes, n2.seconds, n2.milliseconds, n2.microseconds, n2.nanoseconds);
  }
  function cn(e2) {
    let t2;
    if (Ae(e2)) {
      if (ut(e2) || wt(e2)) return Cn(re(e2, b));
      t2 = Xe(e2);
    } else t2 = e2;
    const { year: n2, month: r2, day: o2, time: i2, offset: a2, z: s2 } = (function(e3) {
      const t3 = Mt(e3);
      if (!t3.z && !t3.offset) throw new RangeError("Temporal.Instant requires a time zone offset");
      return t3;
    })(Ve(t2)), { hour: c2 = 0, minute: d2 = 0, second: h2 = 0, millisecond: u2 = 0, microsecond: l2 = 0, nanosecond: m2 = 0 } = "start-of-day" === i2 ? {} : i2, f2 = $r(n2, r2, o2, c2, d2, h2, u2, l2, m2 - (s2 ? 0 : sr(a2)));
    return Kr(f2.isoDate), Cn(pr(f2));
  }
  function dn(e2, t2) {
    if (Ae(e2)) {
      if (gt(e2)) return Lt(Zo(t2)), bn(re(e2, D), re(e2, E));
      let n3;
      return ne(e2, E) ? n3 = re(e2, E) : (n3 = e2.calendar, void 0 === n3 && (n3 = "iso8601"), n3 = kn(n3)), bn(Un(n3, tn(n3, e2, ["year", "month", "monthCode", "day"], [], []), Lt(Zo(t2))), n3);
    }
    let { month: n2, day: r2, referenceISOYear: o2, calendar: i2 } = Ct(Ve(e2));
    if (void 0 === i2 && (i2 = "iso8601"), i2 = zo(i2), Lt(Zo(t2)), "iso8601" === i2) return bn({ year: 1972, month: n2, day: r2 }, i2);
    let a2 = { year: o2, month: n2, day: r2 };
    return Lr(a2), a2 = Un(i2, en(i2, a2, "month-day"), "constrain"), bn(a2, i2);
  }
  function hn(e2, t2) {
    let n2;
    if (Ae(e2)) {
      if (ft(e2)) return Lt(Zo(t2)), Tn(re(e2, M));
      if (yt(e2)) return Lt(Zo(t2)), Tn(re(e2, T).time);
      if (wt(e2)) {
        const n3 = zn(re(e2, $), re(e2, b));
        return Lt(Zo(t2)), Tn(n3.time);
      }
      const { hour: r2, minute: o2, second: i2, millisecond: a2, microsecond: s2, nanosecond: c2 } = nn(e2);
      n2 = jt(r2, o2, i2, a2, s2, c2, Lt(Zo(t2)));
    } else n2 = Et(Ve(e2)), Lt(Zo(t2));
    return Tn(n2);
  }
  function un(e2) {
    return void 0 === e2 ? { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 } : re(hn(e2), M);
  }
  function ln(e2, t2) {
    if (Ae(e2)) {
      if (pt(e2)) return Lt(Zo(t2)), En(re(e2, D), re(e2, E));
      const n3 = Nn(e2);
      return En(Pn(n3, tn(n3, e2, ["year", "month", "monthCode"], [], []), Lt(Zo(t2))), n3);
    }
    let { year: n2, month: r2, referenceISODay: o2, calendar: i2 } = It(Ve(e2));
    void 0 === i2 && (i2 = "iso8601"), i2 = zo(i2), Lt(Zo(t2));
    let a2 = { year: n2, month: r2, day: o2 };
    return Hr(a2), a2 = Pn(i2, en(i2, a2, "year-month"), "constrain"), En(a2, i2);
  }
  function mn(t2, n2, r2, o2, i2, a2, s2, c2) {
    if ("start-of-day" === n2) return _n(i2, t2);
    const d2 = xt(t2, n2);
    if ("wall" === r2 || "ignore" === s2) return An(i2, d2, a2);
    if ("exact" === r2 || "use" === s2) {
      const e2 = $r(t2.year, t2.month, t2.day, n2.hour, n2.minute, n2.second, n2.millisecond, n2.microsecond, n2.nanosecond - o2);
      Kr(e2.isoDate);
      const r3 = pr(e2);
      return Fr(r3), r3;
    }
    Kr(t2);
    const h2 = pr(d2), u2 = Wn(i2, d2);
    for (let t3 = 0; t3 < u2.length; t3++) {
      const n3 = u2[t3], r3 = import_jsbi.default.toNumber(import_jsbi.default.subtract(h2, n3)), i3 = Eo(r3, 6e10, "halfExpand");
      if (r3 === o2 || c2 && i3 === o2) return n3;
    }
    if ("reject" === s2) {
      const e2 = Hn(o2), t3 = nr(d2, "iso8601", "auto");
      throw new RangeError(`Offset ${e2} is invalid for ${t3} in ${i2}`);
    }
    return qn(u2, i2, d2, a2);
  }
  function fn(e2, t2) {
    let n2, r2, o2, i2, a2, s2, c2, d2 = false, h2 = "option";
    if (Ae(e2)) {
      if (wt(e2)) {
        const n3 = Zo(t2);
        return Pt(n3), Bt(n3, "reject"), Lt(n3), $n(re(e2, b), re(e2, $), re(e2, E));
      }
      a2 = Nn(e2);
      const d3 = tn(a2, e2, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], ["timeZone"]);
      ({ offset: i2, timeZone: o2 } = d3), void 0 === i2 && (h2 = "wall");
      const u3 = Zo(t2);
      s2 = Pt(u3), c2 = Bt(u3, "reject");
      const l2 = Lt(u3);
      ({ isoDate: n2, time: r2 } = on(a2, d3, l2));
    } else {
      let u3, l2, m2, f2, y2;
      ({ year: m2, month: f2, day: y2, time: r2, tzAnnotation: u3, offset: i2, z: l2, calendar: a2 } = (function(e3) {
        const t3 = Mt(e3);
        if (!t3.tzAnnotation) throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");
        return t3;
      })(Ve(e2))), o2 = Bn(u3), l2 ? h2 = "exact" : i2 || (h2 = "wall"), a2 || (a2 = "iso8601"), a2 = zo(a2), d2 = true;
      const p2 = Zo(t2);
      s2 = Pt(p2), c2 = Bt(p2, "reject"), Lt(p2), n2 = { year: m2, month: f2, day: y2 };
    }
    let u2 = 0;
    return "option" === h2 && (u2 = sr(i2)), $n(mn(n2, r2, h2, u2, o2, s2, c2, d2), o2, a2);
  }
  function yn(e2, t2, n2) {
    Lr(t2), te(e2), oe(e2, D, t2), oe(e2, E, n2), oe(e2, I, true);
  }
  function pn(e2, t2) {
    const n2 = ce("%Temporal.PlainDate%"), r2 = Object.create(n2.prototype);
    return yn(r2, e2, t2), r2;
  }
  function gn(e2, t2, n2) {
    Br(t2), te(e2), oe(e2, T, t2), oe(e2, E, n2);
  }
  function wn(e2, t2) {
    const n2 = ce("%Temporal.PlainDateTime%"), r2 = Object.create(n2.prototype);
    return gn(r2, e2, t2), r2;
  }
  function vn(e2, t2, n2) {
    Lr(t2), te(e2), oe(e2, D, t2), oe(e2, E, n2), oe(e2, O, true);
  }
  function bn(e2, t2) {
    const n2 = ce("%Temporal.PlainMonthDay%"), r2 = Object.create(n2.prototype);
    return vn(r2, e2, t2), r2;
  }
  function Dn(e2, t2) {
    te(e2), oe(e2, M, t2);
  }
  function Tn(e2) {
    const t2 = ce("%Temporal.PlainTime%"), n2 = Object.create(t2.prototype);
    return Dn(n2, e2), n2;
  }
  function Mn(e2, t2, n2) {
    Hr(t2), te(e2), oe(e2, D, t2), oe(e2, E, n2), oe(e2, C, true);
  }
  function En(e2, t2) {
    const n2 = ce("%Temporal.PlainYearMonth%"), r2 = Object.create(n2.prototype);
    return Mn(r2, e2, t2), r2;
  }
  function In(e2, t2) {
    Fr(t2), te(e2), oe(e2, b, t2);
  }
  function Cn(e2) {
    const t2 = ce("%Temporal.Instant%"), n2 = Object.create(t2.prototype);
    return In(n2, e2), n2;
  }
  function On(e2, t2, n2, r2) {
    Fr(t2), te(e2), oe(e2, b, t2), oe(e2, $, n2), oe(e2, E, r2);
  }
  function $n(e2, t2, n2 = "iso8601") {
    const r2 = ce("%Temporal.ZonedDateTime%"), o2 = Object.create(r2.prototype);
    return On(o2, e2, t2, n2), o2;
  }
  function Yn(e2) {
    return Qe.filter(((t2) => void 0 !== e2[t2]));
  }
  function Rn(e2, t2, n2) {
    const r2 = Yn(n2), o2 = Xt(e2).fieldKeysToIgnore(r2), i2 = /* @__PURE__ */ Object.create(null), a2 = Yn(t2);
    for (let e3 = 0; e3 < Qe.length; e3++) {
      let s2;
      const c2 = Qe[e3];
      a2.includes(c2) && !o2.includes(c2) && (s2 = t2[c2]), r2.includes(c2) && (s2 = n2[c2]), void 0 !== s2 && (i2[c2] = s2);
    }
    return i2;
  }
  function Sn(e2, t2, n2, r2) {
    const o2 = Xt(e2).dateAdd(t2, n2, r2);
    return Lr(o2), o2;
  }
  function jn(e2, t2, n2, r2) {
    return Xt(e2).dateUntil(t2, n2, r2);
  }
  function kn(e2) {
    if (Ae(e2) && ne(e2, E)) return re(e2, E);
    const t2 = Ve(e2);
    try {
      return zo(t2);
    } catch {
    }
    let n2;
    try {
      ({ calendar: n2 } = Mt(t2));
    } catch {
      try {
        ({ calendar: n2 } = Et(t2));
      } catch {
        try {
          ({ calendar: n2 } = It(t2));
        } catch {
          ({ calendar: n2 } = Ct(t2));
        }
      }
    }
    return n2 || (n2 = "iso8601"), zo(n2);
  }
  function Nn(e2) {
    if (ne(e2, E)) return re(e2, E);
    const { calendar: t2 } = e2;
    return void 0 === t2 ? "iso8601" : kn(t2);
  }
  function xn(e2, t2) {
    return zo(e2) === zo(t2);
  }
  function Ln(e2, t2, n2) {
    const r2 = Xt(e2);
    r2.resolveFields(t2, "date");
    const o2 = r2.dateToISO(t2, n2);
    return Lr(o2), o2;
  }
  function Pn(e2, t2, n2) {
    const r2 = Xt(e2);
    r2.resolveFields(t2, "year-month"), t2.day = 1;
    const o2 = r2.dateToISO(t2, n2);
    return Hr(o2), o2;
  }
  function Un(e2, t2, n2) {
    const r2 = Xt(e2);
    r2.resolveFields(t2, "month-day");
    const o2 = r2.monthDayToISOReferenceDate(t2, n2);
    return Lr(o2), o2;
  }
  function Bn(e2) {
    if (Ae(e2) && wt(e2)) return re(e2, $);
    const t2 = Ve(e2);
    if ("UTC" === t2) return "UTC";
    const { tzName: n2, offsetMinutes: r2 } = (function(e3) {
      const { tzAnnotation: t3, offset: n3, z: r3 } = (function(e4) {
        if (Ot.test(e4)) return { tzAnnotation: e4, offset: void 0, z: false };
        try {
          const { tzAnnotation: t4, offset: n4, z: r4 } = Mt(e4);
          if (r4 || t4 || n4) return { tzAnnotation: t4, offset: n4, z: r4 };
        } catch {
        }
        Yt(e4);
      })(e3);
      return t3 ? Rt(t3) : r3 ? Rt("UTC") : n3 ? Rt(n3) : void 0;
    })(t2);
    if (void 0 !== r2) return mr(r2);
    const o2 = hr(n2);
    if (!o2) throw new RangeError(`Unrecognized time zone ${n2}`);
    return o2.identifier;
  }
  function Zn(e2, t2) {
    if (e2 === t2) return true;
    const n2 = Rt(e2).offsetMinutes, r2 = Rt(t2).offsetMinutes;
    if (void 0 === n2 && void 0 === r2) {
      const n3 = hr(t2);
      if (!n3) return false;
      const r3 = hr(e2);
      return !!r3 && r3.primaryIdentifier === n3.primaryIdentifier;
    }
    return n2 === r2;
  }
  function Fn(e2, t2) {
    const n2 = Rt(e2).offsetMinutes;
    return void 0 !== n2 ? 6e10 * n2 : lr(e2, t2);
  }
  function Hn(e2) {
    const t2 = e2 < 0 ? "-" : "+", n2 = Math.abs(e2), r2 = Math.floor(n2 / 36e11), o2 = Math.floor(n2 / 6e10) % 60, i2 = Math.floor(n2 / 1e9) % 60, a2 = n2 % 1e9;
    return `${t2}${Vn(r2, o2, i2, a2, 0 === i2 && 0 === a2 ? "minute" : "auto")}`;
  }
  function zn(e2, t2) {
    const n2 = Fn(e2, t2);
    let { isoDate: { year: r2, month: o2, day: i2 }, time: { hour: a2, minute: s2, second: c2, millisecond: d2, microsecond: h2, nanosecond: u2 } } = gr(t2);
    return $r(r2, o2, i2, a2, s2, c2, d2, h2, u2 + n2);
  }
  function An(e2, t2, n2) {
    return qn(Wn(e2, t2), e2, t2, n2);
  }
  function qn(t2, n2, r2, o2) {
    const i2 = t2.length;
    if (1 === i2) return t2[0];
    if (i2) switch (o2) {
      case "compatible":
      case "earlier":
        return t2[0];
      case "later":
        return t2[i2 - 1];
      case "reject":
        throw new RangeError("multiple instants found");
    }
    if ("reject" === o2) throw new RangeError("multiple instants found");
    const a2 = pr(r2), s2 = import_jsbi.default.subtract(a2, l);
    Fr(s2);
    const c2 = Fn(n2, s2), d2 = import_jsbi.default.add(a2, l);
    Fr(d2);
    const h2 = Fn(n2, d2) - c2;
    switch (o2) {
      case "earlier": {
        const e2 = TimeDuration.fromComponents(0, 0, 0, 0, 0, -h2), t3 = fo(r2.time, e2);
        return Wn(n2, xt(Or(r2.isoDate.year, r2.isoDate.month, r2.isoDate.day + t3.deltaDays), t3))[0];
      }
      case "compatible":
      case "later": {
        const e2 = TimeDuration.fromComponents(0, 0, 0, 0, 0, h2), t3 = fo(r2.time, e2), o3 = Wn(n2, xt(Or(r2.isoDate.year, r2.isoDate.month, r2.isoDate.day + t3.deltaDays), t3));
        return o3[o3.length - 1];
      }
    }
  }
  function Wn(t2, n2) {
    if ("UTC" === t2) return Kr(n2.isoDate), [pr(n2)];
    const r2 = Rt(t2).offsetMinutes;
    if (void 0 !== r2) {
      const e2 = $r(n2.isoDate.year, n2.isoDate.month, n2.isoDate.day, n2.time.hour, n2.time.minute - r2, n2.time.second, n2.time.millisecond, n2.time.microsecond, n2.time.nanosecond);
      Kr(e2.isoDate);
      const t3 = pr(e2);
      return Fr(t3), [t3];
    }
    return Kr(n2.isoDate), (function(t3, n3) {
      let r3 = pr(n3), o2 = import_jsbi.default.subtract(r3, l);
      import_jsbi.default.lessThan(o2, xe) && (o2 = r3);
      let i2 = import_jsbi.default.add(r3, l);
      import_jsbi.default.greaterThan(i2, Ne) && (i2 = r3);
      const a2 = lr(t3, o2), s2 = lr(t3, i2), c2 = (a2 === s2 ? [a2] : [a2, s2]).map(((o3) => {
        const i3 = import_jsbi.default.subtract(r3, import_jsbi.default.BigInt(o3)), a3 = (function(e2, t4) {
          const { epochMilliseconds: n4, time: { millisecond: r4, microsecond: o4, nanosecond: i4 } } = gr(t4), { year: a4, month: s3, day: c3, hour: d2, minute: h2, second: u2 } = br(e2, n4);
          return $r(a4, s3, c3, d2, h2, u2, r4, o4, i4);
        })(t3, i3);
        if (0 === jo(n3, a3)) return Fr(i3), i3;
      }));
      return c2.filter(((e2) => void 0 !== e2));
    })(t2, n2);
  }
  function _n(t2, n2) {
    const r2 = xt(n2, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), o2 = Wn(t2, r2);
    if (o2.length) return o2[0];
    const i2 = pr(r2), a2 = import_jsbi.default.subtract(i2, l);
    return Fr(a2), wr(t2, a2);
  }
  function Jn(e2) {
    let t2;
    return t2 = e2 < 0 || e2 > 9999 ? (e2 < 0 ? "-" : "+") + Ke(Math.abs(e2), 6) : Ke(e2, 4), t2;
  }
  function Gn(e2) {
    return Ke(e2, 2);
  }
  function Kn(e2, t2) {
    let n2;
    if ("auto" === t2) {
      if (0 === e2) return "";
      n2 = Ke(e2, 9).replace(/0+$/, "");
    } else {
      if (0 === t2) return "";
      n2 = Ke(e2, 9).slice(0, t2);
    }
    return `.${n2}`;
  }
  function Vn(e2, t2, n2, r2, o2) {
    let i2 = `${Gn(e2)}:${Gn(t2)}`;
    return "minute" === o2 || (i2 += `:${Gn(n2)}`, i2 += Kn(r2, o2)), i2;
  }
  function Xn(e2, t2, n2) {
    let r2 = t2;
    void 0 === r2 && (r2 = "UTC");
    const o2 = re(e2, b), i2 = nr(zn(r2, o2), "iso8601", n2, "never");
    let a2 = "Z";
    return void 0 !== t2 && (a2 = fr(Fn(r2, o2))), `${i2}${a2}`;
  }
  function Qn(e2, t2) {
    const n2 = re(e2, Y), r2 = re(e2, R), o2 = re(e2, S), i2 = re(e2, j), a2 = re(e2, k), s2 = re(e2, N), c2 = Mr(e2);
    let d2 = "";
    0 !== n2 && (d2 += `${Math.abs(n2)}Y`), 0 !== r2 && (d2 += `${Math.abs(r2)}M`), 0 !== o2 && (d2 += `${Math.abs(o2)}W`), 0 !== i2 && (d2 += `${Math.abs(i2)}D`);
    let h2 = "";
    0 !== a2 && (h2 += `${Math.abs(a2)}H`), 0 !== s2 && (h2 += `${Math.abs(s2)}M`);
    const u2 = TimeDuration.fromComponents(0, 0, re(e2, x), re(e2, L), re(e2, P), re(e2, U));
    u2.isZero() && !["second", "millisecond", "microsecond", "nanosecond"].includes(Jt(e2)) && "auto" === t2 || (h2 += `${Math.abs(u2.sec)}${Kn(Math.abs(u2.subsec), t2)}S`);
    let l2 = `${c2 < 0 ? "-" : ""}P${d2}`;
    return h2 && (l2 = `${l2}T${h2}`), l2;
  }
  function er(e2, t2 = "auto") {
    const { year: n2, month: r2, day: o2 } = re(e2, D);
    return `${Jn(n2)}-${Gn(r2)}-${Gn(o2)}${Dt(re(e2, E), t2)}`;
  }
  function tr({ hour: e2, minute: t2, second: n2, millisecond: r2, microsecond: o2, nanosecond: i2 }, a2) {
    return Vn(e2, t2, n2, 1e6 * r2 + 1e3 * o2 + i2, a2);
  }
  function nr(e2, t2, n2, r2 = "auto") {
    const { isoDate: { year: o2, month: i2, day: a2 }, time: { hour: s2, minute: c2, second: d2, millisecond: h2, microsecond: u2, nanosecond: l2 } } = e2;
    return `${Jn(o2)}-${Gn(i2)}-${Gn(a2)}T${Vn(s2, c2, d2, 1e6 * h2 + 1e3 * u2 + l2, n2)}${Dt(t2, r2)}`;
  }
  function rr(e2, t2 = "auto") {
    const { year: n2, month: r2, day: o2 } = re(e2, D);
    let i2 = `${Gn(r2)}-${Gn(o2)}`;
    const a2 = re(e2, E);
    "always" !== t2 && "critical" !== t2 && "iso8601" === a2 || (i2 = `${Jn(n2)}-${i2}`);
    const s2 = Dt(a2, t2);
    return s2 && (i2 += s2), i2;
  }
  function or(e2, t2 = "auto") {
    const { year: n2, month: r2, day: o2 } = re(e2, D);
    let i2 = `${Jn(n2)}-${Gn(r2)}`;
    const a2 = re(e2, E);
    "always" !== t2 && "critical" !== t2 && "iso8601" === a2 || (i2 += `-${Gn(o2)}`);
    const s2 = Dt(a2, t2);
    return s2 && (i2 += s2), i2;
  }
  function ir(e2, t2, n2 = "auto", r2 = "auto", o2 = "auto", i2 = void 0) {
    let a2 = re(e2, b);
    if (i2) {
      const { unit: e3, increment: t3, roundingMode: n3 } = i2;
      a2 = Io(a2, t3, e3, n3);
    }
    const s2 = re(e2, $), c2 = Fn(s2, a2);
    let d2 = nr(zn(s2, a2), "iso8601", t2, "never");
    return "never" !== o2 && (d2 += fr(c2)), "never" !== r2 && (d2 += `[${"critical" === r2 ? "!" : ""}${s2}]`), d2 += Dt(re(e2, E), n2), d2;
  }
  function ar(e2) {
    return $t.test(e2);
  }
  function sr(e2) {
    const t2 = _o.exec(e2);
    if (!t2) throw new RangeError(`invalid time zone offset: ${e2}; must match \xB1HH:MM[:SS.SSSSSSSSS]`);
    return ("-" === t2[1] ? -1 : 1) * (1e9 * (60 * (60 * +t2[2] + +(t2[3] || 0)) + +(t2[4] || 0)) + +((t2[5] || 0) + "000000000").slice(0, 9));
  }
  var cr;
  var dr = Object.assign(/* @__PURE__ */ Object.create(null), { "/": true, "-": true, _: true });
  function hr(e2) {
    if (void 0 === cr) {
      const e3 = Intl.supportedValuesOf?.("timeZone");
      if (e3) {
        cr = /* @__PURE__ */ new Map();
        for (let t3 = 0; t3 < e3.length; t3++) {
          const n3 = e3[t3];
          cr.set(Ao(n3), n3);
        }
      } else cr = null;
    }
    const t2 = Ao(e2);
    let n2 = cr?.get(t2);
    if (n2) return { identifier: n2, primaryIdentifier: n2 };
    try {
      n2 = ht(e2).resolvedOptions().timeZone;
    } catch {
      return;
    }
    if ("antarctica/south_pole" === t2 && (n2 = "Antarctica/McMurdo"), ze.has(e2)) throw new RangeError(`${e2} is a legacy time zone identifier from ICU. Use ${n2} instead`);
    const r2 = [...t2].map(((e3, n3) => 0 === n3 || dr[t2[n3 - 1]] ? e3.toUpperCase() : e3)).join("").split("/");
    if (1 === r2.length) return "gb-eire" === t2 ? { identifier: "GB-Eire", primaryIdentifier: n2 } : { identifier: t2.length <= 3 || /[-0-9]/.test(t2) ? t2.toUpperCase() : r2[0], primaryIdentifier: n2 };
    if ("Etc" === r2[0]) return { identifier: `Etc/${["Zulu", "Greenwich", "Universal"].includes(r2[1]) ? r2[1] : r2[1].toUpperCase()}`, primaryIdentifier: n2 };
    if ("Us" === r2[0]) return { identifier: `US/${r2[1]}`, primaryIdentifier: n2 };
    const o2 = /* @__PURE__ */ new Map([["Act", "ACT"], ["Lhi", "LHI"], ["Nsw", "NSW"], ["Dar_Es_Salaam", "Dar_es_Salaam"], ["Port_Of_Spain", "Port_of_Spain"], ["Port-Au-Prince", "Port-au-Prince"], ["Isle_Of_Man", "Isle_of_Man"], ["Comodrivadavia", "ComodRivadavia"], ["Knox_In", "Knox_IN"], ["Dumontdurville", "DumontDUrville"], ["Mcmurdo", "McMurdo"], ["Denoronha", "DeNoronha"], ["Easterisland", "EasterIsland"], ["Bajanorte", "BajaNorte"], ["Bajasur", "BajaSur"]]);
    return r2[1] = o2.get(r2[1]) ?? r2[1], r2.length > 2 && (r2[2] = o2.get(r2[2]) ?? r2[2]), { identifier: r2.join("/"), primaryIdentifier: n2 };
  }
  function ur(e2, t2) {
    const { year: n2, month: r2, day: o2, hour: i2, minute: a2, second: s2 } = br(e2, t2);
    let c2 = t2 % 1e3;
    return c2 < 0 && (c2 += 1e3), 1e6 * (yr({ isoDate: { year: n2, month: r2, day: o2 }, time: { hour: i2, minute: a2, second: s2, millisecond: c2 } }) - t2);
  }
  function lr(e2, t2) {
    return ur(e2, No(t2, "floor"));
  }
  function mr(e2) {
    const t2 = e2 < 0 ? "-" : "+", n2 = Math.abs(e2);
    return `${t2}${Vn(Math.floor(n2 / 60), n2 % 60, 0, 0, "minute")}`;
  }
  function fr(e2) {
    return mr(Eo(e2, je, "halfExpand") / 6e10);
  }
  function yr({ isoDate: { year: e2, month: t2, day: n2 }, time: { hour: r2, minute: o2, second: i2, millisecond: a2 } }) {
    const s2 = e2 % 400, c2 = (e2 - s2) / 400, d2 = /* @__PURE__ */ new Date();
    return d2.setUTCHours(r2, o2, i2, a2), d2.setUTCFullYear(s2, t2 - 1, n2), d2.getTime() + Ue * c2;
  }
  function pr(t2) {
    const n2 = yr(t2), r2 = 1e3 * t2.time.microsecond + t2.time.nanosecond;
    return import_jsbi.default.add(xo(n2), import_jsbi.default.BigInt(r2));
  }
  function gr(t2) {
    let n2 = No(t2, "trunc"), r2 = import_jsbi.default.toNumber(import_jsbi.default.remainder(t2, c));
    r2 < 0 && (r2 += 1e6, n2 -= 1);
    const o2 = Math.floor(r2 / 1e3) % 1e3, i2 = r2 % 1e3, a2 = new Date(n2);
    return { epochMilliseconds: n2, isoDate: { year: a2.getUTCFullYear(), month: a2.getUTCMonth() + 1, day: a2.getUTCDate() }, time: { hour: a2.getUTCHours(), minute: a2.getUTCMinutes(), second: a2.getUTCSeconds(), millisecond: a2.getUTCMilliseconds(), microsecond: o2, nanosecond: i2 } };
  }
  function wr(e2, t2) {
    if ("UTC" === e2) return null;
    const n2 = No(t2, "floor");
    if (n2 < Fe) return wr(e2, xo(Fe));
    const r2 = Date.now(), o2 = Math.max(n2, r2) + 366 * Re * 3;
    let i2 = n2, a2 = ur(e2, i2), s2 = i2, c2 = a2;
    for (; a2 === c2 && i2 < o2; ) {
      if (s2 = i2 + 2 * Re * 7, s2 > ke) return null;
      c2 = ur(e2, s2), a2 === c2 && (i2 = s2);
    }
    return a2 === c2 ? null : xo(Jo(((t3) => ur(e2, t3)), i2, s2, a2, c2));
  }
  function vr(t2, n2) {
    if ("UTC" === t2) return null;
    const r2 = No(n2, "ceil"), o2 = Date.now(), i2 = o2 + 366 * Re * 3;
    if (r2 > i2) {
      const n3 = vr(t2, xo(i2));
      if (null === n3 || import_jsbi.default.lessThan(n3, xo(o2))) return n3;
    }
    if ("Africa/Casablanca" === t2 || "Africa/El_Aaiun" === t2) {
      const e2 = Date.UTC(2088, 0, 1);
      if (e2 < r2) return vr(t2, xo(e2));
    }
    let a2 = r2 - 1;
    if (a2 < Fe) return null;
    let s2 = ur(t2, a2), c2 = a2, d2 = s2;
    for (; s2 === d2 && a2 > Fe; ) {
      if (c2 = a2 - 2 * Re * 7, c2 < Fe) return null;
      d2 = ur(t2, c2), s2 === d2 && (a2 = c2);
    }
    return s2 === d2 ? null : xo(Jo(((e2) => ur(t2, e2)), c2, a2, d2, s2));
  }
  function br(e2, t2) {
    return (function(e3) {
      const t3 = e3.split(/[^\w]+/);
      if (7 !== t3.length) throw new RangeError(`expected 7 parts in "${e3}`);
      const n2 = +t3[0], r2 = +t3[1];
      let o2 = +t3[2];
      const i2 = t3[3];
      if ("b" === i2[0] || "B" === i2[0]) o2 = 1 - o2;
      else if ("a" !== i2[0] && "A" !== i2[0]) throw new RangeError(`Unknown era ${i2} in "${e3}`);
      const a2 = "24" === t3[4] ? 0 : +t3[4], s2 = +t3[5], c2 = +t3[6];
      if (!(Number.isFinite(o2) && Number.isFinite(n2) && Number.isFinite(r2) && Number.isFinite(a2) && Number.isFinite(s2) && Number.isFinite(c2))) throw new RangeError(`Invalid number in "${e3}`);
      return { year: o2, month: n2, day: r2, hour: a2, minute: s2, second: c2 };
    })(ht(e2).format(t2));
  }
  function Dr(e2) {
    return void 0 !== e2 && !(e2 % 4 != 0 || e2 % 100 == 0 && e2 % 400 != 0);
  }
  function Tr(e2, t2) {
    return { standard: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], leapyear: [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] }[Dr(e2) ? "leapyear" : "standard"][t2 - 1];
  }
  function Mr(e2) {
    const t2 = [re(e2, Y), re(e2, R), re(e2, S), re(e2, j), re(e2, k), re(e2, N), re(e2, x), re(e2, L), re(e2, P), re(e2, U)];
    for (let e3 = 0; e3 < t2.length; e3++) {
      const n2 = t2[e3];
      if (0 !== n2) return n2 < 0 ? -1 : 1;
    }
    return 0;
  }
  function Er(e2) {
    const t2 = ["years", "months", "weeks", "days"];
    for (let n2 = 0; n2 < t2.length; n2++) {
      const r2 = e2[t2[n2]];
      if (0 !== r2) return r2 < 0 ? -1 : 1;
    }
    return 0;
  }
  function Ir(e2) {
    const t2 = Er(e2.date);
    return 0 !== t2 ? t2 : e2.time.sign();
  }
  function Cr(e2, t2) {
    let n2 = e2, r2 = t2;
    if (!Number.isFinite(n2) || !Number.isFinite(r2)) throw new RangeError("infinity is out of range");
    return r2 -= 1, n2 += Math.floor(r2 / 12), r2 %= 12, r2 < 0 && (r2 += 12), r2 += 1, { year: n2, month: r2 };
  }
  function Or(e2, t2, n2) {
    let r2 = e2, o2 = t2, i2 = n2;
    if (!Number.isFinite(i2)) throw new RangeError("infinity is out of range");
    ({ year: r2, month: o2 } = Cr(r2, o2));
    const a2 = 146097;
    if (Math.abs(i2) > a2) {
      const e3 = Math.trunc(i2 / a2);
      r2 += 400 * e3, i2 -= e3 * a2;
    }
    let s2 = 0, c2 = o2 > 2 ? r2 : r2 - 1;
    for (; s2 = Dr(c2) ? 366 : 365, i2 < -s2; ) r2 -= 1, c2 -= 1, i2 += s2;
    for (c2 += 1; s2 = Dr(c2) ? 366 : 365, i2 > s2; ) r2 += 1, c2 += 1, i2 -= s2;
    for (; i2 < 1; ) ({ year: r2, month: o2 } = Cr(r2, o2 - 1)), i2 += Tr(r2, o2);
    for (; i2 > Tr(r2, o2); ) i2 -= Tr(r2, o2), { year: r2, month: o2 } = Cr(r2, o2 + 1);
    return { year: r2, month: o2, day: i2 };
  }
  function $r(e2, t2, n2, r2, o2, i2, a2, s2, c2) {
    const d2 = Yr(r2, o2, i2, a2, s2, c2);
    return xt(Or(e2, t2, n2 + d2.deltaDays), d2);
  }
  function Yr(e2, t2, n2, r2, o2, i2) {
    let a2, s2 = e2, c2 = t2, d2 = n2, h2 = r2, u2 = o2, l2 = i2;
    ({ div: a2, mod: l2 } = de(l2, 3)), u2 += a2, l2 < 0 && (u2 -= 1, l2 += 1e3), { div: a2, mod: u2 } = de(u2, 3), h2 += a2, u2 < 0 && (h2 -= 1, u2 += 1e3), d2 += Math.trunc(h2 / 1e3), h2 %= 1e3, h2 < 0 && (d2 -= 1, h2 += 1e3), c2 += Math.trunc(d2 / 60), d2 %= 60, d2 < 0 && (c2 -= 1, d2 += 60), s2 += Math.trunc(c2 / 60), c2 %= 60, c2 < 0 && (s2 -= 1, c2 += 60);
    let m2 = Math.trunc(s2 / 24);
    return s2 %= 24, s2 < 0 && (m2 -= 1, s2 += 24), m2 += 0, s2 += 0, c2 += 0, d2 += 0, h2 += 0, u2 += 0, l2 += 0, { deltaDays: m2, hour: s2, minute: c2, second: d2, millisecond: h2, microsecond: u2, nanosecond: l2 };
  }
  function Rr(e2, t2) {
    const n2 = Nt(e2, 0);
    if (0 === Er(n2)) return e2.days;
    const r2 = re(t2, D), o2 = Sn(re(t2, E), r2, n2, "constrain"), i2 = Gr(r2.year, r2.month - 1, r2.day), a2 = Gr(o2.year, o2.month - 1, o2.day) - i2;
    return e2.days + a2;
  }
  function Sr(e2) {
    return new (ce("%Temporal.Duration%"))(-re(e2, Y), -re(e2, R), -re(e2, S), -re(e2, j), -re(e2, k), -re(e2, N), -re(e2, x), -re(e2, L), -re(e2, P), -re(e2, U));
  }
  function jr(e2, t2, n2) {
    return Math.min(n2, Math.max(t2, e2));
  }
  function kr(e2, t2, n2) {
    const r2 = jr(t2, 1, 12);
    return { year: e2, month: r2, day: jr(n2, 1, Tr(e2, r2)) };
  }
  function Nr(e2, t2, n2) {
    if (e2 < t2 || e2 > n2) throw new RangeError(`value out of range: ${t2} <= ${e2} <= ${n2}`);
  }
  function xr(e2, t2, n2) {
    Nr(t2, 1, 12), Nr(n2, 1, Tr(e2, t2));
  }
  function Lr(e2) {
    Br(xt(e2, { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }));
  }
  function Pr(e2, t2, n2, r2, o2, i2) {
    Nr(e2, 0, 23), Nr(t2, 0, 59), Nr(n2, 0, 59), Nr(r2, 0, 999), Nr(o2, 0, 999), Nr(i2, 0, 999);
  }
  function Ur(e2, t2, n2, r2, o2, i2, a2, s2, c2) {
    xr(e2, t2, n2), Pr(r2, o2, i2, a2, s2, c2);
  }
  function Br(t2) {
    const n2 = pr(t2);
    (import_jsbi.default.lessThan(n2, Le) || import_jsbi.default.greaterThan(n2, Pe)) && Fr(n2);
  }
  function Zr(e2) {
    pr(e2);
  }
  function Fr(t2) {
    if (import_jsbi.default.lessThan(t2, xe) || import_jsbi.default.greaterThan(t2, Ne)) throw new RangeError("date/time value is outside of supported range");
  }
  function Hr({ year: e2, month: t2 }) {
    Nr(e2, Be, Ze), e2 === Be ? Nr(t2, 4, 12) : e2 === Ze && Nr(t2, 1, 9);
  }
  function zr(e2, t2, n2, r2, o2, i2, a2, s2, c2, d2) {
    let h2 = 0;
    const u2 = [e2, t2, n2, r2, o2, i2, a2, s2, c2, d2];
    for (let e3 = 0; e3 < u2.length; e3++) {
      const t3 = u2[e3];
      if (t3 === 1 / 0 || t3 === -1 / 0) throw new RangeError("infinite values not allowed as duration fields");
      if (0 !== t3) {
        const e4 = t3 < 0 ? -1 : 1;
        if (0 !== h2 && e4 !== h2) throw new RangeError("mixed-sign values not allowed as duration fields");
        h2 = e4;
      }
    }
    if (Math.abs(e2) >= 2 ** 32 || Math.abs(t2) >= 2 ** 32 || Math.abs(n2) >= 2 ** 32) throw new RangeError("years, months, and weeks must be < 2\xB3\xB2");
    const l2 = de(s2, 3), m2 = de(c2, 6), f2 = de(d2, 9), y2 = de(1e6 * l2.mod + 1e3 * m2.mod + f2.mod, 9).div, p2 = 86400 * r2 + 3600 * o2 + 60 * i2 + a2 + l2.div + m2.div + f2.div + y2;
    if (!Number.isSafeInteger(p2)) throw new RangeError("total of duration time units cannot exceed 9007199254740991.999999999 s");
  }
  function Ar(e2) {
    return { date: { years: re(e2, Y), months: re(e2, R), weeks: re(e2, S), days: re(e2, j) }, time: TimeDuration.fromComponents(re(e2, k), re(e2, N), re(e2, x), re(e2, L), re(e2, P), re(e2, U)) };
  }
  function qr(e2) {
    const t2 = TimeDuration.fromComponents(re(e2, k), re(e2, N), re(e2, x), re(e2, L), re(e2, P), re(e2, U)).add24HourDays(re(e2, j));
    return { date: { years: re(e2, Y), months: re(e2, R), weeks: re(e2, S), days: 0 }, time: t2 };
  }
  function Wr(e2) {
    const t2 = qr(e2), n2 = Math.trunc(t2.time.sec / 86400);
    return zr(t2.date.years, t2.date.months, t2.date.weeks, n2, 0, 0, 0, 0, 0, 0), { ...t2.date, days: n2 };
  }
  function _r(e2, t2) {
    const n2 = e2.time.sign();
    let r2 = e2.time.abs().subsec, o2 = 0, i2 = 0, a2 = e2.time.abs().sec, s2 = 0, c2 = 0, d2 = 0;
    switch (t2) {
      case "year":
      case "month":
      case "week":
      case "day":
        o2 = Math.trunc(r2 / 1e3), r2 %= 1e3, i2 = Math.trunc(o2 / 1e3), o2 %= 1e3, a2 += Math.trunc(i2 / 1e3), i2 %= 1e3, s2 = Math.trunc(a2 / 60), a2 %= 60, c2 = Math.trunc(s2 / 60), s2 %= 60, d2 = Math.trunc(c2 / 24), c2 %= 24;
        break;
      case "hour":
        o2 = Math.trunc(r2 / 1e3), r2 %= 1e3, i2 = Math.trunc(o2 / 1e3), o2 %= 1e3, a2 += Math.trunc(i2 / 1e3), i2 %= 1e3, s2 = Math.trunc(a2 / 60), a2 %= 60, c2 = Math.trunc(s2 / 60), s2 %= 60;
        break;
      case "minute":
        o2 = Math.trunc(r2 / 1e3), r2 %= 1e3, i2 = Math.trunc(o2 / 1e3), o2 %= 1e3, a2 += Math.trunc(i2 / 1e3), i2 %= 1e3, s2 = Math.trunc(a2 / 60), a2 %= 60;
        break;
      case "second":
        o2 = Math.trunc(r2 / 1e3), r2 %= 1e3, i2 = Math.trunc(o2 / 1e3), o2 %= 1e3, a2 += Math.trunc(i2 / 1e3), i2 %= 1e3;
        break;
      case "millisecond":
        o2 = Math.trunc(r2 / 1e3), r2 %= 1e3, i2 = he(a2, 3, Math.trunc(o2 / 1e3)), o2 %= 1e3, a2 = 0;
        break;
      case "microsecond":
        o2 = he(a2, 6, Math.trunc(r2 / 1e3)), r2 %= 1e3, a2 = 0;
        break;
      case "nanosecond":
        r2 = he(a2, 9, r2), a2 = 0;
    }
    return new (ce("%Temporal.Duration%"))(e2.date.years, e2.date.months, e2.date.weeks, e2.date.days + n2 * d2, n2 * c2, n2 * s2, n2 * a2, n2 * i2, n2 * o2, n2 * r2);
  }
  function Jr(e2, t2) {
    return Er(e2), t2.sign(), { date: e2, time: t2 };
  }
  function Gr(e2, t2, n2) {
    return yr({ isoDate: { year: e2, month: t2 + 1, day: n2 }, time: { hour: 0, minute: 0, second: 0, millisecond: 0 } }) / Re;
  }
  function Kr({ year: e2, month: t2, day: n2 }) {
    if (Math.abs(Gr(e2, t2 - 1, n2)) > 1e8) throw new RangeError("date/time value is outside the supported range");
  }
  function Vr(e2, t2) {
    const n2 = t2.hour - e2.hour, r2 = t2.minute - e2.minute, o2 = t2.second - e2.second, i2 = t2.millisecond - e2.millisecond, a2 = t2.microsecond - e2.microsecond, s2 = t2.nanosecond - e2.nanosecond;
    return TimeDuration.fromComponents(n2, r2, o2, i2, a2, s2);
  }
  function Xr(e2, t2, n2, r2, o2) {
    let i2 = TimeDuration.fromEpochNsDiff(t2, e2);
    return i2 = $o(i2, n2, r2, o2), Jr({ years: 0, months: 0, weeks: 0, days: 0 }, i2);
  }
  function Qr(e2, t2, n2, r2) {
    Zr(e2), Zr(t2);
    let o2 = Vr(e2.time, t2.time);
    const i2 = o2.sign(), a2 = Ro(e2.isoDate, t2.isoDate);
    let s2 = t2.isoDate;
    a2 === i2 && (s2 = Or(s2.year, s2.month, s2.day + i2), o2 = o2.add24HourDays(-i2));
    const c2 = Gt("day", r2), d2 = jn(n2, e2.isoDate, s2, c2);
    return r2 !== c2 && (o2 = o2.add24HourDays(d2.days), d2.days = 0), Jr(d2, o2);
  }
  function eo(n2, r2, o2, i2, a2) {
    const s2 = import_jsbi.default.subtract(r2, n2);
    if (import_jsbi.default.equal(s2, t)) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: TimeDuration.ZERO };
    const c2 = import_jsbi.default.lessThan(s2, t) ? -1 : 1, d2 = zn(o2, n2), h2 = zn(o2, r2);
    let u2, l2 = 0, m2 = 1 === c2 ? 2 : 1, f2 = Vr(d2.time, h2.time);
    for (f2.sign() === -c2 && l2++; l2 <= m2; l2++) {
      u2 = xt(Or(h2.isoDate.year, h2.isoDate.month, h2.isoDate.day - l2 * c2), d2.time);
      const e2 = An(o2, u2, "compatible");
      if (f2 = TimeDuration.fromEpochNsDiff(r2, e2), f2.sign() !== -c2) break;
    }
    const y2 = Gt("day", a2);
    return Jr(jn(i2, d2.isoDate, u2.isoDate, y2), f2);
  }
  function to(t2, n2, r2, o2, i2, a2, s2, c2, d2) {
    let h2, u2, l2, m2, f2 = n2;
    switch (c2) {
      case "year": {
        const e2 = Eo(f2.date.years, s2, "trunc");
        h2 = e2, u2 = e2 + s2 * t2, l2 = { years: h2, months: 0, weeks: 0, days: 0 }, m2 = { ...l2, years: u2 };
        break;
      }
      case "month": {
        const e2 = Eo(f2.date.months, s2, "trunc");
        h2 = e2, u2 = e2 + s2 * t2, l2 = Nt(f2.date, 0, 0, h2), m2 = Nt(f2.date, 0, 0, u2);
        break;
      }
      case "week": {
        const e2 = Nt(f2.date, 0, 0), n3 = Sn(a2, o2.isoDate, e2, "constrain"), r3 = jn(a2, n3, Or(n3.year, n3.month, n3.day + f2.date.days), "week"), i3 = Eo(f2.date.weeks + r3.weeks, s2, "trunc");
        h2 = i3, u2 = i3 + s2 * t2, l2 = Nt(f2.date, 0, h2), m2 = Nt(f2.date, 0, u2);
        break;
      }
      case "day": {
        const e2 = Eo(f2.date.days, s2, "trunc");
        h2 = e2, u2 = e2 + s2 * t2, l2 = Nt(f2.date, h2), m2 = Nt(f2.date, u2);
        break;
      }
    }
    const y2 = Sn(a2, o2.isoDate, l2, "constrain"), p2 = Sn(a2, o2.isoDate, m2, "constrain");
    let g2, w2;
    const v2 = xt(y2, o2.time), b2 = xt(p2, o2.time);
    i2 ? (g2 = An(i2, v2, "compatible"), w2 = An(i2, b2, "compatible")) : (g2 = pr(v2), w2 = pr(b2));
    const D2 = TimeDuration.fromEpochNsDiff(r2, g2), T2 = TimeDuration.fromEpochNsDiff(w2, g2), M2 = ue(d2, t2 < 0 ? "negative" : "positive"), E2 = D2.add(D2).abs().subtract(T2.abs()).sign(), I2 = Math.abs(h2) / s2 % 2 == 0, C2 = D2.isZero() ? Math.abs(h2) : D2.cmp(T2) ? le(Math.abs(h2), Math.abs(u2), E2, I2, M2) : Math.abs(u2), O2 = new TimeDuration(import_jsbi.default.add(import_jsbi.default.multiply(T2.totalNs, import_jsbi.default.BigInt(h2)), import_jsbi.default.multiply(D2.totalNs, import_jsbi.default.BigInt(s2 * t2)))).fdiv(T2.totalNs), $3 = C2 === Math.abs(u2);
    return f2 = { date: $3 ? m2 : l2, time: TimeDuration.ZERO }, { nudgeResult: { duration: f2, nudgedEpochNs: $3 ? w2 : g2, didExpandCalendarUnit: $3 }, total: O2 };
  }
  function no(t2, n2, r2, o2, i2, a2, s2, c2, d2) {
    let h2 = t2;
    const u2 = Kt(c2) || o2 && "day" === c2, l2 = Ir(h2) < 0 ? -1 : 1;
    let m2;
    return u2 ? { nudgeResult: m2 } = to(l2, h2, n2, r2, o2, i2, s2, c2, d2) : m2 = o2 ? (function(t3, n3, r3, o3, i3, a3, s3, c3) {
      let d3 = n3;
      const h3 = Sn(i3, r3.isoDate, d3.date, "constrain"), u3 = xt(h3, r3.time), l3 = xt(Or(h3.year, h3.month, h3.day + t3), r3.time), m3 = An(o3, u3, "compatible"), f2 = An(o3, l3, "compatible"), y2 = TimeDuration.fromEpochNsDiff(f2, m3);
      if (y2.sign() !== t3) throw new RangeError("time zone returned inconsistent Instants");
      const p2 = import_jsbi.default.BigInt(at[s3] * a3);
      let g2 = d3.time.round(p2, c3);
      const w2 = g2.subtract(y2), v2 = w2.sign() !== -t3;
      let b2, D2;
      return v2 ? (b2 = t3, g2 = w2.round(p2, c3), D2 = g2.addToEpochNs(f2)) : (b2 = 0, D2 = g2.addToEpochNs(m3)), { duration: Jr(Nt(d3.date, d3.date.days + b2), g2), nudgedEpochNs: D2, didExpandCalendarUnit: v2 };
    })(l2, h2, r2, o2, i2, s2, c2, d2) : (function(t3, n3, r3, o3, i3, a3) {
      let s3 = t3;
      const c3 = s3.time.add24HourDays(s3.date.days), d3 = c3.round(import_jsbi.default.BigInt(o3 * at[i3]), a3), h3 = d3.subtract(c3), { quotient: u3 } = c3.divmod(Se), { quotient: l3 } = d3.divmod(Se), m3 = Math.sign(l3 - u3) === c3.sign(), f2 = h3.addToEpochNs(n3);
      let y2 = 0, p2 = d3;
      return "date" === Vt(r3) && (y2 = l3, p2 = d3.add(TimeDuration.fromComponents(24 * -l3, 0, 0, 0, 0, 0))), { duration: { date: Nt(s3.date, y2), time: p2 }, nudgedEpochNs: f2, didExpandCalendarUnit: m3 };
    })(h2, n2, a2, s2, c2, d2), h2 = m2.duration, m2.didExpandCalendarUnit && "week" !== c2 && (h2 = (function(e2, t3, n3, r3, o3, i3, a3, s3) {
      let c3 = t3;
      if (s3 === a3) return c3;
      const d3 = it.indexOf(a3);
      for (let t4 = it.indexOf(s3) - 1; t4 >= d3; t4--) {
        const s4 = it[t4];
        if ("week" === s4 && "week" !== a3) continue;
        let d4;
        switch (s4) {
          case "year":
            d4 = { years: c3.date.years + e2, months: 0, weeks: 0, days: 0 };
            break;
          case "month": {
            const t5 = c3.date.months + e2;
            d4 = Nt(c3.date, 0, 0, t5);
            break;
          }
          case "week": {
            const t5 = c3.date.weeks + e2;
            d4 = Nt(c3.date, 0, t5);
            break;
          }
        }
        const h3 = xt(Sn(i3, r3.isoDate, d4, "constrain"), r3.time);
        let u3;
        if (u3 = o3 ? An(o3, h3, "compatible") : pr(h3), p(n3, u3) === -e2) break;
        c3 = { date: d4, time: TimeDuration.ZERO };
      }
      return c3;
    })(l2, h2, m2.nudgedEpochNs, r2, o2, i2, a2, Gt(c2, "day"))), h2;
  }
  function ro(e2, t2, n2, r2, o2, i2) {
    return Kt(i2) || r2 && "day" === i2 ? to(Ir(e2) < 0 ? -1 : 1, e2, t2, n2, r2, o2, 1, i2, "trunc").total : Yo(e2.time.add24HourDays(e2.date.days), i2);
  }
  function oo(e2, t2, n2, r2, o2, i2, a2) {
    if (0 == jo(e2, t2)) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: TimeDuration.ZERO };
    Br(e2), Br(t2);
    const s2 = Qr(e2, t2, n2, r2);
    return "nanosecond" === i2 && 1 === o2 ? s2 : no(s2, pr(t2), e2, null, n2, r2, o2, i2, a2);
  }
  function io(e2, t2, n2, r2, o2, i2, a2, s2) {
    if ("time" === Vt(o2)) return Xr(e2, t2, i2, a2, s2);
    const c2 = eo(e2, t2, n2, r2, o2);
    return "nanosecond" === a2 && 1 === i2 ? c2 : no(c2, t2, zn(n2, e2), n2, r2, o2, i2, a2, s2);
  }
  function ao(e2, t2, n2, r2, o2, i2) {
    const a2 = nt.reduce(((e3, t3) => {
      const o3 = t3[0], i3 = t3[1], a3 = t3[2];
      return "datetime" !== n2 && a3 !== n2 || r2.includes(i3) || e3.push(i3, o3), e3;
    }), []);
    let s2 = Wt(t2, "largestUnit", n2, "auto");
    if (r2.includes(s2)) throw new RangeError(`largestUnit must be one of ${a2.join(", ")}, not ${s2}`);
    const c2 = Ft(t2);
    let d2 = Ut(t2, "trunc");
    "since" === e2 && (d2 = (function(e3) {
      switch (e3) {
        case "ceil":
          return "floor";
        case "floor":
          return "ceil";
        case "halfCeil":
          return "halfFloor";
        case "halfFloor":
          return "halfCeil";
        default:
          return e3;
      }
    })(d2));
    const h2 = Wt(t2, "smallestUnit", n2, o2);
    if (r2.includes(h2)) throw new RangeError(`smallestUnit must be one of ${a2.join(", ")}, not ${h2}`);
    const u2 = Gt(i2, h2);
    if ("auto" === s2 && (s2 = u2), Gt(s2, h2) !== s2) throw new RangeError(`largestUnit ${s2} cannot be smaller than smallestUnit ${h2}`);
    const l2 = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[h2];
    return void 0 !== l2 && Ht(c2, l2, false), { largestUnit: s2, roundingIncrement: c2, roundingMode: d2, smallestUnit: h2 };
  }
  function so(e2, t2, n2, r2) {
    const o2 = cn(n2), i2 = ao(e2, Zo(r2), "time", [], "nanosecond", "second");
    let a2 = _r(Xr(re(t2, b), re(o2, b), i2.roundingIncrement, i2.smallestUnit, i2.roundingMode), i2.largestUnit);
    return "since" === e2 && (a2 = Sr(a2)), a2;
  }
  function co(e2, t2, n2, r2) {
    const o2 = rn(n2), i2 = re(t2, E), a2 = re(o2, E);
    if (!xn(i2, a2)) throw new RangeError(`cannot compute difference between dates of ${i2} and ${a2} calendars`);
    const s2 = ao(e2, Zo(r2), "date", [], "day", "day"), c2 = ce("%Temporal.Duration%"), d2 = re(t2, D), h2 = re(o2, D);
    if (0 === Ro(d2, h2)) return new c2();
    let u2 = { date: jn(i2, d2, h2, s2.largestUnit), time: TimeDuration.ZERO };
    if ("day" !== s2.smallestUnit || 1 !== s2.roundingIncrement) {
      const e3 = xt(d2, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
      u2 = no(u2, pr(xt(h2, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), e3, null, i2, s2.largestUnit, s2.roundingIncrement, s2.smallestUnit, s2.roundingMode);
    }
    let l2 = _r(u2, "day");
    return "since" === e2 && (l2 = Sr(l2)), l2;
  }
  function ho(e2, t2, n2, r2) {
    const o2 = an(n2), i2 = re(t2, E), a2 = re(o2, E);
    if (!xn(i2, a2)) throw new RangeError(`cannot compute difference between dates of ${i2} and ${a2} calendars`);
    const s2 = ao(e2, Zo(r2), "datetime", [], "nanosecond", "day"), c2 = ce("%Temporal.Duration%"), d2 = re(t2, T), h2 = re(o2, T);
    if (0 === jo(d2, h2)) return new c2();
    let u2 = _r(oo(d2, h2, i2, s2.largestUnit, s2.roundingIncrement, s2.smallestUnit, s2.roundingMode), s2.largestUnit);
    return "since" === e2 && (u2 = Sr(u2)), u2;
  }
  function uo(e2, t2, n2, r2) {
    const o2 = hn(n2), i2 = ao(e2, Zo(r2), "time", [], "nanosecond", "hour");
    let a2 = Vr(re(t2, M), re(o2, M));
    a2 = $o(a2, i2.roundingIncrement, i2.smallestUnit, i2.roundingMode);
    let s2 = _r(Jr({ years: 0, months: 0, weeks: 0, days: 0 }, a2), i2.largestUnit);
    return "since" === e2 && (s2 = Sr(s2)), s2;
  }
  function lo(e2, t2, n2, r2) {
    const o2 = ln(n2), i2 = re(t2, E), a2 = re(o2, E);
    if (!xn(i2, a2)) throw new RangeError(`cannot compute difference between months of ${i2} and ${a2} calendars`);
    const s2 = ao(e2, Zo(r2), "date", ["week", "day"], "month", "year"), c2 = ce("%Temporal.Duration%");
    if (0 == Ro(re(t2, D), re(o2, D))) return new c2();
    const d2 = en(i2, re(t2, D), "year-month");
    d2.day = 1;
    const h2 = Ln(i2, d2, "constrain"), u2 = en(i2, re(o2, D), "year-month");
    u2.day = 1;
    const l2 = Ln(i2, u2, "constrain");
    let m2 = { date: Nt(jn(i2, h2, l2, s2.largestUnit), 0, 0), time: TimeDuration.ZERO };
    if ("month" !== s2.smallestUnit || 1 !== s2.roundingIncrement) {
      const e3 = xt(h2, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
      m2 = no(m2, pr(xt(l2, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), e3, null, i2, s2.largestUnit, s2.roundingIncrement, s2.smallestUnit, s2.roundingMode);
    }
    let f2 = _r(m2, "day");
    return "since" === e2 && (f2 = Sr(f2)), f2;
  }
  function mo(t2, n2, r2, o2) {
    const i2 = fn(r2), a2 = re(n2, E), s2 = re(i2, E);
    if (!xn(a2, s2)) throw new RangeError(`cannot compute difference between dates of ${a2} and ${s2} calendars`);
    const c2 = ao(t2, Zo(o2), "datetime", [], "nanosecond", "hour"), d2 = re(n2, b), h2 = re(i2, b), u2 = ce("%Temporal.Duration%");
    let l2;
    if ("date" !== Vt(c2.largestUnit)) l2 = _r(Xr(d2, h2, c2.roundingIncrement, c2.smallestUnit, c2.roundingMode), c2.largestUnit);
    else {
      const t3 = re(n2, $);
      if (!Zn(t3, re(i2, $))) throw new RangeError("When calculating difference between time zones, largestUnit must be 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");
      if (import_jsbi.default.equal(d2, h2)) return new u2();
      l2 = _r(io(d2, h2, t3, a2, c2.largestUnit, c2.roundingIncrement, c2.smallestUnit, c2.roundingMode), "hour");
    }
    return "since" === t2 && (l2 = Sr(l2)), l2;
  }
  function fo({ hour: e2, minute: t2, second: n2, millisecond: r2, microsecond: o2, nanosecond: i2 }, a2) {
    let s2 = n2, c2 = i2;
    return s2 += a2.sec, c2 += a2.subsec, Yr(e2, t2, s2, r2, o2, c2);
  }
  function yo(e2, t2) {
    const n2 = t2.addToEpochNs(e2);
    return Fr(n2), n2;
  }
  function po(e2, t2, n2, r2, o2 = "constrain") {
    if (0 === Er(r2.date)) return yo(e2, r2.time);
    const i2 = zn(t2, e2);
    return yo(An(t2, xt(Sn(n2, i2.isoDate, r2.date, o2), i2.time), "compatible"), r2.time);
  }
  function go(e2, t2, n2) {
    let r2 = sn(n2);
    "subtract" === e2 && (r2 = Sr(r2));
    const o2 = Gt(Jt(t2), Jt(r2));
    if (Kt(o2)) throw new RangeError("For years, months, or weeks arithmetic, use date arithmetic relative to a starting point");
    const i2 = qr(t2), a2 = qr(r2);
    return _r(Jr({ years: 0, months: 0, weeks: 0, days: 0 }, i2.time.add(a2.time)), o2);
  }
  function wo(e2, t2, n2) {
    let r2 = sn(n2);
    "subtract" === e2 && (r2 = Sr(r2));
    const o2 = Jt(r2);
    if ("date" === Vt(o2)) throw new RangeError(`Duration field ${o2} not supported by Temporal.Instant. Try Temporal.ZonedDateTime instead.`);
    const i2 = qr(r2);
    return Cn(yo(re(t2, b), i2.time));
  }
  function vo(e2, t2, n2, r2) {
    const o2 = re(t2, E);
    let i2 = sn(n2);
    "subtract" === e2 && (i2 = Sr(i2));
    const a2 = Wr(i2), s2 = Lt(Zo(r2));
    return pn(Sn(o2, re(t2, D), a2, s2), o2);
  }
  function bo(e2, t2, n2, r2) {
    let o2 = sn(n2);
    "subtract" === e2 && (o2 = Sr(o2));
    const i2 = Lt(Zo(r2)), a2 = re(t2, E), s2 = qr(o2), c2 = re(t2, T), d2 = fo(c2.time, s2.time), h2 = Nt(s2.date, d2.deltaDays);
    return zr(h2.years, h2.months, h2.weeks, h2.days, 0, 0, 0, 0, 0, 0), wn(xt(Sn(a2, c2.isoDate, h2, i2), d2), a2);
  }
  function Do(e2, t2, n2) {
    let r2 = sn(n2);
    "subtract" === e2 && (r2 = Sr(r2));
    const o2 = qr(r2), { hour: i2, minute: a2, second: s2, millisecond: c2, microsecond: d2, nanosecond: h2 } = fo(re(t2, M), o2.time);
    return Tn(jt(i2, a2, s2, c2, d2, h2, "reject"));
  }
  function To(e2, t2, n2, r2) {
    let o2 = sn(n2);
    "subtract" === e2 && (o2 = Sr(o2));
    const i2 = Lt(Zo(r2)), a2 = Mr(o2), s2 = re(t2, E), c2 = en(s2, re(t2, D), "year-month");
    c2.day = 1;
    let d2 = Ln(s2, c2, "constrain");
    if (a2 < 0) {
      const e3 = Sn(s2, d2, { months: 1 }, "constrain");
      d2 = Or(e3.year, e3.month, e3.day - 1);
    }
    const h2 = Wr(o2);
    return Lr(d2), En(Pn(s2, en(s2, Sn(s2, d2, h2, i2), "year-month"), i2), s2);
  }
  function Mo(e2, t2, n2, r2) {
    let o2 = sn(n2);
    "subtract" === e2 && (o2 = Sr(o2));
    const i2 = Lt(Zo(r2)), a2 = re(t2, $), s2 = re(t2, E), c2 = Ar(o2);
    return $n(po(re(t2, b), a2, s2, c2, i2), a2, s2);
  }
  function Eo(e2, t2, n2) {
    const r2 = Math.trunc(e2 / t2), o2 = e2 % t2, i2 = e2 < 0 ? "negative" : "positive", a2 = Math.abs(r2), s2 = a2 + 1, c2 = Bo(Math.abs(2 * o2) - t2), d2 = a2 % 2 == 0, h2 = ue(n2, i2), u2 = 0 === o2 ? a2 : le(a2, s2, c2, d2, h2);
    return t2 * ("positive" === i2 ? u2 : -u2);
  }
  function Io(o2, i2, a2, s2) {
    const c2 = at[a2] * i2;
    return (function(o3, i3, a3) {
      const s3 = m(o3), c3 = m(i3), d2 = import_jsbi.default.divide(s3, c3), h2 = import_jsbi.default.remainder(s3, c3), u2 = ue(a3, "positive");
      let l2, g2;
      import_jsbi.default.lessThan(s3, t) ? (l2 = import_jsbi.default.subtract(d2, n), g2 = d2) : (l2 = d2, g2 = import_jsbi.default.add(d2, n));
      const w2 = p(y(import_jsbi.default.multiply(h2, r)), c3) * (import_jsbi.default.lessThan(s3, t) ? -1 : 1) + 0, v2 = import_jsbi.default.equal(h2, t) ? d2 : le(l2, g2, w2, f(l2), u2);
      return import_jsbi.default.multiply(v2, c3);
    })(o2, import_jsbi.default.BigInt(c2), s2);
  }
  function Co(e2, t2, n2, r2) {
    Zr(e2);
    const { year: o2, month: i2, day: a2 } = e2.isoDate, s2 = Oo(e2.time, t2, n2, r2);
    return xt(Or(o2, i2, a2 + s2.deltaDays), s2);
  }
  function Oo({ hour: e2, minute: t2, second: n2, millisecond: r2, microsecond: o2, nanosecond: i2 }, a2, s2, c2) {
    let d2;
    switch (s2) {
      case "day":
      case "hour":
        d2 = 1e3 * (1e3 * (1e3 * (60 * (60 * e2 + t2) + n2) + r2) + o2) + i2;
        break;
      case "minute":
        d2 = 1e3 * (1e3 * (1e3 * (60 * t2 + n2) + r2) + o2) + i2;
        break;
      case "second":
        d2 = 1e3 * (1e3 * (1e3 * n2 + r2) + o2) + i2;
        break;
      case "millisecond":
        d2 = 1e3 * (1e3 * r2 + o2) + i2;
        break;
      case "microsecond":
        d2 = 1e3 * o2 + i2;
        break;
      case "nanosecond":
        d2 = i2;
    }
    const h2 = at[s2], u2 = Eo(d2, h2 * a2, c2) / h2;
    switch (s2) {
      case "day":
        return { deltaDays: u2, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 };
      case "hour":
        return Yr(u2, 0, 0, 0, 0, 0);
      case "minute":
        return Yr(e2, u2, 0, 0, 0, 0);
      case "second":
        return Yr(e2, t2, u2, 0, 0, 0);
      case "millisecond":
        return Yr(e2, t2, n2, u2, 0, 0);
      case "microsecond":
        return Yr(e2, t2, n2, r2, u2, 0);
      case "nanosecond":
        return Yr(e2, t2, n2, r2, o2, u2);
      default:
        throw new Error(`Invalid unit ${s2}`);
    }
  }
  function $o(t2, n2, r2, o2) {
    const i2 = at[r2];
    return t2.round(import_jsbi.default.BigInt(i2 * n2), o2);
  }
  function Yo(t2, n2) {
    const r2 = at[n2];
    return t2.fdiv(import_jsbi.default.BigInt(r2));
  }
  function Ro(e2, t2) {
    return e2.year !== t2.year ? Bo(e2.year - t2.year) : e2.month !== t2.month ? Bo(e2.month - t2.month) : e2.day !== t2.day ? Bo(e2.day - t2.day) : 0;
  }
  function So(e2, t2) {
    return e2.hour !== t2.hour ? Bo(e2.hour - t2.hour) : e2.minute !== t2.minute ? Bo(e2.minute - t2.minute) : e2.second !== t2.second ? Bo(e2.second - t2.second) : e2.millisecond !== t2.millisecond ? Bo(e2.millisecond - t2.millisecond) : e2.microsecond !== t2.microsecond ? Bo(e2.microsecond - t2.microsecond) : e2.nanosecond !== t2.nanosecond ? Bo(e2.nanosecond - t2.nanosecond) : 0;
  }
  function jo(e2, t2) {
    const n2 = Ro(e2.isoDate, t2.isoDate);
    return 0 !== n2 ? n2 : So(e2.time, t2.time);
  }
  function ko(e2) {
    const t2 = Lo(e2);
    return void 0 !== globalThis.BigInt ? globalThis.BigInt(t2.toString(10)) : t2;
  }
  function No(t2, n2) {
    const r2 = m(t2), { quotient: o2, remainder: i2 } = g(r2, c);
    let a2 = import_jsbi.default.toNumber(o2);
    return "floor" === n2 && import_jsbi.default.toNumber(i2) < 0 && (a2 -= 1), "ceil" === n2 && import_jsbi.default.toNumber(i2) > 0 && (a2 += 1), a2;
  }
  function xo(t2) {
    if (!Number.isInteger(t2)) throw new RangeError("epoch milliseconds must be an integer");
    return import_jsbi.default.multiply(import_jsbi.default.BigInt(t2), c);
  }
  function Lo(t2) {
    let n2 = t2;
    if ("object" == typeof t2) {
      const e2 = t2[Symbol.toPrimitive];
      e2 && "function" == typeof e2 && (n2 = e2.call(t2, "number"));
    }
    if ("number" == typeof n2) throw new TypeError("cannot convert number to bigint");
    return "bigint" == typeof n2 ? import_jsbi.default.BigInt(n2.toString(10)) : import_jsbi.default.BigInt(n2);
  }
  var Po = (() => {
    let t2 = import_jsbi.default.BigInt(Date.now() % 1e6);
    return () => {
      const n2 = Date.now(), r2 = import_jsbi.default.BigInt(n2), o2 = import_jsbi.default.add(xo(n2), t2);
      return t2 = import_jsbi.default.remainder(r2, c), import_jsbi.default.greaterThan(o2, Ne) ? Ne : import_jsbi.default.lessThan(o2, xe) ? xe : o2;
    };
  })();
  function Uo() {
    return new Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  function Bo(e2) {
    return e2 < 0 ? -1 : e2 > 0 ? 1 : e2;
  }
  function Zo(e2) {
    if (void 0 === e2) return /* @__PURE__ */ Object.create(null);
    if (Ae(e2) && null !== e2) return e2;
    throw new TypeError("Options parameter must be an object, not " + (null === e2 ? "null" : typeof e2));
  }
  function Fo(e2, t2) {
    const n2 = /* @__PURE__ */ Object.create(null);
    return n2[e2] = t2, n2;
  }
  function Ho(e2, t2, n2, r2) {
    let o2 = e2[t2];
    if (void 0 !== o2) {
      if (o2 = We(o2), !n2.includes(o2)) throw new RangeError(`${t2} must be one of ${n2.join(", ")}, not ${o2}`);
      return o2;
    }
    if (r2 === qt) throw new RangeError(`${t2} option is required`);
    return r2;
  }
  function zo(e2) {
    const t2 = Ao(e2);
    if (!He.includes(Ao(t2))) throw new RangeError(`invalid calendar identifier ${t2}`);
    switch (t2) {
      case "ethiopic-amete-alem":
        return "ethioaa";
      case "islamicc":
        return "islamic-civil";
    }
    return t2;
  }
  function Ao(e2) {
    let t2 = "";
    for (let n2 = 0; n2 < e2.length; n2++) {
      const r2 = e2.charCodeAt(n2);
      t2 += r2 >= 65 && r2 <= 90 ? String.fromCharCode(r2 + 32) : String.fromCharCode(r2);
    }
    return t2;
  }
  function qo(e2) {
    throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${"PlainMonthDay" === e2 ? "Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))" : `Temporal.${e2}.compare(obj1, obj2)`}, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use properties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), not str + obj. In React, coerce to a string before rendering a Temporal object.`);
  }
  var Wo = new RegExp(`^${be.source}$`);
  var _o = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);
  function Jo(e2, t2, n2, r2 = e2(t2), o2 = e2(n2)) {
    let i2 = t2, a2 = n2, s2 = r2, c2 = o2;
    for (; a2 - i2 > 1; ) {
      let t3 = Math.trunc((i2 + a2) / 2);
      const n3 = e2(t3);
      n3 === s2 ? (i2 = t3, s2 = n3) : n3 === c2 && (a2 = t3, c2 = n3);
    }
    return a2;
  }
  function Go(e2) {
    return [...e2];
  }
  function Ko(e2, t2) {
    if ("gregory" !== e2 && "iso8601" !== e2) return;
    const n2 = Xo[e2];
    let r2 = t2.year;
    const { dayOfWeek: o2, dayOfYear: i2, daysInYear: a2 } = n2.isoToDate(t2, { dayOfWeek: true, dayOfYear: true, daysInYear: true }), s2 = n2.getFirstDayOfWeek(), c2 = n2.getMinimalDaysInFirstWeek();
    let d2 = (o2 + 7 - s2) % 7, h2 = (o2 - i2 + 7001 - s2) % 7, u2 = Math.floor((i2 - 1 + h2) / 7);
    if (7 - h2 >= c2 && ++u2, 0 == u2) u2 = (function(e3, t3, n3, r3) {
      let o3 = (r3 - e3 - n3 + 1) % 7;
      o3 < 0 && (o3 += 7);
      let i3 = Math.floor((n3 + o3 - 1) / 7);
      return 7 - o3 >= t3 && ++i3, i3;
    })(s2, c2, i2 + n2.isoToDate(n2.dateAdd(t2, { years: -1 }, "constrain"), { daysInYear: true }).daysInYear, o2), r2--;
    else if (i2 >= a2 - 5) {
      let e3 = (d2 + a2 - i2) % 7;
      e3 < 0 && (e3 += 7), 6 - e3 >= c2 && i2 + 7 - d2 > a2 && (u2 = 1, r2++);
    }
    return { week: u2, year: r2 };
  }
  function Vo(e2, t2, n2, r2, o2) {
    if (t2 !== o2.year) {
      if (e2 * (t2 - o2.year) > 0) return true;
    } else if (n2 !== o2.month) {
      if (e2 * (n2 - o2.month) > 0) return true;
    } else if (r2 !== o2.day && e2 * (r2 - o2.day) > 0) return true;
    return false;
  }
  var Xo = {};
  function Qo(e2) {
    if (!e2.startsWith("M")) throw new RangeError(`Invalid month code: ${e2}.  Month codes must start with M.`);
    const t2 = +e2.slice(1);
    if (Number.isNaN(t2)) throw new RangeError(`Invalid month code: ${e2}`);
    return t2;
  }
  function ei(e2, t2 = false) {
    return `M${`${e2}`.padStart(2, "0")}${t2 ? "L" : ""}`;
  }
  function ti(e2, t2 = void 0, n2 = 12) {
    let { month: r2, monthCode: o2 } = e2;
    if (void 0 === o2) {
      if (void 0 === r2) throw new TypeError("Either month or monthCode are required");
      "reject" === t2 && Nr(r2, 1, n2), "constrain" === t2 && (r2 = jr(r2, 1, n2)), o2 = ei(r2);
    } else {
      const e3 = Qo(o2);
      if (o2 !== ei(e3)) throw new RangeError(`Invalid month code: ${o2}`);
      if (void 0 !== r2 && r2 !== e3) throw new RangeError(`monthCode ${o2} and month ${r2} must match if both are present`);
      if (r2 = e3, r2 < 1 || r2 > n2) throw new RangeError(`Invalid monthCode: ${o2}`);
    }
    return { ...e2, month: r2, monthCode: o2 };
  }
  Xo.iso8601 = { resolveFields(e2, t2) {
    if (("date" === t2 || "year-month" === t2) && void 0 === e2.year) throw new TypeError("year is required");
    if (("date" === t2 || "month-day" === t2) && void 0 === e2.day) throw new TypeError("day is required");
    Object.assign(e2, ti(e2));
  }, dateToISO: (e2, t2) => St(e2.year, e2.month, e2.day, t2), monthDayToISOReferenceDate(e2, t2) {
    const { month: n2, day: r2 } = St(e2.year ?? 1972, e2.month, e2.day, t2);
    return { month: n2, day: r2, year: 1972 };
  }, extraFields: () => [], fieldKeysToIgnore(e2) {
    const t2 = /* @__PURE__ */ new Set();
    for (let n2 = 0; n2 < e2.length; n2++) {
      const r2 = e2[n2];
      t2.add(r2), "month" === r2 ? t2.add("monthCode") : "monthCode" === r2 && t2.add("month");
    }
    return Go(t2);
  }, dateAdd(e2, { years: t2 = 0, months: n2 = 0, weeks: r2 = 0, days: o2 = 0 }, i2) {
    let { year: a2, month: s2, day: c2 } = e2;
    return a2 += t2, s2 += n2, { year: a2, month: s2 } = Cr(a2, s2), { year: a2, month: s2, day: c2 } = St(a2, s2, c2, i2), c2 += o2 + 7 * r2, Or(a2, s2, c2);
  }, dateUntil(e2, t2, n2) {
    const r2 = -Ro(e2, t2);
    if (0 === r2) return { years: 0, months: 0, weeks: 0, days: 0 };
    let o2, i2 = 0, a2 = 0;
    if ("year" === n2 || "month" === n2) {
      let s3 = t2.year - e2.year;
      for (0 !== s3 && (s3 -= r2); !Vo(r2, e2.year + s3, e2.month, e2.day, t2); ) i2 = s3, s3 += r2;
      let c3 = r2;
      for (o2 = Cr(e2.year + i2, e2.month + c3); !Vo(r2, o2.year, o2.month, e2.day, t2); ) a2 = c3, c3 += r2, o2 = Cr(o2.year, o2.month + r2);
      "month" === n2 && (a2 += 12 * i2, i2 = 0);
    }
    o2 = Cr(e2.year + i2, e2.month + a2);
    const s2 = kr(o2.year, o2.month, e2.day);
    let c2 = 0, d2 = Gr(t2.year, t2.month - 1, t2.day) - Gr(s2.year, s2.month - 1, s2.day);
    return "week" === n2 && (c2 = Math.trunc(d2 / 7), d2 %= 7), { years: i2, months: a2, weeks: c2, days: d2 };
  }, isoToDate({ year: e2, month: t2, day: n2 }, r2) {
    const o2 = { era: void 0, eraYear: void 0, year: e2, month: t2, day: n2, daysInWeek: 7, monthsInYear: 12 };
    if (r2.monthCode && (o2.monthCode = ei(t2)), r2.dayOfWeek) {
      const r3 = t2 + (t2 < 3 ? 10 : -2), i2 = e2 - (t2 < 3 ? 1 : 0), a2 = Math.floor(i2 / 100), s2 = i2 - 100 * a2, c2 = (n2 + Math.floor(2.6 * r3 - 0.2) + (s2 + Math.floor(s2 / 4)) + (Math.floor(a2 / 4) - 2 * a2)) % 7;
      o2.dayOfWeek = c2 + (c2 <= 0 ? 7 : 0);
    }
    if (r2.dayOfYear) {
      let r3 = n2;
      for (let n3 = t2 - 1; n3 > 0; n3--) r3 += Tr(e2, n3);
      o2.dayOfYear = r3;
    }
    return r2.weekOfYear && (o2.weekOfYear = Ko("iso8601", { year: e2, month: t2, day: n2 })), r2.daysInMonth && (o2.daysInMonth = Tr(e2, t2)), (r2.daysInYear || r2.inLeapYear) && (o2.inLeapYear = Dr(e2), o2.daysInYear = o2.inLeapYear ? 366 : 365), o2;
  }, getFirstDayOfWeek: () => 1, getMinimalDaysInFirstWeek: () => 4 };
  var OneObjectCache = class _OneObjectCache {
    constructor(e2) {
      if (this.map = /* @__PURE__ */ new Map(), this.calls = 0, this.hits = 0, this.misses = 0, void 0 !== e2) {
        let t2 = 0;
        for (const n2 of e2.map.entries()) {
          if (++t2 > _OneObjectCache.MAX_CACHE_ENTRIES) break;
          this.map.set(...n2);
        }
      }
    }
    get(e2) {
      const t2 = this.map.get(e2);
      return t2 && (this.hits++, this.report()), this.calls++, t2;
    }
    set(e2, t2) {
      this.map.set(e2, t2), this.misses++, this.report();
    }
    report() {
    }
    setObject(e2) {
      if (_OneObjectCache.objectMap.get(e2)) throw new RangeError("object already cached");
      _OneObjectCache.objectMap.set(e2, this), this.report();
    }
    static getCacheForObject(e2) {
      let t2 = _OneObjectCache.objectMap.get(e2);
      return t2 || (t2 = new _OneObjectCache(), _OneObjectCache.objectMap.set(e2, t2)), t2;
    }
  };
  function ni({ isoYear: e2, isoMonth: t2, isoDay: n2 }) {
    return `${Jn(e2)}-${Gn(t2)}-${Gn(n2)}T00:00Z`;
  }
  function ri(e2, t2) {
    return { years: e2.year - t2.year, months: e2.month - t2.month, days: e2.day - t2.day };
  }
  OneObjectCache.objectMap = /* @__PURE__ */ new WeakMap(), OneObjectCache.MAX_CACHE_ENTRIES = 1e3;
  var HelperBase = class {
    constructor() {
      this.eras = [], this.hasEra = false, this.erasBeginMidYear = false;
    }
    getFormatter() {
      return void 0 === this.formatter && (this.formatter = new Intl.DateTimeFormat(`en-US-u-ca-${this.id}`, { day: "numeric", month: "numeric", year: "numeric", era: "short", timeZone: "UTC" })), this.formatter;
    }
    getCalendarParts(e2) {
      let t2 = this.getFormatter(), n2 = new Date(e2);
      if ("-271821-04-19T00:00Z" === e2) {
        const e3 = t2.resolvedOptions();
        t2 = new Intl.DateTimeFormat(e3.locale, { ...e3, timeZone: "Etc/GMT+1" }), n2 = /* @__PURE__ */ new Date("-271821-04-20T00:00Z");
      }
      try {
        return t2.formatToParts(n2);
      } catch (t3) {
        throw new RangeError(`Invalid ISO date: ${e2}`);
      }
    }
    isoToCalendarDate(e2, t2) {
      const { year: n2, month: r2, day: o2 } = e2, i2 = JSON.stringify({ func: "isoToCalendarDate", isoYear: n2, isoMonth: r2, isoDay: o2, id: this.id }), a2 = t2.get(i2);
      if (a2) return a2;
      const s2 = ni({ isoYear: n2, isoMonth: r2, isoDay: o2 }), c2 = this.getCalendarParts(s2), d2 = {};
      for (let e3 = 0; e3 < c2.length; e3++) {
        const { type: t3, value: n3 } = c2[e3];
        if ("year" !== t3 && "relatedYear" !== t3 || (this.hasEra ? d2.eraYear = +n3 : d2.year = +n3), "month" === t3) {
          const e4 = /^([0-9]*)(.*?)$/.exec(n3);
          if (!e4 || 3 != e4.length || !e4[1] && !e4[2]) throw new RangeError(`Unexpected month: ${n3}`);
          if (d2.month = e4[1] ? +e4[1] : 1, d2.month < 1) throw new RangeError(`Invalid month ${n3} from ${s2}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10527)`);
          if (d2.month > 13) throw new RangeError(`Invalid month ${n3} from ${s2}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
          e4[2] && (d2.monthExtra = e4[2]);
        }
        "day" === t3 && (d2.day = +n3), this.hasEra && "era" === t3 && null != n3 && "" !== n3 && (d2.era = n3.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu, "").replace(/ /g, "-").toLowerCase());
      }
      if (this.hasEra && void 0 === d2.eraYear) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
      if (this.hasEra) {
        const e3 = this.eras.find(((e4) => d2.era === e4.genericName));
        e3 && (d2.era = e3.code);
      }
      if (this.reviseIntlEra) {
        const { era: t3, eraYear: n3 } = this.reviseIntlEra(d2, e2);
        d2.era = t3, d2.eraYear = n3;
      }
      this.checkIcuBugs && this.checkIcuBugs(e2);
      const h2 = this.adjustCalendarDate(d2, t2, "constrain", true);
      if (void 0 === h2.year) throw new RangeError(`Missing year converting ${JSON.stringify(e2)}`);
      if (void 0 === h2.month) throw new RangeError(`Missing month converting ${JSON.stringify(e2)}`);
      if (void 0 === h2.day) throw new RangeError(`Missing day converting ${JSON.stringify(e2)}`);
      return t2.set(i2, h2), ["constrain", "reject"].forEach(((n3) => {
        const r3 = JSON.stringify({ func: "calendarToIsoDate", year: h2.year, month: h2.month, day: h2.day, overflow: n3, id: this.id });
        t2.set(r3, e2);
      })), h2;
    }
    validateCalendarDate(e2) {
      const { month: t2, year: n2, day: r2, eraYear: o2, monthCode: i2, monthExtra: a2 } = e2;
      if (void 0 !== a2) throw new RangeError("Unexpected `monthExtra` value");
      if (void 0 === n2 && void 0 === o2) throw new TypeError("year or eraYear is required");
      if (void 0 === t2 && void 0 === i2) throw new TypeError("month or monthCode is required");
      if (void 0 === r2) throw new RangeError("Missing day");
      if (void 0 !== i2) {
        if ("string" != typeof i2) throw new RangeError("monthCode must be a string, not " + typeof i2);
        if (!/^M([01]?\d)(L?)$/.test(i2)) throw new RangeError(`Invalid monthCode: ${i2}`);
      }
      if (this.hasEra && void 0 === e2.era != (void 0 === e2.eraYear)) throw new TypeError("properties era and eraYear must be provided together");
    }
    adjustCalendarDate(e2, t2 = void 0, n2 = "constrain", r2 = false) {
      if ("lunisolar" === this.calendarType) throw new RangeError("Override required for lunisolar calendars");
      let o2 = e2;
      this.validateCalendarDate(o2);
      const i2 = this.monthsInYear(o2, t2);
      let { month: a2, monthCode: s2 } = o2;
      return { month: a2, monthCode: s2 } = ti(o2, n2, i2), { ...o2, month: a2, monthCode: s2 };
    }
    regulateMonthDayNaive(e2, t2, n2) {
      const r2 = this.monthsInYear(e2, n2);
      let { month: o2, day: i2 } = e2;
      return "reject" === t2 ? (Nr(o2, 1, r2), Nr(i2, 1, this.maximumMonthLength(e2))) : (o2 = jr(o2, 1, r2), i2 = jr(i2, 1, this.maximumMonthLength({ ...e2, month: o2 }))), { ...e2, month: o2, day: i2 };
    }
    calendarToIsoDate(e2, t2 = "constrain", n2) {
      const r2 = e2;
      let o2 = this.adjustCalendarDate(e2, n2, t2, false);
      o2 = this.regulateMonthDayNaive(o2, t2, n2);
      const { year: i2, month: a2, day: s2 } = o2, c2 = JSON.stringify({ func: "calendarToIsoDate", year: i2, month: a2, day: s2, overflow: t2, id: this.id });
      let d2, h2 = n2.get(c2);
      if (h2) return h2;
      if (void 0 !== r2.year && void 0 !== r2.month && void 0 !== r2.day && (r2.year !== o2.year || r2.month !== o2.month || r2.day !== o2.day) && (d2 = JSON.stringify({ func: "calendarToIsoDate", year: r2.year, month: r2.month, day: r2.day, overflow: t2, id: this.id }), h2 = n2.get(d2), h2)) return h2;
      let u2 = this.estimateIsoDate({ year: i2, month: a2, day: s2 });
      const l2 = (e3) => {
        let r3 = this.addDaysIso(u2, e3);
        if (o2.day > this.minimumMonthLength(o2)) {
          let e4 = this.isoToCalendarDate(r3, n2);
          for (; e4.month !== a2 || e4.year !== i2; ) {
            if ("reject" === t2) throw new RangeError(`day ${s2} does not exist in month ${a2} of year ${i2}`);
            r3 = this.addDaysIso(r3, -1), e4 = this.isoToCalendarDate(r3, n2);
          }
        }
        return r3;
      };
      let m2 = 0, f2 = this.isoToCalendarDate(u2, n2), y2 = ri(o2, f2);
      if (0 !== y2.years || 0 !== y2.months || 0 !== y2.days) {
        const e3 = 365 * y2.years + 30 * y2.months + y2.days;
        u2 = this.addDaysIso(u2, e3), f2 = this.isoToCalendarDate(u2, n2), y2 = ri(o2, f2), 0 === y2.years && 0 === y2.months ? u2 = l2(y2.days) : m2 = this.compareCalendarDates(o2, f2);
      }
      let p2 = 8;
      for (; m2; ) {
        u2 = this.addDaysIso(u2, m2 * p2);
        const e3 = f2;
        f2 = this.isoToCalendarDate(u2, n2);
        const i3 = m2;
        if (m2 = this.compareCalendarDates(o2, f2), m2) {
          if (y2 = ri(o2, f2), 0 === y2.years && 0 === y2.months) u2 = l2(y2.days), m2 = 0;
          else if (i3 && m2 !== i3) if (p2 > 1) p2 /= 2;
          else {
            if ("reject" === t2) throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({ ...r2 })}`);
            this.compareCalendarDates(f2, e3) > 0 && (u2 = this.addDaysIso(u2, -1)), m2 = 0;
          }
        }
      }
      if (n2.set(c2, u2), d2 && n2.set(d2, u2), void 0 === o2.year || void 0 === o2.month || void 0 === o2.day || void 0 === o2.monthCode || this.hasEra && (void 0 === o2.era || void 0 === o2.eraYear)) throw new RangeError("Unexpected missing property");
      return u2;
    }
    compareCalendarDates(e2, t2) {
      return e2.year !== t2.year ? Bo(e2.year - t2.year) : e2.month !== t2.month ? Bo(e2.month - t2.month) : e2.day !== t2.day ? Bo(e2.day - t2.day) : 0;
    }
    regulateDate(e2, t2 = "constrain", n2) {
      const r2 = this.calendarToIsoDate(e2, t2, n2);
      return this.isoToCalendarDate(r2, n2);
    }
    addDaysIso(e2, t2) {
      return Or(e2.year, e2.month, e2.day + t2);
    }
    addDaysCalendar(e2, t2, n2) {
      const r2 = this.calendarToIsoDate(e2, "constrain", n2), o2 = this.addDaysIso(r2, t2);
      return this.isoToCalendarDate(o2, n2);
    }
    addMonthsCalendar(e2, t2, n2, r2) {
      let o2 = e2;
      const { day: i2 } = o2;
      for (let e3 = 0, n3 = Math.abs(t2); e3 < n3; e3++) {
        const { month: e4 } = o2, n4 = o2, a2 = t2 < 0 ? -Math.max(i2, this.daysInPreviousMonth(o2, r2)) : this.daysInMonth(o2, r2), s2 = this.calendarToIsoDate(o2, "constrain", r2);
        let c2 = this.addDaysIso(s2, a2);
        if (o2 = this.isoToCalendarDate(c2, r2), t2 > 0) {
          const t3 = this.monthsInYear(n4, r2);
          for (; o2.month - 1 != e4 % t3; ) c2 = this.addDaysIso(c2, -1), o2 = this.isoToCalendarDate(c2, r2);
        }
        o2.day !== i2 && (o2 = this.regulateDate({ ...o2, day: i2 }, "constrain", r2));
      }
      if ("reject" === n2 && o2.day !== i2) throw new RangeError(`Day ${i2} does not exist in resulting calendar month`);
      return o2;
    }
    addCalendar(e2, { years: t2 = 0, months: n2 = 0, weeks: r2 = 0, days: o2 = 0 }, i2, a2) {
      const { year: s2, day: c2, monthCode: d2 } = e2, h2 = this.adjustCalendarDate({ year: s2 + t2, monthCode: d2, day: c2 }, a2), u2 = this.addMonthsCalendar(h2, n2, i2, a2), l2 = o2 + 7 * r2;
      return this.addDaysCalendar(u2, l2, a2);
    }
    untilCalendar(e2, t2, n2, r2) {
      let o2 = 0, i2 = 0, a2 = 0, s2 = 0;
      switch (n2) {
        case "day":
          o2 = this.calendarDaysUntil(e2, t2, r2);
          break;
        case "week": {
          const n3 = this.calendarDaysUntil(e2, t2, r2);
          o2 = n3 % 7, i2 = (n3 - o2) / 7;
          break;
        }
        case "month":
        case "year": {
          const i3 = this.compareCalendarDates(t2, e2);
          if (!i3) return { years: 0, months: 0, weeks: 0, days: 0 };
          const c2 = t2.year - e2.year, d2 = t2.day - e2.day;
          if ("year" === n2 && c2) {
            let n3 = 0;
            t2.monthCode > e2.monthCode && (n3 = 1), t2.monthCode < e2.monthCode && (n3 = -1), n3 || (n3 = Math.sign(d2)), s2 = n3 * i3 < 0 ? c2 - i3 : c2;
          }
          let h2, u2 = s2 ? this.addCalendar(e2, { years: s2 }, "constrain", r2) : e2;
          do {
            a2 += i3, h2 = u2, u2 = this.addMonthsCalendar(h2, i3, "constrain", r2), u2.day !== e2.day && (u2 = this.regulateDate({ ...u2, day: e2.day }, "constrain", r2));
          } while (this.compareCalendarDates(t2, u2) * i3 >= 0);
          a2 -= i3, o2 = this.calendarDaysUntil(h2, t2, r2);
          break;
        }
      }
      return { years: s2, months: a2, weeks: i2, days: o2 };
    }
    daysInMonth(e2, t2) {
      const { day: n2 } = e2, r2 = this.maximumMonthLength(e2), o2 = this.minimumMonthLength(e2);
      if (o2 === r2) return o2;
      const i2 = n2 <= r2 - o2 ? r2 : o2, a2 = this.calendarToIsoDate(e2, "constrain", t2), s2 = this.addDaysIso(a2, i2), c2 = this.isoToCalendarDate(s2, t2), d2 = this.addDaysIso(s2, -c2.day);
      return this.isoToCalendarDate(d2, t2).day;
    }
    daysInPreviousMonth(e2, t2) {
      const { day: n2, month: r2, year: o2 } = e2;
      let i2 = { year: r2 > 1 ? o2 : o2 - 1, month: r2, day: 1 };
      const a2 = r2 > 1 ? r2 - 1 : this.monthsInYear(i2, t2);
      i2 = { ...i2, month: a2 };
      const s2 = this.minimumMonthLength(i2), c2 = this.maximumMonthLength(i2);
      if (s2 === c2) return c2;
      const d2 = this.calendarToIsoDate(e2, "constrain", t2), h2 = this.addDaysIso(d2, -n2);
      return this.isoToCalendarDate(h2, t2).day;
    }
    startOfCalendarYear(e2) {
      return { year: e2.year, month: 1, monthCode: "M01", day: 1 };
    }
    startOfCalendarMonth(e2) {
      return { year: e2.year, month: e2.month, day: 1 };
    }
    calendarDaysUntil(e2, t2, n2) {
      const r2 = this.calendarToIsoDate(e2, "constrain", n2), o2 = this.calendarToIsoDate(t2, "constrain", n2);
      return Gr(o2.year, o2.month - 1, o2.day) - Gr(r2.year, r2.month - 1, r2.day);
    }
    monthDaySearchStartYear(e2, t2) {
      return 1972;
    }
    monthDayFromFields(e2, t2, n2) {
      let r2, o2, i2, a2, s2, { era: c2, eraYear: d2, year: h2, month: u2, monthCode: l2, day: m2 } = e2;
      if (void 0 !== u2 && void 0 === h2 && (!this.hasEra || void 0 === c2 || void 0 === d2)) throw new TypeError("when month is present, year (or era and eraYear) are required");
      (void 0 === l2 || void 0 !== h2 || this.hasEra && void 0 !== d2) && ({ monthCode: l2, day: m2 } = this.isoToCalendarDate(this.calendarToIsoDate(e2, t2, n2), n2));
      const f2 = { year: this.monthDaySearchStartYear(l2, m2), month: 12, day: 31 }, y2 = this.isoToCalendarDate(f2, n2), p2 = y2.monthCode > l2 || y2.monthCode === l2 && y2.day >= m2 ? y2.year : y2.year - 1;
      for (let e3 = 0; e3 < 20; e3++) {
        const c3 = this.adjustCalendarDate({ day: m2, monthCode: l2, year: p2 - e3 }, n2), d3 = this.calendarToIsoDate(c3, "constrain", n2), h3 = this.isoToCalendarDate(d3, n2);
        if ({ year: r2, month: o2, day: i2 } = d3, h3.monthCode === l2 && h3.day === m2) return { month: o2, day: i2, year: r2 };
        if ("constrain" === t2) {
          const e4 = this.maxLengthOfMonthCodeInAnyYear(h3.monthCode);
          if (h3.monthCode === l2 && h3.day === e4 && m2 > e4) return { month: o2, day: i2, year: r2 };
          (void 0 === a2 || h3.monthCode === a2.monthCode && h3.day > a2.day) && (a2 = h3, s2 = d3);
        }
      }
      if ("constrain" === t2 && void 0 !== s2) return s2;
      throw new RangeError(`No recent ${this.id} year with monthCode ${l2} and day ${m2}`);
    }
    getFirstDayOfWeek() {
    }
    getMinimalDaysInFirstWeek() {
    }
  };
  var HebrewHelper = class extends HelperBase {
    constructor() {
      super(...arguments), this.id = "hebrew", this.calendarType = "lunisolar", this.months = { Tishri: { leap: 1, regular: 1, monthCode: "M01", days: 30 }, Heshvan: { leap: 2, regular: 2, monthCode: "M02", days: { min: 29, max: 30 } }, Kislev: { leap: 3, regular: 3, monthCode: "M03", days: { min: 29, max: 30 } }, Tevet: { leap: 4, regular: 4, monthCode: "M04", days: 29 }, Shevat: { leap: 5, regular: 5, monthCode: "M05", days: 30 }, Adar: { leap: void 0, regular: 6, monthCode: "M06", days: 29 }, "Adar I": { leap: 6, regular: void 0, monthCode: "M05L", days: 30 }, "Adar II": { leap: 7, regular: void 0, monthCode: "M06", days: 29 }, Nisan: { leap: 8, regular: 7, monthCode: "M07", days: 30 }, Iyar: { leap: 9, regular: 8, monthCode: "M08", days: 29 }, Sivan: { leap: 10, regular: 9, monthCode: "M09", days: 30 }, Tamuz: { leap: 11, regular: 10, monthCode: "M10", days: 29 }, Av: { leap: 12, regular: 11, monthCode: "M11", days: 30 }, Elul: { leap: 13, regular: 12, monthCode: "M12", days: 29 } };
    }
    inLeapYear(e2) {
      const { year: t2 } = e2;
      return (7 * t2 + 1) % 19 < 7;
    }
    monthsInYear(e2) {
      return this.inLeapYear(e2) ? 13 : 12;
    }
    minimumMonthLength(e2) {
      return this.minMaxMonthLength(e2, "min");
    }
    maximumMonthLength(e2) {
      return this.minMaxMonthLength(e2, "max");
    }
    minMaxMonthLength(e2, t2) {
      const { month: n2, year: r2 } = e2, o2 = this.getMonthCode(r2, n2), i2 = Object.entries(this.months).find(((e3) => e3[1].monthCode === o2));
      if (void 0 === i2) throw new RangeError(`unmatched Hebrew month: ${n2}`);
      const a2 = i2[1].days;
      return "number" == typeof a2 ? a2 : a2[t2];
    }
    maxLengthOfMonthCodeInAnyYear(e2) {
      return ["M04", "M06", "M08", "M10", "M12"].includes(e2) ? 29 : 30;
    }
    estimateIsoDate(e2) {
      const { year: t2 } = e2;
      return { year: t2 - 3760, month: 1, day: 1 };
    }
    getMonthCode(e2, t2) {
      return this.inLeapYear({ year: e2 }) ? 6 === t2 ? ei(5, true) : ei(t2 < 6 ? t2 : t2 - 1) : ei(t2);
    }
    adjustCalendarDate(e2, t2, n2 = "constrain", r2 = false) {
      let { year: o2, month: i2, monthCode: a2, day: s2, monthExtra: c2 } = e2;
      if (void 0 === o2) throw new TypeError("Missing property: year");
      if (r2) {
        if (c2) {
          const e3 = this.months[c2];
          if (!e3) throw new RangeError(`Unrecognized month from formatToParts: ${c2}`);
          i2 = this.inLeapYear({ year: o2 }) ? e3.leap : e3.regular;
        }
        return a2 = this.getMonthCode(o2, i2), { year: o2, month: i2, day: s2, monthCode: a2 };
      }
      if (this.validateCalendarDate(e2), void 0 === i2) if (a2.endsWith("L")) {
        if ("M05L" !== a2) throw new RangeError(`Hebrew leap month must have monthCode M05L, not ${a2}`);
        if (i2 = 6, !this.inLeapYear({ year: o2 })) {
          if ("reject" === n2) throw new RangeError(`Hebrew monthCode M05L is invalid in year ${o2} which is not a leap year`);
          i2 = 6, a2 = "M06";
        }
      } else {
        i2 = Qo(a2), this.inLeapYear({ year: o2 }) && i2 >= 6 && i2++;
        const e3 = this.monthsInYear({ year: o2 });
        if (i2 < 1 || i2 > e3) throw new RangeError(`Invalid monthCode: ${a2}`);
      }
      else if ("reject" === n2 ? (Nr(i2, 1, this.monthsInYear({ year: o2 })), Nr(s2, 1, this.maximumMonthLength({ year: o2, month: i2 }))) : (i2 = jr(i2, 1, this.monthsInYear({ year: o2 })), s2 = jr(s2, 1, this.maximumMonthLength({ year: o2, month: i2 }))), void 0 === a2) a2 = this.getMonthCode(o2, i2);
      else if (this.getMonthCode(o2, i2) !== a2) throw new RangeError(`monthCode ${a2} doesn't correspond to month ${i2} in Hebrew year ${o2}`);
      return { ...e2, day: s2, month: i2, monthCode: a2, year: o2 };
    }
  };
  var IslamicBaseHelper = class extends HelperBase {
    constructor() {
      super(...arguments), this.calendarType = "lunar", this.DAYS_PER_ISLAMIC_YEAR = 354 + 11 / 30, this.DAYS_PER_ISO_YEAR = 365.2425;
    }
    inLeapYear(e2, t2) {
      const n2 = { year: e2.year, month: 1, monthCode: "M01", day: 1 }, r2 = { year: e2.year + 1, month: 1, monthCode: "M01", day: 1 };
      return 355 === this.calendarDaysUntil(n2, r2, t2);
    }
    monthsInYear() {
      return 12;
    }
    minimumMonthLength() {
      return 29;
    }
    maximumMonthLength() {
      return 30;
    }
    maxLengthOfMonthCodeInAnyYear() {
      return 30;
    }
    estimateIsoDate(e2) {
      const { year: t2 } = this.adjustCalendarDate(e2);
      return { year: Math.floor(t2 * this.DAYS_PER_ISLAMIC_YEAR / this.DAYS_PER_ISO_YEAR) + 622, month: 1, day: 1 };
    }
  };
  var IslamicHelper = class extends IslamicBaseHelper {
    constructor() {
      super(...arguments), this.id = "islamic";
    }
  };
  var IslamicUmalquraHelper = class extends IslamicBaseHelper {
    constructor() {
      super(...arguments), this.id = "islamic-umalqura";
    }
  };
  var IslamicTblaHelper = class extends IslamicBaseHelper {
    constructor() {
      super(...arguments), this.id = "islamic-tbla";
    }
  };
  var IslamicCivilHelper = class extends IslamicBaseHelper {
    constructor() {
      super(...arguments), this.id = "islamic-civil";
    }
  };
  var IslamicRgsaHelper = class extends IslamicBaseHelper {
    constructor() {
      super(...arguments), this.id = "islamic-rgsa";
    }
  };
  var IslamicCcHelper = class extends IslamicBaseHelper {
    constructor() {
      super(...arguments), this.id = "islamicc";
    }
  };
  var PersianHelper = class extends HelperBase {
    constructor() {
      super(...arguments), this.id = "persian", this.calendarType = "solar";
    }
    inLeapYear(e2, t2) {
      return 30 === this.daysInMonth({ year: e2.year, month: 12, day: 1 }, t2);
    }
    monthsInYear() {
      return 12;
    }
    minimumMonthLength(e2) {
      const { month: t2 } = e2;
      return 12 === t2 ? 29 : t2 <= 6 ? 31 : 30;
    }
    maximumMonthLength(e2) {
      const { month: t2 } = e2;
      return 12 === t2 ? 30 : t2 <= 6 ? 31 : 30;
    }
    maxLengthOfMonthCodeInAnyYear(e2) {
      return Qo(e2) <= 6 ? 31 : 30;
    }
    estimateIsoDate(e2) {
      const { year: t2 } = this.adjustCalendarDate(e2);
      return { year: t2 + 621, month: 1, day: 1 };
    }
  };
  var IndianHelper = class extends HelperBase {
    constructor() {
      super(...arguments), this.id = "indian", this.calendarType = "solar", this.months = { 1: { length: 30, month: 3, day: 22, leap: { length: 31, month: 3, day: 21 } }, 2: { length: 31, month: 4, day: 21 }, 3: { length: 31, month: 5, day: 22 }, 4: { length: 31, month: 6, day: 22 }, 5: { length: 31, month: 7, day: 23 }, 6: { length: 31, month: 8, day: 23 }, 7: { length: 30, month: 9, day: 23 }, 8: { length: 30, month: 10, day: 23 }, 9: { length: 30, month: 11, day: 22 }, 10: { length: 30, month: 12, day: 22 }, 11: { length: 30, month: 1, nextYear: true, day: 21 }, 12: { length: 30, month: 2, nextYear: true, day: 20 } }, this.vulnerableToBceBug = "10/11/-79 Saka" !== (/* @__PURE__ */ new Date("0000-01-01T00:00Z")).toLocaleDateString("en-US-u-ca-indian", { timeZone: "UTC" });
    }
    inLeapYear(e2) {
      return oi(e2.year + 78);
    }
    monthsInYear() {
      return 12;
    }
    minimumMonthLength(e2) {
      return this.getMonthInfo(e2).length;
    }
    maximumMonthLength(e2) {
      return this.getMonthInfo(e2).length;
    }
    maxLengthOfMonthCodeInAnyYear(e2) {
      const t2 = Qo(e2);
      let n2 = this.months[t2];
      return n2 = n2.leap ?? n2, n2.length;
    }
    getMonthInfo(e2) {
      const { month: t2 } = e2;
      let n2 = this.months[t2];
      if (void 0 === n2) throw new RangeError(`Invalid month: ${t2}`);
      return this.inLeapYear(e2) && n2.leap && (n2 = n2.leap), n2;
    }
    estimateIsoDate(e2) {
      const t2 = this.adjustCalendarDate(e2), n2 = this.getMonthInfo(t2);
      return Or(t2.year + 78 + (n2.nextYear ? 1 : 0), n2.month, n2.day + t2.day - 1);
    }
    checkIcuBugs(e2) {
      if (this.vulnerableToBceBug && e2.year < 1) throw new RangeError(`calendar '${this.id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
    }
  };
  function oi(e2) {
    return e2 % 4 == 0 && (e2 % 100 != 0 || e2 % 400 == 0);
  }
  var GregorianBaseHelperFixedEpoch = class extends HelperBase {
    constructor(e2, t2) {
      super(), this.calendarType = "solar", this.id = e2, this.isoEpoch = t2;
    }
    inLeapYear(e2) {
      const { year: t2 } = this.estimateIsoDate({ month: 1, day: 1, year: e2.year });
      return oi(t2);
    }
    monthsInYear() {
      return 12;
    }
    minimumMonthLength(e2) {
      const { month: t2 } = e2;
      return 2 === t2 ? this.inLeapYear(e2) ? 29 : 28 : [4, 6, 9, 11].indexOf(t2) >= 0 ? 30 : 31;
    }
    maximumMonthLength(e2) {
      return this.minimumMonthLength(e2);
    }
    maxLengthOfMonthCodeInAnyYear(e2) {
      return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][Qo(e2) - 1];
    }
    estimateIsoDate(e2) {
      const t2 = this.adjustCalendarDate(e2);
      return St(t2.year + this.isoEpoch.year, t2.month + this.isoEpoch.month, t2.day + this.isoEpoch.day, "constrain");
    }
  };
  var GregorianBaseHelper = class extends HelperBase {
    constructor(e2, t2) {
      super(), this.hasEra = true, this.calendarType = "solar", this.id = e2;
      const { eras: n2, anchorEra: r2 } = (function(e3) {
        let t3, n3 = e3;
        if (0 === n3.length) throw new RangeError("Invalid era data: eras are required");
        if (1 === n3.length && n3[0].reverseOf) throw new RangeError("Invalid era data: anchor era cannot count years backwards");
        if (1 === n3.length && !n3[0].code) throw new RangeError("Invalid era data: at least one named era is required");
        if (n3.filter(((e4) => null != e4.reverseOf)).length > 1) throw new RangeError("Invalid era data: only one era can count years backwards");
        n3.forEach(((e4) => {
          if (e4.isAnchor || !e4.anchorEpoch && !e4.reverseOf) {
            if (t3) throw new RangeError("Invalid era data: cannot have multiple anchor eras");
            t3 = e4, e4.anchorEpoch = { year: e4.hasYearZero ? 0 : 1 };
          } else if (!e4.code) throw new RangeError("If era name is blank, it must be the anchor era");
        })), n3 = n3.filter(((e4) => e4.code)), n3.forEach(((e4) => {
          const { reverseOf: t4 } = e4;
          if (t4) {
            const r4 = n3.find(((e5) => e5.code === t4));
            if (void 0 === r4) throw new RangeError(`Invalid era data: unmatched reverseOf era: ${t4}`);
            e4.reverseOf = r4, e4.anchorEpoch = r4.anchorEpoch, e4.isoEpoch = r4.isoEpoch;
          }
          void 0 === e4.anchorEpoch.month && (e4.anchorEpoch.month = 1), void 0 === e4.anchorEpoch.day && (e4.anchorEpoch.day = 1);
        })), n3.sort(((e4, t4) => {
          if (e4.reverseOf) return 1;
          if (t4.reverseOf) return -1;
          if (!e4.isoEpoch || !t4.isoEpoch) throw new RangeError("Invalid era data: missing ISO epoch");
          return t4.isoEpoch.year - e4.isoEpoch.year;
        }));
        const r3 = n3[n3.length - 1].reverseOf;
        if (r3 && r3 !== n3[n3.length - 2]) throw new RangeError("Invalid era data: invalid reverse-sign era");
        return n3.forEach(((e4, t4) => {
          e4.genericName = "era" + (n3.length - 1 - t4);
        })), { eras: n3, anchorEra: t3 || n3[0] };
      })(t2);
      this.anchorEra = r2, this.eras = n2;
    }
    inLeapYear(e2) {
      const { year: t2 } = this.estimateIsoDate({ month: 1, day: 1, year: e2.year });
      return oi(t2);
    }
    monthsInYear() {
      return 12;
    }
    minimumMonthLength(e2) {
      const { month: t2 } = e2;
      return 2 === t2 ? this.inLeapYear(e2) ? 29 : 28 : [4, 6, 9, 11].indexOf(t2) >= 0 ? 30 : 31;
    }
    maximumMonthLength(e2) {
      return this.minimumMonthLength(e2);
    }
    maxLengthOfMonthCodeInAnyYear(e2) {
      return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][Qo(e2) - 1];
    }
    completeEraYear(e2) {
      const t2 = (t3, n3, r3) => {
        const o3 = e2[t3];
        if (null != o3 && o3 != n3 && !(r3 || []).includes(o3)) {
          const e3 = r3?.[0];
          throw new RangeError(`Input ${t3} ${o3} doesn't match calculated value ${e3 ? `${n3} (also called ${e3})` : n3}`);
        }
      }, n2 = (t3) => {
        let n3;
        const r3 = { ...e2, year: t3 }, o3 = this.eras.find(((e3, o4) => {
          if (o4 === this.eras.length - 1) {
            if (e3.reverseOf) {
              if (t3 > 0) throw new RangeError(`Signed year ${t3} is invalid for era ${e3.code}`);
              return n3 = e3.anchorEpoch.year - t3, true;
            }
            return n3 = t3 - e3.anchorEpoch.year + (e3.hasYearZero ? 0 : 1), true;
          }
          return this.compareCalendarDates(r3, e3.anchorEpoch) >= 0 && (n3 = t3 - e3.anchorEpoch.year + (e3.hasYearZero ? 0 : 1), true);
        }));
        if (!o3) throw new RangeError(`Year ${t3} was not matched by any era`);
        return { eraYear: n3, era: o3.code, eraNames: o3.names };
      };
      let { year: r2, eraYear: o2, era: i2 } = e2;
      if (null != r2) {
        const e3 = n2(r2);
        ({ eraYear: o2, era: i2 } = e3), t2("era", i2, e3?.eraNames), t2("eraYear", o2);
      } else {
        if (null == o2) throw new RangeError("Either year or eraYear and era are required");
        {
          if (void 0 === i2) throw new RangeError("era and eraYear must be provided together");
          const e3 = this.eras.find((({ code: e4, names: t3 = [] }) => e4 === i2 || t3.includes(i2)));
          if (!e3) throw new RangeError(`Era ${i2} (ISO year ${o2}) was not matched by any era`);
          r2 = e3.reverseOf ? e3.anchorEpoch.year - o2 : o2 + e3.anchorEpoch.year - (e3.hasYearZero ? 0 : 1), t2("year", r2), { eraYear: o2, era: i2 } = n2(r2);
        }
      }
      return { ...e2, year: r2, eraYear: o2, era: i2 };
    }
    adjustCalendarDate(e2, t2, n2 = "constrain") {
      let r2 = e2;
      const { month: o2, monthCode: i2 } = r2;
      return void 0 === o2 && (r2 = { ...r2, month: Qo(i2) }), this.validateCalendarDate(r2), r2 = this.completeEraYear(r2), super.adjustCalendarDate(r2, t2, n2);
    }
    estimateIsoDate(e2) {
      const t2 = this.adjustCalendarDate(e2), { year: n2, month: r2, day: o2 } = t2, { anchorEra: i2 } = this;
      return St(n2 + i2.isoEpoch.year - (i2.hasYearZero ? 0 : 1), r2, o2, "constrain");
    }
  };
  var SameMonthDayAsGregorianBaseHelper = class extends GregorianBaseHelper {
    constructor(e2, t2) {
      super(e2, t2);
    }
    isoToCalendarDate(e2) {
      const { year: t2, month: n2, day: r2 } = e2, o2 = ei(n2), i2 = t2 - this.anchorEra.isoEpoch.year + 1;
      return this.completeEraYear({ year: i2, month: n2, monthCode: o2, day: r2 });
    }
  };
  var ii = { inLeapYear(e2) {
    const { year: t2 } = e2;
    return (t2 + 1) % 4 == 0;
  }, monthsInYear: () => 13, minimumMonthLength(e2) {
    const { month: t2 } = e2;
    return 13 === t2 ? this.inLeapYear(e2) ? 6 : 5 : 30;
  }, maximumMonthLength(e2) {
    return this.minimumMonthLength(e2);
  }, maxLengthOfMonthCodeInAnyYear: (e2) => "M13" === e2 ? 6 : 30 };
  var OrthodoxBaseHelperFixedEpoch = class extends GregorianBaseHelperFixedEpoch {
    constructor(e2, t2) {
      super(e2, t2), this.inLeapYear = ii.inLeapYear, this.monthsInYear = ii.monthsInYear, this.minimumMonthLength = ii.minimumMonthLength, this.maximumMonthLength = ii.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = ii.maxLengthOfMonthCodeInAnyYear;
    }
  };
  var OrthodoxBaseHelper = class extends GregorianBaseHelper {
    constructor(e2, t2) {
      super(e2, t2), this.inLeapYear = ii.inLeapYear, this.monthsInYear = ii.monthsInYear, this.minimumMonthLength = ii.minimumMonthLength, this.maximumMonthLength = ii.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = ii.maxLengthOfMonthCodeInAnyYear;
    }
  };
  var EthioaaHelper = class extends OrthodoxBaseHelperFixedEpoch {
    constructor() {
      super("ethioaa", { year: -5492, month: 7, day: 17 });
    }
  };
  var CopticHelper = class extends OrthodoxBaseHelper {
    constructor() {
      super("coptic", [{ code: "coptic", isoEpoch: { year: 284, month: 8, day: 29 } }, { code: "coptic-inverse", reverseOf: "coptic" }]);
    }
  };
  var EthiopicHelper = class extends OrthodoxBaseHelper {
    constructor() {
      super("ethiopic", [{ code: "ethioaa", names: ["ethiopic-amete-alem", "mundi"], isoEpoch: { year: -5492, month: 7, day: 17 } }, { code: "ethiopic", names: ["incar"], isoEpoch: { year: 8, month: 8, day: 27 }, anchorEpoch: { year: 5501 } }]);
    }
  };
  var RocHelper = class extends SameMonthDayAsGregorianBaseHelper {
    constructor() {
      super("roc", [{ code: "roc", names: ["minguo"], isoEpoch: { year: 1912, month: 1, day: 1 } }, { code: "roc-inverse", names: ["before-roc"], reverseOf: "roc" }]);
    }
  };
  var BuddhistHelper = class extends GregorianBaseHelperFixedEpoch {
    constructor() {
      super("buddhist", { year: -543, month: 1, day: 1 });
    }
  };
  var GregoryHelper = class extends SameMonthDayAsGregorianBaseHelper {
    constructor() {
      super("gregory", [{ code: "gregory", names: ["ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "gregory-inverse", names: ["be", "bce"], reverseOf: "gregory" }]);
    }
    reviseIntlEra(e2) {
      let { era: t2, eraYear: n2 } = e2;
      return "b" === t2 && (t2 = "gregory-inverse"), "a" === t2 && (t2 = "gregory"), { era: t2, eraYear: n2 };
    }
    getFirstDayOfWeek() {
      return 1;
    }
    getMinimalDaysInFirstWeek() {
      return 1;
    }
  };
  var JapaneseHelper = class extends SameMonthDayAsGregorianBaseHelper {
    constructor() {
      super("japanese", [{ code: "reiwa", isoEpoch: { year: 2019, month: 5, day: 1 }, anchorEpoch: { year: 2019, month: 5, day: 1 } }, { code: "heisei", isoEpoch: { year: 1989, month: 1, day: 8 }, anchorEpoch: { year: 1989, month: 1, day: 8 } }, { code: "showa", isoEpoch: { year: 1926, month: 12, day: 25 }, anchorEpoch: { year: 1926, month: 12, day: 25 } }, { code: "taisho", isoEpoch: { year: 1912, month: 7, day: 30 }, anchorEpoch: { year: 1912, month: 7, day: 30 } }, { code: "meiji", isoEpoch: { year: 1868, month: 9, day: 8 }, anchorEpoch: { year: 1868, month: 9, day: 8 } }, { code: "japanese", names: ["japanese", "gregory", "ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "japanese-inverse", names: ["japanese-inverse", "gregory-inverse", "bc", "bce"], reverseOf: "japanese" }]), this.erasBeginMidYear = true;
    }
    reviseIntlEra(e2, t2) {
      const { era: n2, eraYear: r2 } = e2, { year: o2 } = t2;
      return this.eras.find(((e3) => e3.code === n2)) ? { era: n2, eraYear: r2 } : o2 < 1 ? { era: "japanese-inverse", eraYear: 1 - o2 } : { era: "japanese", eraYear: o2 };
    }
  };
  var ChineseBaseHelper = class extends HelperBase {
    constructor() {
      super(...arguments), this.calendarType = "lunisolar";
    }
    inLeapYear(e2, t2) {
      const n2 = this.getMonthList(e2.year, t2);
      return 13 === Object.entries(n2).length;
    }
    monthsInYear(e2, t2) {
      return this.inLeapYear(e2, t2) ? 13 : 12;
    }
    minimumMonthLength() {
      return 29;
    }
    maximumMonthLength() {
      return 30;
    }
    maxLengthOfMonthCodeInAnyYear(e2) {
      return ["M01L", "M09L", "M10L", "M11L", "M12L"].includes(e2) ? 29 : 30;
    }
    monthDaySearchStartYear(e2, t2) {
      const n2 = { M01L: [1651, 1651], M02L: [1947, 1765], M03L: [1966, 1955], M04L: [1963, 1944], M05L: [1971, 1952], M06L: [1960, 1941], M07L: [1968, 1938], M08L: [1957, 1718], M09L: [1832, 1832], M10L: [1870, 1870], M11L: [1814, 1814], M12L: [1890, 1890] }[e2] ?? [1972, 1972];
      return t2 < 30 ? n2[0] : n2[1];
    }
    getMonthList(e2, t2) {
      if (void 0 === e2) throw new TypeError("Missing year");
      const n2 = JSON.stringify({ func: "getMonthList", calendarYear: e2, id: this.id }), r2 = t2.get(n2);
      if (r2) return r2;
      const o2 = this.getFormatter(), i2 = (e3, t3) => {
        const n3 = ni({ isoYear: e3, isoMonth: 2, isoDay: 1 }), r3 = new Date(n3);
        r3.setUTCDate(t3 + 1);
        const i3 = o2.formatToParts(r3), a3 = i3.find(((e4) => "month" === e4.type)).value, s3 = +i3.find(((e4) => "day" === e4.type)).value, c3 = i3.find(((e4) => "relatedYear" === e4.type));
        let d3;
        if (void 0 === c3) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
        return d3 = +c3.value, { calendarMonthString: a3, calendarDay: s3, calendarYearToVerify: d3 };
      };
      let a2 = 17, { calendarMonthString: s2, calendarDay: c2, calendarYearToVerify: d2 } = i2(e2, a2);
      "1" !== s2 && (a2 += 29, { calendarMonthString: s2, calendarDay: c2 } = i2(e2, a2)), a2 -= c2 - 5;
      const h2 = {};
      let u2, l2, m2 = 1, f2 = false;
      do {
        ({ calendarMonthString: s2, calendarDay: c2, calendarYearToVerify: d2 } = i2(e2, a2)), u2 && (h2[l2].daysInMonth = u2 + 30 - c2), d2 !== e2 ? f2 = true : (h2[s2] = { monthIndex: m2++ }, a2 += 30), u2 = c2, l2 = s2;
      } while (!f2);
      return h2[l2].daysInMonth = u2 + 30 - c2, t2.set(n2, h2), h2;
    }
    estimateIsoDate(e2) {
      const { year: t2, month: n2 } = e2;
      return { year: t2, month: n2 >= 12 ? 12 : n2 + 1, day: 1 };
    }
    adjustCalendarDate(e2, t2, n2 = "constrain", r2 = false) {
      let { year: o2, month: i2, monthExtra: a2, day: s2, monthCode: c2 } = e2;
      if (void 0 === o2) throw new TypeError("Missing property: year");
      if (r2) {
        if (a2 && "bis" !== a2) throw new RangeError(`Unexpected leap month suffix: ${a2}`);
        const e3 = ei(i2, void 0 !== a2), n3 = `${i2}${a2 || ""}`, r3 = this.getMonthList(o2, t2)[n3];
        if (void 0 === r3) throw new RangeError(`Unmatched month ${n3} in Chinese year ${o2}`);
        return i2 = r3.monthIndex, { year: o2, month: i2, day: s2, monthCode: e3 };
      }
      if (this.validateCalendarDate(e2), void 0 === i2) {
        const e3 = this.getMonthList(o2, t2);
        let r3 = c2.replace(/^M|L$/g, ((e4) => "L" === e4 ? "bis" : ""));
        "0" === r3[0] && (r3 = r3.slice(1));
        let a3 = e3[r3];
        if (i2 = a3 && a3.monthIndex, void 0 === i2 && c2.endsWith("L") && "M13L" != c2 && "constrain" === n2) {
          const t3 = +c2.replace(/^M0?|L$/g, "");
          a3 = e3[t3], a3 && (i2 = a3.monthIndex, c2 = ei(t3));
        }
        if (void 0 === i2) throw new RangeError(`Unmatched month ${c2} in Chinese year ${o2}`);
      } else if (void 0 === c2) {
        const e3 = this.getMonthList(o2, t2), r3 = Object.entries(e3), a3 = r3.length;
        "reject" === n2 ? (Nr(i2, 1, a3), Nr(s2, 1, this.maximumMonthLength())) : (i2 = jr(i2, 1, a3), s2 = jr(s2, 1, this.maximumMonthLength()));
        const d2 = r3.find(((e4) => e4[1].monthIndex === i2));
        if (void 0 === d2) throw new RangeError(`Invalid month ${i2} in Chinese year ${o2}`);
        c2 = ei(+d2[0].replace("bis", ""), -1 !== d2[0].indexOf("bis"));
      } else {
        const e3 = this.getMonthList(o2, t2);
        let n3 = c2.replace(/^M|L$/g, ((e4) => "L" === e4 ? "bis" : ""));
        "0" === n3[0] && (n3 = n3.slice(1));
        const r3 = e3[n3];
        if (!r3) throw new RangeError(`Unmatched monthCode ${c2} in Chinese year ${o2}`);
        if (i2 !== r3.monthIndex) throw new RangeError(`monthCode ${c2} doesn't correspond to month ${i2} in Chinese year ${o2}`);
      }
      return { ...e2, year: o2, month: i2, monthCode: c2, day: s2 };
    }
  };
  var ChineseHelper = class extends ChineseBaseHelper {
    constructor() {
      super(...arguments), this.id = "chinese";
    }
  };
  var DangiHelper = class extends ChineseBaseHelper {
    constructor() {
      super(...arguments), this.id = "dangi";
    }
  };
  var NonIsoCalendar = class {
    constructor(e2) {
      this.helper = e2;
    }
    extraFields(e2) {
      return this.helper.hasEra && e2.includes("year") ? ["era", "eraYear"] : [];
    }
    resolveFields(e2) {
      if ("lunisolar" !== this.helper.calendarType) {
        const t2 = new OneObjectCache();
        ti(e2, void 0, this.helper.monthsInYear({ year: e2.year ?? 1972 }, t2));
      }
    }
    dateToISO(e2, t2) {
      const n2 = new OneObjectCache(), r2 = this.helper.calendarToIsoDate(e2, t2, n2);
      return n2.setObject(r2), r2;
    }
    monthDayToISOReferenceDate(e2, t2) {
      const n2 = new OneObjectCache(), r2 = this.helper.monthDayFromFields(e2, t2, n2);
      return n2.setObject(r2), r2;
    }
    fieldKeysToIgnore(e2) {
      const t2 = /* @__PURE__ */ new Set();
      for (let n2 = 0; n2 < e2.length; n2++) {
        const r2 = e2[n2];
        switch (t2.add(r2), r2) {
          case "era":
            t2.add("eraYear"), t2.add("year");
            break;
          case "eraYear":
            t2.add("era"), t2.add("year");
            break;
          case "year":
            t2.add("era"), t2.add("eraYear");
            break;
          case "month":
            t2.add("monthCode"), this.helper.erasBeginMidYear && (t2.add("era"), t2.add("eraYear"));
            break;
          case "monthCode":
            t2.add("month"), this.helper.erasBeginMidYear && (t2.add("era"), t2.add("eraYear"));
            break;
          case "day":
            this.helper.erasBeginMidYear && (t2.add("era"), t2.add("eraYear"));
        }
      }
      return Go(t2);
    }
    dateAdd(e2, { years: t2, months: n2, weeks: r2, days: o2 }, i2) {
      const a2 = OneObjectCache.getCacheForObject(e2), s2 = this.helper.isoToCalendarDate(e2, a2), c2 = this.helper.addCalendar(s2, { years: t2, months: n2, weeks: r2, days: o2 }, i2, a2), d2 = this.helper.calendarToIsoDate(c2, "constrain", a2);
      return OneObjectCache.getCacheForObject(d2) || new OneObjectCache(a2).setObject(d2), d2;
    }
    dateUntil(e2, t2, n2) {
      const r2 = OneObjectCache.getCacheForObject(e2), o2 = OneObjectCache.getCacheForObject(t2), i2 = this.helper.isoToCalendarDate(e2, r2), a2 = this.helper.isoToCalendarDate(t2, o2);
      return this.helper.untilCalendar(i2, a2, n2, r2);
    }
    isoToDate(e2, t2) {
      const n2 = OneObjectCache.getCacheForObject(e2), r2 = this.helper.isoToCalendarDate(e2, n2);
      if (t2.dayOfWeek && (r2.dayOfWeek = Xo.iso8601.isoToDate(e2, { dayOfWeek: true }).dayOfWeek), t2.dayOfYear) {
        const e3 = this.helper.startOfCalendarYear(r2), t3 = this.helper.calendarDaysUntil(e3, r2, n2);
        r2.dayOfYear = t3 + 1;
      }
      if (t2.weekOfYear && (r2.weekOfYear = Ko(this.helper.id, e2)), r2.daysInWeek = 7, t2.daysInMonth && (r2.daysInMonth = this.helper.daysInMonth(r2, n2)), t2.daysInYear) {
        const e3 = this.helper.startOfCalendarYear(r2), t3 = this.helper.addCalendar(e3, { years: 1 }, "constrain", n2);
        r2.daysInYear = this.helper.calendarDaysUntil(e3, t3, n2);
      }
      return t2.monthsInYear && (r2.monthsInYear = this.helper.monthsInYear(r2, n2)), t2.inLeapYear && (r2.inLeapYear = this.helper.inLeapYear(r2, n2)), r2;
    }
    getFirstDayOfWeek() {
      return this.helper.getFirstDayOfWeek();
    }
    getMinimalDaysInFirstWeek() {
      return this.helper.getMinimalDaysInFirstWeek();
    }
  };
  for (const e2 of [HebrewHelper, PersianHelper, EthiopicHelper, EthioaaHelper, CopticHelper, ChineseHelper, DangiHelper, RocHelper, IndianHelper, BuddhistHelper, GregoryHelper, JapaneseHelper, IslamicHelper, IslamicUmalquraHelper, IslamicTblaHelper, IslamicCivilHelper, IslamicRgsaHelper, IslamicCcHelper]) {
    const t2 = new e2();
    Xo[t2.id] = new NonIsoCalendar(t2);
  }
  se("calendarImpl", (function(e2) {
    return Xo[e2];
  }));
  var ai = Intl.DateTimeFormat;
  function si(e2, t2) {
    let n2 = re(e2, t2);
    return "function" == typeof n2 && (n2 = new ai(re(e2, G), n2(re(e2, K))), (function(e3, t3, n3) {
      const r2 = Q(e3);
      if (void 0 === r2) throw new TypeError("Missing slots for the given container");
      if (void 0 === r2[t3]) throw new TypeError(`tried to reset ${t3} which was not set`);
      r2[t3] = n3;
    })(e2, t2, n2)), n2;
  }
  function ci(e2) {
    return ne(e2, q);
  }
  var DateTimeFormatImpl = class {
    constructor(e2 = void 0, t2 = void 0) {
      !(function(e3, t3, n2) {
        const r2 = void 0 !== n2;
        let o2;
        if (r2) {
          const e4 = ["localeMatcher", "calendar", "numberingSystem", "hour12", "hourCycle", "timeZone", "weekday", "era", "year", "month", "day", "dayPeriod", "hour", "minute", "second", "fractionalSecondDigits", "timeZoneName", "formatMatcher", "dateStyle", "timeStyle"];
          o2 = (function(e5) {
            if (null == e5) throw new TypeError(`Expected object not ${e5}`);
            return Object(e5);
          })(n2);
          const t4 = /* @__PURE__ */ Object.create(null);
          for (let n3 = 0; n3 < e4.length; n3++) {
            const r3 = e4[n3];
            Object.prototype.hasOwnProperty.call(o2, r3) && (t4[r3] = o2[r3]);
          }
          o2 = t4;
        } else o2 = /* @__PURE__ */ Object.create(null);
        const i2 = new ai(t3, o2), a2 = i2.resolvedOptions();
        if (te(e3), r2) {
          const t4 = Object.assign(/* @__PURE__ */ Object.create(null), a2);
          for (const e4 in t4) Object.prototype.hasOwnProperty.call(o2, e4) || delete t4[e4];
          t4.hour12 = o2.hour12, t4.hourCycle = o2.hourCycle, oe(e3, K, t4);
        } else oe(e3, K, o2);
        oe(e3, G, a2.locale), oe(e3, q, i2), oe(e3, W, a2.timeZone), oe(e3, J, a2.calendar), oe(e3, B, vi), oe(e3, Z, gi), oe(e3, F, wi), oe(e3, H, pi), oe(e3, z, bi), oe(e3, A, Di);
        const s2 = r2 ? o2.timeZone : void 0;
        if (void 0 === s2) oe(e3, _, a2.timeZone);
        else {
          const t4 = We(s2);
          if (t4.startsWith("\u2212")) throw new RangeError("Unicode minus (U+2212) is not supported in time zone offsets");
          oe(e3, _, Bn(t4));
        }
      })(this, e2, t2);
    }
    get format() {
      vt(this, ci);
      const e2 = ui.bind(this);
      return Object.defineProperties(e2, { length: { value: 1, enumerable: false, writable: false, configurable: true }, name: { value: "", enumerable: false, writable: false, configurable: true } }), e2;
    }
    formatRange(e2, t2) {
      return vt(this, ci), mi.call(this, e2, t2);
    }
    formatToParts(e2, ...t2) {
      return vt(this, ci), li.call(this, e2, ...t2);
    }
    formatRangeToParts(e2, t2) {
      return vt(this, ci), fi.call(this, e2, t2);
    }
    resolvedOptions() {
      return vt(this, ci), hi.call(this);
    }
  };
  "formatToParts" in ai.prototype || delete DateTimeFormatImpl.prototype.formatToParts, "formatRangeToParts" in ai.prototype || delete DateTimeFormatImpl.prototype.formatRangeToParts;
  var di = function(e2 = void 0, t2 = void 0) {
    return new DateTimeFormatImpl(e2, t2);
  };
  function hi() {
    const e2 = re(this, q).resolvedOptions();
    return e2.timeZone = re(this, _), e2;
  }
  function ui(e2, ...t2) {
    let n2, r2, o2 = $i(e2, this);
    return o2.formatter ? (n2 = o2.formatter, r2 = [No(o2.epochNs, "floor")]) : (n2 = re(this, q), r2 = [e2, ...t2]), n2.format(...r2);
  }
  function li(e2, ...t2) {
    let n2, r2, o2 = $i(e2, this);
    return o2.formatter ? (n2 = o2.formatter, r2 = [No(o2.epochNs, "floor")]) : (n2 = re(this, q), r2 = [e2, ...t2]), n2.formatToParts(...r2);
  }
  function mi(e2, t2) {
    if (void 0 === e2 || void 0 === t2) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
    const n2 = Ci(e2), r2 = Ci(t2);
    let o2, i2 = [n2, r2];
    if (Ii(n2) !== Ii(r2)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
    if (Ii(n2)) {
      if (!Oi(n2, r2)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
      const { epochNs: e3, formatter: t3 } = $i(n2, this), { epochNs: a2, formatter: s2 } = $i(r2, this);
      t3 && (o2 = t3, i2 = [No(e3, "floor"), No(a2, "floor")]);
    }
    return o2 || (o2 = re(this, q)), o2.formatRange(...i2);
  }
  function fi(e2, t2) {
    if (void 0 === e2 || void 0 === t2) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
    const n2 = Ci(e2), r2 = Ci(t2);
    let o2, i2 = [n2, r2];
    if (Ii(n2) !== Ii(r2)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
    if (Ii(n2)) {
      if (!Oi(n2, r2)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
      const { epochNs: e3, formatter: t3 } = $i(n2, this), { epochNs: a2, formatter: s2 } = $i(r2, this);
      t3 && (o2 = t3, i2 = [No(e3, "floor"), No(a2, "floor")]);
    }
    return o2 || (o2 = re(this, q)), o2.formatRangeToParts(...i2);
  }
  function yi(e2 = {}, t2 = {}) {
    const n2 = Object.assign({}, e2), r2 = ["year", "month", "day", "hour", "minute", "second", "weekday", "dayPeriod", "timeZoneName", "dateStyle", "timeStyle"];
    for (let e3 = 0; e3 < r2.length; e3++) {
      const o2 = r2[e3];
      n2[o2] = o2 in t2 ? t2[o2] : n2[o2], false !== n2[o2] && void 0 !== n2[o2] || delete n2[o2];
    }
    return n2;
  }
  function pi(e2) {
    const t2 = yi(e2, { year: false, month: false, day: false, weekday: false, timeZoneName: false, dateStyle: false });
    if ("long" !== t2.timeStyle && "full" !== t2.timeStyle || (delete t2.timeStyle, Object.assign(t2, { hour: "numeric", minute: "2-digit", second: "2-digit" })), !Mi(t2)) {
      if (Ei(e2)) throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(e2)}]`);
      Object.assign(t2, { hour: "numeric", minute: "numeric", second: "numeric" });
    }
    return t2;
  }
  function gi(e2) {
    const t2 = { short: { year: "2-digit", month: "numeric" }, medium: { year: "numeric", month: "short" }, long: { year: "numeric", month: "long" }, full: { year: "numeric", month: "long" } }, n2 = yi(e2, { day: false, hour: false, minute: false, second: false, weekday: false, dayPeriod: false, timeZoneName: false, timeStyle: false });
    if ("dateStyle" in n2 && n2.dateStyle) {
      const e3 = n2.dateStyle;
      delete n2.dateStyle, Object.assign(n2, t2[e3]);
    }
    if (!("year" in n2 || "month" in n2 || "era" in n2)) {
      if (Ei(e2)) throw new TypeError(`cannot format PlainYearMonth with options [${Object.keys(e2)}]`);
      Object.assign(n2, { year: "numeric", month: "numeric" });
    }
    return n2;
  }
  function wi(e2) {
    const t2 = { short: { month: "numeric", day: "numeric" }, medium: { month: "short", day: "numeric" }, long: { month: "long", day: "numeric" }, full: { month: "long", day: "numeric" } }, n2 = yi(e2, { year: false, hour: false, minute: false, second: false, weekday: false, dayPeriod: false, timeZoneName: false, timeStyle: false });
    if ("dateStyle" in n2 && n2.dateStyle) {
      const e3 = n2.dateStyle;
      delete n2.dateStyle, Object.assign(n2, t2[e3]);
    }
    if (!("month" in n2) && !("day" in n2)) {
      if (Ei(e2)) throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(e2)}]`);
      Object.assign(n2, { month: "numeric", day: "numeric" });
    }
    return n2;
  }
  function vi(e2) {
    const t2 = yi(e2, { hour: false, minute: false, second: false, dayPeriod: false, timeZoneName: false, timeStyle: false });
    if (!Ti(t2)) {
      if (Ei(e2)) throw new TypeError(`cannot format PlainDate with options [${Object.keys(e2)}]`);
      Object.assign(t2, { year: "numeric", month: "numeric", day: "numeric" });
    }
    return t2;
  }
  function bi(e2) {
    const t2 = yi(e2, { timeZoneName: false });
    if (("long" === t2.timeStyle || "full" === t2.timeStyle) && (delete t2.timeStyle, Object.assign(t2, { hour: "numeric", minute: "2-digit", second: "2-digit" }), t2.dateStyle)) {
      const e3 = { short: { year: "numeric", month: "numeric", day: "numeric" }, medium: { year: "numeric", month: "short", day: "numeric" }, long: { year: "numeric", month: "long", day: "numeric" }, full: { year: "numeric", month: "long", day: "numeric", weekday: "long" } };
      Object.assign(t2, e3[t2.dateStyle]), delete t2.dateStyle;
    }
    if (!Mi(t2) && !Ti(t2)) {
      if (Ei(e2)) throw new TypeError(`cannot format PlainDateTime with options [${Object.keys(e2)}]`);
      Object.assign(t2, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
    }
    return t2;
  }
  function Di(e2) {
    let t2 = e2;
    return Mi(t2) || Ti(t2) || (t2 = Object.assign({}, t2, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" })), t2;
  }
  function Ti(e2) {
    return "year" in e2 || "month" in e2 || "day" in e2 || "weekday" in e2 || "dateStyle" in e2 || "era" in e2;
  }
  function Mi(e2) {
    return "hour" in e2 || "minute" in e2 || "second" in e2 || "timeStyle" in e2 || "dayPeriod" in e2 || "fractionalSecondDigits" in e2;
  }
  function Ei(e2) {
    return Ti(e2) || Mi(e2) || "dateStyle" in e2 || "timeStyle" in e2 || "timeZoneName" in e2;
  }
  function Ii(e2) {
    return mt(e2) || ft(e2) || yt(e2) || wt(e2) || pt(e2) || gt(e2) || ut(e2);
  }
  function Ci(e2) {
    return Ii(e2) ? e2 : qe(e2);
  }
  function Oi(e2, t2) {
    return !(!Ii(e2) || !Ii(t2) || ft(e2) && !ft(t2) || mt(e2) && !mt(t2) || yt(e2) && !yt(t2) || wt(e2) && !wt(t2) || pt(e2) && !pt(t2) || gt(e2) && !gt(t2) || ut(e2) && !ut(t2));
  }
  function $i(e2, t2) {
    if (ft(e2)) {
      const n2 = { isoDate: { year: 1970, month: 1, day: 1 }, time: re(e2, M) };
      return { epochNs: An(re(t2, W), n2, "compatible"), formatter: si(t2, H) };
    }
    if (pt(e2)) {
      const n2 = re(e2, E), r2 = re(t2, J);
      if (n2 !== r2) throw new RangeError(`cannot format PlainYearMonth with calendar ${n2} in locale with calendar ${r2}`);
      const o2 = xt(re(e2, D), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
      return { epochNs: An(re(t2, W), o2, "compatible"), formatter: si(t2, Z) };
    }
    if (gt(e2)) {
      const n2 = re(e2, E), r2 = re(t2, J);
      if (n2 !== r2) throw new RangeError(`cannot format PlainMonthDay with calendar ${n2} in locale with calendar ${r2}`);
      const o2 = xt(re(e2, D), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
      return { epochNs: An(re(t2, W), o2, "compatible"), formatter: si(t2, F) };
    }
    if (mt(e2)) {
      const n2 = re(e2, E), r2 = re(t2, J);
      if ("iso8601" !== n2 && n2 !== r2) throw new RangeError(`cannot format PlainDate with calendar ${n2} in locale with calendar ${r2}`);
      const o2 = xt(re(e2, D), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
      return { epochNs: An(re(t2, W), o2, "compatible"), formatter: si(t2, B) };
    }
    if (yt(e2)) {
      const n2 = re(e2, E), r2 = re(t2, J);
      if ("iso8601" !== n2 && n2 !== r2) throw new RangeError(`cannot format PlainDateTime with calendar ${n2} in locale with calendar ${r2}`);
      const o2 = re(e2, T);
      return { epochNs: An(re(t2, W), o2, "compatible"), formatter: si(t2, z) };
    }
    if (wt(e2)) throw new TypeError("Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");
    return ut(e2) ? { epochNs: re(e2, b), formatter: si(t2, A) } : {};
  }
  function Yi(e2) {
    const t2 = /* @__PURE__ */ Object.create(null);
    return t2.years = re(e2, Y), t2.months = re(e2, R), t2.weeks = re(e2, S), t2.days = re(e2, j), t2.hours = re(e2, k), t2.minutes = re(e2, N), t2.seconds = re(e2, x), t2.milliseconds = re(e2, L), t2.microseconds = re(e2, P), t2.nanoseconds = re(e2, U), t2;
  }
  DateTimeFormatImpl.prototype.constructor = di, Object.defineProperty(di, "prototype", { value: DateTimeFormatImpl.prototype, writable: false, enumerable: false, configurable: false }), di.supportedLocalesOf = ai.supportedLocalesOf, ae(di, "Intl.DateTimeFormat");
  var { format: Ri, formatToParts: Si } = Intl.DurationFormat?.prototype ?? /* @__PURE__ */ Object.create(null);
  function ji(e2) {
    Intl.DurationFormat.prototype.resolvedOptions.call(this);
    const t2 = Yi(sn(e2));
    return Ri.call(this, t2);
  }
  Intl.DurationFormat?.prototype && (Intl.DurationFormat.prototype.format = ji, Intl.DurationFormat.prototype.formatToParts = function(e2) {
    Intl.DurationFormat.prototype.resolvedOptions.call(this);
    const t2 = Yi(sn(e2));
    return Si.call(this, t2);
  });
  var ki = Object.freeze({ __proto__: null, DateTimeFormat: di, ModifiedIntlDurationFormatPrototypeFormat: ji });
  var Instant = class {
    constructor(e2) {
      if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
      In(this, Lo(e2));
    }
    get epochMilliseconds() {
      return vt(this, ut), No(re(this, b), "floor");
    }
    get epochNanoseconds() {
      return vt(this, ut), ko(import_jsbi.default.BigInt(re(this, b)));
    }
    add(e2) {
      return vt(this, ut), wo("add", this, e2);
    }
    subtract(e2) {
      return vt(this, ut), wo("subtract", this, e2);
    }
    until(e2, t2 = void 0) {
      return vt(this, ut), so("until", this, e2, t2);
    }
    since(e2, t2 = void 0) {
      return vt(this, ut), so("since", this, e2, t2);
    }
    round(e2) {
      if (vt(this, ut), void 0 === e2) throw new TypeError("options parameter is required");
      const t2 = "string" == typeof e2 ? Fo("smallestUnit", e2) : Zo(e2), n2 = Ft(t2), r2 = Ut(t2, "halfExpand"), o2 = Wt(t2, "smallestUnit", "time", qt);
      return Ht(n2, { hour: 24, minute: 1440, second: 86400, millisecond: 864e5, microsecond: 864e8, nanosecond: 864e11 }[o2], true), Cn(Io(re(this, b), n2, o2, r2));
    }
    equals(t2) {
      vt(this, ut);
      const n2 = cn(t2), r2 = re(this, b), o2 = re(n2, b);
      return import_jsbi.default.equal(import_jsbi.default.BigInt(r2), import_jsbi.default.BigInt(o2));
    }
    toString(e2 = void 0) {
      vt(this, ut);
      const t2 = Zo(e2), n2 = zt(t2), r2 = Ut(t2, "trunc"), o2 = Wt(t2, "smallestUnit", "time", void 0);
      if ("hour" === o2) throw new RangeError('smallestUnit must be a time unit other than "hour"');
      let i2 = t2.timeZone;
      void 0 !== i2 && (i2 = Bn(i2));
      const { precision: a2, unit: s2, increment: c2 } = At(o2, n2);
      return Xn(Cn(Io(re(this, b), c2, s2, r2)), i2, a2);
    }
    toJSON() {
      return vt(this, ut), Xn(this, void 0, "auto");
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      return vt(this, ut), new di(e2, t2).format(this);
    }
    valueOf() {
      qo("Instant");
    }
    toZonedDateTimeISO(e2) {
      vt(this, ut);
      const t2 = Bn(e2);
      return $n(re(this, b), t2, "iso8601");
    }
    static fromEpochMilliseconds(e2) {
      return Cn(xo(qe(e2)));
    }
    static fromEpochNanoseconds(e2) {
      return Cn(Lo(e2));
    }
    static from(e2) {
      return cn(e2);
    }
    static compare(t2, n2) {
      const r2 = cn(t2), o2 = cn(n2), i2 = re(r2, b), a2 = re(o2, b);
      return import_jsbi.default.lessThan(i2, a2) ? -1 : import_jsbi.default.greaterThan(i2, a2) ? 1 : 0;
    }
  };
  ae(Instant, "Temporal.Instant");
  var PlainDate = class {
    constructor(e2, t2, n2, r2 = "iso8601") {
      const o2 = _e(e2), i2 = _e(t2), a2 = _e(n2), s2 = zo(void 0 === r2 ? "iso8601" : Ve(r2));
      xr(o2, i2, a2), yn(this, { year: o2, month: i2, day: a2 }, s2);
    }
    get calendarId() {
      return vt(this, mt), re(this, E);
    }
    get era() {
      return Ni(this, "era");
    }
    get eraYear() {
      return Ni(this, "eraYear");
    }
    get year() {
      return Ni(this, "year");
    }
    get month() {
      return Ni(this, "month");
    }
    get monthCode() {
      return Ni(this, "monthCode");
    }
    get day() {
      return Ni(this, "day");
    }
    get dayOfWeek() {
      return Ni(this, "dayOfWeek");
    }
    get dayOfYear() {
      return Ni(this, "dayOfYear");
    }
    get weekOfYear() {
      return Ni(this, "weekOfYear")?.week;
    }
    get yearOfWeek() {
      return Ni(this, "weekOfYear")?.year;
    }
    get daysInWeek() {
      return Ni(this, "daysInWeek");
    }
    get daysInMonth() {
      return Ni(this, "daysInMonth");
    }
    get daysInYear() {
      return Ni(this, "daysInYear");
    }
    get monthsInYear() {
      return Ni(this, "monthsInYear");
    }
    get inLeapYear() {
      return Ni(this, "inLeapYear");
    }
    with(e2, t2 = void 0) {
      if (vt(this, mt), !Ae(e2)) throw new TypeError("invalid argument");
      bt(e2);
      const n2 = re(this, E);
      let r2 = en(n2, re(this, D));
      return r2 = Rn(n2, r2, tn(n2, e2, ["year", "month", "monthCode", "day"], [], "partial")), pn(Ln(n2, r2, Lt(Zo(t2))), n2);
    }
    withCalendar(e2) {
      vt(this, mt);
      const t2 = kn(e2);
      return pn(re(this, D), t2);
    }
    add(e2, t2 = void 0) {
      return vt(this, mt), vo("add", this, e2, t2);
    }
    subtract(e2, t2 = void 0) {
      return vt(this, mt), vo("subtract", this, e2, t2);
    }
    until(e2, t2 = void 0) {
      return vt(this, mt), co("until", this, e2, t2);
    }
    since(e2, t2 = void 0) {
      return vt(this, mt), co("since", this, e2, t2);
    }
    equals(e2) {
      vt(this, mt);
      const t2 = rn(e2);
      return 0 === Ro(re(this, D), re(t2, D)) && xn(re(this, E), re(t2, E));
    }
    toString(e2 = void 0) {
      return vt(this, mt), er(this, Zt(Zo(e2)));
    }
    toJSON() {
      return vt(this, mt), er(this);
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      return vt(this, mt), new di(e2, t2).format(this);
    }
    valueOf() {
      qo("PlainDate");
    }
    toPlainDateTime(e2 = void 0) {
      vt(this, mt);
      const t2 = un(e2);
      return wn(xt(re(this, D), t2), re(this, E));
    }
    toZonedDateTime(e2) {
      let t2, n2;
      if (vt(this, mt), Ae(e2)) {
        const r3 = e2.timeZone;
        void 0 === r3 ? t2 = Bn(e2) : (t2 = Bn(r3), n2 = e2.plainTime);
      } else t2 = Bn(e2);
      const r2 = re(this, D);
      let o2;
      return void 0 === n2 ? o2 = _n(t2, r2) : (n2 = hn(n2), o2 = An(t2, xt(r2, re(n2, M)), "compatible")), $n(o2, t2, re(this, E));
    }
    toPlainYearMonth() {
      vt(this, mt);
      const e2 = re(this, E);
      return En(Pn(e2, en(e2, re(this, D)), "constrain"), e2);
    }
    toPlainMonthDay() {
      vt(this, mt);
      const e2 = re(this, E);
      return bn(Un(e2, en(e2, re(this, D)), "constrain"), e2);
    }
    static from(e2, t2 = void 0) {
      return rn(e2, t2);
    }
    static compare(e2, t2) {
      const n2 = rn(e2), r2 = rn(t2);
      return Ro(re(n2, D), re(r2, D));
    }
  };
  function Ni(e2, t2) {
    vt(e2, mt);
    const n2 = re(e2, D);
    return Qt(e2).isoToDate(n2, { [t2]: true })[t2];
  }
  ae(PlainDate, "Temporal.PlainDate");
  var PlainDateTime = class {
    constructor(e2, t2, n2, r2 = 0, o2 = 0, i2 = 0, a2 = 0, s2 = 0, c2 = 0, d2 = "iso8601") {
      const h2 = _e(e2), u2 = _e(t2), l2 = _e(n2), m2 = void 0 === r2 ? 0 : _e(r2), f2 = void 0 === o2 ? 0 : _e(o2), y2 = void 0 === i2 ? 0 : _e(i2), p2 = void 0 === a2 ? 0 : _e(a2), g2 = void 0 === s2 ? 0 : _e(s2), w2 = void 0 === c2 ? 0 : _e(c2), v2 = zo(void 0 === d2 ? "iso8601" : Ve(d2));
      Ur(h2, u2, l2, m2, f2, y2, p2, g2, w2), gn(this, { isoDate: { year: h2, month: u2, day: l2 }, time: { hour: m2, minute: f2, second: y2, millisecond: p2, microsecond: g2, nanosecond: w2 } }, v2);
    }
    get calendarId() {
      return vt(this, yt), re(this, E);
    }
    get year() {
      return xi(this, "year");
    }
    get month() {
      return xi(this, "month");
    }
    get monthCode() {
      return xi(this, "monthCode");
    }
    get day() {
      return xi(this, "day");
    }
    get hour() {
      return Li(this, "hour");
    }
    get minute() {
      return Li(this, "minute");
    }
    get second() {
      return Li(this, "second");
    }
    get millisecond() {
      return Li(this, "millisecond");
    }
    get microsecond() {
      return Li(this, "microsecond");
    }
    get nanosecond() {
      return Li(this, "nanosecond");
    }
    get era() {
      return xi(this, "era");
    }
    get eraYear() {
      return xi(this, "eraYear");
    }
    get dayOfWeek() {
      return xi(this, "dayOfWeek");
    }
    get dayOfYear() {
      return xi(this, "dayOfYear");
    }
    get weekOfYear() {
      return xi(this, "weekOfYear")?.week;
    }
    get yearOfWeek() {
      return xi(this, "weekOfYear")?.year;
    }
    get daysInWeek() {
      return xi(this, "daysInWeek");
    }
    get daysInYear() {
      return xi(this, "daysInYear");
    }
    get daysInMonth() {
      return xi(this, "daysInMonth");
    }
    get monthsInYear() {
      return xi(this, "monthsInYear");
    }
    get inLeapYear() {
      return xi(this, "inLeapYear");
    }
    with(e2, t2 = void 0) {
      if (vt(this, yt), !Ae(e2)) throw new TypeError("invalid argument");
      bt(e2);
      const n2 = re(this, E), r2 = re(this, T);
      let o2 = { ...en(n2, r2.isoDate), ...r2.time };
      return o2 = Rn(n2, o2, tn(n2, e2, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], "partial")), wn(on(n2, o2, Lt(Zo(t2))), n2);
    }
    withPlainTime(e2 = void 0) {
      vt(this, yt);
      const t2 = un(e2);
      return wn(xt(re(this, T).isoDate, t2), re(this, E));
    }
    withCalendar(e2) {
      vt(this, yt);
      const t2 = kn(e2);
      return wn(re(this, T), t2);
    }
    add(e2, t2 = void 0) {
      return vt(this, yt), bo("add", this, e2, t2);
    }
    subtract(e2, t2 = void 0) {
      return vt(this, yt), bo("subtract", this, e2, t2);
    }
    until(e2, t2 = void 0) {
      return vt(this, yt), ho("until", this, e2, t2);
    }
    since(e2, t2 = void 0) {
      return vt(this, yt), ho("since", this, e2, t2);
    }
    round(e2) {
      if (vt(this, yt), void 0 === e2) throw new TypeError("options parameter is required");
      const t2 = "string" == typeof e2 ? Fo("smallestUnit", e2) : Zo(e2), n2 = Ft(t2), r2 = Ut(t2, "halfExpand"), o2 = Wt(t2, "smallestUnit", "time", qt, ["day"]), i2 = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[o2];
      Ht(n2, i2, 1 === i2);
      const a2 = re(this, T);
      return wn(1 === n2 && "nanosecond" === o2 ? a2 : Co(a2, n2, o2, r2), re(this, E));
    }
    equals(e2) {
      vt(this, yt);
      const t2 = an(e2);
      return 0 === jo(re(this, T), re(t2, T)) && xn(re(this, E), re(t2, E));
    }
    toString(e2 = void 0) {
      vt(this, yt);
      const t2 = Zo(e2), n2 = Zt(t2), r2 = zt(t2), o2 = Ut(t2, "trunc"), i2 = Wt(t2, "smallestUnit", "time", void 0);
      if ("hour" === i2) throw new RangeError('smallestUnit must be a time unit other than "hour"');
      const { precision: a2, unit: s2, increment: c2 } = At(i2, r2), d2 = Co(re(this, T), c2, s2, o2);
      return Br(d2), nr(d2, re(this, E), a2, n2);
    }
    toJSON() {
      return vt(this, yt), nr(re(this, T), re(this, E), "auto");
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      return vt(this, yt), new di(e2, t2).format(this);
    }
    valueOf() {
      qo("PlainDateTime");
    }
    toZonedDateTime(e2, t2 = void 0) {
      vt(this, yt);
      const n2 = Bn(e2), r2 = Pt(Zo(t2));
      return $n(An(n2, re(this, T), r2), n2, re(this, E));
    }
    toPlainDate() {
      return vt(this, yt), pn(re(this, T).isoDate, re(this, E));
    }
    toPlainTime() {
      return vt(this, yt), Tn(re(this, T).time);
    }
    static from(e2, t2 = void 0) {
      return an(e2, t2);
    }
    static compare(e2, t2) {
      const n2 = an(e2), r2 = an(t2);
      return jo(re(n2, T), re(r2, T));
    }
  };
  function xi(e2, t2) {
    vt(e2, yt);
    const n2 = re(e2, T).isoDate;
    return Qt(e2).isoToDate(n2, { [t2]: true })[t2];
  }
  function Li(e2, t2) {
    return vt(e2, yt), re(e2, T).time[t2];
  }
  ae(PlainDateTime, "Temporal.PlainDateTime");
  var Duration = class _Duration {
    constructor(e2 = 0, t2 = 0, n2 = 0, r2 = 0, o2 = 0, i2 = 0, a2 = 0, s2 = 0, c2 = 0, d2 = 0) {
      const h2 = void 0 === e2 ? 0 : Ge(e2), u2 = void 0 === t2 ? 0 : Ge(t2), l2 = void 0 === n2 ? 0 : Ge(n2), m2 = void 0 === r2 ? 0 : Ge(r2), f2 = void 0 === o2 ? 0 : Ge(o2), y2 = void 0 === i2 ? 0 : Ge(i2), p2 = void 0 === a2 ? 0 : Ge(a2), g2 = void 0 === s2 ? 0 : Ge(s2), w2 = void 0 === c2 ? 0 : Ge(c2), v2 = void 0 === d2 ? 0 : Ge(d2);
      zr(h2, u2, l2, m2, f2, y2, p2, g2, w2, v2), te(this), oe(this, Y, h2), oe(this, R, u2), oe(this, S, l2), oe(this, j, m2), oe(this, k, f2), oe(this, N, y2), oe(this, x, p2), oe(this, L, g2), oe(this, P, w2), oe(this, U, v2);
    }
    get years() {
      return vt(this, lt), re(this, Y);
    }
    get months() {
      return vt(this, lt), re(this, R);
    }
    get weeks() {
      return vt(this, lt), re(this, S);
    }
    get days() {
      return vt(this, lt), re(this, j);
    }
    get hours() {
      return vt(this, lt), re(this, k);
    }
    get minutes() {
      return vt(this, lt), re(this, N);
    }
    get seconds() {
      return vt(this, lt), re(this, x);
    }
    get milliseconds() {
      return vt(this, lt), re(this, L);
    }
    get microseconds() {
      return vt(this, lt), re(this, P);
    }
    get nanoseconds() {
      return vt(this, lt), re(this, U);
    }
    get sign() {
      return vt(this, lt), Mr(this);
    }
    get blank() {
      return vt(this, lt), 0 === Mr(this);
    }
    with(e2) {
      vt(this, lt);
      const t2 = kt(e2), { years: n2 = re(this, Y), months: r2 = re(this, R), weeks: o2 = re(this, S), days: i2 = re(this, j), hours: a2 = re(this, k), minutes: s2 = re(this, N), seconds: c2 = re(this, x), milliseconds: d2 = re(this, L), microseconds: h2 = re(this, P), nanoseconds: u2 = re(this, U) } = t2;
      return new _Duration(n2, r2, o2, i2, a2, s2, c2, d2, h2, u2);
    }
    negated() {
      return vt(this, lt), Sr(this);
    }
    abs() {
      return vt(this, lt), new _Duration(Math.abs(re(this, Y)), Math.abs(re(this, R)), Math.abs(re(this, S)), Math.abs(re(this, j)), Math.abs(re(this, k)), Math.abs(re(this, N)), Math.abs(re(this, x)), Math.abs(re(this, L)), Math.abs(re(this, P)), Math.abs(re(this, U)));
    }
    add(e2) {
      return vt(this, lt), go("add", this, e2);
    }
    subtract(e2) {
      return vt(this, lt), go("subtract", this, e2);
    }
    round(e2) {
      if (vt(this, lt), void 0 === e2) throw new TypeError("options parameter is required");
      const t2 = Jt(this), n2 = "string" == typeof e2 ? Fo("smallestUnit", e2) : Zo(e2);
      let r2 = Wt(n2, "largestUnit", "datetime", void 0, ["auto"]), { plainRelativeTo: o2, zonedRelativeTo: i2 } = _t(n2);
      const a2 = Ft(n2), s2 = Ut(n2, "halfExpand");
      let c2 = Wt(n2, "smallestUnit", "datetime", void 0), d2 = true;
      c2 || (d2 = false, c2 = "nanosecond");
      const h2 = Gt(t2, c2);
      let u2 = true;
      if (r2 || (u2 = false, r2 = h2), "auto" === r2 && (r2 = h2), !d2 && !u2) throw new RangeError("at least one of smallestUnit or largestUnit is required");
      if (Gt(r2, c2) !== r2) throw new RangeError(`largestUnit ${r2} cannot be smaller than smallestUnit ${c2}`);
      const l2 = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[c2];
      if (void 0 !== l2 && Ht(a2, l2, false), a2 > 1 && "date" === Vt(c2) && r2 !== c2) throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
      if (i2) {
        let e3 = Ar(this);
        const t3 = re(i2, $), n3 = re(i2, E), o3 = re(i2, b);
        return e3 = io(o3, po(o3, t3, n3, e3), t3, n3, r2, a2, c2, s2), "date" === Vt(r2) && (r2 = "hour"), _r(e3, r2);
      }
      if (o2) {
        let e3 = qr(this);
        const t3 = fo({ deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, e3.time), n3 = re(o2, D), i3 = re(o2, E), d3 = Sn(i3, n3, Nt(e3.date, t3.deltaDays), "constrain");
        return e3 = oo(xt(n3, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), xt(d3, t3), i3, r2, a2, c2, s2), _r(e3, r2);
      }
      if (Kt(t2)) throw new RangeError(`a starting point is required for ${t2}s balancing`);
      if (Kt(r2)) throw new RangeError(`a starting point is required for ${r2}s balancing`);
      let m2 = qr(this);
      if ("day" === c2) {
        const { quotient: e3, remainder: t3 } = m2.time.divmod(Se);
        let n3 = m2.date.days + e3 + Yo(t3, "day");
        n3 = Eo(n3, a2, s2), m2 = Jr({ years: 0, months: 0, weeks: 0, days: n3 }, TimeDuration.ZERO);
      } else m2 = Jr({ years: 0, months: 0, weeks: 0, days: 0 }, $o(m2.time, a2, c2, s2));
      return _r(m2, r2);
    }
    total(t2) {
      if (vt(this, lt), void 0 === t2) throw new TypeError("options argument is required");
      const n2 = "string" == typeof t2 ? Fo("unit", t2) : Zo(t2);
      let { plainRelativeTo: r2, zonedRelativeTo: o2 } = _t(n2);
      const i2 = Wt(n2, "unit", "datetime", qt);
      if (o2) {
        const e2 = Ar(this), t3 = re(o2, $), n3 = re(o2, E), r3 = re(o2, b);
        return (function(e3, t4, n4, r4, o3) {
          return "time" === Vt(o3) ? Yo(TimeDuration.fromEpochNsDiff(t4, e3), o3) : ro(eo(e3, t4, n4, r4, o3), t4, zn(n4, e3), n4, r4, o3);
        })(r3, po(r3, t3, n3, e2), t3, n3, i2);
      }
      if (r2) {
        const t3 = qr(this);
        let n3 = fo({ deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, t3.time);
        const o3 = re(r2, D), a3 = re(r2, E), s2 = Sn(a3, o3, Nt(t3.date, n3.deltaDays), "constrain");
        return (function(t4, n4, r3, o4) {
          if (0 == jo(t4, n4)) return 0;
          Br(t4), Br(n4);
          const i3 = Qr(t4, n4, r3, o4);
          return "nanosecond" === o4 ? import_jsbi.default.toNumber(i3.time.totalNs) : ro(i3, pr(n4), t4, null, r3, o4);
        })(xt(o3, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), xt(s2, n3), a3, i2);
      }
      const a2 = Jt(this);
      if (Kt(a2)) throw new RangeError(`a starting point is required for ${a2}s total`);
      if (Kt(i2)) throw new RangeError(`a starting point is required for ${i2}s total`);
      return Yo(qr(this).time, i2);
    }
    toString(e2 = void 0) {
      vt(this, lt);
      const t2 = Zo(e2), n2 = zt(t2), r2 = Ut(t2, "trunc"), o2 = Wt(t2, "smallestUnit", "time", void 0);
      if ("hour" === o2 || "minute" === o2) throw new RangeError('smallestUnit must be a time unit other than "hours" or "minutes"');
      const { precision: i2, unit: a2, increment: s2 } = At(o2, n2);
      if ("nanosecond" === a2 && 1 === s2) return Qn(this, i2);
      const c2 = Jt(this);
      let d2 = Ar(this);
      const h2 = $o(d2.time, s2, a2, r2);
      return d2 = Jr(d2.date, h2), Qn(_r(d2, Gt(c2, "second")), i2);
    }
    toJSON() {
      return vt(this, lt), Qn(this, "auto");
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      if (vt(this, lt), "function" == typeof Intl.DurationFormat) {
        const n2 = new Intl.DurationFormat(e2, t2);
        return ji.call(n2, this);
      }
      return console.warn("Temporal.Duration.prototype.toLocaleString() requires Intl.DurationFormat."), Qn(this, "auto");
    }
    valueOf() {
      qo("Duration");
    }
    static from(e2) {
      return sn(e2);
    }
    static compare(t2, n2, r2 = void 0) {
      const o2 = sn(t2), i2 = sn(n2), a2 = Zo(r2), { plainRelativeTo: s2, zonedRelativeTo: c2 } = _t(a2);
      if (re(o2, Y) === re(i2, Y) && re(o2, R) === re(i2, R) && re(o2, S) === re(i2, S) && re(o2, j) === re(i2, j) && re(o2, k) === re(i2, k) && re(o2, N) === re(i2, N) && re(o2, x) === re(i2, x) && re(o2, L) === re(i2, L) && re(o2, P) === re(i2, P) && re(o2, U) === re(i2, U)) return 0;
      const d2 = Jt(o2), h2 = Jt(i2), u2 = Ar(o2), l2 = Ar(i2);
      if (c2 && ("date" === Vt(d2) || "date" === Vt(h2))) {
        const t3 = re(c2, $), n3 = re(c2, E), r3 = re(c2, b), o3 = po(r3, t3, n3, u2), i3 = po(r3, t3, n3, l2);
        return Bo(import_jsbi.default.toNumber(import_jsbi.default.subtract(o3, i3)));
      }
      let m2 = u2.date.days, f2 = l2.date.days;
      if (Kt(d2) || Kt(h2)) {
        if (!s2) throw new RangeError("A starting point is required for years, months, or weeks comparison");
        m2 = Rr(u2.date, s2), f2 = Rr(l2.date, s2);
      }
      const y2 = u2.time.add24HourDays(m2), p2 = l2.time.add24HourDays(f2);
      return y2.cmp(p2);
    }
  };
  ae(Duration, "Temporal.Duration");
  var PlainMonthDay = class {
    constructor(e2, t2, n2 = "iso8601", r2 = 1972) {
      const o2 = _e(e2), i2 = _e(t2), a2 = zo(void 0 === n2 ? "iso8601" : Ve(n2)), s2 = _e(r2);
      xr(s2, o2, i2), vn(this, { year: s2, month: o2, day: i2 }, a2);
    }
    get monthCode() {
      return Pi(this, "monthCode");
    }
    get day() {
      return Pi(this, "day");
    }
    get calendarId() {
      return vt(this, gt), re(this, E);
    }
    with(e2, t2 = void 0) {
      if (vt(this, gt), !Ae(e2)) throw new TypeError("invalid argument");
      bt(e2);
      const n2 = re(this, E);
      let r2 = en(n2, re(this, D), "month-day");
      return r2 = Rn(n2, r2, tn(n2, e2, ["year", "month", "monthCode", "day"], [], "partial")), bn(Un(n2, r2, Lt(Zo(t2))), n2);
    }
    equals(e2) {
      vt(this, gt);
      const t2 = dn(e2);
      return 0 === Ro(re(this, D), re(t2, D)) && xn(re(this, E), re(t2, E));
    }
    toString(e2 = void 0) {
      return vt(this, gt), rr(this, Zt(Zo(e2)));
    }
    toJSON() {
      return vt(this, gt), rr(this);
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      return vt(this, gt), new di(e2, t2).format(this);
    }
    valueOf() {
      qo("PlainMonthDay");
    }
    toPlainDate(e2) {
      if (vt(this, gt), !Ae(e2)) throw new TypeError("argument should be an object");
      const t2 = re(this, E);
      return pn(Ln(t2, Rn(t2, en(t2, re(this, D), "month-day"), tn(t2, e2, ["year"], [], [])), "constrain"), t2);
    }
    static from(e2, t2 = void 0) {
      return dn(e2, t2);
    }
  };
  function Pi(e2, t2) {
    vt(e2, gt);
    const n2 = re(e2, D);
    return Qt(e2).isoToDate(n2, { [t2]: true })[t2];
  }
  function Ui(e2) {
    return zn(e2, Po());
  }
  ae(PlainMonthDay, "Temporal.PlainMonthDay");
  var Bi = { instant: () => Cn(Po()), plainDateTimeISO: (e2 = Uo()) => wn(Ui(Bn(e2)), "iso8601"), plainDateISO: (e2 = Uo()) => pn(Ui(Bn(e2)).isoDate, "iso8601"), plainTimeISO: (e2 = Uo()) => Tn(Ui(Bn(e2)).time), timeZoneId: () => Uo(), zonedDateTimeISO: (e2 = Uo()) => {
    const t2 = Bn(e2);
    return $n(Po(), t2, "iso8601");
  }, [Symbol.toStringTag]: "Temporal.Now" };
  Object.defineProperty(Bi, Symbol.toStringTag, { value: "Temporal.Now", writable: false, enumerable: false, configurable: true });
  var PlainTime = class _PlainTime {
    constructor(e2 = 0, t2 = 0, n2 = 0, r2 = 0, o2 = 0, i2 = 0) {
      const a2 = void 0 === e2 ? 0 : _e(e2), s2 = void 0 === t2 ? 0 : _e(t2), c2 = void 0 === n2 ? 0 : _e(n2), d2 = void 0 === r2 ? 0 : _e(r2), h2 = void 0 === o2 ? 0 : _e(o2), u2 = void 0 === i2 ? 0 : _e(i2);
      Pr(a2, s2, c2, d2, h2, u2), Dn(this, { hour: a2, minute: s2, second: c2, millisecond: d2, microsecond: h2, nanosecond: u2 });
    }
    get hour() {
      return vt(this, ft), re(this, M).hour;
    }
    get minute() {
      return vt(this, ft), re(this, M).minute;
    }
    get second() {
      return vt(this, ft), re(this, M).second;
    }
    get millisecond() {
      return vt(this, ft), re(this, M).millisecond;
    }
    get microsecond() {
      return vt(this, ft), re(this, M).microsecond;
    }
    get nanosecond() {
      return vt(this, ft), re(this, M).nanosecond;
    }
    with(e2, t2 = void 0) {
      if (vt(this, ft), !Ae(e2)) throw new TypeError("invalid argument");
      bt(e2);
      const n2 = nn(e2, "partial"), r2 = nn(this);
      let { hour: o2, minute: i2, second: a2, millisecond: s2, microsecond: c2, nanosecond: d2 } = Object.assign(r2, n2);
      const h2 = Lt(Zo(t2));
      return { hour: o2, minute: i2, second: a2, millisecond: s2, microsecond: c2, nanosecond: d2 } = jt(o2, i2, a2, s2, c2, d2, h2), new _PlainTime(o2, i2, a2, s2, c2, d2);
    }
    add(e2) {
      return vt(this, ft), Do("add", this, e2);
    }
    subtract(e2) {
      return vt(this, ft), Do("subtract", this, e2);
    }
    until(e2, t2 = void 0) {
      return vt(this, ft), uo("until", this, e2, t2);
    }
    since(e2, t2 = void 0) {
      return vt(this, ft), uo("since", this, e2, t2);
    }
    round(e2) {
      if (vt(this, ft), void 0 === e2) throw new TypeError("options parameter is required");
      const t2 = "string" == typeof e2 ? Fo("smallestUnit", e2) : Zo(e2), n2 = Ft(t2), r2 = Ut(t2, "halfExpand"), o2 = Wt(t2, "smallestUnit", "time", qt);
      return Ht(n2, { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[o2], false), Tn(Oo(re(this, M), n2, o2, r2));
    }
    equals(e2) {
      vt(this, ft);
      const t2 = hn(e2);
      return 0 === So(re(this, M), re(t2, M));
    }
    toString(e2 = void 0) {
      vt(this, ft);
      const t2 = Zo(e2), n2 = zt(t2), r2 = Ut(t2, "trunc"), o2 = Wt(t2, "smallestUnit", "time", void 0);
      if ("hour" === o2) throw new RangeError('smallestUnit must be a time unit other than "hour"');
      const { precision: i2, unit: a2, increment: s2 } = At(o2, n2);
      return tr(Oo(re(this, M), s2, a2, r2), i2);
    }
    toJSON() {
      return vt(this, ft), tr(re(this, M), "auto");
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      return vt(this, ft), new di(e2, t2).format(this);
    }
    valueOf() {
      qo("PlainTime");
    }
    static from(e2, t2 = void 0) {
      return hn(e2, t2);
    }
    static compare(e2, t2) {
      const n2 = hn(e2), r2 = hn(t2);
      return So(re(n2, M), re(r2, M));
    }
  };
  ae(PlainTime, "Temporal.PlainTime");
  var PlainYearMonth = class {
    constructor(e2, t2, n2 = "iso8601", r2 = 1) {
      const o2 = _e(e2), i2 = _e(t2), a2 = zo(void 0 === n2 ? "iso8601" : Ve(n2)), s2 = _e(r2);
      xr(o2, i2, s2), Mn(this, { year: o2, month: i2, day: s2 }, a2);
    }
    get year() {
      return Zi(this, "year");
    }
    get month() {
      return Zi(this, "month");
    }
    get monthCode() {
      return Zi(this, "monthCode");
    }
    get calendarId() {
      return vt(this, pt), re(this, E);
    }
    get era() {
      return Zi(this, "era");
    }
    get eraYear() {
      return Zi(this, "eraYear");
    }
    get daysInMonth() {
      return Zi(this, "daysInMonth");
    }
    get daysInYear() {
      return Zi(this, "daysInYear");
    }
    get monthsInYear() {
      return Zi(this, "monthsInYear");
    }
    get inLeapYear() {
      return Zi(this, "inLeapYear");
    }
    with(e2, t2 = void 0) {
      if (vt(this, pt), !Ae(e2)) throw new TypeError("invalid argument");
      bt(e2);
      const n2 = re(this, E);
      let r2 = en(n2, re(this, D), "year-month");
      return r2 = Rn(n2, r2, tn(n2, e2, ["year", "month", "monthCode"], [], "partial")), En(Pn(n2, r2, Lt(Zo(t2))), n2);
    }
    add(e2, t2 = void 0) {
      return vt(this, pt), To("add", this, e2, t2);
    }
    subtract(e2, t2 = void 0) {
      return vt(this, pt), To("subtract", this, e2, t2);
    }
    until(e2, t2 = void 0) {
      return vt(this, pt), lo("until", this, e2, t2);
    }
    since(e2, t2 = void 0) {
      return vt(this, pt), lo("since", this, e2, t2);
    }
    equals(e2) {
      vt(this, pt);
      const t2 = ln(e2);
      return 0 === Ro(re(this, D), re(t2, D)) && xn(re(this, E), re(t2, E));
    }
    toString(e2 = void 0) {
      return vt(this, pt), or(this, Zt(Zo(e2)));
    }
    toJSON() {
      return vt(this, pt), or(this);
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      return vt(this, pt), new di(e2, t2).format(this);
    }
    valueOf() {
      qo("PlainYearMonth");
    }
    toPlainDate(e2) {
      if (vt(this, pt), !Ae(e2)) throw new TypeError("argument should be an object");
      const t2 = re(this, E);
      return pn(Ln(t2, Rn(t2, en(t2, re(this, D), "year-month"), tn(t2, e2, ["day"], [], [])), "constrain"), t2);
    }
    static from(e2, t2 = void 0) {
      return ln(e2, t2);
    }
    static compare(e2, t2) {
      const n2 = ln(e2), r2 = ln(t2);
      return Ro(re(n2, D), re(r2, D));
    }
  };
  function Zi(e2, t2) {
    vt(e2, pt);
    const n2 = re(e2, D);
    return Qt(e2).isoToDate(n2, { [t2]: true })[t2];
  }
  ae(PlainYearMonth, "Temporal.PlainYearMonth");
  var Fi = di.prototype.resolvedOptions;
  var ZonedDateTime = class {
    constructor(e2, t2, n2 = "iso8601") {
      if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
      const r2 = Lo(e2);
      let o2 = Ve(t2);
      const { tzName: i2, offsetMinutes: a2 } = Rt(o2);
      if (void 0 === a2) {
        const e3 = hr(i2);
        if (!e3) throw new RangeError(`unknown time zone ${i2}`);
        o2 = e3.identifier;
      } else o2 = mr(a2);
      On(this, r2, o2, zo(void 0 === n2 ? "iso8601" : Ve(n2)));
    }
    get calendarId() {
      return vt(this, wt), re(this, E);
    }
    get timeZoneId() {
      return vt(this, wt), re(this, $);
    }
    get year() {
      return zi(this, "year");
    }
    get month() {
      return zi(this, "month");
    }
    get monthCode() {
      return zi(this, "monthCode");
    }
    get day() {
      return zi(this, "day");
    }
    get hour() {
      return Ai(this, "hour");
    }
    get minute() {
      return Ai(this, "minute");
    }
    get second() {
      return Ai(this, "second");
    }
    get millisecond() {
      return Ai(this, "millisecond");
    }
    get microsecond() {
      return Ai(this, "microsecond");
    }
    get nanosecond() {
      return Ai(this, "nanosecond");
    }
    get era() {
      return zi(this, "era");
    }
    get eraYear() {
      return zi(this, "eraYear");
    }
    get epochMilliseconds() {
      return vt(this, wt), No(re(this, b), "floor");
    }
    get epochNanoseconds() {
      return vt(this, wt), ko(re(this, b));
    }
    get dayOfWeek() {
      return zi(this, "dayOfWeek");
    }
    get dayOfYear() {
      return zi(this, "dayOfYear");
    }
    get weekOfYear() {
      return zi(this, "weekOfYear")?.week;
    }
    get yearOfWeek() {
      return zi(this, "weekOfYear")?.year;
    }
    get hoursInDay() {
      vt(this, wt);
      const e2 = re(this, $), t2 = Hi(this).isoDate, n2 = Or(t2.year, t2.month, t2.day + 1), r2 = _n(e2, t2), o2 = _n(e2, n2);
      return Yo(TimeDuration.fromEpochNsDiff(o2, r2), "hour");
    }
    get daysInWeek() {
      return zi(this, "daysInWeek");
    }
    get daysInMonth() {
      return zi(this, "daysInMonth");
    }
    get daysInYear() {
      return zi(this, "daysInYear");
    }
    get monthsInYear() {
      return zi(this, "monthsInYear");
    }
    get inLeapYear() {
      return zi(this, "inLeapYear");
    }
    get offset() {
      return vt(this, wt), Hn(Fn(re(this, $), re(this, b)));
    }
    get offsetNanoseconds() {
      return vt(this, wt), Fn(re(this, $), re(this, b));
    }
    with(e2, t2 = void 0) {
      if (vt(this, wt), !Ae(e2)) throw new TypeError("invalid zoned-date-time-like");
      bt(e2);
      const n2 = re(this, E), r2 = re(this, $), o2 = Fn(r2, re(this, b)), i2 = Hi(this);
      let a2 = { ...en(n2, i2.isoDate), ...i2.time, offset: Hn(o2) };
      a2 = Rn(n2, a2, tn(n2, e2, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset"], "partial"));
      const s2 = Zo(t2), c2 = Pt(s2), d2 = Bt(s2, "prefer"), h2 = on(n2, a2, Lt(s2)), u2 = sr(a2.offset);
      return $n(mn(h2.isoDate, h2.time, "option", u2, r2, c2, d2, false), r2, n2);
    }
    withPlainTime(e2 = void 0) {
      vt(this, wt);
      const t2 = re(this, $), n2 = re(this, E), r2 = Hi(this).isoDate;
      let o2;
      return o2 = void 0 === e2 ? _n(t2, r2) : An(t2, xt(r2, re(hn(e2), M)), "compatible"), $n(o2, t2, n2);
    }
    withTimeZone(e2) {
      vt(this, wt);
      const t2 = Bn(e2);
      return $n(re(this, b), t2, re(this, E));
    }
    withCalendar(e2) {
      vt(this, wt);
      const t2 = kn(e2);
      return $n(re(this, b), re(this, $), t2);
    }
    add(e2, t2 = void 0) {
      return vt(this, wt), Mo("add", this, e2, t2);
    }
    subtract(e2, t2 = void 0) {
      return vt(this, wt), Mo("subtract", this, e2, t2);
    }
    until(e2, t2 = void 0) {
      return vt(this, wt), mo("until", this, e2, t2);
    }
    since(e2, t2 = void 0) {
      return vt(this, wt), mo("since", this, e2, t2);
    }
    round(t2) {
      if (vt(this, wt), void 0 === t2) throw new TypeError("options parameter is required");
      const n2 = "string" == typeof t2 ? Fo("smallestUnit", t2) : Zo(t2), r2 = Ft(n2), o2 = Ut(n2, "halfExpand"), i2 = Wt(n2, "smallestUnit", "time", qt, ["day"]), a2 = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i2];
      if (Ht(r2, a2, 1 === a2), "nanosecond" === i2 && 1 === r2) return $n(re(this, b), re(this, $), re(this, E));
      const s2 = re(this, $), c2 = re(this, b), d2 = Hi(this);
      let h2;
      if ("day" === i2) {
        const t3 = d2.isoDate, n3 = Or(t3.year, t3.month, t3.day + 1), r3 = _n(s2, t3), i3 = _n(s2, n3), a3 = import_jsbi.default.subtract(i3, r3);
        h2 = TimeDuration.fromEpochNsDiff(c2, r3).round(a3, o2).addToEpochNs(r3);
      } else {
        const e2 = Co(d2, r2, i2, o2), t3 = Fn(s2, c2);
        h2 = mn(e2.isoDate, e2.time, "option", t3, s2, "compatible", "prefer", false);
      }
      return $n(h2, s2, re(this, E));
    }
    equals(t2) {
      vt(this, wt);
      const n2 = fn(t2), r2 = re(this, b), o2 = re(n2, b);
      return !!import_jsbi.default.equal(import_jsbi.default.BigInt(r2), import_jsbi.default.BigInt(o2)) && !!Zn(re(this, $), re(n2, $)) && xn(re(this, E), re(n2, E));
    }
    toString(e2 = void 0) {
      vt(this, wt);
      const t2 = Zo(e2), n2 = Zt(t2), r2 = zt(t2), o2 = (function(e3) {
        return Ho(e3, "offset", ["auto", "never"], "auto");
      })(t2), i2 = Ut(t2, "trunc"), a2 = Wt(t2, "smallestUnit", "time", void 0);
      if ("hour" === a2) throw new RangeError('smallestUnit must be a time unit other than "hour"');
      const s2 = (function(e3) {
        return Ho(e3, "timeZoneName", ["auto", "never", "critical"], "auto");
      })(t2), { precision: c2, unit: d2, increment: h2 } = At(a2, r2);
      return ir(this, c2, n2, s2, o2, { unit: d2, increment: h2, roundingMode: i2 });
    }
    toLocaleString(e2 = void 0, t2 = void 0) {
      vt(this, wt);
      const n2 = Zo(t2), r2 = /* @__PURE__ */ Object.create(null);
      if ((function(e3, t3, n3, r3) {
        if (null == t3) return;
        const o3 = Reflect.ownKeys(t3);
        for (let i3 = 0; i3 < o3.length; i3++) {
          const a3 = o3[i3];
          if (!n3.some(((e4) => Object.is(e4, a3))) && Object.prototype.propertyIsEnumerable.call(t3, a3)) {
            const n4 = t3[a3];
            r3, e3[a3] = n4;
          }
        }
      })(r2, n2, ["timeZone"]), void 0 !== n2.timeZone) throw new TypeError("ZonedDateTime toLocaleString does not accept a timeZone option");
      if (void 0 === r2.year && void 0 === r2.month && void 0 === r2.day && void 0 === r2.era && void 0 === r2.weekday && void 0 === r2.dateStyle && void 0 === r2.hour && void 0 === r2.minute && void 0 === r2.second && void 0 === r2.fractionalSecondDigits && void 0 === r2.timeStyle && void 0 === r2.dayPeriod && void 0 === r2.timeZoneName && (r2.timeZoneName = "short"), r2.timeZone = re(this, $), ar(r2.timeZone)) throw new RangeError("toLocaleString does not currently support offset time zones");
      const o2 = new di(e2, r2), i2 = Fi.call(o2).calendar, a2 = re(this, E);
      if ("iso8601" !== a2 && "iso8601" !== i2 && !xn(i2, a2)) throw new RangeError(`cannot format ZonedDateTime with calendar ${a2} in locale with calendar ${i2}`);
      return o2.format(Cn(re(this, b)));
    }
    toJSON() {
      return vt(this, wt), ir(this, "auto");
    }
    valueOf() {
      qo("ZonedDateTime");
    }
    startOfDay() {
      vt(this, wt);
      const e2 = re(this, $);
      return $n(_n(e2, Hi(this).isoDate), e2, re(this, E));
    }
    getTimeZoneTransition(e2) {
      vt(this, wt);
      const t2 = re(this, $);
      if (void 0 === e2) throw new TypeError("options parameter is required");
      const n2 = Ho("string" == typeof e2 ? Fo("direction", e2) : Zo(e2), "direction", ["next", "previous"], qt);
      if (void 0 === n2) throw new TypeError("direction option is required");
      if (ar(t2) || "UTC" === t2) return null;
      const r2 = re(this, b), o2 = "next" === n2 ? wr(t2, r2) : vr(t2, r2);
      return null === o2 ? null : $n(o2, t2, re(this, E));
    }
    toInstant() {
      return vt(this, wt), Cn(re(this, b));
    }
    toPlainDate() {
      return vt(this, wt), pn(Hi(this).isoDate, re(this, E));
    }
    toPlainTime() {
      return vt(this, wt), Tn(Hi(this).time);
    }
    toPlainDateTime() {
      return vt(this, wt), wn(Hi(this), re(this, E));
    }
    static from(e2, t2 = void 0) {
      return fn(e2, t2);
    }
    static compare(t2, n2) {
      const r2 = fn(t2), o2 = fn(n2), i2 = re(r2, b), a2 = re(o2, b);
      return import_jsbi.default.lessThan(import_jsbi.default.BigInt(i2), import_jsbi.default.BigInt(a2)) ? -1 : import_jsbi.default.greaterThan(import_jsbi.default.BigInt(i2), import_jsbi.default.BigInt(a2)) ? 1 : 0;
    }
  };
  function Hi(e2) {
    return zn(re(e2, $), re(e2, b));
  }
  function zi(e2, t2) {
    vt(e2, wt);
    const n2 = Hi(e2).isoDate;
    return Qt(e2).isoToDate(n2, { [t2]: true })[t2];
  }
  function Ai(e2, t2) {
    return vt(e2, wt), Hi(e2).time[t2];
  }
  ae(ZonedDateTime, "Temporal.ZonedDateTime");
  var qi = Object.freeze({ __proto__: null, Duration, Instant, Now: Bi, PlainDate, PlainDateTime, PlainMonthDay, PlainTime, PlainYearMonth, ZonedDateTime });
  var Wi = class LegacyDateImpl {
    toTemporalInstant() {
      return Cn(xo(Date.prototype.valueOf.call(this)));
    }
  }.prototype.toTemporalInstant;
  var _i = [Instant, PlainDate, PlainDateTime, Duration, PlainMonthDay, PlainTime, PlainYearMonth, ZonedDateTime];
  for (const e2 of _i) {
    const t2 = Object.getOwnPropertyDescriptor(e2, "prototype");
    (t2.configurable || t2.enumerable || t2.writable) && (t2.configurable = false, t2.enumerable = false, t2.writable = false, Object.defineProperty(e2, "prototype", t2));
  }

  // src/domain/pricing/engine.ts
  var PricingError = class extends Error {
  };
  function deadlineFor(checkIn, type, timezone, hour = 12) {
    const instant = qi.Instant.from(new Date(checkIn).toISOString());
    if (type === "HOURLY") return null;
    if (type === "DAILY")
      return new Date(instant.add({ hours: 24 }).epochMilliseconds);
    const local = instant.toZonedDateTimeISO(timezone).add({ days: 1 }).with({ hour, minute: 0, second: 0, millisecond: 0 });
    return new Date(local.epochMilliseconds);
  }
  function calculatePrice(snapshot, checkIn, checkOut) {
    const elapsedMs = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    if (!Number.isFinite(elapsedMs) || elapsedMs < 0)
      throw new PricingError("Th\u1EDDi gian tr\u1EA3 ph\u1EA3i sau th\u1EDDi gian nh\u1EADn ph\xF2ng.");
    const elapsedMinutes = Math.floor(elapsedMs / 6e4);
    const converted = snapshot.rentalType === "HOURLY" && snapshot.conversion && elapsedMinutes >= snapshot.conversion.afterHours * 60;
    const rentalType = converted ? snapshot.conversion.rentalType : snapshot.rentalType;
    const tariff = converted ? snapshot.conversion.tariff : snapshot;
    const deadline = deadlineFor(
      checkIn,
      rentalType,
      snapshot.timezone,
      snapshot.overnightCheckoutHour
    );
    const billableHours = rentalType === "HOURLY" ? Math.max(1, Math.ceil((elapsedMinutes - snapshot.hourlyGrace) / 60)) : 0;
    const overdueMinutes = deadline ? Math.max(
      0,
      Math.floor((new Date(checkOut).getTime() - deadline.getTime()) / 6e4)
    ) : 0;
    const overtimeHours = Math.max(
      0,
      Math.ceil((overdueMinutes - snapshot.overtimeGrace) / 60)
    );
    const base = rentalType === "HOURLY" ? tariff.firstHour : rentalType === "DAILY" ? tariff.daily : tariff.overnight;
    const hourlyFee = rentalType === "HOURLY" ? (billableHours - 1) * tariff.subsequentHour : 0;
    const overtimeFee = overtimeHours * snapshot.overtimePrice;
    const total = base + hourlyFee + overtimeFee;
    if (!Number.isSafeInteger(total) || total > 2147483647)
      throw new PricingError("S\u1ED1 ti\u1EC1n v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n cho ph\xE9p.");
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
      tariffName: tariff.name
    };
  }

  // learning-artifact/src/main.ts
  var sources = define_SOURCES_default;
  var root = document.querySelector("#course");
  var escape = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  var $2 = (id) => document.getElementById(id);
  var moduleIndex = 0;
  var timer;
  var progress = [];
  try {
    progress = JSON.parse(localStorage.getItem("hy-course-progress") ?? "[]");
    document.documentElement.dataset.theme = localStorage.getItem("hy-course-theme") ?? "light";
  } catch {
  }
  function button(label, action, parent, className = "") {
    const b2 = document.createElement("button");
    b2.textContent = label;
    b2.className = className;
    b2.onclick = action;
    parent.append(b2);
    return b2;
  }
  function codeView(file, element, highlight = "") {
    const content = sources[file] ?? "M\xE3 \u0111\u01B0\u1EE3c \u0111\xF3ng g\xF3i khi ch\u1EA1y npm run learn:build.";
    const imports = [...content.matchAll(/from ['"](.+?)['"]/g)].map((m2) => m2[1]);
    const callers = Object.entries(sources).filter(
      ([key, value]) => key !== file && value.includes(
        file.split("/").at(-1).replace(/\.tsx?$/, "")
      )
    ).map(([key]) => key);
    const layer = file.includes("/domain/") ? "Domain \xB7 quy t\u1EAFc thu\u1EA7n" : file.includes("/server/") ? "Backend \xB7 d\u1EEF li\u1EC7u v\xE0 nghi\u1EC7p v\u1EE5" : file.includes("prisma/") ? "Database \xB7 schema v\xE0 r\xE0ng bu\u1ED9c" : file.includes("tests/") ? "Verification \xB7 d\u1EEF li\u1EC7u v\xE0o v\xE0 k\u1EBFt qu\u1EA3 mong \u0111\u1EE3i" : file.includes("components/") ? "Presentation \xB7 props, state v\xE0 s\u1EF1 ki\u1EC7n" : "Runtime \xB7 c\u1EA5u h\xECnh v\xE0 tri\u1EC3n khai";
    element.innerHTML = `<div class="code-meta"><strong>${escape(file)}</strong><p>${layer}</p><p>Dependency \xB7 ${escape(imports.join(", ") || "Kh\xF4ng c\xF3 import ngo\xE0i")}</p><p>\u0110\u01B0\u1EE3c tham chi\u1EBFu b\u1EDFi \xB7 ${escape(callers.join(", ") || "Entrypoint ho\u1EB7c file c\u1EA5u h\xECnh")}</p><p>\u0110\u1EA7u v\xE0o / \u0111\u1EA7u ra \xB7 ${file.includes("engine") ? "Snapshot gi\xE1 + timestamp \u2192 chi ti\u1EBFt ph\xED." : file.includes("services") ? "Context + payload \u2192 k\u1EBFt qu\u1EA3 nghi\u1EC7p v\u1EE5 \u0111\xE3 commit." : file.includes("api") ? "HTTP Request \u2192 JSON Response v\xE0 status." : file.includes("schema") ? "M\xF4 h\xECnh d\u1EEF li\u1EC7u \u2192 Prisma Client v\xE0 migration." : "Xem signature h\xE0m, props ho\u1EB7c c\u1EA5u h\xECnh trong c\xE1c d\xF2ng b\xEAn d\u01B0\u1EDBi."}</p></div><pre tabindex="0" aria-label="M\xE3 ngu\u1ED3n"><code>${content.split("\n").map(
      (line, index) => `<span class="code-line ${highlight && line.includes(highlight) ? "highlight" : ""}" data-line="${index + 1}"><i>${index + 1}</i>${escape(line).replace(/\b(export|async|await|const|return|function|if|throw|import|from|type|interface)\b/g, "<b>$1</b>")}</span>`
    ).join(
      "\n"
    )}</code></pre><p class="line-explanation">B\u1EA5m m\u1ED9t d\xF2ng \u0111\u1EC3 xem vai tr\xF2 c\xE2u l\u1EC7nh.</p>`;
    element.querySelectorAll(".code-line").forEach(
      (line) => line.onclick = () => {
        element.querySelectorAll(".selected").forEach((x2) => x2.classList.remove("selected"));
        line.classList.add("selected");
        const text = line.textContent ?? "";
        let explanation = "D\xF2ng khai b\xE1o ho\u1EB7c bi\u1EC3u th\u1EE9c tham gia lu\u1ED3ng d\u1EEF li\u1EC7u. \u0110\u1ECDc c\xF9ng signature v\xE0 c\xE1c d\xF2ng l\xE2n c\u1EADn \u0111\u1EC3 x\xE1c \u0111\u1ECBnh ki\u1EC3u v\xE0 ph\u1EA1m vi bi\u1EBFn.";
        if (/await/.test(text))
          explanation = "await ch\u1EDD thao t\xE1c b\u1EA5t \u0111\u1ED3ng b\u1ED9. Trong transaction, l\u1ED7i s\u1EBD lan l\xEAn \u0111\u1EC3 to\xE0n b\u1ED9 thay \u0111\u1ED5i \u0111\u01B0\u1EE3c rollback.";
        if (/where:|WHERE/.test(text))
          explanation = "\u0110i\u1EC1u ki\u1EC7n gi\u1EDBi h\u1EA1n nh\u1EEFng h\xE0ng \u0111\u01B0\u1EE3c \u0111\u1ECDc ho\u1EB7c ghi. H\xE3y ki\u1EC3m tra ph\u1EA1m vi hotelId \u1EDF c\xE2u l\u1EC7nh n\xE0y v\xE0 c\xE1c h\xE0m bao quanh.";
        if (/throw/.test(text))
          explanation = "D\u1EEBng x\u1EED l\xFD khi d\u1EEF li\u1EC7u ho\u1EB7c tr\u1EA1ng th\xE1i kh\xF4ng h\u1EE3p l\u1EC7. API chuy\u1EC3n l\u1ED7i nghi\u1EC7p v\u1EE5 th\xE0nh HTTP status ph\xF9 h\u1EE3p.";
        if (/return/.test(text))
          explanation = "Tr\u1EA3 k\u1EBFt qu\u1EA3 v\u1EC1 caller. Trong service giao d\u1ECBch, k\u1EBFt qu\u1EA3 ch\u1EC9 c\xF3 hi\u1EC7u l\u1EF1c khi transaction commit th\xE0nh c\xF4ng.";
        if (/useState/.test(text))
          explanation = "useState gi\u1EEF tr\u1EA1ng th\xE1i c\u1EE7a component. H\xE0m setter y\xEAu c\u1EA7u React render l\u1EA1i v\u1EDBi gi\xE1 tr\u1ECB m\u1EDBi.";
        if (/@@unique|CREATE UNIQUE/.test(text))
          explanation = "R\xE0ng bu\u1ED9c duy nh\u1EA5t do database th\u1EF1c thi, k\u1EC3 c\u1EA3 khi c\xF3 nhi\u1EC1u ti\u1EBFn tr\xECnh ghi \u0111\u1ED3ng th\u1EDDi.";
        element.querySelector(".line-explanation").textContent = `D\xF2ng ${line.dataset.line} \xB7 ${explanation}`;
      }
    );
  }
  function render() {
    if (timer) clearInterval(timer);
    const m2 = modules[moduleIndex];
    root.innerHTML = `<aside><a class="course-brand" href="#">HY<span>Architecture Studio</span></a><p class="aside-intro">H\u1ECDc t\u1EEB m\u1ED9t s\u1EA3n ph\u1EA9m th\u1EF1c t\u1EBF</p><nav id="module-nav"></nav><div class="aside-bottom"><p>${progress.length}/12 m\xF4-\u0111un \u0111\xE3 ho\xE0n th\xE0nh</p><progress value="${progress.length}" max="12"></progress><button id="theme">\u0110\u1ED5i s\xE1ng / t\u1ED1i</button><button id="reset">X\xF3a ti\u1EBFn \u0111\u1ED9 h\u1ECDc</button><small>B\u1EA3n source ${escape("2026-11-30T16:22:21.690Z".slice(0, 10))}</small></div></aside><main><header><span class="eyebrow">HO\xC0NG Y\u1EBEN \xB7 LEARN SOFTWARE ARCHITECTURE THROUGH A REAL PROJECT</span><h1>${m2.title}</h1><p>${m2.subtitle}</p></header><section class="lesson-intro"><h2>Hi\u1EC3u b\u1EB1ng tr\u1EF1c gi\xE1c</h2><p>${m2.intuition}</p><h3>V\xEC sao c\u1EA7n kh\xE1i ni\u1EC7m n\xE0y?</h3><p>${m2.why}</p></section><section class="lab"><div class="lab-heading"><h2>Kh\xE1m ph\xE1 t\u01B0\u01A1ng t\xE1c</h2><span>Th\u1EED v\xE0 quan s\xE1t</span></div><div id="interactive"></div></section><section><h2>C\u01A1 ch\u1EBF k\u1EF9 thu\u1EADt</h2><p>${m2.mechanism}</p><div class="example"><h3>\u0110i t\u1EEBng b\u01B0\u1EDBc</h3><p>${m2.example}</p></div><details><summary>L\u1ED7i th\u01B0\u1EDDng g\u1EB7p</summary><p>${m2.mistake}</p></details></section><section><h2>M\xE3 ngu\u1ED3n c\u1EE7a d\u1EF1 \xE1n</h2><div id="code"></div></section><section class="exercise"><h2>Th\u1EF1c h\xE0nh</h2><p>${m2.exercise}</p><label>Ghi l\u1EA1i c\xE1ch gi\u1EA3i th\xEDch c\u1EE7a b\u1EA1n<textarea id="notes" placeholder="Th\u1EED gi\u1EA3i th\xEDch cho ng\u01B0\u1EDDi m\u1EDBi h\u1ECDc\u2026"></textarea></label><h3>T\u1EF1 ki\u1EC3m tra</h3><p>${m2.question}</p><div id="answers"></div><p id="feedback" role="status"></p><button id="complete" class="primary">\u0110\xE1nh d\u1EA5u \u0111\xE3 h\u1ECDc</button></section><footer><button id="previous">B\xE0i tr\u01B0\u1EDBc</button><button id="next">B\xE0i ti\u1EBFp theo</button></footer></main>`;
    modules.forEach(
      (mod, i2) => button(
        `${progress.includes(i2) ? "\u2713 " : ""}${mod.title}`,
        () => {
          moduleIndex = i2;
          render();
          window.scrollTo(0, 0);
        },
        $2("module-nav"),
        i2 === moduleIndex ? "active" : ""
      )
    );
    $2("theme").onclick = () => {
      document.documentElement.dataset.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(
          "hy-course-theme",
          document.documentElement.dataset.theme
        );
      } catch {
      }
    };
    $2("reset").onclick = () => {
      if (confirm("X\xF3a ti\u1EBFn \u0111\u1ED9 v\xE0 ghi ch\xFA kh\xF3a h\u1ECDc tr\xEAn thi\u1EBFt b\u1ECB n\xE0y?")) {
        progress = [];
        try {
          localStorage.removeItem("hy-course-progress");
          modules.forEach((_2, i2) => localStorage.removeItem(`hy-note-${i2}`));
        } catch {
        }
        render();
      }
    };
    const notes = $2("notes");
    try {
      notes.value = localStorage.getItem(`hy-note-${moduleIndex}`) ?? "";
    } catch {
    }
    notes.oninput = () => {
      try {
        localStorage.setItem(`hy-note-${moduleIndex}`, notes.value);
      } catch {
      }
    };
    m2.answers.forEach(
      (answer, i2) => button(
        answer,
        () => {
          $2("feedback").textContent = `${i2 === m2.correct ? "\u0110\xFAng." : "H\xE3y th\u1EED l\u1EA1i."} ${m2.feedback}`;
          $2("feedback").className = i2 === m2.correct ? "success" : "warning";
        },
        $2("answers")
      )
    );
    $2("complete").onclick = () => {
      if (!progress.includes(moduleIndex)) progress.push(moduleIndex);
      try {
        localStorage.setItem("hy-course-progress", JSON.stringify(progress));
      } catch {
      }
      render();
    };
    $2("previous").onclick = () => {
      moduleIndex = Math.max(0, moduleIndex - 1);
      render();
    };
    $2("next").onclick = () => {
      moduleIndex = Math.min(11, moduleIndex + 1);
      render();
    };
    codeView(m2.source, $2("code"));
    interactive(m2.kind, $2("interactive"));
  }
  var sampleRequest = {
    method: "POST",
    url: "/api/hotels/demo-hotel/stays",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": "synthetic-request-207"
    },
    body: {
      roomId: "synthetic-room-207",
      planId: "synthetic-plan-ac",
      rentalType: "HOURLY",
      guests: [{ name: "Kh\xE1ch gi\u1EA3 l\u1EADp", identity: "SYNTHETIC-207" }]
    }
  };
  function interactive(kind, container) {
    if (kind === "pricing") {
      pricing(container);
      return;
    }
    if (kind === "tests") {
      testRunner(container);
      return;
    }
    if (kind === "database") {
      database(container);
      return;
    }
    if (kind === "concurrency") {
      concurrency(container);
      return;
    }
    if (kind === "tenant" || kind === "security") {
      security(container, kind);
      return;
    }
    if (kind === "explorer") {
      container.innerHTML = '<label>Ch\u1ECDn file<select id="files"></select></label><div id="source-detail"></div>';
      Object.keys(sources).sort().forEach((file) => {
        const option = document.createElement("option");
        option.value = file;
        option.textContent = file;
        $2("files").append(option);
      });
      $2("files").onchange = (e2) => codeView(e2.target.value, $2("source-detail"));
      const tree = document.createElement("div");
      tree.className = "source-tree";
      const groups = /* @__PURE__ */ new Map();
      for (const file of Object.keys(sources).sort()) {
        const folder = file.includes("/") ? file.slice(0, file.lastIndexOf("/")) : "project";
        let group = groups.get(folder);
        if (!group) {
          const details = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = folder;
          details.append(summary);
          group = document.createElement("div");
          details.append(group);
          tree.append(details);
          groups.set(folder, group);
        }
        button(
          file.split("/").at(-1),
          () => {
            $2("files").value = file;
            codeView(file, $2("source-detail"));
          },
          group
        );
      }
      $2("source-detail").before(tree);
      codeView(Object.keys(sources).sort()[0], $2("source-detail"));
      return;
    }
    const steps = kind === "architecture" ? [
      "Presentation",
      "Route Handler",
      "Business Service",
      "Domain Pricing",
      "Repository",
      "PostgreSQL"
    ] : kind === "frontend" ? [
      "HotelApp \xB7 room state",
      "RoomBoard \xB7 onClick",
      "StayDialog \xB7 props",
      "useEffect \xB7 quote",
      "api \xB7 submit",
      "refresh \xB7 render"
    ] : kind === "deployment" ? [
      "Browser",
      "HTTPS reverse proxy",
      "Next.js container",
      "Prisma adapter",
      "PostgreSQL volume",
      "Backup + DATA_KEY"
    ] : [
      "L\u1EC5 t\xE2n b\u1EA5m nh\u1EADn ph\xF2ng",
      "Browser POST JSON",
      "Session + membership",
      "Zod validation",
      "checkIn transaction",
      "PostgreSQL commit",
      "JSON response",
      "Dashboard refresh"
    ];
    container.innerHTML = '<div class="flow" id="flow"></div><div class="controls" id="flow-controls"></div><p id="step-detail" role="status"></p><pre id="payload"></pre>';
    let index = 0;
    let operation = "checkin";
    const operationLabel = document.createElement("label");
    operationLabel.textContent = "API \u0111ang quan s\xE1t";
    const operationSelect = document.createElement("select");
    operationSelect.innerHTML = '<option value="checkin">POST nh\u1EADn ph\xF2ng</option><option value="checkout">POST tr\u1EA3 ph\xF2ng</option>';
    operationLabel.append(operationSelect);
    if (kind === "flow") container.prepend(operationLabel);
    const sourceFiles = kind === "architecture" ? [
      "src/components/hotel-app.tsx",
      "src/server/api.ts",
      "src/server/services.ts",
      "src/domain/pricing/engine.ts",
      "src/server/repositories.ts",
      "prisma/schema.prisma"
    ] : kind === "frontend" ? [
      "src/components/hotel-app.tsx",
      "src/components/hotel-app.tsx",
      "src/components/stay-dialog.tsx",
      "src/components/stay-dialog.tsx",
      "src/lib/client.ts",
      "src/components/hotel-app.tsx"
    ] : kind === "deployment" ? [
      "docker-compose.yml",
      "docs/DEPLOYMENT.md",
      "Dockerfile",
      "src/server/db.ts",
      "prisma/schema.prisma",
      "scripts/backup.sh"
    ] : [];
    const show = () => {
      [...$2("flow").children].forEach(
        (child, i2) => child.classList.toggle("current", i2 === index)
      );
      $2("step-detail").textContent = `B\u01B0\u1EDBc ${index + 1}/${steps.length} \xB7 ${steps[index]}`;
      $2("payload").textContent = JSON.stringify(
        index < 2 ? operation === "checkin" ? sampleRequest : {
          ...sampleRequest,
          url: "/api/hotels/demo-hotel/stays/synthetic-stay-207/checkout",
          body: { paymentMethod: "CASH", discount: 0, extras: [] }
        } : index < 6 ? {
          checks: ["origin", "session", "membership", "validation"],
          transaction: {
            lock: operation === "checkin" ? "Room FOR UPDATE" : "Stay FOR UPDATE, then Room FOR UPDATE",
            writes: operation === "checkin" ? ["Customer", "Stay", "StayGuest", "StayPriceSnapshot"] : [
              "Invoice",
              "InvoiceItem",
              "Payment",
              "Stay",
              "Room",
              "AuditLog"
            ],
            constraint: operation === "checkin" ? "Stay_one_active_room" : "Invoice.stayId unique"
          },
          status: "Processing"
        } : {
          status: 200,
          body: operation === "checkin" ? {
            id: "synthetic-stay-207",
            roomId: "synthetic-room-207",
            rentalType: "HOURLY",
            status: "ACTIVE",
            checkIn: "2026-11-30T01:00:00.000Z"
          } : {
            id: "synthetic-invoice-207",
            stayId: "synthetic-stay-207",
            number: "HY-000001",
            total: 8e4,
            discount: 0,
            payments: [
              {
                amount: 8e4,
                method: "CASH",
                recordedBy: "L\u1EC5 t\xE2n gi\u1EA3 l\u1EADp"
              }
            ],
            items: [
              { description: "Ti\u1EC1n ph\xF2ng \xB7 L\u1EA1nh", amount: 6e4 },
              { description: "Gi\u1EDD ti\u1EBFp theo", amount: 2e4 }
            ]
          }
        },
        null,
        2
      );
      if (sourceFiles[index] && sources[sourceFiles[index]])
        codeView(sourceFiles[index], $2("code"));
    };
    operationSelect.onchange = () => {
      operation = operationSelect.value;
      index = 0;
      show();
    };
    steps.forEach(
      (step, i2) => button(
        step,
        () => {
          index = i2;
          show();
        },
        $2("flow")
      )
    );
    button(
      "Ti\u1EBFn m\u1ED9t b\u01B0\u1EDBc",
      () => {
        index = (index + 1) % steps.length;
        show();
      },
      $2("flow-controls")
    );
    button(
      "Ch\u1EA1y / d\u1EEBng",
      () => {
        if (timer) {
          clearInterval(timer);
          timer = void 0;
        } else
          timer = setInterval(() => {
            index = (index + 1) % steps.length;
            show();
          }, 1300);
      },
      $2("flow-controls")
    );
    show();
  }
  function pricing(container) {
    container.innerHTML = `<div class="input-grid"><label>Nh\xF3m gi\xE1<select id="tariff"><option>L\u1EA1nh</option><option>Qu\u1EA1t</option><option>\u0110\xF4i l\u1EDBn</option><option>\u0110\xF4i nh\u1ECF</option><option>P04 \xB7 L\u1EA1nh</option><option>P04 \xB7 Qu\u1EA1t</option></select></label><label>Lo\u1EA1i thu\xEA<select id="rental"><option value="HOURLY">Theo gi\u1EDD</option><option value="DAILY">Theo ng\xE0y</option><option value="OVERNIGHT">Qua \u0111\xEAm</option></select></label><label>Nh\u1EADn ph\xF2ng, gi\u1EDD Vi\u1EC7t Nam<input id="in" type="datetime-local" value="2026-11-30T08:00"></label><label>Tr\u1EA3 ph\xF2ng, gi\u1EDD Vi\u1EC7t Nam<input id="out" type="datetime-local" value="2026-11-30T09:11"></label>${[
      ["first", "Gi\u1EDD \u0111\u1EA7u", 6e4],
      ["next-price", "Gi\u1EDD ti\u1EBFp", 2e4],
      ["base", "Gi\xE1 ng\xE0y / \u0111\xEAm", 2e5],
      ["grace", "\xC2n h\u1EA1n (ph\xFAt)", 10],
      ["overtime", "Ph\u1EE5 thu / gi\u1EDD", 2e4]
    ].map(
      ([id, label, value2]) => `<label>${label}<input id="${id}" type="number" min="0" value="${value2}"></label>`
    ).join(
      ""
    )}</div><div id="timeline" class="timeline"></div><div id="variables" class="variables"></div><div id="calculation-steps" class="controls"></div><div id="price-result" role="status"></div>`;
    const tariffs = [
      [6e4, 2e4, 25e4, 2e5],
      [5e4, 1e4, 2e5, 15e4],
      [8e4, 2e4, 35e4, 3e5],
      [8e4, 2e4, 3e5, 25e4],
      [6e4, 2e4, 15e4, 1e5],
      [5e4, 1e4, 15e4, 1e5]
    ];
    const value = (id) => document.getElementById(id).value;
    const number = (id) => Number(value(id));
    const calculate = () => {
      try {
        const from = qi.PlainDateTime.from(value("in")).toZonedDateTime("Asia/Ho_Chi_Minh").toInstant().toString();
        const to2 = qi.PlainDateTime.from(value("out")).toZonedDateTime("Asia/Ho_Chi_Minh").toInstant().toString();
        const type = value("rental");
        const snapshot = {
          name: value("tariff"),
          firstHour: number("first"),
          subsequentHour: number("next-price"),
          daily: number("base"),
          overnight: number("base"),
          hourlyGrace: number("grace"),
          overtimeGrace: number("grace"),
          overtimePrice: number("overtime"),
          rentalType: type,
          timezone: "Asia/Ho_Chi_Minh",
          currency: "VND",
          overnightCheckoutHour: 12,
          policyVersion: 1,
          planVersion: 1
        };
        if ([
          snapshot.firstHour,
          snapshot.subsequentHour,
          snapshot.daily,
          snapshot.hourlyGrace,
          snapshot.overtimePrice
        ].some((v2) => !Number.isSafeInteger(v2) || v2 < 0))
          throw new Error("Nh\u1EADp c\xE1c s\u1ED1 nguy\xEAn kh\xF4ng \xE2m.");
        const result = calculatePrice(snapshot, from, to2);
        $2("variables").innerHTML = Object.entries(result).filter(([key]) => !["tariffName", "converted"].includes(key)).map(
          ([key, value2]) => `<div><small>${key}</small><strong>${escape(value2)}</strong></div>`
        ).join("");
        const deadlineMinutes = result.deadline ? (new Date(result.deadline).getTime() - new Date(from).getTime()) / 6e4 : 60;
        const extent = Math.max(
          result.elapsedMinutes,
          deadlineMinutes + number("grace") + 60
        );
        const x2 = (minute) => 40 + minute / extent * 700;
        const boundaries = type === "HOURLY" ? Array.from(
          { length: Math.min(12, Math.floor(extent / 60)) },
          (_2, i2) => (i2 + 1) * 60
        ) : [deadlineMinutes];
        $2("timeline").innerHTML = `<span>Nh\u1EADn ${escape(value("in"))} \xB7 Tr\u1EA3 ${escape(value("out"))}</span><svg viewBox="0 0 800 150" role="img" aria-label="Timeline t\xEDnh ph\xED"><line x1="40" y1="60" x2="740" y2="60" stroke="#9780c2" stroke-width="20"/>${boundaries.map((minute, index) => `<rect x="${x2(minute)}" y="50" width="${Math.max(1, x2(Math.min(extent, minute + number("grace"))) - x2(minute))}" height="20" fill="#efbf53"/><line x1="${x2(minute)}" y1="40" x2="${x2(minute)}" y2="90" stroke="#64748b"/><text x="${x2(minute)}" y="${index % 2 ? 125 : 105}" text-anchor="middle" fill="currentColor" font-size="11">${Math.round(minute)}m + ${number("grace")}m</text>`).join("")}<circle cx="${x2(result.elapsedMinutes)}" cy="60" r="9" fill="#be607f"/><text x="40" y="30" fill="currentColor" font-size="12">H\u1ED3ng \xB7 l\xFAc tr\u1EA3 th\u1EF1c t\u1EBF</text><text x="400" y="30" fill="currentColor" font-size="12">V\xE0ng \xB7 kho\u1EA3ng \xE2n h\u1EA1n</text></svg>`;
        $2("price-result").innerHTML = `<strong class="price">${result.total.toLocaleString("vi-VN")} \u20AB</strong><p>${result.base.toLocaleString("vi-VN")} ph\xED g\u1ED1c + ${result.hourlyFee.toLocaleString("vi-VN")} gi\u1EDD ti\u1EBFp + ${result.overtimeFee.toLocaleString("vi-VN")} ph\u1EE5 thu</p>`;
      } catch (e2) {
        $2("price-result").textContent = e2.message;
      }
    };
    const reset = () => {
      const tariff = tariffs[$2("tariff").selectedIndex];
      $2("first").value = String(tariff[0]);
      $2("next-price").value = String(tariff[1]);
      $2("base").value = String(
        value("rental") === "DAILY" ? tariff[2] : tariff[3]
      );
      $2("grace").value = value("rental") === "HOURLY" ? "10" : "30";
      calculate();
    };
    container.querySelectorAll("input,select").forEach((el) => el.addEventListener("input", calculate));
    $2("tariff").addEventListener("change", reset);
    $2("rental").addEventListener("change", reset);
    [
      ["1 \xB7 Ph\xFAt ho\xE0n t\u1EA5t", "const elapsedMinutes"],
      ["2 \xB7 Gi\u1EDD t\xEDnh ph\xED", "const billableHours"],
      ["3 \xB7 Ph\u1EE5 thu", "const overtimeHours"],
      ["4 \xB7 T\u1ED5ng ti\u1EC1n", "const total"]
    ].forEach(
      ([label, highlight]) => button(
        label,
        () => {
          calculate();
          codeView("src/domain/pricing/engine.ts", $2("code"), highlight);
        },
        $2("calculation-steps")
      )
    );
    calculate();
  }
  function database(container) {
    container.innerHTML = '<div class="erd" id="erd"></div><div id="table-code"></div><h3>JOIN b\u1EB1ng d\u1EEF li\u1EC7u gi\u1EA3 c\u1EE7a ph\xF2ng 207</h3><div id="join-controls" class="controls"></div><pre id="join-result"></pre>';
    const names = new Set(define_MODELS_default.map((m2) => m2.name));
    define_MODELS_default.forEach((model) => {
      button(
        `${model.name}
${model.relations.filter((r2) => names.has(r2)).join(" \xB7 ")}`,
        () => {
          $2("table-code").innerHTML = `<h3>${model.name}</h3><pre>${escape(model.code)}</pre><p>Ki\u1EC3u String/Int/Boolean/DateTime m\xF4 t\u1EA3 c\u1ED9t. @id l\xE0 PK. @relation khai b\xE1o FK. [] l\xE0 ph\xEDa nhi\u1EC1u. @@unique l\xE0 r\xE0ng bu\u1ED9c k\u1EBFt h\u1EE3p.</p><h3>B\u1EA3n ghi gi\u1EA3 l\u1EADp</h3><pre>${escape(JSON.stringify(Object.fromEntries([...model.code.matchAll(/^\s+(\w+)\s+(String|Int|Boolean|DateTime|Json)(?:\[\])?/gm)].map(([, field, type]) => [field, field === "hotelId" ? "hotel-a" : field === "roomId" ? "room-207" : field === "name" ? model.name === "Room" ? "207" : "D\u1EEF li\u1EC7u gi\u1EA3 l\u1EADp" : type === "Int" ? 1 : type === "Boolean" ? true : type === "DateTime" ? "2026-11-30T01:00:00.000Z" : type === "Json" ? { synthetic: true } : `synthetic-${field}`])), null, 2))}</pre><h3>SQL li\xEAn quan</h3><pre>${escape(`SELECT * FROM "${model.name}" WHERE "${model.code.includes("hotelId String") ? "hotelId" : "id"}" = $1 LIMIT 10;`)}</pre>`;
        },
        $2("erd")
      );
    });
    button(
      "Room",
      () => {
        $2("join-result").textContent = JSON.stringify(
          [{ id: "room-207", hotelId: "hotel-a", name: "207" }],
          null,
          2
        );
      },
      $2("join-controls")
    );
    button(
      "Room JOIN Stay JOIN Customer",
      () => {
        $2("join-result").textContent = `SELECT r.name, c.name, s."rentalType", p.name AS tariff, i.total
FROM "Room" r JOIN "Stay" s ON s."roomId"=r.id AND s."hotelId"=r."hotelId"
JOIN "StayGuest" g ON g."stayId"=s.id AND g."hotelId"=s."hotelId"
JOIN "Customer" c ON c.id=g."customerId" AND c."hotelId"=g."hotelId"
JOIN "StayPriceSnapshot" sp ON sp."stayId"=s.id AND sp."hotelId"=s."hotelId"
JOIN "PricingPlan" p ON p.id=(sp.data->>'planId') AND p."hotelId"=s."hotelId"
LEFT JOIN "Invoice" i ON i."stayId"=s.id AND i."hotelId"=s."hotelId"
WHERE r."hotelId"=$1 AND r.name=$2;

` + JSON.stringify(
          [
            {
              room: "207",
              customer: "Kh\xE1ch gi\u1EA3 l\u1EADp",
              rentalType: "HOURLY",
              pricingSnapshot: "L\u1EA1nh",
              invoiceTotal: 8e4
            }
          ],
          null,
          2
        );
      },
      $2("join-controls")
    );
  }
  function security(container, kind) {
    container.innerHTML = `<div class="controls"><label><input type="checkbox" id="session" checked>Phi\xEAn h\u1EE3p l\u1EC7</label><label><input type="checkbox" id="membership" checked>Thu\u1ED9c kh\xE1ch s\u1EA1n A</label><label><input type="checkbox" id="scope" checked>L\u1ECDc hotelId</label><label><input type="checkbox" id="permission">Quy\u1EC1n xem gi\u1EA5y t\u1EDD</label></div><div class="hotel-pair"><div>Kh\xE1ch s\u1EA1n A<br>207 \xB7 Kh\xE1ch gi\u1EA3 A</div><div>Kh\xE1ch s\u1EA1n B<br>207 \xB7 Kh\xE1ch gi\u1EA3 B</div></div><pre id="security-result"></pre>`;
    const run = () => {
      const checked = (id) => $2(`${id}`).checked;
      $2("security-result").textContent = !checked("session") ? "401 \xB7 Ch\u01B0a x\xE1c th\u1EF1c" : !checked("membership") ? "403 \xB7 Kh\xF4ng c\xF3 membership t\u1EA1i kh\xE1ch s\u1EA1n A" : kind === "security" && !checked("permission") ? "403 \xB7 Thi\u1EBFu quy\u1EC1n sensitive" : checked("scope") ? '200 \xB7 Query c\xF3 hotelId=A\n[{room:"207", customer:"Kh\xE1ch gi\u1EA3 A"}]' : 'M\xF4 ph\u1ECFng query l\u1ED7i thi\u1EBFu ph\u1EA1m vi tenant\n[{hotel:"A",room:"207"},{hotel:"B",room:"207"}]\n\u0110\xE2y l\xE0 t\xECnh hu\u1ED1ng l\u1ED7i minh h\u1ECDa. Repository c\u1EE7a \u1EE9ng d\u1EE5ng lu\xF4n nh\u1EADn hotelId \u0111\xE3 x\xE1c th\u1EF1c.';
    };
    container.querySelectorAll("input").forEach((el) => el.onchange = run);
    run();
  }
  function concurrency(container) {
    container.innerHTML = '<label>Ch\u1EBF \u0111\u1ED9<select id="race-mode"><option value="safe">Transaction + kh\xF3a + unique constraint</option><option value="unsafe">Minh h\u1ECDa khi b\u1ECF c\xE1c bi\u1EC7n ph\xE1p b\u1EA3o v\u1EC7</option></select></label><div id="race-controls" class="controls"></div><div class="race" id="race-log"></div>';
    const stepsSafe = [
      "A ki\u1EC3m tra phi\xEAn v\xE0 membership. B c\u0169ng g\u1EEDi request.",
      "A kh\xF3a h\xE0ng Room 207. B ch\u1EDD kh\xF3a.",
      "A \u0111\u1ECDc tr\u1EA1ng th\xE1i tr\u1ED1ng v\xE0 ghi Stay + snapshot + guests.",
      "A commit. Kh\xF3a \u0111\u01B0\u1EE3c gi\u1EA3i ph\xF3ng.",
      "B nh\u1EADn kh\xF3a v\xE0 \u0111\u1ECDc l\u1EA1i Room 207 \u0111\xE3 c\xF3 Stay ACTIVE.",
      "B tr\u1EA3 409. Database v\u1EABn c\xF3 \u0111\xFAng m\u1ED9t l\u01B0\u1EE3t \u1EDF \u0111ang m\u1EDF."
    ];
    const stepsUnsafe = [
      "A \u0111\u1ECDc ph\xF2ng tr\u1ED1ng.",
      "B c\u0169ng \u0111\u1ECDc ph\xF2ng tr\u1ED1ng tr\u01B0\u1EDBc khi A ghi.",
      "A ghi l\u01B0\u1EE3t \u1EDF c\u1EE7a kh\xE1ch A.",
      "B ghi l\u01B0\u1EE3t \u1EDF c\u1EE7a kh\xE1ch B theo k\u1EBFt qu\u1EA3 \u0111\u1ECDc c\u0169.",
      "N\u1EBFu c\u1EA3 kh\xF3a v\xE0 unique constraint b\u1ECB b\u1ECF, hai l\u01B0\u1EE3t \u1EDF c\xF9ng t\u1ED3n t\u1EA1i."
    ];
    let step = 0;
    button(
      "B\u1EAFt \u0111\u1EA7u l\u1EA1i",
      () => {
        step = 0;
        $2("race-log").innerHTML = "";
      },
      $2("race-controls")
    );
    button(
      "Ti\u1EBFn m\u1ED9t b\u01B0\u1EDBc",
      () => {
        const steps = $2("race-mode").value === "safe" ? stepsSafe : stepsUnsafe;
        if (step < steps.length) {
          const line = document.createElement("p");
          line.textContent = `${step + 1}. ${steps[step]}`;
          $2("race-log").append(line);
          step++;
        }
        codeView("src/server/services.ts", $2("code"), "await lockRoom");
      },
      $2("race-controls")
    );
    $2("race-mode").onchange = () => {
      step = 0;
      $2("race-log").innerHTML = "";
    };
  }
  function testRunner(container) {
    container.innerHTML = '<div id="test-controls" class="controls"></div><pre id="test-result">S\u1EB5n s\xE0ng ch\u1EA1y Pricing Engine trong tr\xECnh duy\u1EC7t.</pre>';
    button(
      "Ch\u1EA1y ki\u1EC3m tra",
      () => {
        const snapshot = {
          name: "L\u1EA1nh",
          firstHour: 6e4,
          subsequentHour: 2e4,
          daily: 25e4,
          overnight: 2e5,
          rentalType: "HOURLY",
          timezone: "Asia/Ho_Chi_Minh",
          currency: "VND",
          hourlyGrace: 10,
          overtimeGrace: 30,
          overtimePrice: 2e4,
          overnightCheckoutHour: 12,
          policyVersion: 1,
          planVersion: 1
        };
        const from = "2026-11-30T01:00:00Z";
        const results = [];
        for (const [minutes, expected] of [
          [70, 6e4],
          [71, 8e4],
          [130, 8e4],
          [131, 1e5]
        ]) {
          const actual = calculatePrice(
            snapshot,
            from,
            new Date(new Date(from).getTime() + minutes * 6e4)
          ).total;
          results.push(
            `${actual === expected ? "PASS" : "FAIL"} \xB7 Hourly ${minutes} ph\xFAt \xB7 ${actual} = ${expected}`
          );
        }
        for (const [minutes, expected] of [
          [30, 2e5],
          [31, 22e4],
          [90, 22e4],
          [91, 24e4]
        ]) {
          const s2 = { ...snapshot, rentalType: "OVERNIGHT" };
          const at2 = new Date(
            deadlineFor(from, "OVERNIGHT", s2.timezone).getTime() + minutes * 6e4
          );
          const actual = calculatePrice(s2, from, at2).total;
          results.push(
            `${actual === expected ? "PASS" : "FAIL"} \xB7 Overtime ${minutes} ph\xFAt \xB7 ${actual} = ${expected}`
          );
        }
        $2("test-result").textContent = results.join("\n");
      },
      $2("test-controls")
    );
  }
  render();
})();
