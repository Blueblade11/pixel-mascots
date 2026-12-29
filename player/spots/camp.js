/* A campfire with a kettle over it, and a log to sit on. All of it comes out of a hat, one thing after the other, and goes back in
   there. The log is for whoever it belongs to; the others sit down around it. */
import { arc, clamp01, disc, ease, flame, hash, lerp, picture, piece, ramp, steam } from './draw.js';
import { stone } from '../backgrounds/brushes.js';

const FIRE = 31, // where it burns, from the middle of the log
  APEX = -33,
  LOOP = 12,
  MS = 6200;
const log = piece(p => {
  p.wood(-23, -4, 46, 8, '#8a5a3a');
  p.part(t => disc(t, -23, 0, 3, 4, '#c99a63'));
  disc(p, -23, 0, 1.6, 2.2, '#a87848');
});
const STONES = [
  [-12, 5],
  [12, 5],
  [-6, 5],
  [7, 5],
  [0, 6],
];
const pebbles = STONES.map(([, w]) => piece(p => stone(p, 0, 2, w, 4, '#8b8794'), 9));
const sticks = piece(p => p.wood(-9, -1, 18, 3, '#7a4a30'), 14);
const pole = (t, x0, y0, x1, y1) => {
  const s = x0 < x1 ? 1 : -1;
  t.line([[x0, y0], [x1, y1]], '#8a5a3a'); // prettier-ignore
  t.line([[x0 + s, y0], [x1 + s, y1]], '#6e4530'); // prettier-ignore
};
/* the three poles, k: 0 in a bundle, 1 as they stand */
const tripod = (p, x, y, k, a = 0) => {
  if (a) return bundle(p, x, y - 16, a);
  const w = Math.round(13 * k);
  p.part(t => {
    pole(t, x - w, y, x - 1, y + APEX);
    pole(t, x + w, y, x + 1, y + APEX);
  });
};
const bundle = piece(p => {
  p.part(t => {
    pole(t, -1, 16, -1, -17);
    pole(t, 1, 16, 1, -17);
  });
  p.rect(-2, -8, 5, 1, '#d8c08a');
}, 24);
const kettle = piece(p => {
  p.part(t => {
    disc(t, 0, 0, 5, 4, '#4a4e5c');
    t.rect(-5, -3, 11, 2, '#6d7282');
    t.rect(5, -1, 3, 1, '#6d7282');
    t.rect(-3, 1, 1, 2, '#7b8192');
  });
  p.line([[-4, -4], [-2, -6], [2, -6], [4, -4]], '#9aa0ae'); // prettier-ignore
}, 12);
const HANGS = -21;
const chain = p => p.line([[FIRE, APEX + 1], [FIRE, HANGS - 6]], '#9aa0ae'); // prettier-ignore
/* warm light on the ground around it */
const shine = (p, f) => {
  const w = 20 + Math.round(1.5 * Math.sin((f / LOOP) * Math.PI * 4));
  for (let i = -w; i <= w; i++) if (hash(i * 3) < 1.15 - Math.abs(i) / w) p.put(FIRE + i, 1, '#ff9a3555');
};
/* big: 0 out, 1 as it burns. The sway comes round after LOOP pictures */
const fire = (p, f, big) => {
  if (big <= 0) return;
  const a = (f / LOOP) * Math.PI * 2,
    high = (13 + 1.6 * Math.sin(a * 2) + 0.8 * Math.sin(a * 3)) * big;
  shine(p, f);
  if (high > 3) flame(p, FIRE, -3, 13 * Math.min(1, 0.4 + big * 0.6), high, a);
  for (let i = 0; i < 3; i++) {
    const k = (f / LOOP + i / 3) % 1;
    if (big > 0.6 && k > 0.15)
      p.put(FIRE + (hash(i) - 0.5) * 12 + Math.sin(k * 6 + i * 2) * 2, -12 - k * 20, k < 0.6 ? '#ffd45e' : '#ff8a35');
  }
};
/* what glows when it has burnt down */
const embers = (p, f) => {
  shine(p, 0);
  for (let i = -6; i <= 6; i++)
    p.rect(FIRE + i, -5 - (hash(i) > 0.5 ? 1 : 0), 1, 3, Math.sin((f / LOOP) * Math.PI * 2 + i * 2) > 0 ? '#ff8a35' : '#a83a22');
};
const stands = (p, f, { low, swing = 0 }) => {
  tripod(p, FIRE, 0, 1);
  chain(p);
  kettle(p, FIRE + swing, HANGS);
  if (!low) fire(p, f, 1);
  sticks(p, FIRE, -3);
  if (low) embers(p, f);
  STONES.forEach(([x], i) => pebbles[i](p, FIRE + x, -1));
  if (!low) steam(p, FIRE + 9, HANGS - 3, 14, f, LOOP, 1);
};

/* when each thing leaves the hat, and how long it is in the air, in ms. The jumps of the hat are at the same moments (camp in the
   drawings of whoever does it) */
