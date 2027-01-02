import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inflateSync } from 'node:zlib';
import { beat } from '../opencode/server.mjs';
import { SHARED } from '../player/sound.js';
import { createSheet, quarters } from '../opencode/src/blocks.js';
import { filled, fits, held, stamp } from '../opencode/src/cut.js';
import {
  bandKey,
  bandOf,
  blockGrain,
  createGround,
  depths,
  dragTop,
  mergeClean,
  messagesOf,
  pageOf,
  petTops,
  sidebarOf,
  surface,
  under,
  underKey,
  visualSig,
} from '../opencode/src/ground.js';
import { createStage } from '../opencode/src/stage.js';
import { fitsSnail } from '../player/snailpost.js';
import { feedAll } from '../opencode/src/menu.js';
import { png } from '../opencode/src/png.js';
import { reuse, thrift } from '../opencode/src/reuse.js';
import { createGlide } from '../opencode/src/glide.js';
import { createSidebar } from '../opencode/src/sidebar.js';
import { createSlide, ride } from '../opencode/src/slide.js';
import { createShelf, nameOf } from '../opencode/src/shelf.js';
import { createSignals } from '../opencode/src/signals.js';
import { createSlots } from '../opencode/src/slots.js';
import { sign, straight, turned } from '../opencode/src/view.js';

const root = new URL('../opencode/', import.meta.url),
  read = f => readFileSync(new URL(f, root), 'utf8');
const RED = 0xff0000ff,
  BLUE = 0xffff0000,
  NIGHT = 0xff0a0a0a;

test('a cell of quarters keeps the two colours that come closest', () => {
  assert.equal(quarters([0, 0, 0, 0, 0, 0, 0, 0], NIGHT), null);
  assert.deepEqual(quarters(Array(8).fill(RED), NIGHT), ['█', RED, 0]);
  assert.deepEqual(quarters([RED, 0, RED, 0, 0, 0, 0, 0], NIGHT), ['▘', RED, 0]);
  const [char, over, under] = quarters([RED, BLUE, RED, BLUE, RED, BLUE, RED, BLUE], NIGHT);
  assert.deepEqual([char, over, under], ['▌', RED, BLUE]);
});
test('fine blocks show all eight pixels of a cell', () => {
  const cell = bits =>
      quarters(
        [0, 1, 2, 3, 4, 5, 6, 7].map(i => (bits & (1 << i) ? RED : 0)),
        NIGHT,
        true,
      ),
    code = bits => cell(bits)[0].codePointAt(0);
  assert.equal(cell(0), null);
  assert.deepEqual(cell(255), ['█', RED, 0]);
  /* the first and the last of the octants, and some that Unicode had before */
  assert.deepEqual([4, 6, 7, 8, 254].map(code), [0x1cd00, 0x1cd01, 0x1cd02, 0x1cd03, 0x1cde5]);
  assert.deepEqual(
    [5, 15, 85, 192, 3].map(code),
    ['▘', '▀', '▌', '▂', '🮂'].map(c => c.codePointAt(0)),
  );
  assert.equal(new Set(Array.from({ length: 254 }, (_, i) => code(i + 1))).size, 254);
});
test('a picture takes only the cells that hold something', () => {
  /* a cell is 10 by 20, a pixel 5 by 5: 2 by 4 of them in a cell */
  const w = 12,
    px = new Uint32Array(w * 8),
    at = (x, y) => (px[y * w + x] = RED);
  at(0, 0);
  at(0, 5);
  at(9, 7);
  assert.deepEqual(held({ w, h: 8, px }, 5, [10, 20]), [
    [0, 0, 1, 2],
    [4, 1, 1, 1],
  ]);
  assert.deepEqual(held({ w, h: 8, px }, 5, [10, 20], 15)[0], [0, 0, 1, 1], 'it starts further down');
  at(2, 5);
  at(6, 5);
  assert.deepEqual(
    held({ w, h: 8, px }, 5, [10, 20]).map(q => q[2]),
    [1, 5],
    'one free cell in between is taken along, and never one of the next row',
  );
});
test('a picture is enlarged, and half steps are mixed', () => {
  const on = { w: 4, h: 4, px: new Uint32Array(16).fill(NIGHT) };
  stamp(on, { w: 1, h: 2, px: [RED, 0] }, 1, 1, 2);
  assert.deepEqual(
    [...on.px].map(v => +(v === RED)),
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0],
  );
  const half = { w: 3, h: 1, px: new Uint32Array(3).fill(NIGHT) };
  stamp(half, { w: 2, h: 1, px: ['red', 0] }, 0, 0, 1.5, () => RED);
  assert.equal(half.px[0], RED);
  assert.equal(half.px[2], NIGHT);
  assert.ok(half.px[1] !== RED && half.px[1] !== NIGHT);
});
test('a sheet in halves and in quarters', () => {
  for (const small of [false, true]) {
    const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED }),
      cells = [];
    sheet.clear(3, 2, small ? [2, 4] : [1, 2]);
    const empty = sheet.sum();
    sheet.stamp({ w: small ? 2 : 1, px: Array(small ? 8 : 2).fill(BLUE) }, 0, 0);
    assert.notEqual(sheet.sum(), empty);
    sheet.show(
      (...a) => cells.push(a),
      () => {},
      NIGHT,
    );
    assert.equal(cells.length, 1);
    assert.deepEqual(cells[0].slice(0, 2), [0, 0]);
    assert.equal(cells[0][3], BLUE);
  }
});
test('a picture for the app: enlarged, mirrored, with holes', () => {
  const file = png([RED, 0, BLUE, RED], 2, 2, true),
    parts = {};
  for (let at = 8; at < file.length;) {
    const n = file.readUInt32BE(at);
    parts[file.toString('latin1', at + 4, at + 8)] = file.subarray(at + 8, at + 8 + n);
    at += 12 + n;
  }
  assert.deepEqual([parts.IHDR.readUInt32BE(0), parts.IHDR.readUInt32BE(4)], [4, 4]);
  const raw = inflateSync(parts.IDAT),
    colour = i => [...parts.PLTE.subarray(i * 3, i * 3 + 3), parts.tRNS[i]];
  assert.deepEqual(
    [...raw.subarray(1, 5)].map(i => colour(i)[3]),
    [0, 0, 255, 255],
    'the hole is on the left now',
  );
  assert.deepEqual(colour(raw[11]), [255, 0, 0, 255]);
  assert.equal(raw[5], 2, 'the second row is like the first');
});
test('what OpenCode says becomes a state', () => {
  const moments = [],
    s = createSignals({ current: () => 'a', parentOf: id => (id === 'kid' ? 'a' : null), onMoment: m => moments.push(m) }),
    hear = (type, sessionID = 'a') => (s.hear(`session.${type}`, { sessionID }), s.read().state);
  assert.equal(s.read().state, 'idle');
  assert.equal(hear('execution.started'), 'thinking');
  assert.equal(hear('tool.called'), 'tool');
  assert.equal(hear('text.started'), 'writing');
  assert.equal(hear('text.started', 'another'), 'writing');
  assert.equal(hear('execution.started', 'kid'), 'subagents');
  assert.equal(hear('execution.succeeded', 'kid'), 'writing');
  assert.equal(hear('compaction.started'), 'compacting');
  assert.equal(hear('execution.succeeded'), 'idle');
  assert.deepEqual(moments, ['done'], 'only the session on the screen, and not its helpers');
});

