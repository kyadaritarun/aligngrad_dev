// "Invite to retest" (sheet case 8): a recruiter invites a candidate who meets every bar of a job
// except one, missed by exactly one point, to retake that skill's test. The email goes from the
// server, so the recruiter never sees the candidate's address. One invite per job and candidate
// (RetestInvite). `send` is a property so tests can replace it.
const env = require('../../config/env');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * The one bar a candidate misses by exactly one point, from compareSkills(...).bars, or null when
 * they miss none, more than one, or one by more than a point. Bars of 1 don't count.
 */
function oneShortBar(bars) {
  const unmet = (bars || []).filter((bar) => bar.gates && bar.state === 'below');
  if (unmet.length !== 1) return null;
  const [bar] = unmet;
  return bar.minRating >= 2 && bar.score === bar.minRating - 1 ? bar : null;
}

/** The candidate Skills & tests page (CANDIDATE_PORTAL_URL, else CLIENT_URL); '' when neither is a web address. */
function testsPageUrl(config = env) {
  const base = config.CANDIDATE_PORTAL_URL || config.CLIENT_URL;
  if (!base) return '';
  try {
    const url = new URL(base);
    return url.protocol === 'https:' || url.protocol === 'http:' ? `${url.origin}/tests` : '';
  } catch {
    return '';
  }
}

function retestInviteEmail({ name, companyName, jobTitle, bar, url }) {
  const company = companyName || 'A company on AlignGrad';
  const subject = `${company} invites you to retake the ${bar.skillName} test`;
  const lines = [
    `Hello ${name || 'there'},`,
    '',
    `${company} is interested in you for ${jobTitle}. You meet every skill bar for it except ${bar.skillName}: the job asks for ${bar.minRating}/10 and your score is ${bar.score}/10.`,
    `Retake the ${bar.skillName} test, and if you reach ${bar.minRating}/10 you can apply.`,
    '',
    url ? `Go to your tests: ${url}` : 'Open Skills & tests on AlignGrad to retake it.',
    '',
    'The AlignGrad Team'
  ];
  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(subject)}</title></head>
<body style="margin: 0; padding: 0; background-color: #F4F6FE; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F4F6FE; padding: 40px 15px;">
    <tr><td align="center">
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 580px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
        <tr><td style="padding: 28px 32px;">
          <p style="font-size: 18px; font-weight: 700; color: #0E1B3D; margin: 0 0 16px 0;">AlignGrad</p>
          <p style="font-size: 14px; color: #475569; margin: 0 0 12px 0;">Hello ${escapeHtml(name || 'there')},</p>
          <p style="font-size: 14px; color: #475569; margin: 0 0 12px 0;"><strong>${escapeHtml(company)}</strong> is interested in you for <strong>${escapeHtml(jobTitle)}</strong>. You meet every skill bar for it except <strong>${escapeHtml(bar.skillName)}</strong>: the job asks for ${bar.minRating}/10 and your score is ${bar.score}/10.</p>
          <p style="font-size: 14px; color: #475569; margin: 0 0 20px 0;">Retake the ${escapeHtml(bar.skillName)} test, and if you reach ${bar.minRating}/10 you can apply.</p>
          ${url ? `<a href="${escapeHtml(url)}" target="_blank" style="display: inline-block; padding: 12px 24px; background-color: #0167F6; color: #ffffff; text-decoration: none; border-radius: 8px; font-size: 15px; font-weight: 600;">Go to your tests</a>` : ''}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
  return { subject, text: lines.join('\n'), html };
}

const retestInvite = {
  oneShortBar,
  testsPageUrl,
  retestInviteEmail,
  send: (mail) => require('../../infrastructure/email/emailQueue').deliverEmail(mail)
};

module.exports = retestInvite;
