import { db, type Transaction } from "./db";
import { AppError, decrypt, lookupHash } from "./security";

// Every hotel-owned query receives the authenticated tenant explicitly.
export async function lockRoom(
  tx: Transaction,
  hotelId: string,
  roomId: string,
) {
  const rows = await tx.$queryRaw<
    Array<{ id: string }>
  >`SELECT id FROM "Room" WHERE id = ${roomId} AND "hotelId" = ${hotelId} FOR UPDATE`;
  if (!rows.length) throw new AppError(404, "Không tìm thấy phòng.");
  return tx.room.findFirstOrThrow({
    where: { id: roomId, hotelId },
    include: {
      floor: true,
      category: { include: { plans: { include: { plan: true } } } },
    },
  });
}
export async function findCustomers(hotelId: string, query: string) {
  const hash = lookupHash(hotelId, query);
  const rows = await db.customer.findMany({
    where: {
      hotelId,
      deletedAt: null,
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { identityHash: hash },
        { phoneHash: hash },
      ],
    },
    orderBy: { lastVisit: "desc" },
    take: 50,
    include: { _count: { select: { guests: true } } },
  });
  return rows.map(
    ({
      identityEncrypted,
      phoneEncrypted,
      identityHash: _identityHash,
      phoneHash: _phoneHash,
      ...customer
    }) => ({
      ...customer,
      identityMasked: `••••${decrypt(identityEncrypted).slice(-4)}`,
      phoneMasked: phoneEncrypted
        ? `•••${decrypt(phoneEncrypted).slice(-3)}`
        : "",
      visits: customer._count.guests,
    }),
  );
}
export async function customerHistory(hotelId: string, customerId: string) {
  const customer = await db.customer.findFirst({
    where: { id: customerId, hotelId },
  });
  if (!customer) throw new AppError(404, "Không tìm thấy khách.");
  return db.stayGuest.findMany({
    where: { hotelId, customerId },
    include: {
      stay: {
        include: {
          room: { include: { category: true } },
          invoice: { include: { payments: true } },
        },
      },
    },
    orderBy: { stay: { checkIn: "desc" } },
  });
}
