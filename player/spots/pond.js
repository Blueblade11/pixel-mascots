/* A pond with reeds. He has always got his things out of a puddle that is there wherever he puts his bill, and this one stays: he
   taps the ground three times, each time it is larger, and then he pulls out of it what belongs around it. The lilies come up
   by themselves. When Gus has drunk half of it, he dips under once and it
   fills up again. */
import { arc, ease, hash, lerp, picture, piece, ramp } from './draw.js';
import { stone } from '../backgrounds/brushes.js';

const WIDE = 42,
  DEEP = 5,
  LINE = -3, // where the water begins in front of whoever swims in it
  LOOP = 24,
  LEN = 128, // pictures his part of it takes (pond in his drawings)
  MS = (LEN / 16) * 1000,
  GOES = (96 / 16) * 1000;
/* the pictures in which his bill is on the ground, and those in which he lets go of what he has fetched */
const TAPS = [10, 20, 30],
  LETS = [57, 81, 105],
  FLIES = 9;
const at0 = f => f / LEN;
const BILL = 26, // from his feet to where he taps
  FROM = [1, -26]; // where his bill is when he lets go of something, from there: that much further ahead, and up

const reeds = [
  piece(p => {
    /* as they lie in his bill: by the middle */
    for (const [x, h, head] of [[-3, 32, 1], [2, 40, 1], [6, 29, 0], [9, 36, 1]]) reed(p, x, 18, h, head); // prettier-ignore
    for (const [x, k] of [
      [0, -7],
      [5, 8],
      [9, 5],
    ])
      blade(p, x, 18, k);
  }, 44),
  piece(p => {
    for (const [x, h, head] of [[1, 26, 1], [-3, 20, 0]]) reed(p, x, 18, h, head); // prettier-ignore
    for (const [x, k] of [
      [-1, 7],
      [0, -6],
    ])
      blade(p, x, 18, k);
  }, 44),
];
function reed(p, x, y, h, head) {
  p.part(t => t.rect(x, y - h, 1, h, '#5f8f3e'));
  if (head)
    p.part(t => {
      t.rect(x - 1, y - h - 1, 3, 8, '#7a4a30');
      t.rect(x - 1, y - h - 1, 1, 8, '#a86c44');
    });
}
function blade(p, x, y, k) {
  p.part(t => {
    for (let j = 0; j < 22; j++) t.rect(x + k * (j / 22) ** 2, y - 2 - j, j > 16 ? 1 : 2, 1, j % 2 ? '#6fae4a' : '#5a963e');
  });
}
const STANDS = [
  [27, -18],
  [-37, -18],
];
const STONES = [-43, -38, 39, 43];
const pebble = piece(p => stone(p, 0, 3, 7, 5, '#a09cac'), 9);
const LILIES = [
  [-28, -1, 5],
  [15, 0, 4],
  [25, 0, 6],
];
const lily = (p, [x, y, w], k) => {
  if (k <= 0) return;
  w = Math.max(1, Math.round(w * k));
  p.part(t => {
    t.ell(x, y, w, 1.6, '#6fbf5a');
    t.rect(x - w + 1, y - 1, w, 1, '#a0e088');
  }, '#2f6b3a');
};
const flower = (p, k) => {
  if (k <= 0) return;
  const w = Math.round(1 + 2 * k);
  p.part(t => {
    t.poly([[25 - w, -2], [25 + w, -2], [25, -3 - 4 * k]], '#ff8fa8'); // prettier-ignore
    t.rect(24, -4, 2, 2, '#ffd0dc');
  }, '#a83a62');
};
/* The water from x0 to x1, and the grass around it. half: which half of it, the far one (-1) or the near one (1), which is in front of
   whoever swims there. low: 0 to 1, how much of it Gus has had */
const water = (p, x0, x1, half, f, low = 0) => {
  const mid = (x0 + x1) / 2,
    w = (x1 - x0) / 2;
  if (w < 1.5) return;
  const k = Math.min(1, w / 20),
    part = (t, more, c) => {
      const a = w + more * (more < 0 ? 5 : 2),
        b = DEEP * k + more;
      for (let y = Math.ceil(-b); y <= b; y++) {
        if (half < 0 ? y > 0 : y < 0) continue;
        const r = Math.round(a * Math.sqrt(Math.max(0, 1 - (y / b) ** 2)));
        if (r > 0) t.rect(mid - r, LINE + y, r * 2, 1, typeof c === 'function' ? c(y) : c);
      }
    };
  p.part(t => part(t, 1, '#7a9a4a'), '#3f5a2a');
  if (low) part(p, 0, '#8a6a48');
  part(p, -2 * low, y => (y < -2 ? '#3478b8' : y < 1 ? '#4a96d0' : '#5fb8e0'));
  const wide = w - 5 - 9 * low,
    deep = DEEP - 2 * low;
  for (let i = 0; i < 12 * k; i++) {
    const u = hash(i * 3 + 5) * 2 - 1,
      v = (half * (i % 3) * deep) / 3.4,
      s = Math.round(1.5 * Math.sin((f / LOOP + hash(i)) * Math.PI * 2)),
      long = 3 + Math.round(hash(i * 7) * 6);
    if (Math.abs(u) * wide + long < wide * Math.sqrt(Math.max(0, 1 - (v / deep) ** 2)))
      p.rect(mid + u * wide + s, LINE + v, long, 1, i % 4 ? '#8edaf4' : '#e2f8ff');
  }
};
const drops = (p, x, y, k) => {
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < 6; i++) {
    const a = (i / 5 - 0.5) * 2;
    p.rect(x + a * (3 + 11 * k), y - (9 + 5 * (i % 2)) * arc(k), 1, 2, i % 2 ? '#7cc7ff' : '#d8f0ff');
  }
};
/* it comes up from below, where he has his bill */
const wells = (p, f) => {
  for (let i = 0; i < 5; i++) {
    const k = ((f / LOOP) * 3 + i / 5) % 1;
    p.rect(-16 + ((i * 11) % 26), LINE + 2 - 5 * k, 1 + (k > 0.5), 1 + (k > 0.5), k > 0.5 ? '#e2f8ff' : '#8edaf4');
  }
};
const hop = (since, high = 3) => (since > 0 && since < 0.03 ? high * arc(since / 0.03) : 0);

