/* The scenes some easter eggs are played in front of. Drawn like the backgrounds, with the middle left calm, because that is
   where somebody stands */
import { B, INK, L, R, T, crown, disc, full, hash, high, mix, mod, puff, rough, sheet, sky, stars, th } from './brushes.js';
import { chain, mountains, path, sea, streaks, tufts, windows } from './nature.js';

/* everything the light touches */
export function savanna(more, { up, down, on = 1 } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#e8606a', '#f27a5e', '#f8985a', '#fcb560', '#fed07a', '#ffe6a0'], 80);
  const sun = Math.round(98 - 41 * on);
  disc(p, 70, sun, 23, '#fed07a');
  disc(p, 70, sun, 19, '#ffe9a6');
  disc(p, 70, sun, 15, '#fffbe0');
  streaks(
    p,
    [
      [112, 27, 30],
      [58, 24, 22],
      [128, 44, 26],
      [20, 36, 28],
      [150, 30, 30],
    ],
    ['#ffc7a0', '#f8a070'],
  );
  high(p, ['#ffd0a8', '#fcae88', '#f0887a', '#d86a78']);
  const land = (y0, seed, c, d) => {
    for (let x = L; x < R; x++) {
      const y = Math.round(y0 - rough(x, seed, 46) * 5);
      for (let j = y; j < B; j++) p.put(x, j, j === y ? d : c);
    }
  };
  land(79, 3, '#d89a62', '#f0bc80');
  const acacia = (x, y, k, c, g) => {
    for (let j = 0; j < 9 * k; j++) p.rect(x + Math.sin(j / 4) * k, y - j, Math.max(1, Math.round(1.6 * k)), 1, c);
    for (const s of [-1, 1]) for (let j = 0; j < 7 * k; j++) p.rect(x + s * j * 0.9, y - 7 * k - j * 0.6, k > 0.8 ? 2 : 1, 1, c);
    if (k < 0.8) {
      p.ell(x, y - 11 * k, 9 * k, 1.6, g);
      p.ell(x + 1, y - 13 * k, 6 * k, 1.2, mix(g, '#ffe0a0', 0.3));
    } else crown(p, x + 1, y - 14 * k, 11 * k, g, x, 0.26);
    if (k > 0.8) crown(p, x - 3 * k, y - 11 * k, 8 * k, mix(g, '#4a3020', 0.2), x + 3, 0.22);
  };
  for (const [x, k] of [
    [86, 0.5],
    [123, 0.55],
    [24, 0.6],
    [172, 0.6],
  ])
    acacia(x, 79, k, '#a86c44', '#a8904e');
  land(86, 8, '#c07f42', '#dca058');
  for (const [x, k] of [
    [49, 1.15],
    [137, 1.45],
    [8, 1.2],
    [184, 1],
  ])
    acacia(x, 86, k, '#5c3a2c', '#76843a');
  land(94, 5, '#a4642e', '#c4823e');
  tufts(p, 34, 87, B - 1, ['#7e4a24', '#d89a4a', '#f0c070'], { seed: 6 });
  return p;
}
/* king of the pond: open water, and the sun nearly down */
export function sunsea(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#5a4a9a', '#8a5aa2', '#c06a98', '#ee8484', '#fca878', '#ffd08a'], 72);
  stars(p, 12, 12, ['#ffe8f0', '#c8a8d8', '#a088c8'], 5);
  disc(p, 76, 62, 19, '#ffc07c');
  disc(p, 76, 62, 15.5, '#ffe0a0');
  disc(p, 76, 62, 12, '#fff8dc');
  const cl = ['#ffd8c0', '#f8b0a8', '#c888b0', '#9470ac'];
  high(p, cl);
  puff(
    p,
    [
      [122, 44, 5],
      [130, 40, 8],
      [141, 42, 7],
      [150, 46, 5],
      [114, 47, 4],
    ],
    cl,
    50,
  );
  puff(
    p,
    [
      [40, 34, 4],
      [48, 31, 6],
      [56, 34, 5],
    ],
    cl,
    38,
  );
  puff(
    p,
    [
      [180, 40, 6],
      [189, 37, 8],
      [12, 48, 6],
      [21, 45, 7],
    ],
    cl,
    52,
  );
  sea(p, 72, ['#e08a86', '#b0709a', '#7a5a9c', '#54508e', '#3c4480'], ['#ffd0a0', '#c890b8'], 0.84);
  path(p, 76, 73, '#ffe8b4', 6);
  return p;
}
/* a row of houses from edge to edge. each: [width, height] picked by the seed */
const houses = (p, seed, base, lo, hi, w0, c, lit, { edge, roofs, sx, sy } = {}) => {
  let i = 0,
    x = 97 - Math.round(w0 / 2);
  while (x > L) x -= Math.round(w0 * (0.7 + hash(--i * 3 + seed) * 0.7));
  for (; x < R; i++) {
    const w = Math.round(w0 * (0.7 + hash(i * 3 + seed) * 0.7)),
      h = Math.round(lo + hash(i * 5 + seed) * (hi - lo)),
      y = base - h;
    p.rect(x, y, w, B - y, c);
    p.rect(x, y, w, 1, edge || mix(c, '#ffffff', 0.25));
    p.rect(x, y, 1, h, mix(c, '#ffffff', 0.14));
    p.rect(x + w - 1, y, 1, h, mix(c, INK, 0.35));
    const k = hash(i * 11 + seed);
    if (roofs) {
      if (k > 0.7) {
        p.rect(x + w / 2, y - 8, 1, 8, c);
        p.put(x + w / 2, y - 9, '#ff5a6e');
      } else if (k > 0.4) for (let j = 0; j < 3; j++) p.rect(x + 1 + j * 2, y - 1 - j * 2, w - 2 - j * 4, 2, c);
    }
    windows(p, x, y, w, h, lit, c, seed + i, sx, sy);
    x += w;
  }
};
/* king of the skyline: high above the town at night, searchlights in the sky */
export function skyline(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#0f1236', '#171b4a', '#22265e', '#323072', '#4c3c84', '#6e4c90'], 92);
  stars(p, 44, 60, ['#ffffff', '#a8b0ea', '#6a72b8'], 9);
  for (const [x, a, w] of [
    [62, -0.42, 5],
    [136, 0.46, 5],
    [172, -0.3, 5],
    [18, 0.36, 5],
  ])
    for (let j = 0; j < 95 - T; j++) {
      const half = 1 + (j * w) / 60;
      for (let i = -half; i <= half; i++)
        if (th(Math.round(x + a * j + i), 95 - j) > 0.35 + j / 220) p.put(x + a * j + i, 95 - j, '#c8d4ff30');
    }
  p.ell(131, 34, 13, 13, '#c8b0f028');
  disc(p, 131, 34, 9, '#fff0c0');
  disc(p, 130, 33, 7, '#fffbe2');
  p.rect(132, 36, 2, 2, '#ecd49a');
  p.rect(127, 31, 2, 1, '#ecd49a');
  puff(
    p,
    [
      [52, 47, 4],
      [60, 44, 6],
      [69, 46, 5],
    ],
    ['#8a7cc0', '#6458a0', '#4a4488', '#383674'],
    50,
  );
  puff(
    p,
    [
      [112, 56, 4],
      [120, 53, 6],
      [130, 55, 5],
    ],
    ['#8a7cc0', '#6458a0', '#4a4488', '#383674'],
    59,
  );
  houses(p, 4, 92, 12, 34, 11, '#3f3a7c', '#d8a0c0', { roofs: 1, sy: 4 });
  houses(p, 21, 97, 8, 24, 15, '#2a2a5e', '#ffcf7a', { roofs: 1 });
  return p;
}
/* big in the city: the sky is red and there is smoke in it */
export function burning(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3a2450', '#5e2c5a', '#8e3a58', '#c25250', '#ea7a4c', '#ffb060'], 88);
  const smoke = ['#8a5468', '#6a4260', '#4e3454', '#3a2a48'];
  for (const [x, s] of [
    [66, 1],
    [148, 3],
    [16, 5],
    [186, 7],
  ])
    for (let k = 0; k < 9 - T / 7; k++) {
      const y = 74 - k * 7,
        q = x + k * 3.4 + (hash(k + s) - 0.5) * 6,
        r = 3 + k * 0.8;
      puff(
        p,
        [
          [q, y, r],
          [q + r, y - 2, r * 0.8],
          [q - r * 0.8, y + 1, r * 0.7],
        ],
        smoke,
        999,
      );
    }
  houses(p, 6, 88, 10, 32, 12, '#6e3a5c', '#ffb878', { roofs: 1, sy: 4, edge: '#c8687a' });
  houses(p, 13, 95, 6, 20, 17, '#472a4c', '#ffd070', { roofs: 1, edge: '#9a4a66' });
  for (let y = 93; y < B; y++)
    for (let x = L; x < R; x++) p.put(x, y, y === 93 ? '#7a6478' : hash(x * 3 + y * 17) > 0.93 ? '#4a3a52' : '#54445c');
  for (let x = 97 - Math.ceil((97 - L) / 16) * 16; x < R; x += 16) p.rect(x, 99, 8, 1, '#e8c878');
  return p;
}
/* singing in the puddles: a street at night, everything wet */
export function wetstreet(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#141a38', '#1c2548', '#26325a', '#33426c'], 60);
  puff(
    p,
    [
      [40, 26, 7],
      [54, 22, 9],
      [70, 25, 8],
      [84, 28, 6],
    ],
    ['#4a5a86', '#3c4a76', '#303c66', '#263058'],
    32,
  );
  puff(
    p,
    [
      [118, 22, 7],
      [132, 19, 9],
      [146, 23, 7],
    ],
    ['#4a5a86', '#3c4a76', '#303c66', '#263058'],
    28,
  );
  const front = (x, w, top, c, awn, lit) => {
    p.part(t => {
      t.rect(x, top, w, 87 - top, c);
      for (let j = top + 2; j < 86; j += 4) for (let i = (j % 8) / 2; i < w; i += 7) t.rect(x + i, j, 4, 1, mix(c, INK, 0.14));
      t.rect(x, top, w, 2, mix(c, '#c0d0ff', 0.3));
      t.rect(x + w - 2, top, 2, 87 - top, mix(c, INK, 0.3));
    });
    for (let i = x + 4; i < x + w - 6; i += 9)
      for (let j = top + 6; j < 62; j += 12) {
        const on = hash(i * 3 + j) > 0.45;
        p.rect(i - 1, j - 1, 7, 9, INK);
        p.rect(i, j, 5, 7, on ? lit : '#2a3560');
        p.rect(i + 2, j, 1, 7, mix(c, INK, 0.4));
        if (on) p.rect(i, j, 5, 1, '#fff6d0');
        p.rect(i - 1, j + 8, 7, 1, mix(c, '#c0d0ff', 0.4));
      }
    p.rect(x + 3, 71, w - 6, 16, INK);
    p.rect(x + 4, 72, w - 8, 14, lit);
    p.rect(x + 4, 80, w - 8, 6, mix(lit, '#a05a3a', 0.5));
    for (let i = x + 9; i < x + w - 5; i += 8) p.rect(i, 72, 1, 14, INK);
    p.part(t => {
      for (let j = 0; j < 5; j++)
        for (let i = -j * 0.4; i < w - 2 + j * 0.4; i++) t.put(x + 1 + i, 67 + j, Math.floor((i + 40) / 3) % 2 ? '#e8e4ee' : awn);
    });
  };
  const S = [
    [32, 25, '#5a4a70', '#c8485a', '#ffd88a'],
    [30, 32, '#3f5a78', '#3f9a86', '#ffe2a0'],
    [34, 21, '#6a4658', '#d8883c', '#ffd88a'],
  ];
  let x = 97 - 15,
    k = 0;
  while (x > L) x -= S[mod(--k, 3)][0];
  for (; x < R; k++) {
    const [w, top, c, a, lit] = S[mod(k, 3)];
    front(x, w, top, c, a, lit);
    x += w;
  }
  /* pavement and road shine with what stands behind them */
  for (let y = 87; y < B; y++)
    for (let q = L; q < R; q++) {
      const from = p.data.slice(((87 - (y - 87) * 2 - 1 + p.oy) * p.w + Math.round(q) + p.ox) * 4),
        lamp = from[0] > 200 && hash(Math.floor(q / 2) + y * 9) > 0.3;
      p.put(
        q,
        y,
        y === 87
          ? '#8a94b8'
          : y === 90
            ? INK
            : lamp
              ? y < 90
                ? '#c8a878'
                : '#a88a78'
              : y < 90
                ? '#4e5a80'
                : hash(Math.floor((q + y * 7) / 6) + y * 3) > 0.84
                  ? '#5a6a98'
                  : '#303a60',
      );
    }
  return p;
}
/* his best friend floats away: nothing but sea */
export function island(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3f9ee8', '#56b0f0', '#74c2f5', '#98d5f8', '#bfe7fa', '#def4f8'], 72);
  const cl = ['#ffffff', '#ffffff', '#dff0fb', '#b9dcf2'];
  high(p, cl);
  puff(
    p,
    [
      [52, 48, 5],
      [61, 44, 8],
      [72, 46, 7],
      [80, 50, 4],
      [44, 51, 4],
    ],
    cl,
    53,
  );
  puff(
    p,
    [
      [104, 28, 4],
      [112, 25, 6],
      [121, 28, 5],
    ],
    cl,
    31,
  );
  puff(
    p,
    [
      [166, 44, 5],
      [175, 40, 8],
      [186, 43, 7],
      [12, 34, 5],
      [20, 31, 7],
    ],
    cl,
    48,
  );
  sea(p, 72, ['#4fb4dc', '#38a0d2', '#2a8cc6', '#2078b4'], ['#c8f0f8', '#7cd0ea']);
  return p;
}
/* for one day he was a bridge: the bay, with hills on the far side and mist coming in */
export function bay(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#5a9ad8', '#7eb4e4', '#a6cdec', '#cfe2ee', '#f2e6d8', '#ffdcb4'], 70);
  const cl = ['#ffffff', '#fff4ea', '#e4e4f0', '#c0cee6'];
  high(p, cl);
  puff(
    p,
    [
      [36, 34, 5],
      [45, 30, 8],
      [56, 32, 7],
      [65, 36, 4],
    ],
    cl,
    38,
  );
  puff(
    p,
    [
      [128, 26, 5],
      [137, 23, 7],
      [147, 26, 5],
    ],
    cl,
    30,
  );
  const hill = (seed, base, tall, c, d) => {
    for (let x = L; x < R; x++) {
      const y = Math.round(base - rough(x, seed, 40) * tall);
      for (let j = y; j < base + 1; j++) p.put(x, j, j === y ? d : c);
    }
  };
  hill(4, 72, 22, '#a8bcd8', '#c4d4e6');
  hill(11, 72, 13, '#7f9cc0', '#a0b8d4');
  for (let x = 74; x < 122; x += 3) {
    const h = 3 + Math.round(hash(x) * 9 * (1 - Math.abs(x - 98) / 30));
    p.rect(x, 72 - h, 3, h, hash(x + 4) > 0.5 ? '#c8d4e8' : '#dde4f0');
    if (h > 4) p.rect(x + 1, 74 - h, 1, 1, '#8aa0c4');
  }
  sea(p, 73, ['#6aa8cc', '#4e92c0', '#3a7eb0', '#2c6a9e'], ['#d8ecf4', '#8cc4e0']);
  for (const [x, r] of [
    [30, 6],
    [44, 8],
    [58, 6],
    [140, 7],
    [154, 8],
    [168, 6],
    [8, 7],
    [186, 8],
  ])
    puff(
      p,
      [
        [x, 73, r * 0.6],
        [x + r, 72, r * 0.5],
        [x - r, 73.5, r * 0.45],
      ],
      ['#ffffff', '#f4f6fa', '#dbe4f0', '#c4d2e6'],
      76,
    );
  return p;
}
/* there goes the farm: flat land under a sky that means it */
export function prairie(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3c4450', '#4c5660', '#5f6b6e', '#7d8878', '#a8a67c', '#d4c484'], 82);
  const cl = ['#7a8490', '#626c7a', '#4c5564', '#3a4250'];
  for (let x = Math.floor(L / 13) * 13; x < R + 13; x += 13)
    puff(
      p,
      [
        [x, 23 + hash(x) * 6, 9],
        [x + 7, 27 + hash(x + 2) * 6, 7],
      ],
      cl,
      999,
    );
  if (T < 0) p.rect(L, T, R - L, -T + 16, cl[3]);
  p.rect(L, 0, R - L, 20, cl[3]);
  for (let x = Math.floor(L / 15) * 15; x < R + 15; x += 15) puff(p, [[x + 4, 17 + hash(x + 7) * 5, 8]], cl, 999);
  p.line(
    [
      [54, 36],
      [50, 46],
      [55, 47],
      [49, 60],
    ],
    '#fff6c0',
  );
  p.line(
    [
      [55, 36],
      [51, 46],
      [56, 47],
      [50, 60],
    ],
    '#ffe07a',
  );
  for (let y = 80; y < B; y++)
    for (let x = L; x < R; x++) {
      const row = mod((x - 97) / (1 + (y - 80) * 0.22), 6) < 2;
      p.put(x, y, y === 80 ? '#c8b868' : y > 93 ? (y === 94 ? '#8a9a4a' : '#5f7038') : row ? '#a8904a' : '#c4a858');
    }
  /* a lonely wind wheel and a road of posts */
  p.part(t => {
    for (let j = 0; j < 24; j++) for (const s of [-1, 1]) t.put(143 + s * (1 + j * 0.16), 58 + j, '#6a5444');
    for (let j = 4; j < 24; j += 6) t.rect(142 - j * 0.14, 58 + j, 3 + j * 0.28, 1, '#6a5444');
    t.ell(143, 57, 5, 5, '#c8ccd0');
  });
  for (let a = 0; a < 6.2; a += 0.785)
    p.line(
      [
        [143, 57],
        [143 + Math.cos(a) * 5, 57 + Math.sin(a) * 5],
      ],
      '#5a6470',
    );
  for (let x = 97 - Math.ceil((97 - L) / 12) * 12; x < R; x += 12) {
    p.rect(x, 86, 2, 8, '#6a5040');
    p.rect(x, 86, 1, 8, '#94745a');
  }
  full(p, 88, 1, '#7c604a');
  full(p, 91, 1, '#7c604a');
  tufts(p, 30, 95, B - 1, ['#3f5028', '#7a8c42', '#a8b460'], { seed: 4 });
  return p;
}
/* a light for the ships: a clear night at sea */
export function nightsea(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#0c1230', '#121b44', '#1b2a5a', '#284070', '#3c5a88'], 80);
  stars(p, 54, 60, ['#ffffff', '#a8c0f0', '#6a82c0'], 14);
  p.ell(62, 34, 13, 13, '#a8c0f028');
  disc(p, 62, 34, 9, '#f4f0d8');
  disc(p, 61, 33, 7, '#fffdf0');
  p.rect(63, 36, 2, 2, '#d8d0b0');
  p.rect(58, 32, 2, 1, '#d8d0b0');
  const cl = ['#7c90c0', '#5a70a4', '#425688', '#304272'];
  puff(
    p,
    [
      [108, 40, 4],
      [117, 37, 6],
      [127, 39, 5],
    ],
    cl,
    43,
  );
  puff(
    p,
    [
      [28, 56, 5],
      [38, 53, 7],
      [48, 56, 5],
    ],
    cl,
    60,
  );
  puff(
    p,
    [
      [160, 54, 5],
      [170, 51, 7],
      [181, 54, 5],
    ],
    cl,
    58,
  );
  for (let x = L; x < R; x++) for (let j = 0, h = rough(x, 6, 34) * 11 - 3; j < h; j++) p.put(x, 80 - j, '#1c2c54');
  sea(p, 80, ['#2c4a80', '#223e72', '#1a3264', '#142856'], ['#6a90c8', '#3f64a0']);
  path(p, 62, 81, '#d8e0e8', 4);
  /* a flat rock to stand on, with foam around it */
  for (let y = 93; y < B; y++) {
    const w = 25 + Math.min(y - 93, 6) * 1.1 + Math.max(0, y - 99) * 0.25;
    for (let x = -w - 2; x <= w + 2; x++) {
      const e = Math.abs(x) - w + rough(x, 12 + (y >> 2), 5) * 4;
      if (e < 2)
        p.put(97 + x, y, e > 0.6 ? '#a8c0e0' : y === 93 ? '#8a90b0' : hash((x >> 2) * 3 + y * 5) > 0.72 ? '#6a7092' : '#4c5274');
    }
  }
  return p;
}
/* the fifth one: pines at the foot of the rock, and a big sky */
export function pines(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3f8fe0', '#58a4ea', '#78b8f0', '#9ccdf4', '#c4e2f8', '#e4f2f8'], 84);
  const cl = ['#ffffff', '#ffffff', '#e0ecf8', '#b8d0ec'];
  high(p, cl);
  puff(
    p,
    [
      [122, 32, 5],
      [131, 28, 8],
      [142, 31, 7],
      [150, 35, 4],
    ],
    cl,
    37,
  );
  puff(
    p,
    [
      [50, 42, 4],
      [58, 39, 6],
      [66, 42, 5],
    ],
    cl,
    45,
  );
  mountains(p, { tops: chain(8, 26, 30, 1.4), base: 88, to: 92, c: '#8fa4c8', seed: 3, snow: null });
  const pine = (x, y, h, c) => {
    for (let j = 0; j < h; j++) {
      const w = ((j % 5) + 1.5 + j * 0.42) * 0.62;
      for (let i = -w; i <= w; i++)
        p.put(x + i, y - h + j, i < -w * 0.3 ? mix(c, '#c8f0a0', 0.22) : i > w * 0.4 ? mix(c, INK, 0.3) : c);
    }
  };
  for (let x = Math.floor(L / 6) * 6; x < R + 6; x += 6) pine(x + hash(x) * 4, 96, 15 + hash(x + 3) * 9, '#4f8a74');
  for (let x = Math.floor(L / 9) * 9; x < R + 9; x += 9) pine(x + hash(x + 1) * 5, B, 20 + hash(x + 5) * 11, '#2f6a4c');
  return p;
}
