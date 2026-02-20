/*
  Warnings:

  - You are about to drop the `HabitStatus` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `progress` to the `Habit` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Habit` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."HabitStatus" DROP CONSTRAINT "HabitStatus_habitId_fkey";

-- DropForeignKey
ALTER TABLE "public"."HabitStatus" DROP CONSTRAINT "HabitStatus_userId_fkey";

-- AlterTable
ALTER TABLE "public"."Habit" ADD COLUMN     "progress" INTEGER NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."HabitStatus";
