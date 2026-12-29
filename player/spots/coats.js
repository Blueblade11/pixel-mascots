/* The coat stand, on a rug. It is his best friend, and he tells it everything. All of it has been in his wool: he digs out the
   rug and rolls it out with his nose, then the coat stand, and at last its coat, so it isn't cold. Gus has a way of putting the
   hat on it crooked, and he never knows how it gets straight again: he leans on it when he talks. */
import { arc, ease, lerp, mix, picture, piece, ramp } from './draw.js';

const WIDE = 46,
  STAND = -25, // where it stands, from the middle of the rug
  LOOP = 24,
  LEN = 144, // pictures his part of it takes (furnish in his drawings)
  MS = (LEN / 16) * 1000,
  GOES = (108 / 16) * 1000;
/* the pictures in which he lets go of something, and those in which he pushes the rug with his nose */
export const LETS = [38, 88, 126],
  ROLLS = [46, 62],
  FLIES = 9;
const RED = '#c84a58',
  TEAL = '#3f7f8c',
  GOLD = '#ffc83d',
  CREAM = '#f1e3c4',
  WOOD = '#8a5f3c';

/* the rug from its right end as far as x. Its far side is a little shorter, so it lies on the ground */
const rug = (p, from = -WIDE) => {
  p.part(t => {
    for (let j = 0; j <= 4; j++) {
      const w = 40 + j * 1.5;
      for (let x = Math.max(-w, from); x <= w; x++) {
        const k = Math.abs(x) % 14;
        t.put(x, -3 + j, Math.abs(x) > w - 4 ? CREAM : k < 3 ? GOLD : k < 7 ? RED : TEAL);
      }
    }
    for (let j = 0; j <= 4; j += 2) {
      if (from <= -WIDE) t.rect(-44 - j, -3 + j, 3, 1, CREAM);
      t.rect(41 + j, -3 + j, 3, 1, CREAM);
    }
  });
};
/* what is still rolled up, seen from its end */
const roll = (p, x, y, r, turn) =>
  p.part(t => {
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++) {
        const d = Math.hypot(i, j);
        if (d > r + 0.3) continue;
        const ring = (((d + ((Math.atan2(j, i) + turn) / Math.PI) * 1.5) % 3) + 3) % 3;
        t.put(x + i, y + j, ring < 1 ? CREAM : ring < 2 ? RED : TEAL);
      }
  });
/* around its middle, which is 25 above the ground */
const MID = 25;
const pole = (p, x, y) => {
  y += MID;
  p.part(t => {
    t.rect(x - 1, y - 50, 3, 49, WOOD);
    t.rect(x - 1, y - 50, 1, 49, '#c99a63');
    for (const [c, d] of [[WOOD, -1], ['#6e4530', 0]]) for (const s of [-1, 1]) t.line([[x + s * 9 - (s > 0 ? 1 : 0), y + d], [x + s, y - 6 + d]], c); // prettier-ignore
  });
  p.part(t => {
    t.rect(x - 10, y - 41, 2, 4, '#a87044');
    t.rect(x - 10, y - 38, 21, 2, WOOD);
    t.rect(x + 9, y - 41, 2, 4, '#a87044');
  });
};
const bare = piece(p => pole(p, 0, 0), 34);
/* the coat with its scarf, around the middle of the coat */
const coat = piece(p => {
  p.part(t => {
    for (let j = 0; j < 21; j++) {
      const w = 5 + j * 0.16;
      t.rect(-w, -10 + j, w * 2 + 1, 1, '#4f6fa8');
      t.rect(-w, -10 + j, 2, 1, '#8fb0e0');
      t.rect(w - 2, -10 + j, 3, 1, '#36507e');
    }
  });
  p.rect(0, -9, 1, 20, '#36507e');
  for (const y of [-4, 1, 6]) p.put(2, y, '#ffd45e');
  p.part(t => {
    t.rect(-5, -12, 12, 3, GOLD);
    t.rect(-4, -10, 3, 10, GOLD);
    t.rect(-4, -1, 3, 1, '#d99526');
  });
}, 18);
const hat = (p, x, y, a, askew) => (askew ? tipped(p, x + 4, y + 2, a + 0.5) : tipped(p, x, y, a));
const tipped = piece(p => {
  p.part(t => {
    t.rect(-8, 0, 16, 2, '#5a4a5c');
    t.rect(-5, -6, 10, 6, '#5a4a5c');
    t.rect(-5, -6, 2, 6, '#8a7a8c');
  });
  p.rect(-5, -2, 10, 1, '#e2495b');
}, 14);
const HANGS = -27, // the middle of the coat, from the ground
  TOP = -51;

