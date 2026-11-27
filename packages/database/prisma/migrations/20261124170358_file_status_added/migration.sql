/*
  Warnings:

  - Changed the type of `status` on the `File` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "dfs"."FileStatus" AS ENUM ('UPLOADING', 'UPLOADED', 'FAILED');

-- AlterTable
ALTER TABLE "dfs"."File" DROP COLUMN "status",
ADD COLUMN     "status" "dfs"."FileStatus" NOT NULL;
