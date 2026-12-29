/* A paddling pool with three rings. He has it in his mouth like everything he owns: out it comes, folded up, and falls open, and he
   blows it up, puff by puff, and fills it. A rubber duck comes with the last of the water. */
import { INK, arc, disc, ease, hash, lerp, mix, picture, ramp } from './draw.js';

const WIDE = 41,
  HIGH = 12,
  DEEP = 5,
  AT = [21, -10], // his mouth, from his feet,
  LOOP = 16,
  MS = 7600;
const RINGS = ['#f0567a', '#fff6ea', '#38b2c0'];
const round = x => Math.sqrt(Math.max(0, 1 - (x / WIDE) ** 2)) * DEEP;
/* high: how far it is blown up, in pixels; w: how far it is open, 0 to 1 */
const inside = (p, high, w, full, f) => {
  const y = -high - DEEP;
  p.part(q => disc(q, 0, y, WIDE * w, DEEP, '#ffd45e'));
  if (w < 1) return;
  disc(p, 0, y, WIDE - 3, DEEP - 1.4, '#e8a83e');
  if (full <= 0) return;
  const k = 0.35 + 0.65 * full;
  disc(p, 0, y + (1 - full) * 1.5, (WIDE - 3) * k, (DEEP - 1.4) * k, '#6cc4ec');
  for (let i = 0; i < 14; i++) {
    const u = hash(i * 3 + 14) * 2 - 1,
      v = hash(i * 7 + 14) * 2 - 1,
      s = Math.round(1.6 * Math.sin(((f + i * 5) / LOOP) * Math.PI * 2));
    if (u * u + v * v < 0.75) p.rect(u * 34 * k + s, y + v * 2.6 * k, 2 + hash(i) * 4, 1, i % 3 ? '#bfeaf8' : '#ffffff');
  }
};
const rings = (p, high, w) => {
  const wide = Math.round(WIDE * w),
    each = Math.max(1, high / 3);
  p.part(q =>
    RINGS.forEach((c, i) => {
      for (let x = -wide; x <= wide; x++) {
        const s = round(x / w),
          top = Math.round(-high - DEEP + s + i * each),
          n = Math.round(each) + 1;
        for (let j = 0; j < n; j++)
          q.put(
            x,
            Math.min(0, top + j),
            j === 0
              ? mix(c, '#ffffff', 0.65)
              : j === 1
                ? mix(c, '#ffffff', 0.3)
                : j >= n - 1 || x / wide > 0.88
                  ? mix(c, '#3a1a50', 0.3)
                  : c,
          );
      }
    }),
  );
  if (high > 9) {
    p.rect(-24, -8, 4, 1, '#ffffff');
    p.rect(-30, -9, 2, 1, '#ffffff');
  }
};
const duck = (p, x, y) => {
  p.part(t => {
    disc(t, x, y, 3.2, 2.2, '#ffd45e');
    disc(t, x + 2, y - 4, 2.2, 2, '#ffd45e');
    t.rect(x + 4, y - 4, 2, 1, '#ff8a35');
  }, '#9a5a12');
  p.put(x + 3, y - 5, INK);
  p.put(x - 1, y - 1, '#ffe99a');
};
const bob = f => Math.round(0.8 * Math.sin((f / LOOP) * Math.PI * 2));
/* the water in front of whoever sits in it */
const strip = p => {
  for (let x = -WIDE + 4; x <= WIDE - 4; x++) p.rect(x, -HIGH - DEEP + round(x) - 2, 1, 3, '#8edaf4');
};
const pack = (p, x, y) => {
  p.part(t => {
    t.rect(x - 5, y - 3, 10, 2, RINGS[0]);
    t.rect(x - 5, y - 1, 10, 2, RINGS[1]);
    t.rect(x - 5, y + 1, 10, 2, RINGS[2]);
  });
  p.rect(x - 1, y - 3, 2, 6, '#ffd45e');
};
/* the puffs, and when the water starts and stops, in parts of the time it takes. His own picture blows at the same moments (pool in
   his drawings) */
export const PUFFS = [0.26, 0.35, 0.44, 0.53],
  PUFF = 0.05,
  JET = [0.66, 0.86];
