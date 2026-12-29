/* There can only be one: King Bruno meets Lump, who is His Majesty today. Neither of them moves, and the court between them
   doesn't know whom to bow to, so it bows to both. Lump's own staff makes up its mind first. The bird takes the other crown,
   and once everybody has had a good look at the two of them the mice bring it back. Bruno has done nothing at all. */
import { clamp } from './rules.js';
import { ease, hill, lerp } from './util.js';
import { Page, is, royal } from './court.js';
import { everyone, face, teller, until } from './plays.js';

/* somebody with a throne of his own, and staff to carry him */
export const pretender = p => !!p.pack.crew && (!p.suits || p.suits(['king']));
const TAKEN = 104, // the frame of `outranked` in which the crown is gone from his head
  /* where a crown stands, in drawn pixels from between his feet: on Lump on the floor, and on top of the one Bruno has */
  LAID = [9, 21],
  HERE = [11, 14],
  THERE = [11, 47],
  /* the three of them beside the cushion, from the middle of it */
  OUT = [59, 46, 33],
  NOSE = 45, // and in front of the king
  HANGS = 17; // from the jewel on top of it, where the bird has it, down to its rim

export const KINGS = {
  kings: {
    lead: pretender,
    with: q => is('bruno')(q),
    several: true,
    mood: 1,
    play: async (s, l) => {
      const lump = s.pet,
        mine = l.find(g => is('bruno')(g.pet));
      if (!mine) return;
      const king = mine.pet,
        u = lump.cell,
        tell = teller(s, l),
        still = q => q.loop(q.pick('quiet')),
        /* from him to the real one */
        d = king.x < lump.x ? -1 : 1,
        { x0, x1 } = s.ground;

      /* the two of them at the ends, and as many of the court between them as have room to bow. The others look on from outside */
      const room = q => q.half * 2 + 42 * u,
        ends = lump.half + king.half + 88 * u,
        court = everyone(s, l)
          .filter(q => q !== lump && q !== king)
          .sort((a, b) => (royal(b) ? 1 : 0) - (royal(a) ? 1 : 0)),
        between = [],
        most = x1 - x0 - lump.half - king.half - 30 * u;
      let wide = ends;
      for (const q of court)
        if (between.length < 4 && wide + room(q) < most) {
          between.push(q);
          wide += room(q);
        }
      wide = Math.max(Math.min(most, 150 * u), wide);
      const spots = new Map(),
        stand = () => {
          const mid = clamp((lump.x + king.x) / 2, x0 + wide / 2 + lump.half + 15 * u, x1 - wide / 2 - king.half - 15 * u);
          spots.clear();
          spots.set(lump, mid - (d * wide) / 2).set(king, mid + (d * wide) / 2);
          return court
            .filter(q => !between.includes(q))
            .every((q, i) => {
              const at = side => {
                  const who = side === d ? king : lump,
                    x = spots.get(who) + side * (who.half + q.half + (14 + 40 * (i >> 1)) * u);
                  return x > x0 + q.half + 8 * u && x < x1 - q.half - 8 * u ? x : undefined;
                },
                x = at(i % 2 ? -d : d) ?? at(i % 2 ? d : -d);
              if (x !== undefined) spots.set(q, x);
              return x !== undefined;
            });
        };
      /* no room out there: then the two of them go to the very ends, and everybody stands between them */
      if (!stand()) {
        between.splice(0, between.length, ...court);
        wide = Math.max(ends, most);
        stand();
      }
      /* a little nearer to the king than to him: his mice need some room as well */
      const from = spots.get(lump) + d * (lump.half + 50 * u),
        left = wide - ends,
        need = between.reduce((n, q) => n + room(q), 0),
        k = need > left ? Math.max(left, Math.min(need, 24 * u)) / need : 1;
      between.sort((a, b) => (a.x - b.x) * d);
      let at = from + (d * (left - need * k)) / 2;
      for (const q of between) {
        spots.set(q, at + (d * room(q) * k) / 2);
        at += d * room(q) * k;
      }
      await s.all(
        [...spots].map(([q, x]) =>
          tell(q, async p => {
            await (p.key === lump.key ? p.walk(x, q === king || q === lump ? undefined : 'run') : p.jump(s.ground, x));
            p.dir = Math.sign((spots.get(q === lump ? king : lump) - x) * (between.includes(q) ? -1 : 1)) || 1;
            still(p);
          }),
        ),
      );
      lump.dir = d;
      s.set('stare');

      /* without either of them there is nothing to see here. What was his is back on him the moment he does something else */
      let over = false;
      s.tick(() => {
        if (over) return false;
        if (mine.here && royal(king) && pretender(lump)) return true;
        lump.go(async p => {
          await p.back();
          await p.settle();
        });
        return false;
      });

      /* nobody moves. Then somebody bows, and somebody else thinks that this was the wrong one */
      await s.wait(1500);
      let torn = true;
      const bows = court.map((q, i) =>
        tell(
          q,
          async p => {
            await p.wait(160 + i * 330);
            const total = p.pack.total(p.pick('homage')) / p.pack.fps(p.pick('homage'));
            for (let n = 0; torn; n++) {
              if (between.includes(q)) face(p, (n + i) % 2 ? lump.x : king.x);
              await p.act('homage', { rate: Math.max(1, total / Math.max(0.75, 1.9 - n * 0.16)) });
            }
            face(p, lump.x);
            still(p);
          },
          20000,
        ),
      );
      await s.wait(7200);

      /* he hears nothing under him, and then he is on the floor */
      const crown = s.prop(lump.pack.crown(), -999, -999, '', { of: lump, cell: u }),
        on = (p, [x, y]) => crown.at(p.x + p.dir * x * u, p.y - y * u);
      const fall = s.play('outranked');
      await s.wait(900);
      torn = false;
      await s.all(bows);
      const f = () => (lump.player.id === 'outranked' ? Math.floor(lump.player.f) : 0);
      await s._(until(lump, () => f() >= TAKEN - 34, 6000));

      /* the bird comes over, takes hold of it, and is off again */
      const bird = new Page(s, king);
      bird.dir = -d;
      s.sound('flap', { loud: 0.6 });
      await bird.fly(lump.x + d * LAID[0] * u, lump.y - (LAID[1] + HANGS) * u, 1250, { high: 34 });
      await s._(until(lump, () => f() >= TAKEN, 1500));
      let carried = true;
      s.tick(() => {
        if (carried) crown.at(bird.x, bird.y + HANGS * u);
        return carried;
      });
      crown.at(bird.x, bird.y + HANGS * u);
      s.among(crown.el, king);
      s.sound('coin', { loud: 0.6 });
      bird.dir = d;
      await bird.fly(king.x + king.dir * THERE[0] * u, king.y - (THERE[1] + HANGS) * u, 1500, { high: 26 });
      carried = false;
      on(king, THERE);
      s.sound('clink', { loud: 0.7, x: king.x });
      /* round the back of the two of them, and it sits on him again */
      await bird.fly(king.x + d * 24 * u, king.y - 62 * u, 380);
      bird.dir = king.dir;
      await bird.fly(king.x + d * 9 * u, king.y - 34 * u, 380);
      bird.home();

      /* that settles it */
      await s.all(
        court.map((q, i) =>
          tell(q, async p => {
            await p.wait(i * 170);
            face(p, king.x);
            await p.act('homage', { rate: 1.3 });
            still(p);
          }),
        ),
      );
      await s._(fall);

      /* the staff has bowed long enough. Nobody has ever paid it as badly as he does, but he is theirs */
      s.set('crownless');
      const crew = new Crew(s, lump, d);
      await s.wait(700);
      const back = OUT[1] * u * d + lump.x,
        nose = king.x - d * NOSE * u;
      crew.go(true);
      await crew.run(nose, d);
      crew.go(false);
      crew.arms = true;
      s.sound('peeps', { x: crew.x });
      await s.wait(1100);

      /* he looks down at them, and that is all it takes: off it slides, into their arms */
      const [fx, fy] = [king.x + king.dir * THERE[0] * u, king.y - THERE[1] * u],
        nod = tell(king, async p => {
          await p.act('homage');
          still(p);
        });
      await s.wait(560);
      s.among(crown.el, lump);
      await s.carry(620, t => {
        const k = t * t;
        crown.at(lerp(fx, crew.x, ease(t)), lerp(fy, s.ground.y - 12 * u, k), 0, -d * 0.5 * hill(t));
      });
      crew.crown = crown;
      crew.dip();
      s.sound('clink', { loud: 0.5, x: crew.x });
      await s.wait(420);
      await nod;

      crew.arms = false;
      crew.go(true);
      await crew.run(back + d * 5 * u, -d);
      crew.go(false);
      crew.arms = true;
      await s.wait(350);

      /* and up it goes */
      crew.dip();
      await s.wait(180);
      crew.crown = null;
      s.sound('heave', { by: lump, x: crew.x });
      const [cx, cy] = [crew.x, s.ground.y - 12 * u];
      await s.carry(560, t =>
        crown.at(
          lerp(cx, lump.x + d * HERE[0] * u, t),
          lerp(cy, lump.y - HERE[1] * u, t) - 24 * u * hill(t),
          0,
          -d * 0.35 * hill(t),
        ),
      );
      crown.away(0);
      crew.away();
      s.sound('thump', { loud: 0.4 });
      const up = s.play('recrowned');
      await s.wait(3000);
      /* one more, to be on the safe side */
      await s.all(
        court.map((q, i) =>
          tell(q, async p => {
            await p.wait(i * 240);
            face(p, i % 2 ? king.x : lump.x);
            await p.act('homage', { rate: 1.5 });
            still(p);
          }),
        ),
      );
      await up;
      over = true;
    },
  },
};

