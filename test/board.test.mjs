/* The pinboard: who hangs there, which strings go where, and what it says about them */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { PHOTO, boardName, boardOf, drawBoard, drawNamed, knotOf, whyOf } from '../player/board.js';
import { KEEPS, SORE, cleanTies, remember } from '../player/ties.js';
import { say } from '../plugin/src/words.js';

const ids = packs.map(p => p.id),
  save = {
    bonds: { 'moby|rollo': 12, 'gus|rollo': -6, 'cobble|rollo': 6, 'bruno|gus': 6 },
    ties: {
      'gus|rollo': {
        f: { by: 'gus', day: '2026-12-26', tries: 1, last: '2026-12-28' },
        l: [
          ['play', 'rollo', '2026-12-20'],
          ['rob', 'gus', '2026-12-26'],
        ],
      },
      'bruno|gus': {
        l: [
          ['trick', 'gus', '2026-12-29'],
          ['music', 'gus', '2026-12-28'],
        ],
      },
    },
  },
  words = { t: say, name: id => id[0].toUpperCase() + id.slice(1), today: '2026-12-29' };

test('friends, best friends and rivals each have a string, everybody else has none', () => {
  assert.equal(knotOf(save, 'rollo', 'moby'), 'best');
  assert.equal(knotOf(save, 'rollo', 'cobble'), 'friends');
  assert.equal(knotOf(save, 'gus', 'rollo'), 'rivals');
  assert.equal(knotOf(save, 'gus', 'nook'), '');
  const all = boardOf(save, ids);
  assert.equal(all.strings.length, 5, 'and Brick and Nimbo came like that');
  assert.deepEqual(boardOf(save, ['gus', 'nook']).strings, [], 'only those who are here count');
});
test('every photo is on the board, and none lies on another', () => {
  for (let n = 2; n <= ids.length; n++) {
    const { w, h, photos } = boardOf(save, ids.slice(0, n));
    assert.deepEqual(photos.map(p => p.id).sort(), ids.slice(0, n).sort());
    for (const p of photos) {
      assert.ok(p.x >= 0 && p.y >= 0 && p.x + PHOTO.w <= w && p.y + PHOTO.h <= h, `${n}: ${p.id}`);
      for (const q of photos)
        assert.ok(p === q || Math.abs(p.x - q.x) >= PHOTO.w || Math.abs(p.y - q.y) >= PHOTO.h, `${n}: ${p.id} and ${q.id}`);
    }
  }
});
test('it says why: what was nice for friends, what was not for rivals, and how far he is with saying sorry', () => {
  assert.deepEqual(whyOf(save, 'rollo', 'gus', words), [
    'Gus took something from Rollo. Saturday.',
    'Gus has said sorry 1 of 3 times.',
  ]);
  assert.deepEqual(whyOf(save, 'gus', 'bruno', words), ['Made music together. Yesterday.']);
  assert.deepEqual(whyOf(save, 'gus', 'nook', words), []);
});
test('the board by its name is the same board, whatever they are called', () => {
  const board = boardOf(save, ids),
    look = p => [p.wear[0].id, p.colours[0]?.id || ''],
    name = boardName(board, Object.fromEntries(packs.map(p => [p.id, [...look(p), 'A; b, ~é']])));
  assert.doesNotMatch(name, / /);
  let said = '';
  const none = text => ((said = text), { wide: 0, dots: [] });
  assert.deepEqual(
    drawNamed(packs, `${name}gus`, none).px,
    drawBoard(packs, board, p => p.dress(p.wear[0].id, p.colours[0]?.id), 'gus').px,
  );
  assert.equal(said, 'A; b, ~é');
});
test('small things never push out what they hold against each other, nor the other way round', () => {
  const one = { bonds: {} },
    kinds = ['play', 'cosy', 'share', 'music', 'help'];
  remember(one, 'gus|rollo', 'rob', 'gus', '2026-12-01');
  for (const k of kinds) for (const who of ['gus', 'rollo']) remember(one, 'gus|rollo', k, who, '2026-12-02');
  const l = one.ties['gus|rollo'].l;
  assert.equal(l.length, KEEPS + 1);
  assert.equal(l.filter(m => SORE.includes(m[0])).length, 1);
  assert.deepEqual(cleanTies(one.ties)['gus|rollo'].l, l);
});
