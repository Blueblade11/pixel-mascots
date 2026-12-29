/* Birthdays: when one is due, what is kept of it, and what there is to wear for it */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { HATS, due, firstDay, hatOf, hats, mergeDays, reached, tidyHat } from '../player/birthday.js';
import { MID, REST, cake, gift, own, trolley } from '../player/cakes.js';
import { cleanSave, dayOf, mergeSaves } from '../player/rules.js';

test('a cupcake after a month, the party every year', () => {
  const at = [
    ['2026-12-29', '2027-01-28', 0],
    ['2026-12-29', '2027-01-29', 1],
    ['2026-12-29', '2027-12-28', 1],
    ['2026-12-29', '2027-12-29', 2],
    ['2026-12-29', '2029-12-30', 4],
    ['2027-01-31', '2027-02-28', 1], // a month that is too short
    ['2028-02-29', '2029-02-27', 1], // and a day that isn't there every year
    ['2028-02-29', '2029-02-28', 2],
    ['2028-02-29', '2032-02-28', 4],
    ['2028-02-29', '2032-02-29', 5],
    ['2026-12-29', '2020-01-01', 0], // a clock that was set back
    ['', '2027-12-29', 0],
  ];
  for (const [since, today, n] of at) assert.equal(reached(since, today), n, `${since} on ${today}`);
});
test('what was missed waits, and only the latest is held', () => {
  const a = { since: '2026-01-10', feted: 0 };
  assert.deepEqual(due(a, '2028-06-01'), { step: 3, years: 2 });
  a.feted = 3;
  assert.equal(due(a, '2028-06-01'), null);
  assert.deepEqual(due(a, '2029-01-10'), { step: 4, years: 3 });
});
test('one hat that grows a candle a year, up to three, and stays on the head it is on', () => {
  const a = { feted: 1, bought: {}, wear: 'crown' };
  tidyHat(a);
  assert.deepEqual([hatOf(a), a.bought], ['', {}]);
  Object.assign(a, { feted: 2, wear: `${HATS[0]}+scarf` });
  tidyHat(a);
  assert.deepEqual(a.bought, { [`wear:${HATS[0]}`]: 0 });
  a.feted = 3;
  tidyHat(a);
  assert.deepEqual([a.bought, a.wear], [{ [`wear:${HATS[1]}`]: 0 }, `${HATS[1]}+scarf`]);
  assert.equal(hatOf({ feted: 9 }), HATS[2]);
});
test('an older save gets its day from the first medal or the days in a row', () => {
  const day = (medals, rest) => firstDay({ medals, ...rest }, dayOf);
  assert.equal(day({ a: { at: '2026-05-02' }, b: { at: '2026-04-01' } }, {}), '2026-04-01');
  assert.equal(day({ a: { at: '2026-05-02' } }, { day: '2026-05-03', days: 10 }), '2026-04-24');
  assert.equal(day({}, {}), '');
});
test('two copies agree on the earlier day and the later birthday, and nonsense is dropped', () => {
  assert.deepEqual(mergeDays({ since: '2026-05-02', feted: 1 }, { since: '2026-04-01', feted: 0 }), {
    since: '2026-04-01',
    feted: 1,
  });
  assert.deepEqual(mergeDays({ since: '', feted: 0 }, { since: '2026-04-01', feted: 0 }), { since: '2026-04-01', feted: 0 });
  const save = x => cleanSave({ pets: { gus: x } }, packs),
    m = mergeSaves(save({ since: '2026-05-02', feted: 2 }), save({ since: '2025-04-01', feted: 1 }), packs).pets.gus;
  assert.deepEqual([m.since, m.feted, `wear:${HATS[0]}` in m.bought], ['2025-04-01', 2, true]);
  const bad = save({ since: 'yesterday', feted: -4 }).pets.gus;
  assert.deepEqual([bad.since, bad.feted], ['', 0]);
});

for (const p of packs) hats(p);
const paints = d => d.px.filter(Boolean).length;
for (const p of packs) {
  test(`${p.id} has a cake of its own that stands on the trolley, and hats for it`, () => {
    assert.ok(own.includes?.(p.id) ?? p.id in own, 'draw one in player/cakes.js');
    const c = cake(p.id, 1, 1);
    assert.equal(c.px.length, c.w * c.h);
    assert.ok(c.lights.length, 'a candle to blow out');
    assert.ok(paints(c) > 400);
    assert.notDeepEqual(cake(p.id, 0, 1).px, c.px);
    for (const id of HATS) {
      const w = p.wear.find(x => x.id === id);
      assert.equal(w?.reward, 'birthday');
      assert.ok(p.slots.head.includes(id));
    }
  });
  test(`${p.id}'s cake hat stays whole in everything it does`, () => {
    const worn = p.dress(HATS[2], p.colours[0]?.id);
    const idle = p.states.idle[0];
    assert.notDeepEqual([...p.draw(idle, 0, worn)], [...p.draw(idle, 0, p.dress('', p.colours[0]?.id))], 'the hat is there');
    for (const id of Object.keys(p.anims)) {
      const n = p.total(id);
      for (const f of new Set([0, Math.floor(n / 2), n - 1])) assert.doesNotThrow(() => p.draw(id, f, worn), `${id} ${f}`);
    }
  });
}
test('the trolley, its handle and the present', () => {
  for (const hand of [
    [-46, 14],
    [-40, 24],
  ]) {
    const t = trolley(0, hand);
    assert.equal(t.px.length, t.w * t.h);
    assert.ok(paints(t) > 300);
  }
  assert.ok(MID > REST);
  assert.equal(gift().px.length, gift().w * gift().h);
});