test('the server moves a window on, and asks again after a restart', async () => {
  const say = { w: 800, h: 300, dpr: 2, state: { state: 'idle', helpers: [], waiting: null }, moments: [] };
  assert.deepEqual(beat({ window: 'new', ...say }), { lost: true });
  const kept = { save: { met: ['rollo'] }, settings: { pets: ['rollo'] } };
  let things = 0,
    pictures = 0;
  for (let i = 0; i < 12; i++) {
    const x = beat({ window: 'new', kept, ...say });
    assert.ok(!x.error, x.error);
    things += x.things?.length || 0;
    pictures += Object.keys(x.pictures || {}).length;
    await new Promise(r => setTimeout(r, 30));
  }
  assert.ok(things && pictures, 'somebody is there');
});
test('every window has mascots of its own', async () => {
  const say = { w: 800, h: 300, dpr: 2, state: { state: 'idle', helpers: [], waiting: null }, moments: [] },
    here = { one: 'gus', two: 'moby' },
    seen = { one: '', two: '' };
  for (let i = 0; i < 8; i++) {
    for (const [window, id] of Object.entries(here)) {
      const x = beat({ window, kept: { save: { met: [id] }, settings: { pets: [id] } }, ask: [['menu', '']], ...say });
      seen[window] += JSON.stringify(Object.keys(x.pictures || {}));
    }
    await new Promise(r => setTimeout(r, 30));
  }
  assert.notEqual(seen.one, seen.two);
});
test('letters built out of blocks are known', () => {
  const quarters = c => [filled(c, 0.2, 0.2), filled(c, 0.8, 0.2), filled(c, 0.2, 0.8), filled(c, 0.8, 0.8)].map(Number).join('');
  const all = {
    '█': '1111',
    '▀': '1100',
    '▄': '0011',
    '▌': '1010',
    '▐': '0101',
    '▖': '0010',
    '▘': '1000',
    '▚': '1001',
    '▟': '0111',
  };
  for (const [c, is] of Object.entries(all)) assert.equal(quarters(c.codePointAt(0)), is, c);
  assert.equal(filled('a'.codePointAt(0), 0, 0), null);
});
test('no picture goes across the edge of the sidebar', () => {
  const px = new Uint32Array(8 * 2).fill(1);
  assert.deepEqual(held({ w: 8, h: 2, px }, 1, [1, 1], 0, 5), [
    [0, 0, 5, 2],
    [5, 0, 3, 2],
  ]);
  assert.deepEqual(held({ w: 8, h: 2, px }, 1, [1, 1]), [[0, 0, 8, 2]]);
});
test('the places in the terminal are found in what OpenCode draws', () => {
  const box = (at, o = {}, ...kids) => {
    const [x, y, width, height] = at,
      b = { x, y, width, height, visible: true, getChildren: () => kids, ...o };
    if (o.grey) b.backgroundColor = { toInts: () => [20, 20, 20, 255] };
    for (const k of kids) k.parent = b;
    return b;
  };
  const host = box([2, 37, 114, 1]),
    foot = box([120, 42, 38, 1]),
    asked = box([2, 2, 114, 3], { grey: true }),
    list = box(
      [2, 1, 114, 35],
      { overflow: 'hidden' },
      box([2, 2, 114, 40], {}, box([2, 2, 114, 3], { id: 'msg_1' }, asked), box([2, 6, 114, 3], { id: 'msg_2' })),
    ),
    bar = box([118, 1, 42, 43], { grey: true }, foot);
  box(
    [0, 0, 160, 44],
    { grey: true },
    box([0, 0, 160, 1]),
    box([0, 1, 160, 43], {}, box([0, 1, 118, 43], {}, list, box([2, 37, 114, 6], {}, host)), bar),
  );
  assert.deepEqual(pageOf(host, 160, 44), { x: 0, y: 1, w: 160, h: 43 });
  assert.deepEqual(pageOf(host, 160, 44, 1), { x: 0, y: 1, w: 160, h: 42 }, 'the lowest row stays free');
  /* when the screen cannot be found there is no page, so they paint nowhere rather than over the top of it (#137) */
  assert.equal(pageOf(host, 999, 999), null);
  assert.equal(messagesOf(host).list, list);
  assert.deepEqual(messagesOf(host).cards, [asked], 'an answer has no edge to stand on');
  assert.equal(sidebarOf(foot), bar);
  const page = { x: 0, y: 1, w: 160, h: 43 },
    ground = createGround({ size: () => [3, 5], page: () => page });
  assert.equal(ground.of(asked), ground.of(asked), 'the same one every time');
  assert.equal(ground.of(asked).getBoundingClientRect().top, 5);
  asked.y = 12;
  assert.equal(ground.of(asked).getBoundingClientRect().top, 55, 'it scrolled');
});
test('the page is found when the screen box is a column off or the sidebar shifts everything (#137)', () => {
  const box = (at, o = {}, ...kids) => {
    const [x, y, width, height] = at,
      b = { x, y, width, height, visible: true, getChildren: () => kids, ...o };
    for (const k of kids) k.parent = b;
    return b;
  };
  /* the owner's shape: sidebar open, the screen box laid out one column narrower than the renderer says */
  const host = box([32, 55, 100, 1]),
    pane = box([30, 1, 220, 60], {}, host),
    body = box([0, 1, 250, 60], {}, pane),
    root = box([0, 0, 250, 61], {}, box([0, 0, 250, 1]), body);
  assert.deepEqual(pageOf(host, 251, 61), { x: 0, y: 1, w: 251, h: 60 }, 'under the tabs, the whole width');
  /* a screen box a few rows short of the renderer still gives a page within what it holds */
  root.height = 57;
  assert.deepEqual(pageOf(host, 251, 61), { x: 0, y: 1, w: 251, h: 56 });
  /* far off the screen, or the host nowhere near it: nowhere to paint */
  assert.equal(pageOf(host, 999, 999), null);
  host.x = 300;
  assert.equal(pageOf(host, 251, 61), null, 'a host outside the screen box has no page');
  /* nothing above at all: no page */
  assert.equal(pageOf(box([0, 0, 10, 1]), 80, 24), null);
});
test('the three dots are in the middle of their button', () => {
  for (const size of [9, 14, 19, 24]) {
    const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED });
    sheet.clear(20, 10, [2, 4]);
    sheet.scene([{ kind: 'dots', x: 5, y: 5, size }], true);
    const { px, w } = sheet.painted,
      at = [];
    px.forEach((v, i) => v && at.push([i % w, Math.floor(i / w), v]));
    const [xs, ys] = [at.map(a => a[0]), at.map(a => a[1])],
      [x, y] = [Math.min(...xs) + Math.max(...xs), Math.min(...ys) + Math.max(...ys)];
    assert.ok(at.length > 60);
    for (const [i, j, v] of at) {
      assert.equal(px[j * w + x - i], v, `${size}: the same left and right`);
      assert.equal(px[(y - j) * w + i], v, `${size}: the same above and below`);
    }
  }
});
test('they glide in steps smaller than a drawn pixel', () => {
  const sheet = createSheet({ straight, turned, ink: () => RED }),
    e = { width: 2, height: 1, px: Uint32Array.from([RED, BLUE]) };
  e.whole = e.px;
  const at = (x, steps) => {
    sheet.clear(4, 1, [2, 4], steps);
    sheet.scene([{ kind: 'picture', e, m: [1, 0, 0, 1, x, 1], w: 2, h: 1, o: 1 }], true);
    const { px, w, rows } = sheet.painted;
    return [px.findIndex(Boolean) % w, px.filter(v => v === RED).length, rows];
  };
  assert.deepEqual(at(1, 3), [3, 9, [3, 6]], 'three by three on the screen');
  assert.deepEqual(at(4 / 3, 3), [4, 9, [3, 6]], 'one third further');
  assert.deepEqual(at(4 / 3, 1), [1, 1, [1, 2]], 'and in whole ones where there is nothing finer');
  const scene = x => [{ kind: 'picture', e, m: [1, 0, 0, 1, x, 1], w: 2, h: 1, o: 1 }];
  assert.equal(sign(scene(1), 3), sign(scene(1.1), 3), 'nothing to be seen');
  assert.notEqual(sign(scene(1), 3), sign(scene(4 / 3), 3));
  const was = sign(scene(1), 3);
  e.px = e.whole = Uint32Array.from([BLUE, RED]);
  assert.notEqual(sign(scene(1), 3), was, 'another picture');
});
test('nobody stands at the edge of the window', () => {
  const page = { x: 0, y: 1, w: 120, h: 29 },
    ground = createGround({ size: () => [2, 4], page: () => page, edge: 5 });
  assert.deepEqual(ground.element(() => ({ x: 2, y: 22, w: 90, h: 3 })).pad, [6, 0]);
  assert.equal(ground.element(() => null).pad, null);
});
test('in the sidebar they stand on what comes next', () => {
  const host = { y: 40, height: 1 },
    flat = { height: 0, parent: null },
    card = { y: 34, height: 6 };
  host.parent = flat;
  flat.parent = { height: 9, getChildren: () => [flat, { y: 30, height: 3, visible: false }, card] };
  assert.equal(under(host), 34);
  flat.parent.getChildren = () => [flat];
  assert.equal(under(host), 40);
});
test('feeding everybody gives each what there is most of', () => {
  const eaten = [],
    pack = { foods: [{ id: 'a' }, { id: 'b' }] },
    s = {
      settings: { pets: ['one', 'two'] },
      save: { pets: { one: { bought: {}, snacks: { a: 1, b: 3 } }, two: { bought: {}, snacks: {} } } },
      pack: () => pack,
      pet: id => ({ feed: f => eaten.push([id, f.id ?? f]) }),
      feed: (id, f) => eaten.push([id, f.id ?? f]),
    };
  feedAll(s);
  assert.deepEqual(eaten, [['one', 'b']]);
});
test('whoever falls in the terminal lands where you can see it', () => {
  const page = { x: 0, y: 1, w: 160, h: 43 };
  assert.deepEqual(
    depths(page, { x: 45, y: 22, w: 75 }, null, 20),
    [
      { x: 0, y: 44, w: 45 },
      { x: 45, y: 22, w: 75 },
      { x: 120, y: 44, w: 40 },
    ],
    'beside the box at the start, down to the bottom',
  );
  assert.deepEqual(
    depths(page, { x: 2, y: 37, w: 114 }, { x: 118, y: 42 }, 20),
    [
      { x: 0, y: 37, w: 118 },
      { x: 118, y: 42, w: 42 },
    ],
    'in a session, on the box or in the sidebar',
  );
});
test('no picture lies on the lowest row, or Windows Terminal scrolls the whole screen', () => {
  const page = { x: 0, y: 1, w: 160, h: 42 };
  assert.deepEqual(depths(page, { x: 2, y: 37, w: 114 }, { x: 118, y: 44 }, 20)[1], { x: 118, y: 43, w: 42 });
  assert.ok(fits(40, 3, 44));
  assert.ok(!fits(41, 3, 44), 'it would touch the lowest row');
  assert.ok(!fits(-1, 3, 44), 'nor over the top');
});
test('who is here is always listed in the same order', async () => {
  const list = async pets => {
    const kept = { save: { met: ['cobble', 'rollo', 'gus'] }, settings: { pets } },
      say = { w: 800, h: 300, dpr: 2, state: { state: 'idle', helpers: [], waiting: null }, moments: [], panel: { pet: '' } };
    for (let i = 0; i < 20; i++) {
      const x = beat({ window: pets.join(), kept, ...say });
      if (x.menu) return x.menu.all;
      await new Promise(r => setTimeout(r, 30));
    }
  };
  const all = await list(['gus', 'rollo']);
  assert.ok(all.length >= 7, 'those who are out as well');
  assert.deepEqual(await list(['rollo']), all);
  assert.deepEqual(await list(['cobble', 'gus', 'rollo']), all);
});
test('they go beside the message box, and wake up when somebody is back', async () => {
  const ids = ['cobble', 'rollo', 'gus'],
    { createPlay, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    /* saved before there was more than the message box */
    settings = { pets: ids, places: ['box'], knows: ['box', 'floor'], sound: true },
    play = createPlay({ kept: { save: { met: ids }, settings } }),
    land = { box: [150, 850, 500], beside: [[0, 150, 600], [850, 1000, 600]], top: [0, 1000, 0] }, // prettier-ignore
    heard = [],
    sent = [],
    beats = async (n, more = {}) => {
      for (let i = 0; i < n; i++) {
        const x = play.beat({ w: 1000, h: 600, dpr: 2, land, state: { state: 'idle', helpers: [], waiting: null }, ...more });
        for (const [, , file] of Object.values(x.pictures || {})) sent.push(file);
        if (x.sound && play.stage.arriving) heard.push(x.sound.k);
        await new Promise(r => setTimeout(r, 25));
      }
    };
  await beats(60);
  const { world } = play.stage.store;
  assert.deepEqual(world.settings.places, ['box', 'beside', 'ceiling']);
  const at = Object.groupBy(world.surfaces(), s => s.place);
  assert.deepEqual(at.beside.map(s => [s.x0, s.x1, s.y]), [[0, 150, 600], [850, 1000, 600]]); // prettier-ignore
  assert.equal(at.box[0].y, 500);
  assert.ok(at.ceiling[0].hang);
  assert.ok(heard.length && heard.every(k => packs.some(p => k === `${p.id} ${p.sounds.hello}`)), `their hellos: ${heard}`);
  for (const p of world.pets) p.sleep();
  await beats(4);
  assert.ok(world.pets.some(p => p.asleep));
  /* one goes to bed first, and is still on the way when somebody comes back */
  const random = Math.random;
  Math.random = () => 0.1;
  world.pets[0].sleep();
  await beats(3);
  Math.random = random;
  assert.ok(world.pets[0].busy === 'sleep' && !world.pets[0].asleep);
  await beats(1, { awake: true });
  await beats(110);
  assert.ok(!world.pets.some(p => p.busy === 'sleep'));
  /* something in the message box changed: they look at the box */
  await beats(1, { typed: true });
  const { company } = world;
  assert.ok(performance.now() - company.last < 500);
  assert.deepEqual([company.place.x0, company.place.x1, company.place.y0], [at.box[0].x0, at.box[0].x1, 500]);
  assert.ok(sent.length > 20);
  assert.equal(new Set(sent).size, sent.length, 'each picture goes over once');
  play.stop();
});
test('what OpenCode wants of the files', () => {
  const pack = JSON.parse(read('package.json'));
  for (const f of ['server.mjs', 'tui.mjs', 'gui', 'packs']) assert.ok(pack.files.includes(f), f);
  /* OpenCode only finds its own imports when a space follows `from` */
  assert.doesNotMatch(read('tui.mjs'), /from["']@op/);
  /* the app's interpreter has neither */
  assert.doesNotMatch(read('gui/init.js'), /\bglobalThis\b|\bperformance\b/);
  assert.match(read('gui/plugin.toml'), new RegExp(`^version = "${pack.version}"$`, 'm'));
});

/* An app whose pictures are decoded after a while, and drawn only a while after that */
const app = (decode = 20) => {
  Uint8Array.fromBase64 ||= s => new Uint8Array(Buffer.from(s, 'base64')); // the app has it, an older Node hasn't
  let t = 1000,
    ids = 0;
  const loaded = new Map(),
    painted = new Map(),
    drawn = [], // everything it was told to draw, as [id, how clear]
    shelf = createShelf(
      {
        FromEncoded: () => (loaded.set(++ids, t + decode), ids),
        State: id => ({ status: t >= loaded.get(id) ? 'loaded' : 'loading' }),
        Release: id => (loaded.delete(id), painted.delete(id)),
      },
      () => t,
    );
  const file = n => ({ [n]: [10, 10, 'AAAA'] });
  /* draws picture n and gives what is really seen of it, as [id, place] */
  const look = (n, place) => {
    t += 28;
    return shelf.show('gus', n, place).flatMap(([id, at, opacity]) => {
      drawn.push([id, opacity]);
      if (!painted.has(id) && t >= loaded.get(id)) painted.set(id, t + 38);
      return opacity === 1 && t >= painted.get(id) ? [[id, at]] : [];
    });
  };
  return { shelf, file, look, drawn };
};

test('a mascot gets on without waiting for its next picture', () => {
  const { shelf, file, look } = app(600);
  shelf.take({ ...file(1), ...file(2) });
  for (let i = 0; i < 40; i++) look(1, [100, 50, 20, 20]);
  /* the next one is on its way, and wider: the old one goes along, with its feet where they belong */
  assert.deepEqual(look(2, [110, 40, 30, 30]), [[1, [115, 50, 20, 20]]]);
  assert.deepEqual(look(2, [900, 40, 30, 30]), [[1, [100, 50, 20, 20]]], 'nobody walks that far in one go');
});

test('new clothes whose size nobody knows yet leave the old picture where it is', () => {
  const { shelf, file, look } = app();
  shelf.take(file(1));
  for (let i = 0; i < 10; i++) look(1, [20, 20]);
  assert.deepEqual(look('santa', null), [[1, [20, 20]]]);
  shelf.take(file('2:santa'));
  let seen;
  for (let i = 0; i < 10; i++) seen = look('2:santa', [30, 30]);
  assert.deepEqual(seen, [[2, [30, 30]]]);
});

test('between two beats they are seen on the way', () => {
  let t = 1000;
  const glide = createGlide(() => t);
  for (const x of [0, 0, 0]) (glide.news([['gus', x, 5]]), (t += 33));
  assert.ok(!glide.moving);
  glide.news([['gus', 10, 5]]);
  assert.ok(glide.moving);
  assert.deepEqual(glide.behind('gus'), [-10, 0]);
  t += 16;
  const [x] = glide.behind('gus');
  assert.ok(x > -6 && x < -4, `${x}`);
  t += 40;
  assert.deepEqual(glide.behind('gus'), [0, 0]);
  glide.news([['gus', 500, 5]]);
  assert.deepEqual(glide.behind('gus'), [0, 0], 'a jump is no walk');
});

test('the app hears whom the pointer carries, and Rollo hangs where he is put', async () => {
  const ids = ['rollo', 'gus'],
    { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    settings = { pets: ids, places: ['box', 'ceiling'], knows: ['box', 'beside', 'ceiling', 'floor'], sound: false },
    play = createPlay({ kept: { save: { met: ids }, settings } }),
    land = { box: [0, 1000, 500], beside: [], top: [0, 1000, 60] };
  let last = {},
    things = [];
  const beats = async (n, events = []) => {
    for (let i = 0; i < n; i++) {
      last = play.beat({
        w: 1000,
        h: 500,
        dpr: 2,
        land,
        state: { state: 'idle', helpers: [], waiting: null },
        events: i ? [] : events,
      });
      if (last.things) things = last.things;
      await new Promise(r => setTimeout(r, 20));
    }
  };
  await beats(80);
  const { world } = play.stage.store,
    rollo = world.pets.find(p => p.id === 'rollo');
  /* above the edge, far above it, and well under it */
  for (const y of [70, 0, 150]) {
    rollo.go(async () => rollo.loop(rollo.idle()));
    if (rollo.side) Object.assign(rollo, { side: 0, x: 500 }); // it may still be looking round the corner
    await beats(2);
    const [x0, y0] = [rollo.x, rollo.y + (rollo.roof ? 30 : -20)];
    await beats(3, [['move', x0, y0, 0], ['down', x0, y0, 0], ['move', x0 + 10, y0, 0], ['move', 500, y, 0]]); // prettier-ignore
    assert.ok(rollo.held);
    const [from, to] = last.carry,
      before = things[from];
    assert.ok(to > from);
    await beats(2, [['move', 540, y, 0]]);
    assert.equal(things[last.carry[0]][3] - before[3], 40, 'it is where the pointer is');
    await beats(60, [['up', 540, y, 0]]);
    assert.equal(last.carry, undefined);
    assert.ok(rollo.roof && rollo.ground.hang, `dropped at ${y}`);
  }
  play.stop();
});

test('a mascot never blinks away while its next picture is on the way', () => {
  const { shelf, file, look } = app(),
    seen = [];
  for (let i = 0; i < 90; i++) {
    const n = 1 + Math.floor(i / 2); // quicker than a picture gets there
    shelf.take(file(n));
    seen.push(look(n, [n]));
  }
  const first = seen.findIndex(l => l.length);
  assert.ok(first > 0 && first < 8, `the first after ${first}`);
  for (const l of seen.slice(first)) assert.equal(l.length, 1);
  assert.ok(new Set(seen.flat().map(l => l[0])).size > 30, 'and it still moves');
  /* each lies where it belongs, also when somebody else is next */
  for (const [id, [n]] of seen.flat()) assert.equal(id, n);
});

test('a mascot keeps moving while its pictures take long to load', () => {
  const { shelf, file, look } = app(600),
    seen = [];
  for (let i = 0; i < 200; i++) {
    const n = 1 + Math.floor(i / 2);
    shelf.take(file(n));
    seen.push(look(n, [n]).map(l => l[0])[0]);
  }
  let since = 0,
    longest = 0;
  seen.slice(30).forEach((n, i, l) => {
    if (n !== l[i - 1]) since = i;
    longest = Math.max(longest, i - since);
  });
  assert.ok(longest * 28 < 1000, `stood still for ${longest * 28} ms`);
});

test('a picture that comes back after a while is painted unseen first', () => {
  const { shelf, file, look } = app();
  shelf.take(file(1));
  shelf.take(file(2));
  for (let i = 0; i < 9; i++) look(1, [1]);
  assert.equal(look(2, [2]).length, 1);
  for (let i = 0; i < 9; i++) look(2, [2]);
  /* the app forgot what the first looks like, so the second stays until the first is there again */
  const back = shelf.show('gus', 1, [1]);
  assert.deepEqual(
    back.map(([, [n], opacity]) => [n, opacity]),
    [
      [2, 1],
      [1, 0.01],
    ],
  );
});

test('what the app draws of a picture never changes how clear it is, for it would fade that', () => {
  const { shelf, file, look, drawn } = app(),
    clear = {};
  for (let i = 0; i < 90; i++) {
    const n = 1 + Math.floor(i / 30);
    shelf.take(file(n));
    look(n, [n]);
  }
  for (const [image, seen] of drawn) assert.equal((clear[nameOf(image, seen)] ??= seen), seen);
  assert.equal(Object.values(clear).filter(o => o === 1).length, 3, 'all three were seen');
});

test('a place of the app is gone only when it misses something new', () => {
  let t = 0;
  const slots = createSlots(() => t);
  slots.drew('box');
  t = 60000;
  slots.all();
  assert.ok(slots.has('box'), "nothing new, so it needn't be drawn");
  slots.news();
  t += 900;
  assert.ok(slots.has('box'), 'the window is hidden, so nothing is drawn');
  slots.all();
  slots.drew('box');
  slots.news();
  t += 200;
  slots.all();
  assert.ok(slots.has('box'));
  t += 300;
  slots.all();
  assert.ok(!slots.has('box'), 'the window is drawn again and again without it');
});
test('with sounds off, at no volume or in quiet mode the app gets no sound, also not when they jump to the ceiling and back', async () => {
  const { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    settings = { pets: ['rollo'], places: ['box'], knows: ['box', 'floor'], sound: true, volume: 5 },
    play = createPlay({ kept: { save: { met: ['rollo'] }, settings } }),
    land = { box: [150, 850, 500], beside: [[0, 150, 600], [850, 1000, 600]], top: [0, 1000, 0] }, // prettier-ignore
    beats = async n => {
      const heard = [];
      for (let i = 0; i < n; i++) {
        const x = play.beat({
          w: 1000,
          h: 600,
          dpr: 2,
          land,
          focused: true,
          state: { state: 'idle', helpers: [], waiting: null },
        });
        if (x?.sound?.k) heard.push(x.sound.k);
        await new Promise(r => setTimeout(r, 20));
      }
      return heard;
    };
  await beats(120);
  const { store } = play.stage,
    { world } = store,
    { sounds } = world,
    rollo = world.pets[0],
    trip = async asked => {
      const heard = [];
      for (const place of ['ceiling', 'box']) {
        rollo.go(() =>
          rollo.jump(
            world.surfaces().find(s => s.place === place),
            400,
          ),
        );
        rollo.asked = asked;
        heard.push(...(await beats(55)));
      }
      return heard;
    };
  assert.ok((await trip(true)).length, 'with sounds on you hear him jump');
  for (const [what, change, back] of [
    ['off', { sound: false }, { sound: true }],
    ['no volume', { volume: 0 }, { volume: 5 }],
    ['quiet', { quiet: 'calm' }, { quiet: 'off' }],
  ]) {
    store.set(change);
    await beats(8); // what was made before that is still on its way, one with each beat
    const heard = await trip(what !== 'off');
    for (const name of [...Object.keys(SHARED), ...Object.keys(rollo.pack.sounds.make)]) {
      sounds.cue(rollo, name);
      sounds.effect(name, { by: rollo, asked: true });
      sounds.score(name, { asked: true });
    }
    store.hello('rollo');
    heard.push(...(await beats(3)));
    assert.deepEqual(heard, [], what);
    store.set(back);
    await beats(15);
  }
  play.stop();
});

test('a mascot that opens the panel between two beats is heard with the next one', () => {
  const { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    play = createPlay({ kept: { save: { met: ['rollo'] }, settings: { pets: ['rollo'] } } }),
    beat = () => play.beat({ w: 1000, h: 600, dpr: 2, focused: true, state: { state: 'idle', helpers: [], waiting: null } });
  beat();
  play.stage.store.world.onPanel('rollo', 'care');
  assert.deepEqual(beat().open, ['rollo', 'care']);
  assert.equal(beat().open, undefined);
  play.stop();
});

test('they come and go at the edge of the window, never at the one of the message box', async () => {
  const { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    ids = ['rollo', 'gus'], // one that walks and one that flies
    settings = {
      pets: ids,
      places: ['box', 'beside'],
      knows: ['box', 'beside', 'ceiling', 'floor'],
      wander: 'none',
      sound: false,
    };
  const sides = (a, b) => [[0, a, 700], [b, 1000, 700]]; // prettier-ignore
  const lands = {
    'a small window': { box: [12, 988, 600], gaps: sides(12, 988) },
    'a little room beside it': { box: [50, 950, 600], gaps: sides(50, 950) },
    'before the first message': { box: [100, 900, 300], gaps: sides(100, 900) },
    'a large window': { box: [200, 800, 600], beside: sides(200, 800) },
    'a narrow page and the side panel': { box: [12, 588, 600], gaps: [[0, 12, 700]], beside: [[588, 1000, 700]] },
  };
  /* they share one clock: a beat of one land moves all of them on, so all of them are looked at after each */
  const looks = new Set();
  let lag = 0,
    before = performance.now();
  await Promise.all(
    Object.entries(lands).map(async ([name, land]) => {
      const play = createPlay({ kept: { save: { met: ids }, settings } });
      const beats = async (done, most = 700) => {
        for (let i = 0; i < most; i++) {
          const t = performance.now();
          lag = Math.min(50, t - before); // no step is longer than that
          before = t;
          play.beat({ w: 1000, h: 700, dpr: 2, land, state: { state: 'idle', helpers: [], waiting: null } });
          for (const look of looks) look();
          if (done()) return;
          await new Promise(r => setTimeout(r, 15));
        }
        assert.fail(`${name}: that took too long`);
      };
      let start = 0;
      await beats(() => ++start > 10);
      const { world } = play.stage.store,
        places = world.surfaces().filter(s => s.place === 'box' || s.place === 'beside');
      assert.equal(places.length, 1 + (land.beside?.length || 0));
      /* nothing else comes in between */
      const go = world.pets.map(p => p.go.bind(p));
      for (const p of world.pets) p.go = async () => {};
      /* less than a step of it is still to be seen; on a busy machine the steps are longer */
      const seen = q => {
        const step = 14 * Math.max(1, lag / 12);
        return q.x + q.half > step && q.x - q.half < 1000 - step && q.y - q.high < 700 - step;
      };
      for (const place of land.beside ? ['box', 'beside'] : ['box']) {
        const at = world.pets.map(() => []),
          last = [];
        world.pets.forEach((p, i) =>
          go[i](async () => {
            const l = places.filter(s => s.place === place),
              s = l[i] || l[0],
              [a, b] = p.range(s);
            Object.assign(p, { air: false, side: 0, sink: 0, gone: false, on: s.key, y: s.y });
            /* one at each end of the box, and beside it nearer to the box, where it is no way out */
            p.x = place === 'box' ? [a, b][i] : (s.x0 + s.x1) / 2 + [5, -5][i];
            await p.exit();
            at[i].push(seen(last[i]) && `gone at ${last[i].x}, ${last[i].y}`);
            p.enter();
            at[i].push(seen(p) && `back at ${p.x}, ${p.y}`);
          }, 'test'),
        );
        const look = () =>
          world.pets.forEach((p, i) => {
            if (!p.gone) last[i] = { x: p.x, y: p.y, half: p.half, high: p.high };
          });
        looks.add(look);
        await beats(() => at.every(l => l.length > 1));
        looks.delete(look);
        assert.deepEqual(at.flat(), [false, false, false, false], `${name}: ${place}`);
      }
      play.stop();
    }),
  );
});

test('while the side panel slides they stay where they are on the message box and beside it', () => {
  let t = 1000;
  const slide = createSlide(() => t);
  assert.equal(slide.to(0, 'a'), 0);
  assert.equal(slide.on, false, 'nothing moves at first');
  assert.equal(slide.to(400, 'a'), 0, 'it starts where it was');
  const seen = [];
  for (; t < 1700; t += 16) seen.push(slide.to(400, 'a'));
  assert.ok(
    seen.every((x, i) => !i || x > seen[i - 1]),
    'and goes one way',
  );
  assert.ok(seen.at(-1) > 399.9 && !slide.on, 'until it is there');
  slide.to(0, 'a');
  t += 50;
  const half = slide.to(0, 'a');
  assert.ok(half > 100 && half < 390);
  assert.equal(slide.to(400, 'a'), half, 'it turns round where it is');
  assert.equal(slide.to(0, 'b'), 0, 'another session is there at once');

  const wide = { left: 300, right: 1000, w: 1300 },
    narrow = { left: 12, right: 512, w: 1300 },
    at = (was, is, x, w) => {
      const [share, off] = ride(was, is, x, w);
      return is.left + share * (is.right - is.left) + off;
    };
  assert.equal(at(wide, narrow, 625, 50), 237, 'in the middle of the box');
  assert.equal(at(wide, narrow, 300, 0), 12, 'at its end');
  assert.equal(at(wide, narrow, 125, 50), -19, 'halfway in the room beside it');
  assert.equal(at(narrow, wide, at(wide, narrow, 1100, 60), 60), 1100, 'there and back');
  for (const x of [0, 150, 299, 301, 999, 1200])
    assert.equal(Math.round(at(wide, wide, x, 40)), x, 'nothing slides, nothing moves');
});

test('a shut sidebar is no sidebar, though the app draws what is in it', () => {
  const at = (look, window, side, more) => look({ window, side, drawn: true, like: 'a', ...more });
  let look = createSidebar();
  assert.equal(at(look, 1500, 876), 0, 'shut from the start');
  assert.equal(at(look, 1500, 636), 240, 'it opens');
  assert.equal(at(look, 1500, 636, { drawn: false }), 0, 'the tabs are at the top');
  look = createSidebar();
  assert.equal(at(look, 1500, 636), 240, 'open from the start');
  assert.equal(at(look, 1500, 876), 0, 'it shuts');
  /* a chat somebody dragged wider */
  look = createSidebar();
  assert.equal(at(look, 1920, 1056), 240);
  assert.equal(at(look, 1920, 1024), 240, 'the chat is being dragged');
  assert.equal(at(look, 1920, 903), 240);
  assert.equal(at(look, 1920, 1143), 0, 'and the sidebar shuts');
  assert.equal(at(look, 1920, 843), 300, 'and opens again, wider');
  assert.equal(at(look, 1920, 1000, { like: 'b' }), 300, 'another session has another chat');
  assert.equal(at(look, 700, 100), 0, 'no room for one');
  assert.equal(at(createSidebar(), 1200, 480), 240, 'nobody can tell in a narrow window');
});

test('in a small window the sidebar is known from the first look', () => {
  /* as the app shares out what is left beside the sidebar. The chat gets less of it once somebody dragged it */
  const side = (window, bar, dragged) => {
    const room = window - bar - 24,
      least = dragged ? 400 : 450;
    if (room < least + 320) return (room * 320) / (least + 320);
    return room - Math.min(600, Math.max(least, room - (dragged ? 320 : 480)));
  };
  const look = (window, bar, dragged, sidebar = createSidebar()) =>
    sidebar({ window, side: side(window, bar, dragged), drawn: true, like: 'a' });
  for (const window of [768, 775, 850, 930]) {
    assert.equal(look(window, 0), 0, `${window}, shut`);
    assert.equal(look(window, 240), 240, `${window}, open`);
  }
  for (const window of [768, 850, 930]) assert.equal(look(window, 0, true), 0, `a dragged chat, ${window}, shut`);
  for (const window of [768, 800, 900]) assert.equal(look(window, 240, true), 240, `a dragged chat, ${window}, open`);
  /* a sidebar somebody made wider keeps its width in a smaller window */
  const sidebar = createSidebar();
  assert.equal(look(1500, 300, false, sidebar), 300);
  assert.equal(look(900, 300, true, sidebar), 300);
  /* another size of the window, and for a moment still the old side panel */
  for (const [from, to] of [
    [1500, 768],
    [768, 1500],
  ])
    for (const bar of [0, 240]) {
      const sidebar = createSidebar(),
        at = (window, side) => sidebar({ window, side, drawn: true, like: 'a' });
      at(from, side(from, bar, true));
      at(to, side(from, bar, true));
      assert.equal(at(to, side(to, bar, true)), bar, `from ${from} to ${to}, ${bar}`);
    }
});

test('a side panel that gave way to the chat still tells whether there is a sidebar', () => {
  const at = (look, window, side, more) => look({ window, side, drawn: true, like: 'a', ...more });
  let look = createSidebar();
  assert.equal(at(look, 1280, 656), 0, 'shut');
  assert.equal(at(look, 1280, 480), 240, 'it opens, and the panel gives way by less than that');
  assert.equal(at(look, 1280, 656), 0, 'and shuts');
  assert.equal(at(createSidebar(), 1100, 480), 0, 'shut from the start');
  look = createSidebar();
  assert.equal(at(look, 1500, 576), 300, 'a wider one');
  assert.equal(at(look, 1280, 480), 300, 'in a smaller window');
});

test('beside a chat dragged as wide as it goes the sidebar is a guess, until the pointer tells', () => {
  /* as measured in the app: the side panel stays at 320, whether the sidebar is open or shut */
  const look = createSidebar(),
    at = (window, side, bar) => look({ window, side, drawn: true, like: 'a', bar });
  assert.equal(at(1280, 320), 240, 'not 486');
  assert.equal(look.sure(), false);
  assert.equal(at(1280, 320, 0), 0, 'the message box is too wide for one');
  assert.equal(at(1280, 320), 0);
  assert.equal(look.sure(), false, 'it can open and nobody hears of it');
  assert.equal(at(1280, 320, 240), 240);
  assert.equal(at(1280, 320), 240);
  assert.equal(at(1500, 636), 240);
  assert.equal(look.sure(), true);
});

test('the pointer tells how wide the sidebar is, whatever was guessed', () => {
  /* somebody dragged the chat to 536 */
  const look = createSidebar(),
    at = (side, bar) => look({ window: 1280, side, drawn: true, like: 'a', bar });
  at(720);
  assert.equal(at(720, 0), 0, 'there is none');
  assert.equal(at(720), 0, 'and it stays that way');
  assert.equal(at(480), 240, 'it opens');
  assert.equal(at(420, 300), 300, 'one that is wider');
  assert.equal(at(420), 300);
});

test('a drawing is used again wherever they stand, unless it asks how much room there is', () => {
  let drawn = 0;
  const pack = reuse({
      id: 'one',
      anims: { walk: {}, speak: {} },
      moves: { walk: { id: 'walk' } },
      intro: () => 0,
      outro: () => 0,
      total: (id, n = 1) => 12 * n,
      draw: (id, f, { room }) => [++drawn, id, f, id === 'speak' ? room[0] : 0],
    }),
    /* a turn for each, or on a busy computer the time for new pictures is over and the last one stays */
    at = (id, f, left) => (thrift.turn(1), pack.draw(id, f, { cycles: 1e6, room: [left, 100, 50] }));
  const first = at('walk', 3, 10);
  assert.equal(at('walk', 3, 11), first, 'a step further');
  assert.equal(at('walk', 15, 12), first, 'the next round of a walk');
  assert.equal(drawn, 1);
  assert.equal(at('speak', 3, 10)[3], 10);
  assert.equal(at('speak', 3, 40)[3], 40, 'this one depends on the room');
  assert.equal(at('speak', 3, 10)[3], 10);
  assert.equal(drawn, 3);
});
test('the last in line has new pictures too, and whoever walks has one for every step', () => {
  const slow = id =>
      reuse({
        id,
        anims: { idle: {}, walk: {} },
        moves: { walk: { id: 'walk' } },
        intro: () => 0,
        outro: () => 0,
        total: (_, n = 1) => 1000 * n,
        draw(_, f) {
          for (const t = performance.now() + 5; performance.now() < t;);
          return [f];
        },
      }),
    all = ['a', 'b', 'c', 'd', 'e'].map(slow),
    seen = { last: new Set(), walk: new Set() };
  for (let f = 0; f < 30; f++) {
    thrift.turn(all.length);
    all.forEach((p, i) => {
      const px = p.draw(i === 3 ? 'walk' : 'idle', f, { cycles: 1e6 });
      if (i === 3) seen.walk.add(px[0]);
      if (i === 4) seen.last.add(px[0]);
    });
  }
  assert.equal(seen.walk.size, 30);
  assert.ok(seen.last.size > 5, `${seen.last.size} pictures of 30`);
});
test('what is thrown below the message box paints nowhere over it or the footer (#137)', () => {
  const page = { x: 0, y: 1, w: 252, h: 60 },
    place = { x: 2, y: 54, w: 206 },
    grain = [2, 4],
    band = bandOf(page, place, grain, 54, 210);
  assert.deepEqual(band, { top: 39, low: 54, bottom: 59, wall: 420 }, 'the band stops at the box and above the footer');
  const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED });
  sheet.clear(page.w, page.h, grain);
  const tall = Array(22 * grain[1] * 4 * grain[0]).fill(RED); // from row 38 down past the footer
  sheet.stamp({ w: 4 * grain[0], px: tall }, 20 * grain[0], 38 * grain[1]);
  sheet.stamp({ w: 4 * grain[0], px: tall }, 215 * grain[0], 55 * grain[1]);
  const seen = { main: [], side: [] };
  sheet.show(
    (x, y) => seen.main.push(y),
    () => {},
    NIGHT,
    false,
    { top: band.top * grain[1], low: band.low * grain[1], from: 0, to: band.wall },
  );
  sheet.show(
    (x, y) => seen.side.push(y),
    () => {},
    NIGHT,
    false,
    { top: band.top * grain[1], low: band.bottom * grain[1], from: band.wall, to: page.w * grain[0] },
  );
  assert.ok(seen.main.length && seen.side.length);
  assert.ok(
    seen.main.every(y => y >= band.top && y < band.low),
    'nothing over the box or below it',
  );
  assert.ok(
    seen.side.every(y => y >= band.top && y < band.bottom),
    'and nothing over the footer in the sidebar',
  );
  const { w, h, px, rows } = sheet.painted,
    clipped = [Math.max(rows[0], band.top * grain[1]), Math.min(rows[1], band.low * grain[1])],
    pieces = held({ w, h, px, rows: clipped }, 1, grain);
  assert.ok(pieces.length);
  assert.ok(
    pieces.every(([, y, , qh]) => y >= band.top && y + qh <= band.low),
    'pictures are cut to the same band',
  );
});
test('the tall snail with its parcel does not come onto the newest messages (#137)', () => {
  const page = { x: 0, y: 1, w: 252, h: 60 },
    place = { x: 2, y: 54, w: 206 },
    grain = [2, 4],
    band = bandOf(page, place, grain, 54, 210),
    y = (place.y - page.y) * grain[1],
    com = { x0: 0, x1: 206 * grain[0], y, hang: false, high: false },
    desk = { x0: 0, x1: 600, y: 500, hang: false, high: false },
    view = y0 => () => ({ x0: 0, y0, x1: 1000, y1: 600 });
  assert.equal(fitsSnail({ unit: 1, view: view(band.top * grain[1]) }, com), false, 'no room above the composer');
  assert.equal(fitsSnail({ unit: 1, view: view(0) }, desk), true, 'on a window it still comes');
});
test('tiny is genuinely smaller than small in blocks (#4)', () => {
  assert.deepEqual(blockGrain('tiny'), [3, 6], 'tiny has a grain of its own');
  assert.deepEqual(blockGrain('small'), [2, 4]);
  assert.deepEqual(blockGrain('large'), [1, 2]);
  assert.deepEqual(blockGrain(undefined), [2, 4], 'anything else keeps the grain of small');
  assert.ok(
    blockGrain('tiny')[0] > blockGrain('small')[0] && blockGrain('tiny')[1] > blockGrain('small')[1],
    'more drawn pixels in a cell, so a smaller drawing',
  );
  const page = { x: 0, y: 1, w: 252, h: 60 },
    place = { x: 2, y: 54, w: 206 },
    small = bandOf(page, place, blockGrain('small'), 54, 0),
    tiny = bandOf(page, place, blockGrain('tiny'), 54, 0);
  assert.ok(tiny.low - tiny.top < small.low - small.top, 'the tiny band is shorter than the small one');
  assert.ok(tiny.low - tiny.top >= Math.ceil(54 / blockGrain('tiny')[1]), 'and still tall enough for them');
});
test('the band leaves the whole head above the feet at every grain (#5)', () => {
  const page = { x: 0, y: 1, w: 252, h: 60 },
    place = { x: 2, y: 54, w: 206 };
  for (const grain of [blockGrain('tiny'), blockGrain('small'), blockGrain('large')]) {
    const [cw, ch] = grain,
      band = bandOf(page, place, grain, 54, 0);
    /* they stand with their feet on the ground row, the band's last one, so the rows above it — low − 1 − top of them —
       have to hold the whole 54px head, or its top is cut at rest and it vanishes when dragged up (#5) */
    assert.ok(
      (band.low - 1 - band.top) * ch >= 54,
      `${cw}×${ch} leaves ${(band.low - 1 - band.top) * ch}px above the feet, short of the 54px head`,
    );
  }
});
test('a sheet reads back each cell whole, whatever its grain (#5)', () => {
  for (const grain of [blockGrain('tiny'), blockGrain('small'), blockGrain('large')]) {
    const [cw, ch] = grain,
      sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED }),
      cells = [];
    sheet.clear(3, 2, grain);
    /* paint the cell next to the first one, and only it */
    sheet.stamp({ w: cw, px: Array(cw * ch).fill(BLUE) }, cw, 0);
    sheet.show(
      (...a) => cells.push(a),
      () => {},
      NIGHT,
    );
    assert.equal(cells.length, 1, `${cw}×${ch}: one cell painted, one cell read back`);
    assert.deepEqual(cells[0].slice(0, 2), [1, 0], 'in the cell it was painted in, not a neighbour');
    assert.equal(cells[0][3], BLUE);
  }
});
test('the invalidation key covers the geometry that moves band and scene (#6)', () => {
  const base = {
    sign: 'picture 1 2 3',
    page: { x: 0, y: 1, w: 252, h: 60 },
    place: { x: 2, y: 54, w: 206, h: 3 },
    look: 'plain',
    covered: false,
    cells: [2, 4],
    band: { top: 39, low: 54, bottom: 59, wall: 420 },
    scrollTop: 0,
    side: { y: 1, scrollTop: 0 },
    visual: 'sig-a',
    theme: 'dark:4281294366',
  };
  /* a static scene keeps its key, so nothing is built anew for it */
  assert.equal(bandKey(base), bandKey({ ...base, page: { ...base.page }, place: { ...base.place }, band: { ...base.band } }));
  for (const [what, over] of [
    ['the scene itself', { sign: 'picture 1 2 4' }],
    ['the page', { page: { ...base.page, y: 2 } }],
    ['the message box', { place: { ...base.place, y: 53 } }],
    ['the box dragged wide', { place: { ...base.place, w: 200 } }],
    ['the box grown tall, as it does on hover', { place: { ...base.place, h: 4 } }],
    ['the look', { look: 'pictures' }],
    ['a window over it', { covered: true }],
    ['the grain', { cells: [3, 6] }],
    ['the band', { band: { ...base.band, top: 38 } }],
    ['the sidebar column', { band: { ...base.band, wall: 0 } }],
    ['the messages scrolled', { scrollTop: 12 }],
    ['the sidebar moved', { side: { ...base.side, y: 2 } }],
    ['the sidebar scrolled', { side: { ...base.side, scrollTop: 8 } }],
    ['the sidebar gone', { side: null }],
    ['the background highlight changed, as on hover', { visual: 'sig-b' }],
    ['the background gone', { visual: '' }],
    ['the terminal theme switched (mode or base background)', { theme: 'light:4294967295' }],
  ])
    assert.notEqual(bandKey({ ...base, ...over }), bandKey(base), `${what} must invalidate the sheet (#6, #8, #13)`);
});
test('the visual signature follows what is drawn behind the band, sampled at a fixed stride (#8)', () => {
  const page = { x: 0, y: 1, w: 32, h: 12 },
    band = { top: 2, low: 9, bottom: 11, wall: 0 },
    buffer = (w = 40, h = 16) => {
      const n = w * h;
      return {
        width: w,
        char: new Uint32Array(n).fill(65),
        bg: new Uint8Array(n * 4).fill(10),
        fg: new Uint8Array(n * 4).fill(200),
      };
    },
    at = (buf, x, y) => (page.y + y) * buf.width + x,
    sig = (buf, over = {}, top = band.top, wall = 0) => visualSig(buf, page, { ...band, ...over }, top, wall);
  assert.equal(visualSig(null, page, band, band.top), '', 'nothing to read, no signature');
  assert.equal(visualSig({}, page, band, band.top), '', 'a buffer without a width is nothing to read');
  const base = buffer();
  assert.ok(sig(base).length, 'a signature is a string');
  assert.equal(sig(base), sig(buffer()), 'the same screen keeps the same signature, so nothing is rebuilt for it');
  /* a change on a sampled cell flips it: its colours, or the letter and its colour */
  const bg = buffer(),
    fg = buffer(),
    ch = buffer();
  bg.bg[at(bg, 0, band.top) * 4] = 99;
  fg.fg[at(fg, 8, 5) * 4] = 77;
  ch.char[at(ch, 16, 4)] = 66;
  for (const [what, buf] of [
    ['the background colour', bg],
    ['the letter colour', fg],
    ['the letter', ch],
  ])
    assert.notEqual(sig(buf), sig(base), `${what} inside the band must invalidate the sheet (#8)`);
  assert.notEqual(sig(base, {}, band.top + 2), sig(base), 'where the drawing reaches is part of what is read');
  /* outside the painted band it is not read: below the band's low row, above its top, or between two sampled columns */
  const out = buffer();
  out.bg[at(out, 0, band.low) * 4] = 99;
  out.bg[at(out, 0, band.top - 1) * 4] = 99;
  out.bg[at(out, 1, band.top) * 4] = 99;
  assert.equal(sig(out), sig(base), 'below the band, above it, or between samples leaves the signature alone');
  /* the columns are sampled at a fixed stride, first and last of the region included, not every cell */
  const last = buffer();
  last.bg[at(last, page.x + page.w - 1, band.top) * 4] = 99;
  assert.notEqual(sig(last), sig(base), 'the last column of the region is sampled too');
  /* our own picture cells are ignored entirely: char, fg and bg must not feed back into the signature (#10) */
  const pict = marker => {
    const b = buffer();
    b.char[at(b, 0, band.top)] = 0x40000000 | marker;
    b.char[at(b, 8, 5)] = 0x40000000 | marker;
    return b;
  };
  const pic = pict(12345),
    pic2 = pict(999);
  assert.equal(sig(pic2), sig(pic), 'which picture lies over a cell does not matter, only what is behind it');
  const picFg = pict(12345);
  picFg.fg[at(picFg, 0, band.top) * 4] = 1;
  assert.equal(sig(picFg), sig(pic), 'nor the foreground colour of a picture cell');
  const picBg = pict(12345);
  picBg.bg[at(picBg, 0, band.top) * 4] = 99;
  assert.equal(sig(picBg), sig(pic), 'nor the background colour of a picture cell');
  /* the sidebar's taller rows past the wall are read to the bottom, and the main band stops at low */
  const wall = 12; // the sidebar begins at column 12
  assert.notEqual(sig(buffer(), {}, band.top, wall), sig(base), 'the wall changes which region is read');
  const side = buffer(),
    main = buffer();
  side.bg[at(side, 12, band.bottom - 1) * 4] = 99;
  assert.notEqual(sig(side, {}, band.top, wall), sig(base, {}, band.top, wall), 'the sidebar rows below low are read');
  side.bg[at(side, 12, band.bottom - 1) * 4] = 10;
  main.bg[at(main, 12, band.low) * 4] = 99;
  assert.notEqual(
    sig(main, {}, band.top, wall),
    sig(base, {}, band.top, wall),
    'the sidebar reads the rows past low from the wall on',
  );
  main.bg[at(main, 12, band.low) * 4] = 10;
  main.bg[at(main, 0, band.low) * 4] = 99;
  assert.equal(
    sig(main, {}, band.top, wall),
    sig(base, {}, band.top, wall),
    'the main band still stops at the message box, past the wall',
  );
});
test('pixels.under keeps its glyph-fg decisions by the visual signature too (#8)', () => {
  const base = {
    page: { w: 252, y: 1 },
    place: { y: 54 },
    scrollTop: 0,
    covered: false,
    side: { y: 1, scrollTop: 0 },
    visual: 'sig-a',
    theme: 'dark:4281294366',
  };
  assert.equal(
    underKey(base),
    underKey({ ...base, page: { ...base.page }, place: { ...base.place }, side: { ...base.side } }),
    'the same screen keeps the cache',
  );
  for (const [what, over] of [
    ['the page', { page: { ...base.page, y: 2 } }],
    ['the message box', { place: { ...base.place, y: 53 } }],
    ['the messages scrolled', { scrollTop: 12 }],
    ['a window over it', { covered: true }],
    ['the sidebar moved', { side: { ...base.side, y: 2 } }],
    ['the sidebar scrolled', { side: { ...base.side, scrollTop: 8 } }],
    ['the background changed, as on hover', { visual: 'sig-b' }],
    ['the background gone', { visual: '' }],
    ['the terminal theme switched (mode or base background)', { theme: 'light:4294967295' }],
  ])
    assert.notEqual(underKey({ ...base, ...over }), underKey(base), `${what} must drop stale glyph-fg decisions (#6, #8, #13)`);
});
test('the clean backdrop is read from the full composed screen, with the host buffer only as fallback (#11, #13)', () => {
  const buf = (w, h, fill) => ({
    width: w,
    char: new Uint32Array(w * h).fill(65),
    bg: new Uint8Array(w * h * 4).fill(fill),
    fg: new Uint8Array(w * h * 4).fill(200),
  });
  /* the renderAfter host box buffer: partial (one row), dark/zero bg, no sidebar content */
  const host = buf(40, 1, 0);
  /* the full composed screen: real theme background bytes + sidebar/log cells */
  const full = buf(40, 12, 46);
  const clean = mergeClean(full, host);
  assert.equal(clean.width, 40, 'the full screen width is used');
  assert.equal(clean.bg.length, 40 * 12 * 4, 'full-screen bg length');
  assert.equal(clean.bg[0], 46, 'bg comes from the full composed buffer (real theme), not the dark host');
  assert.equal(clean.char.length, 40 * 12, 'full-screen char/fg cells are kept so sidebar/log text restores');
  assert.ok(clean.bg !== full.bg, 'the snapshot is a copy, not the live buffer');
  /* a width-mismatched (partial) host does not override the full-width snapshot */
  const narrow = buf(1, 1, 9);
  const wide = mergeClean(full, narrow);
  assert.equal(wide.bg[0], 46, 'a width-mismatched host does not override full bg');
  /* no full buffer: the host renderAfter buffer is the fallback (pre-#13 / #11 behaviour) */
  const onlyHost = mergeClean(null, host);
  assert.equal(onlyHost.width, 40);
  assert.equal(onlyHost.bg[0], 0, 'host fallback used when the full buffer cannot be read');
  /* a same-width host array backs an array the full buffer does not expose (#11 pre-stamp/framed-box) */
  const missingBg = { width: 40, char: full.char, fg: full.fg };
  const backed = mergeClean(missingBg, host);
  assert.equal(backed.bg[0], 0, 'same-width host bg backs a missing full bg array');
  /* nothing readable: null, so pixels.under falls back to the theme base colour */
  assert.equal(mergeClean(null, null), null);
});
test('mergeClean rejects hook-local/pre-composite snapshots and accepts only a post-composite full frame (#13)', () => {
  const buf = (w, h, fill, charFill = 65) => ({
    width: w,
    char: new Uint32Array(w * h).fill(charFill),
    bg: new Uint8Array(w * h * 4).fill(fill),
    fg: new Uint8Array(w * h * 4).fill(200),
  });
  const host = buf(40, 1, 0, 32); // renderAfter node-local buffer: dark/cleared, partial
  const full = buf(40, 12, 46); // composed screen: real theme bg + log/sidebar cells
  const band = { top: 5, low: 9, bottom: 11 };
  const opts = { width: 40, height: 12, band, pageY: 0 };

  const ok = mergeClean(full, host, opts);
  assert.ok(ok, 'a full composed frame is accepted');
  assert.equal(ok.bg[0], 46, 'composed theme bg is kept');

  // Same buffer object as the hook's own buffer => pre-composite; must be rejected.
  assert.equal(mergeClean(host, host, opts), null, 'rejects snapshot that is the hook buffer object');
  // Same underlying bg array identity also means the hook buffer.
  const alias = { width: 40, char: full.char.slice(), bg: host.bg, fg: full.fg.slice() };
  assert.equal(mergeClean(alias, host, opts), null, 'rejects snapshot sharing hook bg buffer');

  // Wrong width / too-small coverage => cannot represent the composed band.
  assert.equal(mergeClean(buf(30, 12, 46), host, opts), null, 'rejects wrong-width snapshot');
  const short = { width: 40, char: new Uint32Array(40 * 2).fill(65), bg: new Uint8Array(40 * 2 * 4).fill(46), fg: new Uint8Array(40 * 2 * 4).fill(200) };
  assert.equal(mergeClean(short, host, opts), null, 'rejects snapshot that does not cover the band');

  // When rejected there is no fallback to the hook buffer (that would bake dark).
  assert.equal(mergeClean(null, host, opts), null, 'no hook-buffer fallback in strict/post-composite mode');
});
test('a mascot dragged or airborne above the band renders whole (#7, #9)', () => {
  const page = { x: 0, y: 1, w: 252, h: 60 },
    place = { x: 2, y: 54, w: 206 },
    grain = [2, 4],
    band = bandOf(page, place, grain, 54, 210);
  /* nobody held: the band alone, as it always was */
  assert.equal(dragTop(band, grain[1]), band.top, 'no mascot held, no change');
  assert.equal(dragTop(band, grain[1], []), band.top);
  /* one held above the band: the drawing reaches its row */
  assert.equal(dragTop(band, grain[1], [10 * grain[1]]), 10, 'the held mascot’s own row');
  /* one held below the band’s top: the band does not grow down, the messages stay uncovered */
  assert.equal(dragTop(band, grain[1], [band.top * grain[1] + 8]), band.top, 'nothing below the band’s top');
  /* above the page is the page’s edge, and of several held it is the highest */
  assert.equal(dragTop(band, grain[1], [-20]), 0, 'above the page is row 0');
  assert.equal(dragTop(band, grain[1], [30 * grain[1], 12 * grain[1]]), 12, 'the highest of them');

  /* the sheet: a mascot held at row 10, its whole height reaching down to just above the band’s 39 */
  const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED });
  sheet.clear(page.w, page.h, grain);
  sheet.stamp({ w: 4 * grain[0], px: Array((band.top - 10) * grain[1] * 4 * grain[0]).fill(RED) }, 20 * grain[0], 10 * grain[1]);
  const top = dragTop(band, grain[1], [10 * grain[1]]),
    seen = [],
    thrown = [];
  sheet.show(
    (x, y) => seen.push(y),
    () => {},
    NIGHT,
    false,
    { top: top * grain[1], low: band.low * grain[1] },
  );
  assert.ok(
    seen.some(y => y >= 10 && y < band.top),
    'the dragged mascot renders above the band, whole',
  );
  /* let go: automatic motion is not held, so the clip is the band’s own again and it stays out of the messages */
  sheet.show(
    (x, y) => thrown.push(y),
    () => {},
    NIGHT,
    false,
    { top: band.top * grain[1], low: band.low * grain[1] },
  );
  assert.equal(thrown.length, 0, 'let go above the band, it is clipped away until it falls back in (#137)');
  /* and the pictures are cut to the dragged extent the same way */
  const { w, h, px, rows } = sheet.painted,
    clipped = [Math.max(rows[0], top * grain[1]), Math.min(rows[1], band.low * grain[1])],
    pieces = held({ w, h, px, rows: clipped }, 1, grain);
  assert.ok(
    pieces.some(([, y]) => y < band.top),
    'pictures are cut to the dragged extent too',
  );
  /* the key covers the dragged extent, so the sheet is built anew for it and the draws agree (#6, #7) */
  const key = over =>
    bandKey({ sign: 'picture', page, place, look: 'plain', covered: false, cells: grain, band: over, scrollTop: 0, side: null });
  assert.notEqual(key({ ...band, top }), key(band), 'the dragged extent is in the key');
});
test('grounded mascot above band is included in painted extent (#25)', () => {
  const band = { top: 10, low: 20, bottom: 30, wall: 0 },
    ch = 4,
    pet = { held: false, air: false, canvas: { getBoundingClientRect: () => ({ top: 2 * ch }) } };
  assert.equal(dragTop(band, ch, petTops([pet])), 2, 'grounded above band lowers paintedTop');
  const inBand = { held: false, air: false, canvas: { getBoundingClientRect: () => ({ top: 12 * ch }) } };
  assert.equal(dragTop(band, ch, petTops([inBand])), band.top, 'in-band grounded pet leaves band top alone (#137)');
  assert.deepEqual(petTops([]), []);
  assert.deepEqual(petTops(), []);
});
test('an empty session with no message box has no ground and nobody falls (#137)', () => {
  const page = { x: 0, y: 1, w: 252, h: 60 },
    place = { x: 2, y: 54, w: 206 };
  assert.equal(bandOf(page, null, [2, 4], 54, 210), null);
  assert.equal(bandOf(null, place, [2, 4], 54, 210), null);
  assert.equal(bandOf(page, { ...place, w: 0 }, [2, 4], 54, 210), null);
  const stage = createStage({ packs: [], key: 'none', letters: { w: 7, h: 17, most: 30 } }),
    classes = new Set();
  let woke = 0,
    rested = 0;
  stage.store = {
    world: {
      measured: 9,
      layer: { classList: { add: c => classes.add(c), remove: c => classes.delete(c) } },
      rest: () => {
        rested++;
        classes.add('pxm-hidden');
      },
      wake: () => woke++,
    },
  };
  stage.hide();
  assert.equal(rested, 1, 'the clock stops while there is no box');
  assert.ok(classes.has('pxm-hidden'), 'they are out of sight while there is no box');
  assert.equal(stage.store.world.measured, 0, 'the old ground is forgotten');
  stage.show();
  assert.ok(!classes.has('pxm-hidden'));
  assert.equal(woke, 1, 'they come back on the new ground');
});

/* Load pixels.js with @opentui/core stubbed, so its backdrop/memo logic is testable without a terminal (#14). */
const loadPixels = async () => {
  const { build } = await import('esbuild'),
    out = await build({
      entryPoints: [fileURLToPath(new URL('../opencode/src/pixels.js', import.meta.url))],
      bundle: true,
      write: false,
      format: 'esm',
      platform: 'node',
      logLevel: 'silent',
      plugins: [
        {
          name: 'core',
          setup(b) {
            b.onResolve({ filter: /^@opentui\/core$/ }, () => ({ path: 'core', namespace: 'stub' }));
            b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
              contents: 'export const RGBA = { fromArray: a => ({ toInts: () => [...a] }) };',
            }));
          },
        },
      ],
    });
  return (await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'))).createPixels;
};

