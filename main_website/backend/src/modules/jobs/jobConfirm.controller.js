const { prisma } = require('../../infrastructure/database');
const { invalidate } = require('../../shared/cache/ttlCache');
const { isJobOpen } = require('./jobLifecycle.service');
const { readConfirmToken } = require('./jobConfirmation');

// The page behind the "Yes, still open" link in the "Is this job still open?" email
// (jobConfirmation.js). No sign-in: the signed 14-day token names the job. GET only describes
// the job (mail scanners open links by themselves); POST confirms it.

const BAD_LINK = 'This link has expired or isn’t valid. You can keep or pause your jobs from the Jobs page.';

async function jobForToken(token) {
  const jobId = readConfirmToken(token);
  if (!jobId) return { status: 400, error: BAD_LINK };
  const job = await prisma.job.findUnique({ where: { id: jobId }, include: { company: true } });
  if (!job) return { status: 404, error: 'This job no longer exists.' };
  return { job };
}

const describe = (job) => ({
  title: job.title || 'Untitled job',
  companyName: job.company?.name || '',
  open: isJobOpen(job),
  lastConfirmedAt: job.lastConfirmedAt || null
});

/** GET /jobs/confirm?token=… → what the link is about, without changing anything. */
exports.previewJobConfirmation = async (req, res) => {
  try {
    const found = await jobForToken(req.query.token);
    if (found.error) return res.status(found.status).json({ error: found.error });
    res.json(describe(found.job));
  } catch (err) {
    console.error('[jobs] confirm preview failed:', err);
    res.status(500).json({ error: 'Server error loading the job' });
  }
};

/** POST /jobs/confirm { token } → stamps Job.lastConfirmedAt (candidates see it as "Verified active"). */
exports.confirmJobOpen = async (req, res) => {
  try {
    const found = await jobForToken(req.body.token);
    if (found.error) return res.status(found.status).json({ error: found.error });
    if (!isJobOpen(found.job)) {
      return res.status(409).json({ error: 'This job is no longer open (paused, closed or past its end date), so there’s nothing to confirm.' });
    }
    const now = new Date();
    await prisma.job.update({ where: { id: found.job.id }, data: { lastConfirmedAt: now } });
    invalidate('jobs:'); // candidates' cached job list and job pages show the new date
    res.json({ ...describe({ ...found.job, lastConfirmedAt: now }) });
  } catch (err) {
    console.error('[jobs] confirm failed:', err);
    res.status(500).json({ error: 'Server error confirming the job' });
  }
};
