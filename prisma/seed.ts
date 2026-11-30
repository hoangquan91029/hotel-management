import 'dotenv/config';
import { db } from '../src/server/db';
import { createOwner, initializeHotel } from '../src/server/services';
import { hashPassword } from '../src/server/security';
async function main() {
  const password = process.env.DEMO_PASSWORD;
  if (!password || password.length < 12) throw new Error('Set DEMO_PASSWORD (12+ characters) explicitly to enable demo accounts.');
  let owner = await db.user.findUnique({ where: { email: 'owner@hoangyen.local' } });
  if (!owner) owner = await createOwner('owner@hoangyen.local','Chủ Hoàng Yến',password);
  const existing = await db.hotelMembership.findFirst({ where: { userId: owner.id, role: 'OWNER' } });
  if (!existing) await db.$transaction(tx => initializeHotel(tx,'Nhà nghỉ Hoàng Yến',owner.id,true), { timeout: 30000 });
  const hotelId = (await db.hotelMembership.findFirstOrThrow({ where: { userId: owner.id, role: 'OWNER' } })).hotelId;
  const receptionist = await db.user.upsert({ where: { email: 'reception@hoangyen.local' }, update: {}, create: { email: 'reception@hoangyen.local', name:'Lễ tân demo', passwordHash:await hashPassword(password) } });
  await db.hotelMembership.upsert({ where: { hotelId_userId: { hotelId,userId:receptionist.id } }, update: {}, create: { hotelId,userId:receptionist.id, permissions:['reports'] } });
  console.log('Seed ready. 24 rooms and two demo accounts. Password comes from DEMO_PASSWORD.');
}
main().finally(() => db.$disconnect());
