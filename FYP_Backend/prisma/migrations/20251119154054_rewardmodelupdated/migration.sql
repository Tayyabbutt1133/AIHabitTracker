/*
  Warnings:

  - You are about to drop the column `habitId` on the `Reward` table. All the data in the column will be lost.
  - Added the required column `badgeName` to the `Reward` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Reward" DROP CONSTRAINT "Reward_habitId_fkey";

-- AlterTable
ALTER TABLE "public"."Reward" DROP COLUMN "habitId",
ADD COLUMN     "badgeName" TEXT NOT NULL;
