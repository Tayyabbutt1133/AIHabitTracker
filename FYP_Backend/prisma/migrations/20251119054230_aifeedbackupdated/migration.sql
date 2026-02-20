-- AlterTable
ALTER TABLE "public"."AIFeedback" ADD COLUMN     "completedCountAtGeneration" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "overallProgressAtGeneration" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "pendingCountAtGeneration" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "skippedCountAtGeneration" INTEGER NOT NULL DEFAULT 0;
