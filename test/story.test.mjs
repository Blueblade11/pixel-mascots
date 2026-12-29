/* The story in small parts: when the next one comes, what is remembered of it, and where it lies in the book. What it looks like is
   not to be tested here */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { cleanMoment } from '../desktop/main/journal.js';
import { Photographer } from '../desktop/src/photographer.js';
import { newsOf } from '../desktop/src/shelves.js';
import { WORDS } from '../desktop/src/words.js';
import { cleanSave, mergeSaves } from '../player/rules.js';
import { FRIENDS, PARTS, PATIENCE, cleanStory, far, mergeStory, nextPart, tell, waitsFor } from '../player/story.js';
import { GIFTS, treasures } from '../player/treasures.js';

const day = n => `2026-12-${String(n).padStart(2, '0')}`,
  /* told on these days, by these */
  story = (days, by = ['gus', 'moby', 'rollo', 'bruno', 'gus', 'moby']) => {
    const s = cleanStory();
    days.forEach((d, i) => tell(s, { by: by[i], egg: 'x', day: day(d) }));
    return s;
  };

test('it begins once they are no strangers, and goes on one part a day until its end', () => {
  const s = cleanStory();
  assert.equal(nextPart(s, day(1), FRIENDS - 1), 0);
  assert.equal(nextPart(s, day(1), FRIENDS), 1);
  for (let n = 1; n <= PARTS + 1; n++) {
    assert.equal(nextPart(s, day(n * 2), 99), n);
    tell(s, { by: 'gus', egg: 'x', day: day(n * 2) });
    assert.equal(nextPart(s, day(n * 2), 99), 0, 'not twice on a day');
  }
  assert.ok(s.end);
  assert.equal(far(s), PARTS + 1);
  assert.equal(nextPart(s, day(31), 99), 0);
});
test('nothing runs out: weeks later it goes on where it was', () => assert.equal(nextPart(story([1, 2]), '2027-03-01', 99), 3));
test('a clock that was put back does not tell anything twice', () => assert.equal(nextPart(story([20]), day(3), 99), 0));

test('somebody new is waited for, but not for long, and alone it goes on as well', () => {
  const s = story([1]);
  assert.ok(waitsFor(s, 'gus', ['moby'], 0));
  assert.ok(!waitsFor(s, 'moby', ['gus'], 0));
  assert.ok(!waitsFor(s, 'gus', ['moby'], PATIENCE));
  assert.ok(!waitsFor(s, 'gus', [], 0));
  assert.ok(!waitsFor(story([1, 2, 3, 4, 5]), 'gus', ['nook'], 0), 'anybody may dig');
});

test('what is saved can be broken, and then as much of it stays as makes sense', () => {
  const none = { id: 'map', parts: [] };
  for (const x of [null, 7, 'x', [], { id: 'other', parts: story([1]).parts }, { id: 'map', parts: 'x' }])
    assert.deepEqual(cleanStory(x), none);
  const s = story([1, 2, 3]);
  assert.deepEqual(cleanStory({ ...s, parts: [s.parts[0], { by: 3 }, s.parts[2]] }).parts, [s.parts[0]]);
  assert.equal(cleanStory({ ...s, end: s.parts[0] }).end, undefined, 'no end before all pieces are there');
  assert.equal(cleanStory({ ...s, seen: 99 }).seen, 3);
  assert.equal(cleanStory({ ...s, seen: 'x' }).seen, undefined);
  assert.deepEqual(cleanSave({ story: s }, packs).story, s);
});
test('of two windows the one that is further on counts, and what was looked at stays looked at', () => {
  const [a, b] = [story([1, 2]), story([1, 2, 3])];
  assert.deepEqual(mergeStory({ ...a, seen: 2 }, b), { ...b, seen: 2 });
  assert.deepEqual(mergeStory(b, a), b);
  assert.deepEqual(mergeStory(story([3]), story([2])), story([2]));
  const save = s => cleanSave({ story: s }, packs);
  assert.deepEqual(mergeSaves(save(a), save(b), packs).story, b);
});

test('everybody gets the hat of it, and nobody can buy it', () => {
  for (const p of packs) treasures(p);
  const [hat] = GIFTS;
  for (const p of packs) {
    const x = p.wear.find(q => q.reward === hat.reward || q.gift === hat.reward);
    assert.ok(x, p.id);
  }
});

test('the bird leaves it alone, and it goes into the book when it was told', () => {
  let clock = 0;
  const got = [],
    pet = { id: 'gus', x: 10, key: 'f' },
    run = told => ({ pet, open: true, name: 'tornmap', part: 2, told, guests: [] }),
    world = { pets: [pet], packs: [{ id: 'bruno' }], layer: {} },
    list = [],
    p = new Photographer({
      world: () => world,
      list: () => list,
      on: () => true,
      known: () => true,
      pictured: () => false,
      part: (on, shots, n) => got.push([on.id, shots.length, n]),
      taken: () => assert.fail('nobody takes one'),
      dice: () => 0,
      clock: () => clock,
    });
  p.send = p.fly = () => assert.fail('nobody comes');
  for (const told of [true, false]) {
    pet.scene = run(told);
    for (let i = 0; i < 30; i++) {
      list.push({ t: (clock += 250), on: { kind: 'group', id: 'tornmap', by: 'gus', run: pet.scene } });
      p.step();
    }
    pet.scene = null;
    clock += 250;
    p.step();
  }
  assert.deepEqual(got, [['tornmap', 30, 2]]);
  assert.equal(p.owed.length, 0);
});

test('in the book it is new until you have looked, on the page it lies on', () => {
  const l = newsOf({ days: [], kept: [], crew: [], story: { sides: [0, 0, 1], seen: 1 } });
  assert.deepEqual(
    l.map(x => [x.tab, x.side, x.id]),
    [
      ['stories', 0, 'story 2'],
      ['stories', 1, 'story 3'],
    ],
  );
  const m = { id: 'a'.repeat(12), at: 1e12, kind: 'together', by: 'gus', who: ['gus'], box: [0, 0, 9, 9] };
  assert.equal(cleanMoment({ ...m, story: 3 }).story, 3);
  assert.ok(!('story' in cleanMoment({ ...m, story: 'x' })));
});
test('every part has its words', () => {
  for (let n = 1; n <= PARTS + 1; n++) for (const k of [`story_${n}`, `story_text_${n}`]) assert.ok(WORDS[k], k);
});
