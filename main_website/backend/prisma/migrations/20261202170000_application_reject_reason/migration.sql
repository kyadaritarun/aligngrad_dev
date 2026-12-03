-- Why a company rejected a candidate (sheet case 13): a reason from a fixed list and an internal
-- note. Only the company sees them. Nullable and additive.

-- AlterTable
ALTER TABLE "Application" ADD COLUMN     "rejectNote" TEXT,
ADD COLUMN     "rejectReason" TEXT;

