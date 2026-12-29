/* The Monthly Pixel: which months get a newspaper, and what is in it. How it looks is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { journal } from '../desktop/main/journal.js';
import { createDiary, dayKey } from '../desktop/src/diary.js';
import { issueOf, lastOf, monthsOf } from '../desktop/src/issue.js';
import { story } from '../desktop/src/pictures/paper.js';
import { daysOf, newsOf } from '../desktop/src/shelves.js';

const on = (m, d, h = 12) => +new Date(2026, m - 1, d, h),
  one = (id, more) => ({ id, at: on(12, 3), kind: 'everyday', of: id, by: 'gus', who: ['gus'], box: [0, 0, 40, 40], ...more }),
  NEXT = +new Date(2027, 0, 2);
/* a month with much more in it than there is room for */
const busy = () => {
  const days = {};
  for (let d = 1; d <= 31; d++)
    days[`2026-12-${String(d).padStart(2, '0')}`] = {
      lines: [
        ['egg', `egg ${d}a`],
        ['egg', `egg ${d}b`],
        ['star', `level ${d}`],
        ['heart', `food ${d}`],
      ],
      together: 60,
      eggs: 12,
      scenes: 2,
      wear: d % 10 ? [] : [['gus', `hat${d}`]],
    };
  return {
    days,
    moments: [
      one('a'),
      one('b', { kind: 'egg', first: true }),
      one('c', { kind: 'together', who: ['gus', 'bruno', 'moby', 'rollo'], by: 'moby' }),
      one('d', { kind: 'egg', by: 'rollo', who: ['rollo'] }),
      one('e', { kind: 'egg', by: 'rollo', who: ['rollo', 'gus'], of: 'd' }),
      one('f', { kind: 'egg', first: true, who: ['gus', 'bruno', 'moby'], waits: true }),
    ],
  };
};
const print = (book, more) => issueOf({ month: '2026-12', book, dayKey, now: NEXT, ...more });

test('a month has a newspaper from its last day on, when you kept a picture in it', () => {
  const l = [one('a'), one('b', { at: on(11, 5) }), one('c', { at: on(10, 5), waits: true })];
  assert.equal(lastOf('2028-02'), '2028-02-29');
  assert.deepEqual(monthsOf(l, dayKey, on(12, 30)), ['2026-11']);
  assert.deepEqual(monthsOf(l, dayKey, on(12, 31)), ['2026-11', '2026-12']);
});

test('it lies behind the last day of its month, and only the latest is news', () => {
  const moments = [one('a', { at: on(11, 5) }), one('b'), one('c', { at: NEXT })],
    book = { moments, days: { '2026-12-09': { together: 30 } } },
    l = daysOf(book, dayKey, NEXT);
  assert.deepEqual(
    l.map(x => [x.day, !!x.fresh]),
    [
      ['2026-11-05', false],
      ['2026-11', false],
      ['2026-12-03', false],
      ['2026-12', true],
      ['2027-01-02', false],
    ],
    'and a day with nothing but numbers has no page',
  );
  assert.deepEqual(newsOf({ days: l, kept: [], crew: [] }), [{ tab: 'days', i: 3, side: 0, id: '2026-12', paper: '2026-12' }]);
  book.days['2026-12-01'] = { read: true };
  assert.equal(newsOf({ days: daysOf(book, dayKey, NEXT), kept: [], crew: [] }).length, 0);
});

test('a busy month: a few of the best, and the rest is counted', () => {
  const is = print(busy());
  assert.equal(is.lead.id, 'b');
  assert.ok(!is.stories.some(m => m.id === 'f'), 'what waits for an answer isn’t in it');
  assert.equal(new Set([is.lead, ...is.stories].map(m => m.of)).size, is.stories.length + 1, 'nothing twice');
  assert.equal(is.short.length, 5);
  assert.deepEqual([...new Set(is.short.map(x => x[0]))].sort(), ['egg', 'heart', 'star'], 'some of each');
  assert.deepEqual(
    is.short.map(x => x[1]),
    is.short.map(x => x[1]).sort(),
  );
  assert.equal(is.rest, 31 * 4 - 5);
  assert.deepEqual([is.looks, is.wear[0]], [3, ['gus', 'hat30']]);
  assert.deepEqual(is.stars[0], ['gus', 4]);
  assert.deepEqual([is.sums.eggs, is.sums.found, is.sums.together, is.sums.pictures], [372, 62, 1860, 5]);
  assert.deepEqual(print(busy()).short, is.short, 'the same every time you open it');
});

