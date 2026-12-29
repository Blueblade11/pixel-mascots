/* A thing of one's own that stays on the page. Gus has a nest, Bruno a tub, Salty a campfire (`spot` in the pack). Whoever it
   belongs to leaves it there when he gets up, and there it is for everybody: he comes back to it, somebody else sits down in it
   or beside it, or he packs it away. Each has one, and there are never more than two on a page (Spots, below).
   It is two pictures, one behind whoever sits in it and one in front of him; while nobody does, everybody walks past in front
   of it. You can carry it somewhere else, with whoever sits in it. What happens when Gus finds somebody in his is in squatter.js,
   and what the others look like and measure in spots/. */
import { NEST } from './odds.js';
import { along, clamp, one } from './rules.js';
import { NEVER, crisp, el, lerp, now } from './util.js';
import { carry } from './carry.js';
import { paint } from './animator.js';
import { mouth } from './hands.js';
import { AMONG } from './order.js';
import { face } from './pranks.js';
import { TUB } from './spots/tub.js';
import { CAMP } from './spots/camp.js';
import { LAMP } from './spots/lamp.js';
import { POOL } from './spots/pool.js';
import { WALL } from './spots/wall.js';
import { CLOUD } from './spots/cloud.js';
import { BOX } from './spots/box.js';
import { GARDEN } from './spots/garden.js';
import { POND } from './spots/pond.js';
import { COATS } from './spots/coats.js';
import { WIRES } from './spots/wires.js';

const GRAVITY = 2600;
/* what doesn't get anybody out of it: he does that sitting down */
const STAYS = ['nest', 'tap', 'sleep', 'thrown', 'held', 'leave'];
/* the ones that are drawn here. Gus has his nest among his own drawings: he builds it by hand */
const KINDS = {
  tub: TUB,
  camp: CAMP,
  lamp: LAMP,
  pool: POOL,
  wall: WALL,
  cloud: CLOUD,
  garden: GARDEN,
  pond: POND,
  coats: COATS,
  box: BOX,
  wires: WIRES,
};
const MOST = 2,
  PACE = 150; // ms a picture stays while it only stands there
/* what a nest measures, in drawn pixels. ends: how far it reaches to each side of its middle; wall: how high its near side is;
   hop: how high they jump to get in; seats: where they sit, and how far up */
const PLAIN = { ends: [22, 22], wall: high => high, hop: 16, seats: [{ x: 0 }], sound: 'rustle' };
const NONE = { w: 1, h: 1, px: new Uint32Array(1), x: 0, y: 0 };
const arch = t => (t > 0 && t < 1 ? Math.min(1, 6 * t * (1 - t)) : 0);
const some = ([a, b]) => a + Math.random() * (b - a);

/* how far in front somebody is while he sits in one, or gets in or out: '' for where he always is. He keeps to it himself (Pet.draw) */
const raise = (p, z = '') => {
  p.inFront = z;
  if (p.root) p.root.style.zIndex = z;
};

