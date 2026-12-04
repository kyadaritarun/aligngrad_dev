// Skill test tries (2026-12-04; design all_mds/2026-12-04-skill-test-tries-design.md).
// Per skill, a "try" is a test started (POST /student/tests/generate) on or after
// env.SKILL_TEST_TRIES_FROM:
//   0-1 tries  open, after the SKILL_TEST_RETAKE_DAYS wait since the last start
//   2 tries    the 3rd try needs one full video of a course for that skill, watched AFTER try 2
//              (CourseEnrollment.lessonProgress[lessonId].retestSeconds, added to by the course
//              watch report while the skill waits; see courses/course.service.js) plus the wait;
//              with no such course (or only YouTube-link lessons) → learn.aligngrad.com
//   3 tries    no more tests of the skill → learn.aligngrad.com
// The wait counts every test started, including ones from before SKILL_TEST_TRIES_FROM.
const { prisma } = require('../../infrastructure/database');
const env = require('../../config/env');
const testSessionRepo = require('../../services/questionBank/repositories/testSessionRepository');
const { teachesSkill, lessonIdsOf, hasTimedVideo } = require('../courses/courseSkills');

const MAX_TRIES = 3;
const FREE_TRIES = 2;
const FULL_VIDEO_SHARE = 0.95; // "a full video": 95% of its length played, for rounding and end credits
const LEARN_URL = 'https://learn.aligngrad.com';
const DAY_MS = 24 * 60 * 60 * 1000;

const skillKey = (name) => String(name || '').trim().toLowerCase();

// When a test started at `startedAt` lets its skill be tested again (null when the wait is off).
function retakeAfter(startedAt, days = env.SKILL_TEST_RETAKE_DAYS) {
  return days > 0 ? new Date(new Date(startedAt).getTime() + days * DAY_MS) : null;
}

// Skills this candidate must still wait on: lowercase skill name → Date it opens again.
// The wait counts from the newest test STARTED for the skill, submitted or not.
async function retakeDates(userId, days = env.SKILL_TEST_RETAKE_DAYS) {
  const dates = new Map();
  if (!(days > 0)) return dates;
  const now = Date.now();
  const started = await testSessionRepo.findStartedSince(userId, new Date(now - days * DAY_MS));
  for (const s of started) {
    const at = retakeAfter(s.createdAt, days);
    const key = skillKey(s.skillName);
    if (at.getTime() > now && !(dates.get(key) > at)) dates.set(key, at);
  }
  return dates;
}

/** A skill's state from its tries, its pending wait, and whether its course video was watched. */
function tryState({ triesUsed, retakeAt, hasCourse, videoWatched }) {
  if (triesUsed >= MAX_TRIES) return 'learnMore';
  if (triesUsed >= FREE_TRIES) {
    if (!hasCourse) return 'learnMore';
    if (!videoWatched) return 'needsVideo';
  }
  return retakeAt ? 'wait' : 'open';
}

/**
 * True when one lesson of a course teaching `skillName` has had at least FULL_VIDEO_SHARE of its
 * video played since the skill's 2nd try (its retestSeconds for the skill).
 */
function fullVideoWatched(skillName, courses, enrollments) {
  const key = skillKey(skillName);
  return courses.some((course) => {
    if (!teachesSkill(course, key)) return false;
    const lessonIds = new Set(lessonIdsOf(course));
    return enrollments.some((enrollment) => {
      if (enrollment.courseId !== course.id) return false;
      return Object.entries(enrollment.lessonProgress || {}).some(([lessonId, progress]) => {
        const duration = Number(progress?.durationSeconds) || 0;
        const watched = Number(progress?.retestSeconds?.[key]) || 0;
        return lessonIds.has(lessonId) && duration > 0 && watched >= duration * FULL_VIDEO_SHARE;
      });
    });
  });
}

// Tries per skill key: tests started since SKILL_TEST_TRIES_FROM.
async function countTries(userId) {
  const started = await testSessionRepo.findStartedSince(userId, env.SKILL_TEST_TRIES_FROM);
  const counts = new Map();
  for (const s of started) counts.set(skillKey(s.skillName), (counts.get(skillKey(s.skillName)) || 0) + 1);
  return counts;
}

/** skill key → { state, triesUsed, retakeAt } for each of `skillNames`. */
async function getTestTries(userId, skillNames) {
  const keys = [...new Set(skillNames.map(skillKey).filter(Boolean))];
  const [counts, waits] = await Promise.all([countTries(userId), retakeDates(userId)]);
  const needCourses = keys.some((key) => (counts.get(key) || 0) === FREE_TRIES);
  const [courses, enrollments] = needCourses
    ? await Promise.all([
      prisma.course.findMany({ where: { isPublished: true } }),
      prisma.courseEnrollment.findMany({ where: { userId } })
    ])
    : [[], []];
  const tries = new Map();
  for (const key of keys) {
    const triesUsed = counts.get(key) || 0;
    const retakeAt = waits.get(key) || null;
    // A course counts only with a video the server can time (YouTube-only courses can't unlock anything).
    const hasCourse = courses.some((course) => teachesSkill(course, key) && hasTimedVideo(course));
    const videoWatched = hasCourse && fullVideoWatched(key, courses, enrollments);
    tries.set(key, { state: tryState({ triesUsed, retakeAt, hasCourse, videoWatched }), triesUsed, retakeAt });
  }
  return tries;
}

/** The skill keys `course` teaches that are at their 2nd try (so watching it now counts). */
async function skillsAwaitingVideo(userId, course) {
  const counts = await countTries(userId);
  return [...counts].filter(([key, count]) => count === FREE_TRIES && teachesSkill(course, key)).map(([key]) => key);
}

module.exports = {
  MAX_TRIES,
  FREE_TRIES,
  FULL_VIDEO_SHARE,
  LEARN_URL,
  skillKey,
  retakeAfter,
  retakeDates,
  tryState,
  fullVideoWatched,
  getTestTries,
  skillsAwaitingVideo
};
