-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "challenge" TEXT,
ADD COLUMN     "developmentDescription" TEXT,
ADD COLUMN     "developmentImagePublicId" TEXT,
ADD COLUMN     "developmentImageUrl" TEXT,
ADD COLUMN     "developmentTitle" TEXT,
ADD COLUMN     "features" JSONB,
ADD COLUMN     "gallery" JSONB,
ADD COLUMN     "overview" TEXT,
ADD COLUMN     "process" JSONB,
ADD COLUMN     "role" TEXT,
ADD COLUMN     "solution" TEXT,
ADD COLUMN     "year" INTEGER;
