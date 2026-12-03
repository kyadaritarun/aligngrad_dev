// "Is this job still open?": the hourly run emails each recruiter one list of open jobs that
// weren't posted or confirmed within JOB_CONFIRM_EVERY_DAYS, the link's token names one job,
// and confirming stamps lastConfirmedAt, which candidates see as "Verified active".
// Runs on the in-memory test store; emails go to a recorder.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = '';

const test = require('node:test');
const assert = require('node:assert');
const jwt = require('jsonwebtoken');
const env = require('../../src/config/env');
const { prisma, isMock } = require('../../src/infrastructure/database');
const { confirmToken, readConfirmToken, runJobConfirmations } = require('../../src/modules/jobs/jobConfirmation');
const { previewJobConfirmation, confirmJobOpen } = require('../../src/modules/jobs/jobConfirm.controller');
const { jobVerifiedAt } = require('../../src/modules/jobs/jobLifecycle.service');

const DAY = 24 * 60 * 60 * 1000;
const NOW = new Date();
const daysAgo = (n) => new Date(NOW.getTime() - n * DAY);
const config = { ...env, RECRUITER_PORTAL_URL: 'https://hire.example', CLIENT_URL: '' };

function fakeRes() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}

let seq = 0;
async function makeCompany(name) {
  seq += 1;
  const user = await prisma.user.create({ data: { email: `hr${seq}@confirm.example`, password: 'x', role: 'RECRUITER' } });
  const company = await prisma.company.create({ data: { userId: user.id, name, recruiterName: `Recruiter ${seq}`, photos: [] } });
  return { user, company };
}
const makeJob = (companyId, title, extra = {}) => prisma.job.create({
  data: { companyId, title, description: 'x', requirements: [], createdAt: daysAgo(10), expiresAt: new Date(NOW.getTime() + 20 * DAY), ...extra }
});

let acme;
let jobs;

test('runs against the mock database', () => {
  assert.strictEqual(isMock(), true);
});

test('a confirm token names one job and nothing else passes', () => {
  const token = confirmToken('job123');
  assert.strictEqual(readConfirmToken(token), 'job123');
  assert.strictEqual(readConfirmToken('not-a-token'), null);
  assert.strictEqual(readConfirmToken(jwt.sign({ id: 'u1', role: 'RECRUITER' }, env.JWT_SECRET)), null, 'a sign-in token is not a confirm token');
  assert.strictEqual(readConfirmToken(jwt.sign({ purpose: 'job-confirm', jobId: 'j' }, 'other-secret')), null);
  assert.strictEqual(readConfirmToken(jwt.sign({ purpose: 'job-confirm', jobId: 'j', exp: Math.floor(Date.now() / 1000) - 10 }, env.JWT_SECRET)), null, 'expired');
});

test('setup: one company with jobs in every state, another with one due job', async () => {
  acme = await makeCompany('Acme');
  jobs = {
    due: await makeJob(acme.company.id, 'Due backend role'),
    alsoDue: await makeJob(acme.company.id, 'Due <b>frontend</b> role'),
    fresh: await makeJob(acme.company.id, 'Posted yesterday', { createdAt: daysAgo(1) }),
    confirmed: await makeJob(acme.company.id, 'Confirmed recently', { lastConfirmedAt: daysAgo(2) }),
    asked: await makeJob(acme.company.id, 'Asked recently', { confirmRequestedAt: daysAgo(3) }),
    paused: await makeJob(acme.company.id, 'Paused', { status: 'PAUSED', isPaused: true }),
    ended: await makeJob(acme.company.id, 'Ended', { expiresAt: daysAgo(1) }),
    gig: await makeJob(acme.company.id, 'Gig post', { opportunityType: 'GIG' })
  };
  const other = await makeCompany('Beta');
  jobs.beta = await makeJob(other.company.id, 'Beta analyst');
});

