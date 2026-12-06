import { matchesQuery } from './collections.js';

// Helpers for the Career roles page (roles candidates pick on the main site's "Set career goal").
// Pure functions, tested in careerRoles.test.js.

export const MAX_DAY_LINES = 6;
export const MAX_SKILLS = 8;

export const ROLE_TABS = [
  { key: 'all', label: 'All roles', test: () => true },
  { key: 'visible', label: 'Shown to candidates', test: (role) => Boolean(role.active) },
  { key: 'hidden', label: 'Hidden', test: (role) => !role.active }
];

export const DEFAULT_ROLE_SORT = { key: 'order', dir: 'asc' };

/** The day-in-the-role lines from a textarea: one per line, trimmed, empty lines dropped. */
export const toDayLines = (text) =>
  String(text ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** The skill names the admin typed, trimmed, empty boxes dropped; or an error (none, or a repeat). */
export function parseSkillNames(names) {
  const skills = [];
  for (const raw of names || []) {
    const name = String(raw ?? '').trim();
    if (!name) continue;
    if (skills.some((skill) => skill.toLowerCase() === name.toLowerCase())) return { error: `“${name}” is listed twice.` };
    skills.push(name);
  }
  if (skills.length === 0) return { error: 'Add at least one skill.' };
  return { value: skills };
}

/** A saved role as the form edits it; a new one starts with one empty skill box. */
export const toForm = (role) => ({
  title: role?.title || '',
  summary: role?.summary || '',
  dayText: (role?.dayInRole || []).join('\n'),
  skills: role?.skills?.length ? [...role.skills] : ['']
});

/** Validates the role form and returns `{ value }` for the API or `{ error }`. */
export function validateRoleForm(form) {
  const title = String(form?.title ?? '').trim();
  const summary = String(form?.summary ?? '').trim();
  if (!title) return { error: 'Enter a job title.' };
  if (!summary) return { error: 'Enter a one-line summary.' };
  const dayInRole = toDayLines(form?.dayText);
  if (dayInRole.length === 0) return { error: 'Add at least one line about a day in the role.' };
  if (dayInRole.length > MAX_DAY_LINES) return { error: `Use up to ${MAX_DAY_LINES} lines for a day in the role.` };
  const skills = parseSkillNames(form?.skills);
  if (skills.error) return { error: skills.error };
  if (skills.value.length > MAX_SKILLS) return { error: `Use up to ${MAX_SKILLS} skills.` };
  return { value: { title, summary, dayInRole, skills: skills.value } };
}

/** Filters career roles by visibility tab and search text across title, summary, skills, and day lines. */
export function filterRoles(roles, { tab = 'all', query = '' } = {}) {
  const pred = ROLE_TABS.find((t) => t.key === tab)?.test || ROLE_TABS[0].test;
  return (roles || []).filter((role) => {
    if (!pred(role)) return false;
    return matchesQuery([role.title, role.summary, ...(role.skills || []), ...(role.dayInRole || [])], query);
  });
}

/** Sorts career roles without mutating the source array. */
export function sortRoles(roles, { key = 'order', dir = 'asc' } = DEFAULT_ROLE_SORT) {
  const list = [...(roles || [])];
  if (key === 'order') return dir === 'desc' ? list.reverse() : list;
  const factor = dir === 'desc' ? -1 : 1;
  return list.sort((a, b) => {
    if (key === 'skills') {
      const diff = (a.skills?.length || 0) - (b.skills?.length || 0);
      return diff !== 0 ? diff * factor : String(a.title || '').localeCompare(String(b.title || ''));
    }
    if (key === 'status') {
      const diff = Number(Boolean(b.active)) - Number(Boolean(a.active));
      return diff !== 0 ? diff * factor : String(a.title || '').localeCompare(String(b.title || ''));
    }
    return String(a.title || '').localeCompare(String(b.title || '')) * factor;
  });
}

/** KPI summary counts across all career roles. */
export function summarizeRoles(roles) {
  const list = roles || [];
  let visible = 0;
  let totalSkills = 0;
  const uniqueSkills = new Set();
  for (const role of list) {
    if (role.active) visible += 1;
    const skills = role.skills || [];
    totalSkills += skills.length;
    for (const s of skills) {
      const norm = String(s || '').trim().toLowerCase();
      if (norm) uniqueSkills.add(norm);
    }
  }
  return {
    total: list.length,
    visible,
    hidden: list.length - visible,
    uniqueSkills: uniqueSkills.size,
    avgSkills: list.length > 0 ? (totalSkills / list.length).toFixed(1) : '0'
  };
}
