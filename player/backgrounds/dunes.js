/* Noodle's place: the desert once the sun is gone, which is when a fennec gets up. There is water with palms round it, and the
   way into his den, with a light on. Wires of every colour come out of the sand and go in there. Nobody knows where they start. */
import {
  B,
  HIGH,
  L,
  R,
  T,
  bump,
  disc,
  full,
  hash,
  high,
  mix,
  mod,
  rough,
  shadow,
  sheet,
  sky,
  stars,
  stone,
  th,
  tones,
} from './brushes.js';
import { pebbles, tufts } from './nature.js';

export const MOON = [122, 27];
/* the water: its middle, and how far it goes to the sides and to the front */
export const POOL = [30, 88, 38, 6];
const inPool = (x, y, more = 0) => ((x - POOL[0]) / (POOL[2] + more)) ** 2 + ((y - POOL[1]) / (POOL[3] + more * 0.4)) ** 2 < 1;
/* the wires: colour, where they come out of the sand, how they lie, and all of them end in the den */
export const WIRES = [
  ['#ff8fb0', [[108, 101], [118, 101], [130, 103], [142, 97], [152, 92]]], // prettier-ignore
  ['#ffd45e', [[122, 95], [131, 91], [140, 94], [152, 90]]], // prettier-ignore
  ['#6cc4f4', [[88, 97], [97, 100], [110, 96], [124, 99], [140, 99], [152, 94]]], // prettier-ignore
];
/* every pixel of such a line, one after the other */
export const along = pts => {
  const out = [],
    at = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++)
    for (let k = 0; k < 16; k++) {
      const t = k / 16,
        [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)],
        [x, y] = [0, 1].map(n =>
          Math.round(
            0.5 *
              (2 * b[n] +
                (c[n] - a[n]) * t +
                (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t +
                (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3),
          ),
        ),
        q = out[out.length - 1];
      if (!q || q[0] !== x || q[1] !== y) out.push([x, y]);
    }
  return out;
};
const palm = (p, x, y, h, lean, seed) => {
  shadow(p, x + 2, y + 1, 18);
  const at = j => x + lean * (j / h) ** 1.7,
    tx = at(h),
    ty = y - h;
  p.part(t => {
    const [a, b, d] = tones('#8a6478');
    for (let j = 0; j <= h; j++) {
      const w = j < 4 ? 3 : 2;
      for (let i = -w; i <= w - 1; i++) t.put(at(j) + i, y - j, j % 4 === 0 ? a : i > w - 3 ? d : b);
    }
  });
  /* leaves: each a bow with fingers that hang down from it */
  for (const [dx, dy, c] of [
    [-19, 6, '#2c5a62'],
    [19, 7, '#2c5a62'],
    [-13, -4, '#3a7468'],
    [15, -3, '#3a7468'],
    [-8, 12, '#3a7468'],
    [9, 13, '#48886c'],
    [2, -9, '#48886c'],
  ])
    p.part(t => {
      const [a, b, d] = tones(c);
      for (let i = 0; i <= 14; i++) {
        const u = i / 14,
          px = tx + dx * u,
          py = ty + dy * u * u - Math.sin(u * Math.PI) * 5,
          long = Math.sin(Math.min(1, u * 1.25 + 0.12) * Math.PI) * 4 + 1;
        for (let k = 0; k < long; k++) t.put(px, py + k, k < 1 ? d : (i + k + seed) % 3 ? b : a);
      }
    });
  p.part(t => (t.ell(tx - 2, ty + 3, 2, 2, '#a86a4c'), t.ell(tx + 2, ty + 4, 2, 2, '#c4805a')));
};