test('one email per recruiter, listing only the jobs that need confirming', async () => {
  const sent = [];
  const result = await runJobConfirmations(prisma, { now: NOW, everyDays: 7, send: async (mail) => sent.push(mail), config });
  assert.deepStrictEqual(result, { emails: 2, jobs: 3, failed: 0 });

  const toAcme = sent.find((mail) => mail.to === acme.user.email);
  assert.match(toAcme.subject, /2 AlignGrad jobs/);
  assert.match(toAcme.text, /Due backend role/);
  assert.ok(!/Posted yesterday|Confirmed recently|Asked recently|Paused|Ended|Gig post/.test(toAcme.text), toAcme.text);
  assert.match(toAcme.html, /Due &lt;b&gt;frontend&lt;\/b&gt; role/, 'titles are HTML-escaped');
  const links = toAcme.text.match(/https:\/\/hire\.example\/confirm-job\?token=[^\s]+/g);
  assert.strictEqual(links.length, 2);
  const linkedIds = links.map((link) => readConfirmToken(decodeURIComponent(link.split('token=')[1]))).sort();
  assert.deepStrictEqual(linkedIds, [jobs.due.id, jobs.alsoDue.id].sort());

  const due = await prisma.job.findUnique({ where: { id: jobs.due.id } });
  assert.strictEqual(due.confirmRequestedAt.getTime(), NOW.getTime(), 'stamped once the email went out');
});

test('the next run asks nothing again within the period', async () => {
  const sent = [];
  const result = await runJobConfirmations(prisma, { now: new Date(NOW.getTime() + 60 * 60 * 1000), everyDays: 7, send: async (mail) => sent.push(mail), config });
  assert.strictEqual(result.emails, 0);
  assert.strictEqual(sent.length, 0);
});

test('a failed email is not stamped, so the next run tries again', async () => {
  const { company } = await makeCompany('Gamma');
  const job = await makeJob(company.id, 'Gamma role');
  const result = await runJobConfirmations(prisma, { now: NOW, everyDays: 7, send: async () => { throw new Error('SMTP down'); }, config });
  assert.strictEqual(result.failed, 1);
  assert.ok(!(await prisma.job.findUnique({ where: { id: job.id } })).confirmRequestedAt);
});

test('0 days, or no portal address, sends nothing', async () => {
  const send = async () => assert.fail('should not send');
  assert.deepStrictEqual(await runJobConfirmations(prisma, { now: NOW, everyDays: 0, send, config }), { emails: 0, jobs: 0, failed: 0 });
  assert.strictEqual((await runJobConfirmations(prisma, { now: NOW, everyDays: 7, send, config: { ...config, RECRUITER_PORTAL_URL: '', CLIENT_URL: '' } })).emails, 0);
});

test('the link page describes the job without changing it, and the button confirms it', async () => {
  const token = confirmToken(jobs.due.id);
  const preview = fakeRes();
  await previewJobConfirmation({ query: { token } }, preview);
  assert.strictEqual(preview.statusCode, 200, JSON.stringify(preview.body));
  assert.deepStrictEqual(preview.body, { title: 'Due backend role', companyName: 'Acme', open: true, lastConfirmedAt: null });
  assert.ok(!(await prisma.job.findUnique({ where: { id: jobs.due.id } })).lastConfirmedAt, 'opening the link changes nothing');

  const confirm = fakeRes();
  await confirmJobOpen({ body: { token } }, confirm);
  assert.strictEqual(confirm.statusCode, 200, JSON.stringify(confirm.body));
  const after = await prisma.job.findUnique({ where: { id: jobs.due.id } });
  assert.ok(after.lastConfirmedAt && Date.now() - after.lastConfirmedAt.getTime() < 5000);
  assert.strictEqual(jobVerifiedAt(after, null).getTime(), after.lastConfirmedAt.getTime(), 'candidates see the confirmation as Verified active');
});

test('bad links and closed jobs are refused', async () => {
  const bad = fakeRes();
  await confirmJobOpen({ body: { token: 'nonsense-token' } }, bad);
  assert.strictEqual(bad.statusCode, 400);
  const paused = fakeRes();
  await confirmJobOpen({ body: { token: confirmToken(jobs.paused.id) } }, paused);
  assert.strictEqual(paused.statusCode, 409);
  const gone = fakeRes();
  await confirmJobOpen({ body: { token: confirmToken('ffffffffffffffffffffffff') } }, gone);
  assert.strictEqual(gone.statusCode, 404);
});
