// Packages students and recruiters can buy (sheet case 18). They live in the Package table and
// admins edit them in admin_ws; this module is the main backend's only reader. Cached for 30 s,
// so an admin's change shows within half a minute. Amounts are in paise; null allowances mean
// unlimited. RECRUITER_FREE is not for sale: it is what every recruiter gets without paying.
const { prisma } = require('../../infrastructure/database');
const { cached } = require('../../shared/cache/ttlCache');

const PACKAGES_TTL_MS = 30 * 1000;
const FREE_RECRUITER = 'RECRUITER_FREE';

const listPackages = () => cached('packages:all', PACKAGES_TTL_MS, () => prisma.package.findMany({ orderBy: { createdAt: 'asc' } }));

/** One package by code (any state), or null. */
async function getPackage(code) {
  return (await listPackages()).find((pkg) => pkg.code === code) || null;
}

/** What buying `pkg` grants, copied onto the order so later edits don't change it. */
const grantsOf = (pkg) => ({
  premium: Boolean(pkg?.premium),
  jobCredits: pkg?.jobCredits ?? null,
  profileViews: pkg?.profileViews ?? null,
  profileDownloads: pkg?.profileDownloads ?? null
});

/** A package as the client sees it. */
const toOffer = (pkg) => ({
  planType: pkg.code,
  amount: pkg.amount,
  currency: pkg.currency,
  label: pkg.label,
  jobCredits: pkg.jobCredits ?? null,
  profileViews: pkg.profileViews ?? null,
  profileDownloads: pkg.profileDownloads ?? null
});

/** The packages a user with `role` can buy now, oldest first. */
async function offersForRole(role) {
  return (await listPackages()).filter((pkg) => pkg.role === role && pkg.purchasable && pkg.active).map(toOffer);
}

/** The first package a user with `role` can buy (the one the checkout offers), or null. */
async function offerForRole(role) {
  return (await offersForRole(role))[0] || null;
}

/** "₹2,500" for an amount in paise. */
function formatInr(paise) {
  return `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

module.exports = { FREE_RECRUITER, listPackages, getPackage, grantsOf, toOffer, offersForRole, offerForRole, formatInr };
