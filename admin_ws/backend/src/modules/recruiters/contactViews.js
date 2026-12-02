// How often, and how soon after a candidate applies, each company's recruiters press the eye to
// see a candidate's phone and email (main backend ContactReveal rows, one per press). Pure
// shaping; the SQL is in recruiter.controller.js getAllRecruiters.

const HOUR_MS = 60 * 60 * 1000;

function median(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

const time = (value) => {
  const t = value ? new Date(value).getTime() : NaN;
  return Number.isFinite(t) ? t : null;
};

/**
 * rows: one per company and candidate: { companyId, profileId, views, firstViewedAt, lastViewedAt,
 * appliedAt (of the application the first look was about) }.
 * applicants: Map companyId → how many different candidates applied to its jobs.
 * Returns a Map companyId → { views, candidates, applicants, lastViewedAt, medianHoursToFirstView }.
 */
function summariseContactViews(rows = [], applicants = new Map()) {
  const byCompany = new Map();
  for (const row of rows) {
    const entry = byCompany.get(row.companyId) || { views: 0, candidates: 0, lastViewedAt: null, delays: [] };
    entry.views += Number(row.views) || 0;
    entry.candidates += 1;
    const last = time(row.lastViewedAt);
    if (last !== null && (entry.lastViewedAt === null || last > entry.lastViewedAt)) entry.lastViewedAt = last;
    const first = time(row.firstViewedAt);
    const applied = time(row.appliedAt);
    if (first !== null && applied !== null) entry.delays.push(Math.max(0, first - applied) / HOUR_MS);
    byCompany.set(row.companyId, entry);
  }
  const out = new Map();
  const ids = new Set([...byCompany.keys(), ...applicants.keys()]);
  for (const id of ids) {
    const entry = byCompany.get(id);
    const hours = entry ? median(entry.delays) : null;
    out.set(id, {
      views: entry ? entry.views : 0,
      candidates: entry ? entry.candidates : 0,
      applicants: applicants.get(id) || 0,
      lastViewedAt: entry && entry.lastViewedAt !== null ? new Date(entry.lastViewedAt).toISOString() : null,
      medianHoursToFirstView: hours === null ? null : Math.round(hours * 10) / 10
    });
  }
  return out;
}

const EMPTY = Object.freeze({ views: 0, candidates: 0, applicants: 0, lastViewedAt: null, medianHoursToFirstView: null });

module.exports = { summariseContactViews, EMPTY_CONTACT_VIEWS: EMPTY };