/* The three mice away from the cushion, one picture for all of them. With the crown they are its feet */
class Crew {
  constructor(s, lump, d) {
    Object.assign(this, { s, lump, u: lump.cell, d, dir: d, x: lump.x + d * OUT[1] * lump.cell, f: 0, low: 0, near: 0 });
    this.wide = 13; // how far apart they are
    this.prop = s.prop(this.pic(), this.x, s.ground.y + this.u, '', { of: lump, cell: this.u });
    s.tick(() => {
      if (this.gone) return false;
      this.f += this.runs ? 0.5 : 0.25;
      this.low = Math.max(0, this.low - 0.12);
      const near = this.runs || this.crown ? 1 : 0;
      this.near += (near - this.near) * 0.12;
      this.show();
      return true;
    });
    this.show();
  }
  pic() {
    const w = 13 - 4 * (this.near || 0);
    return this.lump.pack.crew(
      [-1, 0, 1].map(i => ({ x: i * w * -this.dir, i })),
      { f: Math.floor(this.f), runs: !!this.runs, dir: this.dir, arms: this.arms, low: this.low > 0.3 },
      this.lump.player.dress,
    );
  }
  show() {
    const { u, s } = this,
      p = this.pic(),
      b = this.runs && Math.floor(this.f) % 6 < 3 ? u : 0;
    this.prop.show(p.px);
    this.prop.at(this.x, s.ground.y + u);
    if (this.crown) this.crown.at(this.x, s.ground.y - (this.runs ? 9 : 10) * u + (this.low > 0.3 ? 2 * u : 0) - b);
  }
  go(on) {
    this.runs = on;
    if (on) this.arms = false;
  }
  dip() {
    this.low = 1;
  }
  run(to, dir) {
    const x = this.x;
    this.dir = dir;
    return this.s.carry(clamp((Math.abs(to - x) / this.u / 62) * 1000, 500, 4200), t => (this.x = lerp(x, to, t)));
  }
  away() {
    this.gone = true;
    this.prop.away(0);
  }
}
