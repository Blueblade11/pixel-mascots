/* A cardboard box, one size too small. The mice see to it: they climb over the edge, come back with it flat on their heads and
   throw it up, it unfolds in the air and comes down over them. Then each of them needs a hole to look out of. */
import { INK, arc, ease, hash, lerp, mix, picture, ramp, stick, tones } from './draw.js';

const HALF = 26,
  HIGH = 19,
  HOLES = [-15, 0, 15],
  HOLE = -6,
  LOOP = 48,
  MS = 7400;
const [DARK, CARD, PALE] = tones('#cf9f66'),
  INSIDE = '#8a6238',
  PRINT = '#8a4a2c';
/* the back of it, and the two flaps there. k: how far they are open */
const back = (p, k) => {
  p.part(t => t.poly([[-HALF, -HIGH], [HALF, -HIGH], [HALF - 2, -HIGH - 4 * k], [2 - HALF, -HIGH - 4 * k]], mix(INSIDE, INK, 0.2))); // prettier-ignore
  p.part(t => t.rect(2 - HALF, -HIGH - 1, HALF * 2 - 3, 3, INSIDE));
};
const flap = (p, s, k) => {
  const x = s * (HALF - 1),
    out = lerp(-9, 9, k),
    low = lerp(-1, 7, k * k);
  p.part(t => t.poly([[x, -HIGH], [x + s * out, -HIGH - 2 + low], [x + s * (out - 3 * k), -HIGH + 3 + low], [x, -HIGH + 5]], s < 0 ? PALE : DARK)); // prettier-ignore
};
/* wide: how much its sides are pushed out by what is in it */
const front = (p, wide) => {
  p.part(t => {
    for (let y = -HIGH; y <= 0; y++) {
      const b = HALF + Math.round(wide * arc((y + HIGH) / HIGH));
      t.rect(-b, y, b * 2 + 1, 1, y === -HIGH ? PALE : CARD);
      t.rect(-b, y, 3, 1, PALE);
      t.rect(b - 5, y, 6, 1, DARK);
    }
    t.rect(-HALF, 0, HALF * 2 + 1, 1, DARK);
  });
  p.rect(-22, -16, 9, 1, PRINT);
  p.rect(-22, -14, 6, 1, PRINT);
  /* this way up */
  p.rect(15, -17, 1, 4, PRINT);
  p.rect(14, -16, 3, 1, PRINT);
  p.rect(12, -13, 7, 1, PRINT);
};
const hole = (p, x, k) => {
  if (k > 0) p.part(t => t.ell(x, HOLE, 5.6 * k, 4.9 * k, '#3a2430'), '#7a5230');
};
/* a mouse, standing on y with its middle at x: the ones from Lump's own drawings */
const mouse = (p, crew, x, y, o) => {
  const m = crew(o);
  stick(p, m.px, m.w, Math.round(x) - (m.w >> 1), Math.round(y) + 2 - m.h, false);
};
/* and what can be seen of it through its hole */
const peeks = (p, crew, x, up, o) => {
  const m = crew(o);
  for (let i = 0; i < m.px.length; i++) {
    const u = (i % m.w) - (m.w >> 1),
      v = Math.floor(i / m.w) + 1 - m.h + 5 + Math.round((1 - up) * 9);
    if (m.px[i] && (u / 5.4) ** 2 + (v / 4.7) ** 2 <= 1) p.put(x + u, HOLE + v, m.px[i]);
  }
};
const flat = (p, y) => {
  p.part(t => {
    t.rect(-HALF, y - 3, HALF * 2 + 1, 3, CARD);
    t.rect(-HALF, y - 3, HALF * 2 + 1, 1, PALE);
    t.rect(HALF - 5, y - 2, 6, 2, DARK);
  });
};

/* The moments, in parts of the time it takes. DOWN and UP: when Lump lies on the floor and the mice are here (box in the drawings) */
export const DOWN = 0.08,
  UP = 0.92;
const HEAVES = [0.28, 0.35, 0.42],
  THROW = [0.5, 0.6],
  PUNCH = [0.64, 0.69, 0.74],
  LEAVE = [0.79, 0.82, 0.85];
