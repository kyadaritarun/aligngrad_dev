-- "Is this job still open?" emails (main backend modules/jobs/jobConfirmation.js): when the
-- recruiter last confirmed the job from the email link, and when that email last asked.
-- Nullable and additive.

-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "confirmRequestedAt" TIMESTAMPTZ(3),
ADD COLUMN     "lastConfirmedAt" TIMESTAMPTZ(3);

