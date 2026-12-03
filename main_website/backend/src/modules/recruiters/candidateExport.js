// "Download in Excel with all the data" (sheet case 16): candidates as a CSV that Excel opens
// (UTF-8 with a BOM). Contact details stay out, so the masked phone and email (case 17) can't be
// bypassed. Cells that start like a formula (= + - @) get a leading apostrophe, so a value typed by
// a candidate can't run as a formula in the recruiter's spreadsheet.

const HEADER = [
  'Name', 'Username', 'Latest education', 'Graduation', 'Verified skills (score/10)', 'Other skills (rating/10)',
  'Experience', 'Projects', 'Work modes', 'Job types', 'Locations', 'Resume uploaded', 'Intro video', 'Public profile'
];

function cell(value) {
  let text = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) || text.startsWith("'") ? `"${text.replace(/"/g, '""')}"` : text;
}

const list = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);

function latestEducation(profile) {
  return list(profile.education)
    .filter((edu) => edu.degree || edu.institute)
    .sort((a, b) => String(b.endDate || '').localeCompare(String(a.endDate || '')))[0] || null;
}

/** One CSV row per profile, in the order given. `publicBase` builds public profile links. */
function candidatesCsv(profiles, { publicBase = '' } = {}) {
  const rows = profiles.map((profile) => {
    const edu = latestEducation(profile);
    const skills = list(profile.skills).filter((skill) => skill.name);
    const verified = skills.filter((skill) => Number(skill.verifiedRating) > 0);
    const others = skills.filter((skill) => !(Number(skill.verifiedRating) > 0));
    const locations = profile.openToAnyLocation ? ['Open to any location', ...list(profile.preferredLocations)] : list(profile.preferredLocations);
    return [
      profile.name,
      profile.username ? `@${profile.username}` : '',
      edu ? [edu.degree, edu.fieldOfStudy, edu.institute].filter(Boolean).join(', ') : '',
      edu?.endDate ? String(edu.endDate).slice(0, 4) : '',
      verified.map((skill) => `${skill.name} ${skill.verifiedRating}/10`).join('; '),
      others.map((skill) => `${skill.name} ${Number(skill.rating) || 1}/10`).join('; '),
      list(profile.experience).map((exp) => [exp.designation, exp.companyName].filter(Boolean).join(' at ')).filter(Boolean).join('; '),
      list(profile.projects).map((project) => project.title).filter(Boolean).join('; '),
      list(profile.preferredWorkModes).join('; '),
      list(profile.preferredWorkTypes).join('; '),
      locations.join('; '),
      profile.resumeUrl ? 'Yes' : 'No',
      profile.introVideoUrl ? 'Yes' : 'No',
      profile.publicProfile && profile.username && publicBase ? `${publicBase}/u/${profile.username}` : ''
    ].map(cell).join(',');
  });
  return `﻿${[HEADER.map(cell).join(','), ...rows].join('\r\n')}`;
}

module.exports = { HEADER, candidatesCsv, cell };
