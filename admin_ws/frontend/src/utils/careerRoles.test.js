import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSkillNames, toDayLines, toForm } from './careerRoles.js';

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
