-- When a recruiter last used the portal (admin_ws shows it on the Companies page).
-- Set by the main backend's auth middleware, at most every few minutes per recruiter.
-- Nullable and additive: existing rows start empty ("not seen yet").

-- AlterTable
ALTER TABLE "User" ADD COLUMN "lastActiveAt" TIMESTAMPTZ(3);
