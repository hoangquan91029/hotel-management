-- CreateSchema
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
