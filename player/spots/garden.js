/* A front garden: a lawn, a fence, a letterbox and a small tree. It comes out of his door like a carpet, rolls out, and whatever it
   has rolled over stands up. When Gus has had the flowers, he waters it and they grow again. */
import { arc, clamp01, ease, hash, lerp, mix, picture, ramp, stands } from './draw.js';
import { crown } from '../backgrounds/brushes.js';

const LEFT = -41,
  RIGHT = 41,
  AT = [4, -12], // his door, from his feet,
  LOOP = 24,
  MS = 6200;
const FLOWERS = [[-22, '#ff8fa8'], [-16, '#ffd45e'], [20, '#ffd45e'], [32, '#ff8fa8']]; // prettier-ignore
const lawn = (p, to) =>
  p.part(t => {
    for (let x = LEFT; x <= to; x++) {
      const h = 4 + hash(x) * 1.4;
      t.rect(x, -h, 1, h + 1, hash(x * 3) > 0.6 ? '#7cc864' : '#5fae50');
    }
  });
const path = (p, to) => {
  if (to < -11) return;
  p.part(t => {
    for (let x = -11; x <= Math.min(7, to); x++) t.rect(x, -2, 1, 3, (x + 30) % 6 === 0 ? '#9a94a4' : '#c4bccc');
  });
};
const tree = (p, sway) => {
  p.part(t => {
    t.rect(27, -24, 3, 22, '#7a5638');
    t.rect(27, -24, 1, 22, '#a67c52');
  });
  p.part(t => crown(t, 28 + sway, -32, 11, '#4f9f4a', 2, 0.95));
  for (const [x, y] of [[23, -34], [31, -37], [29, -28], [35, -30]]) p.ell(x + sway, y, 1.2, 1.2, '#e2495b'); // prettier-ignore
};
const letterbox = p => {
  p.part(t => t.rect(-37, -24, 2, 24, '#8a5f3c'));
  p.part(t => {
    t.rect(-43, -31, 13, 8, '#3f86c0');
    t.rect(-43, -31, 13, 1, '#8ed0f4');
    t.rect(-32, -30, 2, 7, '#2b5f90');
  });
  p.part(t => {
    t.rect(-30, -35, 1, 6, '#e2495b');
    t.rect(-30, -35, 3, 2, '#e2495b');
  });
  p.rect(-40, -28, 6, 1, '#1c3a60');
};
const fence =
  ([a, b]) =>
  p => {
    p.part(t => {
      t.rect(a, -10, b - a, 2, '#f6f1f4');
      t.rect(a, -5, b - a, 2, '#d5cfe0');
    });
    for (let x = a; x <= b - 3; x += 6)
      p.part(t => {
        t.rect(x, -13, 3, 14, '#ffffff');
        t.rect(x + 2, -12, 1, 13, '#cfc8da');
        t.put(x + 1, -14, '#ffffff');
      });
  };
/* k: how far it has grown */
const flower = (p, x, c, k) => {
  if (k <= 0) return;
  const top = Math.round(-12 - 7 * k);
  p.rect(x, top + 2, 1, -11 - top, '#3f8449');
  if (k < 0.6) return p.part(t => t.rect(x, top, 1, 2, mix(c, '#3f8449', 0.4)));
  p.part(t => {
    t.rect(x - 1, top, 3, 1, c);
    t.rect(x, top - 1, 1, 3, c);
  });
  p.put(x, top, '#fff6ea');
};
/* what is left where one was: a stump and some earth on the fence */
const hole = (p, x) => {
  p.rect(x, -14, 1, 2, '#3f8449');
  for (let i = 0; i < 4; i++) p.put(x - 2 + i * 1.4, -11 + hash(x + i) * 8, '#7a5230');
  p.part(t => t.rect(x - 2, -1, 5, 2, '#7a5230'));
};
/* grown: how far each of them is, 0 for one that is gone, null for one that isn't there yet */
const flowers = (p, grown) =>
  FLOWERS.forEach(([x, c], i) => {
    const k = grown(i);
    if (k === null) return;
    if (k > 0) flower(p, x, c, k);
    else hole(p, x);
  });

