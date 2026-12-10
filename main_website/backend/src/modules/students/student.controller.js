const crypto = require('crypto');
const { prisma } = require('../../infrastructure/database');
const { TECHNICAL_SKILLS } = require('../../constants/technicalSkills');
const {
  buildStudentSkillMap,
  getMissingRequirements,
  getRequirementStatuses,
  calculateCandidateJobRecommendation
} = require('../skills');
const { isJobOpen, jobVerifiedAt } = require('../jobs/jobLifecycle.service');
const { cached } = require('../../shared/cache/ttlCache');
const { getQuizSkills } = require('../skills/quizSkills');
const { profileBadges, hiredProfileIds } = require('./profileBadges');
const { UploadProblem, startVideoUpload } = require('../uploads/directUpload');
const env = require('../../config/env');
const { evaluateAnswers, toCandidateQuestions } = require('../jobs/screeningQuestions');
const { deleteS3ObjectFromUrl } = require('../../services/fileCleanup.service');
const testSessionRepo = require('../../services/questionBank/repositories/testSessionRepository');
const questionRepo = require('../../services/questionBank/repositories/questionRepository');
const assessmentRepo = require('../../services/questionBank/repositories/assessmentRepository');
const { selectQuestions } = require('../../services/questionBank/selection');
const { scoreAnswers, passMark, countUnanswered } = require('../../services/questionBank/scoring');
const { premiumState } = require('../payments/plans');
const { listPartnerInstitutions } = require('./institutions.service');

// A candidate must fill every General-tab field before applying to jobs or taking skill
// tests, and upload an intro video before applying (`needsVideo`). The rest of the portal
// unlocks in the frontend at 70% of the profile (utils/profileCompleteness.js), and the video
// is not needed for that. Returns the error for the first missing piece, or null.
const REQUIRED_GENERAL_FIELDS = ['name', 'username', 'bio', 'gender', 'email', 'dob', 'phone'];
function profileCompletionError(profile, action, { needsVideo = false } = {}) {
  const filled = (value) => typeof value === 'string' && value.trim().length > 0;
  if (!REQUIRED_GENERAL_FIELDS.every((field) => filled(profile[field]))) {
    return `Please complete all required fields in your profile General tab before ${action}.`;
  }
  if (needsVideo && !filled(profile.introVideoUrl)) {
    return `Please upload an introduction video in your profile before ${action}.`;
  }
  return null;
}
exports._profileCompletionError = profileCompletionError;

// The company fields a candidate may see with a job. Never the verification docs,
// official email, owner id or posting quota (ISSUES S2).
function publicCompany(company) {
  if (!company) return null;
  return { id: company.id, name: company.name, logoUrl: company.logoUrl || null, verified: company.verified === true };
}

// A candidate's own screening answers, without the server's MCQ right/wrong mark.
const candidateAnswers = (answers) => (Array.isArray(answers) ? answers.map(({ isCorrect, ...answer }) => answer) : []);

// ---- How often a candidate may change their declared skills (SKILL_CHANGE_DAYS) ----
// Every profile save sends the whole skills list, so only a real difference (a skill added or
// removed, or a self-rating changed) counts as a change.
const SKILL_LOCK_DAY_MS = 24 * 60 * 60 * 1000;
const skillsKey = (skills) => (Array.isArray(skills) ? skills : [])
  .filter((skill) => skill && skill.name)
  .map((skill) => `${String(skill.name).trim().toLowerCase()}:${skill.rating ?? ''}`)
  .sort()
  .join('|');

/** When this profile may change its skills again; null when it can now. */
function skillsLockedUntil(profile, days = env.SKILL_CHANGE_DAYS, now = Date.now()) {
  if (!(days > 0) || !profile?.skillsChangedAt) return null;
  const until = new Date(new Date(profile.skillsChangedAt).getTime() + days * SKILL_LOCK_DAY_MS);
  return until.getTime() > now ? until : null;
}

// The profile as the candidate gets it: plus when their skills open again and the rule's length.
const withSkillLock = (profile) => ({ ...profile, skillsLockedUntil: skillsLockedUntil(profile), skillChangeDays: env.SKILL_CHANGE_DAYS });

exports.getProfile = async (req, res) => {
  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { regNo: true, plan: true, planExpiresAt: true }
    });
    const pro = premiumState(user); // a timed Student Pro plan counts only until it ends
    res.json({
      ...withSkillLock(profile),
      regNo: user?.regNo || null,
      badges: profileBadges(profile, await getQuizSkills(), { hired: (await hiredProfileIds(prisma, [profile.id])).has(profile.id) }),
      plan: pro.premium ? 'PREMIUM' : 'FREE',
      planExpiresAt: pro.expiresAt
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching profile' });
  }
};

