/* What happens in the story of the torn map (story.js): somebody has found a piece and shows it, the fifth makes it whole, and
   another day they dig where the X is. Each part follows an easter egg somebody played by himself. */
import { bottomOf, lend, mouth } from './hands.js';
import { everyone, face, facing, hatPic, held, single, toss, without } from './plays.js';
import { clamp, putOn } from './rules.js';
import { Scene } from './scene.js';
import { COINS, PARTS } from './story.js';
import { BOX, EARTH, FOLDED, HALF, HEAPS, HOARD, LID, MAP, OPEN, PIECES, SPADE } from './story-art.js';
import { ease, hill, lerp } from './util.js';

const SAYS = ['What is this?', 'Another piece!', 'And one more!', 'Only one is missing!', 'The last one!'],
  /* they are put down from the bottom up, so none of them hangs in the air */
  ORDER = [1, 0, 2, 3, 4],
  SCRAPS = ['#ecd6a0', '#c9a66c', '#fbeac0'],
  DIGS = 6;
const GOLD = ['#ffc93f', '#ffe08a', '#d9952a'];
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---- a thing that somebody goes and gets, wherever he keeps it ----
   Whoever has hands or a beak for it holds it in his own drawing, the others have it in front of their mouth */
class Thing {
  constructor(s, p, name, picture) {
    Object.assign(this, { s, p, picture, item: p.pack.hands && p.pack.states.take ? lend(p.pack, name, picture) : '' });
  }
  /* out by the nearer side, and back with it */
  async fetch(x) {
    const { p } = this;
    await away(p);
    if (this.item) p.item = this.item;
    else this.hangs = held(this.s, this.picture, p);
    p.loop(p.pack.moves.carry.id, this.item ? { item: this.item } : {});
    await p.rise();
    await haul(p, x());
    this.stands();
  }
  stands() {
    const { p } = this;
    if (this.item) p.loop(p.pack.moves.carry.id, { item: this.item, rate: 0.01, had: true, steady: true });
    else p.loop(p.idle());
  }
  /* how far in front of him it lies */
  get far() {
    const { p } = this;
    return this.item ? p.laid(this.item) : p.half + (this.picture.w / 2) * this.s.u;
  }
  /* puts it down in front of him */
  async lay(o) {
    const { s, p } = this;
    if (p.pack.turn === 'dir') p.dir = 1; // that one has things on the right, always
    p.item = null;
    if (this.item) await p.play(p.pick('give'), { item: this.item, ...o });
    else await toss(s, this.hangs, this.where(), [p.x + p.dir * this.far, s.ground.y], 360, 12);
    this.lies = s.prop(this.picture, p.x + p.dir * this.far, s.ground.y, '', { of: p });
    this.hangs?.el.remove();
    this.hangs = null;
    p.loop(p.idle());
    return this.lies;
  }
  /* and has it again */
  async take(lies = this.lies, o) {
    const { s, p, item } = this,
      x = lies.where(),
      far = item ? p.apart(item) : this.far,
      side = p.pack.turn === 'dir' || p.x < x ? 1 : -1;
    if (Math.abs(x - side * far - p.x) > 2) await p.stride(clamp(x - side * far, ...p.range()), p.pack.moves.walk);
    p.dir = side;
    if (item) {
      p.wait(60).then(() => lies.away(0));
      await p.play(p.pick('take'), { item, ...o });
      p.item = item;
    } else {
      this.hangs = held(s, this.picture, p);
      lies.away(0);
    }
    this.stands();
  }
  where() {
    const { p } = this;
    return this.item ? bottomOf(p, this.item) : [mouth(p)[0], p.y - p.high * 0.3];
  }
  /* throws it there, what flies is a thing of its own. Gives that */
  async throw(x, y, ms = 620, high = 46) {
    const { s, p } = this,
      from = this.where(),
      flies = s.prop(this.picture, ...from, 'pxm-front');
    this.hangs?.el.remove();
    this.hangs = p.item = null;
    s.sound('whoosh');
    p.loop(p.idle());
    await toss(s, flies, from, [x, y], ms, high);
    return flies;
  }
  /* where it came from */
  async keep() {
    const { p } = this;
    await away(p);
    this.hangs?.el.remove();
    this.hangs = p.item = null;
    await p.rise();
    await p.walk(p.room());
  }
}
/* with something in hand, but not at everybody's leisure */
const haul = (p, x) => {
  const m = p.pack.moves.carry,
    to = clamp(x, ...p.range()),
    takes = Math.abs(to - p.x) / (m.speed * p.cell * p.pack.fps(m.id)); // seconds
  return p.stride(to, { ...m, rate: clamp(takes / 3, m.rate || 1, 2.2) });
};
const away = async p => {
  const x = p.nearer < 0 ? p.range()[0] : p.range()[1];
  await (p.item ? haul(p, x) : p.walk(x, 'run'));
  await p.duck();
  await p.wait(600);
};
const glint = (s, x, y, n = 8) => s.burst(x, y, ['#ffe08a', '#fff6d8', '#ffc93f'], n, 24 * s.u, 2 * s.u);

