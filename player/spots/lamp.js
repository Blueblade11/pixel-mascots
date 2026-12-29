/* A flat stone under a heat lamp. He fetches both with his tongue: over the edge with it, and up they come, heave by heave. Then
   he taps the switch. When he sleeps it is off, until somebody pecks at the switch. */
import { arc, ease, hash, lerp, picture, ramp, risen, tones } from './draw.js';

const TOP = -9,
  POLE = 34,
  HIGH = -60, // the arm of the lamp
  SWITCH = -19,
  AT = [15, -12], // his mouth, from his feet,
  LOOP = 24,
  MS = 6400;
const [DARK, ROCK, PALE, SHINE] = tones('#a89a8a');
const stone = p => {
  p.part(t => {
    for (let j = 0; j <= 9; j++) {
      const w = 30 - Math.max(0, 2 - j) * 2.5 + Math.min(j, 5) * 0.5;
      for (let i = -w; i <= w; i++)
        t.put(i, TOP + j, j < 2 ? SHINE : i < -w * 0.6 && j < 6 ? PALE : j > 6 || i > w * 0.7 || hash(i * 3 + j * 11) > 0.9 ? DARK : ROCK); // prettier-ignore
    }
  });
  p.rect(-14, -5, 9, 1, '#80725f');
  p.rect(8, -4, 12, 1, '#80725f');
};
const pole = p => {
  p.part(t => {
    t.rect(POLE, HIGH + 4, 2, -HIGH - 5, '#9aa0ae');
    t.rect(POLE, HIGH + 4, 1, -HIGH - 5, '#d5d9e4');
    t.rect(10, HIGH, 25, 2, '#9aa0ae');
    t.rect(10, HIGH, 25, 1, '#d5d9e4');
    t.rect(POLE - 1, HIGH, 3, 4, '#9aa0ae');
  });
  p.block(28, -2, 14, 3, '#4a5568');
};
const head = (p, lit) => {
  p.part(t => {
    for (let j = 0; j < 8; j++) {
      const w = 3 + j * 1.15;
      for (let i = -w; i <= w; i++) t.put(2 + i, HIGH - 2 + j, i < -w * 0.4 ? '#ff9a78' : i > w * 0.5 ? '#a83a42' : '#e2495b');
    }
  });
  p.rect(-6, HIGH + 6, 17, 1, lit ? '#fff0b0' : '#7a2c36');
  p.part(t => t.ell(2, HIGH + 7, 3, 1.6, lit ? '#fff6cf' : '#8a8698'), lit ? '#e0a030' : undefined);
};
const knob = (p, lit) => {
  p.part(t => t.rect(POLE - 1, SWITCH - 3, 4, 7, '#f1ecf4'));
  p.rect(POLE, lit ? SWITCH - 2 : SWITCH + 1, 2, 2, lit ? '#6fdc7a' : '#c8485a');
};
const beam = (p, f) => {
  const y = HIGH + 8;
  p.poly([[-9, y], [13, y], [30, TOP], [-28, TOP]], '#ffe58a55'); // prettier-ignore
  p.poly([[-5, y], [9, y], [18, TOP], [-16, TOP]], '#fff0b055'); // prettier-ignore
  /* dust that floats in the light */
  for (let i = 0; i < 7; i++) {
    const k = (f / LOOP + hash(i)) % 1,
      v = 0.15 + 0.75 * hash(i * 5),
      w = lerp(8, 24, v);
    if (k < 0.8)
      p.put(2 + (hash(i * 3) * 2 - 1) * w + 2 * Math.sin(k * 6.3 + i), lerp(y, TOP, v) - 5 * k, k > 0.15 && k < 0.65 ? '#ffffff' : '#fff6cf99'); // prettier-ignore
  }
};
const lamp = (p, f, lit) => {
  if (lit) beam(p, f);
  pole(p);
  head(p, lit);
  knob(p, lit);
};
/* His tongue, from his mouth to (x, y): over the edge in an arc. k: how far it is out */
const tongue = (p, [x0, y0], [x, y], k) => {
  if (k <= 0) return;
  const mid = [lerp(x0, x, 0.55), Math.min(y0, y) - 10],
    at = t => [0, 1].map(i => (1 - t) ** 2 * [x0, y0][i] + 2 * t * (1 - t) * mid[i] + t * t * [x, y][i]),
    n = Math.ceil(Math.hypot(x - x0, y - y0) * 1.6);
  p.part(t => {
    for (let i = 0; i <= n * k; i++) t.rect(...at(i / n).map(Math.round), 2, 2, '#ff6f91');
    const [u, v] = at(k).map(Math.round);
    t.rect(u - 1, v - 1, 4, 4, '#ff6f91');
    t.rect(u - 1, v - 1, 2, 1, '#ffc2d2');
  }, '#8a2450');
};
/* over the edge, a heave, a heave, another one: how much of it is still below, 1 to 0 */
const heaves = (t, a, b, n) => {
  let k = 0;
  for (let i = 0; i < n; i++) k += ease(ramp(t, a + ((b - a) * i) / n, a + ((b - a) * (i + 0.6)) / n)) / n;
  return 1 - k;
};
/* when he has it out, in parts of the time it takes. His own picture has his mouth open at the same moments (lamp in his drawings) */
export const LICKS = [
  [0.04, 0.36],
  [0.42, 0.78],
  [0.84, 0.92],
];
const out = (t, [a, b]) => Math.min(ease(ramp(t, a, a + 0.05)), 1 - ease(ramp(t, b - 0.04, b)));
const coming = ({ t, f, at }) => {
  const low = 16 * heaves(t, 0.12, 0.31, 3),
    deep = (4 - HIGH) * heaves(t, 0.5, 0.73, 4),
    lit = t > 0.89;
  return {
    far: picture(p => {
      if (t > 0.49) risen(p, deep, q => lamp(q, f, lit));
      if (t > 0.11) risen(p, low, stone);
      if (!at) return;
      const [a, b, c] = LICKS.map(l => out(t, l));
      if (a > 0) tongue(p, at, [-26, Math.min(4, TOP + low)], a);
      if (b > 0) tongue(p, at, [8, Math.min(4, HIGH + deep)], b);
      if (c > 0) tongue(p, at, [POLE - 2, SWITCH], c);
    }),
  };
};

