import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterRoles, parseSkillNames, sortRoles, summarizeRoles, toDayLines, toForm, validateRoleForm } from './careerRoles.js';

test('day lines: one per line, trimmed, empty lines dropped', () => {
  assert.deepEqual(toDayLines(' Pulls data with SQL \n\nUpdates a dashboard\n  '), ['Pulls data with SQL', 'Updates a dashboard']);
  assert.deepEqual(toDayLines(''), []);
});

test('skill names: trimmed, empty boxes ignored, each name once', () => {
  assert.deepEqual(parseSkillNames([' SQL ', '', 'Excel']), { value: ['SQL', 'Excel'] });
  assert.match(parseSkillNames(['SQL', 'sql']).error, /twice/);
  assert.match(parseSkillNames(['', '  ']).error, /at least one/);
});

test('a saved role fills the form; a new one starts with one empty skill box', () => {
  assert.deepEqual(toForm({ title: 'BI Analyst', summary: 'S', dayInRole: ['A', 'B'], skills: ['SQL', 'Power BI'] }), {
    title: 'BI Analyst', summary: 'S', dayText: 'A\nB', skills: ['SQL', 'Power BI']
  });
  assert.deepEqual(toForm(null).skills, ['']);
});

test('validateRoleForm trims inputs and enforces line and skill limits', () => {
  assert.match(validateRoleForm({ title: ' ', summary: 'S', dayText: 'A', skills: ['SQL'] }).error, /job title/);
  assert.match(validateRoleForm({ title: 'T', summary: 'S', dayText: '1\n2\n3\n4\n5\n6\n7', skills: ['SQL'] }).error, /up to 6/);
  assert.deepEqual(
    validateRoleForm({ title: ' Data Analyst ', summary: ' Turns raw data into insights ', dayText: 'Run SQL\nBuild charts', skills: [' SQL ', 'Tableau'] }),
    { value: { title: 'Data Analyst', summary: 'Turns raw data into insights', dayInRole: ['Run SQL', 'Build charts'], skills: ['SQL', 'Tableau'] } }
  );
});

test('filterRoles filters by visibility tab and matches title, summary, skills, or responsibilities', () => {
  const sample = [
    { id: '1', title: 'Frontend Developer', summary: 'Builds UIs', skills: ['React', 'CSS'], dayInRole: ['Fix UI bugs'], active: true },
    { id: '2', title: 'Backend Engineer', summary: 'Builds APIs', skills: ['Node.js', 'SQL'], dayInRole: ['Design schemas'], active: false }
  ];
  assert.equal(filterRoles(sample, { tab: 'visible' }).length, 1);
  assert.equal(filterRoles(sample, { tab: 'hidden' })[0].id, '2');
  assert.equal(filterRoles(sample, { tab: 'all', query: 'react' })[0].id, '1');
  assert.equal(filterRoles(sample, { tab: 'all', query: 'schemas' })[0].id, '2');
});

test('sortRoles sorts by title, skill count, or visibility without mutating input', () => {
  const sample = [
    { id: '1', title: 'Software Developer', skills: ['JS', 'Python', 'React', 'Java'], active: false },
    { id: '2', title: 'Data Analyst', skills: ['SQL', 'Excel'], active: true }
  ];
  assert.equal(sortRoles(sample, { key: 'title', dir: 'asc' })[0].id, '2');
  assert.equal(sortRoles(sample, { key: 'skills', dir: 'desc' })[0].id, '1');
  assert.equal(sortRoles(sample, { key: 'status', dir: 'asc' })[0].id, '2');
  assert.equal(sample[0].id, '1');
});

test('summarizeRoles computes totals, visibility split, and unique skill count', () => {
  const stats = summarizeRoles([
    { active: true, skills: ['JavaScript', 'React'] },
    { active: false, skills: ['javascript', 'SQL'] }
  ]);
  assert.deepEqual(stats, { total: 2, visible: 1, hidden: 1, uniqueSkills: 3, avgSkills: '2.0' });
});
