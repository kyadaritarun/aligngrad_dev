const { prisma } = require('../../infrastructure/database');
const { expiryFrom, isJobOpen } = require('../jobs/jobLifecycle.service');
const { deleteS3ObjectFromUrl } = require('../../services/fileCleanup.service');
const { buildRecruiterDemandProfile } = require('../skills/skillMatching.service');
const { searchCandidates: searchCandidateCards, candidateFacets } = require('./candidateSearch.service');
const { maskCandidateContact, redactCandidateContact } = require('./candidateContact');
const { profileBadges, hiredProfileIds } = require('../students/profileBadges');
const retestInvite = require('./retestInvite');
const env = require('../../config/env');
const { useProfileView, useProfileDownloads, lockedCandidates } = require('./profileAllowance');
const { candidatesCsv } = require('./candidateExport');
const { compareSkills, comparisonBars, latestEducation } = require('./candidateSearch.service');
const { toCandidateQuestions } = require('../jobs/screeningQuestions');
const { rankProjectsByRequirements } = require('../skills/projectRelevance.service');
const {
  VERIFICATION_STATUS,
  resolveVerificationStatus,
  withVerificationStatus
} = require('./companyVerification');
const {
  MAX_OFFICE_PHOTOS,
  getSubmissionProblems,
  buildJobQuota,
  isOwnUpload
} = require('./companyProfile');
const { getPublicUrl } = require('../../infrastructure/storage/s3');
const { randomUUID } = require('crypto');
const { normalizeQuestions } = require('../jobs/screeningQuestions');
const { offerForRole, formatInr } = require('../payments/plans');
const { summarizePool } = require('../jobs/eligiblePool');
const { cached, invalidate } = require('../../shared/cache/ttlCache');
const { getQuizSkills } = require('../skills/quizSkills');


// Job/internship posts made so far (gigs excluded). Stored on the company and only ever counted
// up (see postJob), so closing, slimming or deleting a job never gives a credit back.
const usedJobCredits = (company) => company.jobsPosted ?? 0;

// Profile ids of candidates who applied to one of this company's jobs: only for them are contact
// details shown to the recruiter (ISSUES A3).
async function applicantProfileIdsFor(companyId) {
  if (!companyId) return new Set();
  const jobs = await prisma.job.findMany({ where: { companyId }, select: { id: true } });
  if (jobs.length === 0) return new Set();
  const applications = await prisma.application.findMany({
    where: { jobId: { in: jobs.map((job) => job.id) } },
    select: { studentId: true }
  });
  return new Set(applications.map((application) => application.studentId));
}

// Company fields only the company's own account may see (verification paperwork, the official
// email and review notes). Anyone else gets the rest (ISSUES S2, G3).
const PRIVATE_COMPANY_FIELDS = [
  'verificationDocs', 'docUrl', 'verificationNote', 'verificationReviewedBy',
  'verificationReviewedAt', 'verificationSubmittedAt', 'officialEmail'
];
const withoutFields = (row, fields) => Object.fromEntries(Object.entries(row).filter(([key]) => !fields.includes(key)));
// Job and gig rows for other people: the screening questions without their answer keys.
const withCandidateQuestions = (row) => ({ ...row, screeningQuestions: toCandidateQuestions(row.screeningQuestions) });