const deep = t => 26 - HEAVES.reduce((n, a) => n + (26 / 3) * ease(ramp(t, a, a + 0.045)), 0);
/* one mouse: where it is and what it does. Null while it can't be seen, or is in the box */
const walks = (t, i, from, f) => {
  const x = HOLES[i],
    side = Math.sign(x - from) || 1,
    edge = side > 0 ? -x : x, // the first one there goes down first
    a = DOWN + (edge + 15) * 0.0012,
    run = { f: f + i * 2, runs: true };
  if (t < a + 0.09) return [lerp(from, x, ramp(t, DOWN, a + 0.09)), 0, { ...run, dir: side }];
  if (t < a + 0.13) {
    const k = ramp(t, a + 0.09, a + 0.13);
    return [x, 14 * k * k - 7 * arc(k), { arms: true }];
  }
  if (t < HEAVES[0]) return null;
  if (t < THROW[0]) return [x, deep(t), { arms: true, low: HEAVES.some(h => t > h && t < h + 0.02) }];
  if (t < THROW[1]) return [x, 0, { arms: t < 0.56, low: t > 0.57 }];
  if (t < LEAVE[i]) return null;
  /* out at the top, and back to work */
  const k = ramp(t, LEAVE[i], LEAVE[i] + 0.035),
    land = x + (from - x) * 0.3;
  if (k < 1) return [lerp(x, land, k), lerp(-HIGH, 0, k * k) - 9 * arc(k), { arms: true }];
  return [lerp(land, from, ramp(t, LEAVE[i] + 0.035, UP)), 0, { ...run, dir: -side }];
};
const coming = ({ t, f, bird: crew }) => {
  const s = ramp(t, ...THROW),
    open = ease(ramp(t, 0.61, 0.66)),
    /* thrown up as a flat piece, a box by the time it is at the top */
    unfolds = ramp(s, 0.15, 0.55),
    y = -24 * arc(s) - lerp(10, 0, s),
    there = t >= THROW[1],
    goes = [0, 1, 2].map(i => crew?.from && t > DOWN && t < UP && walks(t, i, crew.from[i], f)),
    on = (p, l) => l.forEach(m => m && mouse(p, crew.draw, ...m));
  const card = p => {
    if (t < HEAVES[0]) return;
    if (t < THROW[0]) return flat(p, deep(t) - 9);
    if (there) return front(p, 0);
    if (unfolds <= 0) return flat(p, y);
    const h = Math.max(4, Math.round(HIGH * unfolds));
    p.part(q => {
      q.rect(-HALF, y - h, HALF * 2 + 1, h, CARD);
      q.rect(-HALF, y - h, 3, h, PALE);
      q.rect(HALF - 5, y - h, 6, h, DARK);
      q.rect(-HALF, y - h, HALF * 2 + 1, 1, PALE);
    });
  };
  const out = i => t >= LEAVE[i];
  return {
    far: picture(p => {
      if (there) back(p, open);
      on(
        p,
        goes.filter((m, i) => m && !out(i)),
      );
    }),
    near: picture(p => {
      card(p);
      if (there) {
        for (const k of [-1, 1]) flap(p, k, open);
        HOLES.forEach((x, i) => {
          const k = ramp(t, PUNCH[i], PUNCH[i] + 0.012);
          hole(p, x, k);
          if (crew?.from && k >= 1 && !out(i))
            peeks(p, crew.draw, x, ramp(t, PUNCH[i] + 0.012, PUNCH[i] + 0.03), { happy: true });
          /* bits of cardboard */
          const b = ramp(t, PUNCH[i], PUNCH[i] + 0.05);
          if (b > 0 && b < 1)
            for (let n = 0; n < 5; n++)
              p.rect(
                x + (hash(n + i * 5) * 2 - 1) * 14 * b,
                HOLE - 12 * arc(b) * hash(n * 3 + i) + 6 * b,
                2,
                1,
                n % 2 ? PALE : CARD,
              );
        });
        /* it came down on something */
        const d = ramp(t, THROW[1], THROW[1] + 0.05);
        if (d < 1)
          for (const k of [-1, 1])
            for (let n = 0; n < 3; n++)
              p.rect(k * (HALF + 2 + (4 + n * 3) * d), -n * 2 * d, 2, 1, d < 0.6 ? '#ffffffcc' : '#ffffff77');
      }
      on(
        p,
        goes.filter((m, i) => m && out(i)),
      );
    }),
  };
};

export const BOX = {
  ends: [36, 36],
  wall: HIGH - 2,
  hop: 34,
  seats: [
    { x: 0, up: 2 },
    { x: 34, beside: true, dir: -1 },
  ],
  hit: [-HALF, -HIGH, HALF, 1],
  sound: 'rustle',
  ms: { in: MS, out: 5600 },
  cues: {
    in: [[600, 'patter'], [1500, 'eek'], ...HEAVES.map(a => [a * MS, 'scrape']), [THROW[0] * MS, 'heave'], [THROW[1] * MS, 'thump'], [THROW[1] * MS + 200, 'unfold'], ...PUNCH.map(a => [a * MS, 'pop']), [LEAVE[2] * MS + 150, 'patter']], // prettier-ignore
    out: [[450, 'patter'], [900, 'hop'], [2200, 'heave'], [2800, 'rustle'], [3200, 'scrape'], [3650, 'scrape'], [4900, 'patter']], // prettier-ignore
  },
  loop: LOOP,
  /* with whoever it belongs to in it, the mice are in there too, and they wear what they always wear */
  knows: spot => {
    const o = spot.owner;
    return spot.has(o) && !spot.hops.length ? { key: Object.values(o.player.dress).join(), draw: q => o.pack.crew([{ x: 0, i: 0 }], q, o.player.dress) } : null; // prettier-ignore
  },
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far, still) => {
    const k = p.dir * -p.pack.faces < 0 ? 1 : -1, // which way round Lump is drawn
      from = p.pack.spot.staff.map(x => far + k * x),
      l = k > 0 ? from : [...from].reverse(),
      dress = p.player.dress;
    return { bird: () => still() && { from: l, draw: o => p.pack.crew([{ x: 0, i: 0 }], { f: 0, ...o }, dress) } };
  },
  pic: s => {
    if (s.k) return coming(s);
    const { knows: m, f, asleep } = s;
    return {
      far: picture(p => back(p, 1)),
      near: picture(p => {
        front(p, m ? 2 : 0);
        for (const k of [-1, 1]) flap(p, k, 1);
        HOLES.forEach((x, i) => {
          hole(p, x, 1);
          /* now and then one of them blinks, or looks after somebody */
          const n = (f + i * 17) % LOOP;
          if (m) peeks(p, m.draw, x, 1, { f: 0, shut: asleep || n < 1, gx: asleep ? 0 : n > 20 && n < 30 ? 1 : n > 34 && n < 42 ? -1 : 0 }); // prettier-ignore
        });
      }),
    };
  },
};