test('you can put another picture on the front page, and a month from before has one too', () => {
  const book = busy();
  book.days['2026-12-01'].lead = 'd';
  assert.equal(print(book).lead.id, 'd');
  const old = print({ days: {}, moments: [one('a', { kind: 'egg' })] });
  assert.deepEqual([old.lead.id, old.stories, old.short, old.wear, old.sums.eggs], ['a', [], [], [], 1]);
  assert.equal(print({ days: {}, moments: [] }), null);
});

test('what it needs is written down and comes back', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-paper-'));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const b = journal(dir);
  b.day('2026-12-01', { together: 65, eggs: 9, scenes: 2, wear: [['gus', 'bow'], ['x'], 7], lead: 'a'.repeat(12), read: true });
  b.day('2026-12-02', { together: -4, eggs: 'many', wear: 'all', lead: '../x', read: 1 });
  const { days } = journal(dir).all();
  assert.deepEqual(days, {
    '2026-12-01': {
      note: '',
      minutes: 0,
      lines: [],
      together: 65,
      eggs: 9,
      scenes: 2,
      wear: [['gus', 'bow']],
      lead: 'a'.repeat(12),
      read: true,
    },
  });
});

test('the diary counts the time together while you are there, each easter egg once, and new clothes', () => {
  let now = on(12, 26, 23);
  const days = {},
    pets = { gus: { bought: {} } },
    store = { save: { pets }, subscribe() {}, pack: () => ({ secrets: [], foods: [] }), nameOf: x => x },
    diary = createDiary({
      store,
      t: x => x,
      days: () => days,
      write: (d, v) => (days[d] = { ...days[d], ...v }),
      now: () => now,
    }),
    egg = { open: true, secret: { id: 'crane' } },
    world = { pets: [{ id: 'gus', scene: egg }] };
  for (let i = 0; i < 300; i++) diary.tick(0, world);
  for (let i = 0; i < 300; i++) diary.tick(90, world); // you were away
  diary.tick(0, { pets: [] }); // and nobody was out
  assert.deepEqual(days, { '2026-12-26': { together: 5, eggs: 1 } });
  world.pets[0].scene = { open: true, secret: { id: 'crane' } };
  for (let i = 0; i < 61; i++) diary.tick(0, world);
  now += 2 * 36e5;
  diary.tick(0, world); // after midnight: what was counted belongs to the day before
  assert.deepEqual(days, { '2026-12-26': { together: 6, eggs: 2 } });
  store.save = { pets: { gus: { bought: { 'wear:bow': 20, 'foods:bread': 5 } }, rollo: { bought: { 'wear:tie': 0 } } } };
  diary.look();
  diary.look();
  assert.deepEqual(days['2026-12-27'], { wear: [['gus', 'bow']] });
});
test('without a day of today there is no newspaper: the plugins have none', () => {
  const at = new Date(2026, 10, 5, 12).getTime(),
    book = { moments: [{ id: '0123456789ab', at, who: ['gus'], box: [0, 0, 9, 9] }], days: {} };
  assert.deepEqual(
    daysOf(book, dayKey).map(d => d.day),
    ['2026-11-05'],
  );
  assert.ok(daysOf(book, dayKey, new Date(2026, 11, 5).getTime()).some(d => d.paper));
});
test('a small picture on it has a whole number of pixels, whatever its size', () => {
  const seen = [],
    c = new Proxy({}, { get: () => () => {}, set: () => true });
  globalThis.document ??= { createElement: () => ({ getContext: () => c }) };
  globalThis.ImageData = class {
    constructor(data, w, h) {
      seen.push(w, h);
      assert.equal(data.length, w * h * 4);
    }
  };
  /* too wide for one pixel each, so one and a half: 83 of those are 124.5 */
  story({}, { box: [0, 0, 100, 60], ground: 60 }, { scene: 'meadow', season: 'winter' }, { w: 83, h: 72 });
  assert.ok(seen.length && seen.every(Number.isInteger), seen.join());
});
