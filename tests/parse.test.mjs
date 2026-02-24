import test from 'node:test';
import assert from 'node:assert/strict';
import { parseWithAI } from '../src/lib/ai.mjs';

test('parse task text into task object', () => {
  const result = parseWithAI({ workspaceId: '11111111-1111-1111-1111-111111111111', text: 'Hívd fel a könyvelőt' });
  assert.equal(result.type, 'task');
  assert.equal(result.task.title, 'Hívd fel a könyvelőt');
});

test('parse calendar hint into event object', () => {
  const result = parseWithAI({ workspaceId: '11111111-1111-1111-1111-111111111111', text: 'Holnap meeting 10:00' });
  assert.equal(result.type, 'event');
});