test('surface gives the sidebar panel its opaque colour for the region fallback (#14)', () => {
  const teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    clear = { toInts: () => [0, 0, 0, 0] },
    side = { x: 118, y: 1, width: 42, height: 43, backgroundColor: teal },
    foot = { y: 42, height: 1, parent: side };
  assert.equal(surface(side), 0xff909020);
  assert.equal(surface(foot), null, 'a box without its own colour has no surface');
  assert.equal(surface({ backgroundColor: clear }), null, 'transparent is not a surface');
  assert.equal(sidebarOf(foot), side);
  assert.equal(surface(sidebarOf(foot)), 0xff909020);
});

test('sidebar cells fall back to the sidebar surface, not the log near-black (#14)', async () => {
  const createPixels = await loadPixels(),
    pixels = createPixels({
      renderer: {
        resolution: { width: 80, height: 240 },
        terminalWidth: 40,
        terminalHeight: 12,
        capabilities: {},
      },
    }),
    TEAL = 0xff909020,
    LOG = 0xff0a0a0a,
    W = 40,
    H = 12,
    WALL = 24,
    bgAt = c => (c >= WALL ? [0x20, 0x90, 0x90, 255] : [10, 10, 10, 255]),
    composed = () => {
      const buf = {
        width: W,
        char: new Uint32Array(W * H).fill(65),
        bg: new Uint8Array(W * H * 4),
        fg: new Uint8Array(W * H * 4).fill(200),
      };
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) buf.bg.set(bgAt(x), (y * W + x) * 4);
      /* one real sidebar cell with its own panel tint, so the snapshot path is distinct from the fallback */
      buf.bg.set([0x40, 0, 0x40, 255], (3 * W + 33) * 4);
      /* the previous frame's stamped mascot: sidebar PICTURE cells whose bg was zeroed (#11) */
      for (let y = 2; y < 8; y++)
        for (let x = WALL + 2; x < WALL + 8; x++) {
          const n = y * W + x;
          buf.char[n] = 0x40000000;
          buf.bg.fill(0, n * 4, n * 4 + 4);
        }
      return buf;
    };
  const base = col => (col >= WALL ? TEAL : LOG);
  pixels.clean = composed();
  const back = pixels.under(0, 1, W, H, base, 'side-fallback');
  assert.equal(back(5, 2), LOG, 'log cells keep the log surface');
  assert.equal(back(33, 2), TEAL, 'sidebar cells resolve to region fallback (#22)');
  assert.equal(back(WALL + 3, 2), TEAL, 'a picture-covered sidebar cell falls back to the sidebar surface');
  /* no snapshot: the region fallback alone has to colour each cell by its own surface */
  pixels.clean = null;
  const bare = pixels.under(0, 1, W, H, base, 'side-bare');
  assert.equal(bare(5, 2), LOG);
  assert.equal(bare(WALL + 3, 2), TEAL, 'sidebar colour still comes from the region, not the log');
  pixels.stop();
});

