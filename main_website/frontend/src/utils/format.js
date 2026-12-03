// Display formatters shared by recruiter account pages.

/** "₹2,500" for an amount in paise. */
export function formatInr(paise) {
  if (!Number.isFinite(paise)) return '';
  return `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

const toDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

/** "7 Nov" in the current year, "7 Nov 2025" otherwise; '' for a missing date. */
export function formatShortDate(value) {
  const date = toDate(value);
  if (!date) return '';
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(sameYear ? {} : { year: 'numeric' }) });
}

/**
 * How long a plan lasts (Package.durationMonths): "1 month", "6 months", or for none "For life"
 * (candidate plans) / "No end date" (recruiter plans).
 */
export function planLengthText(months, role = 'STUDENT') {
  if (months === null || months === undefined) return role === 'STUDENT' ? 'For life' : 'No end date';
  return months === 1 ? '1 month' : `${months} months`;
}

/** "31 Oct 2026"; '' for a missing date. */
export function formatLongDate(value) {
  const date = toDate(value);
  return date ? date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
}

/**
 * When someone last used AlignGrad (User.lastActiveAt): "Active today", "Active yesterday",
 * "Active 3 days ago", or "Active on 2 Oct" after a month. '' when never seen.
 */
export function lastActiveText(value, now = new Date()) {
  const date = toDate(value);
  if (!date) return '';
  const days = Math.max(0, Math.floor((now - date) / 86400000));
  if (days === 0) return 'Active today';
  if (days === 1) return 'Active yesterday';
  if (days < 30) return `Active ${days} days ago`;
  return `Active on ${formatShortDate(date)}`;
}