// Candidates cannot self-rate skills for which active MCQ tests exist (skillsWithMCQs).
// For those skills, the server controls the rating based on test performance (or defaults to 1).
// For untestable technical skills (no quiz in bank) and soft skills, candidates are allowed
// to self-rate from 1 to 10.
function reconcileSkills(incoming, existing, skillsWithMCQs = new Set()) {
  const byName = new Map((existing || []).map((s) => [String(s.name).toLowerCase(), s]));
  return (incoming || [])
    .filter((s) => s && s.name)
    .map((s) => {
      const canonicalName = String(s.name).toLowerCase();
      const prior = byName.get(canonicalName);
      const hasMcq = skillsWithMCQs.has(canonicalName);

      let rating;
      if (hasMcq) {
        // Skill with MCQ: Candidate cannot self-rate. Retain existing server test rating, or default to 1.
        rating = prior ? (prior.rating || 1) : 1;
      } else {
        // Untested technical skills or soft skills: candidate is allowed to self-rate (1-10)
        const incomingRating = parseInt(s.rating, 10);
        if (!isNaN(incomingRating) && incomingRating >= 1 && incomingRating <= 10) {
          rating = incomingRating;
        } else {
          rating = prior ? (prior.rating || 1) : 1;
        }
      }

      const skill = { name: prior ? prior.name : s.name, rating };
      const vr = prior ? prior.verifiedRating : undefined;
      if (vr !== undefined && vr !== null) skill.verifiedRating = vr;
      return skill;
    });
}
function sanitizeProjects(projects) {
  if (!Array.isArray(projects)) return projects;
  return projects.map(proj => {
    if (!proj || typeof proj !== 'object') return proj;
    let cleanSkills = [];
    if (Array.isArray(proj.skills)) {
      const seen = new Set();
      for (const skill of proj.skills) {
        if (typeof skill === 'string') {
          const trimmed = skill.trim();
          const lower = trimmed.toLowerCase();
          if (trimmed.length > 0 && !seen.has(lower)) {
            seen.add(lower);
            cleanSkills.push(trimmed);
          }
        }
      }
    }
    const cleanVideoUrl = typeof proj.videoUrl === 'string' && proj.videoUrl.trim().length > 0
      ? proj.videoUrl.trim()
      : null;
    return {
      ...proj,
      skills: cleanSkills,
      videoUrl: cleanVideoUrl
    };
  });
}
exports._sanitizeProjects = sanitizeProjects;

const certKey = (c) =>
  JSON.stringify([
    String(c?.title || '').trim(),
    String(c?.institutionName || c?.org || '').trim(),
    String(c?.certNumber || '').trim(),
    String(c?.startDate || '').trim(),
    String(c?.link || '').trim(),
    String(c?.attachment || '').trim()
  ]);

/**
 * Prevent client-side spoofing of institution certificate approvals. Preserves an
 * existing server decision when the certificate's evidence is unchanged; otherwise
 * sets PENDING and clears prior review fields.
 */
function sanitizeCertificates(certificates, existingCertificates = []) {
  if (!Array.isArray(certificates)) return certificates;
  const existingByKey = new Map();
  for (const prev of Array.isArray(existingCertificates) ? existingCertificates : []) {
    if (prev?.certType === 'institution') {
      existingByKey.set(certKey(prev), prev);
    }
  }

  return certificates.map((cert) => {
    if (!cert || cert.certType !== 'institution') {
      return {
        ...cert,
        certType: 'general',
        verificationStatus: undefined,
        verificationNote: undefined,
        verificationReviewedAt: undefined,
        verificationReviewedBy: undefined
      };
    }

    const prev = existingByKey.get(certKey(cert));
    const status = prev && ['PENDING', 'APPROVED', 'REJECTED'].includes(prev.verificationStatus)
      ? prev.verificationStatus
      : 'PENDING';

    return {
      ...cert,
      certType: 'institution',
      verificationStatus: status,
      verificationNote: prev && status === prev.verificationStatus ? (prev.verificationNote || '') : '',
      verificationReviewedAt: prev && status === prev.verificationStatus ? (prev.verificationReviewedAt || null) : null,
      verificationReviewedBy: prev && status === prev.verificationStatus ? (prev.verificationReviewedBy || '') : ''
    };
  });
}
exports._sanitizeCertificates = sanitizeCertificates;

