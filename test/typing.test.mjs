/* How the app tells typing from the pointer: see desktop/src/typing.js */
import test from 'node:test';
import assert from 'node:assert/strict';
import { typing } from '../desktop/src/typing.js';

test('typing is something done while the pointer is still', () => {
  const keys = typing();
  assert.equal(keys(0, 5000, false), true);
  assert.equal(keys(0, 300, false), false, 'that was the pointer');
  assert.equal(keys(4, 5000, false), false, 'nobody did anything');
});
test('in a game one click with the pointer at rest is no typing, and going on is', () => {
  const keys = typing();
  assert.equal(keys(0, 2000, true), false, 'a click after thinking about it');
  assert.equal(keys(1, 3000, true), false);
  assert.equal(keys(0, 5000, true), false, 'the next one');
  assert.equal(keys(0, 200, true), false, 'the pointer goes on');
  assert.equal(keys(0, 1500, true), false);
  assert.equal(keys(0, 2500, true), true, 'two seconds in a row are keys');
});
