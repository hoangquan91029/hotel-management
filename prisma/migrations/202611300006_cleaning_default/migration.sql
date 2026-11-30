ALTER TABLE "Hotel" ALTER COLUMN "cleaningRequired" SET DEFAULT true;
UPDATE "Hotel" SET "cleaningRequired"=true;