test('pixels.under drops its cached backdrop when the clean snapshot changes (#14)', async () => {
  const createPixels = await loadPixels(),
    pixels = createPixels({
      renderer: { resolution: { width: 40, height: 120 }, terminalWidth: 20, terminalHeight: 6, capabilities: {} },
    }),
    W = 20,
    H = 6,
    WALL = 12,
    TEAL = 0xff909020,
    LOG = 0xff0a0a0a,
    base = col => (col >= WALL ? TEAL : LOG),
    make = (fill, picture) => {
      const buf = {
        width: W,
        char: new Uint32Array(W * H).fill(65),
        bg: new Uint8Array(W * H * 4),
        fg: new Uint8Array(W * H * 4).fill(200),
      };
      for (let i = 0; i < W * H; i++) {
        if (picture && i % W >= WALL) buf.char[i] = 0x40000000;
        buf.bg.set(fill, i * 4);
      }
      return buf;
    };
  pixels.clean = make([10, 10, 10, 255], true);
  const first = pixels.under(0, 0, W, H, base, 'memo');
  assert.equal(first(WALL + 1, 1), TEAL, 'region fallback is used when the snapshot has no colour there');
  assert.equal(pixels.under(0, 0, W, H, base, 'memo'), first, 'the same snapshot keeps the memo (#12)');
  pixels.clean = make([64, 0, 64, 255], false);
  const second = pixels.under(0, 0, W, H, base, 'memo');
  assert.notEqual(second, first, 'a new clean snapshot invalidates the memo');
  assert.equal(second(WALL + 1, 1), TEAL, 'empty cells resolve to region fallback, not blended backdrop (#22)');
  pixels.stop();
});

