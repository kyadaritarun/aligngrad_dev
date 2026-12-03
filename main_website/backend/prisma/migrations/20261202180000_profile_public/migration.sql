-- The shareable verified profile at /u/<username> (sheet case 9): off until the student turns it on.

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "publicProfile" BOOLEAN NOT NULL DEFAULT false;

