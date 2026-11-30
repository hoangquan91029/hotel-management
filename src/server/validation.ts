import { z } from "zod";
const amount = z.number().int().min(0).max(100_000_000);
const id = z.string().min(1).max(100);
export const guestInput = z.object({
  id: id.optional(),
  name: z.string().trim().min(2).max(160),
  identity: z.string().trim().min(3).max(64),
  phone: z.string().trim().max(30).optional(),
  birthDate: z.string().date().optional(),
  notes: z.string().max(2000).default(""),
});
export const checkInInput = z.object({
  roomId: id,
  planId: id,
  rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]),
  guests: z
    .array(z.union([z.object({ id }), guestInput]))
    .min(1)
    .max(20),
  plannedCheckout: z.string().datetime().optional(),
});
export const checkoutInput = z.object({
  paymentMethod: z.enum(["CASH", "TRANSFER"]),
  paymentAmount: amount.optional(),
  discount: amount.default(0),
  extras: z
    .array(z.object({ description: z.string().trim().min(1).max(200), amount }))
    .max(30)
    .default([]),
});
export const paymentInput = z.object({
  amount: amount.refine((n) => n > 0),
  method: z.enum(["CASH", "TRANSFER"]),
});
export const planInput = z.object({
  name: z.string().trim().min(1).max(100),
  firstHour: amount,
  subsequentHour: amount,
  daily: amount,
  overnight: amount,
  hourlyEnabled: z.boolean().default(true),
  dailyEnabled: z.boolean().default(true),
  overnightEnabled: z.boolean().default(true),
  active: z.boolean().default(true),
  categoryIds: z.array(id).min(1),
});
export const roomInput = z.object({
  names: z.array(z.string().trim().min(1).max(60)).min(1).max(100),
  floorId: id,
  categoryId: id,
  capacity: z.number().int().min(1).max(20).default(2),
  notes: z.string().max(2000).default(""),
  facilityIds: z.array(id).default([]),
});
export const roomPatch = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  floorId: id.optional(),
  categoryId: id.optional(),
  capacity: z.number().int().min(1).max(20).optional(),
  notes: z.string().max(2000).optional(),
  active: z.boolean().optional(),
  operationalStatus: z.enum(["READY", "MAINTENANCE", "CLEANING"]).optional(),
  facilityIds: z.array(id).optional(),
  customPrices: z
    .record(
      id,
      z.object({
        firstHour: amount,
        subsequentHour: amount,
        daily: amount,
        overnight: amount,
      }),
    )
    .nullable()
    .optional(),
});
export const settingsInput = z.object({
  name: z.string().trim().min(2).max(160),
  address: z.string().max(300),
  phone: z.string().max(40),
  logo: z
    .string()
    .max(500000)
    .refine(
      (v) =>
        v === "" ||
        /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v),
      "Chỉ chấp nhận ảnh PNG, JPEG hoặc WebP.",
    ),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  timezone: z.string().refine((v) => {
    try {
      new Intl.DateTimeFormat("vi", { timeZone: v });
      return true;
    } catch {
      return false;
    }
  }),
  currency: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .refine((v) => {
      try {
        return Intl.supportedValuesOf("currency").includes(v);
      } catch {
        return false;
      }
    }),
  allowDebt: z.boolean(),
  cleaningRequired: z.literal(true).default(true),
});
export const policyInput = z
  .object({
    hourlyGrace: z.number().int().min(0).max(59),
    overtimeGrace: z.number().int().min(0).max(120),
    overtimePrice: amount,
    overnightCheckoutHour: z.number().int().min(0).max(23),
    conversionAfterHours: z.number().int().min(1).max(720).nullable(),
    conversionRentalType: z.enum(["DAILY", "OVERNIGHT"]).nullable(),
    conversionPlanId: id.nullable(),
  })
  .refine(
    (v) =>
      v.conversionAfterHours === null ||
      (v.conversionRentalType !== null && v.conversionPlanId !== null),
    "Cần chọn gói và loại thuê đích.",
  );

export const chargeInput = z.object({
  description: z.string().trim().min(1).max(200),
  amount: amount.refine((n) => n > 0, "Số tiền phải lớn hơn 0."),
});

export const pricingChangeInput = z.object({
  planId: z.string().min(1),
  rentalType: z.enum(["HOURLY", "DAILY", "OVERNIGHT"]),
  expectedChangeId: z.string().nullable(),
});
export const moveRoomInput = pricingChangeInput.extend({
  roomId: z.string().min(1),
});
export const extendStayInput = z.object({
  plannedCheckout: z.string().datetime(),
  expectedPlannedCheckout: z.string().datetime().nullable(),
});

export const zRoomStatus = z.object({
  operationalStatus: z.enum(["READY", "CLEANING", "MAINTENANCE"]),
});
