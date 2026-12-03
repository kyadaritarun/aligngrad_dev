// Badges on a candidate's profile, shown to the candidate and to recruiters:
//   completeProfile:  the profile is 100% complete;
//   verifiedSkills:   every skill that has an AlignGrad test was passed (verified at 7/10 = 70% or
//                     more), and there is at least one. Skills with no test can't be verified, so
//                     they don't count either way;
//   hiredOnAlignGrad: a company marked one of their applications hired (sheet case 20, the
//                     recruiter-feedback tag), by the pipeline's own rule (getApplicationStage).
// Worked out on the server from the full profile, so a recruiter sees the same badges even when
// some personal fields are hidden from them.

const VERIFIED_MIN_RATING = 7; // 70%: the test pass mark (services/questionBank/scoring.js PASS_PERCENT)

const filled = (value) => value !== undefined && value !== null && String(value).trim().length > 0;
const listed = (value) => Array.isArray(value) && value.length > 0;

/**
 * 0–100, the same rule and weights as the frontend's utils/profileCompleteness.js
 * getProfileCompletionDetails (keep the two in sync).
 */
function profileCompletionPercent(profile = {}) {
  if (!profile) return 0;
  const social = profile.socialLinks || {};
  let score = 0;
  // Basic info: 10 fields × 3.5
  for (const value of [profile.name, profile.username, profile.bio, profile.email, profile.phone, profile.dob, profile.gender, profile.resumeUrl, social.linkedin, social.portfolio]) {
    if (filled(value)) score += 3.5;
  }
  if (filled(profile.profilePic)) score += 5;
  if (listed(profile.preferredWorkModes) || listed(profile.preferredWorkTypes) || listed(profile.preferredLocations)) score += 5;
  if (listed(profile.skills)) score += 15;
  if (listed(profile.education)) score += 10;
  if (listed(profile.experience)) score += 10;
  if (listed(profile.projects)) score += 10;
  if (listed(profile.certificates)) score += 5;
  if (filled(profile.introVideoUrl)) score += 5;
  return Math.min(100, Math.round(score));
}

/** True when every skill with a test is verified at 7/10 or more, and there's at least one. */
function hasVerifiedSkills(profile, quizSkills = new Set()) {
  const tested = (Array.isArray(profile?.skills) ? profile.skills : [])
    .filter((skill) => skill && skill.name && quizSkills.has(String(skill.name).trim().toLowerCase()));
  return tested.length > 0 && tested.every((skill) => Number(skill.verifiedRating) >= VERIFIED_MIN_RATING);
}

/**
 * { completeProfile, verifiedSkills, hiredOnAlignGrad } for one profile; quizSkills = lower-cased
 * skills with a test; hired = whether hiredProfileIds found them.
 */
function profileBadges(profile, quizSkills, { hired = false } = {}) {
  return {
    completeProfile: profileCompletionPercent(profile) >= 100,
    verifiedSkills: hasVerifiedSkills(profile, quizSkills),
    hiredOnAlignGrad: Boolean(hired)
  };
}

/** The profile ids among `profileIds` with at least one application a company marked hired. */
async function hiredProfileIds(prisma, profileIds) {
  const ids = [...new Set((profileIds || []).filter(Boolean))];
  if (ids.length === 0) return new Set();
  const { getApplicationStage } = require('../recruiters/hiringProgress.service');
  const applications = await prisma.application.findMany({ where: { studentId: { in: ids } } });
  return new Set(applications.filter((app) => getApplicationStage(app) === 'HIRED').map((app) => app.studentId));
}

module.exports = { VERIFIED_MIN_RATING, profileCompletionPercent, hasVerifiedSkills, profileBadges, hiredProfileIds };