const hop = (since, high = 3) => (since > 0 && since < 0.03 ? high * arc(since / 0.03) : 0);
/* what is behind him already hasn't come out of his wool yet */
const before = (p, x) => ({ put: (u, v, c) => u < x && p.put(u, v, c) });
const coming = ({ t, x: x0 = 70, lips, has, mood }) => {
  const f = t * LEN,
    /* Something he has under his wool, in his mouth or on its way to [x, y]. u, v: its middle from his lips */
    where = (n, [u, v], [x, y], high) => {
      const from = LETS[n],
        k = ramp(f, from, from + FLIES),
        [a, b] = lips(Math.min(f, from)),
        out = ease(ramp(f, from - 16, from - 6));
      if (f < from - 18 || (f < from && !has) || out < (n === 1 ? 0.25 : 0.3)) return null;
      if (f < from) return { x: x0 + lerp(n === 1 ? 18 : 4, a + u, out), y: lerp(-16, b + v, out), out, k: 0, since: 0 };
      return { x: lerp(x0 + a + u, x, k), y: lerp(b + v, y, k * k) - high * arc(k), out, k, since: t - (from + FLIES) / LEN };
    },
    r = 6,
    r0 = where(0, [-1, 4], [WIDE - 4, -r], 4),
    out = ease(ramp(f, ...ROLLS)),
    s = where(1, [0, 0], [STAND, -MID], 14),
    c = where(2, [-1, 11], [STAND, HANGS], 22),
    late = s?.k === 1 ? s.since : 1,
    lean = late < 0.09 ? 0.16 * Math.sin(late * 230) * (1 - late / 0.09) : 0;
  return {
    far: picture(p => {
      if (out > 0) {
        const x = lerp(WIDE - 4, -WIDE + 2, out),
          q = Math.round(lerp(r, 2, out));
        rug(p, out < 1 ? x : -WIDE);
        if (out < 1) roll(p, x, -q, q, out * -14);
      } else if (r0) roll(p, r0.x, r0.y - hop(r0.since), r, 0);
      if (s) {
        const y = s.y - hop(s.since, 2),
          x = s.x + lean * MID,
          a = s.k === 1 ? lean : s.k > 0 ? -s.k * Math.PI * 2 : (-Math.PI / 2) * (1 - ease(ramp(s.out, 0.5, 1))),
          q = s.out < 1 ? before(p, x0 + 16) : p;
        bare(q, x, y, a);
        hat(q, x + Math.sin(a) * 26, y - Math.cos(a) * 26, a, mood === 'askew');
      }
      if (c)
        coat(c.out < 1 ? before(p, x0 + 16) : p, c.x, c.y - hop(c.since, 2), c.k < 1 ? 0.5 * Math.sin(c.k * 9) * (1 - c.k) : 0);
    }),
  };
};

export const COATS = {
  ends: [48, 48],
  wall: 0,
  hop: 20,
  side: 1, // he comes from the end the coat stand isn't at
  walks: true, // it is a rug
  seats: [
    { x: 9, up: 0, own: true, dir: -1 },
    { x: 48, beside: true, dir: -1 },
    { x: -48, beside: true, dir: 1 },
    { x: 48, beside: true, dir: -1, next: 1 },
  ],
  hit: [-WIDE, -5, WIDE, 1],
  sound: 'rustle',
  ms: { in: MS, out: GOES },
  cues: {
    in: [
      [10, 'rustle'],
      [LETS[0] + FLIES, 'thump'],
      [ROLLS[0], 'unfold'],
      [66, 'rustle'],
      [LETS[1], 'whoosh'],
      [LETS[1] + FLIES, 'knock'],
      [106, 'rustle'],
      [LETS[2], 'flap'],
      [LETS[2] + FLIES, 'rustle'],
    ].map(([f, c]) => [(f * MS) / LEN, c]),
    out: [
      [LETS[2] + FLIES, 'rustle'],
      [LETS[2] - 8, 'rustle'],
      [LETS[1] + FLIES, 'pop'],
      [LETS[1] - 8, 'rustle'],
      [ROLLS[1], 'unfold'],
      [LETS[0] - 6, 'rustle'],
    ].map(([f, c]) => [((LEN - f) * GOES) / LEN, c]),
  },
  loop: LOOP,
  /* Gus gives it a push, and the hat sits crooked */
  tease: {
    by: 'gus',
    plays: 'snap',
    times: 1,
    at: 9,
    x: -31,
    side: -1,
    when: s => s.mood !== 'askew',
    mood: 'askew',
    cue: 'knock',
  },
  tends: { plays: 'confide', at: 0.72, mood: '' },
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, x, still) => ({ more: () => ({ x, lips: p.pack.spot.lips, has: still() }) }),
  pic: s => {
    if (s.k) return coming(s);
    return {
      far: picture(p => {
        rug(p);
        bare(p, STAND, -MID);
        coat(p, STAND, HANGS);
        hat(p, STAND, TOP, 0, s.mood === 'askew');
      }),
    };
  },
};
