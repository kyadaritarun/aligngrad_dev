-- One row each time a recruiter presses the eye to see a candidate's phone and email
-- (main backend POST /recruiter/candidates/:id/contact). admin_ws summarises them per company.
-- Additive: a new table only.

-- CreateTable
CREATE TABLE "ContactReveal" (
    "id" TEXT NOT NULL DEFAULT lpad(to_hex(floor(extract(epoch from clock_timestamp()))::bigint), 8, '0') || substr(md5(random()::text || clock_timestamp()::text), 1, 16),
    "companyId" TEXT NOT NULL,
    "recruiterId" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "jobId" TEXT,
    "appliedAt" TIMESTAMPTZ(3),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContactReveal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ContactReveal_companyId_idx" ON "ContactReveal"("companyId");

-- CreateIndex
CREATE INDEX "ContactReveal_profileId_idx" ON "ContactReveal"("profileId");

