// Helpers for the Pricing page (packages, sheet case 18; coupons, case 5). Pure functions, tested
// in pricing.test.js. The server keeps money in paise; admins type rupees.
import { formatDate, plural } from './format.js';

/** "₹2,500" or "₹1,999.50" for paise. */
export function rupees(paise) {
  const value = Number(paise) || 0;
  return `₹${(value / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

/** Paise from a rupee amount the admin typed ("2500", "1,999.50"); null when it isn't a number. */
export function toPaise(text) {
  const cleaned = String(text ?? '').replace(/[₹,\s]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return Math.round(Number(cleaned) * 100);
}

/** The rupee amount to show in an input for paise ("2500", "1999.5"). */
export const toRupeeInput = (paise) => String((Number(paise) || 0) / 100);

/**
 * An allowance the admin typed: '' means unlimited (null), otherwise a whole number 0 or more.
 * Returns { value } or { error }.
 */
export function parseAllowance(text) {
  const trimmed = String(text ?? '').trim();
  if (trimmed === '') return { value: null };
  if (!/^\d+$/.test(trimmed)) return { error: 'Use a whole number, or leave it empty for unlimited.' };
  return { value: Number(trimmed) };
}

/**
 * A plan length the admin typed, in months: '' means for life / no end (null), otherwise a whole
 * number from 1 to 120. Returns { value } or { error }.
 */
export function parseMonths(text) {
  const trimmed = String(text ?? '').trim();
  if (trimmed === '') return { value: null };
  if (!/^\d+$/.test(trimmed) || Number(trimmed) < 1 || Number(trimmed) > 120) {
    return { error: 'Enter the months as a whole number from 1 to 120, or leave it empty for no end.' };
  }
  return { value: Number(trimmed) };
}

/** "1 month", "6 months", or for null "For life" (candidates) / "No end date" (recruiters). */
export function lengthText(months, role) {
  if (months === null || months === undefined) return role === 'STUDENT' ? 'For life' : 'No end date';
  return months === 1 ? '1 month' : `${months} months`;
}

/** "Unlimited" for null, else the number. */
export const allowanceText = (value) => (value === null || value === undefined ? 'Unlimited' : String(value));

/** "25% off" or "₹500 off". */
export const discountText = (coupon) => (coupon.discountType === 'PERCENT' ? `${coupon.discountValue}% off` : `${rupees(coupon.discountValue)} off`);

/** "Everyone", "Students", "Recruiters", plus " · <package>" when limited to one. */
export function audienceText(coupon, packages = []) {
  const who = { ALL: 'Everyone', STUDENT: 'Students', RECRUITER: 'Recruiters' }[coupon.role] || coupon.role;
  if (!coupon.packageCode) return who;
  const pkg = packages.find((item) => item.code === coupon.packageCode);
  return `${who} · ${pkg ? pkg.label : coupon.packageCode}`;
}

/** "3 of 100 used", "3 used". */
export const usesText = (coupon) =>
  coupon.maxRedemptions ? `${coupon.redemptions} of ${coupon.maxRedemptions} used` : `${plural(coupon.redemptions, 'use')}`;

/** Whether a coupon can be used now: active, started, not ended, not used up. */
export function couponState(coupon, now = Date.now()) {
  if (!coupon.active) return { tone: 'neutral', label: 'Turned off' };
  if (coupon.validFrom && Date.parse(coupon.validFrom) > now) return { tone: 'info', label: `Starts ${formatDate(coupon.validFrom)}` };
  if (coupon.validUntil && Date.parse(coupon.validUntil) < now) return { tone: 'neutral', label: 'Expired' };
  if (coupon.maxRedemptions && coupon.redemptions >= coupon.maxRedemptions) return { tone: 'neutral', label: 'Used up' };
  return { tone: 'ok', label: 'Live' };
}