const blown = t => {
  let k = 0;
  for (const a of PUFFS) k += ease(ramp(t, a, a + PUFF)) / PUFFS.length;
  const last = PUFFS.findLast(a => t > a + PUFF * 0.6);
  return k + (last ? 0.05 * Math.sin((t - last) * 170) * (1 - ramp(t, last, last + 0.09)) : 0);
};
const coming = ({ t, f, at }) => {
  const [x0, y0] = at || [-60, -12],
    side = Math.sign(x0),
    flies = ramp(t, 0.05, 0.12),
    open = ease(ramp(t, 0.15, 0.22)),
    high = lerp(1, HIGH, Math.max(0, blown(t))),
    full = ramp(t, JET[0] + 0.03, JET[1]),
    d = ramp(t, 0.85, 0.93);
  return {
    far: picture(p => {
      if (t > 0.15) inside(p, high, Math.max(0.15, open), full, f);
      if (d > 0 && d < 1) duck(p, lerp(x0, -32, d), lerp(y0, -HIGH - DEEP - 1, d) - 26 * arc(d));
    }),
    near: picture(p => {
      if (flies > 0 && t <= 0.15) pack(p, lerp(x0, 0, flies), lerp(y0, -3, flies * flies) - 16 * arc(flies));
      if (t > 0.15) rings(p, high, Math.max(0.15, open));
      if (d >= 1) duck(p, -32, -HIGH - DEEP + 2 + bob(f));
      /* the air he blows into it */
      if (at)
        for (const a of PUFFS) {
          const k = ramp(t, a, a + PUFF);
          if (k > 0 && k < 1)
            for (let i = 0; i < 3; i++)
              p.rect(lerp(x0, side * (WIDE + 1), (k * 1.6 + i * 0.3) % 1), y0 - 2 + i * 2, 4, 1, '#ffffff');
        }
      /* and the water: it leaves his mouth first, and the last of it still falls when he has shut it */
      if (at)
        p.part(q => {
          for (let i = 0; i < 40; i++) {
            const k = i / 39,
              on = t > JET[0] + k * 0.03 && t < JET[1] + k * 0.03;
            if (on)
              q.rect(lerp(x0, side * 14, k), lerp(y0, -HIGH - DEEP + 1, k) - 15 * arc(k), 2, 2, (i + f * 3) % 7 < 3 ? '#ffffff' : '#7cd0f8'); // prettier-ignore
          }
        }, '#2a78c0');
      if (t > JET[0] + 0.03 && t < JET[1] + 0.03)
        for (let i = 0; i < 6; i++) {
          const k = (f / 7 + i / 6) % 1;
          p.rect(side * 14 + (i - 2.5) * 4 * k, -HIGH - DEEP - 9 * arc(k), 1, 2, i % 2 ? '#ffffff' : '#8edaf4');
        }
    }),
  };
};

export const POOL = {
  ends: [WIDE + 1, WIDE + 1],
  wall: HIGH + 2,
  hop: 30,
  seats: [
    { x: 0, up: 7, shared: -10 },
    { x: 23, up: 9 },
  ],
  hit: [-WIDE - 1, -HIGH - DEEP * 2, WIDE + 1, 1],
  sound: 'splash',
  ms: { in: MS, out: 5000 },
  cues: {
    in: [[380, 'pop'], [900, 'flap'], [1200, 'unfold'], ...PUFFS.map(a => [a * MS, 'whoosh']), ...PUFFS.map(a => [(a + PUFF) * MS, 'squeak']).slice(-1), [5000, 'drip'], [5400, 'bubbles'], [6100, 'bubbles'], [6480, 'pop'], [7080, 'splash']].sort((a, b) => a[0] - b[0]), // prettier-ignore
    out: [
      [300, 'pop'],
      [800, 'slurp'],
      [1500, 'slurp'],
      [2300, 'whoosh'],
      [2800, 'whoosh'],
      [3900, 'unfold'],
      [4600, 'gulp'],
    ],
  },
  loop: LOOP,
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far) => ({ at: [far - Math.sign(far) * AT[0], AT[1]] }),
  pic: s => {
    if (s.k) return coming(s);
    return {
      far: picture(p => inside(p, HIGH, 1, 1, s.f)),
      near: picture(p => {
        strip(p);
        rings(p, HIGH, 1);
        duck(p, -32, -HIGH - DEEP + 2 + bob(s.f));
      }),
    };
  },
};