export class Spot {
  constructor(world) {
    this.world = world;
    this.clear();
  }
  /* as if there had never been one */
  clear() {
    this.far?.remove();
    this.near?.remove();
    this.flies?.el.remove();
    const l = [...(this.sat?.keys() || [])],
      mid = this.held || this.falls;
    for (const { p } of this.hops || []) raise(p);
    Object.assign(this, {
      on: false,
      owner: null,
      sat: new Map(), // who sits where: { i, till }, the number of the seat and until when, and how far from the middle beside it
      hops: [], // who is just getting in or out
      going: null, // it is being brought or taken away: { k: 'in' or 'out', t0 }
      flies: null, // what one of them throws to another
      mood: '', // what somebody has done to it: the light is on, the flowers are gone
      moodTill: 0,
      teaser: null,
      drunk: 1, // how much of it whoever drinks from it has had so far
      level: 0, // and how far that has come, where it doesn't happen at once: the water sinks slowly
      flowed: 0,
      flick: 0, // since when he has his tongue at the switch
      sinks: 0, // how far somebody who bounces on it has pushed it down
      keeps: null,
      far: null,
      near: null,
      alt: 0,
      v: 0,
      yields: false,
      held: false, // you have it in your hand
      falls: null, // and this is how it comes down when you let go of it
      placed: false, // it is where you wanted it
      wish: null, // what you asked for while he had something else to do
    });
    for (const p of l) {
      p.perch = 0;
      raise(p);
      if (mid && p.held) this.spill(p);
    }
  }
  /* what its tag goes by */
  get el() {
    return this.near;
  }
  get c() {
    return this.front;
  }
  get def() {
    return defOf(this.owner);
  }
  /* those who sit in it, not beside it */
  get inside() {
    return [...this.sat.keys()].filter(p => !this.seat(p).beside);
  }
  /* whoever sits in it, the one it belongs to first */
  get sitter() {
    const l = this.inside;
    return l.includes(this.owner) ? this.owner : l[0] || null;
  }
  get hop() {
    return this.hops[0] || null;
  }
  has(p) {
    return this.sat.has(p);
  }
  seat(p) {
    return this.def.seats[this.sat.get(p)?.i ?? 0];
  }
  /* where he sits in it */
  spotOf(p) {
    const s = this.seat(p);
    if (s.beside) return this.x + (this.sat.get(p)?.x ?? this.aside(p, s));
    return this.x + (s.shared !== undefined && this.inside.length > 1 ? s.shared : s.x) * this.u;
  }
  /* where somebody sits beside it, from its middle: as near as he fits, and next to who is there already */
  aside(p, s) {
    const k = Math.sign(s.x),
      q = s.next && [...this.sat].find(([, at]) => at.i === s.next);
    return (q ? q[1].x + k * q[0].half * 1.3 : s.x * this.u) + k * p.half * (q ? 1.05 : 0.9);
  }
  get u() {
    return this.world.unit;
  }
  /* from its middle to its ends, the further one, or the one on that side */
  get half() {
    return Math.max(...this.def.ends) * this.u;
  }
  end(side) {
    return this.def.ends[side < 0 ? 0 : 1] * this.u;
  }
  /* all of the ground it needs */
  wide(d = this.def) {
    return (d.ends[0] + d.ends[1] + 10) * this.u;
  }
  get surface() {
    return this.world.surface(this.key);
  }
  /* it may lie there: all of it is on the ground, and so is the widest of those who could sit in it */
  room(x, s, d = this.def) {
    const [l, r] = s.pad || [0, 0],
      [m, n] = d.ends,
      a = s.x0 + l + (m + 5) * this.u,
      b = s.x1 - r - (n + 5) * this.u;
    return a < b ? clamp(x, a, b) : (s.x0 + s.x1) / 2;
  }
  /* is there enough ground for it, and for everybody who is there already? */
  fits(p) {
    const s = p.ground,
      l = this.world.pets.filter(q => !q.gone && (q.heading || q.on) === s.key);
    return !s.hang && l.reduce((n, q) => n + q.half * 1.7, this.wide(defOf(p))) <= s.x1 - s.x0;
  }
  /* nobody else stands in the middle of it. It counts for them like one of their own */
  crowds(p, x, s) {
    return (
      this.on &&
      !this.sat.has(p) &&
      p !== this.owner &&
      this.key === s.key &&
      Math.abs(x - this.x) < (this.end(x - this.x) + p.half) * 0.8
    );
  }
  /* how far above the ground somebody sits in it */
  lift(p) {
    const { up, beside } = this.seat(p);
    return beside ? 0 : up !== undefined ? up * this.u : Math.min(p.pack.body.seat ?? 6, this.high) * p.cell;
  }
  /* ---- the picture ---- */
  lay(p, high, x) {
    const w = this.world;
    this.clear();
    const near = el('button', 'pxm-thing pxm-nest', w.layer);
    Object.assign(this, {
      on: true,
      owner: p,
      key: p.on || p.ground.key,
      high,
      near,
      x: this.room(x, p.ground, defOf(p)),
      place: p.ground.place,
    });
    this.ground = p.ground;
    this.front = el('canvas', 'pxm-art', near);
    this.far = el('canvas', 'pxm-extra pxm-nest', w.layer);
    this.far.ariaHidden = 'true';
    near.ariaLabel = w.line(this.def.name);
    near.onclick = () => this.press();
    near.oncontextmenu = e => {
      e.preventDefault();
      if (!this.held && !this.falls) this.call(q => this.takeApart(q), true);
    };
    carry(near, {
      from: () => !this.busy && { x: this.x, y: this.y - this.alt },
      up: () => this.lifted(),
      move: (x, y) => this.moved(x, y),
      down: () => this.letGo(),
    });
    this.old = w.odds.t + NEST.old * 60;
    this.back = w.odds.t + some(NEST.away) * 60;
    this.guest = w.odds.t + some(NEST.empty) * 60;
    this.shown = this.at = this.drawn = '';
    this.firm = null;
    this.show();
    this.order();
  }
  show() {
    const d = this.def,
      w = this.world,
      { going: g } = this;
    if (d.build) {
      if (this.shown === this.high) return;
      this.shown = this.high;
      const { far, near } = d.pic(this.high);
      return this.paint({ ...d, ...far }, { ...d, ...near });
    }
    if (g) {
      const t = Math.min(1, (w.last - g.t0) / d.ms[g.k]);
      this.shown = '';
      const { far, near } = d.pic({
        k: g.k,
        t: g.k === 'in' ? t : 1 - t,
        f: Math.floor((w.last - g.t0) / 62),
        at: g.at,
        mood: this.mood,
        level: this.flow(),
        bird: g.bird?.(),
        ...g.more?.(),
      });
      return this.paint(far, near);
    }
    /* it goes round, and every picture of it is drawn only once */
    const low = !!w.calm() || this.owner.asleep,
      f = w.still ? 0 : Math.floor(w.last / PACE) % d.loop,
      flick = this.flick && d.flicks ? Math.round(6 * arch((w.last - this.flick) / d.flicks.ms)) / 6 : 0,
      asleep = !!this.owner.asleep,
      { mood, sinks } = this,
      level = this.flow(),
      knows = d.knows?.(this), // what else it depends on: key says when that is something else
      key = [low, f, mood, sinks, flick, asleep, level, knows?.key].join();
    if (this.shown === key) return;
    this.shown = key;
    const kept = (d.kept ??= {}),
      { far, near } = (kept[key] ??= d.pic({ f, low, mood, sinks, flick, asleep, level, knows }));
    this.paint(far, near, true);
  }
  /* The water in it goes down and comes up again bit by bit, and never jumps. How low it is: 0 full, 1 as low as it gets */
  flow() {
    const { flows } = this.def,
      { last, still } = this.world;
    if (!flows) return 0;
    const to = this.mood === flows.low ? this.drunk : 0,
      up = to < this.level,
      step = (up ? flows.up : flows.down) / flows.steps;
    if (still) this.level = to;
    else if (to === this.level) this.flowed = last;
    else if (last - this.flowed >= step) {
      this.flowed = last;
      this.level = Math.round(this.level * flows.steps + (up ? -1 : 1)) / flows.steps;
    }
    return this.level;
  }
  /* far, near: { w, h, px, x, y }, with the ground under its middle at (x, y). none for one without a pixel in it */
  paint(far, near, idles) {
    far ||= NONE;
    near ||= NONE;
    this.pics = [far, near];
    paint(this.far, far.w, far.h, far.px);
    paint(this.front, near.w, near.h, near.px);
    this.drawn = '';
    if (!idles) this.world.stirred = now();
  }
  /* A click: he sits down in it, gets up again, or wants it back from whoever is in there */
  press() {
    const p = this.sitter;
    if (this.held || this.falls) return;
    if (p === this.owner) this.call(q => this.out(q), true);
    else if (!p || !this.def.tools) this.call(q => this.enter(q));
    else this.call(null);
  }
  /* You want something of whoever built it. fn: what he does then, or null for what he does about a guest. At work he does it
     only when it doesn't take long (`soon`). While he can't, he keeps it in mind for a moment */
  call(fn, soon = false) {
    const p = this.owner,
      w = this.world;
    w.touched = now();
    this.wish = null;
    if (this.busy || !this.on) return;
    if (!this.reached(p)) {
      if (fn && soon) this.fade(); // he will never get there
      return;
    }
    if (!w.free(p, soon)) {
      this.wish = { fn, soon, till: w.last + 20000 };
      return;
    }
    if (!fn) {
      if (this.sitter && this.sitter !== p) w.together.prank('squatter', p);
      return;
    }
    p.go(() => fn(p), 'nest');
    p.asked = true;
  }
  /* somebody is just getting in or out, takes it apart, or plays a scene around it: then nobody touches it */
  get busy() {
    const { owner: o, sitter: p } = this;
    return !!(
      this.hops.length ||
      this.keeps ||
      this.falls ||
      this.going ||
      (o.busy && this.def.apart && o.player.id === this.def.apart) ||
      (p && this.inside.some(p => p.gone || p.side || p.leaving || ['secret', 'group'].includes(p.busy)))
    );
  }
  /* what a click, the other button and your hand do with it, for its tag */
  tips(word) {
    const { name } = this.owner.pack,
      p = this.sitter;
    return [
      word(p === this.owner ? 'nestOut' : p && this.def.tools ? 'nestBack' : 'nestIn', { name }),
      word('nestPack', { name }),
      word('nestDrag'),
    ];
  }
  /* where it is to be seen, together with whoever sits in it */
  box() {
    const r = this.near.getBoundingClientRect(),
      l = this.inside;
    if (!l.length) return r;
    return { left: r.left, right: r.right, bottom: r.bottom, top: Math.min(r.top, ...l.map(p => r.bottom - p.perch - p.high)) };
  }
  /* ---- your hand ---- */
  lifted() {
    const w = this.world,
      o = this.owner,
      l = this.inside;
    w.touched = now();
    for (const p of [...this.sat.keys()]) if (!l.includes(p)) this.leaves(p);
    this.y -= this.alt;
    Object.assign(this, { held: true, key: '', alt: 0, v: 0, lost: 0, wish: null });
    this.noise(0.8);
    for (const p of l) {
      p.hush();
      p.go(async () => {
        Object.assign(p, { held: true, air: true, on: '', hopped: '' });
        if (p === o) this.rest(p);
        else p.loop(p.pick('scared'));
        await NEVER;
      }, 'held');
    }
    if (!l.includes(o) && !o.busy && w.free(o) && !o.roof)
      o.go(async () => {
        face(o, this);
        this.grumble(o);
        await o.glance('notice');
      }, 'moment');
  }
  grumble(p) {
    if (this.def.moved) p.say(this.world.line(one(this.def.moved)), null, 1800);
  }
  moved(x, y) {
    if (!this.held) return;
    Object.assign(this, { x, y });
    this.follow();
    this.world.wake();
  }
  /* whoever sits in it goes where it goes */
  follow() {
    for (const p of this.inside) Object.assign(p, { x: this.spotOf(p), y: this.y - p.perch });
  }
  noise(loud) {
    this.world.sounds.effect(this.def.sound, { by: this.owner, x: this.x, loud });
  }
  /* what is under it, or whatever is nearest when that is nothing */
  below() {
    const l = this.world.standing(this.owner).filter(s => s && !s.hang),
      wide = l.filter(s => s.x1 - s.x0 >= this.wide()),
      off = s => Math.max(s.x0 - this.x, this.x - s.x1, 0);
    return (
      wide.filter(s => !off(s) && s.y >= this.y - 3).sort((a, b) => a.y - b.y)[0] ||
      (wide.length ? wide : l).sort((a, b) => off(a) - off(b) || Math.abs(a.y - this.y) - Math.abs(b.y - this.y))[0]
    );
  }
  letGo() {
    if (!this.held && !this.falls) return;
    const w = this.world,
      s = this.below();
    if (!s) return this.fade();
    const high = Math.max(0, s.y - this.y);
    Object.assign(this, {
      held: false,
      placed: true,
      key: s.key,
      ground: s,
      place: s.place,
      falls: { t0: w.last, ms: w.still ? 1 : Math.max(90, Math.sqrt((2 * high) / GRAVITY) * 1000), x: this.x, y: this.y, high },
    });
    this.makeRoom(s);
  }
  /* whoever stands where it comes down steps aside */
  makeRoom(s) {
    const w = this.world,
      x = this.room(this.x, s);
    if (w.still) return;
    for (const q of w.pets) {
      const far = this.end(q.x - x) + q.half + 4 * this.u;
      if (
        q === this.owner ||
        this.sat.has(q) ||
        q.key !== s.key ||
        Math.abs(q.x - x) > far * (this.def.build ? 0.8 : 1) ||
        !w.free(q, true)
      )
        continue;
      const [a, b] = q.range(s),
        k = q.x < x ? -1 : 1,
        o = this.owner,
        stands = v => o.key === s.key && !this.sat.has(o) && Math.abs(v - o.x) < (o.half + q.half) * 0.8,
        to = [x + k * far, x - k * far].find(v => v >= a && v <= b && !stands(v));
      if (to === undefined) continue;
      q.go(async () => {
        await q.walk(to);
        face(q, this);
      }, 'moment');
    }
  }
  /* before anybody is drawn, so whoever sits in it doesn't come after it */
  ride() {
    if (this.falls) this.falling();
    else if (this.held) this.follow();
  }
  /* on its way down, and when it is there */
  falling() {
    const w = this.world,
      f = this.falls,
      s = this.surface;
    if (!s) return this.letGo(); // that went away meanwhile: onto the next one
    const k = Math.min(1, (w.last - f.t0) / f.ms);
    this.x = lerp(f.x, this.room(f.x, s), Math.min(1, k * 1.5));
    this.y = lerp(f.y, s.y, f.high ? k * k : k);
    this.follow();
    if (k < 1) return;
    this.falls = null;
    this.ground = s;
    this.noise(f.high > 60 ? 1 : 0.6);
    const { t } = w.odds;
    if (!this.inside.length) {
      this.back = Math.min(this.back, t + some(NEST.looks)); // he wants to see whether everything is still there
      return;
    }
    for (const p of this.inside) {
      Object.assign(p, { held: false, air: false, on: s.key, stood: s.key, wasY: s.y });
      const at = this.sat.get(p);
      at.till = Math.max(at.till, t + 30);
      if (f.high > 60) p.wobble(Math.min(0.6, f.high / 700));
      p.stay();
      p.go(async () => {
        if (p === this.owner) {
          this.rest(p);
          this.grumble(p);
        } else p.loop(p.pick(f.high > 200 ? 'scared' : 'quiet'));
        await p.wait(1200);
      }, 'nest');
    }
  }
  /* it is gone, and he was still up in the air in it */
  spill(p) {
    Object.assign(p, { held: false, air: false });
    if (p.dead) return;
    p.go(async () => {
      await p.fall(0, 0, null, Infinity);
      p.stay();
      await p.back();
    }, 'drop');
  }
  reached(p) {
    return p.key === this.key || this.world.reach(p).some(s => s.key === this.key);
  }
  /* What is in front of what. Whoever climbs in is in front of it until his feet are over the rim, and behind the near side of it
     from then on; when he climbs out it is the other way round */
  order() {
    this.solid();
    if (this.held || this.falls) {
      /* moved about on the page it would slip out of your hand: only how far in front it is changes */
      const z = this.sitter ? (this.sitter.tier ?? AMONG) : 5;
      this.at = '';
      this.far.style.zIndex = this.near.style.zIndex = z;
      return;
    }
    const { hops, high, def } = this,
      wall = typeof def.wall === 'function' ? def.wall(high) : def.wall,
      l = this.inside;
    for (const h of hops) {
      if (h.p.y <= this.y - wall * this.u) h.inside = h.into;
      if (!h.into && Math.abs(h.p.x - this.x) > this.end(h.p.x - this.x) + h.p.half) h.inside = false;
      if (!h.into && h.p.y > this.y - this.alt - 3 * this.u) h.inside = false; // the ground went away under both: he drops past it, not through it
      if (h.inside && !l.includes(h.p)) l.push(h.p);
    }
    const all = [...l, ...hops.map(h => h.p).filter(p => !l.includes(p))],
      z = all.length ? Math.max(...all.map(p => p.tier ?? AMONG)) : 1,
      /* a guest is in front of whoever it belongs to, and whoever jumps in from outside in front of all of it */
      ahead = all.length > 1 ? all.filter(p => p !== this.owner || !l.includes(p)) : [],
      { teaser } = this;
    if (teaser && !all.includes(teaser)) ahead.push(teaser); // and so is whoever has his beak in it
    const how = [all.map(p => p.id), l.length, z, teaser?.id].join();
    if (how === this.at) return;
    this.at = how;
    for (const p of this.raised || []) if (!ahead.includes(p)) raise(p);
    for (const p of ahead) raise(p, z + (l.includes(p) ? 1 : 2));
    this.raised = ahead;
    this.far.style.zIndex = z;
    this.near.style.zIndex = l.length && ahead.some(p => l.includes(p)) ? z + 1 : z;
    if (!all.length) for (const e of [this.near, this.far]) this.world.layer.prepend(e);
    else {
      const row = [...all].sort((p, q) => (p.root.compareDocumentPosition(q.root) & 4 ? -1 : 1)),
        last = row.filter(p => l.includes(p)).at(-1);
      row[0].root.before(this.far);
      if (last) last.root.after(this.near);
      else row[0].root.before(this.near);
    }
  }
  /* can you take hold of it? */
  solid() {
    const no = !this.held && this.busy;
    if (no !== this.firm) this.near.style.pointerEvents = (this.firm = no) ? 'none' : '';
  }
  put() {
    const u = this.u,
      d = this.def,
      hide = !this.surface && this.lost && this.world.last - this.lost > 250, // no longer than whoever stood beside it hangs there
      feet = this.owner.pack.feet.x, // from the left end of his own picture, so the two never lie half a pixel apart
      x = crisp(this.x - feet * u) + feet * u,
      base = this.y - this.alt,
      hit = typeof d.hit === 'function' ? d.hit(!!this.sitter) : d.hit,
      key = [x, base, u, !!hide, hit].join();
    if (key === this.drawn && this.near.style.transform) return;
    if (key !== this.was) this.world.stirred = now();
    this.drawn = this.was = key;
    const [far, near] = this.pics,
      at = (px, py) => `translate(${x + px * u}px,${crisp(base - py * u)}px)`,
      [m, n, r, b] = hit || [];
    this.far.style.transform = at(-far.x, far.y);
    if (hit) {
      /* only what is solid of it can be clicked, not the steam above it */
      Object.assign(this.near.style, { width: (r - m) * u + 'px', height: (b - n) * u + 'px', transform: at(m, -n) });
      this.front.style.transform = `translate(${(-near.x - m) * u}px,${(-near.y - n) * u}px)`;
      Object.assign(this.front.style, { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' });
    } else this.near.style.transform = at(-near.x, near.y);
    for (const e of [this.far, this.near]) {
      e.style.visibility = hide ? 'hidden' : '';
      e.style.opacity = hide ? '0' : ''; // the plugins that draw by themselves know only this one
    }
    this.far.style.width = far.w * u + 'px';
    this.front.style.width = near.w * u + 'px';
  }
  /* the page moved what it lies on */
  slide(key, to) {
    if (this.on && key === this.key) this.x = to(this.x, this.half + 5 * this.u);
  }
  step(dt) {
    if (!this.on) return;
    const w = this.world,
      s = this.surface;
    if (this.owner.dead && !w.pets.some(q => q.id === this.owner.id)) return this.fade();
    if (this.held || this.falls) {
      for (const p of this.inside)
        if (p.dead || !p.held) {
          p.perch = 0;
          this.sat.delete(p);
        }
      this.show();
      this.order();
      return this.put();
    }
    if (s && w.settings.places.includes(s.place)) {
      this.lost = 0;
      this.ground = s;
      this.y = s.y;
      this.x = this.room(this.x, s);
    } else {
      this.lost ||= w.last;
      if (w.last - this.lost > 250 && (s || !this.ground?.el?.getClientRects().length)) {
        if (!this.loose()) return;
      }
    }
    if (this.alt > 0) {
      this.v += GRAVITY * dt;
      this.alt = Math.max(0, this.alt - this.v * dt);
      if (!this.alt) {
        if (this.v > 160) this.noise(0.8);
        this.v = 0;
      }
    }
    this.arrives();
    this.flying();
    if (!this.on) return;
    for (const p of [...this.sat.keys()]) {
      const seat = this.seat(p),
        x = this.spotOf(p);
      /* somebody took him out of it, or he flew out, or went for a walk */
      if (p.held || p.air || p.dead || p.gone || p.on !== this.key || (seat.beside && Math.abs(p.x - x) > 14 * this.u))
        this.release(p);
      else if (!seat.beside) {
        /* they move up for each other */
        const step = 45 * this.u * dt;
        p.x = Math.abs(p.x - x) <= Math.max(step, 0.5) || w.still ? x : p.x + Math.sign(x - p.x) * step;
        p.perch = this.lift(p) + (this.springs(p) ? this.bounces(p) : 0);
      }
    }
    if (this.sinks && !this.inside.some(p => this.springs(p))) this.sinks = 0;
    if (this.teaser && this.teaser.busy !== 'act') this.teaser = null;
    if (this.moodTill && w.last > this.moodTill) this.settles();
    this.tended();
    this.hops = this.hops.filter(h => {
      const over = h.p.dead || (!(h.p.air || h.p.held) && now() - h.t0 > 60);
      if (over && !this.sat.has(h.p)) raise(h.p);
      return !over;
    });
    /* one that was never finished: he goes on with it as soon as he sits in it */
    const o = this.owner;
    if (this.sat.has(o) && this.def.build && this.high < this.def.rim && o.busy === 'nest' && w.last - (this.grew || 0) > 160) {
      this.grew = w.last;
      this.high = this.high < 3 ? 3 : this.high + 1;
      w.sounds.effect('rustle', { by: o, x: this.x, loud: 0.4 });
      o.perch = this.lift(o);
    }
    this.show();
    this.order();
    this.put();
  }
  /* everybody but whoever it belongs to, on one that gives */
  springs(p) {
    return this.def.bounces && p !== this.owner && !this.seat(p).beside;
  }
  /* He jumps up and down on it, each time a little lower, and after a while once more. How high he is, and it gives under him */
  bounces(p) {
    const w = this.world,
      high = this.def.bounces,
      at = this.sat.get(p),
      ms = w.last - (at.t0 ??= w.last),
      n = Math.floor(ms / 640),
      k = (ms % 640) / 640,
      round = n % 18;
    if (w.still || w.calm() || p.busy !== 'nest' || p.asleep || round > 6) {
      this.sinks = 0;
      at.n = n;
      return 0;
    }
    if (at.n !== n) {
      at.n = n;
      w.sounds.effect('boing', { by: p, x: p.x, loud: 0.5 - round * 0.06 });
    }
    const low = 0.16, // this part of it he is down on it
      tall = high * 0.84 ** round;
    this.sinks = k < low ? Math.round(5 * 0.84 ** round * 4 * (k / low) * (1 - k / low)) : 0;
    w.stirred = now();
    if (k < low) return -this.sinks * 0.6 * this.u;
    const t = (k - low) / (1 - low);
    return tall * 4 * t * (1 - t) * this.u;
  }
  /* He puts right what somebody did to it, whenever he does what does that, on his own account or because you asked for it */
  tended() {
    const { tends } = this.def,
      { player, pack } = this.owner;
    if (!tends || !this.mood || player.id !== tends.plays || !this.sat.has(this.owner)) return;
    const round = pack.total(tends.plays, 2) - pack.total(tends.plays, 1) || pack.total(tends.plays),
      done = ((player.f - pack.intro(tends.plays)) % round) / round;
    if (done >= tends.at && done < tends.at + 0.1) this.mood = tends.mood;
  }
  /* what somebody did to it is over */
  settles() {
    const o = this.owner,
      d = this.def;
    this.moodTill = 0;
    if (d.flicks && this.mood === 'lit' && this.sat.has(o) && o.asleep && this.world.free(o, true)) {
      o.go(async () => {
        await this.flicks(o);
        o.sleep();
      }, 'nest');
      return;
    }
    this.mood = '';
  }
  /* he reaches for the switch with his tongue, and it goes off */
  async flicks(p) {
    const { plays, ms, off, cue } = this.def.flicks,
      w = this.world;
    this.mood = 'lit';
    this.flick = w.last;
    p.player.play(plays, { dir: p.dir, cycles: 0, laid: true });
    await p.each(() => w.last - this.flick > ms * off || !this.on);
    this.mood = 'off';
    this.moodTill = w.last + 4000;
    w.sounds.effect(cue, { by: p, x: this.x, loud: 0.8 });
    await p.each(() => w.last - this.flick > ms || !this.on);
    this.flick = 0;
  }
  /* Somebody can't leave it alone (`tease` of its kind) */
  teases(p) {
    const d = this.def.tease,
      far = d.x * this.u,
      side = d.side || 1, // which side of it he does that from
      [a, b] = p.range(),
      reach = (p.pack.mouth?.[0] ?? p.pack.body.w / 2) * 1.35 * p.cell * side,
      to = this.x + far + reach;
    if (to < a || to > b || this.world.crowded(p, to, p.ground)) return false;
    p.go(async () => {
      await p.walk(to);
      this.teaser = p;
      for (let i = 0; i < d.times; i++) {
        if (!this.on || this.busy || p.key !== this.key || Math.abs(this.x + far + reach - p.x) > 8 * this.u) return;
        p.dir = -side;
        /* what comes before it in other places, like the drops he waits for, has nothing to do with this */
        const done = p.player.play(d.plays, { dir: -side, laid: true, skip: true }),
          at = [d.at].flat(),
          from = p.pack.intro(d.plays);
        for (const [k, f] of at.entries()) {
          await p.each(() => p.player.id !== d.plays || p.player.f >= from + f);
          if (p.player.id !== d.plays || !this.on) return;
          this.world.sounds.effect(d.cue, { by: p, x: p.x, loud: 0.7 });
          this.drunk = (k + 1) / at.length;
          this.mood = d.mood;
        }
        if (this.def.flicks) this.moodTill = this.world.last + 6000;
        await p._(done);
      }
      await p.act('done');
    }, 'act');
    return true;
  }
  /* it is on its way here or away: what that sounds like, and when it is over */
  arrives() {
    const { going: g, def: d } = this,
      w = this.world;
    if (!g) return;
    const ms = w.last - g.t0;
    for (const [at, name] of d.cues[g.k].slice(g.heard)) {
      if (at > ms) break;
      g.heard++;
      w.sounds.effect(name, { by: this.owner, x: this.x, loud: 0.7 });
    }
    if (ms < d.ms[g.k]) return;
    this.going = null;
    /* in the same moment he has it back what worked for him, like Bruno's bird */
    const { player, dir } = this.owner;
    if (player.opts?.brings && player.id !== d.unpacks?.[g.k]) {
      player.play(this.owner.pick('quiet'), { dir, cycles: 0 });
      player.step(now());
    }
    if (g.k === 'out') this.clear();
  }
  /* what it lay on is gone: it falls onto the first edge below it, and with nothing there it goes too */
  loose() {
    const w = this.world,
      was = this.ground,
      open = w.surfaces().filter(s => !s.hang && s.key !== this.key && w.settings.places.includes(s.place)),
      twin = open.filter(s => s.place === was.place),
      same = twin.length === 1 && !twin[0].high && !twin[0].apart && twin[0],
      to = same || open.filter(s => s.y >= was.y - 2 && this.x > s.x0 && this.x < s.x1).sort((a, b) => a.y - b.y)[0];
    if (!to) return this.fade();
    if (same) this.x = along(this.x, was, to, this.half + 5 * this.u);
    else if (!w.still) this.alt += to.y - was.y;
    this.key = to.key;
    this.ground = to;
    this.y = to.y;
    this.lost = 0;
    return true;
  }
  fade() {
    const l = [this.far, this.near];
    this.far = this.near = null;
    this.clear();
    for (const e of l) {
      e.classList.add('pxm-fade');
      setTimeout(() => e.remove(), 300);
    }
    return false;
  }
  /* he is out of it, one way or another */
  release(p) {
    const beside = this.seat(p).beside;
    this.leaves(p);
    if (!beside) this.hops.push({ p, into: false, inside: true, t0: now() });
  }
  leaves(p) {
    if (!this.sat.delete(p)) return;
    p.perch = 0;
    this.empty();
  }
  empty() {
    const { t } = this.world.odds;
    this.back = t + some(NEST.away) * 60;
    this.guest = t + some(NEST.empty) * 60;
  }
  /* a control of the page right under the pointer, and it is in front of it: the click goes through */
  yield(at, x, y) {
    if (!this.on) return;
    const near = at && !at.down && Math.abs(x - this.x) < this.end(x - this.x) + 6 && y > this.y - 12 * this.u && y < this.y + 2,
      on = !!near && !!this.world.control(x, y, true);
    if (on === this.yields) return;
    this.yields = on;
    this.near.classList.toggle('pxm-yield', on);
    this.far.classList.toggle('pxm-yield', on);
  }
  /* ---- in and out ---- */
  /* does he leave it for this? */
  parts(p, busy) {
    return this.sat.has(p) && this.keeps !== p && !STAYS.includes(busy);
  }
  /* he is drawn with it, or it is there and only he is drawn: the same picture either way, in the same moment */
  swap(p, laid) {
    p.player.opts = { ...p.player.opts, laid };
    p.player.redraw = true;
    p.player.step(now());
  }
  /* the seat there is for him, as its number: -1 when there is none. Whoever it belongs to always gets his */
  free(p) {
    const { seats, tools } = this.def;
    if (p === this.owner) return tools && this.sitter && this.sitter !== p ? -1 : 0;
    const taken = [...this.sat.values()].map(q => q.i),
      inside = [...this.inside, ...this.hops.filter(h => h.into && h.p !== p).map(h => h.p)],
      home = inside.includes(this.owner);
    return seats.findIndex((q, i) => {
      if (taken.includes(i) || q.own) return false;
      /* one guest at a time, and only while whoever it belongs to is out in the best seat */
      if (!q.beside) return inside.length === +home && i === +home;
      if (q.next && !taken.includes(q.next)) return false;
      const x = this.x + this.aside(p, q),
        [a, b] = p.range(this.surface);
      return (
        x >= a &&
        x <= b &&
        !this.world.pets.some(o => o !== p && !o.gone && o.key === this.key && Math.abs(o.bound - x) < (o.half + p.half) * 0.7)
      );
    });
  }
  async enter(p) {
    if (!this.on || this.held || this.falls || this.going) return false;
    if (this.sat.has(p)) return true;
    const i = this.free(p);
    if (i < 0) return false;
    const s = this.surface,
      seat = this.def.seats[i],
      [a, b] = p.range(s);
    if (seat.beside) {
      const x = this.x + this.aside(p, seat);
      if (p.key !== this.key) await p.jump(s, x);
      await p.walk(x);
      if (
        !this.on ||
        this.held ||
        this.falls ||
        Math.abs(p.x - (this.x + this.aside(p, seat))) > 14 * this.u ||
        this.free(p) !== i
      )
        return false;
      this.sits(p, i);
      p.dir = seat.dir;
      p.loop(p.pick('quiet'));
      return true;
    }
    const gap = k => this.end(k) + p.half * 0.75,
      side = this.def.side || (p.key === this.key && p.x < this.x ? -1 : 1),
      from = [side, -side].map(k => this.x + k * gap(k)).find(x => x >= a && x <= b) ?? clamp(this.x + side * gap(side), a, b);
    if (p.key !== this.key) await p.jump(s, from);
    else await p.walk(from);
    if (!this.on || this.held || this.falls || this.going || this.free(p) < 0) return false;
    if (p.key !== this.key || Math.abs(this.x - p.x) > gap(side) * 1.5) return this.enter(p); // you moved it meanwhile
    if (this.def.walks) {
      await p.walk(this.x + seat.x * this.u);
      if (this.on && !this.held && !this.falls && Math.abs(p.x - this.x - seat.x * this.u) < 8 * this.u) this.sits(p, i);
      return this.sat.has(p);
    }
    this.hops.push({ p, into: true, inside: false, t0: now() });
    /* whoever has his seat moves up */
    const q = p === this.owner && [...this.sat.keys()].find(q => this.sat.get(q).i === 0);
    if (q) this.sat.get(q).i = 1;
    this.sat.set(p, { i: this.free(p), till: Infinity });
    const { x } = this.seat(p),
      seated = this.lift(p);
    this.sat.delete(p);
    await p.jump(this.surface, this.x + x * this.u, { high: this.def.hop * this.u, seat: seated });
    return this.sat.has(p);
  }
  /* he has landed in it (Pet.jump), or sat down beside it */
  sits(p, i = this.free(p)) {
    if (!this.on || p.on !== this.key || this.sat.has(p) || i < 0) return;
    const mine = p === this.owner,
      { t } = this.world.odds;
    this.hops = this.hops.filter(h => h.p !== p);
    this.sat.set(p, { i, till: t + some(mine ? NEST.sits : NEST.visits) * 60, x: p.x - this.x });
    this.notice = t + some(NEST.notice);
    if (this.def.asks && this.sat.has(this.owner)) this.guest = t + some(this.def.asks);
    const { beside, dir } = this.seat(p);
    if (beside) return;
    p.perch = this.lift(p);
    p.x = this.def.seats[i].x * this.u + this.x;
    p.y = this.y - p.perch;
    if (dir) p.dir = dir;
    this.noise(0.7);
    if (this.world.still) return;
    this.world.stirred = now();
  }
  async out(p, side = 0) {
    if (!this.sat.has(p)) return;
    if (this.seat(p).beside) return this.leaves(p);
    const [a, b] = p.range(),
      far = k => this.end(k) + p.half + 3 * this.u,
      fits = k => this.x + k * far(k) >= a && this.x + k * far(k) <= b,
      free = k => fits(k) && !this.world.crowded(p, this.x + k * far(k), p.ground),
      by = this.def.side,
      l = by ? [by, -by] : side ? [side, -side] : [p.dir, -p.dir],
      k = l.find(free) ?? l.find(fits) ?? l[0];
    this.sat.delete(p);
    if (this.def.walks) {
      p.perch = 0;
      this.empty();
      return void (await p.walk(this.x + k * far(k)));
    }
    this.hops.push({ p, into: false, inside: true, t0: now() });
    this.empty();
    await p.jump(p.ground, this.x + k * far(k), { high: this.def.hop * this.u, seat: 0 });
  }
  /* he only sits in it: neither getting in or out, nor building it, nor in your hand */
  rests(p) {
    return this.sat.has(p) && p.busy === 'nest' && !this.busy && !this.held;
  }
  /* what he does in there */
  rest(p) {
    const mine = p === this.owner && !this.world.still;
    if (mine) {
      const [id] = this.def.sits;
      p.loop(id, { at: p.pack.intro(id), laid: true });
    } else p.loop(p.pick('quiet'));
  }
  sit(p) {
    const { beside, dir } = this.seat(p);
    if (beside) p.dir = dir;
    p.go(async () => {
      for (let n = 0; ; n++) {
        if (p === this.owner) {
          if (n % 3 === 1) await this.treats(p);
          const id = this.def.sits[n % this.def.sits.length],
            round = (p.pack.anims[id] && p.pack.total(id, 2) - p.pack.total(id, 1)) / p.pack.fps(id);
          if (n || p.player.id !== id) p.loop(id, { at: p.pack.intro(id), laid: true });
          await p.wait(round * 1000 * (n % 2 ? 2 : 1));
        } else {
          p.loop(p.pick(['quiet', 'idle', 'asleep'][n % 3]));
          await p.wait(9000 + Math.random() * 9000);
        }
      }
    }, 'nest');
  }
  /* one for everybody who sits with him, one after the other */
  async treats(p) {
    const { treat: d, treats: id } = this.def,
      l = d ? [...this.sat.keys()].filter(q => q !== p && !q.asleep) : [];
    for (const q of l) {
      if (!this.sat.has(q)) continue;
      const done = p.player.play(id, { dir: p.dir, laid: true });
      await p.each(() => p.player.id !== id || p.player.f >= d.f);
      if (p.player.id !== id) return;
      this.tosses(p, q, d);
      await p._(done);
    }
  }
  tosses(p, q, d) {
    const c = el('canvas', 'pxm-extra', this.world.layer);
    paint(c, d.pic.w, d.pic.h, d.pic.px);
    c.style.width = d.pic.w * this.u + 'px';
    c.style.zIndex = (p.tier ?? AMONG) + 1;
    this.flies?.el.remove();
    this.flies = { el: c, q, pic: d.pic, t0: this.world.last, from: [p.x + d.from[0] * this.u, p.y - d.from[1] * this.u] };
    this.world.sounds.effect('whoosh', { by: p, x: p.x, loud: 0.4 });
  }
  /* on its way into somebody's mouth */
  flying() {
    const f = this.flies,
      w = this.world;
    if (!f) return;
    const t = (w.last - f.t0) / 720,
      { q, pic, from } = f,
      to = mouth(q);
    w.stirred = now();
    if (t < 1 && this.sat.has(q)) {
      const x = lerp(from[0], to[0], t),
        y = lerp(from[1], to[1], t) - 4 * t * (1 - t) * 34 * this.u;
      f.el.style.transform = `translate(${crisp(x - (pic.w / 2) * this.u)}px,${crisp(y - (pic.h / 2) * this.u)}px)`;
      return;
    }
    f.el.remove();
    this.flies = null;
    if (!this.sat.has(q) || q.busy !== 'nest') return;
    w.sounds.effect('gulp', { by: q, x: q.x, loud: 0.6 });
    q.go(async () => {
      await q.act('thanks');
      q.loop(q.pick('quiet'));
      await q.wait(1500);
    }, 'nest');
  }
  /* ---- building it, and taking it apart ---- */
  /* He builds it where he stands, or as near as there is room. False when it can't stay there. What he plays draws the nest itself;
     the moment he sits in it, it becomes this one */
  async build(p) {
    const w = this.world,
      d = defOf(p),
      s = p.ground;
    if (this.on || !w.spots.room(this) || w.still || p.roof || !this.fits(p)) return false;
    let x = this.room(p.room(p.x), s, d);
    if (w.covers(p, x, s)) x = this.room(w.clear(p, s, x) ?? x, s, d);
    if (!d.build) return this.bring(p, x);
    if (Math.abs(x - p.x) > 4) await p.walk(x);
    if (this.on || !w.spots.room(this)) return false;
    const into = p.pack.intro(d.build);
    p.seen(d.build);
    p.player.play(d.build, { dir: p.dir, cycles: 0 });
    await p.each(() => {
      if (p.player.id !== d.build) return true;
      if (p.player.f < into) return false;
      this.lay(p, d.rim, p.x);
      this.sits(p);
      this.swap(p, true);
      return true;
    });
    return true;
  }
  /* One that he doesn't build with his own hands: he stands beside where it will be, and it comes. When something calls him away
     meanwhile it comes all the same, and waits for him */
  async bring(p, x) {
    const w = this.world,
      d = defOf(p);
    let from = this.beside(p, x, d);
    if (from === undefined && d.side) {
      /* he has to stand at that end of it: then it lies a little further away from the edge */
      const [a, b] = p.range(),
        far = d.ends[d.side < 0 ? 0 : 1] * this.u + p.half + 2 * this.u;
      x = this.room(d.side < 0 ? a + far : b - far, p.ground, d);
      from = this.beside(p, x, d);
    }
    if (from === undefined) return false;
    await p.walk(from);
    if (this.on || !w.spots.room(this)) return false;
    p.dir = x > p.x ? 1 : -1;
    /* whoever stands there makes room first */
    Object.assign(this, { owner: p, x, key: p.ground.key });
    this.makeRoom(p.ground);
    const stands = q => q !== p && !q.gone && q.key === this.key && Math.abs(q.x - x) < this.end(q.x - x) + q.half * 0.8;
    for (let n = 0; n < 25 && w.pets.some(q => q.busy === 'moment' && stands(q)); n++) await p.wait(100);
    if (this.on || !w.spots.room(this)) return false;
    this.lay(p, 1, x);
    this.goes('in', p);
    await this.watches(p, 'in');
    await p.wait(300);
    await this.enter(p);
    return true;
  }
  /* where he stands while it comes and goes, as near as he can be */
  beside(p, x = this.x, d = this.def) {
    const [a, b] = p.range(),
      at = k => x + k * (d.ends[k < 0 ? 0 : 1] * this.u + p.half + 2 * this.u),
      l = d.side ? [d.side] : [p.x < x ? -1 : 1, p.x < x ? 1 : -1];
    return l.map(at).find(v => v >= a && v <= b);
  }
  goes(k, p) {
    const d = this.def;
    this.going = { k, t0: this.world.last, heard: 0, ...d.with?.(p, (p.x - this.x) / this.u, () => p.player.opts.brings) };
    this.show();
    this.put();
  }
  async watches(p, k) {
    const { id, dir = p.dir, ...o } = this.def.calls(p, k);
    p.dir = dir; // some work with their back to it
    p.player.play(id, { dir, cycles: 0, ...o, brings: true });
    await p.each(() => !this.going);
  }
  /* everybody gets out, and it goes back where it came from */
  async fold(p) {
    if (this.going) return;
    for (const q of [...this.sat.keys()])
      if (q !== p) {
        if (this.seat(q).beside) this.leaves(q);
        else q.go(() => this.out(q), 'act');
      }
    let to = this.beside(p);
    if (this.def.walks && to !== undefined && this.sat.delete(p)) {
      p.perch = 0;
      this.empty(); // on his feet, straight to where he packs up
    } else await this.out(p);
    to = this.beside(p); // where he came out, somebody may stand on the other side
    if (to === undefined) return this.fade();
    if (p.key !== this.key) await p.jump(this.surface, to);
    await p.walk(to);
    for (let n = 0; this.on && (this.sat.size || this.hops.length) && n < 30; n++) await p.wait(100);
    if (!this.on || this.held || this.falls) return;
    p.dir = this.x > p.x ? 1 : -1;
    this.goes('out', p);
    await this.watches(p, 'out');
  }
  /* sitting in it: he gets up and it goes back under his wing, the way it came */
  async packUp(p) {
    const { build } = this.def;
    if (!build) return this.fold(p);
    p.loop(build, { at: p.pack.intro(build), laid: true });
    await p.wait(500);
    await p.each(() => {
      this.clear();
      p.player.opts = { ...p.player.opts, laid: false };
      p.player.finish(1);
      p.player.step(now());
      return true;
    });
    if (p.player.done) await p._(new Promise(ok => (p.player.done = ok)));
  }
  /* from beside it. Whoever sits in it comes down with it */
  async takeApart(p) {
    if (!this.on) return false;
    if (this.sitter === p || !this.def.build) {
      await this.packUp(p);
      return true;
    }
    const d = this.def,
      far = d.gap * this.u,
      s = this.surface;
    if (p.key !== this.key) await p.jump(s, this.x + far * 2);
    const [a, b] = p.range(),
      side = [p.x < this.x ? -1 : 1, p.x < this.x ? 1 : -1].find(k => this.x + k * far >= a && this.x + k * far <= b);
    if (!side) return this.fade();
    const { x } = this;
    await p.walk(x + side * far);
    if (!this.on || this.held || this.falls || this.key !== p.key || this.x !== x) return false; // it isn't there any more
    p.x = this.x + side * far;
    p.dir = -side;
    p.seen(d.apart);
    const done = p.player.play(d.apart, { dir: p.dir, laid: true });
    await p.each(() => {
      const f = Math.max(0, p.player.f);
      if (!this.on || p.player.id !== d.apart) return true;
      if (f < d.flat) {
        this.high = Math.max(3, Math.round(d.torn(f)));
        if (this.sitter) this.sitter.perch = this.lift(this.sitter);
        this.show();
        return false;
      }
      this.clear();
      this.swap(p, false);
      return true;
    });
    await p._(done);
    return true;
  }
  /* He is taken away in the middle of building it, or of taking it apart: what there is of it stays where it is. hard: he doesn't
     even get to put the twigs away */
  dropped(p, hard) {
    const d = p.pack.spot,
      q = p.player;
    if (
      !d?.build ||
      this.on ||
      !this.world.spots.room(this) ||
      q.opts.laid ||
      this.world.still ||
      p.roof ||
      p.air ||
      (q.id === d.build ? !hard : q.id !== d.apart)
    )
      return;
    const f = q.opts.undo ? q.length - 1 - q.f : q.f,
      loop = p.pack.total(q.id, 2) - p.pack.total(q.id, 1),
      into = p.pack.intro(q.id),
      at = f < into || !(loop > 0) ? f : f < q.length - p.pack.outro(q.id) ? into : p.pack.total(q.id) - (q.length - f),
      left = d.left(q.id, at);
    if (left) this.lay(p, left.high, p.x + p.dir * left.ahead * p.cell);
  }
  /* ---- by itself, asked a few times a second. True: he has something to do ---- */
  thinks(p, t) {
    if (!this.on || this.held || this.falls || this.going) return false;
    const w = this.world,
      { odds } = w,
      mine = p === this.owner,
      idle = !p.busy && p.status === 'idle';
    if (mine && this.wish) {
      const { fn, soon, till } = this.wish;
      if (w.last > till) this.wish = null;
      else if (w.free(p, soon) && !this.busy) {
        this.call(fn, soon);
        return true;
      }
    }
    if (this.sat.has(p)) {
      if (idle) {
        this.sit(p);
        return true;
      }
      if (!['nest', 'sleep'].includes(p.busy) || w.still) return false;
      if (t - (this.checked || 0) > 1500) {
        this.checked = t;
        /* a button turned up behind it: that is no place for a nest */
        this.hides = !this.placed && mine && w.covers(p, this.x, p.ground) ? (this.hides || 0) + 1 : 0;
        if (this.hides > 1) {
          this.hides = 0;
          p.go(() => (mine ? this.packUp(p) : this.out(p)), 'nest');
          return true;
        }
      }
      if (p.busy === 'sleep') return true;
      const { sleep } = w.settings;
      if (sleep && t - w.touched > sleep * 60000) {
        if (mine && this.def.flicks && !w.calm())
          p.go(async () => {
            await this.flicks(p);
            p.sleep();
          }, 'nest');
        else p.sleep();
        return true;
      }
      if (w.calm()) return true;
      /* an easter egg or something with the others: that is worth getting up for */
      const big = p === w.pets[0] && (odds.due('egg') || odds.due('fresh') || (w.pets.length > 1 && odds.due('scene')));
      if (odds.t > this.sat.get(p).till || big)
        p.go(() => (mine && (odds.t > this.old || Math.random() < NEST.packs) ? this.packUp(p) : this.out(p)), 'nest');
      return true;
    }
    if (!idle || p.roof || w.calm() || w.still || this.hops.length || w.together.hush?.open || w.together.show(p)) return false;
    if (mine) {
      if (!this.reached(p)) return false;
      if (this.sitter && this.def.tools) {
        if (odds.t < this.notice) return false;
        this.notice = odds.t + 15;
        w.together.prank('squatter', p);
        return !!p.busy;
      }
      const hides =
        !this.placed && t - (this.checked || 0) > 3000 && ((this.checked = t), !!w.control(this.x, this.y - 6 * this.u));
      if (odds.t < this.back && !hides) return false;
      p.go(async () => {
        if (hides || odds.t > this.old || Math.random() < NEST.undoes) await this.takeApart(p);
        else await this.enter(p);
      }, 'nest');
      return true;
    }
    const { tease } = this.def;
    if (
      tease?.by === p.id &&
      p.key === this.key &&
      !this.busy &&
      !this.sat.has(p) &&
      odds.t > (this.teased ?? 0) &&
      tease.when({ mood: this.mood, dark: !!this.owner.asleep && this.sat.has(this.owner) && this.mood !== 'lit' })
    ) {
      this.teased = odds.t + some(NEST.teases) * 60;
      if (this.teases(p)) return true;
    }
    /* warm, soft, and nobody in it */
    if (p.key !== this.key || odds.t < this.guest || this.free(p) < 0 || (this.def.build && this.high < this.def.rim))
      return false;
    this.guest = odds.t + some(NEST.empty) * 60;
    if (w.settings.wander === 'none' || w.covers(p, this.x, p.ground)) return false;
    p.go(() => this.enter(p), 'nest');
    return true;
  }
  /* he comes down on top of it: then he sits in it */
  under(p) {
    return (
      this.on &&
      !this.held &&
      !this.falls &&
      !this.going &&
      !this.sitter &&
      this.free(p) >= 0 &&
      !this.def.seats[this.free(p)].beside &&
      !this.world.still &&
      p.on === this.key &&
      !p.roof &&
      Math.abs(p.x - this.x) < this.end(p.x - this.x) * 1.2
    );
  }
  async caught(p) {
    this.hops.push({ p, into: true, inside: false, t0: now() });
    await p.jump(this.surface, this.x, { high: (this.def.hop - 2) * this.u, seat: this.lift(p) });
  }
}

const defs = new WeakMap();
/* what somebody's thing is like: what is in his pack, and what all of its kind have */
export function defOf(p) {
  const { spot } = p.pack;
  if (!spot) return null;
  let d = defs.get(spot);
  if (!d) defs.set(spot, (d = { ...PLAIN, ...KINDS[spot.kind], ...spot }));
  return d;
}

/* All of them on one page */
export class Spots {
  constructor(world) {
    this.world = world;
    this.list = new Map(); // whose it is by id, and that is there from the first time he builds one
  }
  /* those that lie there */
  get all() {
    return [...this.list.values()].filter(n => n.on);
  }
  /* is there room on the page for one more? */
  room(n) {
    return this.all.filter(q => q !== n).length < MOST;
  }
  /* his own, whether it lies there or not */
  of(p) {
    let n = this.list.get(p.id);
    if (!n) this.list.set(p.id, (n = new Spot(this.world)));
    return n;
  }
  /* the one he sits in, or beside */
  under(p) {
    return this.all.find(n => n.has(p));
  }
  /* the one somebody drives others out of */
  get fought() {
    return this.all.find(n => n.def.tools);
  }
  /* he comes to sit in it at the end of a jump */
  sits(p) {
    const l = this.all.filter(n => n.key === p.on);
    (l.find(n => n.hops.some(h => h.p === p)) || l.sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0])?.sits(p);
  }
  /* he starts something else: does he get out of it for that? */
  async parts(p, busy) {
    const n = this.under(p);
    if (n?.parts(p, busy)) await n.out(p);
  }
  async out(p, side) {
    await this.under(p)?.out(p, side);
  }
  dropped(p, hard) {
    if (p.pack.spot?.build) this.of(p).dropped(p, hard);
  }
  rests(p) {
    return !!this.under(p)?.rests(p);
  }
  /* what he lands on when you let go of him */
  catches(p) {
    return this.all.find(n => n.under(p));
  }
  thinks(p, t) {
    const l = this.all,
      rank = n => (n.has(p) ? 0 : n.owner === p ? 1 : 2);
    return l.sort((a, b) => rank(a) - rank(b)).some(n => n.thinks(p, t));
  }
  crowds(p, x, s) {
    return this.all.some(n => n.crowds(p, x, s));
  }
  /* how much of that place they take */
  taken(key) {
    return this.all.filter(n => n.key === key && !n.sitter).reduce((sum, n) => sum + (n.wide() - 10 * n.u) * 0.85, 0);
  }
  slide(key, to) {
    for (const n of this.all) n.slide(key, to);
  }
  yield(at, x, y) {
    for (const n of this.all) n.yield(at, x, y);
  }
  ride() {
    for (const n of this.all) n.ride();
  }
  step(dt) {
    for (const n of this.all) n.step(dt);
  }
  /* does any of them move? */
  get moving() {
    return this.all.some(n => n.hops.length || n.alt > 0 || n.held || n.falls || n.going);
  }
}