/* ---- a piece ---- */
async function piece(s, n, tell) {
  const p = s.pet,
    [a, b] = p.range(),
    from = p.x,
    it = new Thing(s, p, `map ${n}`, PIECES[n - 1]);
  s.world.together.onStage(p, s);
  await s._(it.fetch(() => p.free(clamp(from, lerp(a, b, 0.12), lerp(a, b, 0.88)))));
  const lies = await s._(it.lay()),
    top = s.ground.y - lies.h;
  tell();
  s.shot(p, lies);
  glint(s, lies.where(), top + lies.h / 2);
  s.sound('coin', { loud: 0.4 });
  s.says(p, SAYS[n - 1], 2200);
  await s._(p.act(p.has('thinking') ? 'thinking' : 'meet'));
  s.endShot();
  await s._(it.take());
  await s.wait(300);
  await s._(it.keep());
}

/* ---- all five, side by side ---- */
async function whole(s, parts, tell) {
  const p = s.pet,
    { u } = s,
    guests = s.invite(),
    who = n => guests.find(g => g.pet.id === parts[n]?.by && n < PARTS - 1)?.pet || p,
    all = everyone(s, guests),
    wide = MAP.w + 16;
  s.says(p, SAYS[PARTS - 1], 1800);
  await s.gather(guests, wide * u);
  const spots = new Map(all.map(q => [q, q.x])),
    /* where the map comes, to his right */
    mid = clamp(p.x + p.half + (wide / 2) * u, s.ground.x0 + (MAP.w / 2) * u, s.ground.x1 - (MAP.w / 2) * u),
    looks = q => face(q, mid),
    has = Array.from({ length: PARTS }, (_, n) => new Thing(s, who(n), `map ${n + 1}`, PIECES[n]));
  for (const q of all) looks(q);
  /* everybody goes for what he has found; of several you see the one he puts down first */
  const brings = all.map(q => [q, ORDER.map(n => has[n]).filter(t => t.p === q)]).filter(([, l]) => l.length);
  await s.all(
    brings.map(async ([q, l], i) => {
      const go = async () => {
        await q.wait(i * 260);
        await l[0].fetch(() => spots.get(q));
        looks(q);
        l[0].stands();
      };
      return q === p ? go() : guests.find(g => g.pet === q).do(go, 15000);
    }),
  );
  s.shot(all);
  const lie = [];
  for (const n of ORDER) {
    const t = has[n],
      [x, y] = PIECES[n].at,
      last = n === PARTS - 1,
      next = ORDER.slice(ORDER.indexOf(n) + 1)
        .map(m => has[m])
        .find(o => o.p === t.p);
    /* the fourth has nothing to stand on yet: it waits where the last one belongs, and hops up when that comes */
    const down = n === 3 ? 0 : y;
    lie[n] = await s._(t.throw(mid + x * u, s.ground.y - down * u, last ? 900 : 560, last ? 80 : 46));
    if (last) {
      const [a, b] = PIECES[3].at;
      await s.carry(260, k => lie[3].at(mid + a * u, s.ground.y - b * u * ease(k) - 9 * u * hill(k)));
    }
    s.sound('page', { loud: 0.6 });
    s.burst(mid + x * u, s.ground.y - y * u - (PIECES[n].h / 2) * u, SCRAPS, last ? 16 : 5, 18 * u, 2 * u);
    if (next) {
      if (next.item) next.p.item = next.item;
      else next.hangs = held(s, next.picture, next.p);
      next.stands();
    }
    await s.wait(last ? 200 : 260);
  }
  tell();
  const map = s.prop(MAP, mid, s.ground.y, 'pxm-front');
  for (const x of lie) x.away(0);
  s.best(p, map);
  s.sound('tada');
  glint(s, mid, s.ground.y - (MAP.h / 2) * u, 26);
  s.says(p, 'It fits!', 2200);
  for (const g of guests) g.do(q => q.act('party'));
  await s._(p.act('party'));
  await s.wait(500);
  s.endShot();
  /* folded twice, and he keeps it */
  await fold(s, map, 'X', HALF.w / MAP.w);
  const half = s.prop(HALF, mid - ((MAP.w - HALF.w) / 2) * u, s.ground.y, 'pxm-front');
  map.away(0);
  await s.wait(160);
  await fold(s, half, 'Y', FOLDED.h / HALF.h);
  const small = s.prop(FOLDED, half.where(), s.ground.y, 'pxm-front'),
    kept = new Thing(s, p, 'map folded', FOLDED);
  half.away(0);
  await s.wait(260);
  await s._(kept.take(small));
  for (const g of guests) g.free();
  await s._(kept.keep());
}
const fold = (s, q, way, to) => {
  s.sound('rustle', { loud: 0.5 });
  const { style } = q.el,
    at = style.transform;
  style.transformOrigin = way === 'X' ? '0 100%' : '50% 100%';
  return s.carry(300, k => (style.transform = `${at} scale${way}(${lerp(1, to, ease(k))})`));
};