export const LAMP = {
  ends: [33, 42],
  wall: 0,
  hop: 20,
  side: -1, // on the other side there is the lamp
  seats: [
    { x: -1, up: 9, own: true, dir: 1 },
    { x: -36, beside: true, dir: 1 },
  ],
  hit: [-33, TOP - 1, 42, 1],
  sound: 'knock',
  ms: { in: MS, out: 5600 },
  cues: {
    in: [[250, 'whoosh'], [800, 'scrape'], [1210, 'scrape'], [1620, 'scrape'], [2050, 'thump'], [2700, 'whoosh'], [3220, 'creak'], [3580, 'creak'], [3950, 'creak'], [4320, 'creak'], [4700, 'clang'], [5450, 'whoosh'], [5700, 'tick']], // prettier-ignore
    out: [[450, 'whoosh'], [620, 'tick'], [1300, 'whoosh'], [1700, 'creak'], [2100, 'creak'], [2500, 'creak'], [3600, 'whoosh'], [4000, 'scrape'], [4500, 'scrape']], // prettier-ignore
  },
  loop: LOOP,
  /* he turns it off before he goes to sleep, with his tongue. ms: how long that takes, off: when it is dark */
  flicks: { plays: 'flick', ms: 700, off: 0.5, cue: 'tick' },
  /* Gus pecks at the switch when it is off, and it is on again until he who sleeps there has had enough of it */
  tease: { by: 'gus', plays: 'snap', times: 1, at: 9, x: POLE, when: s => s.dark, mood: 'lit', cue: 'tick' },
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far) => ({ at: [far - Math.sign(far) * AT[0], AT[1]] }),
  pic: s => {
    if (s.k) return coming(s);
    return {
      far: picture(p => {
        lamp(p, s.f, s.mood === 'lit' || (!s.asleep && s.mood !== 'off'));
        stone(p);
      }),
      near: s.flick ? picture(p => tongue(p, [14, TOP - 12], [POLE - 2, SWITCH], s.flick)) : null,
    };
  },
};
