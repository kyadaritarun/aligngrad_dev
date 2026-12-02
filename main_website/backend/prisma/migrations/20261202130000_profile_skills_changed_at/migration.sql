-- When a candidate last changed their declared skills: the next change opens SKILL_CHANGE_DAYS
-- later (main backend student.controller.js updateProfile). Nullable and additive: existing
-- profiles start empty, so their next change is allowed and starts the clock.

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN "skillsChangedAt" TIMESTAMPTZ(3);
