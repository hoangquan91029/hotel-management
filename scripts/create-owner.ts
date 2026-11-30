import "dotenv/config";
import { z } from "zod";
import { initializeHotel } from "../src/server/services";
import { hashPassword } from "../src/server/security";
import { db } from "../src/server/db";
const [email, name, hotelName] = process.argv.slice(2);
const input = z
  .object({
    email: z.email(),
    name: z.string().min(2).max(160),
    hotelName: z.string().min(2).max(160),
    password: z.string().min(12).max(128),
  })
  .parse({ email, name, hotelName, password: process.env.OWNER_PASSWORD });
try {
  const passwordHash = await hashPassword(input.password);
  await db.$transaction(
    async (tx) => {
      const owner = await tx.user.create({
        data: {
          email: input.email.toLowerCase(),
          name: input.name,
          passwordHash,
        },
      });
      await initializeHotel(tx, input.hotelName, owner.id);
    },
    { timeout: 15000 },
  );
  console.log("Owner and hotel created.");
} finally {
  await db.$disconnect();
}
