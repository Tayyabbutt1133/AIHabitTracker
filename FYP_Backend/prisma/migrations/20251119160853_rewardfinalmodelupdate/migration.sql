/*
  Warnings:

  - You are about to drop the column `type` on the `Reward` table. All the data in the column will be lost.
  - Added the required column `description` to the `Reward` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Reward" DROP COLUMN "type",
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "level" INTEGER NOT NULL DEFAULT 0;
