/* A wooden tub with warm water. It is far too heavy for the bird, and the bird brings it all the same: up from behind the edge, on
   a rope, in four heaves. It takes it away again by standing on it. */
import { INK, arc, disc, ease, hash, lerp, mix, picture, ramp, risen, steam, stick } from './draw.js';

const HIGH = 15,
  TOP = 35, // half as wide as it is at its rim
  FOOT = 31,
  DEEP = 5, // how much of the round rim you see
  LOOP = 16;
const LINE = -HIGH - DEEP; // the middle of its rim

const back = p => {
  p.part(q => disc(q, 0, LINE, TOP + 1, DEEP + 1, '#8a5a34'));
  disc(p, 0, LINE, TOP - 1, DEEP - 1, '#7cc8de');
};
const side = (u, i, j) => {
  const n = Math.floor((u + 1) * 8),
    gap = (u + 1) * 8 - n < 0.13,
    c = '#b97a48';
  if (j === 5 || j === 6 || j === 12 || j === 13) return u < -0.5 ? '#e8c070' : u > 0.5 ? '#8a6430' : '#c09448';
  if (gap) return mix(c, INK, 0.45);
  return u < -0.55 ? mix(c, '#fff0cf', 0.3) : u > 0.6 ? mix(c, INK, 0.3) : n % 2 ? c : mix(c, '#fff0cf', 0.1);
};
const front = p => {
  p.part(q => {
    for (let y = LINE; y <= 0; y++)
      for (let x = -TOP; x <= TOP; x++) {
        const v = (y - LINE) / -LINE,
          u = x / lerp(TOP, FOOT, v);
        if (Math.abs(u) > 1) continue;
        const c = Math.sqrt(1 - u * u) * DEEP,
          a = LINE + c,
          b = (c - DEEP) / 2;
        if (y >= a && y <= b - 0.15) q.put(x, y, side(u, x, Math.round(((y - a) / (b - a)) * HIGH)));
      }
  });
  p.part(q => {
    for (let x = -TOP - 1; x <= TOP + 1; x++) {
      const u = x / (TOP + 1),
        c = Math.sqrt(Math.max(0, 1 - u * u)) * DEEP;
      for (let j = 0; j < 3; j++) q.put(x, LINE + c + j - 1, j === 0 ? '#ecc08a' : u > 0.5 ? '#96603a' : '#d69a62');
    }
  });
  /* the towel hangs over the rim */
  p.part(t => {
    t.rect(11, -16, 10, 11, '#f6f1f4');
    t.rect(11, -16, 2, 11, '#ffffff');
    t.rect(11, -9, 10, 2, '#6cc4ec');
    t.rect(19, -16, 2, 11, '#d5cfe0');
  });
};
const yuzu = (p, x, y) =>
  p.part(t => {
    disc(t, x, y, 2.6, 2.2, '#ffc83d');
    t.put(x - 1, y - 1, '#fff0b0');
    t.put(x, y - 2, '#6fbf5a');
  }, '#8a5a1c');
/* the light on the water goes round, and what floats in it bobs. rough: how much it is stirred up, 0 to 1 */
const light = (p, f, y, n, rough = 0) => {
  for (let i = 0; i < n; i++) {
    const u = hash(i * 3 + n) * 2 - 1,
      v = hash(i * 7 + n) * 2 - 1,
      k = Math.round((1.5 + rough * 2) * Math.sin(((f + i * 5) / LOOP) * Math.PI * 2));
    if (u * u + v * v < 0.8) p.rect(u * 30 + k, y + v * 3, 2 + hash(i) * 4, 1, i % 3 ? '#bfeaf4' : '#ffffff');
  }
};
const bob = (f, s) => Math.round(0.8 * Math.sin((f / LOOP) * Math.PI * 2 + s));
const far = (p, f, rough) => {
  back(p);
  light(p, f, LINE, 13, rough);
};
/* the water in front of whoever sits in it: only a strip of it, down to the rim */
const near = (p, f, rough) => {
  for (let x = -TOP + 2; x <= TOP - 2; x++) {
    const c = Math.sqrt(1 - (x / (TOP - 1)) ** 2) * (DEEP - 1);
    if (c > 1) p.rect(x, LINE + c - 2, 1, 3, '#8ed6e6');
  }
  for (const [x, s] of [
    [-28, 0],
    [20, 2],
    [27, 4],
  ])
    yuzu(p, x, LINE + 2 + (x === 20 ? 2 : 0) + bob(f, s) + (rough ? 1 : 0));
  front(p);
};
/* how far it is still down behind the edge, t from 0 to 1 */
const DOWN = HIGH + DEEP + 9,
  HEAVES = [0.26, 0.38, 0.5, 0.62];
