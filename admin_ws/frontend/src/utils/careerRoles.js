// Helpers for the Career roles page (roles candidates pick on the main site's "Set career goal").
// Pure functions, tested in careerRoles.test.js.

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