exports.updateProfile = async (req, res) => {
  const { 
    name, 
    username,
    profilePic,
    resumeUrl, 
    skills,
    bio,
    nationality,
    gender,
    email,
    dob,
    phone,
    socialLinks,
    education,
    experience,
    certificates,
    projects,
    cocurricular,
    introVideoUrl,
    isOnboarded,
    preferredWorkModes,
    preferredWorkTypes,
    preferredLocations,
    openToAnyLocation,
    publicProfile
  } = req.body;
  try {
    const existingProfile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });

    if (username) {
      const usernameRegex = /^[a-zA-Z0-9_]{3,15}$/;
      if (!usernameRegex.test(username)) {
        return res.status(400).json({ error: 'Invalid username format. 3-15 characters, alphanumeric/underscores only.' });
      }

      const existingUsernameProfile = await prisma.profile.findFirst({
        where: {
          username: {
            equals: username,
            mode: 'insensitive'
          }
        }
      });

      if (existingUsernameProfile && existingUsernameProfile.userId !== req.user.id) {
        return res.status(400).json({ error: 'Username is already taken by another student.' });
      }
    }

    if (dob) {
      const birthDate = new Date(dob);
      if (!isNaN(birthDate.getTime())) {
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        if (age < 17) {
          return res.status(400).json({ error: 'You must be at least 17 years old to access this platform.' });
        }
      }
    }

    let skillsWithMCQs = new Set();
    if (skills) {
      skillsWithMCQs = await getQuizSkills();
    }

    // Declared skills change at most once every SKILL_CHANGE_DAYS. A new profile's first list is
    // free (it doesn't start the clock); skill tests change skills through submitSkillTest instead.
    let nextSkills;
    let skillsChangedAt;
    if (skills && existingProfile) {
      nextSkills = reconcileSkills(skills, existingProfile.skills, skillsWithMCQs);
      if (skillsKey(nextSkills) !== skillsKey(existingProfile.skills)) {
        const lockedUntil = skillsLockedUntil(existingProfile);
        if (lockedUntil) {
          const when = lockedUntil.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
          return res.status(429).json({
            error: `You can change your skills once every ${env.SKILL_CHANGE_DAYS} days. You can change them again on ${when}.`,
            skillsLockedUntil: lockedUntil
          });
        }
        const firstList = !existingProfile.skillsChangedAt && (existingProfile.skills || []).length === 0;
        if (!firstList) skillsChangedAt = new Date();
      }
    }

    let profile;
    if (existingProfile) {
      profile = await prisma.profile.update({
        where: { userId: req.user.id },
        data: {
          name,
          // Left out of the request → keep the saved username (an empty one clears it).
          username: username === undefined ? undefined : username || null,
          profilePic,
          resumeUrl,
          skills: nextSkills,
          skillsChangedAt,
          bio,
          nationality,
          gender,
          email,
          dob,
          phone,
          socialLinks,
          education,
          experience,
          certificates: certificates !== undefined ? sanitizeCertificates(certificates, existingProfile.certificates) : undefined,
          projects: projects !== undefined ? sanitizeProjects(projects) : undefined,
          cocurricular,
          introVideoUrl,
          isOnboarded: isOnboarded !== undefined ? isOnboarded : undefined,
          preferredWorkModes: preferredWorkModes !== undefined ? preferredWorkModes : undefined,
          preferredWorkTypes: preferredWorkTypes !== undefined ? preferredWorkTypes : undefined,
          preferredLocations: preferredLocations !== undefined ? preferredLocations : undefined,
          openToAnyLocation: openToAnyLocation !== undefined ? openToAnyLocation : undefined,
          publicProfile: typeof publicProfile === 'boolean' ? publicProfile : undefined
        }
      });
    } else {
      profile = await prisma.profile.create({
        data: {
          userId: req.user.id,
          name: name || 'Student',
          username: username ? username : null,
          profilePic,
          resumeUrl,
          skills: skills ? reconcileSkills(skills, [], skillsWithMCQs) : undefined,
          bio,
          nationality,
          gender,
          email,
          dob,
          phone,
          socialLinks,
          education,
          experience,
          certificates: certificates ? sanitizeCertificates(certificates, []) : [],
          projects: projects ? sanitizeProjects(projects) : [],
          cocurricular,
          introVideoUrl,
          isOnboarded: isOnboarded !== undefined ? isOnboarded : undefined
        }
      });
    }
    const [hired, account] = await Promise.all([
      hiredProfileIds(prisma, [profile.id]).then((ids) => ids.has(profile.id)),
      prisma.user.findUnique({ where: { id: req.user.id }, select: { regNo: true } })
    ]);
    res.json({
      ...withSkillLock(profile),
      regNo: account?.regNo || null,
      badges: profileBadges(profile, skills ? skillsWithMCQs : await getQuizSkills(), { hired })
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating profile' });
  }
};

// The candidate job list's shared part: open jobs (newest first, at most JOB_LIST_LIMIT) with
// only public company fields and no answer keys, cached for 30 s. Recruiter job writes clear it
// (invalidate('jobs:')); other server processes catch up within the 30 s.
const JOB_LIST_TTL_MS = 30 * 1000;
function openJobsForCandidates() {
  return cached('jobs:open', JOB_LIST_TTL_MS, async () => {
    const jobs = await prisma.job.findMany({
      where: { OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] },
      include: { company: true },
      orderBy: { createdAt: 'desc' },
      take: env.JOB_LIST_LIMIT
    });
    // When each recruiter last used the portal: a job's "Verified active" date (jobVerifiedAt).
    const recruiterIds = [...new Set(jobs.map((job) => job.company?.userId).filter(Boolean))];
    const recruiters = recruiterIds.length
      ? await prisma.user.findMany({ where: { id: { in: recruiterIds } }, select: { id: true, lastActiveAt: true } })
      : [];
    const lastActive = new Map(recruiters.map((user) => [user.id, user.lastActiveAt]));
    return jobs.map((job) => ({
      ...job,
      company: publicCompany(job.company),
      screeningQuestions: toCandidateQuestions(job.screeningQuestions),
      verifiedAt: jobVerifiedAt(job, lastActive.get(job.company?.userId))
    }));
  });
}

