/* The things of their own besides Gus's nest: a tub and a campfire (player/spot.js, player/spots) */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { packs } from '../dist/pixel-mascots.mjs';
import { Pet } from '../player/pet.js';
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
    for (let t = 0; t <= 1; t += 0.02)
      d.pic({ k: 'in', t, f: Math.round(t * 80), at: [-44, -40], bird, x: 70, has: true, lips: p.spot.lips });
    for (const low of [false, true])
      for (let f = 0; f < d.loop; f++) {
        const { far, near } = d.pic({ f, low });
        assert.ok(far?.px.some(Boolean) || near?.px.some(Boolean), `${p.id} ${f}`);
      }
    const [a, b] = [0, d.loop].map(f => [d.pic({ f }).far?.px, d.pic({ f }).near?.px]);
    assert.deepEqual(a, b, 'it goes round without a jump');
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

test('on the cloud a guest bounces, and pushes it down each time', async () => {
  const w = world(),
    n = lies(w, somebody(w, 'nimbo', 500), 500),
    g = somebody(w, 'gus', 700);
  assert.ok(await n.enter(g));
  g.busy = 'nest';
  const ups = [];
  for (let i = 0; i < 80; i++) {
    w.last += 33;
    n.step(0.033);
    ups.push(g.perch);
  }
  assert.ok(Math.max(...ups) - Math.min(...ups) > 20, 'up and down');
  assert.ok(Math.min(...ups) > 0, 'never through it');
});
test('Brick walks into his wall, nobody else gets the gap, and there is nothing between him and the bricks', async () => {
  const w = world(),
    b = somebody(w, 'brick', 300),
    g = somebody(w, 'gus', 900),
    n = lies(w, b, 500);
  b.jump = () => assert.fail('he goes in on his feet');
  assert.ok(await n.enter(b));
  assert.deepEqual([n.sitter, b.x, b.perch], [b, 500, 0]);
  assert.ok(await n.enter(g));
  assert.equal(g.perch, 0);
  assert.notEqual(g.x, 500);
  const { px, w: wide, y: up } = n.def.pic({ f: 0 }).far,
    { pack } = b,
    x0 = n.def.pic({ f: 0 }).far.x,
    him = pack.draw('gone', 60, { shadow: false }),
    row = 12, // so many px over the ground
    his = (pack.feet.y - row) * pack.W,
    body = [...Array(pack.W).keys()].filter(x => him[his + x]).map(x => x - pack.feet.x),
    wall = [...Array(wide).keys()].filter(x => px[(up - row) * wide + x] === '#d8c4b4').map(x => x - x0);
  assert.ok(wall.includes(body[0] - 1) && wall.includes(body.at(-1) + 1), 'mortar on both sides of him');
});
test('Gus bites off the flowers, and they grow again when Nook waters them', () => {
  const { pic, tease, tends } = defOf({ pack: packs.find(p => p.id === 'nook') }),
    px = mood => JSON.stringify([pic({ f: 0, mood }).far?.px, pic({ f: 0, mood }).near?.px]);
  assert.notEqual(px(tease.mood), px(''));
  assert.equal(px(tends.mood), px(undefined));
  assert.ok(tease.when({ mood: '' }) && !tease.when({ mood: tease.mood }));
});
test('Rollo turns his lamp off for bed, and Gus turns it on again', () => {
  const { pic, tease, flicks } = defOf({ pack: packs.find(p => p.id === 'rollo') }),
    px = o => JSON.stringify([pic({ f: 0, ...o }).far?.px, pic({ f: 0, ...o }).near?.px]);
  assert.notEqual(px({ asleep: true, low: true }), px({}));
  assert.equal(px({ asleep: true, low: true, mood: 'lit' }), px({ low: true, mood: 'lit' }));
  assert.ok(tease.when({ dark: true }) && !tease.when({ dark: false }));
  assert.ok(flicks.off > 0 && flicks.off < 1);
});

