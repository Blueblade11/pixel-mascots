/* Clothes people made for the mascots that are here: what a file may hold, how it hangs on everybody, and that it leaves no trace. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createMascots,
  createShelf,
  lined,
  lookAtClothes as look,
  open,
  packs,
  unzip,
  wornAs,
  zip,
} from '../dist/pixel-mascots.mjs';
import { HEADS, closestTo } from '../player/clothes.js';
import { achievementsFor } from '../player/book.js';
import { starter } from '../tools/starter.mjs';

const R = { r: '#e2495b', y: '#ffd45e' },
  small = { rows: ['..rr..', '.ryyr.', 'rrrrrr'], pin: [2, 2] },
  large = { rows: ['....rrrr....', '...rryyrr...', '.rrrrrrrrrr.', 'rrrrrrrrrrrr'], pin: [5, 3] },
  tones = ['#1c5a4a', '#2f9a7a', '#8fe0c0'],
  hat = (more = {}) => ({
    format: 1,
    id: 'red-hat',
    name: 'Red hat',
    by: 'Mira',
    head: { colours: R, fits: { gus: small, brick: large } },
    ...more,
  }),
  bytes = o => new TextEncoder().encode(JSON.stringify(o)),
  file = (o, name = 'x.mascot') => ({ name, bytes: zip([{ name: 'clothes.json', bytes: bytes(o) }]) }),
  make = async () =>
    createMascots({
      packs: [...packs, (await starter()).pack],
      places: [{ id: 'box' }, { id: 'floor' }],
      defaults: { places: ['box'] },
      t: k => k,
    }),
  still = (p, wear, colour = p.colours[0].id) => JSON.stringify(p.draw(p.states.idle[0], 0, p.dress(wear, colour))),
  wrong = o =>
    look(o)
      .problems.map(p => `${p.at} ${p.text}`)
      .join('\n');

test('a file with clothes opens, as a zip and as the json alone', async () => {
  for (const f of [file(hat()), { name: 'clothes.json', bytes: bytes(hat()) }]) {
    const r = await open([f]);
    assert.deepEqual(r.problems, []);
    assert.equal(r.pack, null);
    assert.equal(r.from, 'clothes');
    assert.equal(r.clothes.name, 'Red hat');
    assert.deepEqual(
      (await unzip(r.file)).map(x => x.name),
      ['clothes.json'],
    );
  }
});

test('what is wrong with clothes is said, and where', () => {
  const one = d => ({ head: { colours: R, fits: { gus: { ...small, ...d } } } });
  for (const [more, says] of [
    [{ head: undefined }, /head/],
    [{ format: 2 }, /only knows 1/],
    [{ id: 'a'.repeat(25) }, /24 is the most/],
    [{ id: '../x' }, /^id /],
    [{ tones: ['#fff'] }, /tones/],
    [one({ rows: ['rqr'] }), /no colour for "q"/],
    [one({ rows: ['...'] }), /is empty/],
    [one({ rows: ['r'.repeat(45)] }), /at most 44/],
    [one({ rows: Array(33).fill('r') }), /1 to 32 rows/],
    [one({ rows: [7] }), /rows\[0\]/],
    [one({ pin: [1] }), /pin/],
    [{ head: { colours: R, fits: {} } }, /one mascot at least/],
    [{ head: { colours: { r: 'red' }, fits: { gus: small } } }, /colours\.r/],
  ]) {
    const { clothes } = look(hat(more));
    assert.equal(clothes, null, JSON.stringify(more));
    assert.match(wrong(hat(more)), says);
  }
  const { head: _, ...none } = hat();
  assert.match(wrong(none), /nothing to wear/);
  for (const v of [null, [], 'x', 3]) assert.equal(look(v).clothes, null);
});

test('a dark line round a picture is a tip: everybody draws their own', () => {
  const k = { ...R, k: '#17131f' },
    r = look(hat({ head: { colours: k, fits: { gus: { rows: ['kkkkk', 'krrrk', 'krrrk', 'kkkkk'], pin: [2, 3] } } } }));
  assert.ok(r.clothes);
  assert.match(r.problems[0].text, /twice/);
  assert.equal(r.problems[0].level, 'tip');
  assert.equal(lined({ w: 2, h: 1, px: ['#17131f', '#17131f'] }), false);
});

test('everybody of ours has a head to measure by', () => {
  for (const p of packs) assert.ok(HEADS[p.id], p.id);
  assert.equal(closestTo({ id: 'gus' }, { gus: 1, brick: 1 }), 'gus');
  assert.equal(closestTo({ id: 'rollo' }, { gus: 1, brick: 1 }), 'gus');
  assert.equal(closestTo({ id: 'cobble' }, { gus: 1, brick: 1 }), 'brick');
  assert.equal(closestTo({ id: 'new-one', body: { w: 26 } }, { gus: 1, brick: 1 }), 'brick');
});

const kinds = {
  hat: hat(),
  scarf: hat({ head: undefined, neck: { colours: R, fits: { gus: small } } }),
  colour: hat({ head: undefined, tones }),
  costume: hat({ neck: { colours: R, fits: { gus: small } }, tones }),
};
for (const [name, raw] of Object.entries(kinds))
  test(`a ${name} is there for everybody, free, and gone without a trace`, async () => {
    const s = await make(),
      clothes = look(JSON.parse(JSON.stringify(raw))).clothes,
      { kind, id } = wornAs(clothes),
      before = s.packs.map(p => JSON.stringify([p.wear, p.colours, p.slots])),
      bare = s.packs.map(p => still(p, p.wear[0].id));
    const { remove } = s.dress(clothes);
    assert.deepEqual(s.addons, [], 'it has no switch among the plugins');
    for (const p of s.packs) {
      if (p.custom && !p.tailor.colour && kind === 'colours') continue;
      const x = p[kind].find(y => y.id === id);
      assert.ok(x, p.id);
      assert.equal(x.from.made.by, 'Mira');
      assert.equal(s.priceOf(x), 0);
      assert.ok(!achievementsFor(p).some(a => a.when.each?.includes(`${kind}:${id}`)), 'it is no part of an achievement');
      const on = kind === 'wear' ? still(p, id) : still(p, p.wear[0].id, id);
      assert.notEqual(on, bare[s.packs.indexOf(p)], `${p.id} shows it`);
    }
    remove();
    assert.deepEqual(
      s.packs.map(p => JSON.stringify([p.wear, p.colours, p.slots])),
      before,
    );
    s.packs.forEach((p, i) => assert.equal(still(p, p.wear[0].id), bare[i]));
  });

test('each wears his own size, and only those it is for', async t => {
  const s = await make(),
    { remove } = s.dress(look(hat({ for: ['gus', 'brick'] })).clothes);
  t.after(remove); // the mascots themselves are the same ones in every test
  const has = s.packs.filter(p => p.wear.some(w => w.id === 'made-red-hat:it')).map(p => p.id);
  assert.deepEqual(has.sort(), ['brick', 'gus']);
  const yellow = id => {
    const p = s.pack(id);
    return p.draw(p.states.idle[0], 0, p.dress('made-red-hat:it', p.colours[0].id)).filter(c => c?.slice(0, 7) === R.y).length;
  };
  assert.ok(yellow('gus') > 0 && yellow('brick') > 0);
});

/* a browser drawer and a host with files, as far as the shelf needs them */
const host = files => {
  globalThis.document = { baseURI: 'http://x/' };
  globalThis.fetch = async (url, { method = 'GET', body } = {}) => {
    const n = decodeURIComponent(new URL(url).pathname.slice(3));
    if (!n) return Response.json({ files: [...files.keys()] });
    if (method === 'PUT') files.set(n, new Uint8Array(body));
    else if (method === 'DELETE') files.delete(n);
    else return files.has(n) ? new Response(files.get(n)) : Response.json({ error: 'not here' }, { status: 404 });
    return Response.json({ ok: true });
  };
};
test('the shelf keeps clothes beside the mascots, and they are back after a restart', async t => {
  const files = new Map(),
    was = [globalThis.document, globalThis.fetch];
  t.after(() => ([globalThis.document, globalThis.fetch] = was));
  host(files);
  const until = async f => {
    for (let i = 0; i < 200 && !f(); i++) await new Promise(ok => setTimeout(ok, 5));
    assert.ok(f());
  };
  const s = await make(),
    shelf = createShelf({ store: s, name: 't', url: 'f' }),
    stop = shelf.start();
  await until(() => shelf.ready);
  const f = file(hat()),
    r = await shelf.look([f]);
  assert.equal(r.old, null);
  assert.deepEqual(shelf.clothes, [], 'looking changes nothing');
  await shelf.keep(r);
  assert.deepEqual([...files.keys()], ['clothes_red-hat.mascot']);
  assert.equal(shelf.clothes[0].key, 'clothes:red-hat');
  s.putOn('gus', 'made-red-hat:it');
  /* a newer one takes its place, and Gus keeps it on */
  const newer = await shelf.look([file(hat({ name: 'Redder hat' }))]);
  assert.equal(newer.old.name, 'Red hat');
  await shelf.keep(newer);
  assert.equal(files.size, 1);
  assert.equal(
    s
      .pack('gus')
      .wear.filter(w => w.from?.made)
      .map(w => w.name)
      .join(),
    'Redder hat',
  );
  assert.ok(s.isOn('gus', 'made-red-hat:it'));
  stop();
  const s2 = await make(),
    again = createShelf({ store: s2, name: 't', url: 'f' }),
    stop2 = again.start();
  await until(() => again.ready);
  assert.equal(again.clothes.length, 1);
  assert.deepEqual(again.broken, []);
  await again.remove('clothes:red-hat');
  assert.equal(files.size, 0);
  assert.deepEqual(again.clothes, []);
  stop2();
});
