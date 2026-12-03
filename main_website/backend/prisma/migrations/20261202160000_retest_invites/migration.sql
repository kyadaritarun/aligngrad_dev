-- Invitations to retake a skill test, sent by recruiters to candidates one point short of a
-- job's bar (main backend POST /recruiter/candidates/:id/retest-invite). One per job and candidate.
-- Additive: a new table only.

-- CreateTable
CREATE TABLE "RetestInvite" (
    "id" TEXT NOT NULL DEFAULT lpad(to_hex(floor(extract(epoch from clock_timestamp()))::bigint), 8, '0') || substr(md5(random()::text || clock_timestamp()::text), 1, 16),
    "jobId" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "recruiterId" TEXT NOT NULL,
    "skillName" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "minRating" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RetestInvite_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "RetestInvite_profileId_idx" ON "RetestInvite"("profileId");

-- CreateIndex
CREATE UNIQUE INDEX "RetestInvite_jobId_profileId_key" ON "RetestInvite"("jobId", "profileId");