test('Gus drinks from the pond, and it is full again when Dunk comes up out of it', async () => {
  const w = world(),
    o = somebody(w, 'dunk', 300),
    g = somebody(w, 'bruno', 900),
    n = lies(w, o, 500),
    { pic, tease, tends } = n.def,
    px = level => JSON.stringify([pic({ f: 0, level }).far?.px, pic({ f: 0, level }).near?.px]);
  assert.notEqual(px(1), px(0));
  assert.equal(px(0), px(undefined));
  assert.equal(n.def.flows.low, tease.mood);
  assert.notEqual(n.def.flows.low, tends.mood);
  assert.ok(o.pack.spot.sits.includes(tends.plays));
  assert.ok(await n.enter(o));
  assert.ok(await n.enter(g));
  assert.deepEqual(n.inside, [o, g], 'there is room for one more in the water');
});
test('every dive of his fills the pond up again, whoever asked for it', async () => {
  const w = world(),
    o = somebody(w, 'dunk', 300),
    n = lies(w, o, 500),
    { plays, at } = n.def.tends,
    round = o.pack.total(plays, 2) - o.pack.total(plays, 1);
  await n.enter(o);
  o.player = { id: plays, f: 0 };
  for (const cycle of [0, 1, 2]) {
    n.mood = 'low';
    o.player.f = o.pack.intro(plays) + round * (cycle + at - 0.1);
    n.tended();
    assert.equal(n.mood, 'low', 'he is not under yet');
    o.player.f = o.pack.intro(plays) + round * (cycle + at + 0.02);
    n.tended();
    assert.equal(n.mood, '');
  }
});
test('the water sinks only while Gus has his beak in it, half of it with each gulp', async () => {
  const w = world(),
    n = lies(w, somebody(w, 'dunk', 300), 500),
    g = somebody(w, 'gus', 900),
    from = g.pack.intro('drink'),
    seen = [];
  g.player = {
    id: '',
    f: 0,
    play(id, o) {
      assert.ok(o.skip, 'without the drops he waits for elsewhere');
      Object.assign(this, { id, f: from - 1 });
      return Promise.resolve();
    },
  };
  g.each = async fn => {
    while (!fn()) {
      seen.push([g.player.f - from, n.mood && n.drunk]);
      g.player.f++;
    }
  };
  let does;
  g._ = p => p;
  g.act = () => {};
  g.go = fn => (does = fn());
  assert.ok(n.teases(g));
  await does;
  for (const [f, had] of seen) assert.equal(had, f < n.def.tease.at[0] ? '' : 0.5, `picture ${f}`);
  assert.equal(n.drunk, 1);
});
test('the water in the pond goes down and comes up again bit by bit', () => {
  const w = world(),
    n = lies(w, somebody(w, 'dunk', 700), 500),
    run = () => {
      const seen = [n.flow()];
      for (let i = 0; i < 100; i++) {
        w.last += 50;
        seen.push(n.flow());
      }
      return seen;
    };
  n.mood = 'low';
  const down = run();
  n.mood = '';
  const up = run();
  assert.equal(down.at(-1), 1);
  assert.equal(up.at(-1), 0);
  for (const l of [down, up]) for (let i = 1; i < l.length; i++) assert.ok(Math.abs(l[i] - l[i - 1]) < 0.2, 'no jump');
});
test('Mop walks onto his rug, and leans the hat straight again', async () => {
  const w = world(),
    o = somebody(w, 'mop', 700),
    n = lies(w, o, 500),
    { pic, tease, tends } = n.def,
    px = mood => JSON.stringify(pic({ f: 0, mood }).far.px);
  assert.notEqual(px(tease.mood), px(''));
  assert.equal(px(tends.mood), px(undefined));
  assert.ok(o.pack.spot.sits.includes(tends.plays));
  o.jump = () => assert.fail('it is a rug');
  assert.ok(await n.enter(o));
  assert.equal(o.perch, 0);
  assert.equal(o.dir, -1, 'he looks at the coat stand');
});
test('nothing that is noted down on a mascot has the name of something it can do', () => {
  const files = [...readdirSync('player'), ...readdirSync('player/spots').map(f => `spots/${f}`)].filter(
    f => f.endsWith('.js') && f !== 'odds.js',
  ); // p is a pace in there
  for (const f of files)
    for (const [all, name] of readFileSync(`player/${f}`, 'utf8').matchAll(/\bp\.(\w+) (?:\|\||\?\?)?= /g))
      assert.notEqual(typeof Object.getOwnPropertyDescriptor(Pet.prototype, name)?.value, 'function', `${f}: ${all}`);
});
