// Sorting and filtering for the Companies list. Pure functions, tested in companies.test.js.
import { matchesQuery } from './collections.js';
import { formatDate, plural } from './format.js';
import { COMPANY_TABS } from './verification.js';

/** Newest registered company first: what the list shows until you pick another order. */
export const DEFAULT_SORT = { key: 'registered', dir: 'desc' };
export const DEFAULT_FILTERS = { jobs: 'all', submitted: 'all', active: 'all' };

// Pending first, then rejected, not submitted, approved: the order that puts work at the top.
const STATUS_RANK = { PENDING: 0, REJECTED: 1, NOT_SUBMITTED: 2, APPROVED: 3 };

const timeOf = (iso) => {
  const time = Date.parse(iso);
  return Number.isNaN(time) ? null : time;
};
const jobCount = (company) => (company.jobs || []).length;

/** A company whose recruiter used the portal in the last ACTIVE_DAYS days counts as active. */
export const ACTIVE_DAYS = 7;
const DAY_MS = 24 * 60 * 60 * 1000;
export function isRecentlyActive(company, now = Date.now(), days = ACTIVE_DAYS) {
  const time = timeOf(company.lastActiveAt);
  return time !== null && now - time <= days * DAY_MS;
}

/**
 * When the recruiter last used the portal, in words: "Active in the last hour", "Active 3 hours ago",
 * "Active yesterday", "Active 5 days ago", "Last active 2 Oct 2026", or "Not seen yet" (no visit
 * recorded; tracking started on 2 Dec 2026).
 */
export function lastActiveText(value, now = Date.now()) {
  const time = timeOf(value);
  if (time === null) return 'Not seen yet';
  const hours = Math.floor(Math.max(0, now - time) / (60 * 60 * 1000));
  if (hours < 1) return 'Active in the last hour';
  if (hours < 24) return `Active ${plural(hours, 'hour')} ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Active yesterday';
  if (days < 30) return `Active ${days} days ago`;
  return `Last active ${formatDate(value)}`;
}
export const contactName = (company) => String(company.company?.recruiterName || '').trim();

// A company with no registration date counts as the oldest. Ties go by id, which starts with the creation
// time in hex, so the order is total and stable.
const idOrder = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
function compareAge(a, b) {
  const ta = timeOf(a.registeredAt) ?? -Infinity;
  const tb = timeOf(b.registeredAt) ?? -Infinity;
  return ta !== tb ? (ta < tb ? -1 : 1) : idOrder(a, b);
}
const newestFirst = (a, b) => compareAge(b, a);

// `get` returns the value to sort by; null means "nothing to sort by" and sorts last in either direction.
const COLUMNS = {
  registered: { get: (c) => timeOf(c.registeredAt) },
  name: { get: (c) => String(c.companyName || '').toLowerCase(), text: true },
  contact: { get: (c) => contactName(c).toLowerCase() || null, text: true },
  status: { get: (c) => STATUS_RANK[c.verificationStatus] ?? 99 },
  jobs: { get: jobCount },
  submitted: { get: (c) => timeOf(c.verificationSubmittedAt) },
  active: { get: (c) => timeOf(c.lastActiveAt) }
};

/** A sorted copy. Ties and blanks fall back to newest first, so the order is always stable. */
export function sortCompanies(list, sort = DEFAULT_SORT) {
  const { get, text } = COLUMNS[sort.key] || COLUMNS.registered;
  const direction = sort.dir === 'asc' ? 1 : -1;
  const blank = (company) => get(company) === null || get(company) === undefined;
  const compare = (a, b) => {
    const base = text ? get(a).localeCompare(get(b)) : get(a) - get(b);
    return base * direction || newestFirst(a, b);
  };
  return [...list.filter((c) => !blank(c))].sort(compare).concat([...list.filter(blank)].sort(newestFirst));
}

/** The tab (status), the search box and the column filters, all together. `active`: 'recent' | 'quiet' | 'all'. */
export function filterCompanies(list, { tab = 'all', query = '', jobs = 'all', submitted = 'all', active = 'all', now = Date.now() } = {}) {
  const inTab = (COMPANY_TABS.find((t) => t.key === tab) || COMPANY_TABS[0]).test;
  return list.filter((company) => {
    if (!inTab(company)) return false;
    if (jobs === 'with' && jobCount(company) === 0) return false;
    if (jobs === 'none' && jobCount(company) > 0) return false;
    if (submitted === 'yes' && !company.verificationSubmittedAt) return false;
    if (submitted === 'no' && company.verificationSubmittedAt) return false;
    if (active === 'recent' && !isRecentlyActive(company, now)) return false;
    if (active === 'quiet' && isRecentlyActive(company, now)) return false;
    return matchesQuery([company.companyName, company.email, contactName(company), company.company?.industry, company.company?.location], query);
  });
}

/**
 * How often the company's recruiters pressed the eye to see applicants' phone and email
 * (`contactViews` from GET /api/recruiter): "12 times for 8 of 20 applicants", "Not yet · 3 applicants",
 * "No applicants yet".
 */
export function contactViewsText(views) {
  const applicants = views?.applicants || 0;
  if (!views || (!views.views && !applicants)) return 'No applicants yet';
  if (!views.views) return `Not yet · ${plural(applicants, 'applicant')}`;
  return `${plural(views.views, 'time')} for ${views.candidates} of ${plural(applicants, 'applicant')}`;
}

/** The median time from applying to the first look: "Usually 3 hours after applying"; '' when unknown. */
export function firstLookText(hours) {
  if (hours === null || hours === undefined || !Number.isFinite(Number(hours))) return '';
  const h = Number(hours);
  if (h < 1) return 'Usually within an hour of applying';
  if (h < 48) return `Usually ${plural(Math.round(h), 'hour')} after applying`;
  return `Usually ${plural(Math.round(h / 24), 'day')} after applying`;
}

const SORT_LABELS = {
  'registered:desc': 'newest registered first',
  'registered:asc': 'oldest registered first',
  'name:asc': 'company A → Z',
  'name:desc': 'company Z → A',
  'contact:asc': 'contact A → Z',
  'contact:desc': 'contact Z → A',
  'status:asc': 'needs review first',
  'status:desc': 'approved first',
  'jobs:desc': 'most jobs first',
  'jobs:asc': 'fewest jobs first',
  'submitted:desc': 'newest submission first',
  'submitted:asc': 'oldest submission first',
  'active:desc': 'most recently active first',
  'active:asc': 'longest inactive first'
};

/** "newest registered first": the order, in words, for the line above the table. */
export const describeSort = (sort) => SORT_LABELS[`${sort.key}:${sort.dir}`] || SORT_LABELS['registered:desc'];

/** True when the list is in its default order with no column filter and no status tab. */
export const isDefaultView = ({ sort, filters, tab }) =>
  sort.key === DEFAULT_SORT.key && sort.dir === DEFAULT_SORT.dir && filters.jobs === 'all' && filters.submitted === 'all' && (filters.active ?? 'all') === 'all' && tab === 'all';
