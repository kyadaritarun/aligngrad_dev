// Profile badges: "Complete Profile" at 100%, and "Verified Skills" when every skill with a test
// was passed at 7/10 or more. Worked out on the server so recruiters see the same badges even
// when personal fields are hidden from them. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { pathToFileURL } = require('url');
const { prisma, isMock } = require('../../src/infrastructure/database');
const { invalidate } = require('../../src/shared/cache/ttlCache');
const student = require('../../src/modules/students/student.controller');
const recruiter = require('../../src/modules/recruiters/recruiter.controller');
const { profileCompletionPercent, hasVerifiedSkills, profileBadges } = require('../../src/modules/students/profileBadges');

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}

const FULL = {
  name: 'Asha Rao', username: 'asha', bio: 'Analyst', email: 'asha@example.com', phone: '9876543210',
  dob: '2001-02-03', gender: 'Female', resumeUrl: 'https://cdn.example/r.pdf',
  socialLinks: { linkedin: 'https://linkedin.com/in/asha', portfolio: 'https://asha.dev' },
  profilePic: 'https://cdn.example/p.png', preferredWorkModes: ['Remote'],
  skills: [{ name: 'Python', rating: 8, verifiedRating: 8 }, { name: 'Teamwork', rating: 6 }],
  education: [{ school: 'X' }], experience: [{ role: 'Y' }], projects: [{ title: 'Z' }],
  certificates: [{ name: 'C' }], introVideoUrl: 'https://cdn.example/v.mp4'
};
const QUIZ = new Set(['python', 'sql']);

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('a fully filled profile is 100%, and any missing section keeps it below', () => {
  assert.strictEqual(profileCompletionPercent(FULL), 100);
  for (const missing of ['phone', 'introVideoUrl', 'certificates', 'profilePic']) {
    const profile = { ...FULL, [missing]: Array.isArray(FULL[missing]) ? [] : '' };
    assert.ok(profileCompletionPercent(profile) < 100, `${missing} missing`);
  }
  assert.ok(profileCompletionPercent({ ...FULL, socialLinks: { linkedin: 'x' } }) < 100, 'portfolio missing');
  assert.strictEqual(profileCompletionPercent(null), 0);
});

test('the server and the page compute the same percentage', async () => {
  const file = path.resolve(__dirname, '../../../frontend/src/utils/profileCompleteness.js');
  const { getProfileCompletionDetails } = await import(pathToFileURL(file).href);
  const samples = [FULL, {}, { name: 'A' }, { ...FULL, skills: [], introVideoUrl: '' }, { ...FULL, preferredWorkModes: [], preferredLocations: ['Pune'] }];
  for (const profile of samples) {
    assert.strictEqual(profileCompletionPercent(profile), getProfileCompletionDetails(profile).percentage, JSON.stringify(profile).slice(0, 80));
  }
});

test('verified skills: every skill with a test passed at 7/10 or more, at least one', () => {
  assert.strictEqual(hasVerifiedSkills(FULL, QUIZ), true, 'Teamwork has no test, so it does not count');
  assert.strictEqual(hasVerifiedSkills({ skills: [{ name: 'Python', verifiedRating: 7 }, { name: 'SQL', verifiedRating: 9 }] }, QUIZ), true);
  assert.strictEqual(hasVerifiedSkills({ skills: [{ name: 'Python', verifiedRating: 8 }, { name: 'SQL', rating: 6 }] }, QUIZ), false, 'SQL not passed');
  assert.strictEqual(hasVerifiedSkills({ skills: [{ name: 'Python', verifiedRating: 6 }] }, QUIZ), false);
  assert.strictEqual(hasVerifiedSkills({ skills: [{ name: 'Teamwork', rating: 9 }] }, QUIZ), false, 'no tested skill at all');
  assert.strictEqual(hasVerifiedSkills({ skills: [] }, QUIZ), false);
  assert.deepStrictEqual(profileBadges(FULL, QUIZ), { completeProfile: true, verifiedSkills: true, hiredOnAlignGrad: false });
  assert.strictEqual(profileBadges(FULL, QUIZ, { hired: true }).hiredOnAlignGrad, true);
});

test('the candidate’s own profile and the recruiter’s view both carry the badges', async () => {
  await prisma.question.create({ data: { skillName: 'Python', subtopic: 'Basics', question: 'Q?', options: ['a', 'b', 'c', 'd'], correctIndex: 0 } });
  invalidate('quiz-skills');

  const user = await prisma.user.create({ data: { email: 'badge@example.com', password: 'x', role: 'STUDENT' } });
  const profile = await prisma.profile.create({ data: { userId: user.id, ...FULL } });
  const own = fakeRes();
  await student.getProfile({ user: { id: user.id, role: 'STUDENT' } }, own);
  assert.strictEqual(own.statusCode, 200);
  assert.deepStrictEqual(own.body.badges, { completeProfile: true, verifiedSkills: true, hiredOnAlignGrad: false });

  // A recruiter who never got an application from this candidate sees no contact details, but
  // the badges still reflect the full profile.
  const hr = await prisma.user.create({ data: { email: 'hr-badge@example.com', password: 'x', role: 'RECRUITER' } });
  await prisma.company.create({ data: { userId: hr.id, name: 'Acme', photos: [], verificationStatus: 'APPROVED', verified: true } });
  const view = fakeRes();
  await recruiter.getCandidateDetail({ user: { id: hr.id, role: 'RECRUITER' }, params: { candidateId: profile.id } }, view);
  assert.strictEqual(view.statusCode, 200);
  assert.ok(!('phone' in view.body), 'contact hidden');
  assert.deepStrictEqual(view.body.badges, { completeProfile: true, verifiedSkills: true, hiredOnAlignGrad: false });

  // Once a company marks one of their applications hired, both views show "Hired on AlignGrad".
  const company = await prisma.company.findUnique({ where: { userId: hr.id } });
  const job = await prisma.job.create({ data: { companyId: company.id, title: 'Analyst', description: 'x', requirements: [] } });
  await prisma.application.create({ data: { jobId: job.id, studentId: profile.id, status: 'HIRED' } });
  const ownAgain = fakeRes();
  await student.getProfile({ user: { id: user.id, role: 'STUDENT' } }, ownAgain);
  assert.strictEqual(ownAgain.body.badges.hiredOnAlignGrad, true);
  const viewAgain = fakeRes();
  await recruiter.getCandidateDetail({ user: { id: hr.id, role: 'RECRUITER' }, params: { candidateId: profile.id } }, viewAgain);
  assert.strictEqual(viewAgain.body.badges.hiredOnAlignGrad, true);
});
