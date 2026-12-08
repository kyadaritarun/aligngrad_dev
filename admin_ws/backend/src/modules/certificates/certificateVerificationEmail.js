const env = require('../../config/env');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLayout({ subject, heading, accent, bodyHtml }) {
  const portalUrl = env.CANDIDATE_PORTAL_URL;
  const cta = portalUrl
    ? `
              <table border="0" cellspacing="0" cellpadding="0" style="margin: 8px 0 24px 0;">
                <tr>
                  <td align="center" style="border-radius: 8px; background-color: #0167F6;">
                    <a href="${escapeHtml(portalUrl)}" target="_blank" style="display: inline-block; padding: 12px 28px; font-size: 14px; font-weight: 600; color: #ffffff; text-decoration: none; border-radius: 8px;">
                      Open Candidate Portal
                    </a>
                  </td>
                </tr>
              </table>`
    : '';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6FE; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F4F6FE; padding: 40px 15px;">
    <tr>
      <td align="center">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 580px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden;">
          <tr>
            <td style="background-color: #0E1B3D; padding: 28px 36px; text-align: left;">
              <span style="display: inline-block; font-size: 22px; font-weight: 700; color: #ffffff; letter-spacing: -0.5px;">
                Align<span style="color: #6378F9;">Grad</span>
              </span>
              <span style="display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #cbd5e1; margin-top: 4px; font-weight: 600;">
                Candidate Profile · Institution Verification
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px 36px 28px 36px;">
              <h1 style="font-size: 20px; font-weight: 600; color: ${accent}; margin: 0 0 16px 0;">
                ${escapeHtml(heading)}
              </h1>
              ${bodyHtml}
              ${cta}
              <p style="font-size: 13px; color: #64748b; margin: 0;">
                Best regards,<br>The AlignGrad Team
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function getCertificateApprovalEmail({ recipientName, studentRegNo, certificateTitle, institutionName }) {
  const subject = 'AlignGrad — Your Institution Certificate has been verified';
  const name = recipientName || 'there';
  const portalLine = env.CANDIDATE_PORTAL_URL ? `\nView your profile: ${env.CANDIDATE_PORTAL_URL}\n` : '';
  const idLine = studentRegNo ? ` (${studentRegNo})` : '';

  const text = `Hello ${name}${idLine},

Good news! Our team has reviewed and approved your Institution Certificate "${certificateTitle}" from ${institutionName}.

You are now marked as a Verified Institution Student on your AlignGrad profile, and recruiters will see this verified badge on your certificate.
${portalLine}
Best regards,
The AlignGrad Team`;

  const bodyHtml = `
              <p style="font-size: 14px; color: #475569; margin: 0 0 16px 0;">
                Hello <strong>${escapeHtml(name)}</strong>${studentRegNo ? ` (${escapeHtml(studentRegNo)})` : ''},
              </p>
              <p style="font-size: 14px; color: #475569; margin: 0 0 16px 0;">
                Our team has reviewed and <strong style="color: #047857;">approved</strong> your institution certificate:
              </p>
              <div style="background-color: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 8px; padding: 14px 16px; margin: 0 0 18px 0;">
                <div style="font-size: 14px; font-weight: 700; color: #065F46;">Verified Institution Student</div>
                <div style="font-size: 13px; color: #047857; margin-top: 4px;">
                  ${escapeHtml(certificateTitle)} · ${escapeHtml(institutionName)}
                </div>
              </div>
              <p style="font-size: 14px; color: #475569; margin: 0 0 20px 0;">
                Your Verified Institution Student badge is now visible on your AlignGrad Profile under Certificates → Institution Certificates.
              </p>`;

  return {
    subject,
    text,
    html: renderLayout({
      subject,
      heading: 'Institution Certificate Verified',
      accent: '#047857',
      bodyHtml
    })
  };
}

function getCertificateRejectionEmail({ recipientName, studentRegNo, certificateTitle, institutionName, reason }) {
  const subject = 'AlignGrad — Action needed on your Institution Certificate';
  const name = recipientName || 'there';
  const portalLine = env.CANDIDATE_PORTAL_URL ? `\nUpdate your profile: ${env.CANDIDATE_PORTAL_URL}\n` : '';

  const text = `Hello ${name},

We reviewed your Institution Certificate "${certificateTitle}" (${institutionName}), and could not approve it yet.

Reason from reviewer:
${reason}

Please open your AlignGrad Profile → Certificates → Institution Certificates to update the certificate details or upload a clearer copy and resubmit.
${portalLine}
Best regards,
The AlignGrad Team`;

  const bodyHtml = `
              <p style="font-size: 14px; color: #475569; margin: 0 0 16px 0;">
                Hello <strong>${escapeHtml(name)}</strong>${studentRegNo ? ` (${escapeHtml(studentRegNo)})` : ''},
              </p>
              <p style="font-size: 14px; color: #475569; margin: 0 0 16px 0;">
                We reviewed your Institution Certificate <strong>${escapeHtml(certificateTitle)}</strong> (${escapeHtml(institutionName)}) and could not verify it yet.
              </p>
              <div style="background-color: #FEF2F2; border-left: 4px solid #DC2626; padding: 12px 16px; margin: 0 0 18px 0; border-radius: 4px;">
                <p style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #991B1B; margin: 0 0 4px 0;">Reviewer note</p>
                <p style="font-size: 13px; color: #7F1D1D; margin: 0; white-space: pre-line;">${escapeHtml(reason)}</p>
              </div>
              <p style="font-size: 14px; color: #475569; margin: 0 0 20px 0;">
                Please update your certificate details or attach a clearer document under Profile → Certificates → Institution Certificates to resubmit for review.
              </p>`;

  return {
    subject,
    text,
    html: renderLayout({
      subject,
      heading: 'Institution Certificate Needs Update',
      accent: '#B91C1C',
      bodyHtml
    })
  };
}

module.exports = {
  getCertificateApprovalEmail,
  getCertificateRejectionEmail
};