export function dunes(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#141a4c', '#1e2460', '#2c2f78', '#433c8c', '#66499a', '#8f5aa0', '#c07298', '#e89a94'], 80);
  stars(p, 90, 58, ['#ffffff', '#c8ccff', '#8f94e0'], 7);
  high(p, ['#6a62b8', '#5a54a8', '#433f90', '#36347e']);
  p.glow(MOON[0], MOON[1], 34, 30, '#cfd4ff', 0.3);
  disc(p, ...MOON, 12, '#f4f0ff');
  for (const [x, y, r] of [
    [-4, -3, 3],
    [4, 3, 2.4],
    [3, -6, 1.6],
    [-5, 5, 1.6],
  ])
    disc(p, MOON[0] + x, MOON[1] + y, r, '#d6d2f0');
  /* dunes: the moon stands to the right of the middle, so the other side of each crest is dark */
  const dune = (seed, base, tall, long, c, night) => {
    const [a, b, d, e] = tones(c),
      dark = mix(a, night, 0.5);
    for (let x = L; x < R; x++) {
      const y0 = Math.round(base - bump(x, seed, long) * (tall - T * 0.06));
      for (let y = y0; y < B; y++) {
        const q = x + (y - y0) * 1.7,
          s = bump(q + 2, seed, long) - bump(q - 2, seed, long) + (th(x, y) - 0.5) * 0.02,
          w = mod(y + Math.sin(x / 8 + y / 3) * 1.6, 5) < 1;
        p.put(x, y, y === y0 ? e : s > 0.012 ? (w ? mix(dark, b, 0.4) : dark) : w ? mix(b, a, 0.25) : y - y0 < 4 ? d : b);
      }
    }
  };
  dune(6, 74, 17, 58, '#8a5c96', '#2c2468');
  dune(3, 80, 15, 44, '#b0708e', '#3a2a6c');
  dune(12, 87, 9, 60, '#cf8d86', '#4a3070');
  /* the sand in front, combed by the wind */
  for (let x = L; x < R; x++) {
    const edge = 84 + Math.round(rough(x, 14, 40) * 4);
    for (let y = edge; y < B; y++) {
      const u = (y - edge) / (HIGH - edge),
        w = mod(y + Math.sin(x / 9 + y / 4) * 1.8, 4.5) < 1;
      p.put(x, y, y === edge ? '#ffd8b4' : w ? mix('#c98a80', '#a8708a', u) : mix('#e4a88c', '#cb8e8c', u));
      if (y > edge + 4 && hash(x * 3.7 + y * 9) > 0.985) p.put(x, y, '#ffe6c8');
    }
  }
  pebbles(p, 14, 96, B - 2, '#a8708a', { seed: 5 });
  /* the water, with a bank of green round it and the moon in it */
  for (let y = 78; y < 98; y++)
    for (let x = POOL[0] - 52; x < POOL[0] + 52; x++) {
      if (inPool(x, y)) {
        const k = (y - POOL[1] + POOL[3]) / (POOL[3] * 2);
        p.put(x, y, !inPool(x, y - 1) ? '#1a2458' : mix('#8a68b0', '#2c3c88', k + (th(x, y) - 0.5) * 0.3));
      } else if (inPool(x, y, 3 + rough(x, 3, 6) * 3)) p.put(x, y, hash(x + y * 5) > 0.6 ? '#4c7a6c' : '#3a6464');
    }
  for (const [y, w] of [
    [85, 5],
    [87, 9],
    [89, 7],
    [91, 4],
  ])
    p.rect(POOL[0] + 12 - w / 2, y, w, 1, '#f0ecff');
  tufts(p, 26, 82, 97, ['#2c5458', '#4c7a6c', '#7fae84'], { seed: 8, skip: (x, y) => !inPool(x, y, 9) || inPool(x, y, 1) });
  palm(p, 8, 84, 40 - Math.round(T * 0.2), 9, 1);
  palm(p, -4, 90, 28, -8, 2);
  if (more > 24) {
    palm(p, 236, 92, 36, 8, 3);
    palm(p, -50, 96, 34, 7, 4);
    stone(p, 262, 99, 18, 9, '#8a6090');
  }
  /* the den: a heap of sand with a round way in, and a light on */
  shadow(p, 165, 97, 66);
  /* two stones stand on it. From here they look like something */
  for (const [x, lean] of [
    [147, -9],
    [178, 11],
  ])
    p.part(t => {
      const [a, b, d] = tones('#c07c80');
      for (let j = 0; j < 34; j++) {
        const u = j / 33,
          half = Math.sin(Math.min(1, u * 0.9 + 0.06) * Math.PI * 0.62) * 9,
          cx = x + lean * (1 - u);
        for (let i = -half; i <= half; i++)
          t.put(cx + i, 46 + j, i > half - 2.5 ? a : i < -half + 2 ? d : Math.abs(i) < half - 4 ? '#8c5474' : b);
      }
    });
  p.part(t => {
    const [a, b, d, e] = tones('#d8988a');
    for (let x = 122; x <= 212; x++) {
      const u = (x - 165) / 45,
        top = 97 - Math.cos((u * Math.PI) / 2) ** 1.25 * 32 - rough(x, 9, 11) * 2;
      for (let y = Math.round(top); y < 97; y++) {
        const w = mod(y + Math.sin(x / 7 + y / 3) * 1.5, 5) < 1,
          night = x - 172 - (y - 66) * 0.55 + rough(y, 4, 6) * 3 > 0;
        t.put(x, y, y < top + 1 ? e : night ? (w ? mix(a, b, 0.6) : mix(a, b, 0.35)) : y < top + 4 ? d : w ? mix(b, a, 0.3) : b);
      }
    }
  }, '#5a3458');
  p.ell(160, 84, 14, 13, '#7c4a62');
  p.ell(160, 85, 12, 12, '#3a2038');
  p.ell(160, 87, 10, 10, '#6a3a3c');
  p.ell(161, 89, 7, 8, '#b86a40');
  p.glow(160, 88, 26, 20, '#ffb45a', 0.55);
  p.rect(145, 97, 31, 3, '#cb8e8c');
  /* his cushions, a few of them outside already */
  for (const [x, y, c] of [
    [181, 98, '#6a4fb0'],
    [172, 100, '#e0705a'],
    [189, 101, '#2f8f98'],
  ]) {
    shadow(p, x, y, 16);
    p.part(t => {
      const [a, b, d] = tones(c);
      t.ell(x, y - 3.4, 7.6, 3.6, b);
      t.rect(x - 5, y - 6, 8, 1, d);
      t.rect(x - 5, y - 1, 11, 1, a);
      for (const s of [-8, 8]) t.rect(x + s, y - 4, 1, 2, '#ffd86a');
    });
  }
  /* the wires, each with a plug or a socket where it comes up */
  for (const [c, pts] of WIRES) {
    const [a, , d] = tones(c),
      l = along(pts);
    for (const [x, y] of l) p.rect(x, y + 2, 1, 1, '#7a4a6a80');
    p.part(t => l.forEach(([x, y]) => (t.rect(x, y, 1, 2, c), t.put(x, y + 1, a))));
    l.forEach(([x, y], i) => i % 7 === 3 && p.put(x, y, d));
    const [x, y] = l[0];
    p.part(t => (t.ell(x, y + 1, 3.4, 2, '#e4a88c'), t.rect(x - 2, y, 4, 1, '#ffd8b4')), '#a8708a');
  }
  full(p, B - 1, 1, '#a8708a');
  return p;
}