const deep = t =>
  DOWN - HEAVES.reduce((n, a) => n + ease(ramp(t, a, a + 0.08)) * (DOWN / 4 + 0.75), 0) + 3 * ramp(t, 0.72, 0.75) ** 2;
const drops = (p, t) => {
  const k = ramp(t, 0.76, 0.9);
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < 9; i++) {
    const s = i % 2 ? 1 : -1;
    p.rect(
      s * (8 + i * 3 + 12 * k),
      LINE - 14 * arc(k) * (0.5 + hash(i) * 0.7) + 14 * k * k,
      1,
      2,
      i % 3 ? '#8ed6e6' : '#ffffff',
    );
  }
};
/* from: where the bird sits when it doesn't work. Out to the tub, down behind the edge, up with the rope, and home again */
const flight = (t, [x, y], low) => {
  const grip = LINE - 25 + low;
  if (t < 0.13) return [lerp(x, 0, ease(ramp(t, 0, 0.13))), y - 12 * arc(ramp(t, 0, 0.13)) - 10 * ramp(t, 0, 0.13)];
  if (t < 0.2) return [0, lerp(y - 10, 14, ramp(t, 0.13, 0.2) ** 2)];
  if (t < 0.26) return [0, lerp(14, grip, ease(ramp(t, 0.21, 0.26)))];
  if (t < 0.8) return [0, grip - 3 * arc(HEAVES.reduce((n, a) => n || (t > a && t < a + 0.09 ? (t - a) / 0.09 : 0), 0))];
  const k = ease(ramp(t, 0.8, 1));
  return [lerp(0, x, k), lerp(grip, y, k) - 10 * arc(k)];
};
const coming = ({ t, f, bird }) => {
  const low = deep(t),
    seen = t > 0.24,
    pulls = t > 0.24 && t < 0.79,
    [x, y] = bird ? flight(t, bird.at, low) : [0, 0],
    flies = p => {
      if (!bird) return;
      risen(p, 0, q => {
        if (pulls)
          q.line(
            [
              [x, y + 5],
              [x, Math.min(LINE + low, 0)],
            ],
            '#a5743f',
          );
        const b = bird.draw(f * 2);
        stick(q, b.px, b.w, x - b.x, y - b.y, t < 0.8 ? bird.at[0] < 0 : bird.at[0] > 0);
      });
    };
  return {
    far: picture(p => {
      if (seen) risen(p, low, q => far(q, f, 1));
      flies(p);
    }),
    near: picture(p => {
      if (seen) risen(p, low, q => near(q, f, 1));
      drops(p, t);
    }),
  };
};

export const TUB = {
  ends: [36, 36],
  wall: -LINE - 5, // how high its near side is, which whoever climbs in has to be over
  hop: 34,
  seats: [
    { x: 0, up: 8, shared: -4 }, // where it is with somebody else in it
    { x: 19, up: 12 },
  ],
  hit: [-36, LINE - 5, 36, 1],
  sound: 'splash',
  ms: { in: 5200, out: 4200 },
  cues: { in: [[600, 'flap'], [1000, 'splash'], ...HEAVES.map(a => [a * 5200, 'creak']), [3900, 'thump'], [4000, 'splash'], [4400, 'flap']], out: [[300, 'flap'], [1300, 'creak'], [2100, 'creak'], [3000, 'splash'], [3500, 'flap']] }, // prettier-ignore
  loop: LOOP,
  /* he waits without his bird while it works. As soon as something else calls him it is back on his head, and no longer at the tub */
  calls: () => ({ id: 'quiet', nobird: true }),
  with: (p, far, still) => {
    const { pack } = p,
      o = { fly: 1, ...p.player.dress },
      k = p.dir * -pack.faces < 0 ? 1 : -1, // which way round he is drawn
      [x, y] = pack.spot.bird(o);
    return {
      bird: () =>
        still() && {
          at: [far + k * x, y],
          draw: f => ({ px: pack.draw('bird', f % 60, o), w: pack.W, x: 52, y: 41 }),
        },
    };
  },
  /* what it looks like. k: whether it comes (in), goes (out) or stands there; t: how far, 0 to 1; f counts pictures */
  pic: s => {
    if (s.k) return coming(s);
    return {
      far: picture(p => far(p, s.f, 0)),
      near: picture(p => {
        near(p, s.f, 0);
        if (s.low) return;
        steam(p, -31, LINE - 5, 18, s.f, LOOP, 1);
        steam(p, 30, LINE - 5, 20, s.f, LOOP, 2);
      }),
    };
  },
};
