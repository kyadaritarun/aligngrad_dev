// How many full profiles of non-applicants a company may open, and how many candidates it may
// export (sheet case 16). The allowance is the free tier (Package RECRUITER_FREE) plus every
// package the recruiter bought that still runs (PaymentTransaction.validUntil null or ahead), each
// as granted at purchase (PaymentTransaction.grants). Any unlimited (null) part makes the whole
// allowance unlimited, which is the default until an admin sets numbers. Each candidate counts
// once per company (ProfileView / ProfileDownload).
const { FREE_RECRUITER, getPackage, grantsOf } = require('../payments/plans');

const total = (parts) => (parts.some((part) => part === null || part === undefined) ? null : parts.reduce((sum, part) => sum + part, 0));

/**
 * Views and downloads count since the last time one of the recruiter's plans ended (its views and
 * downloads went with it), or from the beginning when none has ended. Plans still running add up
 * with the free tier, as before.
 */
function countingSince(paid, now) {
  const ends = paid.filter((order) => order.validUntil && new Date(order.validUntil) <= now).map((order) => new Date(order.validUntil).getTime());
  return ends.length > 0 ? new Date(Math.max(...ends)) : null;
}

/** { profileViews: { limit, used }, profileDownloads: { limit, used } }; limit null = unlimited. */
async function companyAllowance(prisma, company, now = new Date()) {
  const [free, paid] = await Promise.all([
    getPackage(FREE_RECRUITER),
    prisma.paymentTransaction.findMany({ where: { userId: company.userId, status: 'PAID' } })
  ]);
  const running = paid.filter((order) => !order.validUntil || new Date(order.validUntil) > now);
  const since = countingSince(paid, now);
  const inPeriod = { companyId: company.id, ...(since ? { createdAt: { gte: since } } : {}) };
  const [viewed, downloaded] = await Promise.all([
    prisma.profileView.count({ where: inPeriod }),
    prisma.profileDownload.count({ where: inPeriod })
  ]);
  // Orders from before packages were editable have no grants: use the package as it is now.
  const grants = await Promise.all(running.map(async (order) => order.grants || grantsOf(await getPackage(order.planType))));
  return {
    profileViews: { limit: total([free?.profileViews ?? null, ...grants.map((g) => g.profileViews)]), used: viewed },
    profileDownloads: { limit: total([free?.profileDownloads ?? null, ...grants.map((g) => g.profileDownloads)]), used: downloaded }
  };
}

/** Opens one more profile if the allowance allows: { ok } or { ok: false, limit, used }. Re-opening is free. */
async function useProfileView(prisma, company, profileId) {
  if (await prisma.profileView.findFirst({ where: { companyId: company.id, profileId } })) return { ok: true };
  const { profileViews } = await companyAllowance(prisma, company);
  if (profileViews.limit !== null && profileViews.used >= profileViews.limit) return { ok: false, ...profileViews };
  await prisma.profileView.createMany({ data: [{ companyId: company.id, profileId }], skipDuplicates: true });
  return { ok: true };
}

/**
 * Records an export of `profileIds` if the allowance covers the ones not exported before:
 * { ok, newCount } or { ok: false, newCount, remaining }.
 */
async function useProfileDownloads(prisma, company, profileIds) {
  const ids = [...new Set(profileIds)];
  const earlier = await prisma.profileDownload.findMany({ where: { companyId: company.id, profileId: { in: ids } } });
  const seen = new Set(earlier.map((row) => row.profileId));
  const fresh = ids.filter((id) => !seen.has(id));
  const { profileDownloads } = await companyAllowance(prisma, company);
  if (profileDownloads.limit !== null && profileDownloads.used + fresh.length > profileDownloads.limit) {
    return { ok: false, newCount: fresh.length, remaining: Math.max(0, profileDownloads.limit - profileDownloads.used) };
  }
  if (fresh.length) await prisma.profileDownload.createMany({ data: fresh.map((profileId) => ({ companyId: company.id, profileId })), skipDuplicates: true });
  return { ok: true, newCount: fresh.length };
}

const usedUp = (part) => part.limit !== null && part.used >= part.limit;

/**
 * Which of `candidates` ({ id, userId }) the company can no longer open in full or download,
 * because that part of its allowance is used up: { profiles: Set, resumes: Set } of profile ids.
 * Candidates it opened or downloaded before stay open. `loadIsFree` (async, called only when
 * something is used up) gives a check for the company's own candidates, which are always free.
 */
async function lockedCandidates(prisma, company, candidates, loadIsFree) {
  const locked = { profiles: new Set(), resumes: new Set() };
  if (!company || candidates.length === 0) return locked;
  const allowance = await companyAllowance(prisma, company);
  const viewsOut = usedUp(allowance.profileViews);
  const downloadsOut = usedUp(allowance.profileDownloads);
  if (!viewsOut && !downloadsOut) return locked;
  const isFree = await loadIsFree();
  const ids = candidates.filter((candidate) => !isFree(candidate)).map((candidate) => candidate.id);
  if (ids.length === 0) return locked;
  const [viewed, downloaded] = await Promise.all([
    viewsOut ? prisma.profileView.findMany({ where: { companyId: company.id, profileId: { in: ids } } }) : [],
    downloadsOut ? prisma.profileDownload.findMany({ where: { companyId: company.id, profileId: { in: ids } } }) : []
  ]);
  const opened = new Set(viewed.map((row) => row.profileId));
  const got = new Set(downloaded.map((row) => row.profileId));
  for (const id of ids) {
    if (viewsOut && !opened.has(id)) locked.profiles.add(id);
    if (downloadsOut && !got.has(id)) locked.resumes.add(id);
  }
  return locked;
}

module.exports = { companyAllowance, useProfileView, useProfileDownloads, lockedCandidates };