export const THROWS = {
  log: [500, 700],
  stones: [1400, 520, 130],
  sticks: [2350, 560],
  poles: [2950, 640],
  kettle: [3850, 620],
  spark: [4750, 380],
};
const flies = (ms, [from, long], [x0, y0], [x1, y1], high) => {
  const t = (ms - from) / long;
  if (t <= 0) return null;
  if (t >= 1) return { x: x1, y: y1, t: 1, since: ms - from - long };
  return { x: lerp(x0, x1, t), y: lerp(y0, y1, t * t * 0.6 + t * 0.4) - high * arc(t), t, since: 0 };
};
const puffs = (p, x, wide, since) => {
  if (since <= 0 || since > 380) return;
  const k = since / 380;
  for (const s of [-1, 1]) disc(p, x + s * (wide + 8 * k), -1 - 3 * k, 2.4 * (1 - k) + 0.6, 2 * (1 - k) + 0.6, '#b9b2c6');
};
const coming = ({ t, f, at }) => {
  const ms = t * MS,
    T = THROWS,
    hat = [at[0], at[1]],
    trunk = flies(ms, T.log, hat, [0, -5], 30),
    wood = flies(ms, T.sticks, hat, [FIRE, -3], 26),
    poles = flies(ms, T.poles, hat, [FIRE, 0], 20),
    pot = flies(ms, T.kettle, hat, [FIRE, HANGS], 26),
    spark = flies(ms, T.spark, hat, [FIRE, -6], 18),
    turn = (k, n) => (k < 1 ? -Math.PI / 2 + ease(k) * Math.PI * (n - 0.5) : 0);
  return {
    far: picture(p => {
      if (!trunk) return;
      log(p, trunk.x, trunk.y - (trunk.since && trunk.since < 180 ? 3 * arc(trunk.since / 180) : 0), turn(trunk.t, 1));
      puffs(p, 0, 24, trunk.since);
    }),
    near: picture(p => {
      if (poles) {
        if (poles.t < 1) bundle(p, poles.x, poles.y - 16 * poles.t, (1 - poles.t) * -Math.PI * 2);
        else tripod(p, FIRE, 0, ease(ramp(poles.since, 60, 260)));
      }
      if (pot) {
        const swing = pot.t < 1 ? 0 : 3 * Math.sin(pot.since / 90) * clamp01(1 - pot.since / 900);
        if (pot.t === 1) p.line([[FIRE, APEX + 1], [FIRE + swing, HANGS - 6]], '#9aa0ae'); // prettier-ignore
        kettle(p, pot.x + swing, pot.y, pot.t < 1 ? pot.t * Math.PI * 2 : 0);
      }
      if (spark?.t === 1) fire(p, f, ease(clamp01(spark.since / 700)) * (1 + 0.35 * arc(clamp01(spark.since / 700))));
      if (wood) sticks(p, wood.x, wood.y, turn(wood.t, 1));
      STONES.forEach(([x], i) => {
        const [from, long, each] = T.stones,
          q = flies(ms, [from + i * each, long], hat, [FIRE + x, -1], 24 + i * 3);
        if (q) pebbles[i](p, q.x, q.y - (q.since < 140 ? 3 * arc(q.since / 140) : 0));
      });
      if (spark && spark.t < 1) {
        disc(p, spark.x, spark.y, 1.6, 1.6, '#ff9a35');
        p.put(spark.x, spark.y, '#fff6cf');
        for (let i = 1; i < 5; i++) p.put(spark.x - i * 2, spark.y - i * 0.6 + (i % 2), i < 3 ? '#ffd45e' : '#ff8a35');
      }
    }),
  };
};

export const CAMP = {
  ends: [27, 46],
  wall: 0, // he sits on it, so nothing is in front of his feet
  hop: 22,
  side: -1, // where he gets on and off it: on the other side there is the fire
  seats: [
    { x: 0, up: 6, own: true, dir: 1 },
    { x: 49, beside: true, dir: -1 },
    { x: -72, beside: true, dir: 1 }, // he has to get past there to his log
    { x: 49, beside: true, dir: -1, next: 1 },
  ],
  /* now and then he toasts one for somebody else (`treats` in the pack): the frame in which it leaves the stick, and where that is */
  treat: { f: 78, from: [20, 18], pic: picture(p => p.part(t => t.rect(-2, -4, 4, 4, '#c8935a'))) },
  hit: [-28, -14, 47, 1],
  sound: 'knock',
  ms: { in: MS, out: 5200 },
  cues: {
    in: [
      [500, 'pop'],
      [1200, 'thump'],
      ...STONES.map((_, i) => [1920 + i * 130, 'step']),
      [2350, 'pop'],
      [2910, 'knock'],
      [2950, 'pop'],
      [3650, 'knock'],
      [3850, 'pop'],
      [4470, 'clink'],
      [4750, 'whoosh'],
      [5130, 'fire'],
    ],
    out: [
      [300, 'whoosh'],
      [900, 'clink'],
      [1500, 'pop'],
      [2200, 'pop'],
      [2700, 'pop'],
      [3300, 'pop'],
      [4700, 'pop'],
    ],
  },
  loop: LOOP,
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  asks: [8, 25], // seconds until the next one comes to sit down by the fire
  with: (p, far) => ({ at: [far, -40] }), // where his hat is
  pic: s => {
    if (s.k) return coming(s);
    /* all of it is behind them: whoever holds something over the fire is in front of it */
    return {
      far: picture(p => {
        log(p, 0, -5);
        stands(p, s.f, s);
      }),
    };
  },
};
