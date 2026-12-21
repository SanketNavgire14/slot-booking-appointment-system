/*
  Warnings:

  - You are about to drop the column `availabel` on the `provider` table. All the data in the column will be lost.
  - Added the required column `avalibale` to the `bookings` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "bookings" ADD COLUMN     "avalibale" BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE "provider" DROP COLUMN "availabel";
