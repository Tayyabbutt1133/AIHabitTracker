/*
  Warnings:

  - You are about to drop the column `habitId` on the `AIFeedback` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."AIFeedback" DROP CONSTRAINT "AIFeedback_habitId_fkey";

-- AlterTable
ALTER TABLE "public"."AIFeedback" DROP COLUMN "habitId";