const coming = ({ t, f, at, level = 0 }) => {
  const [x0, y0] = at || [60, -2],
    side = Math.sign(x0) || 1,
    grown = TAPS.reduce((n, a) => n + ease(ramp(t, at0(a), at0(a + 7))) / TAPS.length, 0),
    low = level,
    edge = side * WIDE,
    to = edge - side * 2 * WIDE * grown,
    a = Math.min(edge, to),
    b = Math.max(edge, to),
    /* where something is that he let go of at t0 */
    flight = (n, x, y, high, late = 0) => {
      const from = at0(LETS[n] + late),
        k = ramp(t, from, from + at0(FLIES));
      if (t < from) return null;
      const s = x0 - side * (n < 2 ? FROM[0] + 10 : FROM[0] + 3),
        h = y0 + FROM[1] - (n < 2 ? 14 : 0);
      return { x: lerp(s, x, k), y: lerp(h, y, k * k) - high * arc(k), k, since: t - from - at0(FLIES) };
    },
    /* the nearer bunch first, so nothing flies through what stands there */
    order = [0, 1].map(i => flight(i, STANDS[i][0], STANDS[i][1], 16)),
    up = i => ease(ramp(t, 0.89 + i * 0.03, 0.94 + i * 0.03));
  return {
    far: picture(p => {
      if (grown > 0) water(p, a, b, -1, f, low);
      order.forEach((q, i) => {
        if (!q) return;
        const turn = q.k < 1 ? -side * lerp(0.62, Math.PI * 2, ease(q.k)) : 0; // as he had them in his bill, and once round
        reeds[i](p, q.x, q.y - hop(q.since), turn);
        drops(p, STANDS[i][0], LINE, ramp(q.since, 0, 0.05));
      });
    }),
    near: picture(p => {
      if (grown > 0) water(p, a, b, 1, f, low);
      for (const n of TAPS) drops(p, x0, 0, ramp(t, at0(n), at0(n + 9)));
      for (const n of LETS) {
        drops(p, x0, 0, ramp(t, at0(n - 21), at0(n - 12)));
        drops(p, x0, 0, ramp(t, at0(n - 11), at0(n - 2)));
      }
      LILIES.forEach((l, i) => lily(p, l, up(i)));
      flower(p, ease(ramp(t, 0.96, 1)));
      STONES.forEach((x, i) => {
        const q = flight(2, x, 1, 14 + i * 3, i * 1.5);
        if (q) pebble(p, q.x, q.y - hop(q.since));
      });
    }),
  };
};
export const POND = {
  ends: [47, 47],
  wall: 2,
  hop: 24,
  seats: [
    { x: 0, up: 3, shared: -14 },
    { x: 22, up: 1 }, // up to his knees
    { x: -47, beside: true, dir: 1 },
    { x: 47, beside: true, dir: -1 },
  ],
  hit: [-46, -9, 46, 1],
  sound: 'splash',
  ms: { in: MS, out: GOES },
  cues: {
    in: [
      ...TAPS.map(f => [f, 'drip']),
      ...LETS.flatMap((f, i) => [
        [f - 20, 'splash'],
        [f, 'whoosh'],
        ...(i < 2 ? [[f + FLIES, 'rustle']] : [0, 1, 2, 3].map(n => [f + FLIES + n * 1.5, 'step'])),
      ]),
      [116, 'bubbles'],
      [124, 'pop'],
    ]
      .sort((a, b) => a[0] - b[0])
      .map(([f, c]) => [(f * MS) / LEN, c]),
    out: [
      [300, 'pop'],
      ...[...LETS].reverse().map(f => [((LEN - f) * GOES) / LEN, 'rustle']),
      ...[...LETS].reverse().map(f => [((LEN - f + 20) * GOES) / LEN, 'splash']),
      ...[...TAPS].reverse().map(f => [((LEN - f - 6) * GOES) / LEN, 'slurp']),
    ].sort((a, b) => a[0] - b[0]),
  },
  loop: LOOP,
  /* Gus helps himself. It is a pond, after all */
  /* at: when his beak is in the water, twice */
  tease: { by: 'gus', plays: 'drink', times: 1, at: [14, 40], x: 33, when: s => s.mood !== 'low', mood: 'low', cue: 'slurp' },
  flows: { low: 'low', down: 700, up: 2400, steps: 8 }, // half of it with each gulp, while his beak is in it, and as long as Dunk is under
  tends: { plays: 'dabble', at: 0.4, mood: '' },
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far) => ({ at: [far - Math.sign(far) * BILL, -1] }),
  pic: s => {
    if (s.k) return coming(s);
    const low = s.level || 0;
    return {
      far: picture(p => {
        water(p, -WIDE, WIDE, -1, s.f, low);
        reeds.forEach((r, i) => r(p, ...STANDS[i], s.low ? 0 : 0.015 * Math.round(Math.sin((s.f / LOOP) * Math.PI * 2 + i))));
      }),
      near: picture(p => {
        water(p, -WIDE, WIDE, 1, s.f, low);
        if (low && s.mood !== 'low') wells(p, s.f);
        LILIES.forEach(l => lily(p, l, 1));
        flower(p, 1);
        for (const x of STONES) pebble(p, x, 1);
      }),
    };
  },
};
