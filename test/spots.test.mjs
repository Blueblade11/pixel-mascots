/* The things of their own besides Gus's nest: a tub and a campfire (player/spot.js, player/spots) */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { Spots, defOf } from '../player/spot.js';

const FAR = Infinity,
  floor = { key: 'floor', place: 'floor', x0: 0, x1: 1200, y: 300 },
  own = packs.filter(p => p.spot);
function world() {
  const w = {
    pets: [],
    unit: 2,
    last: 0,
    odds: { t: 0, due: () => false },
    settings: { places: ['floor'], wander: 'some', sleep: 0 },
    together: { show: () => null },
    sounds: { effect: () => {} },
    surfaces: () => [floor],
    surface: () => floor,
    reach: () => [floor],
    covers: () => false,
    control: () => null,
    calm: () => false,
    crowded: () => false,
  };
  w.spots = new Spots(w);
  return w;
}
const somebody = (w, id, x) => {
  const p = {
    ...{ id, x, on: 'floor', key: 'floor', y: 300, perch: 0, cell: 2, half: 38, dir: 1, busy: '', status: 'idle', world: w },
    pack: packs.find(q => q.id === id),
    ground: floor,
    bound: x,
    range: () => [40, 1160],
    pick: k => k,
    loop() {},
    walk: async to => (p.x = p.bound = to),
    jump: async (s, to) => {
      p.x = p.bound = to;
      w.spots.sits(p);
    },
    go(fn, busy) {
      p.busy = busy;
    },
  };
  w.pets.push(p);
  return p;
};
const lies = (w, p, x) => {
  const n = w.spots.of(p);
  Object.assign(n, { on: true, owner: p, key: 'floor', ground: floor, y: 300, high: 1, x });
  return Object.assign(n, { show() {}, order() {}, put() {}, notice: FAR, back: FAR, guest: FAR, old: FAR });
};

test('everything of theirs can be drawn, at every moment, and is the same at the end of its way as when it stands there', () => {
  for (const p of own.filter(p => !p.spot.build)) {
    const d = defOf({ pack: p }),
      bird = { at: [40, 30], draw: () => ({ px: new Array(100).fill('#ffffff'), w: 10, x: 5, y: 5 }) };
    for (const id of [...d.sits, ...d.leads, ...Object.values(d.unpacks || {}), d.treats].filter(Boolean))
      assert.ok(p.anims[id], id);
    for (let t = 0; t <= 1; t += 0.02) d.pic({ k: 'in', t, f: Math.round(t * 80), at: [-44, -40], bird });
    for (const low of [false, true])
      for (let f = 0; f < d.loop; f++) {
        const { far, near } = d.pic({ f, low });
        assert.ok(far?.px.some(Boolean) || near?.px.some(Boolean), `${p.id} ${f}`);
      }
    assert.deepEqual(d.pic({ f: 0 }).far.px, d.pic({ f: d.loop }).far.px, 'it goes round without a jump');
    for (const k of ['in', 'out']) for (const [ms] of d.cues[k]) assert.ok(ms < d.ms[k], `${p.id}: a sound after it is over`);
  }
});
test('there are never more than two of them on a page', () => {
  const w = world(),
    l = own.map((p, i) => somebody(w, p.id, 200 + i * 300));
  assert.ok(l.length > 2);
  lies(w, l[0], 200);
  assert.ok(w.spots.room(w.spots.of(l[1])));
  lies(w, l[1], 500);
  assert.ok(!w.spots.room(w.spots.of(l[2])));
  assert.ok(w.spots.room(w.spots.of(l[0])), 'the one that lies there has its place');
});
test('two sit in the tub: one guest, and he moves up when Bruno comes home', async () => {
  const w = world(),
    b = somebody(w, 'bruno', 700),
    g = somebody(w, 'gus', 300),
    r = somebody(w, 'rollo', 900),
    n = lies(w, b, 500);
  assert.ok(await n.enter(g));
  assert.equal(n.free(r), -1, 'one guest is enough');
  assert.equal(g.x, 500, 'alone he sits in the middle');
  assert.ok(await n.enter(b));
  assert.equal(n.sitter, b);
  assert.deepEqual(n.inside, [g, b]);
  for (let i = 0; i < 40; i++) n.step(0.03);
  assert.ok(g.x > 500 && b.x < 500, 'they make room for each other');
  assert.ok(g.perch > 0);
});
test('around the fire they sit on the ground beside it, look at it, and leave the log to Salty', async () => {
  const w = world(),
    c = somebody(w, 'cobble', 100),
    [m, r, b] = ['moby', 'rollo', 'bruno'].map((id, i) => somebody(w, id, 1000 + i)),
    n = lies(w, c, 500);
  w.pets = [c];
  for (const p of [m, r, b]) {
    w.pets.push(p);
    assert.ok(await n.enter(p), p.id);
    assert.equal(p.perch, 0);
    assert.equal(Math.sign(n.x + 60 - p.x), p.dir, 'he looks at the fire');
  }
  assert.equal(n.sitter, null, 'the log is free');
  assert.ok(await n.enter(c));
  assert.equal(n.sitter, c);
  m.x += 100;
  m.bound = m.x;
  n.step(0.03);
  assert.ok(!n.has(m), 'he went for a walk');
  assert.ok(n.has(r));
});
test('with somebody at his fire already, the next one comes soon', () => {
  const w = world(),
    c = somebody(w, 'cobble', 500),
    n = lies(w, c, 500);
  n.sits(c);
  assert.ok(n.guest <= 25);
});
