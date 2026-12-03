// "Is this job still open?" (2026-12-02). Every JOB_CONFIRM_EVERY_DAYS (default 7, 0 = off) the
// hourly job timer (jobLifecycle.service.js startJobRetention) emails each recruiter one list of
// their open jobs that weren't posted or confirmed in that time. Each job has a one-click link to
// /confirm-job on the recruiter portal; its button calls POST /jobs/confirm with the signed
// token, which stamps Job.lastConfirmedAt. Candidates see that in "Verified active" (jobVerifiedAt).
//
// The link opens a page with a button instead of confirming on open, because mail scanners open
// links by themselves. Job.confirmRequestedAt keeps a job from being asked about again within the
// same period; it is only stamped once the email went out.
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const { isJobOpen } = require('./jobLifecycle.service');

const DAY_MS = 24 * 60 * 60 * 1000;
const TOKEN_PURPOSE = 'job-confirm';
const TOKEN_TTL = '14d';
const MAX_JOBS_PER_RUN = 200;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** A signed, 14-day token naming one job. */
function confirmToken(jobId, secret = env.JWT_SECRET) {
  return jwt.sign({ purpose: TOKEN_PURPOSE, jobId }, secret, { expiresIn: TOKEN_TTL });
}

/** The job id in a valid confirm token, or null (bad signature, expired, or another kind of token). */
function readConfirmToken(token, secret = env.JWT_SECRET) {
  try {
    const payload = jwt.verify(String(token || ''), secret);
    return payload && payload.purpose === TOKEN_PURPOSE && typeof payload.jobId === 'string' ? payload.jobId : null;
  } catch {
    return null;
  }
}

/** The recruiter portal's base address (RECRUITER_PORTAL_URL, else CLIENT_URL); '' when none is a web address. */
function portalBase(config = env) {
  const base = config.RECRUITER_PORTAL_URL || config.CLIENT_URL;
  if (!base) return '';
  try {
    const url = new URL(base);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.origin : '';
  } catch {
    return '';
  }
}

const confirmUrl = (base, token) => `${base}/confirm-job?token=${encodeURIComponent(token)}`;

/** Open jobs (not gigs) last posted or confirmed before `now - everyDays`, not asked about since. */
async function findJobsToConfirm(prisma, { now = new Date(), everyDays = env.JOB_CONFIRM_EVERY_DAYS, limit = MAX_JOBS_PER_RUN } = {}) {
  const cutoff = new Date(now.getTime() - everyDays * DAY_MS);
  const jobs = await prisma.job.findMany({
    where: {
      expiresAt: { gt: now },
      createdAt: { lt: cutoff },
      AND: [
        { OR: [{ opportunityType: null }, { opportunityType: { not: 'GIG' } }] },
        { OR: [{ lastConfirmedAt: null }, { lastConfirmedAt: { lt: cutoff } }] },
        { OR: [{ confirmRequestedAt: null }, { confirmRequestedAt: { lt: cutoff } }] }
      ]
    },
    orderBy: { createdAt: 'asc' },
    take: limit
  });
  return jobs.filter((job) => isJobOpen(job, now));
}

/** The email for one recruiter: { subject, html, text }. `jobs` = [{ title, url }]. */
function confirmationEmail({ name, jobs, jobsPageUrl, everyDays }) {
  const subject = jobs.length === 1 ? `Is "${jobs[0].title}" still open?` : `Are your ${jobs.length} AlignGrad jobs still open?`;
  const greeting = name ? `Hello ${name},` : 'Hello,';
  const intro = `Candidates on AlignGrad see when each job was last confirmed as open. Please confirm the job${jobs.length === 1 ? '' : 's'} below. We ask every ${everyDays} days.`;
  const text = [
    greeting,
    '',
    intro,
    '',
    ...jobs.map((job) => `${job.title}\nStill open? Confirm here: ${job.url}`),
    '',
    `Not hiring for one of them any more? Pause it from your Jobs page: ${jobsPageUrl}`,
    'These links work for 14 days.',
    '',
    'The AlignGrad Team'
  ].join('\n');
  const rows = jobs.map((job) => `
              <tr>
                <td style="padding: 12px 0; border-top: 1px solid #e2e8f0; font-size: 15px; color: #023836; font-weight: 600;">${escapeHtml(job.title)}</td>
                <td style="padding: 12px 0; border-top: 1px solid #e2e8f0; text-align: right;">
                  <a href="${escapeHtml(job.url)}" target="_blank" style="display: inline-block; padding: 9px 16px; background-color: #0F7A55; color: #ffffff; text-decoration: none; border-radius: 8px; font-size: 14px; font-weight: 600;">Yes, still open</a>
                </td>
              </tr>`).join('');
  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(subject)}</title></head>
