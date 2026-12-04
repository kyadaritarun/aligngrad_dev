import { test } from 'node:test';
import assert from 'node:assert/strict';
import { orThrow } from './apiResult.js';

test('a successful answer passes through', () => {
  const data = { success: true, role: { id: 'r1' } };
  assert.equal(orThrow(data), data);
});

test('a failed answer becomes an Error with the server message, or the fallback', () => {
  assert.throws(() => orThrow({ success: false, error: '“Pro” has been bought once, so it can’t be deleted.' }), /bought once/);
  assert.throws(() => orThrow({ success: false }), /Something went wrong/);
  assert.throws(() => orThrow(undefined), /Something went wrong/);
});
