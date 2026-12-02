// What a recruiter may see about a candidate. Contact and personal details (phone, date of birth,
// email, nationality, gender) are shown only for candidates who applied to one of that company's
// jobs. Everyone else is listed without them (ISSUES A3).
//
// Even for applicants, phone and email arrive masked (2026-12-02): the recruiter presses the eye
// to see them, which calls POST /recruiter/candidates/:id/contact and records a ContactReveal row,
// so the admin portal can see how often and how soon each company looks at contact details.

const CONTACT_FIELDS = ['phone', 'dob', 'email', 'nationality', 'gender'];
const DOT = '•';

/** "s•••@gmail.com": the first letter and the domain. '' for nothing. */
function maskEmail(email) {
  const value = String(email || '').trim();
  if (!value) return '';
  const at = value.lastIndexOf('@');
  return at > 0 ? `${value[0]}${DOT.repeat(3)}${value.slice(at)}` : DOT.repeat(5);
}

/** "•••••••210": the last three digits. '' for nothing. */
function maskPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length <= 3) return DOT.repeat(3);
  return `${DOT.repeat(Math.min(digits.length - 3, 7))}${digits.slice(-3)}`;
}

/** The profile with phone and email masked, marked `contactMasked` so the page shows the eye. */
function maskCandidateContact(profile) {
  if (!profile || typeof profile !== 'object') return profile;
  const hasContact = Boolean(profile.phone || profile.email);
  return { ...profile, phone: maskPhone(profile.phone), email: maskEmail(profile.email), contactMasked: hasContact };
}

/**
 * What a recruiter gets: an applicant to their company with phone and email masked; anyone else
 * without contact or personal fields at all.
 */
function redactCandidateContact(profile, applicantProfileIds) {
  if (!profile || typeof profile !== 'object') return profile;
  if (applicantProfileIds && applicantProfileIds.has(profile.id)) return maskCandidateContact(profile);
  const shown = { ...profile };
  for (const field of CONTACT_FIELDS) delete shown[field];
  return shown;
}

module.exports = { CONTACT_FIELDS, maskEmail, maskPhone, maskCandidateContact, redactCandidateContact };
