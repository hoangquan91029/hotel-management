ALTER TABLE "Customer" ADD COLUMN "deletedAt" TIMESTAMPTZ(3);
CREATE TABLE "StayPricingChange" (
  id TEXT NOT NULL PRIMARY KEY,
  "hotelId" TEXT NOT NULL,
  "stayId" TEXT NOT NULL,
  "startsAt" TIMESTAMPTZ(3) NOT NULL,
  snapshot JSONB NOT NULL,
  "changedBy" TEXT NOT NULL,
  FOREIGN KEY ("stayId", "hotelId") REFERENCES "Stay" (id, "hotelId") ON DELETE RESTRICT
);
CREATE UNIQUE INDEX "StayPricingChange_stayId_startsAt_key" ON "StayPricingChange" ("stayId", "startsAt");
CREATE INDEX "StayPricingChange_hotelId_stayId_idx" ON "StayPricingChange" ("hotelId", "stayId");