<body style="margin: 0; padding: 0; background-color: #F9F8F6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F9F8F6; padding: 40px 15px;">
    <tr><td align="center">
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 580px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
        <tr><td style="padding: 28px 32px;">
          <p style="font-size: 18px; font-weight: 700; color: #023836; margin: 0 0 16px 0;">AlignGrad Recruiter Portal</p>
          <p style="font-size: 14px; color: #475569; margin: 0 0 12px 0;">${escapeHtml(greeting)}</p>
          <p style="font-size: 14px; color: #475569; margin: 0 0 16px 0;">${escapeHtml(intro)}</p>
          <table width="100%" border="0" cellspacing="0" cellpadding="0">${rows}
          </table>
          <p style="font-size: 13px; color: #64748b; margin: 20px 0 0 0;">Not hiring for one of them any more? <a href="${escapeHtml(jobsPageUrl)}" target="_blank" style="color: #0F7A55;">Pause it from your Jobs page</a>. These links work for 14 days.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
  return { subject, html, text };
}

/**
 * One run: email each recruiter their jobs that need confirming, then stamp confirmRequestedAt on
 * the jobs whose email went out. Returns { emails, jobs, failed }.
 */
async function runJobConfirmations(prisma, {
  now = new Date(),
  everyDays = env.JOB_CONFIRM_EVERY_DAYS,
  send = (mail) => require('../../infrastructure/email/emailQueue').deliverEmail(mail),
  config = env
} = {}) {
  const result = { emails: 0, jobs: 0, failed: 0 };
  if (!(everyDays > 0)) return result;
  const base = portalBase(config);
  if (!base) {
    console.warn('[jobs] "still open?" emails skipped: set RECRUITER_PORTAL_URL or CLIENT_URL so the links have an address.');
    return result;
  }

  const jobs = await findJobsToConfirm(prisma, { now, everyDays });
  if (jobs.length === 0) return result;
  const byCompany = new Map();
  for (const job of jobs) byCompany.set(job.companyId, [...(byCompany.get(job.companyId) || []), job]);

  const companies = await prisma.company.findMany({ where: { id: { in: [...byCompany.keys()] } } });
  const users = await prisma.user.findMany({ where: { id: { in: companies.map((c) => c.userId) } }, select: { id: true, email: true } });
  const emailOf = new Map(users.map((u) => [u.id, u.email]));

  for (const company of companies) {
    const to = emailOf.get(company.userId);
    const companyJobs = byCompany.get(company.id) || [];
    if (!to || companyJobs.length === 0) continue;
    const mail = confirmationEmail({
      name: company.recruiterName || '',
      jobs: companyJobs.map((job) => ({ title: job.title || 'Untitled job', url: confirmUrl(base, confirmToken(job.id, config.JWT_SECRET)) })),
      jobsPageUrl: `${base}/jobs`,
      everyDays
    });
    try {
      await send({ to, ...mail });
      await prisma.job.updateMany({ where: { id: { in: companyJobs.map((job) => job.id) } }, data: { confirmRequestedAt: now } });
      result.emails += 1;
      result.jobs += companyJobs.length;
    } catch (err) {
      result.failed += 1;
      console.error(`[jobs] "still open?" email to company ${company.id} failed, will retry next run:`, err.message);
    }
  }
  return result;
}

module.exports = { TOKEN_PURPOSE, confirmToken, readConfirmToken, portalBase, findJobsToConfirm, confirmationEmail, runJobConfirmations };
