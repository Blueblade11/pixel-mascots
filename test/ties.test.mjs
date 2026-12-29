/* Who becomes whose friend, who falls out, and what it takes to make up */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BEST,
  FEUDS,
  FRIENDS,
  RIVALS,
  ROOM,
  bestOf,
  bondOf,
  cleanTies,
  cooled,
  feudOf,
  feuds,
  friendsOf,
  happen,
  makeUp,
  newDay,
  sortOut,
  tieOf,
  tried,
  tryAt,
} from '../player/ties.js';
import { cleanSave, mergeSaves } from '../player/rules.js';
import { shakeOf } from '../player/friends.js';
import { PAIRS } from '../player/pairs.js';
import { packs } from '../dist/pixel-mascots.mjs';

const day = n => new Date(Date.UTC(2026, 0, 1 + n)).toISOString().slice(0, 10),
  fresh = () => ({ bonds: {}, ties: {} }),
  nice = (save, k, n, o) => happen(save, k, 4, { kind: 'play', who: k.split('|')[0], today: day(n), ...o });

test('one evening makes nobody a friend, a few days do', () => {
  const s = fresh();
  for (let i = 0; i < 50; i++) nice(s, 'bruno|gus', 0);
  assert.equal(bondOf(s, 'bruno|gus'), 2);
  assert.equal(nice(s, 'bruno|gus', 1), '');
  assert.equal(nice(s, 'bruno|gus', 2), 'friends');
  assert.equal(bondOf(s, 'bruno|gus'), FRIENDS);
  /* and from there it is slower */
  let came = '',
    n = 3;
  for (; !came && n < 30; n++) came = nice(s, 'bruno|gus', n);
  assert.equal(came, 'best');
  assert.equal(n, 8);
  assert.equal(bestOf(s, 'gus'), 'bruno');
  assert.ok(bondOf(s, 'bruno|gus') >= BEST);
});
test('somebody has room for a few real friends, and gets on with the others', () => {
  const s = fresh();
  for (const q of ['b', 'c', 'd', 'e', 'f']) for (let i = 0; i < 9; i++) nice(s, `a|${q}`, i);
  assert.equal(friendsOf(s, 'a').length, ROOM);
  assert.equal(bondOf(s, 'a|f'), FRIENDS - 1);
});
test('watching somebody is nice, and makes no friend', () => {
  const s = fresh();
  for (let i = 0; i < 20; i++) nice(s, 'bruno|moby', i, { small: true });
  assert.equal(bondOf(s, 'bruno|moby'), 2);
});
test('who robs somebody has fallen out with him, but not with everybody at once', () => {
  const s = fresh(),
    rob = (k, n) => happen(s, k, -1, { kind: 'rob', who: 'gus', today: day(n), temper: true, sorry: true });
  assert.equal(rob('gus|rollo', 0), 'feud');
  assert.deepEqual(feudOf(s, 'gus|rollo'), { by: 'gus', day: day(0), tries: 0, last: '' });
  assert.deepEqual(tieOf(s, 'gus|rollo').l, [['rob', 'gus', day(0)]]);
  assert.equal(rob('gus|moby', 0), '', 'one a day');
  assert.ok(feuds(s, ['gus', 'rollo', 'moby']).length <= FEUDS);
  /* the last place is kept for whoever can say sorry */
  const other = { kind: 'rob', who: 'moby', today: day(1), temper: true };
  assert.equal(happen(fresh(), 'moby|rollo', -1, { ...other, here: ['moby', 'rollo'] }), 'feud');
  assert.equal(happen(fresh(), 'moby|rollo', -1, other), '', 'Brick and Nimbo are here');
  /* friends don't fall out over a snack */
  for (let i = 0; i < 4; i++) nice(s, 'bruno|gus', i);
  assert.equal(rob('bruno|gus', 5), '');
  assert.ok(bondOf(s, 'bruno|gus') >= FRIENDS - 1);
  /* and nothing else makes it better or worse meanwhile */
  nice(s, 'gus|rollo', 1);
  assert.ok(bondOf(s, 'gus|rollo') <= RIVALS);
});
test('three times, each on another day, and the third one is good enough', () => {
  const s = fresh();
  happen(s, 'gus|rollo', -1, { kind: 'rob', who: 'gus', today: day(0), temper: true, sorry: true });
  assert.equal(tryAt(s, 'gus', 'rollo', day(0)), 0, 'not on the same day');
  assert.equal(tryAt(s, 'rollo', 'gus', day(1)), 0, 'not the one who was robbed');
  for (const n of [1, 2, 3]) {
    assert.equal(tryAt(s, 'gus', 'rollo', day(n)), n);
    assert.equal(tried(s, 'gus', 'rollo', day(n)), n === 3);
    assert.equal(tryAt(s, 'gus', 'rollo', day(n)), 0, 'once a day');
  }
  assert.equal(feudOf(s, 'gus|rollo'), null);
  assert.equal(bondOf(s, 'gus|rollo'), 1);
  assert.equal(tieOf(s, 'gus|rollo').l.at(-1)[0], 'sorry');
  /* they leave each other in peace for a while */
  assert.equal(happen(s, 'gus|rollo', -1, { kind: 'rob', who: 'gus', today: day(4), temper: true, sorry: true }), '');
});
test('it always ends', () => {
  const s = fresh();
  newDay(s, day(0));
  assert.deepEqual(feuds(s), ['brick|nimbo']); // those two came here with it
  assert.equal(cooled(s, 'brick|nimbo', day(6)), false);
  assert.equal(cooled(s, 'brick|nimbo', day(7)), true);
  assert.equal(newDay(s, day(9)), false);
  assert.equal(newDay(s, day(10)), true);
  assert.deepEqual(feuds(s), []);
  newDay(s, day(11));
  assert.deepEqual(feuds(s), [], 'and it stays that way');
  happen(s, 'gus|rollo', -1, { kind: 'rob', who: 'gus', today: day(20), temper: true, sorry: true });
  newDay(s, day(12)); // a clock that was wrong
  assert.equal(feudOf(s, 'gus|rollo').day, day(12));
  makeUp(s, 'gus|rollo', 'over', 'rollo', day(13));
  assert.equal(tieOf(s, 'gus|rollo').f, undefined);
});
test('what is saved is cleaned, and an old save keeps the closest friends', () => {
  const ok = { l: [['play', 'gus', day(1)]], up: day(1), got: 2, f: { by: 'gus', day: day(1), tries: 1, last: day(1) } };
  assert.deepEqual(cleanTies({ 'gus|rollo': ok }), { 'gus|rollo': ok });
  assert.deepEqual(
    cleanTies({ 'rollo|gus': ok, 'gus|rollo': { l: [['nonsense', 'gus', day(1)], ['play', 'moby', day(1)], 3], f: 7 }, x: 1 }),
    { 'gus|rollo': { l: [] } },
  );
  const many = Object.fromEntries(['b', 'c', 'd', 'e', 'f'].map((q, i) => [`a|${q}`, 12 - i])),
    kept = sortOut(many);
  assert.deepEqual(kept, { 'a|b': 5, 'a|c': 5, 'a|d': 5, 'a|e': 4, 'a|f': 4 });
  /* only once */
  const a = cleanSave({ bonds: { 'gus|rollo': 9 }, ties: { 'gus|rollo': ok } }, packs);
  assert.equal(a.bonds['gus|rollo'], 9);
  const b = cleanSave({}, packs),
    both = mergeSaves(a, b, packs);
  assert.deepEqual(both.ties['gus|rollo'], ok);
});
test('every pair has a handshake of its own, and it never changes', () => {
  const ids = packs.map(p => p.id),
    all = ids.flatMap((a, i) => ids.slice(i + 1).map(b => shakeOf(a, b)));
  for (const l of all) assert.equal(new Set(l).size, 3);
  assert.deepEqual(shakeOf('gus', 'rollo'), shakeOf('rollo', 'gus'));
  assert.ok(new Set(all.map(l => l.join())).size > 20);
});
test('what only two of them do needs both of them', () => {
  for (const [id, x] of Object.entries(PAIRS)) {
    const l = packs.map(pack => ({ pack })).filter(p => x.lead(p));
    assert.equal(l.length, 2, id);
    assert.ok(x.with(l[0], l[1]) && x.with(l[1], l[0]) && !x.with(l[0], l[0]), id);
  }
});
