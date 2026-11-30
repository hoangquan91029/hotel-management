CREATE TABLE "RoomAvailability" (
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
