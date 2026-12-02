
-- Create status enums
CREATE TYPE "BorrowStatus" AS ENUM (
    'PENDING',
    'APPROVED',
    'REJECTED',
    'BORROWED',
    'RETURNED'
);

CREATE TYPE "BookingStatus" AS ENUM (
    'PENDING',
    'CONFIRMED',
    'CANCELLED'
);

-- Create Space table first
CREATE TABLE "Space" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Space_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Space_name_key" ON "Space"("name");

-- Copy all existing space names into Space
INSERT INTO "Space" ("id", "name")
SELECT gen_random_uuid()::text, "space"
FROM "Booking"
GROUP BY "space";

-- Add spaceId as nullable temporarily
ALTER TABLE "Booking"
ADD COLUMN "spaceId" TEXT;

-- Connect existing bookings to their matching spaces
UPDATE "Booking" AS b
SET "spaceId" = s."id"
FROM "Space" AS s
WHERE b."space" = s."name";

-- Make spaceId required after transferring the data
ALTER TABLE "Booking"
ALTER COLUMN "spaceId" SET NOT NULL;

-- Add the new booking status
ALTER TABLE "Booking"
ADD COLUMN "status" "BookingStatus" NOT NULL DEFAULT 'PENDING';

-- Now it is safe to remove the old text column
ALTER TABLE "Booking"
DROP COLUMN "space";

-- Create BorrowRequest table
CREATE TABLE "BorrowRequest" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,
    "requestDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dueDate" TIMESTAMP(3),
    "returnDate" TIMESTAMP(3),
    "status" "BorrowStatus" NOT NULL DEFAULT 'PENDING',
    "fineAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "BorrowRequest_pkey" PRIMARY KEY ("id")
);

-- Create indexes
CREATE INDEX "BorrowRequest_userId_idx"
ON "BorrowRequest"("userId");

CREATE INDEX "BorrowRequest_bookId_idx"
ON "BorrowRequest"("bookId");

CREATE INDEX "BorrowRequest_status_idx"
ON "BorrowRequest"("status");

CREATE INDEX "Booking_spaceId_idx"
ON "Booking"("spaceId");

-- Create foreign keys
ALTER TABLE "BorrowRequest"
ADD CONSTRAINT "BorrowRequest_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "BorrowRequest"
ADD CONSTRAINT "BorrowRequest_bookId_fkey"
FOREIGN KEY ("bookId") REFERENCES "Book"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Booking"
ADD CONSTRAINT "Booking_spaceId_fkey"
FOREIGN KEY ("spaceId") REFERENCES "Space"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
