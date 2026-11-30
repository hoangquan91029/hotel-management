CREATE TABLE "StayCharge" (
  id TEXT NOT NULL,
  "hotelId" TEXT NOT NULL,
  "stayId" TEXT NOT NULL,
  description TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK (amount > 0),
  "createdBy" TEXT NOT NULL,
  "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "voidedAt" TIMESTAMPTZ(3),
  PRIMARY KEY (id),
  FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay" (id, "hotelId") ON DELETE RESTRICT
);
CREATE INDEX "StayCharge_hotelId_stayId_idx" ON "StayCharge" ("hotelId", "stayId");
