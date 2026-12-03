-- Plans admins create with a length in months (Package.durationMonths; null = for life / no end).
-- A timed Student Pro plan ends at User.planExpiresAt; each paid order records when it was paid and
-- when what it grants ends.

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "planExpiresAt" TIMESTAMPTZ(3);

-- AlterTable
ALTER TABLE "Package" ADD COLUMN     "durationMonths" INTEGER;

-- AlterTable
ALTER TABLE "PaymentTransaction" ADD COLUMN     "paidAt" TIMESTAMPTZ(3),
ADD COLUMN     "validUntil" TIMESTAMPTZ(3);