test('blocks mode uses the sidebar surface for cells past the wall (#14)', () => {
  const NIGHT = 0xff0a0a0a,
    TEAL = 0xff909020,
    BLACK = 0xff000000,
    sheet = createSheet({ straight: () => true, turned: () => null, ink: () => BLACK });
  sheet.clear(6, 2, [2, 4]);
  /* a black spot and a spot the colour of the sidebar: over the log near-black it is noise,
     over the sidebar it is the sidebar surface itself, so only the black spot is drawn */
  sheet.stamp({ w: 2, px: [BLACK, 0, TEAL, 0] }, 0, 0);
  sheet.stamp({ w: 2, px: [BLACK, 0, TEAL, 0] }, 10, 0);
  const seen = new Map();
  sheet.show(
    (x, y, char, over, under) => seen.set(x, [char, over, under]),
    () => {},
    (cx, cy) => (cx >= 5 ? TEAL : NIGHT),
    false,
  );
  assert.equal(seen.has(0), false, 'log cell uses the log surface');
  assert.deepEqual(seen.get(5), ['▘', BLACK, 0], 'sidebar cell uses the sidebar surface');
});

test('mergeClean rejects both host hook buffers, not just the last (#14)', () => {
  const buf = (w, h, fill, charFill = 65) => ({
      width: w,
      char: new Uint32Array(w * h).fill(charFill),
      bg: new Uint8Array(w * h * 4).fill(fill),
      fg: new Uint8Array(w * h * 4).fill(200),
    }),
    main = buf(40, 12, 0, 32), // main host's full-width node-local buffer
    side = buf(40, 1, 0, 33), // sidebar host's partial node-local buffer
    full = buf(40, 12, 46),
    opts = { width: 40, height: 12, band: { top: 5, low: 9, bottom: 11 }, pageY: 0 },
    hooks = [main, side];
  assert.ok(mergeClean(full, hooks, opts), 'a post-composite frame is accepted');
  assert.equal(mergeClean(main, hooks, opts), null, 'the main hook buffer is rejected');
  assert.equal(mergeClean(side, hooks, opts), null, 'the sidebar hook buffer is rejected');
  const alias = { width: 40, char: full.char.slice(), bg: main.bg, fg: full.fg.slice() };
  assert.equal(mergeClean(alias, hooks, opts), null, 'a snapshot sharing the main hook bg is rejected');
  assert.ok(mergeClean(main, [side], opts), 'checking only the last hook would let the main one through');
});

