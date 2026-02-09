/*
  Warnings:

  - You are about to drop the column `searchId` on the `Search` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('INITIATED', 'CONFIRMED', 'CANCELLED', 'FAILED');

-- DropForeignKey
ALTER TABLE "SelectedFlight" DROP CONSTRAINT "SelectedFlight_searchId_fkey";

-- DropIndex
DROP INDEX "Search_searchId_key";

-- AlterTable
ALTER TABLE "Search" DROP COLUMN "searchId";

-- CreateTable
CREATE TABLE "Booking" (
    "id" TEXT NOT NULL,
    "searchId" TEXT NOT NULL,
    "traveller" JSONB NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "status" "BookingStatus" NOT NULL DEFAULT 'CONFIRMED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SelectedFlight" ADD CONSTRAINT "SelectedFlight_searchId_fkey" FOREIGN KEY ("searchId") REFERENCES "Search"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_searchId_fkey" FOREIGN KEY ("searchId") REFERENCES "Search"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
