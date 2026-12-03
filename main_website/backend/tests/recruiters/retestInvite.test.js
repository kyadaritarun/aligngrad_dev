// "Invite to retest" (sheet case 8): only for a candidate who meets every bar of the job except
// one, missed by exactly one point; once per job and candidate; the email names the skill and the
// scores, and the recruiter never gets the candidate's address. Runs on the in-memory test store.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const { prisma, isMock } = require('../../src/infrastructure/database');
const { invalidate } = require('../../src/shared/cache/ttlCache');
const recruiter = require('../../src/modules/recruiters/recruiter.controller');
const retestInvite = require('../../src/modules/recruiters/retestInvite');

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}
const sent = [];
retestInvite.send = async (mail) => sent.push(mail);

let hr;
let job;
let otherJob;
const invite = async (candidateId, jobId = job.id, user = hr) => {
  const res = fakeRes();
  await recruiter.inviteToRetest({ user, params: { candidateId }, body: { jobId } }, res);
  return res;
};
const candidate = async (name, skills) => {
  const user = await prisma.user.create({ data: { email: `${name.toLowerCase()}@retest.example`, password: 'x', role: 'STUDENT' } });
  return prisma.profile.create({ data: { userId: user.id, name, email: `${name.toLowerCase()}@retest.example`, skills } });
};

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('one bar missed by exactly one point, and nothing else', () => {
  const bar = (skillName, score, minRating, gates = true) => ({ skillName, score, minRating, gates, state: score > minRating ? 'above' : score === minRating ? 'meets' : 'below' });
  assert.deepStrictEqual(retestInvite.oneShortBar([bar('Python', 6, 7), bar('SQL', 8, 6)]).skillName, 'Python');
  assert.strictEqual(retestInvite.oneShortBar([bar('Python', 5, 7)]), null, 'two points short');
  assert.strictEqual(retestInvite.oneShortBar([bar('Python', 6, 7), bar('SQL', 5, 6)]), null, 'two bars missed');
  assert.strictEqual(retestInvite.oneShortBar([bar('Python', 7, 7)]), null, 'meets them all');
  assert.strictEqual(retestInvite.oneShortBar([bar('Excel', 0, 1)]), null, 'a bar of 1 does not count');
  assert.strictEqual(retestInvite.oneShortBar([bar('Python', 6, 7), bar('Figma', 2, 6, false)]).skillName, 'Python', 'untested bars never block');
});

test('setup: a Python test, an approved company with a job, and another company’s job', async () => {
  await prisma.question.create({ data: { skillName: 'Python', subtopic: 'Basics', question: 'Q?', options: ['a', 'b', 'c', 'd'], correctIndex: 0 } });
  await prisma.question.create({ data: { skillName: 'SQL', subtopic: 'Basics', question: 'Q?', options: ['a', 'b', 'c', 'd'], correctIndex: 0 } });
  invalidate('quiz-skills');
  const user = await prisma.user.create({ data: { email: 'hr@retest.example', password: 'x', role: 'RECRUITER' } });
  const company = await prisma.company.create({ data: { userId: user.id, name: 'Acme', photos: [], verificationStatus: 'APPROVED', verified: true } });
  hr = { id: user.id, role: 'RECRUITER' };
  const expiresAt = new Date(Date.now() + 20 * 24 * 60 * 60 * 1000);
  job = await prisma.job.create({ data: { companyId: company.id, title: 'Data analyst', description: 'x', expiresAt, requirements: [{ skillName: 'Python', minRating: 7 }, { skillName: 'SQL', minRating: 6 }] } });
  const other = await prisma.company.create({ data: { userId: 'someone-else', name: 'Other', photos: [] } });
  otherJob = await prisma.job.create({ data: { companyId: other.id, title: 'Other job', description: 'x', expiresAt, requirements: [{ skillName: 'Python', minRating: 7 }] } });
});

test('a candidate one point short is emailed, and the recruiter never gets their address', async () => {
  const asha = await candidate('Asha', [{ name: 'Python', rating: 6, verifiedRating: 6 }, { name: 'SQL', rating: 8, verifiedRating: 8 }]);
  const res = await invite(asha.id);
  assert.strictEqual(res.statusCode, 200, JSON.stringify(res.body));
  assert.deepStrictEqual({ ...res.body, invitedAt: undefined }, { invitedAt: undefined, skillName: 'Python', score: 6, minRating: 7 });
  assert.ok(!JSON.stringify(res.body).includes('@'), 'no email address in the response');
  assert.strictEqual(sent.length, 1);
  assert.strictEqual(sent[0].to, 'asha@retest.example');
  assert.match(sent[0].subject, /Acme invites you to retake the Python test/);
  assert.match(sent[0].text, /asks for 7\/10 and your score is 6\/10/);

  const again = await invite(asha.id);
  assert.strictEqual(again.statusCode, 409, 'once per job and candidate');
  assert.match(again.body.error, /already invited/);
  assert.strictEqual(sent.length, 1);
});

test('candidates who aren’t one point short, other companies’ jobs and unknown people are refused', async () => {
  const far = await candidate('Ravi', [{ name: 'Python', rating: 5, verifiedRating: 5 }, { name: 'SQL', rating: 8, verifiedRating: 8 }]);
  assert.strictEqual((await invite(far.id)).statusCode, 409);
  const twoShort = await candidate('Meena', [{ name: 'Python', rating: 6, verifiedRating: 6 }, { name: 'SQL', rating: 5, verifiedRating: 5 }]);
  assert.strictEqual((await invite(twoShort.id)).statusCode, 409);
  assert.strictEqual((await invite(far.id, otherJob.id)).statusCode, 404);
  assert.strictEqual((await invite('ffffffffffffffffffffffff')).statusCode, 404);
  assert.strictEqual(sent.length, 1, 'nothing more was sent');
});