/* Load terminal.js's setup with @opentui/core and @opencode/plugin/tui stubbed, so behindAt() can be exercised
   against the real bar()/hosts it closes over (#15). */
const loadBehindAt = async () => {
  const { build } = await import('esbuild'),
    out = await build({
      entryPoints: [fileURLToPath(new URL('../opencode/src/terminal.js', import.meta.url))],
      bundle: true,
      write: false,
      format: 'esm',
      platform: 'node',
      logLevel: 'silent',
      plugins: [
        {
          name: 'stubs',
          setup(b) {
            b.onResolve({ filter: /^@opentui\/core$/ }, () => ({ path: 'core', namespace: 'stub' }));
            b.onResolve({ filter: /^@opencode\/plugin\/tui$/ }, () => ({ path: 'tui', namespace: 'stub' }));
            b.onLoad({ filter: /.*/, namespace: 'stub' }, a => ({
              contents:
                a.path === 'core'
                  ? `export const RGBA={fromArray:a=>({toInts:()=>[...a]})};
                     export const resolveImageRenderProtocol=()=>'';
                     export class NativeImage { static fromRgba(){return {dispose(){}};} }
                     export const boxes = globalThis.__pxmBoxes = [];
                     export class BoxRenderable {
                       constructor(r,o={}){Object.assign(this,o);this.parent=null;this.children=[];this.isDestroyed=false;boxes.push(this);}
                       add(c){c.parent=this;this.children.push(c);}
                       getChildren(){return this.children;}
                       requestRender(){}
                       destroy(){this.isDestroyed=true;}
                     }
                     export class TextRenderable extends BoxRenderable {}
                     export class ScrollBoxRenderable extends BoxRenderable {}`
                  : 'export const Plugin={define:x=>x};',
              loader: 'js',
            }));
            b.onLoad({ filter: /terminal\.js$/ }, a => ({
              contents: readFileSync(a.path, 'utf8')
                .replace(
                  '    /* theme identity for invalidation',
                  `    ctx.__behindAt = behindAt;
    ctx.__themeKey = (...a) => themeKey(...a);
    ctx.__createPixels = createPixels;
    ctx.__state = { setPlace(v) { place = v; }, setPage(v) { page = v; }, setPaintedBand(v) { paintedBand = v; } };
    /* theme identity for invalidation`,
                )
                .replace(
                  '    /* a cheap sampled fingerprint',
                  `    ctx.__headroom = headroom;
                    ctx.__strip = strip;
                    ctx.__screens = screens;
                    ctx.__setBand = b => (paintedBand = b);
                    ctx.__stage = () => stage;
                    /* A cheap sampled fingerprint`,
                ),
              loader: 'js',
            }));
          },
        },
      ],
    }),
    bundle = fileURLToPath(new URL('.t021-bundle.mjs', import.meta.url));
  writeFileSync(bundle, out.outputFiles[0].text);
  try {
    return (await import(pathToFileURL(bundle).href)).default;
  } finally {
    unlinkSync(bundle);
  }
};