exports.getCompany = async (req, res) => {
  try {
    let company = await prisma.company.findFirst({
      where: { OR: [{ userId: req.user.id }, { id: req.user.id }] }
    });
    if (!company) {
      const defaultName = req.user.name || (req.user.email ? req.user.email.split('@')[0] : 'Recruiter Company');
      try {
        company = await prisma.company.create({
          data: {
            userId: req.user.id,
            name: defaultName,
            website: '',
            verified: false,
            verificationStatus: VERIFICATION_STATUS.NOT_SUBMITTED
          }
        });
      } catch (createErr) {
        company = {
          userId: req.user.id,
          name: defaultName,
          website: '',
          verified: false,
          verificationStatus: VERIFICATION_STATUS.NOT_SUBMITTED
        };
      }
    }
    const usedJobs = usedJobCredits(company);
    res.json({
      ...withVerificationStatus(company),
      jobQuota: buildJobQuota(company.jobPostingQuota, usedJobs)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching company' });
  }
};

exports.updateCompany = async (req, res) => {
  try {
    const existingCompany = await prisma.company.findUnique({
      where: { userId: req.user.id }
    });
    if (!existingCompany) {
      return res.status(404).json({ error: 'Company not found' });
    }

    const status = resolveVerificationStatus(existingCompany);
    if (status === VERIFICATION_STATUS.PENDING || status === VERIFICATION_STATUS.APPROVED) {
      return res.status(409).json({
        error: status === VERIFICATION_STATUS.PENDING
          ? 'Your company profile is under admin review and cannot be edited right now.'
          : 'Your company profile has been approved and is locked.',
        verificationStatus: status
      });
    }

    if (req.body.logoUrl && existingCompany.logoUrl && existingCompany.logoUrl !== req.body.logoUrl) {
      try {
        await deleteS3ObjectFromUrl(existingCompany.logoUrl, 'company logo', [req.user.id, existingCompany.id]);
      } catch (deleteErr) {
        console.error('Failed to delete old company logo from S3:', deleteErr);
      }
    }

    const updated = await prisma.company.update({
      where: { userId: req.user.id },
      data: req.body
    });
    res.json(withVerificationStatus(updated));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating company profile' });
  }
};

// Office showcase gallery. Unlike the rest of the profile it stays editable
// while the company is under review or approved: photos are not part of verification.
exports.updateCompanyPhotos = async (req, res) => {
  try {
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    if (!company) {
      return res.status(404).json({ error: 'Company not found' });
    }

    const current = Array.isArray(company.photos) ? company.photos : [];
    const photos = [...new Set(req.body.photos)];
    const added = photos.filter((url) => !current.includes(url));
    if (added.length > 0 && photos.length > MAX_OFFICE_PHOTOS) {
      return res.status(400).json({ error: `You can add up to ${MAX_OFFICE_PHOTOS} office photos.` });
    }

    // New photos must be files this recruiter uploaded through /upload, so a
    // later removal can never delete someone else's object.
    const ownPrefixes = [getPublicUrl(`docs/${req.user.id}/`), getPublicUrl(`images/${req.user.id}/`)];
    if (added.some((url) => !isOwnUpload(url, ownPrefixes))) {
      return res.status(400).json({ error: 'Photos must be uploaded from this page.' });
    }

    const updated = await prisma.company.update({
      where: { userId: req.user.id },
      data: { photos }
    });

    const removed = current.filter((url) => !photos.includes(url) && isOwnUpload(url, ownPrefixes));
    for (const url of removed) {
      try {
        await deleteS3ObjectFromUrl(url, 'company office photo', [req.user.id, company.id]);
      } catch (deleteErr) {
        console.error('Failed to delete removed office photo from S3:', deleteErr);
      }
    }

    res.json({ photos: updated.photos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating office photos' });
  }
};

exports.getCompanyById = async (req, res) => {
  const { companyId } = req.params;
  try {
    const company = await prisma.company.findUnique({
      where: { id: companyId }
    });
    if (!company) {
      return res.status(404).json({ error: 'Company not found' });
    }

    // Calculate statistics dynamically:
    // 1. Total Jobs Posted (excluding Gigs)
    const totalJobs = await prisma.job.count({
      where: {
        companyId,
        OR: [
          { opportunityType: null },
          { opportunityType: { not: 'GIG' } }
        ]
      }
    });

    // 2. Total Gigs Posted
    const totalGigs = await prisma.gig.count({
      where: { ownerId: company.userId }
    });

    // 3. Active Openings (jobs past their end date stay in the table now, so leave them out)
    const activeJobs = await prisma.job.count({
      where: {
        companyId,
        expiresAt: { gt: new Date() },
        OR: [
          { opportunityType: null },
          { opportunityType: { not: 'GIG' } }
        ]
      }
    });
    const openGigs = await prisma.gig.count({
      where: {
        ownerId: company.userId,
        status: 'OPEN'
      }
    });
    const activeOpenings = activeJobs + openGigs;

    // 4. Average Company Rating (from completed gig reviews)
    const feedbacks = await prisma.gigReview.findMany({
      where: { revieweeId: company.userId }
    });
    let averageRating = 0;
    if (feedbacks.length > 0) {
      const sum = feedbacks.reduce((acc, curr) => acc + curr.rating, 0);
      averageRating = Number((sum / feedbacks.length).toFixed(1));
    } else {
      averageRating = 5.0; // Default baseline rating for unrated companies
    }

    // 5. Fetch recent opportunities currently posted by this company
    const companyJobs = await prisma.job.findMany({
      where: {
        companyId,
        OR: [
          { opportunityType: null },
          { opportunityType: { not: 'GIG' } }
        ]
      },
      orderBy: { createdAt: 'desc' }
    });

    const companyGigs = await prisma.gig.findMany({
      where: {
        ownerId: company.userId,
        status: 'OPEN'
      },
      orderBy: { createdAt: 'desc' }
    });

    const quota = company.jobPostingQuota ?? 1;
    const remainingJobs = Math.max(0, quota - totalJobs);
    const isOwner = Boolean(req.user) && req.user.id === company.userId;

    res.json({
      ...(isOwner ? company : withoutFields(company, PRIVATE_COMPANY_FIELDS)),
      jobPostingQuota: quota,
      stats: {
        totalJobs,
        totalGigs,
        activeOpenings,
        averageRating,
        jobPostingQuota: quota,
        remainingJobs
      },
      opportunities: {
        jobs: isOwner ? companyJobs : companyJobs.map(withCandidateQuestions),
        gigs: isOwner ? companyGigs : companyGigs.map(withCandidateQuestions)
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error retrieving company profile' });
  }
};

exports.verifyCompany = async (req, res) => {
  const { docUrl, verificationDocs } = req.body;
  const primaryDocUrl = docUrl || (verificationDocs && verificationDocs[0] ? verificationDocs[0].docUrl : null);
  if (!primaryDocUrl && (!verificationDocs || verificationDocs.length === 0)) {
    return res.status(400).json({ error: 'Please provide document URL or verification documents' });
  }

  try {
    const existingCompany = await prisma.company.findUnique({
      where: { userId: req.user.id }
    });
    if (!existingCompany) {
      return res.status(404).json({ error: 'Company profile not found' });
    }

    const currentStatus = resolveVerificationStatus(existingCompany);
    if (currentStatus === VERIFICATION_STATUS.PENDING || currentStatus === VERIFICATION_STATUS.APPROVED) {
      return res.status(409).json({
        error: currentStatus === VERIFICATION_STATUS.PENDING
          ? 'Your verification documents are already under admin review.'
          : 'Your company is already verified.',
        verificationStatus: currentStatus
      });
    }

    // The saved profile and the submitted documents must be complete before an
    // admin is asked to review them (the UI checks this too; this is the authority).
    const problems = getSubmissionProblems(existingCompany, verificationDocs);
    if (problems.length > 0) {
      return res.status(400).json({ error: problems[0], problems });
    }

    if (existingCompany.docUrl && primaryDocUrl && existingCompany.docUrl !== primaryDocUrl) {
      try {
        await deleteS3ObjectFromUrl(existingCompany.docUrl, 'company verification document', [req.user.id, existingCompany.id]);
      } catch (deleteErr) {
        console.error('Failed to delete old company doc from S3:', deleteErr);
      }
    }

    // Verification is granted only by an administrator (admin_ws); submitting
    // documents queues the company for review.
    const updateData = {
      verified: false,
      verificationStatus: VERIFICATION_STATUS.PENDING,
      verificationSubmittedAt: new Date(),
      verificationNote: null,
      verificationReviewedAt: null,
      verificationReviewedBy: null
    };
    if (primaryDocUrl) {
      updateData.docUrl = primaryDocUrl;
    }
    if (Array.isArray(verificationDocs) && verificationDocs.length > 0) {
      updateData.verificationDocs = verificationDocs;
    }

    const company = await prisma.company.update({
      where: { userId: req.user.id },
      data: updateData
    });
    res.json(withVerificationStatus(company));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during verification' });
  }
};

exports.postJob = async (req, res) => {
  const { 
    title, 
    description, 
    opportunityType,
    workMode,
    requirements,
    companyName,
    officialWebsite,
    preferredEducation,
    desiredExperience,
    designation,
    stipendPartTime,
    stipendFullTime,
    duration,
    roleResponsibilities,
    location,
    locationUrl,
    activeDays,
    joiningMonth,
    openings,
    selectionProcess,
    screeningQuestions,
    showSalary
  } = req.body;

  if (!title || !description || !requirements) {
    return res.status(400).json({ error: 'Please provide title, description, and requirements' });
  }

  try {
    const company = await prisma.company.findUnique({
      where: { userId: req.user.id }
    });
    if (!company) {
      return res.status(404).json({ error: 'Company profile not found' });
    }

    // Job quota (1 free job, +5 for each purchased pack). Each job/internship uses one credit for
    // good; gigs posted here use none but still need a credit left, as before.
    const quota = company.jobPostingQuota ?? 1;
    const pack = await offerForRole('RECRUITER'); // the package for sale now (admin-edited, sheet case 18)
    const limitReached = (used) => res.status(403).json({
      error: `Job posting limit reached (${used}/${quota} jobs posted).${pack?.jobCredits ? ` Please buy ${pack.jobCredits} more job credits for ${formatInr(pack.amount)} to continue posting.` : ' Please buy more job credits to continue posting.'}`,
      code: 'UPGRADE_REQUIRED',
      quota,
      currentJobsCount: used
    });
    if (usedJobCredits(company) >= quota) {
      return limitReached(usedJobCredits(company));
    }

    const usesCredit = (opportunityType || 'JOB') !== 'GIG';
    const days = activeDays ? parseInt(activeDays, 10) : 30;
    const postedAt = new Date();
    const createJob = (client) => client.job.create({
      data: {
        companyId: company.id,
        opportunityType: opportunityType || "JOB",
        workMode: workMode || "Work from office",
        title,
        description,
        companyName,
        officialWebsite,
        preferredEducation,
        desiredExperience,
        designation,
        stipendPartTime,
        stipendFullTime,
        duration,
        roleResponsibilities,
        location,
        locationUrl,
        activeDays: days,
        createdAt: postedAt,
        expiresAt: expiryFrom(postedAt, days),
        joiningMonth: joiningMonth || 'Immediate',
        openings: openings ? parseInt(openings, 10) : null,
        showSalary: showSalary !== undefined ? Boolean(showSalary) : true,
        selectionProcess: selectionProcess || undefined,
        screeningQuestions: screeningQuestions !== undefined
          ? normalizeQuestions(screeningQuestions, randomUUID)
          : undefined,
        requirements
      }
    });

    let job;
    if (usesCredit) {
      // Claim the credit and create the job together. The claim only succeeds while a credit is
      // left, so two posts at the same moment can't both use the last one.
      job = await prisma.$transaction(async (tx) => {
        const claim = await tx.company.updateMany({
          where: { id: company.id, jobsPosted: { lt: quota } },
          data: { jobsPosted: { increment: 1 } }
        });
        return claim.count === 1 ? createJob(tx) : null;
      });
      if (!job) return limitReached(quota);
    } else {
      job = await createJob(prisma);
    }

    invalidate('jobs:'); // candidates' cached job list (student.controller openJobsForCandidates)
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error posting job' });
  }
};

// Post-a-job sidebar: how many candidates meet the draft's skill bars today, which
// bars actually gate applying, and which single one-point relaxation adds the most.
// Every candidate's skills, read once a minute instead of on each draft change (the form asks
// as the recruiter edits bars). A count up to a minute old is fine for this sidebar.
const CANDIDATE_SKILLS_TTL_MS = 60 * 1000;
const candidateSkills = () => cached('profiles:skills', CANDIDATE_SKILLS_TTL_MS, () => prisma.profile.findMany({ select: { skills: true } }));

exports.getEligibleCandidateCount = async (req, res) => {
  try {
    const [profiles, quizSkills] = await Promise.all([candidateSkills(), getQuizSkills()]);
    res.json(summarizePool(req.body.requirements, profiles, quizSkills, { forGig: req.body.forGig === true }));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error counting matching candidates' });
  }
};

exports.getCompanyJobs = async (req, res) => {
  try {
    const company = await prisma.company.findUnique({
      where: { userId: req.user.id }
    });
    if (!company) {
      return res.status(404).json({ error: 'Company profile not found' });
    }

    const jobs = await prisma.job.findMany({
      where: { companyId: company.id }
    });
    const quizSkills = await getQuizSkills(); // for each applicant's profile badges

    const jobsWithApps = await Promise.all(jobs.map(async job => {
      const applications = await prisma.application.findMany({
        where: { jobId: job.id }
      });

      const populatedApps = await Promise.all(applications.map(async app => {
        const studentProfile = await prisma.profile.findUnique({
          where: { id: app.studentId }
        });
        let studentWithRankedProjects = studentProfile;
        if (studentProfile && Array.isArray(studentProfile.projects) && studentProfile.projects.length > 0) {
          studentWithRankedProjects = {
            ...studentProfile,
            projects: rankProjectsByRequirements(studentProfile.projects, job.requirements || [])
          };
        }
        return {
          ...app,
          // Phone and email masked: the eye on the page reveals them (revealCandidateContact).
          student: studentWithRankedProjects
            ? { ...hideResumeLink(maskCandidateContact(studentWithRankedProjects)), badges: profileBadges(studentWithRankedProjects, quizSkills) }
            : studentWithRankedProjects
        };
      }));

      return {
        ...job,
        applications: populatedApps
      };
    }));

    // "Hired on AlignGrad" for each applicant, in one query for the whole list.
    const hired = await hiredProfileIds(prisma, jobsWithApps.flatMap((job) => job.applications.map((app) => app.student?.id)));
    for (const job of jobsWithApps) {
      for (const app of job.applications) {
        if (app.student?.badges) app.student.badges.hiredOnAlignGrad = hired.has(app.student.id);
      }
    }

    // When each applicant last used AlignGrad, in one query for the whole list.
    const applicantUserIds = [...new Set(jobsWithApps.flatMap((job) => job.applications.map((app) => app.student?.userId)).filter(Boolean))];
    if (applicantUserIds.length > 0) {
      const accounts = await prisma.user.findMany({ where: { id: { in: applicantUserIds } }, select: { id: true, lastActiveAt: true } });
      const lastActive = new Map(accounts.map((account) => [account.id, account.lastActiveAt || null]));
      for (const job of jobsWithApps) {
        for (const app of job.applications) {
          if (app.student) app.student.lastActiveAt = lastActive.get(app.student.userId) || null;
        }
      }
    }

    jobsWithApps.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(jobsWithApps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching company jobs' });
  }
};

// Candidates for the recruiter's Candidates page, dashboard and gig workspace: one page of
// cards from the database (candidateSearch.service.js), never the whole pool. Contact details
// are not on cards; GET /recruiter/candidates/:id gives them only for the company's applicants.
exports.searchCandidates = async (req, res) => {
  try {
    const body = req.body;
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    const [jobs, applicantIds, quizSkills] = await Promise.all([
      company ? prisma.job.findMany({ where: { companyId: company.id } }) : [],
      body.excludeApplicants ? applicantProfileIdsFor(company?.id) : null,
      getQuizSkills()
    ]);
    let job = null;
    if (body.compareJobId) {
      job = jobs.find((item) => item.id === body.compareJobId) || null;
      if (!job) return res.status(404).json({ error: 'That job isn’t one of yours.' });
    }
    // "Recommended": ranked by the skills this company's live jobs and internships ask for.
    const demand = buildRecruiterDemandProfile(jobs.filter((item) => item.opportunityType !== 'GIG' && isJobOpen(item)));
    const result = await searchCandidateCards({
      filters: body,
      page: body.page,
      pageSize: body.pageSize,
      demand,
      job,
      quizSkills,
      ids: body.ids || null,
      excludeProfileIds: applicantIds ? [...applicantIds] : null,
      countTotal: body.countTotal
    });
    // Cards the plan can't open in full or download any more show as locked (sheet case 16).
    const locked = await lockedCandidates(prisma, company, result.items, () => ownCandidateCheck(company, req.user.id));
    result.items = result.items.map((item) => ({
      ...hideResumeLink(item),
      profileLocked: locked.profiles.has(item.id),
      resumeLocked: locked.profiles.has(item.id) || locked.resumes.has(item.id)
    }));
    // Who on this page was already invited to retest for the compared job (sheet case 8).
    if (job && result.items.length > 0) {
      const invites = await prisma.retestInvite.findMany({ where: { jobId: job.id, profileId: { in: result.items.map((item) => item.id) } } });
      const invitedAt = new Map(invites.map((invite) => [invite.profileId, invite.createdAt]));
      result.items = result.items.map((item) => ({ ...item, retestInvitedAt: invitedAt.get(item.id) || null }));
    }
    res.json({
      ...result,
      page: body.page,
      pageSize: body.pageSize,
      hasMore: result.total === null ? result.items.length === body.pageSize : body.page * body.pageSize < result.total,
      recommended: demand.skillList.length > 0,
      demand: { totalActiveJobs: demand.totalActiveJobs }
    });
  } catch (err) {
    console.error('[candidates] search failed:', err);
    res.status(500).json({ error: 'Server error searching candidates' });
  }
};

// Filter menus for the Candidates page (skills with counts, colleges, degrees, years, total).
exports.getCandidateFacets = async (req, res) => {
  try {
    res.json(await candidateFacets());
  } catch (err) {
    console.error('[candidates] facets failed:', err);
    res.status(500).json({ error: 'Server error loading candidate filters' });
  }
};

// One candidate's full profile (by profile id or user id). Contact details only when the
// candidate applied to one of this company's jobs (ISSUES A3).
// The candidate's resume link stays on the server: recruiters get it from POST
// /recruiter/candidates/:id/resume, which counts it against the plan's downloads (sheet case 16).
const hideResumeLink = (profile) =>
  profile ? { ...profile, resumeUrl: undefined, hasResumeLink: Boolean(String(profile.resumeUrl || '').trim()) } : profile;

// The part of a profile a recruiter sees once the plan's profile views are used up (sheet case 16):
// who the candidate is, the start of their summary, their latest education and skills. The rest
// (experience, projects, certificates, activities, video, links, contact, resume) stays here.
const PREVIEW_BIO_CHARS = 220;
function limitedProfile(profile) {
  const bio = String(profile.bio || '').trim();
  return {
    id: profile.id,
    userId: profile.userId,
    name: profile.name,
    username: profile.username,
    profilePic: profile.profilePic,
    bio: bio.length > PREVIEW_BIO_CHARS ? `${bio.slice(0, PREVIEW_BIO_CHARS).trimEnd()}…` : bio,
    skills: Array.isArray(profile.skills) ? profile.skills : [],
    education: latestEducation(profile.education),
    preferredWorkModes: profile.preferredWorkModes || [],
    preferredWorkTypes: profile.preferredWorkTypes || [],
    preferredLocations: profile.preferredLocations || [],
    openToAnyLocation: profile.openToAnyLocation === true,
    limited: true,
    resumeLocked: true,
    hasResumeLink: false
  };
}

// A check for the company's own candidates (applied to one of its jobs, or pitched for one of the
// recruiter's gigs): those are always free to open and download.
async function ownCandidateCheck(company, userId) {
  const [applicants, gigs] = await Promise.all([applicantProfileIdsFor(company.id), prisma.gig.findMany({ where: { ownerId: userId } })]);
  const pitched = new Set(gigs.length
    ? (await prisma.gigApplicant.findMany({ where: { gigId: { in: gigs.map((gig) => gig.id) } } })).map((pitch) => pitch.candidateId)
    : []);
  return (candidate) => applicants.has(candidate.id) || pitched.has(candidate.id) || pitched.has(candidate.userId);
}

// Candidates who pitched for one of this recruiter's gigs: free to open, like job applicants.
async function pitchedForMyGig(userId, profile) {
  const gigs = await prisma.gig.findMany({ where: { ownerId: userId } });
  if (gigs.length === 0) return false;
  const pitches = await prisma.gigApplicant.findMany({
    where: { gigId: { in: gigs.map((gig) => gig.id) }, candidateId: { in: [profile.userId, profile.id].filter(Boolean) } }
  });
  return pitches.length > 0;
}

exports.getCandidateDetail = async (req, res) => {
  try {
    const { candidateId } = req.params;
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    const [profile, applicantIds] = await Promise.all([
      prisma.profile.findFirst({ where: { OR: [{ id: candidateId }, { userId: candidateId }] } }),
      applicantProfileIdsFor(company?.id)
    ]);
    if (!profile) return res.status(404).json({ error: 'Candidate not found' });
    // Opening someone who didn't apply uses one of the company's profile views (sheet case 16).
    // Once they're used up, the recruiter gets the top half of the profile (limitedProfile).
    const own = !company || applicantIds.has(profile.id) || (await pitchedForMyGig(req.user.id, profile));
    let shown;
    if (own) {
      shown = hideResumeLink(redactCandidateContact(profile, applicantIds));
    } else {
      const view = await useProfileView(prisma, company, profile.id);
      if (view.ok) {
        const locked = await lockedCandidates(prisma, company, [profile], async () => () => false);
        shown = { ...hideResumeLink(redactCandidateContact(profile, applicantIds)), resumeLocked: locked.resumes.has(profile.id) };
      } else {
        shown = limitedProfile(profile);
      }
    }
    const account = await prisma.user.findUnique({ where: { id: profile.userId }, select: { lastActiveAt: true } });
    res.json({
      ...shown,
      badges: profileBadges(profile, await getQuizSkills(), { hired: (await hiredProfileIds(prisma, [profile.id])).has(profile.id) }),
      lastActiveAt: account?.lastActiveAt || null // when the candidate last used AlignGrad
    });
  } catch (err) {
    console.error('[candidates] detail failed:', err);
    res.status(500).json({ error: 'Server error loading the candidate' });
  }
};

// The candidate's last skill test for each skill they've tested, newest first, for the
// recruiter's profile drawer: { tests: [{ skillName, score (0-100, of 10 questions), passed, testedAt }] }.
// Only results: questions and answers never leave the server. :candidateId is a Profile or User id.
// The eye next to an applicant's masked phone and email: returns the real ones and records the
// look (ContactReveal) for the admin portal. Only for candidates who applied to one of this
// company's jobs; body.jobId (optional) names the job being viewed, else the latest application.
exports.revealCandidateContact = async (req, res) => {
  try {
    const { candidateId } = req.params;
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    if (!company) return res.status(404).json({ error: 'Company profile not found' });
    const profile = await prisma.profile.findFirst({ where: { OR: [{ id: candidateId }, { userId: candidateId }] } });
    if (!profile) return res.status(404).json({ error: 'Candidate not found' });

    const jobs = await prisma.job.findMany({ where: { companyId: company.id }, select: { id: true } });
    const applications = jobs.length
      ? await prisma.application.findMany({ where: { studentId: profile.id, jobId: { in: jobs.map((job) => job.id) } } })
      : [];
    if (applications.length === 0) {
      return res.status(403).json({ error: 'Contact details show once the candidate applies to one of your jobs.' });
    }
    const latest = [...applications].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
    const application = applications.find((app) => app.jobId === req.body?.jobId) || latest;

    await prisma.contactReveal.create({
      data: {
        companyId: company.id,
        recruiterId: req.user.id,
        profileId: profile.id,
        jobId: application.jobId,
        appliedAt: application.createdAt || null
      }
    });
    res.json({ phone: profile.phone || '', email: profile.email || '' });
  } catch (err) {
    console.error('[candidates] contact reveal failed:', err);
    res.status(500).json({ error: 'Server error showing the contact details' });
  }
};

// "Download in Excel" (sheet case 16): up to EXPORT_MAX candidates matching the Candidates page's
// filters, as a CSV without contact details. Each candidate exported for the first time uses one of
// the company's profile downloads.
const EXPORT_MAX = 500;
exports.exportCandidates = async (req, res) => {
  try {
    const body = req.body;
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    if (!company) return res.status(404).json({ error: 'Company profile not found' });
    const [jobs, applicantIds, quizSkills] = await Promise.all([
      prisma.job.findMany({ where: { companyId: company.id } }),
      body.excludeApplicants ? applicantProfileIdsFor(company.id) : null,
      getQuizSkills()
    ]);
    const job = body.compareJobId ? jobs.find((item) => item.id === body.compareJobId) || null : null;
    if (body.compareJobId && !job) return res.status(404).json({ error: 'That job isn’t one of yours.' });
    const demand = buildRecruiterDemandProfile(jobs.filter((item) => item.opportunityType !== 'GIG' && isJobOpen(item)));
    const result = await searchCandidateCards({
      filters: body, page: 1, pageSize: EXPORT_MAX, demand, job, quizSkills,
      ids: body.ids || null, excludeProfileIds: applicantIds ? [...applicantIds] : null, countTotal: false
    });
    const ids = result.items.map((item) => item.id);
    if (ids.length === 0) return res.status(400).json({ error: 'No candidates match these filters, so there’s nothing to download.' });

    // The company's own applicants (job applicants and gig pitchers) don't use downloads.
    const isOwn = await ownCandidateCheck(company, req.user.id);
    const counted = result.items.filter((item) => !isOwn(item)).map((item) => item.id);
    const allowed = await useProfileDownloads(prisma, company, counted);
    if (!allowed.ok) {
      return res.status(403).json({
        error: `This download has ${allowed.newCount} candidates you haven’t downloaded before, and your plan has ${allowed.remaining} downloads left. Narrow the filters or buy a package.`,
        code: 'PROFILE_DOWNLOAD_LIMIT'
      });
    }
    const profiles = await prisma.profile.findMany({ where: { id: { in: ids } } });
    const byId = new Map(profiles.map((profile) => [profile.id, profile]));
    const base = env.CANDIDATE_PORTAL_URL || env.CLIENT_URL || '';
    const csv = candidatesCsv(ids.map((id) => byId.get(id)).filter(Boolean), { publicBase: base.replace(/\/+$/, '') });
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="aligngrad-candidates-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.send(csv);
  } catch (err) {
    console.error('[candidates] export failed:', err);
    res.status(500).json({ error: 'Server error preparing the download' });
  }
};

// The candidate's resume (sheet case 16): their resume link, or an empty one when the page should
// build the PDF from the profile. A candidate who didn't apply to this company uses one of the
// plan's profile downloads the first time; the company's own applicants are free.
exports.getCandidateResume = async (req, res) => {
  try {
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    if (!company) return res.status(404).json({ error: 'Company profile not found' });
    const { candidateId } = req.params;
    const profile = await prisma.profile.findFirst({ where: { OR: [{ id: candidateId }, { userId: candidateId }] } });
    if (!profile) return res.status(404).json({ error: 'Candidate not found' });
    const ownApplicant = (await applicantProfileIdsFor(company.id)).has(profile.id) || (await pitchedForMyGig(req.user.id, profile));
    if (!ownApplicant) {
      // The PDF is built from the full profile, so a profile the plan can't open can't be downloaded.
      const locked = await lockedCandidates(prisma, company, [profile], async () => () => false);
      if (locked.profiles.has(profile.id)) {
        return res.status(403).json({
          error: 'You’ve used all the profile views your plan includes. Buy a package to open this candidate’s profile and resume.',
          code: 'PROFILE_VIEW_LIMIT'
        });
      }
      const used = await useProfileDownloads(prisma, company, [profile.id]);
      if (!used.ok) {
        return res.status(403).json({
          error: 'You’ve used all the profile downloads your plan includes. Buy a package to download more resumes.',
          code: 'PROFILE_DOWNLOAD_LIMIT'
        });
      }
    }
    res.json({ resumeUrl: String(profile.resumeUrl || '').trim() });
  } catch (err) {
    console.error('[candidates] resume failed:', err);
    res.status(500).json({ error: 'Server error opening the resume' });
  }
};

// "Invite to retest" (sheet case 8): emails a candidate who is one point short of one of the job's
// bars (and meets the rest) to retake that skill's test. The recruiter never sees their address.
// Once per job and candidate.
exports.inviteToRetest = async (req, res) => {
  try {
    const { candidateId } = req.params;
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    if (!company) return res.status(404).json({ error: 'Company profile not found' });
    const job = await prisma.job.findUnique({ where: { id: req.body.jobId } });
    if (!job || job.companyId !== company.id) return res.status(404).json({ error: 'That job isn’t one of yours.' });
    if (!isJobOpen(job)) return res.status(409).json({ error: 'This job isn’t open, so there’s nothing to retest for.' });
    const profile = await prisma.profile.findFirst({ where: { OR: [{ id: candidateId }, { userId: candidateId }] } });
    if (!profile) return res.status(404).json({ error: 'Candidate not found' });

    const { bars } = compareSkills(profile.skills, comparisonBars(job, await getQuizSkills()));
    const bar = retestInvite.oneShortBar(bars);
    if (!bar) return res.status(409).json({ error: 'This candidate isn’t one point short of a bar for this job.' });
    const earlier = await prisma.retestInvite.findFirst({ where: { jobId: job.id, profileId: profile.id } });
    if (earlier) return res.status(409).json({ error: 'You already invited this candidate to retest for this job.', invitedAt: earlier.createdAt });

    const account = await prisma.user.findUnique({ where: { id: profile.userId }, select: { email: true } });
    const to = String(profile.email || account?.email || '').trim();
    if (!to) return res.status(409).json({ error: 'This candidate has no email address to invite.' });
    const mail = retestInvite.retestInviteEmail({
      name: profile.name,
      companyName: company.name,
      jobTitle: job.title || 'one of its jobs',
      bar,
      url: retestInvite.testsPageUrl()
    });
    await retestInvite.send({ to, ...mail });
    const invite = await prisma.retestInvite.create({
      data: { jobId: job.id, profileId: profile.id, companyId: company.id, recruiterId: req.user.id, skillName: bar.skillName, score: bar.score, minRating: bar.minRating }
    });
    res.json({ invitedAt: invite.createdAt, skillName: bar.skillName, score: bar.score, minRating: bar.minRating });
  } catch (err) {
    console.error('[candidates] retest invite failed:', err);
    res.status(500).json({ error: 'Server error sending the invitation' });
  }
};

exports.getCandidateTests = async (req, res) => {
  try {
    const { candidateId } = req.params;
    const profile = await prisma.profile.findFirst({ where: { OR: [{ id: candidateId }, { userId: candidateId }] }, select: { id: true, userId: true } });
    if (!profile) return res.status(404).json({ error: 'Candidate not found' });
    // Test results are part of the full profile: not for a profile the plan can no longer open.
    const company = await prisma.company.findUnique({ where: { userId: req.user.id } });
    const locked = await lockedCandidates(prisma, company, [profile], () => ownCandidateCheck(company, req.user.id));
    if (locked.profiles.has(profile.id)) {
      return res.status(403).json({ error: 'You’ve used all the profile views your plan includes.', code: 'PROFILE_VIEW_LIMIT' });
    }
    const attempts = await prisma.testAttempt.findMany({ where: { profileId: profile.id }, orderBy: { createdAt: 'desc' } });
    const latest = new Map();
    for (const a of attempts) {
      const key = String(a.skillName || '').trim().toLowerCase();
      if (key && !latest.has(key)) latest.set(key, { skillName: a.skillName, score: a.score, passed: a.passed, testedAt: a.createdAt });
    }
    res.json({ tests: [...latest.values()] });
  } catch (err) {
    console.error('[candidates] tests failed:', err);
    res.status(500).json({ error: 'Server error loading the candidate’s test results' });
  }
};

exports.updateJob = async (req, res) => {
  const { jobId } = req.params;
  const { 
    title, 
    description, 
    opportunityType,
    workMode,
    requirements,
    companyName,
    officialWebsite,
    preferredEducation,
    desiredExperience,
    designation,
    stipendPartTime,
    stipendFullTime,
    duration,
    roleResponsibilities,
    location,
    locationUrl,
    activeDays,
    joiningMonth,
    openings,
    selectionProcess,
    screeningQuestions,
    showSalary
  } = req.body;

  if (!title || !description || !requirements) {
    return res.status(400).json({ error: 'Please provide title, description, and requirements' });
  }

  try {
    const company = await prisma.company.findUnique({
      where: { userId: req.user.id }
    });
    if (!company) {
      return res.status(404).json({ error: 'Company profile not found' });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    if (job.companyId !== company.id) {
      return res.status(403).json({ error: 'Unauthorized to update this job' });
    }

    // The listing ends `days` after it was first posted. Without a new value the current one stays.
    const days = activeDays ? parseInt(activeDays, 10) : (job.activeDays || 30);
    const expiresAt = expiryFrom(job.createdAt, days);
    const liveAgain = expiresAt.getTime() > Date.now();

    const updatedJob = await prisma.job.update({
      where: { id: jobId },
      data: {
        opportunityType: opportunityType !== undefined ? opportunityType : job.opportunityType,
        workMode: workMode !== undefined ? workMode : job.workMode,
        title,
        description,
        companyName,
        officialWebsite,
        preferredEducation,
        desiredExperience,
        designation,
        stipendPartTime,
        stipendFullTime,
        duration,
        roleResponsibilities,
        location,
        locationUrl,
        activeDays: days,
        expiresAt,
        // Extending a listing past today makes it live again, so it leaves the retention stages.
        ...(liveAgain ? { archivedAt: null, retainedAt: null } : {}),
        joiningMonth: joiningMonth !== undefined ? joiningMonth : job.joiningMonth,
        openings: openings ? parseInt(openings, 10) : null,
        showSalary: showSalary !== undefined ? Boolean(showSalary) : job.showSalary,
        selectionProcess: selectionProcess || undefined,
        screeningQuestions: screeningQuestions !== undefined
          ? normalizeQuestions(screeningQuestions, randomUUID)
          : undefined,
        requirements,
        edited: true
      }
    });

    invalidate('jobs:');
    res.json(updatedJob);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating job' });
  }
};

exports.deleteJob = async (req, res) => {
  const { jobId } = req.params;
  try {
    const company = await prisma.company.findUnique({
      where: { userId: req.user.id }
    });
    if (!company) {
      return res.status(404).json({ error: 'Company profile not found' });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    if (job.companyId !== company.id) {
      return res.status(403).json({ error: 'Unauthorized to delete this job' });
    }

    await prisma.application.deleteMany({ where: { jobId } });
    await prisma.job.delete({ where: { id: jobId } });

    invalidate('jobs:');
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error deleting job' });
  }
};

exports.updateApplicationRounds = async (req, res) => {
  const { applicationId } = req.params;
  const { roundStatuses, status: explicitStatus, rejectReason, rejectNote } = req.body;

  try {
    const application = await prisma.application.findUnique({
      where: { id: applicationId }
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Only the company that posted the job may move its applicants (ISSUES A4).
    const [company, job] = await Promise.all([
      prisma.company.findUnique({ where: { userId: req.user.id } }),
      prisma.job.findUnique({ where: { id: application.jobId } })
    ]);
    if (!company || !job || job.companyId !== company.id) {
      return res.status(403).json({ error: 'You can only update applications to your own jobs.' });
    }

    let calculatedStatus = explicitStatus || application.status || 'APPLIED';

    if (roundStatuses && roundStatuses.length > 0) {
      const hasRejected = roundStatuses.some(r => r.status.toUpperCase() === 'REJECTED');
      const allCleared = roundStatuses.every(r => r.status.toUpperCase() === 'CLEARED' || r.status.toUpperCase() === 'QUALIFIED');

      if (hasRejected) {
        calculatedStatus = 'REJECTED';
      } else if (allCleared) {
        calculatedStatus = 'SELECTED';
      } else if (!explicitStatus) {
        calculatedStatus = 'IN_PROGRESS';
      }
    }

    const updatedApp = await prisma.application.update({
      where: { id: applicationId },
      data: {
        status: calculatedStatus,
        roundStatuses: roundStatuses && roundStatuses.length > 0 ? roundStatuses : undefined,
        // Kept only while the application is rejected (sheet case 13).
        rejectReason: calculatedStatus === 'REJECTED' ? rejectReason || null : null,
        rejectNote: calculatedStatus === 'REJECTED' ? rejectNote || null : null
      }
    });

    res.json(updatedApp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating application progress' });
  }
};

exports.toggleJobPause = async (req, res) => {
  const { jobId } = req.params;
  try {
    const company = await prisma.company.findUnique({
      where: { userId: req.user.id }
    });
    if (!company) {
      return res.status(404).json({ error: 'Company profile not found' });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    if (job.companyId !== company.id) {
      return res.status(403).json({ error: 'Unauthorized to modify this job' });
    }

    const currentPaused = Boolean(job.isPaused || job.status === 'PAUSED');
    let nextPaused;
    if (req.body && typeof req.body.isPaused === 'boolean') {
      nextPaused = req.body.isPaused;
    } else if (req.body && req.body.status) {
      nextPaused = req.body.status === 'PAUSED';
    } else {
      nextPaused = !currentPaused;
    }

    const updatedJob = await prisma.job.update({
      where: { id: jobId },
      data: {
        isPaused: nextPaused,
        status: nextPaused ? 'PAUSED' : 'ACTIVE'
      }
    });

    invalidate('jobs:');
    res.json(updatedJob);
  } catch (err) {
    console.error('Error toggling job pause status:', err);
    res.status(500).json({ error: 'Server error updating job status' });
  }
};

