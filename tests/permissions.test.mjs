import test from 'node:test';
import assert from 'node:assert/strict';
import { can } from '../src/lib/permissions.mjs';

test('viewer cannot edit workspace content', () => {
  assert.equal(can('viewer', 'editContent'), false);
});

test('editor can edit workspace content', () => {
  assert.equal(can('editor', 'editContent'), true);
});
