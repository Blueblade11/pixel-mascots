/* The llama's place: a pasture high up in the mountains. Walls of stones hold the fields on the slope, there is a hut with
   smoke over it, and a signpost that somebody keeps walking into. */
import {
  B,
  HIGH,
  INK,
  L,
  R,
  T,
  across,
  along,
  cell,
  full,
  hash,
  high,
  mix,
  mod,
  puff,
  rough,
  shadow,
  sheet,
  sky,
  stone,
  tones,
} from './brushes.js';
import { chain, mountains, pebbles, tufts } from './nature.js';

const CLOUD = ['#ffffff', '#f4f6ff', '#d2dcf4', '#a8b8e0'],
  GRASS = ['#6d7a3c', '#96a04a', '#d2c86c'];
/* the fields on the slope behind: how high the hill is at x */
const hill = x => 34 + Math.sin((x - 20) / 44) * 9 + rough(x, 12, 40) * 9;
export const FLAGS = ['#e0584a', '#f0b43c', '#4fa06a', '#4a8ac8', '#f4ecdc'];
/* the line with the small flags, from the cairn to the signpost: [x, y] of each */
export const flags = Array.from({ length: 9 }, (_, i) => {
  const u = (i + 0.7) / 9.4;
  return [Math.round(27 + u * 28), Math.round(54 + u * 4 + Math.sin(u * Math.PI) * 7)];
});
export const CHIMNEY = [171, 40];

