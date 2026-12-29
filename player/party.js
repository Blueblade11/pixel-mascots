/* A birthday. When one is due is in birthday.js; this is what they make of it. After the first month it is a cupcake: it fetches that by
   itself, blows out the candle and eats it. Every year the others roll in the cake it has all to itself on a trolley and sing, it
   blows out the candles, and in the present is a hat to wear. The candle being out is what counts: a party that is broken off
   before that is held another time. */
import { MID, REST, cake, gift, trolley, wick } from './cakes.js';
import { ink } from './bakery.js';
import { HATS } from './birthday.js';
import { hat } from './cake-hat.js';
import { lend, mouth, wayOf } from './hands.js';
import { serve } from './kitchen.js';
import { hatPic, facing, note, teller, without } from './plays.js';
import { clamp, one, putOn } from './rules.js';
import { Scene } from './scene.js';
import { ease, hill, lerp, now } from './util.js';
import { unpack } from './unpack.js';

const FIRST = 60000, // ms the page is open before anything begins
  AGAIN = 4 * 60000, // and between two of them, also after one that was broken off
  THERE = 5 * 60000, // you did something no longer ago than this: nobody has a party you don't see
  LONGEST = 120000,
  ALL = 4, // so many on the same day have one together, with the cake for everybody
  FAR = 520, // drawn pixels. From further away than this nobody rolls it in, it comes up from behind the edge
  KNOB = 'trolley',
  BOX = 'birthday present',
  CUP = 'birthday cupcake',
  COLOURS = ['#ff5f6d', '#ffd45e', '#5fd0c0', '#c39bff', '#7fd46a', '#6cc4ec'],
  SMOKE = ['#e9e6ee', '#cfc8d4'];
const G = '#ffc83a',
  D = '#8a4a1c',
  GRIP = { w: 4, h: 4, px: [D, D, D, D, D, G, G, D, D, G, G, D, D, D, D, D] }; // the end of the handle, in the hand of who pushes
const rnd = (a, b) => a + Math.random() * (b - a);
const mirror = ({ w, h, px }) => ({ w, h, px: px.map((_, i) => px[i - 2 * (i % w) + w - 1]) });