/* Build enough of OpenCode's box tree for bar() and behind() to resolve: a log surface holding the message-box
   host, and an opaque sidebar panel holding the sidebar host. */
const behindAtCtx = (plugin, [x, width], log, teal, opt = {}) => {
  globalThis.__pxmBoxes.length = 0;
  const slots = [],
    ctx = {
      renderer: {
        width: 252,
        height: 60,
        resolution: { width: 80, height: 240 },
        terminalWidth: 252,
        terminalHeight: 60,
        capabilities: {},
        on() {},
        off() {},
        keyInput: { on() {}, off() {} },
      },
      storage: { store: () => [{}, () => {}] },
      ui: {
        slot: s => (slots.push(s), () => {}),
        toast: { show() {} },
        router: { current: () => ({ type: 'session', sessionID: 's' }) },
      },
      data: {
        listen: () => () => {},
        session: { get: () => null, family: () => [], permission: { list: () => [] }, form: { list: () => [] } },
      },
      client: { plugin: { list: async () => ({ data: [] }), update: async () => {} } },
      keymap: { layer: () => {}, mode: { current: () => '' } },
      theme: { surface: () => ({ background: { base: opt.composer ?? opt.base ?? log } }), background: { base: opt.base ?? log } },
      themeMode: 'dark',
    },
    dispose = plugin.setup(ctx),
    find = name => slots.find(s => (s.prepend || s.append) === name);
  const host = find('session.composer.top').render(),
    flat = find('sidebar.footer').render(),
    Box = globalThis.__pxmBoxes[0].constructor,
    barBox = new Box(null, { x, y: 1, width, height: 43, backgroundColor: teal, visible: true }),
    logBox = new Box(null, { x: 0, y: 1, width: x, height: 43, backgroundColor: opt.composer ?? log, visible: true });
  host.parent = logBox;
  flat.parent = barBox;
  return {
    ctx,
    barBox,
    behindAt: ctx.__behindAt,
    themeKey: ctx.__themeKey,
    createPixels: ctx.__createPixels,
    state: ctx.__state,
    close() {
      dispose();
    },
  };
};

test('behindAt colours only the sidebar span and gives the rest back to the log (#15)', async () => {
  const plugin = await loadBehindAt(),
    TEAL = 0xff909020,
    LOG = 0xff0a0a0a,
    teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    log = { toInts: () => [10, 10, 10, 255] },
    { behindAt, close } = behindAtCtx(plugin, [210, 42], log, teal);
  try {
    assert.equal(behindAt(0), LOG, 'main-log columns keep the log surface');
    assert.equal(behindAt(209), LOG, 'the column before the sidebar is still the log');
    assert.equal(behindAt(210), TEAL, 'the sidebar starts at b.x');
    assert.equal(behindAt(230), TEAL, 'columns inside the sidebar use the sidebar surface');
    assert.equal(behindAt(251), TEAL, 'the last sidebar column is included');
    assert.equal(behindAt(252), LOG, 'past b.x + b.width the sidebar surface cannot leak');
    assert.equal(behindAt(300), LOG, 'further right stays on the log surface');
  } finally {
    close();
  }
});

test('behindAt respects the sidebar width when the panel is narrower than the screen (#15)', async () => {
  const plugin = await loadBehindAt(),
    TEAL = 0xff909020,
    LOG = 0xff0a0a0a,
    teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    log = { toInts: () => [10, 10, 10, 255] },
    { behindAt, close } = behindAtCtx(plugin, [24, 12], log, teal);
  try {
    assert.equal(behindAt(23), LOG);
    assert.equal(behindAt(24), TEAL);
    assert.equal(behindAt(35), TEAL, 'b.x + b.width - 1 is inside the sidebar');
    assert.equal(behindAt(36), LOG, 'b.x + b.width is outside it');
    assert.equal(behindAt(100), LOG, 'a column past the sidebar never hits the sidebar branch');
  } finally {
    close();
  }
});

test('behindAt uses the log background above the composer and the composer surface inside it (#18)', async () => {
  const plugin = await loadBehindAt(),
    TEAL = 0xff909020,
    LOG = 0xff0a0a0a,
    COMPOSER = 0xff202020,
    teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    log = { toInts: () => [10, 10, 10, 255] },
    composer = { toInts: () => [0x20, 0x20, 0x20, 255] },
    { behindAt, state, close } = behindAtCtx(plugin, [210, 42], log, teal, { composer, base: log });
  try {
    state.setPlace({ x: 0, y: 50, w: 200, h: 5 });
    assert.equal(behindAt(20, 40), LOG, 'log rows above the composer use the log/theme background');
    assert.equal(behindAt(20, 49), LOG, 'the row just above the composer stays on the log background');
    assert.equal(behindAt(20, 50), COMPOSER, 'the composer top row keeps the composer surface');
    assert.equal(behindAt(20, 55), COMPOSER, 'rows inside the composer keep the composer surface');
    assert.equal(behindAt(230, 40), TEAL, 'sidebar columns above the composer still use the sidebar surface');
  } finally {
    close();
  }
});

test('behindAt falls back to the composer surface when row or composer boundary is unknown (#18)', async () => {
  const plugin = await loadBehindAt(),
    TEAL = 0xff909020,
    LOG = 0xff0a0a0a,
    COMPOSER = 0xff202020,
    teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    log = { toInts: () => [10, 10, 10, 255] },
    composer = { toInts: () => [0x20, 0x20, 0x20, 255] },
    { behindAt, close } = behindAtCtx(plugin, [210, 42], log, teal, { composer, base: log });
  try {
    assert.equal(behindAt(20), COMPOSER, 'no row keeps the existing composer fallback');
    assert.equal(behindAt(20, Number.NaN), COMPOSER, 'non-finite rows keep the existing composer fallback');
  } finally {
    close();
  }
});

test('themeKey covers the theme base and sidebar surface so pixels.under does not cache stale backdrop colours (#18, T024)', async () => {
  const plugin = await loadBehindAt(),
    TEAL = 0xff909020,
    NEW_TEAL = 0xff636363,
    LOG = 0xff0a0a0a,
    NEW_LOG = 0xffc8c8c8,
    COMPOSER = 0xff202020,
    teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    newTeal = { toInts: () => [0x63, 0x63, 0x63, 255] },
    log = { toInts: () => [10, 10, 10, 255] },
    newLog = { toInts: () => [200, 200, 200, 255] },
    composer = { toInts: () => [0x20, 0x20, 0x20, 255] },
    { ctx, barBox, behindAt, themeKey, createPixels, state, close } = behindAtCtx(plugin, [210, 42], log, teal, {
      composer,
      base: log,
    });
  try {
    state.setPlace({ x: 0, y: 50, w: 200, h: 5 });
    const firstKey = themeKey(),
      px = createPixels(ctx),
      first = px.under(0, 0, 252, 60, behindAt, firstKey);
    assert.equal(first(20, 40), LOG, 'log rows above the composer start on the theme base');
    assert.equal(first(20, 55), COMPOSER, 'composer rows keep the host surface');
    assert.equal(first(230, 40), TEAL, 'sidebar columns use the sidebar surface');

    // No valid clean snapshot is taken, so cleanAt stays unchanged: only themeKey can invalidate pixels.under's memo.
    ctx.theme.background.base = newLog;
    barBox.backgroundColor = newTeal;
    const secondKey = themeKey(),
      second = px.under(0, 0, 252, 60, behindAt, secondKey);
    assert.notEqual(secondKey, firstKey, 'themeKey changes when the theme base or sidebar surface changes');
    assert.equal(second(20, 40), NEW_LOG, 'theme-base change updates the cached log backdrop');
    assert.equal(second(230, 40), NEW_TEAL, 'sidebar-surface change updates the cached sidebar backdrop');
  } finally {
    close();
  }
});