const roll = (p, x, r, y = -r) => {
  p.part(t => {
    t.ell(x, y, r + 0.35, r + 0.35, '#5fae50');
    if (r > 2.5) t.ell(x, y, r - 1.4, r - 1.4, '#a07850');
    if (r > 4) t.ell(x, y, r - 3, r - 3, '#5fae50');
  });
};
/* It is thrown out in the first moment, and rolls until ROLLED (lawn in his drawings) */
export const THROWN = [0.06, 0.13],
  ROLLED = 0.6;
const coming = ({ t, at }) => {
  const [x0, y0] = at || [-60, -12],
    air = ramp(t, ...THROWN),
    k = ramp(t, THROWN[1] + 0.03, ROLLED),
    x = Math.round(lerp(LEFT, RIGHT, k)),
    up = v => {
      /* it stands up when the roll is past it */
      const when = THROWN[1] + 0.03 + (ROLLED - THROWN[1] - 0.03) * clamp01((v - LEFT) / (RIGHT - LEFT)) + 0.05,
        n = ramp(t, when, when + 0.07);
      return n <= 0 ? 0 : ease(n) + 0.12 * arc(n);
    };
  return {
    far: picture(p => {
      if (air < 1) return;
      stands(p, up(28), q => tree(q, 0));
      lawn(p, x);
    }),
    near: picture(p => {
      if (air > 0 && air < 1) roll(p, lerp(x0, LEFT, air), 6, lerp(y0, -6, air * air) - 6 * arc(air));
      if (air < 1) return;
      path(p, x);
      stands(p, up(-26), fence([-40, -14]));
      stands(p, up(26), fence([12, 40]));
      stands(p, up(-37), letterbox);
      flowers(p, i => ease(ramp(t, 0.76 + i * 0.04, 0.84 + i * 0.04)) || null);
      if (k < 1) roll(p, x, lerp(6, 1.5, k));
    }),
  };
};

export const GARDEN = {
  ends: [44, 42],
  wall: 13,
  hop: 26,
  side: -1,
  seats: [
    { x: -1, up: 2, own: true, dir: -1 },
    { x: 46, beside: true, dir: -1 },
    { x: -50, beside: true, dir: 1 },
  ],
  hit: [-44, -13, 41, 1],
  sound: 'rustle',
  ms: { in: MS, out: 4800 },
  cues: {
    in: [[400, 'whoosh'], [820, 'thump'], [1100, 'rustle'], [1500, 'pop'], [2100, 'pop'], [3300, 'pop'], [3700, 'rustle'], [4900, 'pop'], [5200, 'pop'], [5500, 'pop']], // prettier-ignore
    out: [
      [300, 'pop'],
      [900, 'pop'],
      [1900, 'rustle'],
      [2600, 'pop'],
      [3300, 'pop'],
      [4200, 'whoosh'],
    ],
  },
  loop: LOOP,
  /* Gus likes flowers too. They stay away until he who lives there has watered it */
  tease: { by: 'gus', plays: 'snap', times: 3, at: 9, x: 32, when: s => s.mood !== 'bare', mood: 'bare', cue: 'pop' },
  tends: { plays: 'garden', at: 0.5, mood: '' },
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far) => ({ at: [far - Math.sign(far) * AT[0], AT[1]] }),
  pic: s => {
    if (s.k) return coming(s);
    return {
      far: picture(p => {
        tree(p, s.low ? 0 : Math.round(0.7 * Math.sin((s.f / LOOP) * Math.PI * 2)));
        lawn(p, RIGHT);
      }),
      near: picture(p => {
        path(p, RIGHT);
        fence([-40, -14])(p);
        fence([12, 40])(p);
        letterbox(p);
        flowers(p, i => (s.mood === 'bare' ? (i < 2 ? 1 : 0) : 1));
      }),
    };
  },
};