export function pasture(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3f8ed0', '#5aa4dc', '#7cbbe6', '#a0d0ec', '#c4e2ee', '#e4eee4'], 62);
  high(p, CLOUD);
  for (const [x, y, r] of [
    [30, 15, 4],
    [128, 11, 5],
    [208, 20, 4],
    [-52, 20, 5],
  ])
    puff(
      p,
      [
        [x - r * 1.7, y + r * 0.5, r * 0.7],
        [x, y, r],
        [x + r * 1.5, y - r * 0.5, r * 1.25],
        [x + r * 3.2, y + r * 0.2, r * 0.8],
      ],
      CLOUD,
      y + r * 0.9,
    );
  mountains(p, { tops: chain(41, 44, 54, 1.05), base: 72, to: 74, c: '#7d86a8', seed: 5, cap: 0.55, haze: ['#d4e4ee', 44] });
  mountains(p, { tops: chain(17, 28, 46, 1.3), base: 74, to: 76, c: '#7a7460', seed: 9, snow: null, haze: ['#d8dcc8', 54] });
  /* the slope, in steps: a wall of stones, and a field on top of each */
  for (let x = L; x < R; x++) {
    const top = Math.round(84 - hill(x));
    for (let y = top; y < 90; y++) {
      const deep = y - top + rough(x, 3, 30) * 5,
        k = Math.floor(deep / 9),
        d = deep - k * 9,
        c = ['#a4ac54', '#8aa04c', '#b8b45c', '#7e9648'][mod(k + Math.floor((x + rough(k, 5, 2) * 60) / 58), 4)];
      if (d < 6) {
        const row = mod(x + k * 3, 4) < 1 && d > 1;
        p.put(
          x,
          y,
          y === top || d < 1
            ? mix(c, '#fff0a8', 0.42)
            : row
              ? mix(c, '#3a5a30', 0.2)
              : hash(x * 3.1 + y * 7) > 0.86
                ? mix(c, '#fff0a8', 0.25)
                : c,
        );
      } else {
        const joint = mod(x + Math.floor(d) * 2, 5) < 1;
        p.put(x, y, d < 7 ? '#c0ae92' : joint ? '#655a58' : hash(Math.floor(x / 5) + y * 3) > 0.5 ? '#94867a' : '#83766e');
      }
    }
  }
  /* the pasture in front */
  for (let x = L; x < R; x++) {
    const edge = 82 + Math.round(rough(x, 21, 34) * 3);
    for (let y = edge; y < B; y++) {
      const u = (y - edge) / (HIGH - edge),
        k = rough(x + y * 2.3, 8 + (y >> 2), 22);
      p.put(
        x,
        y,
        y === edge
          ? '#dcd884'
          : k > 0.62
            ? mix('#b4b458', '#98a04a', u)
            : k > 0.36
              ? mix('#a4a850', '#868f42', u)
              : mix('#929a48', '#747f3c', u),
      );
    }
  }
  /* a wall around it, laid without mortar, with a gap to walk through */
  const wall = (from, to) =>
    p.part(t => {
      for (let x = from; x < to; x++) {
        const end = Math.min(x - from, to - 1 - x),
          top = 76 + Math.round(rough(Math.floor(x / 5), 33, 2) * 3) + Math.max(0, 3 - end) * 2;
        for (let y = top; y < 88; y++) {
          const [gap, k, dx, dy] = cell(x, y, 7, 5, 4, 0.5),
            c = mix('#a89a88', '#857a78', k),
            [a, , d] = tones(c);
          t.put(x, y, gap < 1.1 ? '#4c4448' : y === top || dy < -1 ? d : dy > 1.2 || dx > 2.4 ? mix(c, a, 0.5) : c);
        }
      }
    });
  wall(L - 4, 62);
  wall(118, R + 4);
  hut(p, 164, 87);
  /* a heap of stones, one from everybody who came by, with a pole */
  shadow(p, 26, 95, 24);
  p.block(26, 52, 1, 28, '#8a5a3a');
  for (const [x, y, w, h, c] of [
    [18, 95, 10, 6, '#8e8280'],
    [33, 95, 12, 6, '#a09488'],
    [26, 95, 12, 7, '#988c84'],
    [22, 90, 10, 5, '#a89c90'],
    [31, 90, 9, 5, '#8a7e7c'],
    [26, 86, 9, 5, '#a09488'],
    [27, 82, 6, 4, '#b0a498'],
  ])
    stone(p, x, y, w, h, c);
  sign(p, 56, 96);
  p.line([[27, 54], ...flags.map(([x, y]) => [x, y]), [56, 58]], '#6a5450');
  /* a bale of wool with a strap round it */
  shadow(p, 140, 98, 22);
  p.part(t => {
    const [a, b, d, e] = tones('#e2cfae');
    for (let y = 84; y < 98; y++)
      for (let x = 130; x < 151; x++) {
        const c = Math.min(x - 130, 150 - x, y - 84, 97 - y);
        if (c < 1 && hash(x * 3 + y) > 0.4) continue;
        const k = Math.sin(x * 1.3 + Math.sin(y * 1.1) * 2) + Math.sin(y * 1.7 + x * 0.4);
        t.put(x, y, k > 1 ? e : k > 0.1 ? d : k > -1 ? b : a);
      }
    for (const x of [135, 145]) t.rect(x, 84, 2, 14, '#b84a3a');
    for (const x of [135, 145]) t.rect(x, 84, 1, 14, '#e07a5c');
  });
  tufts(p, 26, 84, 93, GRASS, { seed: 6, skip: x => (x > 124 && x < 186) || (x > 8 && x < 62) });
  pebbles(p, 12, 88, B - 2, '#a89a8c', { seed: 3 });
  tufts(p, 15, 97, B - 1, GRASS, { seed: 14, skip: x => x > 66 && x < 126 });
  /* flowers */
  for (let i = 0; i < across(22); i++) {
    const x = Math.round(along(hash(i * 3 + 5))),
      y = Math.round(90 + hash(i * 7 + 2) * 12),
      c = ['#f4d45a', '#f0f0ff', '#c87ad8'][i % 3];
    if (x > 66 && x < 126 && y > 94) continue;
    p.put(x, y + 1, '#5a6a34');
    p.rect(x - 1, y, 3, 1, c);
    p.put(x, y - 1, c);
    p.put(x, y, '#e08a3a');
  }
  if (B > HIGH) full(p, B - 1, 1, '#747f3c');
  return p;
}
/* walls of clay on stones, under straw */
function hut(p, x, y) {
  p.block(x + 4, y - 47, 6, 14, '#9a8478');
  p.part(t => {
    const [a, b, d] = tones('#c88a5c');
    for (let j = 0; j < 22; j++)
      for (let i = -14; i < 14; i++) {
        const k = hash(i * 2.3 + j * 7.1 + 4);
        t.put(x + i, y - 22 + j, j < 2 ? a : i > 9 ? mix(a, b, 0.6) : k > 0.93 ? mix(a, b, 0.6) : k < 0.09 || i < -12 ? d : b);
      }
    for (let j = 0; j < 5; j++)
      for (let i = -14; i < 14; i++)
        t.put(x + i, y - 5 + j, mod(i + (j >> 1) * 3, 6) < 1 || j === 2 ? '#5e5250' : j % 3 ? '#8a7e78' : '#aa9c90');
  });
  p.block(x - 8, y - 15, 8, 15, '#7a4a30');
  p.rect(x - 5, y - 14, 1, 13, '#5a3424');
  p.put(x - 2, y - 7, '#f0c860');
  p.block(x + 4, y - 16, 6, 6, '#ffcf74');
  p.rect(x + 6, y - 16, 1, 6, '#7a4a30');
  p.part(t => {
    const [a, b, d, e] = tones('#c8a04e');
    for (let j = 0; j < 17; j++) {
      const half = 5 + j * 0.86;
      for (let i = -half; i <= half; i++) {
        const k = hash(Math.round(i) * 3.7 + Math.floor((j + hash(Math.round(i)) * 5) / 4) * 9);
        t.put(x + i, y - 38 + j, j < 2 ? e : k > 0.72 ? a : k > 0.36 ? b : d);
      }
    }
    for (let i = -19; i < 20; i++) if (hash(i * 5.1) > 0.45) t.put(x + i, y - 21, i % 2 ? b : a);
  });
}
/* bent, with the mark of a head in it, and tufts of rust coloured wool where he hits it */
function sign(p, x, y) {
  shadow(p, x, y, 14);
  p.part(t => {
    const [a, b, d] = tones('#8f5f3c');
    for (let j = 0; j < 46; j++) {
      const at = x + (j > 20 ? Math.round((j - 20) / 6) : 0);
      t.rect(at, y - j, 3, 1, b);
      t.put(at, y - j, d);
      t.put(at + 2, y - j, a);
    }
  });
  const arm = (ax, ay, w, dir, c) =>
    p.part(t => {
      const [a, b, d] = tones(c);
      for (let j = 0; j < 7; j++) {
        const tip = 3 - Math.abs(j - 3);
        t.rect(dir > 0 ? ax : ax - w - tip, ay + j, w + tip, 1, j === 0 ? d : j === 6 ? a : b);
      }
      for (let i = 0; i < w - 5; i += i % 5 ? 2 : 3) t.rect(dir > 0 ? ax + 3 + i : ax - w + 2 + i, ay + 3, 2, 1, '#4a2c20');
    });
  arm(x + 3, y - 44, 13, 1, '#d8a868');
  arm(x + 7, y - 34, 14, -1, '#c8965a');
  for (const [i, j, c] of [
    [-1, 25, '#d8743c'],
    [-2, 24, '#b8522c'],
    [-1, 23, '#f0a05c'],
    [3, 26, '#d8743c'],
    [3, 24, '#f0a05c'],
    [-1, 22, '#b8522c'],
  ])
    p.rect(x + i, y - j, 2, 1, c);
  p.rect(x, y - 24, 2, 1, INK);
}