export class Party {
  /* box: what the store has for it: { due(id), held(id, step), wear(id, hat), hush() } */
  constructor(world, box) {
    Object.assign(this, { world, box, next: 0, tried: '' });
  }
  /* who has one to hold now */
  due() {
    return this.world.pets.map(p => ({ p, ...this.box.due(p.id) })).filter(x => x.step);
  }
  think(t) {
    const w = this.world;
    if (!this.box || w.empty || t - w.born < FIRST || t < this.next) return;
    this.next = t + 2000;
    if (t - w.touched > THERE || w.calm() || this.box.hush() || w.state.waiting) return;
    if (w.pets.some(p => p.scene || p.held || p.air)) return;
    const l = this.due().filter(x => w.free(x.p) && x.p.pack.moves.walk);
    if (!l.length) return;
    this.next = t + AGAIN;
    const cakes = l.filter(x => x.years);
    if (cakes.length) this.hold(cakes.length < ALL ? cakes.slice(0, 1) : cakes);
    else this.small(l[0]);
  }
  /* The candle is out */
  held(x) {
    x.hat = this.box.held(x.p.id, x.step);
    x.done = true;
  }
  /* what it gets, without all that. For who wants nothing to move */
  quietly(x) {
    const w = this.world;
    this.held(x);
    if (x.hat) this.box.wear(x.p.id, x.hat);
    this.tell(x);
  }
  tell({ p, years }) {
    const w = this.world;
    w.news(p, years ? w.t(years > 1 ? 'birthdayYears' : 'birthdayYear', { n: years }) : w.t('birthdayMonth'), 'looks');
  }
  run(p, play, name, kids) {
    p.go(async () => {
      await p.down();
      p.cast = p;
      const s = (p.scene = new Scene(p));
      s.name = name;
      s.risks.push(() => kids.filter(x => x.done).forEach(x => this.tell(x))); // also when it was broken off after that
      await s._(Promise.race([play(s), s.wait(LONGEST)]));
      s.close();
      if (p.scene === s) p.scene = null;
      await p.settle();
    }, 'group');
  }
  /* ---- the candles ---- */
  /* They flicker. pic(flame) gives the picture for 1, 2 and 0. Gives what puts them out */
  burn(s, pic) {
    let lit = true;
    s.every(170, () => lit && pic(Math.random() < 0.5 ? 1 : 2));
    return () => {
      lit = false;
      pic(0);
    };
  }
  /* a deep breath, and out with it. at(): where the candles are, on the screen */
  async blow(s, p, at, tell) {
    const { u } = s,
      from = p.x,
      [x] = at()[0],
      d = Math.sign(x - p.x) || 1;
    await tell(p, async q => {
      q.dir = d;
      q.loop(q.pick('quiet'));
      await q.over(520, k => {
        q.x = from - d * 4 * u * ease(k);
        q.size = 1 + 0.06 * ease(k);
      });
      await q.wait(160);
      q.loop(q.pick('sing'));
      s.sound('whoosh', { by: q, x: q.x, loud: 0.8, pitch: 1.3 });
      for (let i = 0; i < 16; i++) {
        const [a, b] = mouth(q),
          [x1, y1] = one(at());
        s.bit(a, b, {
          color: one(['#ffffff', '#e8f4ff', '#cfe6f7']),
          size: one([1, 2, 2, 3]) * u,
          delay: i * 26,
          ms: rnd(260, 380),
          to: [
            [(x1 - a) * 0.6, (y1 - b) * 0.6 + rnd(-4, 4) * u, 0.9],
            [x1 - a + d * rnd(2, 16) * u, y1 - b + rnd(-5, 5) * u, 0],
          ],
        });
      }
      await q.over(420, k => {
        q.x = from + d * (9 * ease(Math.min(1, k * 1.6)) - 4) * u;
        q.size = 1.06 - 0.06 * k;
      });
      q.size = 1;
    });
  }
  smoke(s, at) {
    const { u } = s;
    for (const [x, y] of at())
      for (let i = 0; i < 7; i++)
        s.bit(x, y, {
          color: one(SMOKE),
          size: one([2, 2, 3]) * u,
          delay: i * 90,
          ms: rnd(900, 1300),
          to: [
            [rnd(-3, 3) * u, -10 * u, 0.9],
            [rnd(-7, 7) * u, -24 * u, 0.5],
            [rnd(-10, 10) * u, -34 * u, 0],
          ],
        });
  }
  /* ---- a month: a cupcake ---- */
  small(x) {
    if (this.world.still) return this.quietly(x);
    this.run(x.p, s => this.cupcake(s, x), 'cupcake', [x]);
  }
  async cupcake(s, x) {
    const { p } = x,
      { u } = s,
      w = this.world,
      pics = [0, 1, 2].map(k => cake('cup', k)),
      thing = { id: CUP, pic: pics[1], name: '', keeper: { open() {}, toss() {} } },
      able = p.pack.hands && p.pack.moves.carry;
    let step = 1;
    const flick = setInterval(() => able && lend(p.pack, CUP, pics[(step = 3 - step)]), 170),
      off = () => {
        clearInterval(flick);
        for (const t of [...w.things.kept]) if (t.thing === thing) w.things.lift(t);
      };
    s.risks.push(off);
    if (able) lend(p.pack, CUP, pics[1]);
    await s._(p.bring(thing, able ? CUP : ''));
    const lies = [...w.things.kept].find(t => t.thing === thing);
    if (!lies) return;
    const at = lies.x,
      base = s.ground.y + u;
    off();
    const c = s.prop(pics[1], at, base + 3 * u, '', { of: p, behind: true }),
      lights = () => pics[1].lights.map(([a, b]) => [at + (a - 38) * u, base - (80 - b) * u]),
      out = this.burn(s, k => c.show(pics[k].px));
    s.shot([p], c);
    p.dir = Math.sign(at - p.x) || p.dir;
    s.set(p.pick('quiet'));
    await s.wait(900);
    s.says(p, one(['One month already!', 'Make a wish …']), 1700);
    await s.play(p.pick('nod'));
    s.best([p], c);
    await this.blow(s, p, lights, teller(s, []));
    out();
    this.held(x);
    this.smoke(s, lights);
    await s.wait(300);
    await s.play(p.pick('happy') || p.pick('party'), { cycles: 1 });
    /* the candle goes behind its back, where it keeps things, and the rest is for eating */
    p.dir = Math.sign(at - p.x) || p.dir;
    s.set(p.pick('quiet'));
    c.show(cake('cup', -1).px);
    const stick = s.prop(wick(), ...lights()[0]);
    s.sound('pop', { x: at, loud: 0.4 });
    const [a, b] = lights()[0];
    await s.carry(620, k => {
      const e = ease(k);
      stick.at(lerp(a, p.x, e), lerp(b + 9 * u, p.y - p.pack.body.h * p.cell * 0.3, e) - 22 * u * hill(k));
      if (k > 0.6) stick.el.classList.add('pxm-back');
    });
    s.endShot();
    stick.away(0);
    c.away(0);
    await this.eats(s, p, at);
  }
  async eats(s, p, at) {
    const w = this.world,
      food = { id: 'birthday-cupcake', name: '', price: 0 },
      gone = serve(p.pack, food, trimmed(cake('cup', -1)));
    s.risks.push(gone);
    const meal = w.things.drop(p, food, { x: at, meal: true, flip: false });
    await s._(p.eat(meal));
    delete p.own.n['feed:' + food.id];
    if (p.has('full')) await s.play(p.pick('full'));
  }
  /* ---- a year: the party ---- */
  hold(kids) {
    if (this.world.still) return kids.forEach(x => this.quietly(x));
    this.run(kids[0].p, s => this.feast(s, kids), 'birthday', kids);
  }
  async feast(s, kids) {
    const w = this.world,
      me = s.pet,
      { u } = s;
    await w.together.land(s);
    const l = s.invite(true),
      tell = teller(s, l),
      guests = l.map(g => g.pet),
      treats = kids.filter(x => x.p === me || guests.includes(x.p)),
      stars = treats.map(x => x.p),
      /* Who pushes it, who brings the present, and from which side the cake comes: somebody who only ever holds things to his
         right can push it to the right, or bring something from the left */
      can = guests.filter(q => q.pack.hands && q.pack.moves.carry).sort((a, b) => stars.includes(a) - stars.includes(b)),
      fits = (q, d) => q.pack.turn !== 'dir' || d > 0,
      cast = way => {
        const by = can.find(q => fits(q, way)),
          box = can.find(q => q !== by && fits(q, -way));
        return { way, by, box, good: !!by * 2 + !!box + w.exits(me.ground, -way) * 1.5 };
      };
    const near = me.x - me.ground.x0 < me.ground.x1 - me.x ? 1 : -1,
      { way, ...best } = [cast(near), cast(-near)].reduce((a, b) => (b.good > a.good ? b : a)),
      /* where it is too narrow for that the little ones do it, who need no room */
      short = (by, box) => {
        const need = me.half * 2 + ((by ? by.half * 2.15 + 84 * u : 99 * u) + (box ? box.half * 2.15 + 35 * u : 37 * u));
        const g = w.together.stage(me, need);
        return need > g.x1 - g.x0;
      },
      by = short(best.by) ? null : best.by,
      box = short(by, best.box) ? null : best.box;
    /* ---- where everybody stands, counted from the birthday child, on in the way the trolley comes ---- */
    const wide = q => q.half * 1.15,
      reach = by && this.gripOf(by, way),
      off = by ? Math.max(Math.abs(reach(0)[0]) + 37, by.half / u + 37) * u : 44 * u, // the pusher behind the trolley
      cart = -(me.half + 41 * u),
      gap = me.half + 21 * u, // the present in front of it
      laid = box && this.laid(box, -way),
      spots = new Map([[me, 0]]);
    if (by) spots.set(by, cart - off);
    if (box) spots.set(box, gap + laid);
    let back = cart - (by ? off + wide(by) + 10 * u : 58 * u), // and its tail
      front = box ? gap + laid + wide(box) : gap + 16 * u;
    const core = [back, front]; // what has to be seen
    for (const q of guests.filter(q => !spots.has(q)).sort((a, b) => stars.includes(b) - stars.includes(a))) {
      if (front <= -back) {
        spots.set(q, front + wide(q));
        front += 2 * wide(q);
      } else {
        spots.set(q, back - wide(q));
        back -= 2 * wide(q);
      }
    }
    const g = w.together.stage(me, front - back),
      [x0, x1] = [g.x0, g.x1],
      [b, f] = front - back > x1 - x0 ? core : [back, front],
      lo = way > 0 ? -b : f, // how much room it needs on the left
      hi = way > 0 ? f : -b,
      mid = lo + hi > x1 - x0 ? x0 + ((x1 - x0) * lo) / (lo + hi) : clamp(me.x, x0 + lo, x1 - hi),
      spot = q => clamp(mid + way * spots.get(q), x0 + q.half, Math.max(x0 + q.half, x1 - q.half)),
      base = () => s.ground.y + u;
    let T = mid + way * cart; // the middle of the trolley
    s.star = me; // in front of everybody where it is too narrow for all
    s.eyes = () => T;
    const faces = q => {
      q.dir = Math.sign(T - q.x) || q.dir;
      q.looks = () => (s.open ? { x: T, y: base() - 45 * u } : null);
    };
    /* ---- somebody has something in mind ---- */
    const goes = async q => {
      if (q.key !== g.key) await q.jump(g, spot(q));
    };
    const leaves = async (q, side) => {
      await goes(q);
      const start = mid + side * Math.min(FAR * u, Math.max(front, -back)),
        open = w.exits(g, side) && Math.abs((side > 0 ? x1 : x0) - mid) < FAR * u;
      if (open) {
        await q.away();
        q.side = side;
        const to = q.past(side);
        await q.stride(to, q.hurry(Math.abs(to - q.x), q.pack.moves.run || q.pack.moves.walk));
        q.gone = true;
        q.side = 0;
        q.sink = 1;
      } else {
        await q.walk(clamp(start, ...q.range()), 'run');
        await q.duck(true);
      }
      return open;
    };
    const waits = [];
    for (const q of [me, ...guests]) {
      if (q === by || q === box) continue;
      waits.push(
        tell(q, async p => {
          await goes(p);
          await p.walk(spot(p), 'walk');
          p.dir = Math.sign(mid - p.x) || way * -1;
          p.loop(p.idle());
        }),
      );
    }
    let open = false;
    if (by) waits.push(tell(by, async q => (open = await leaves(q, -way))));
    if (box) waits.push(tell(box, q => leaves(q, way)));
    await s.all(waits);
    if (!by) open = w.exits(g, -way) && Math.abs((way > 0 ? x0 : x1) - mid) < FAR * u;
    await s.wait(700);
    /* ---- here it comes ---- */
    const id = treats.length < ALL ? me.id : 'shared',
      pics = [0, 1, 2].map(k => cake(id, k, treats[0].years)),
      foot = id === 'noodle' ? 1 : 0,
      carts = new Map(),
      shape = hand => {
        const key = hand.join();
        if (!carts.has(key)) carts.set(key, way > 0 ? trolley(foot, hand) : mirror(trolley(foot, hand)));
        return carts.get(key);
      };
    let hand = [-46, 14],
      low = 0;
    const layer = by || me,
      car = s.prop(shape(hand), -999, -999, '', { of: layer, behind: true }),
      top = s.prop(pics[1], -999, -999, '', { of: layer, behind: true }),
      put = () => {
        const cut = (e, k) => (e.style.clipPath = k > 0 ? `inset(0 0 ${k}px)` : '');
        car.at(T - way * (MID - 48) * u, base() + low);
        cut(car.el, low);
        top.at(T, base() + low - (REST - 3) * u);
        cut(top.el, low - (REST - 3) * u);
      },
      lights = () => pics[1].lights.map(([a, b]) => [T + (a - 38) * u, base() - (REST - 3 + 84 - b) * u]),
      out = this.burn(s, k => top.show(pics[k].px));
    /* the little ones push it when there is nobody else, and take it away again */
    const pushers = d =>
      [0, 1].map(i => {
        const k = s.little({ x: T });
        k.behind = d * (40 + i * 13) * u;
        k.x += k.behind;
        k.dir = -d;
        return k;
      });
    /* they come to a trolley that is standing there already */
    const help = async d => {
      const l = pushers(d);
      await s._(Promise.all(l.map(k => k.rise(d))));
      for (const k of l) k.dir = -d;
      return l;
    };
    let there = false,
      here = false, // on its way: nobody sees it before that
      crew = by ? [] : pushers(-way);
    for (const k of crew) k.sink = 0;
    const stop = mid + way * cart;
    s.tick(() => {
      if (here && (low || !there)) put();
      for (const k of crew) {
        k.x = T + k.behind;
        k.side = open ? -way : 0;
        k.lift = -low;
      }
      return true;
    });
    s.sound('snailbell', { x: stop, loud: 0.6 });
    const rolls = by
      ? tell(
          by,
          async q => {
            const m = q.pack.moves.carry,
              name = lend(q.pack, KNOB, GRIP, true),
              follow = () => {
                if (there) return false;
                const f = Math.max(0, Math.floor(q.player.f)) % q.pack.total(m.id),
                  [a, b] = reach(q.player.id === m.id ? f : 0);
                hand = [Math.round(Math.abs(a) - off / u), Math.round(b) + 1];
                T = q.x + way * off;
                here = true;
                car.show(shape(hand).px);
                put();
                return true;
              };
            q.item = name;
            q.dir = way;
            q.x = open ? (way > 0 ? x0 : x1) - way * (off + 44 * u) : clamp(mid - way * Math.min(FAR * u, -back), ...q.range());
            q.gone = false;
            q.sink = 0;
            q.player.forget();
            q.loop(m.id, { item: name });
            if (open) q.side = -way;
            else {
              low = 90 * u;
              q.sink = 1;
            }
            s.tick(follow);
            if (!open) {
              const from = low;
              await q.over(700, k => {
                low = from * (1 - ease(k));
                q.sink = 1 - ease(k);
              });
              low = 0;
            }
            await q.stride(spot(q), q.hurry(Math.abs(spot(q) - q.x), m));
            q.side = 0;
            q.item = null;
            q.dir = way;
            there = true;
            q.loop(q.idle());
          },
          20000,
        )
      : (async () => {
          const from = open ? (way > 0 ? x0 : x1) - way * 46 * u : mid + way * (cart - 90 * u);
          T = from;
          low = open ? 0 : 90 * u;
          here = true;
          for (const k of crew) k.set('walking');
          await s.carry(clamp((Math.abs(stop - from) / (60 * u)) * 1000, 1500, 6000), k => {
            T = lerp(from, stop, k);
            low = open ? 0 : 90 * u * (1 - ease(Math.min(1, k * 2.5)));
          });
          there = true;
          for (const k of crew) k.set('happy');
        })();
    /* who sees it coming can hardly wait */
    s.wait(900).then(() => {
      for (const q of [me, ...guests])
        if (q !== by && q !== box)
          tell(q, async p => {
            await p.wait(Math.random() * 500);
            faces(p);
            p.loop(p.pick('quiet'));
          });
    });
    /* and the present, from the other side */
    let gave = null;
    const pack = gift(),
      brings = box
        ? tell(
            box,
            async q => {
              const name = lend(q.pack, BOX, pack);
              await q.wait(600);
              q.item = name;
              q.dir = -way;
              const fromSide = w.exits(g, way) && Math.abs((way > 0 ? x1 : x0) - mid) < FAR * u;
              q.gone = false;
              q.player.forget();
              q.loop(q.pack.moves.carry.id, { item: name });
              if (fromSide) {
                q.side = way;
                q.x = q.past(way);
                q.sink = 0;
              } else await q.rise(true);
              await q.stride(spot(q), q.hurry(Math.abs(spot(q) - q.x), q.pack.moves.carry));
              q.side = 0;
              q.item = null;
              q.dir = -way;
              await q.act('give', { item: name, dir: q.dir });
              gave = s.prop(pack, q.x - way * laid, base());
              q.loop(q.idle());
              faces(q);
            },
            20000,
          )
        : this.lugs(s, pack, mid + way * gap, way, x => (gave = x));
    await s.all([rolls, brings]);
    /* whoever had it was called away: the little ones take over */
    if (!gave) await this.lugs(s, pack, mid + way * gap, way, x => (gave = x));
    if (by && Math.abs(T - stop) > 3 * u) {
      there = false;
      low = 0;
      crew = await help(-way);
      for (const k of crew) k.set('walking');
      const from = T;
      await s.carry(clamp((Math.abs(stop - from) / (60 * u)) * 1000, 400, 6000), k => (T = lerp(from, stop, k)));
      for (const k of crew) k.set('happy');
    }
    there = true;
    /* ---- they sing ---- */
    for (const q of [me, ...guests]) tell(q, async p => void faces(p));
    await s.wait(500);
    s.shot(stars, car, top);
    const names = stars.length > 2 ? '' : stars.map(q => q.name).join(' & '),
      tune = s.music('birthday', { loud: 0.6 });
    s.each(l, p => p.loop(p.pick(stars.includes(p) ? 'happy' : 'sing')));
    tell(me, async p => p.loop(p.pick('quiet')));
    for (const k of crew) k.set('happy');
    s.every(
      420,
      () => singing && note(s, one(guests.length ? guests.filter(q => !stars.includes(q) || stars.length > 1) : [me])),
    );
    let singing = true;
    s.says(
      guests.length ? by || guests[0] : { x: crew[0]?.x ?? T, y: base() - 22 * u },
      w.line(names ? 'Happy birthday, $!' : 'Happy birthday!').replace('$', names),
      3600,
      { loud: 0.4 },
    );
    await s.wait(guests.length ? 7600 : 5200);
    singing = false;
    s.each(l, async p => {
      p.loop(p.pick('quiet'));
      faces(p);
    });
    await s.wait(500);
    /* ---- and out ---- */
    s.best(stars, car, top);
    await s.all(stars.map(p => this.blow(s, p, lights, tell)));
    out();
    tune.stop();
    for (const x of treats) this.held(x);
    this.smoke(s, lights);
    s.sound('tada', { x: me.x, loud: 0.7 });
    s.each(l, p => p.loop(p.pick('party')));
    s.set(me.pick('party'));
    s.burst(me.x, me.y - me.high - 20 * u, COLOURS, 26, 90, 2 * u);
    await s.wait(1900);
    /* ---- what is in the box ---- */
    s.each(l, async p => {
      p.loop(p.pick('quiet'));
      p.dir = Math.sign(gave.where() - p.x) || p.dir;
      p.looks = () => (s.open ? { x: gave.where(), y: base() - 14 * u } : null);
    });
    await tell(me, async p => {
      p.looks = null;
      const to = gave.where() - way * (p.half + 13 * u);
      if (Math.abs(to - p.x) > 4) await p.walk(to, 'walk');
      p.dir = way;
    });
    const t = { thing: { pic: pack }, x: gave.where(), flip: false, live: true, el: gave.el };
    await unpack(
      s,
      t,
      () => {},
      async from => {
        s.sound('twinkle', { x: from.x, loud: 0.6 });
        for (const x of treats) if (x.hat) await this.crowned(s, x, from, tell);
      },
    );
    /* ---- and everybody dances ---- */
    await this.dance(s, l, crew, tell);
    s.endShot();
    /* the little ones take it away. The candle is out, nobody holds the handle any more */
    for (const q of [me, ...guests]) tell(q, async p => void (p.looks = null));
    if (!crew.length) crew = await help(way);
    else {
      /* round it to the other side */
      const was = crew.map(k => k.behind);
      for (const k of crew) k.dir = way;
      for (const k of crew) k.set('walking');
      await s.carry(1500, e => crew.forEach((k, i) => (k.behind = lerp(was[i], way * (40 + i * 13) * u, e))));
    }
    for (const k of crew) {
      k.dir = -way;
      k.pushes = true;
    }
    const from = T,
      exit = w.exits(g, -way) && Math.abs((way > 0 ? x0 : x1) - T) < FAR * u,
      end = exit ? (way > 0 ? x0 : x1) - way * 110 * u : T - way * 24 * u;
    open = exit;
    there = false;
    if (by) tell(by, p => p.walk(clamp(mid + way * (cart - off), ...p.range()), 'walk'));
    for (const k of crew) k.set('walking');
    await s.carry(clamp((Math.abs(end - from) / (75 * u)) * 1000, 1400, 6000), k => {
      T = lerp(from, end, k * (0.4 + 0.6 * k));
      if (!exit) low = 90 * u * ease(clamp(k * 1.6 - 0.6, 0, 1));
      put();
    });
    car.away(0);
    top.away(0);
    for (const k of crew) k.remove();
    crew = [];
  }
  /* where the end of the handle is in the hand of this one, picture by picture: from its feet in drawn pixels */
  gripOf(q, way) {
    const { id } = q.pack.moves.carry,
      name = lend(q.pack, KNOB, GRIP, true);
    let last = [20, 14];
    return f => (last = wayOf(q.pack, id, f, name, way) || last);
  }
  /* how far in front of it the present lies when it has put it down, in screen pixels */
  laid(q, dir) {
    const id = q.pack.states.give?.[0],
      at = id && wayOf(q.pack, id, q.pack.total(id) - 1, lend(q.pack, BOX, gift()), dir);
    return at ? Math.abs(at[0]) * q.cell : q.lays;
  }
  /* one of the little ones has the present on its head */
  async lugs(s, pack, to, way, gives) {
    const { u } = s,
      k = s.little({ x: to }),
      box = s.prop(pack, -999, -999),
      high = () => headOf(k) * k.cell;
    let on = true,
      out = 0;
    s.tick(() => {
      if (!on) return false;
      const low = k.sink * k.pack.h * k.cell;
      box.at(k.x, s.ground.y - high() + low - k.lift);
      if (k.sink !== 1) out++;
      box.el.style.visibility = out < 3 ? 'hidden' : ''; // not before the little one is where it comes from
      return true;
    });
    await s._(k.rise(way));
    await s.wait(200);
    on = false;
    k.set('happy');
    const y = s.ground.y - high();
    await s.carry(360, t => box.at(k.x, lerp(y, s.ground.y + u, t * t) - 6 * u * hill(t)));
    s.sound('thump', { x: k.x, loud: 0.4 });
    gives(box);
    k.leave();
  }
  /* the hat hops out of the box and onto the head it was made for */
  async crowned(s, x, from, tell) {
    const { p, hat: id } = x,
      { u } = s,
      on = putOn(p.pack, p.wears, id),
      at = hatPic(p, on, without(p, on)),
      pic = at && outlined(hat(p.pack, HATS.indexOf(id) + 1));
    if (!pic) {
      s.burst(p.x, p.y - p.high, COLOURS, 14, 40, 2 * u);
      this.box.wear(p.id, id);
      return;
    }
    const h = s.prop(pic, from.x, from.y, '', { cell: p.cell }),
      spot = () => [p.x + facing(p) * at.dx * p.cell, p.y - at.dy * p.cell];
    tell(p, async q => q.loop(q.pick('quiet')));
    s.sound('hop', { x: from.x, loud: 0.5 });
    await s.carry(900, k => {
      const [a, b] = spot(),
        e = ease(k);
      h.at(lerp(from.x, a, e), lerp(from.y, b, k * k * k) - 58 * u * hill(Math.min(1, k * 1.05)) * (1 - k * 0.15));
    });
    h.away(0);
    this.box.wear(p.id, id);
    s.sound('dressed', { x: p.x, loud: 0.6 });
    const [a, b] = spot();
    s.burst(a, b - 6 * u, ['#ffffff', '#ffd45e', '#ffabc0'], 14, 34, 2 * u);
    await s.wait(500);
  }
  async dance(s, l, crew, tell) {
    const all = [s.pet, ...l.map(g => g.pet)],
      { u } = s;
    let on = true;
    s.every(430, () => {
      if (!on) return;
      const p = one(all);
      s.burst(p.x + rnd(-60, 60), p.y - p.high - rnd(10, 90), COLOURS, 14, 60, u * 2);
    });
    s.sound('fanfare', { x: s.pet.x, loud: 0.6 });
    for (const k of crew) k.set('happy');
    s.each(l, p => p.loop(p.pick('party')));
    await tell(s.pet, async p => p.loop(p.pick('party')));
    await s.wait(7000);
    on = false;
    for (const p of all) s.world.count(p, 'party');
    s.each(l, p => p.loop(p.idle()));
    s.set(s.pet.idle());
  }
}
/* how high the head of a little one is, from its drawing */
function headOf(k) {
  const { w, h, px } = k.pack.draw(k.look, 'resting', 0, { dir: k.dir, like: k.pet.player.dress }),
    top = px.findIndex(Boolean);
  return h - Math.floor(top / w) - 1;
}
/* with the dark line round it that it has on a head */
function outlined({ w, h, px }) {
  const d = { w: w + 2, h: h + 2, px: Array((w + 2) * (h + 2)).fill(null) };
  px.forEach((c, i) => (d.px[(Math.floor(i / w) + 1) * d.w + (i % w) + 1] = c || null));
  ink(d);
  return d;
}
/* only the part of a picture that has something on it */
function trimmed({ w, h, px }) {
  const xs = [],
    ys = [];
  px.forEach((c, i) => c && (xs.push(i % w), ys.push(Math.floor(i / w))));
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)],
    n = x1 - x0 + 1;
  return {
    w: n,
    h: y1 - y0 + 1,
    px: Array.from({ length: n * (y1 - y0 + 1) }, (_, i) => px[(y0 + Math.floor(i / n)) * w + x0 + (i % n)]),
  };
}
