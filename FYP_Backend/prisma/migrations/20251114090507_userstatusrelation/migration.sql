/*
  Warnings:

  - You are about to drop the column `status` on the `Habit` table. All the data in the column will be lost.
  - Added the required column `userId` to the `HabitStatus` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Habit" DROP COLUMN "status";

-- AlterTable
ALTER TABLE "public"."HabitStatus" ADD COLUMN     "userId" INTEGER NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'pending';

-- AddForeignKey
ALTER TABLE "public"."HabitStatus" ADD CONSTRAINT "HabitStatus_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
