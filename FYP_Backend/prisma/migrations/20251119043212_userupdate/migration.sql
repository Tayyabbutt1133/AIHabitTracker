-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "completedcount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "pendingcount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "skippedcount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "totalhabits" INTEGER NOT NULL DEFAULT 0;