exports.getJobs = async (req, res) => {
  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // Open jobs are the same for every candidate: shared, briefly cached (openJobsForCandidates).
    // Only live jobs (not paused, closed or past their recruiter-chosen end date).
    const [openJobs, applications, skillsWithQuestionsSet] = await Promise.all([
      openJobsForCandidates(),
      prisma.application.findMany({ where: { studentId: profile.id } }),
      getQuizSkills()
    ]);
    const jobs = openJobs.filter((job) => isJobOpen(job));

    const studentSkills = buildStudentSkillMap(profile);

    const matchedJobs = jobs.map(job => {
      const missingRequirements = getMissingRequirements(job, studentSkills, skillsWithQuestionsSet);
      const requirementStatuses = getRequirementStatuses(job, studentSkills, skillsWithQuestionsSet);

      const applied = applications.some(app => app.jobId === job.id);
      const recommendation = calculateCandidateJobRecommendation(job, profile, studentSkills, applications);

      return {
        ...job,
        matched: missingRequirements.length === 0,
        missingRequirements,
        requirementStatuses,
        applied,
        recommendationScore: recommendation.recommendationScore,
        matchLabel: recommendation.matchLabel,
        matchBreakdown: recommendation.matchBreakdown
      };
    });

    // Default sort: Recommended Best Match desc, then newest
    matchedJobs.sort((a, b) => {
      if ((b.recommendationScore || 0) !== (a.recommendationScore || 0)) {
        return (b.recommendationScore || 0) - (a.recommendationScore || 0);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    res.json(matchedJobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching jobs' });
  }
};

exports.applyJob = async (req, res) => {
  const { jobId } = req.params;
  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const incompleteError = profileCompletionError(profile, 'applying to opportunities', { needsVideo: true });
    if (incompleteError) {
      return res.status(400).json({ error: incompleteError });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    if (!isJobOpen(job)) {
      return res.status(409).json({ error: 'This job is no longer accepting applications.' });
    }

    const skillsWithQuestionsSet = await getQuizSkills();

    const studentSkills = buildStudentSkillMap(profile);

    const [missing] = getMissingRequirements(job, studentSkills, skillsWithQuestionsSet);

    if (missing) {
      return res.status(400).json({
        error: missing.hasQuiz === false
          ? `Add ${missing.skillName} to your profile to apply to this job.`
          : 'You do not meet the minimum rating requirements for this job.'
      });
    }

    const existingApps = await prisma.application.findMany({
      where: { studentId: profile.id, jobId: job.id }
    });
    if (existingApps.length > 0) {
      return res.status(400).json({ error: 'You have already applied to this job.' });
    }

    const roundStatuses = (job.selectionProcess && job.selectionProcess.length > 0)
      ? job.selectionProcess.map(round => ({
          roundNumber: round.roundNumber,
          name: round.name,
          status: 'PENDING',
          feedback: ''
        }))
      : [
          { roundNumber: 1, name: 'Resume Screening', status: 'PENDING', feedback: '' }
        ];

    // Screening answers are checked per question type; MCQs are scored server-side.
    const screening = evaluateAnswers(job.screeningQuestions, (req.body || {}).answers);
    if (screening.error) {
      return res.status(400).json({ error: screening.error });
    }
    const evaluatedAnswers = screening.answers;

    const app = await prisma.application.create({
      data: {
        studentId: profile.id,
        jobId: job.id,
        status: 'APPLIED',
        roundStatuses,
        answers: evaluatedAnswers.length > 0 ? evaluatedAnswers : undefined
      }
    });

    res.status(201).json(app);
  } catch (err) {
    // The (jobId, studentId) unique rule caught a second application sent at the same moment.
    if (err?.code === 'P2002') return res.status(400).json({ error: 'You have already applied to this job.' });
    console.error(err);
    res.status(500).json({ error: 'Server error applying for job' });
  }
};

// DISABLED (Decision 1). This legacy endpoint trusted a client-supplied score to
// raise a rating — the exact hole Decision 1 forbids. Skill ratings can now only
// change via the server-scored flow: POST /student/tests/generate then
// POST /student/tests/submit (submitSkillTest). Kept as a hard 410 so any stale
// client fails loudly instead of silently getting a self-assigned rating.
exports.submitTest = async (req, res) => {
  return res.status(410).json({
    error: 'This endpoint is disabled. Take the assessment via /student/tests/generate and submit answers to /student/tests/submit; scoring is server-side.',
  });
};

// The retake wait and the tries per skill (2 tries, a 3rd after a full video): testTries.js.
const { MAX_TRIES, LEARN_URL, retakeAfter, skillKey, getTestTries } = require('./testTries');

exports.getTechnicalSkills = async (req, res) => {
  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const skills = profile.skills || [];
    if (skills.length === 0) {
      return res.json({ technicalSkills: [] });
    }

    const skillsWithMCQs = await getQuizSkills();

    // When each skill was last tested (newest attempt first).
    const attempts = await prisma.testAttempt.findMany({ where: { profileId: profile.id }, orderBy: { createdAt: 'desc' } });
    const testedAt = new Map();
    attempts.forEach(a => {
      const key = String(a.skillName || '').toLowerCase();
      if (!testedAt.has(key)) testedAt.set(key, a.createdAt);
    });
    // The wait and the tries per skill: 2, a 3rd after a full video, then learn.aligngrad.com.
    const tries = await getTestTries(req.user.id, skills.map(s => s?.name).filter(Boolean));

    // Filter skills locally using TECHNICAL_SKILLS Set
    const technicalSkills = skills
      .filter(s => s && s.name && TECHNICAL_SKILLS.has(s.name.toLowerCase()))
      .map(s => {
        const hasQuiz = skillsWithMCQs.has(s.name.toLowerCase());
        const tried = tries.get(skillKey(s.name)) || { state: 'open', triesUsed: 0, retakeAt: null };
        return {
          name: s.name,
          rating: s.rating,
          verifiedRating: s.verifiedRating || null,
          hasQuiz: hasQuiz,
          canTestNow: hasQuiz,
          autoVerifiedForNow: !hasQuiz,
          testedAt: testedAt.get(s.name.toLowerCase()) || null,
          retakeAt: tried.retakeAt, // can't be tested again before this
          retakeDays: env.SKILL_TEST_RETAKE_DAYS, // wait after starting a test (0 = none)
          tries: { state: tried.state, used: tried.triesUsed, max: MAX_TRIES }, // open | wait | needsVideo | learnMore
          learnUrl: LEARN_URL
        };
      });

    res.json({ technicalSkills });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error retrieving technical skills' });
  }
};

// Build a 10-question test STRICTLY from the pre-generated Question Bank (Phase 4).
// The selection engine draws ACTIVE questions spread across subtopics with a
// balanced difficulty mix and no repeats. No live/dynamic generation happens here.
//
// Returns three parallel arrays for the same 10 questions:
//   - questions: client-safe { id, question, options } only (id is a 1-based
//     ordinal, NOT the DB id — no internal identifier is exposed)
//   - answerKey: correct option index (0-3), stored only in the TestSession
//   - questionIds: DB Question ids, stored only in the TestSession, used to
//     attribute usage/outcome counters on serve and submit.
async function buildSkillTest(skillName, opts = {}) {
  const pool = await questionRepo.findActiveBySkill(skillName);
  const picked = selectQuestions(pool, { count: 10, seed: opts.seed });
  const shuffled = picked.map((q) => shuffleOptions(q.options || [], q.correctIndex));

  return {
    questions: picked.map((q, i) => ({ id: i + 1, question: q.question, options: shuffled[i].options })),
    answerKey: shuffled.map((q) => q.correctIndex),
    questionIds: picked.map((q) => q.id),
  };
}
exports._buildSkillTest = buildSkillTest;

// Options that only make sense where the author put them ("All of the above",
// "Both A and B") keep their place when a question's options are shuffled.
const PINNED_OPTION = /\b(all|none|both|neither) of the above\b|\bboth [a-d] and [a-d]\b/i;

/**
 * A fresh order of a question's options for one test, so the right answer can't be
 * guessed from its position (in the bank most right answers are option A or B).
 * Returns { options, correctIndex } with the key moved to the answer's new place.
 */
function shuffleOptions(options, correctIndex, randomInt = crypto.randomInt) {
  const free = options.map((_, i) => i).filter((i) => !PINNED_OPTION.test(String(options[i])));
  const order = [...free];
  for (let i = order.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  const source = options.map((_, i) => i); // new position -> original position
  free.forEach((slot, k) => {
    source[slot] = order[k];
  });
  return { options: source.map((i) => options[i]), correctIndex: source.indexOf(correctIndex) };
}
exports._shuffleOptions = shuffleOptions;

// Tests being scored right now (session ids), so a double click can't score twice.
const submitsInFlight = new Set();

exports.generateSkillTest = async (req, res) => {
  const { skillName } = req.body;
  if (!skillName) {
    return res.status(400).json({ error: 'skillName is required' });
  }

  try {
    // Skill tests need the General tab filled in (the "Your Tests" tab is locked in the UI
    // until 70% of the profile is done). The intro video is only needed to apply.
    const profile = await prisma.profile.findUnique({ where: { userId: req.user.id } });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    const incompleteError = profileCompletionError(profile, 'taking skill tests');
    if (incompleteError) {
      return res.status(403).json({ error: incompleteError });
    }

    // 2 tries per skill, SKILL_TEST_RETAKE_DAYS apart (counted from when a test was started), a 3rd
    // only after a full video of the skill's course watched since try 2, then learn.aligngrad.com.
    const { state, retakeAt } = (await getTestTries(req.user.id, [skillName])).get(skillKey(skillName));
    if (state === 'learnMore') {
      return res.status(403).json({ error: `You’ve used your ${skillName} tests. Learn more on learn.aligngrad.com.`, state, learnUrl: LEARN_URL });
    }
    if (state === 'needsVideo') {
      return res.status(403).json({ error: `Watch a ${skillName} video to unlock your last try.`, state, retakeAt });
    }
    if (state === 'wait') {
      const when = retakeAt.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
      return res.status(429).json({ error: `You took the ${skillName} test recently. You can take it again on ${when}.`, retakeAt });
    }

    const { questions, answerKey, questionIds } = await buildSkillTest(skillName);
    // Bank-only (Phase 4): if the bank cannot supply a full test, fail rather than
    // generate dynamically.
    if (questions.length < 10 || answerKey.some((i) => i < 0 || i > 3)) {
      console.warn('[assessment] insufficient bank questions', { skillName, available: questions.length });
      return res.status(502).json({ error: 'Not enough questions in the bank for this skill' });
    }

    // Store the answer key AND the served question ids server-side; neither is
    // ever sent to the client.
    const session = await testSessionRepo.create({
      userId: req.user.id,
      skillName,
      answerKey,
      questionIds,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
    });

    // A question is "served" now: atomically bump usageCount + lastUsed. Best-effort
    // — a tracking failure must not break the candidate's assessment.
    questionRepo.recordServed(questionIds).catch((e) => console.error('recordServed failed:', e.message));

    // Only client-safe fields leave the server: id (ordinal), question, options.
    console.log('[assessment] generated', { skillName, sessionId: session.id, served: questions.length });
    res.json({ sessionId: session.id, skillName, questions, retakeAt: retakeAfter(session.createdAt) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error generating skill test' });
  }
};

exports.submitSkillTest = async (req, res) => {
  const { sessionId, answers } = req.body;
  if (!sessionId || !Array.isArray(answers)) {
    return res.status(400).json({ error: 'sessionId and answers[] are required' });
  }
  if (submitsInFlight.has(sessionId)) {
    return res.status(409).json({ error: 'This test is already being scored.' });
  }
  submitsInFlight.add(sessionId);

  try {
    // Single-use, expiring, owned-by-caller session. Rejects fabricated,
    // replayed, or expired sessions — the client cannot self-assign a score.
    const session = await testSessionRepo.findValidForUser(sessionId, req.user.id);
    if (!session) {
      return res.status(400).json({ error: 'Invalid, expired, or already-used test session' });
    }

    // Every served question must be answered. Checked before the session is
    // burned, so the candidate can go back, finish the test and resubmit.
    const unanswered = countUnanswered(session.answerKey, answers);
    if (unanswered > 0) {
      const total = (session.answerKey || []).length;
      return res.status(400).json({
        error: `Please answer all ${total} questions before submitting (${unanswered} unanswered).`,
      });
    }

    // Server-side scoring against the stored answer key.
    const { correct, total, score, passed, rating } = scoreAnswers(session.answerKey, answers);

    // Classify every served question from the SERVER-SIDE key (frontend values are
    // never trusted). A missing answer or the -1 sentinel counts as a skip.
    const key = session.answerKey || [];
    const ids = session.questionIds || [];
    const correctIds = [], wrongIds = [], skipIds = [], results = [];
    for (let i = 0; i < key.length; i++) {
      const given = answers[i];
      const isSkip = given == null || Number(given) === -1;
      const isCorrect = !isSkip && Number(given) === key[i];
      results.push({ correct: isCorrect }); // per-question result only — no answer key exposed
      if (!ids[i]) continue; // legacy session without question ids → cannot attribute
      if (isSkip) skipIds.push(ids[i]);
      else if (isCorrect) correctIds.push(ids[i]);
      else wrongIds.push(ids[i]);
    }

    // Burn the session before mutating anything so it can never be replayed.
    await testSessionRepo.markUsed(session.id, { score, passed });

    // Right answers per subtopic, for the candidate's summary ("what to focus on").
    // Best-effort: without it the result still shows the score.
    const subtopicOf = new Map(
      (await questionRepo.findSubtopics(ids).catch((e) => {
        console.error('subtopic lookup failed:', e.message);
        return [];
      })).map((q) => [q.id, q.subtopic])
    );
    const byTopic = new Map();
    results.forEach((r, i) => {
      const name = subtopicOf.get(ids[i]);
      if (!name) return;
      const topic = byTopic.get(name) || { name, correct: 0, total: 0 };
      topic.total += 1;
      if (r.correct) topic.correct += 1;
      byTopic.set(name, topic);
    });

    // Atomically fold this attempt into the per-question counters. Best-effort:
    // a tracking failure must not fail the candidate's submission.
    questionRepo.recordOutcomes({ correctIds, wrongIds, skipIds })
      .catch((e) => console.error('recordOutcomes failed:', e.message));

    // Phase 5 analytics: append an immutable assessment-level record for future
    // reporting. Best-effort — never blocks or fails the submission. `startedAt`
    // is when the session (assessment) was created; `endedAt` is now.
    assessmentRepo.record({
      candidateId: req.user.id,
      skill: session.skillName,
      questionIds: ids,
      startedAt: session.createdAt || new Date(),
      endedAt: new Date(),
      totalQuestions: key.length,
      correctAnswers: correctIds.length,
      wrongAnswers: wrongIds.length,
      skippedQuestions: skipIds.length,
      finalScore: score,
      passed,
    }).catch((e) => console.error('assessment analytics record failed:', e.message));

    const profile = await prisma.profile.findUnique({ where: { userId: req.user.id } });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    await prisma.testAttempt.create({
      data: { profileId: profile.id, skillName: session.skillName, score, passed },
    });

    // Score evaluation:
    // 70% threshold required to earn verified rating (passed).
    // Regardless of passing, the candidate's current rating is updated to reflect their test score!
    let updatedSkills = [...(profile.skills || [])];
    const skillIdx = updatedSkills.findIndex(
      (s) => s.name.toLowerCase() === session.skillName.toLowerCase()
    );
    const newVerifiedRating = passed ? rating : null;

    if (skillIdx !== -1) {
      updatedSkills[skillIdx].rating = rating;
      updatedSkills[skillIdx].verifiedRating = newVerifiedRating;
    } else {
      updatedSkills.push({
        name: session.skillName,
        rating,
        verifiedRating: newVerifiedRating,
      });
    }

    await prisma.profile.update({
      where: { id: profile.id },
      data: { skills: updatedSkills },
    });

    console.log('[assessment] submitted', {
      skillName: session.skillName, candidateId: req.user.id, score, passed,
      correct: correctIds.length, wrong: wrongIds.length, skip: skipIds.length,
    });

    // Phase 4 integrity: never expose the answer key, explanations, or metadata.
    // `results` is only per-question correctness so the candidate sees their outcome.
    res.json({
      score,                 // percentage 0-100
      rating,                // 1-10 level (only applied to the profile when passed)
      correct,               // number of correctly answered questions
      total,                 // number of questions served
      passMark: passMark(total), // correct answers needed to pass (7 of 10)
      passed,
      skillName: session.skillName,
      results,               // [{ correct: boolean }] aligned to served question order
      topics: [...byTopic.values()], // [{ name, correct, total }] per subtopic served
      retakeAt: retakeAfter(session.createdAt), // this skill can't be tested again before this
      skills: updatedSkills,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error submitting skill test' });
  } finally {
    submitsInFlight.delete(sessionId);
  }
};

exports.saveIntroVideo = async (req, res) => {
  const { introVideoUrl } = req.body;
  try {
    // 1. Get the current profile to check for an existing video file
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // 2. If there is an old video URL and it's different from the new one, delete the old file
    if (profile.introVideoUrl && profile.introVideoUrl !== introVideoUrl) {
      try {
        await deleteS3ObjectFromUrl(profile.introVideoUrl, 'video file', [req.user.id, profile.id]);
      } catch (deleteErr) {
        console.error('Failed to parse and delete old video from S3:', deleteErr);
      }
    }

    // 3. Update the database
    const updatedProfile = await prisma.profile.update({
      where: { userId: req.user.id },
      data: { introVideoUrl }
    });

    res.json(updatedProfile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error saving intro video URL' });
  }
};

exports.requestVideoUploadUrl = async (req, res) => {
  const { fileName, contentType, category } = req.body;
  if (!fileName || !contentType) {
    return res.status(400).json({ error: 'fileName and contentType are required' });
  }

  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // Project walkthroughs get a larger size limit (see config/upload.config.js).
    const fileType = category === 'project' ? 'projectVideo' : 'video';
    // The browser posts the file straight to S3, then calls POST /upload/verify (uploads/directUpload.js).
    res.json(await startVideoUpload({ folderId: profile.id, fileType, fileName, contentType }));

  } catch (err) {
    if (err instanceof UploadProblem) return res.status(err.status).json({ error: err.message });
    console.error('Error generating S3 pre-signed upload URL for video:', err);
    res.status(500).json({ error: 'Failed to generate S3 pre-signed upload URL for video' });
  }
};

exports.checkUsername = async (req, res) => {
  const { username } = req.query;
  if (!username) {
    return res.status(400).json({ error: 'Username query parameter is required' });
  }

  const usernameRegex = /^[a-zA-Z0-9_]{3,15}$/;
  if (!usernameRegex.test(username)) {
    return res.status(400).json({ error: 'Invalid username format. 3-15 characters, alphanumeric/underscores only.' });
  }

  try {
    const existingProfile = await prisma.profile.findFirst({
      where: {
        username: {
          equals: username,
          mode: 'insensitive'
        }
      }
    });

    if (!existingProfile) {
      return res.json({ available: true });
    }

    if (existingProfile.userId === req.user.id) {
      return res.json({ available: true, isCurrent: true });
    }

    res.json({ available: false, reason: 'Username is already taken' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error checking username' });
  }
};

exports.getStudentApplications = async (req, res) => {
  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: req.user.id }
    });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const applications = await prisma.application.findMany({
      where: { studentId: profile.id }
    });

    const populatedApps = await Promise.all(applications.map(async app => {
      const job = app.job || await prisma.job.findUnique({
        where: { id: app.jobId }
      });
      if (!job) return null;
      const company = await prisma.company.findUnique({
        where: { id: job.companyId }
      });
      // The company's rejection reason and note stay with the company (sheet case 13).
      const { rejectReason, rejectNote, ...ownApp } = app;
      return {
        ...ownApp,
        answers: candidateAnswers(app.answers),
        job: {
          ...job,
          screeningQuestions: toCandidateQuestions(job.screeningQuestions),
          companyName: company?.name || job.companyName || '',
          company: publicCompany(company)
        }
      };
    }));

    // Filter out nulls if any job was deleted
    res.json(populatedApps.filter(Boolean));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching student applications' });
  }
};

// The shareable verified profile at /u/<username> (sheet case 9), only when the student turned it
// on. Public, so it carries name, photo, latest education, bio, badges, passed skills, projects,
// experience, and certificates / institution certificates. No contact, resume, or private notes.
exports.getPublicProfile = async (req, res) => {
  try {
    const username = String(req.params.username || '').trim();
    if (!/^[a-zA-Z0-9_]{3,15}$/.test(username)) return res.status(404).json({ error: 'This profile isn’t available.' });
    const profile = await prisma.profile.findFirst({ where: { username: { equals: username, mode: 'insensitive' } } });
    if (!profile || !profile.publicProfile) return res.status(404).json({ error: 'This profile isn’t available.' });
    const [quizSkills, hired] = await Promise.all([getQuizSkills(), hiredProfileIds(prisma, [profile.id])]);
    const education = (Array.isArray(profile.education) ? profile.education : [])
      .filter((edu) => edu && (edu.degree || edu.institute))
      .sort((a, b) => String(b.endDate || '').localeCompare(String(a.endDate || '')))[0] || null;
    const verifiedSkills = (Array.isArray(profile.skills) ? profile.skills : [])
      .filter((skill) => skill && skill.name && Number(skill.verifiedRating) > 0)
      .map((skill) => ({ name: skill.name, score: Number(skill.verifiedRating) }))
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    const projects = (Array.isArray(profile.projects) ? profile.projects : [])
      .filter((p) => p && p.title)
      .map((p) => ({
        title: p.title || '',
        role: p.role || '',
        startDate: p.startDate || '',
        endDate: p.endDate || '',
        currentlyWorking: Boolean(p.currentlyWorking),
        description: p.description || '',
        skills: Array.isArray(p.skills) ? p.skills.filter(Boolean) : [],
        codeUrl: p.codeUrl || '',
        hostedUrl: p.hostedUrl || ''
      }));
    const experience = (Array.isArray(profile.experience) ? profile.experience : [])
      .filter((e) => e && (e.designation || e.companyName))
      .map((e) => ({
        expType: e.expType || '',
        designation: e.designation || '',
        companyName: e.companyName || '',
        domain: e.domain || '',
        startDate: e.startDate || '',
        endDate: e.endDate || '',
        currentlyWorking: Boolean(e.currentlyWorking),
        location: e.location || '',
        description: e.description || ''
      }));
    const certificates = (Array.isArray(profile.certificates) ? profile.certificates : [])
      .filter((c) => c && c.title)
      .map((c) => ({
        title: c.title || '',
        org: c.org || '',
        certType: c.certType === 'institution' ? 'institution' : 'general',
        institutionName: c.institutionName || '',
        verificationStatus: c.certType === 'institution' ? (c.verificationStatus || 'PENDING') : null,
        startDate: c.startDate || '',
        certNumber: c.certNumber || '',
        link: c.link || '',
        description: c.description || ''
      }));
    res.json({
      name: profile.name || '',
      username: profile.username,
      profilePic: profile.profilePic || null,
      bio: profile.bio || '',
      education: education ? { degree: education.degree || '', institute: education.institute || '', endDate: education.endDate || '' } : null,
      badges: profileBadges(profile, quizSkills, { hired: hired.has(profile.id) }),
      verifiedSkills,
      projects,
      experience,
      certificates
    });
  } catch (err) {
    console.error('Error fetching public profile:', err);
    res.status(500).json({ error: 'Server error loading the profile' });
  }
};

exports.getPublicJobBrief = async (req, res) => {
  try {
    const { jobId } = req.params;
    if (!jobId || !/^[0-9a-fA-F]{24}$/.test(jobId)) {
      return res.status(404).json({ error: 'Job not found or expired' });
    }

    // Shared links can be opened by many people at once: the public view is cached for 30 s.
    const job = await cached(`jobs:brief:${jobId}`, JOB_LIST_TTL_MS, async () => {
      const row = await prisma.job.findUnique({ where: { id: jobId }, include: { company: true } });
      if (!row) return null;
      const recruiter = row.company?.userId
        ? await prisma.user.findUnique({ where: { id: row.company.userId }, select: { lastActiveAt: true } })
        : null;
      return {
        ...row,
        company: publicCompany(row.company),
        screeningQuestions: toCandidateQuestions(row.screeningQuestions),
        verifiedAt: jobVerifiedAt(row, recruiter?.lastActiveAt)
      };
    });

    // Only open jobs have a public page: paused, closed and ended ones answer "not found".
    if (!job || !isJobOpen(job)) {
      return res.status(404).json({ error: 'Job not found or expired' });
    }

    res.json(job);
  } catch (err) {
    console.error('Error fetching public job brief:', err);
    res.status(500).json({ error: 'Server error fetching job brief' });
  }
};

exports.getPartnerInstitutions = async (req, res) => {
  try {
    const institutions = await listPartnerInstitutions();
    res.json({ institutions });
  } catch (err) {
    console.error('Error fetching partner institutions:', err);
    res.json({ institutions: [] });
  }
};