/* ---- the X ---- */
const over = (a, b) => {
  const w = Math.max(a.w, b.w),
    off = q => (w - q.w) >> 1,
    at = (q, x, y) => (x >= off(q) && x < off(q) + q.w && y >= 0 && y < q.h ? q.px[y * q.w + x - off(q)] : null);
  return {
    w,
    h: a.h + b.h,
    px: Array.from(
      { length: w * (a.h + b.h) },
      (_, i) => at(a, i % w, Math.floor(i / w)) || at(b, i % w, Math.floor(i / w) - a.h),
    ),
  };
};
const SHUT = over(LID, BOX);

async function dig(s, tale, tell) {
  const p = s.pet,
    { u } = s,
    guests = s.invite(),
    all = everyone(s, guests),
    spade = new Thing(s, p, 'spade', SPADE);
  s.says(p, 'Today we dig!', 1800);
  await s.gather(guests, (HEAPS[0].w + 6) * u);
  const from = p.x;
  await s._(spade.fetch(() => from));
  p.dir = 1;
  const x = p.x + spade.far,
    y = s.ground.y,
    chest = s.prop(SHUT, x, y, '', { of: all, behind: true }),
    heap = s.prop(HEAPS[0], x, y + u, '', { of: all, behind: true });
  chest.el.style.visibility = 'hidden';
  for (const g of guests) g.do(async q => (face(q, x), q.loop(q.idle())));
  const quick = id => ({ rate: clamp(p.pack.total(id) / p.pack.fps(id) / 0.8, 1, 3.4) });
  s.shot(p, heap);
  for (let n = 1; n <= DIGS; n++) {
    const lies = await s._(spade.lay(quick(p.pick('give'))));
    s.sound(n < DIGS ? 'scrape' : 'knock');
    heap.show(HEAPS[n].px);
    if (n === DIGS) break;
    for (let i = 0; i < 9; i++)
      s.bit(x + rnd(-6, 6) * u, y - 4 * u, {
        color: EARTH[i % EARTH.length],
        size: rnd(2, 3.4) * u,
        ms: rnd(520, 760),
        to: [
          [rnd(-14, 14) * u, -rnd(16, 40) * u],
          [rnd(-30, 30) * u, 0],
        ],
      });
    await s._(spade.take(lies, quick(p.pick('take'))));
    if (n === 3) s.react('laugh');
  }
  /* something hard */
  s.says(p, 'Clonk?', 1300);
  for (const g of guests) g.do(q => q.act('meet'));
  await s.wait(1200);
  /* out of the way with the spade */
  await s._(spade.take(spade.lies, quick(p.pick('take'))));
  await s._(p.walk(clamp(p.x - 16 * u, ...p.range()), 'carry'));
  p.dir = 1;
  const stuck = await s._(spade.lay());
  chest.el.style.visibility = '';
  s.sound('crumble', { loud: 0.6 });
  await chest.up(1100);
  await s.wait(500);
  /* it doesn't open at once */
  for (const a of [1.4, -1.4, 1]) await s.carry(120, k => chest.at(x + a * u * hill(k), y));
  tell();
  s.sound('creak');
  const lid = s.prop(OPEN, x, y - (BOX.h - 1) * u, '', { of: all, behind: true }),
    gold = s.prop(HOARD, x, y - (BOX.h - 2) * u, '', { of: all, behind: true }),
    box = s.prop(BOX, x, y, '', { of: all, behind: true });
  for (const q of [box, gold, lid]) heap.el.before(q.el);
  lid.el.after(gold.el);
  gold.el.after(box.el);
  chest.away(0);
  const dark = s.glow(x, y, 0.5);
  s.shot(p, box, lid, heap); // and as many of the others as there is room for
  s.sound('tada');
  s.burst(x, y - (BOX.h + 4) * u, GOLD, 34, 60 * u, 2.5 * u);
  if (tale.coins) s.bit(x, y - 34 * u, { text: `+${COINS}`, color: '#ffd45e', size: Math.max(16, 14 * u), ms: 2200, to: [[0, -26 * u], [0, -32 * u], [0, -36 * u, 0]] }); // prettier-ignore
  await s.wait(1700);
  s.says(p, 'A hat for everybody!', 2200);
  /* one for each head */
  await s.all(all.map((q, i) => hatted(s, q, tale, [x, y - BOX.h * u], i * 240)));
  s.best(p, box, lid, heap); // from here, so that a moving picture has all of the party in it
  for (const g of guests) g.do(async q => (await q.act('party'), await q.act('party')));
  await s._(p.act('party'));
  s.shot(p, box, lid, heap);
  await s._(p.act('party'));
  await s.wait(700);
  s.endShot();
  /* and everything is as it was */
  dark();
  s.sound('thump', { loud: 0.5 });
  lid.away(0);
  gold.away(0);
  box.away(0);
  const gone = s.prop(SHUT, x, y, '', { of: all, behind: true });
  heap.el.before(gone.el);
  await gone.down(800);
  for (let n = DIGS - 1; n >= 0; n--) {
    heap.show(HEAPS[n].px);
    await s.wait(110);
  }
  for (const g of guests) g.free();
  await s._(spade.take(stuck));
  await s._(spade.keep());
}
/* it flies out of the chest and onto his head. Whoever wears a whole costume has it in his wardrobe */
async function hatted(s, q, tale, from, wait) {
  await s.wait(wait);
  const id = tale.hat(q.pack.id);
  if (!id || !single(q) || q.gone) return;
  const bare = without(q, q.wears),
    on = putOn(q.pack, bare, id),
    pic = hatPic(q, on, bare);
  if (!pic) return;
  const hat = s.prop(pic, ...from, 'pxm-front');
  if (facing(q) < 0) hat.el.style.scale = '-1 1';
  s.sound('whoosh', { x: q.x });
  await toss(s, hat, from, [q.x + facing(q) * pic.dx * q.cell, q.y - pic.dy * q.cell], 700, 50);
  hat.away(0);
  tale.wear(q, on);
  s.burst(q.x, q.y - q.high, ['#ffd45e', '#ffffff'], 8, 22 * s.u, 2 * s.u);
}

/* ---- */
export class Stories {
  /* tale, from the store: { due(pet) the number of the part that comes now, or 0; tell(pet, egg) it has been shown; parts; coins: are
     there any for it; hat(id): the one from the chest, wear(pet, outfit) } */
  constructor(world, tale) {
    Object.assign(this, { world, tale });
  }
  /* `egg` has just been played by itself. Whoever played it goes on with the story when it is time for that */
  async follow(pet, egg) {
    const w = this.world,
      n = !w.still && !w.calm() && this.tale?.due(pet);
    if (!n) return;
    await pet.down();
    pet.scene?.close();
    const s = (pet.scene = new Scene(pet));
    s.name = 'tornmap';
    s.part = n;
    const tell = () => ((s.told = true), this.tale.tell(pet, egg, s));
    /* the ground has to be wide enough to put something down */
    if (n > PARTS) {
      const floor = w.surface('floor', pet.x);
      if (floor && pet.ground.place !== 'floor') await s.jump(floor, clamp(pet.x, floor.x0 + pet.half, floor.x1 - pet.half));
    }
    await s._(n < PARTS ? piece(s, n, tell) : n === PARTS ? whole(s, this.tale.parts, tell) : dig(s, this.tale, tell));
  }
}
