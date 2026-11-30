ALTER TABLE "Hotel" ALTER COLUMN "primaryColor" SET DEFAULT '#91425D';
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