/* The composer host tree with a tall friend in world.pets, so strip()/screens()/dragTop() can be checked together (#17). */
const tallFriendCtx = (plugin, tall = 80) => {
  globalThis.__pxmBoxes.length = 0;
  const slots = [],
    log = { toInts: () => [10, 10, 10, 255] },
    ctx = {
      renderer: {
        width: 252,
        height: 60,
        resolution: { width: 80, height: 240 },
        terminalWidth: 252,
        terminalHeight: 60,
        capabilities: {},
        on() {},
        off() {},
        keyInput: { on() {}, off() {} },
      },
      storage: { store: () => [{ blocks: 'plain' }, () => {}] },
      ui: {
        slot: s => (slots.push(s), () => {}),
        toast: { show() {} },
        router: { current: () => ({ type: 'session', sessionID: 's' }) },
      },
      data: {
        listen: () => () => {},
        session: { get: () => null, family: () => [], permission: { list: () => [] }, form: { list: () => [] } },
      },
      client: { plugin: { list: async () => ({ data: [] }), update: async () => {} } },
      keymap: { layer: () => {}, mode: { current: () => '' } },
      theme: { surface: () => ({ background: { base: log } }), background: { base: log } },
      themeMode: 'dark',
    },
    dispose = plugin.setup(ctx),
    host = slots.find(s => s.prepend === 'session.composer.top').render(),
    Box = globalThis.__pxmBoxes[0].constructor,
    rootBox = new Box(null, { x: 0, y: 0, width: 252, height: 60, visible: true }),
    pageBox = new Box(null, { x: 0, y: 1, width: 252, height: 58, visible: true });
  rootBox.add(pageBox);
  pageBox.add(host);
  Object.assign(host.children[0], { x: 2, y: 54, width: 206, height: 1 });
  host.children[0].renderAfter({
    setCellWithAlphaBlending() {},
    drawText() {},
  });
  const stage = ctx.__stage();
  stage.store = {
    world: {
      pets: [
        {
          tall,
          cell: 1,
          high: tall,
          pack: { moves: {} },
          canvas: { getBoundingClientRect: () => ({ top: (54 - 1) * 4 - tall }) },
        },
      ],
      screens: ctx.__screens,
      screen(x, y) {
        const all = this.screens?.();
        if (!all?.length) return { x0: 0, y0: 0, x1: 252, y1: 240 };
        const off = s => Math.hypot(Math.max(s.x0 - x, x - s.x1, 0), Math.max(s.y0 - y, y - s.y1, 0));
        return all.reduce((a, s) => (off(s) < off(a) ? s : a));
      },
      view(x, y, half = 0) {
        const v = this.screen(x, y),
          row = (this.screens?.() || []).filter(s => s.y0 < y - half && s.y1 >= y + half);
        for (let n = 0; n < row.length; n++)
          for (const s of row) {
            if (Math.abs(s.x0 - v.x1) < 2) v.x1 = s.x1;
            if (Math.abs(s.x1 - v.x0) < 2) v.x0 = s.x0;
          }
        return v;
      },
    },
  };
  return { ctx, stage, close: dispose };
};

test('a tall friend above the composer band is visible without dragging (#17)', async () => {
  const plugin = await loadBehindAt(),
    TALL = 80,
    { ctx, stage, close } = tallFriendCtx(plugin, TALL);
  try {
    const HEAD = 54,
      grain = blockGrain('small'), // [2, 4] in plain blocks
      ch = grain[1],
      ground = (54 - 1) * ch, // feet on the composer row, in drawn pixels
      oldBand = bandOf({ x: 0, y: 1, w: 252, h: 58 }, { x: 2, y: 54, w: 206 }, grain, HEAD, 0),
      band = ctx.__strip();
    assert.equal(oldBand.top, 39, 'the old fixed HEAD=54 band starts at row 39');
    assert.ok(ctx.__headroom() > TALL, 'the band reaches above the tallest friend');
    assert.ok(band.top < oldBand.top, 'the derived band is taller than the old fixed one');

    /* the band the sheet was built with drives screens(), and screens() drives reach() */
    const room = () => {
      const surface = ctx.__screens().find(s => s.y1 >= ground);
      return ground - stage.store.world.view((surface.x0 + surface.x1) / 2, ground).y0;
    };
    ctx.__setBand(oldBand);
    const oldRoom = room();
    ctx.__setBand(band);
    const newRoom = room();
    const friend = stage.store.world.pets[0];
    assert.ok(
      newRoom > oldRoom,
      'screens() opens up above the composer to the tall friend’s head',
    );
    assert.ok(oldRoom <= friend.tall * friend.cell * 0.9, 'the old band had no room for a tall friend');
    assert.ok(newRoom > friend.tall * friend.cell * 0.9, 'the derived band has room for a tall friend, without drag');

    /* no drag: the friend’s canvas top is above the old fixed band, inside the derived band, so dragTop changes nothing */
    const top = dragTop(band, ch, [friend.canvas.getBoundingClientRect().top]);
    assert.equal(top, band.top, 'drag no longer flips the drawn extent for a non-dragged friend');
    const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED });
    const seen = (clipTop, clipLow) => {
      sheet.clear(252, 60, grain);
      sheet.stamp({ w: 2 * grain[0], px: Array(ch * grain[0]).fill(RED) }, 20 * grain[0], (ground - TALL) + ch / 2);
      const rows = [];
      sheet.show((x, y) => rows.push(y), () => {}, NIGHT, false, { top: clipTop * ch, low: clipLow * ch });
      return rows;
    };
    assert.equal(seen(oldBand.top, oldBand.low).length, 0, 'the fixed band clipped the tall friend away');
    assert.ok(seen(top, band.low).length > 0, 'the derived band draws the tall friend whole, with no drag');
    assert.ok(
      seen(dragTop(oldBand, ch, [friend.canvas.getBoundingClientRect().top]), oldBand.low).length > 0,
      'dragging used to be the only way to reveal them',
    );
  } finally {
    close();
  }
});


test('behindAt row-aware: painted band top wins over stale place.y (#21)', async () => {
  const plugin = await loadBehindAt(),
    LOG = 0xff0a0a0a,
    DARK = 0xff1f1705,
    teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    log = { toInts: () => [10, 10, 10, 255] },
    dark = { toInts: () => [5, 23, 31, 255] },
    { behindAt, state, close } = behindAtCtx(plugin, [210, 42], log, teal, { composer: dark, base: log });
  try {
    state.setPage({ x: 0, y: 0, w: 252, h: 60 });
    state.setPaintedBand({ top: 10, low: 30, bottom: 40, wall: 0 });
    state.setPlace({ x: 0, y: 5, w: 80 }); // stale-small place.y
    assert.equal(behindAt(0, 8), LOG, 'row above the band ceiling resolves to log/theme base');
    assert.equal(behindAt(0, 15), LOG, 'inside band above band-encoded composer top 29 — paintedBand.low wins over stale place.y');
    assert.equal(behindAt(0, 29), DARK, 'at composer top resolves to composer/behind()');
  } finally {
    close();
  }
});
test('behindAt row-aware: band above composer resolves to theme base, not composer backdrop (#26)', async () => {
  const plugin = await loadBehindAt(),
    LOG = 0xff0a0a0a,
    DARK = 0xff1f1705,
    teal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    log = { toInts: () => [10, 10, 10, 255] },
    dark = { toInts: () => [5, 23, 31, 255] },
    { behindAt, state, close } = behindAtCtx(plugin, [210, 42], log, teal, { composer: dark, base: log });
  try {
    state.setPage({ x: 0, y: 0, w: 252, h: 60 });
    state.setPaintedBand({ top: 36, low: 51, bottom: 59, wall: 0 });
    state.setPlace({ x: 0, y: 50, w: 80 });
    assert.equal(behindAt(0, 40), LOG, 'row in band above composer top resolves to log surface');
    assert.equal(behindAt(0, 49), LOG, 'row just above composer top resolves to log surface');
    assert.equal(behindAt(0, 50), DARK, 'composer top resolves to composer/behind()');
  } finally {
    close();
  }
});
test('behindAt under is theme-agnostic (#22)', async () => {
  const darkPlugin = await loadBehindAt(),
    lightPlugin = await loadBehindAt(),
    darkLog = { toInts: () => [10, 10, 10, 255] },
    darkTeal = { toInts: () => [0x20, 0x90, 0x90, 255] },
    lightLog = { toInts: () => [240, 240, 240, 255] },
    lightTeal = { toInts: () => [0x90, 0x90, 0x20, 255] },
    dark = behindAtCtx(darkPlugin, [210, 42], darkLog, darkTeal),
    light = behindAtCtx(lightPlugin, [210, 42], lightLog, lightTeal);
  try {
    for (const c of [dark, light]) {
      c.state.setPaintedBand({ top: 10, bottom: 20, low: 10, wall: 0 });
      c.state.setPlace({ x: 0, y: 5, w: 80 });
    }
    assert.equal(dark.behindAt(0, 8), 0xff0a0a0a, 'dark theme resolves its own log base above the painted band');
    assert.equal(light.behindAt(0, 8), 0xfff0f0f0, 'light theme resolves its own log base for the same geometry');
    assert.notEqual(dark.behindAt(0, 8), light.behindAt(0, 8), 'the under is theme-sourced, never a hardcoded blend like (5,23,31)');
  } finally { dark.close(); light.close(); }
});

test('under() resolves opaque blended empty cells to fallback (#22)', async () => {
  const createPixels = await loadPixels(),
    pixels = createPixels({ renderer: { resolution: { width: 40, height: 120 }, terminalWidth: 20, terminalHeight: 6, capabilities: {} } }),
    W = 20, H = 6, WALL = 12,
    TEAL = 0xff909020, LOG = 0xff0a0a0a,
    base = col => (col >= WALL ? TEAL : LOG),
    make = fill => {
      const buf = { width: W, char: new Uint32Array(W * H).fill(65), bg: new Uint8Array(W * H * 4), fg: new Uint8Array(W * H * 4).fill(200) };
      for (let i = 0; i < W * H; i++) buf.bg.set(fill, i * 4);
      return buf;
    };
  pixels.clean = make([5, 23, 31, 255]);
  const under = pixels.under(0, 0, W, H, base, 'blend-fallback');
  assert.equal(under(1, 1), LOG, 'log-side empty cell resolves to the log fallback, not the blend');
  assert.equal(under(WALL + 1, 1), TEAL, 'sidebar-side empty cell resolves to the sidebar fallback, not the blend');
  pixels.stop();
});

test('cut() transparent sprite pixels get fallback (#22)', async () => {
  const createPixels = await loadPixels(),
    pixels = createPixels({ renderer: { resolution: { width: 40, height: 120 }, terminalWidth: 20, terminalHeight: 6, capabilities: {} } }),
    W = 20, H = 6, WALL = 12,
    TEAL = 0xff909020, LOG = 0xff0a0a0a,
    base = col => (col >= WALL ? TEAL : LOG),
    buf = { width: W, char: new Uint32Array(W * H).fill(65), bg: new Uint8Array(W * H * 4), fg: new Uint8Array(W * H * 4).fill(200) };
  for (let i = 0; i < W * H; i++) buf.bg.set([5, 23, 31, 255], i * 4);
  pixels.clean = buf;
  const sheet = { w: 2, h: 2, px: [0xff0000ff, 0, 0, 0] };
  const under = pixels.under(0, 0, W, H, base, 'cut-fallback');
  const [piece] = pixels.cut(sheet, 1, 0, under, 0);
  const blend = 0xff05171f;
  for (const v of piece.px) assert.notEqual(v, blend, 'the blended buffer never reaches a transparent pixel');
  assert.ok(piece.px.every(v => v === 0xff0000ff || v === LOG || v === TEAL), 'transparent pixels receive region fallback colours');
  pixels.stop();
});
