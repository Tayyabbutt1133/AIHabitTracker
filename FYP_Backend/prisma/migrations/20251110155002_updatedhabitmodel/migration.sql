/*
  Warnings:

  - You are about to drop the `AISuggestion` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `askAI` to the `Habit` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Habit` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."AISuggestion" DROP CONSTRAINT "AISuggestion_habitId_fkey";

-- AlterTable
ALTER TABLE "public"."Habit" ADD COLUMN     "aiSuggestion" TEXT,
ADD COLUMN     "askAI" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "public"."AISuggestion";
