/* More scenes for easter eggs, in the manner of stages.js. Most of a scene is seen between columns 45 and 150 and below row 22,
   and somebody stands in the middle of that */
import {
  B,
  INK,
  L,
  R,
  T,
  across,
  along,
  crown,
  disc,
  full,
  hash,
  high,
  mix,
  mod,
  puff,
  rough,
  sheet,
  sky,
  stars,
  th,
  tones,
} from './brushes.js';
import { chain, mountains, path, pebbles, ripples, sea, streaks, tufts } from './nature.js';

/* land with a soft edge on top, down to the bottom. c and d: itself and its edge */
const land = (p, y0, seed, tall, long, c, d, speck) => {
  for (let x = L; x < R; x++) {
    const y = Math.round(y0 - rough(x, seed, long) * tall);
    for (let j = y; j < B; j++) p.put(x, j, j === y ? d : speck && hash(x * 3.1 + j * 7.7 + seed) > 0.93 ? speck : c);
  }
};
const each = (gap, fn) => {
  for (let k = Math.floor((L - 97) / gap); 97 + k * gap < R + gap; k++) fn(97 + k * gap, k);
};
const spruce = (p, x, y, h, c, { snow, wide = 0.62 } = {}) => {
  for (let j = 0; j < h; j++) {
    const w = ((j % 5) + 1.4 + j * 0.42) * wide;
    for (let i = -w; i <= w; i++)
      p.put(
        x + i,
        y - h + j,
        snow && j % 5 < 2 && i < w * 0.5
          ? i < -w * 0.2
            ? '#ffffff'
            : snow
          : i < -w * 0.3
            ? mix(c, '#c8f0c0', 0.2)
            : i > w * 0.4
              ? mix(c, INK, 0.3)
              : c,
      );
  }
};

/* nothing but sand and heat */
export function dunes(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#58b0e8', '#7cc2ec', '#a8d4e8', '#d4e2d4', '#f6e4b4', '#ffe2a0'], 84);
  disc(p, 128, 37, 13, '#ffeeb0');
  disc(p, 128, 37, 10, '#fffbe4');
  const dune = (tops, base, light, dark, edge) => {
    for (let x = L; x < R; x++) {
      let best = 999,
        side = 0;
      for (const [m, y, a, b] of tops) {
        const d = x - m,
          v = y + (d < 0 ? (-d) ** 1.12 * a : d ** 1.12 * b);
        if (v < best) [best, side] = [v, d + rough(v, m, 9) * 0];
      }
      const top = Math.round(Math.min(best, base + rough(x, 5, 30) * 3));
      for (let j = top; j < B; j++) {
        /* the shadow side runs down from the crest in a bend */
        const s = side > (j - top) * 0.5 - Math.sin((j - top) / 7) * 2.5 && best < base;
        p.put(
          x,
          j,
          j === top
            ? edge
            : s
              ? dark
              : mod(j + Math.round(rough(x, 3, 22) * 9), 7) === 0 && hash((x >> 2) + j) > 0.35
                ? edge
                : light,
        );
      }
    }
  };
  dune(
    [
      [58, 60, 0.3, 0.42],
      [112, 64, 0.26, 0.4],
      [160, 58, 0.3, 0.44],
      [10, 62, 0.3, 0.4],
    ],
    75,
    '#f0c078',
    '#d89a5c',
    '#ffdc9c',
  );
  dune(
    [
      [134, 71, 0.2, 0.36],
      [40, 74, 0.24, 0.3],
    ],
    86,
    '#e8ae62',
    '#c4844a',
    '#ffd48c',
  );
  land(p, 95, 9, 4, 50, '#dc9c52', '#f8c87c');
  ripples(p, 18, 95, B - 1, '#f4c078', '#b87c40', { seed: 4 });
  return p;
}
/* a temple by the Nile, in the evening */
export function temple(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#24285e', '#3c3674', '#6a4a86', '#a8648a', '#e08a78', '#fcb878'], 88);
  stars(p, 26, 40, ['#ffffff', '#c8b8f0', '#8a7cc0'], 7);
  p.poly(
    [
      [97, 52],
      [70, 86],
      [124, 86],
    ],
    '#a8607c',
  );
  p.poly(
    [
      [97, 52],
      [106, 86],
      [124, 86],
    ],
    '#7e4a74',
  );
  land(p, 86, 3, 3, 40, '#c8845c', '#f0b078');
  const pillar = x => {
    const c = '#d8a468',
      [a, b, d, e] = tones(c);
    p.part(t => {
      for (let j = 24; j < 96; j++) for (let i = -7; i <= 7; i++) t.put(x + i, j, i < -4 ? e : i < -1 ? d : i < 4 ? b : a);
      /* the top opens like a flower */
      for (let j = 0; j < 12; j++) {
        const w = 13 - j * 0.5;
        for (let i = -w; i <= w; i++)
          t.put(x + i, 23 + j, mod(i + 40, 4) === 0 ? '#2f7f8c' : i < -w * 0.4 ? '#f0d08c' : i < w * 0.4 ? '#4aa49a' : '#2f6f80');
      }
      t.rect(x - 9, 92, 19, 5, b);
      t.rect(x - 9, 92, 19, 1, e);
    });
    for (const [y, q] of [
      [37, '#c8503c'],
      [40, '#2f6fa8'],
      [84, '#2f6fa8'],
      [87, '#c8503c'],
    ])
      for (let i = -7; i <= 7; i++) p.rect(x + i, y, 1, 2, i > 3 ? mix(q, INK, 0.4) : q);
    /* signs, one below the other */
    const S = ['.##.#..#####..#.', '#.#..#..#...#...', '.#..###..#..#.#.', '####..#..#..####'];
    for (let k = 0; k < 6; k++)
      for (let i = 0; i < 16; i++)
        if (S[mod(k + (x >> 3), 4)][i] === '#') p.put(x - 3 + (i % 4) * 1.6, 46 + k * 6 + (i >> 2), '#8a5438');
  };
  for (const x of [57, 137, 17, 177]) pillar(x);
  p.rect(L, T, R - L, 23 - T, '#c08c58');
  p.rect(L, 19, R - L, 1, '#f0c888');
  p.rect(L, 22, R - L, 1, INK);
  each(8, x => p.rect(x, 13, 4, 4, '#2f7f8c'));
  for (let y = 95; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(x, y, y === 95 ? '#f4c88c' : mod(x + (y > 99 ? 9 : 0), 22) === 0 || y === 99 ? '#8e5a40' : '#c08658');
  return p;
}
/* wheat, the colour of his fur, and the sun going down on a very small planet */
export function wheat(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3a4a96', '#6a62ae', '#a878b4', '#e492a2', '#fcb890', '#ffe0a4'], 78);
  stars(p, 20, 34, ['#ffffff', '#d8c8f4', '#a8a0dc'], 11);
  disc(p, 132, 66, 14, '#ffd890');
  disc(p, 132, 66, 11, '#fff4cc');
  streaks(
    p,
    [
      [52, 42, 26],
      [108, 36, 30],
      [70, 54, 20],
      [150, 48, 26],
      [14, 52, 26],
    ],
    ['#ffd0b8', '#e8a0a8'],
  );
  land(p, 80, 4, 6, 60, '#b8885c', '#e8b878');
  each(17, (x, k) => {
    const y = 77 - hash(k) * 3;
    if (hash(k + 5) > 0.4) crown(p, x, y, 4 + hash(k + 2) * 3, '#7a6a50', k, 0.8);
  });
  const rows = [
    ['#a8742c', '#c8923c', '#e0ae50'],
    ['#b8822e', '#dca440', '#f4c864'],
    ['#c8902f', '#ecb84c', '#ffe08a'],
  ];
  for (let y = 80; y < B + 8; y += 2) {
    const [a, b, c] = rows[Math.min(2, Math.floor((y - 80) / 7))],
      h = 4 + (y - 80) * 0.2;
    for (let x = L; x < R; x += 2) {
      const q = Math.round(x + hash(x * 3 + y) * 2),
        g = Math.round(h * (0.7 + hash(x + y * 5) * 0.6)),
        bend = hash(x * 2 + y) > 0.6 ? 1 : 0;
      p.rect(q, y - g + 3, 1, g, a);
      p.rect(q + bend, y - g, 1, 3, hash(x * 7 + y) > 0.45 ? b : c);
      p.put(q + bend, y - g - 1, c);
    }
  }
  return p;
}
/* big ears for the sky */
export function dishes(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#0a0e2a', '#10163c', '#1a2150', '#2a2f68', '#463f7c', '#74568c'], 90);
  /* the milky way */
  for (let k = 0; k < across(420); k++) {
    const x = along(hash(k * 3)),
      y = 62 - (x - 40) * 0.42 + (hash(k * 5) + hash(k * 7) - 1) * 22;
    if (y < 76) p.put(x, y, hash(k) > 0.8 ? '#c8c0f0' : '#5a5a9c');
  }
  stars(p, 60, 66, ['#ffffff', '#b8c0f4', '#6a74bc'], 21);
  land(p, 82, 6, 9, 60, '#2a2a58', '#4c4680');
  const dish = (x, y, k, lean) => {
    p.part(t => {
      for (let j = 0; j < 13 * k; j++)
        for (const s of [-1, 1]) t.rect(x + s * (1 + j * 0.42), y - 13 * k + j, Math.max(1, k), 1, s < 0 ? '#c8cce4' : '#7c80a8');
      for (let j = 4 * k; j < 13 * k; j += 4 * k) t.rect(x - j * 0.42, y - 13 * k + j, j * 0.84 + 1, 1, '#7c80a8');
      t.rect(x - 6 * k, y - 1, 12 * k, 2, '#9a9ec4');
      /* the bowl looks up to one side */
      const cx = x,
        cy = y - 18 * k;
      for (let j = -14 * k; j <= 14 * k; j++)
        for (let i = -14 * k; i <= 14 * k; i++) {
          const u = (i * Math.cos(lean) + j * Math.sin(lean)) / k,
            v = (-i * Math.sin(lean) + j * Math.cos(lean)) / k;
          if (Math.abs(u) > 13 || v > 5.5 - (u * u) / 26 || v < -1 - 1.8 * Math.sqrt(1 - (u / 13) ** 2)) continue;
          t.put(
            cx + i,
            cy + j,
            v < 1.4 * Math.sqrt(1 - (u / 13) ** 2) - 1
              ? u < -3
                ? '#8a8eb8'
                : u < 6
                  ? '#b8bcdc'
                  : '#dfe2f4'
              : u < 0
                ? '#eef0fa'
                : '#a8acd0',
          );
        }
      for (let j = 0; j < 9 * k; j++) t.put(cx + Math.sin(lean) * j, cy - k - Math.cos(lean) * j, '#dfe2f4');
    });
    p.rect(x + Math.sin(lean) * 9 * k, y - 19 * k - Math.cos(lean) * 9 * k, 2, 2, '#ff5a6e');
  };
  dish(84, 80, 0.5, 0.5);
  dish(110, 79, 0.5, 0.5);
  dish(166, 82, 0.8, 0.5);
  dish(22, 82, 0.8, 0.5);
  dish(58, 86, 1, 0.5);
  dish(136, 86, 1, 0.5);
  land(p, 90, 9, 5, 40, '#1c2148', '#3e3c74', '#2c3060');
  tufts(p, 26, 91, B - 1, ['#12163a', '#38406c', '#5a6090'], { seed: 6 });
  return p;
}
const lantern = (p, x, y) => {
  p.glow(x + 2, y + 3, 13, 13, '#ffb060', 0.7);
  p.part(t => {
    t.rect(x, y + 1, 5, 5, '#ff8a4a');
    t.rect(x + 1, y, 3, 7, '#ffb868');
    t.rect(x + 2, y + 2, 1, 3, '#fff0c0');
  });
};
/* the hill with the shrine, in autumn */
export function maples(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#4a4a8c', '#7a5c9c', '#b4749c', '#e8948c', '#fcbc8c', '#ffdca8'], 92);
  disc(p, 97, 44, 17, '#ffe0b0');
  disc(p, 97, 44, 15, '#fff4d8');
  mountains(p, {
    tops: [
      [97, 34, 1.7],
      [30, 18, 2],
      [170, 20, 2],
    ],
    base: 82,
    to: 86,
    c: '#8a78a8',
    seed: 5,
    cap: 0.4,
  });
  each(9, (x, k) =>
    crown(p, x, 80 + hash(k) * 3, 7 + hash(k + 3) * 4, ['#c8603c', '#d88a3c', '#b8483c', '#8a6a4c'][mod(k * 7, 4)], k, 0.8),
  );
  land(p, 90, 5, 3, 40, '#7a5a3c', '#b88450');
  /* steps up to it */
  for (let j = 0; j < 9; j++) {
    const w = 20 + j * 4;
    p.rect(97 - w, 86 + j * 2, w * 2, 1, '#c8bcc0');
    p.rect(97 - w, 87 + j * 2, w * 2, 1, '#847a8c');
  }
  const maple = (x, y, h, c, s) => {
    p.part(t => {
      for (let j = 0; j < h; j++) t.rect(x + Math.sin(j / 7 + s) * 2 - 1, y - j, j < 5 ? 5 : 3, 1, '#5a3a34');
    });
    p.part(t => {
      crown(t, x + 5, y - h - 2, 15, c, s, 0.6);
      crown(t, x - 7, y - h + 5, 11, mix(c, '#7a2030', 0.25), s + 4, 0.6);
    });
  };
  maple(48, 96, 36, '#d8483a', 2);
  maple(146, 96, 38, '#e07a34', 5);
  maple(8, 95, 34, '#e89a3c', 7);
  maple(186, 95, 34, '#d8483a', 9);
  for (const x of [66, 124]) {
    p.part(t => {
      t.rect(x + 1, 82, 4, 12, '#a8a0b0');
      t.rect(x - 1, 93, 8, 3, '#8c8498');
      t.rect(x - 2, 73, 10, 2, '#8c8498');
      t.rect(x, 71, 6, 2, '#b8b0c0');
      t.rect(x - 1, 81, 8, 2, '#b8b0c0');
    });
    lantern(p, x + 1, 74);
  }
  for (let k = 0; k < across(40); k++)
    p.rect(along(hash(k * 3)), 30 + hash(k * 7) * 72, 2, 1, ['#e8583c', '#f0a040', '#c83c3c'][k % 3]);
  return p;
}
/* one small step */
export function moonland(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#04050f', '#070a1a', '#0c1026'], 80);
  stars(p, 90, 76, ['#ffffff', '#a8b4e8', '#565e96'], 31);
  disc(p, 128, 42, 18, '#3c7ce830');
  disc(p, 128, 42, 15, '#2f74d8');
  for (const [c, l] of [
    [
      '#57a85c',
      [
        [-6, -7, 6, 4],
        [-8, -3, 4, 4],
        [-2, 6, 4, 5],
        [-4, 3, 4, 3],
        [9, -6, 5, 5],
        [10, 2, 4, 5],
      ],
    ],
    [
      '#c8b478',
      [
        [-9, -5, 2, 2],
        [9, -3, 4, 2],
        [-2, 4, 2, 2],
      ],
    ],
    [
      '#f0f6fc',
      [
        [0, -13, 7, 2],
        [2, 13, 7, 2],
        [2, -1, 7, 1],
        [-9, 1, 5, 1],
        [5, 1, 5, 1],
        [4, 8, 6, 1],
        [-6, -10, 5, 1],
        [10, -9, 4, 1],
      ],
    ],
  ])
    for (const [i, j, w, h] of l)
      for (let v = -h; v <= h; v++)
        for (let u = -w; u <= w; u++)
          if ((u / w) ** 2 + (v / h) ** 2 < 0.8 + hash(u + v * 5 + i) * 0.4 && (i + u) ** 2 + (j + v) ** 2 < 230)
            p.put(128 + i + u, 42 + j + v, c);
  for (let j = -15; j <= 15; j++)
    for (let i = -15; i <= 15; i++) if (i * i + j * j < 238 && Math.hypot(i + 6, j + 5) > 16) p.put(128 + i, 42 + j, '#0a103ca0');
  land(p, 78, 4, 12, 40, '#686c86', '#a8aec4');
  land(p, 87, 9, 5, 60, '#8c90a8', '#ccd0e0', '#7a7e98');
  for (const [x, y, w] of [
    [56, 92, 9],
    [138, 90, 8],
    [82, 88, 5],
    [118, 99, 12],
    [66, 101, 10],
    [20, 94, 10],
    [174, 96, 11],
  ]) {
    p.ell(x, y, w, w * 0.26, '#5c607c');
    p.ell(x + 1, y + 1, w - 1.6, w * 0.17, '#787c96');
    p.rect(x - w * 0.7, y + w * 0.26, w * 1.4, 1, '#d8dcea');
  }
  pebbles(p, 14, 90, B - 2, '#a0a4bc', { seed: 5 });
  return p;
}
/* something has been seen in the loch */
export function loch(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#8a98a4', '#9caab2', '#b0bcc0', '#c6d0d0', '#dce2de'], 72);
  const cl = ['#dfe6e8', '#c4ced4', '#a8b4be', '#909ea8'];
  high(p, cl);
  each(24, (x, k) =>
    puff(
      p,
      [
        [x, 28 + hash(k) * 8, 8],
        [x + 9, 26 + hash(k + 2) * 8, 9],
        [x + 18, 30 + hash(k + 1) * 6, 6],
      ],
      cl,
      999,
    ),
  );
  const hill = (seed, tall, c, d, long) => {
    for (let x = L; x < R; x++) {
      const y = Math.round(73 - rough(x, seed, long) * tall);
      for (let j = y; j < 74; j++) p.put(x, j, j === y ? d : th(x, j) * 14 > 73 - j + 8 ? mix(c, '#dce4e4', 0.4) : c);
    }
  };
  hill(3, 44, '#8c9ea4', '#a4b4b8', 54);
  hill(8, 28, '#6a8280', '#88a09a', 40);
  hill(12, 13, '#4a6458', '#6a8874', 26);
  /* what is left of a castle */
  p.part(t => {
    t.rect(58, 50, 10, 20, '#7c7e84');
    t.rect(58, 50, 3, 20, '#9ea0a4');
    t.rect(68, 60, 14, 10, '#6e7078');
    for (const x of [58, 62, 66]) t.rect(x, 47, 2, 3, '#8a8c92');
    for (const x of [71, 76, 80]) t.rect(x, 58, 2, 2, '#6e7078');
  }, '#3a4248');
  p.rect(62, 55, 2, 4, '#2c3238');
  sea(p, 73, ['#8ea4aa', '#6c858e', '#506a76', '#3a525f'], ['#c0d0d2', '#7c969e']);
  for (const [x, y, w] of [
    [44, 72, 40],
    [112, 74, 44],
    [70, 80, 26],
    [150, 76, 40],
    [0, 75, 36],
  ])
    for (let i = 0; i < w; i++)
      for (let j = 0; j < 3; j++) if (th(x + i, y + j) > 0.35 + Math.abs(i / w - 0.5) * 1.1) p.put(x + i, y + j, '#e4eaea');
  return p;
}
/* the water is very cold tonight */
export function icesea(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#080c24', '#0e1534', '#152046', '#1f2f5a', '#2e446e'], 78);
  stars(p, 80, 70, ['#ffffff', '#b0c8f4', '#5c74ac'], 41);
  const berg = (pts, c) => {
    p.part(t => {
      t.poly(pts, c);
    }, '#1c3054');
    const m = pts.reduce((a, q) => (q[1] < a[1] ? q : a));
    p.poly([m, ...pts.slice(pts.indexOf(m) + 1)], mix(c, '#3a6aa8', 0.45));
    p.line([m, pts[0]], '#ffffff');
  };
  berg(
    [
      [44, 77],
      [50, 60],
      [57, 52],
      [62, 40],
      [68, 55],
      [76, 63],
      [82, 77],
    ],
    '#c8e0f4',
  );
  berg(
    [
      [160, 77],
      [168, 62],
      [176, 50],
      [184, 64],
      [192, 77],
    ],
    '#a8c8e4',
  );
  berg(
    [
      [4, 77],
      [12, 64],
      [18, 58],
      [26, 70],
      [32, 77],
    ],
    '#a8c8e4',
  );
  /* a ship with all its lights on, and one end too low */
  p.part(t => {
    for (let i = 0; i < 40; i++) {
      const y = 76 - i * 0.3;
      t.rect(112 + i, y - 7, 1, Math.max(0, 77 - y + 7), i > 36 ? '#3a3a58' : '#22243e');
      t.put(112 + i, y - 7, '#e8e0d0');
      if (i > 5 && i < 33) t.rect(112 + i, y - 12, 1, 5, '#d8d4e0');
    }
    for (const i of [10, 17, 24, 30]) t.rect(112 + i - 1, 76 - i * 0.3 - 21, 4, 9, '#d88a4a');
    for (const i of [10, 17, 24, 30]) t.rect(112 + i - 1, 76 - i * 0.3 - 21, 4, 2, INK);
  }, '#0c1028');
  for (let i = 7; i < 33; i += 2) p.put(112 + i, 76 - i * 0.3 - 10, '#ffe08a');
  for (let i = 5; i < 38; i += 3) p.put(112 + i, 76 - i * 0.3 - 4, '#ffd070');
  sea(p, 77, ['#24406e', '#1a315c', '#13264c', '#0d1b3c'], ['#6a94c8', '#325488']);
  path(p, 130, 78, '#d8a860', 5);
  for (const [x, y, w] of [
    [52, 88, 11],
    [146, 92, 10],
    [88, 82, 6],
    [20, 92, 12],
    [178, 86, 9],
  ]) {
    p.rect(x, y, w, 2, '#c8e4f4');
    p.rect(x + 1, y - 1, w - 3, 1, '#ffffff');
    p.rect(x, y + 2, w, 1, '#4a78ac');
  }
  return p;
}

/* the roofs of London, just before the lamps are lit */
export function chimneys(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3c4a8a', '#5c64a4', '#8a84b8', '#bca0bc', '#e8b8ac', '#fcd4a0'], 88);
  const cl = ['#f4d8d8', '#d8b4c8', '#a890b8', '#7c74a8'];
  high(p, cl);
  puff(
    p,
    [
      [100, 34, 5],
      [109, 30, 8],
      [120, 33, 7],
      [128, 37, 4],
    ],
    cl,
    39,
  );
  puff(
    p,
    [
      [20, 44, 5],
      [29, 41, 7],
      [170, 36, 6],
      [180, 33, 8],
    ],
    cl,
    48,
  );
  /* far away: a dome, and the clock everybody knows */
  const far = '#7c78a8',
    lit = '#9c94bc';
  each(11, (x, k) => p.rect(x, 80 - hash(k) * 9, 11, 20, k % 2 ? far : '#7470a0'));
  p.rect(68, 66, 24, 20, far);
  p.ell(80, 65, 9, 9, far);
  p.ell(78, 63, 4, 6, lit);
  p.rect(79, 50, 2, 8, far);
  p.rect(76, 57, 8, 2, lit);
  p.part(t => {
    t.rect(131, 42, 11, 48, '#a88c74');
    t.rect(131, 42, 3, 48, '#c8a888');
    t.rect(129, 40, 15, 3, '#c8a888');
    for (let j = 0; j < 14; j++)
      t.rect(136 - (13 - j < 7 ? 5 : 2) * (j / 13), 26 + j, 1 + (13 - j < 7 ? 10 : 4) * (j / 13), 1, '#5a6a7c');
    t.rect(130, 28 + 9, 13, 3, '#5a6a7c');
  }, '#54486c');
  disc(p, 136, 49, 4, '#fff2c0');
  p.rect(136, 46, 1, 4, INK);
  p.rect(136, 49, 3, 1, INK);
  for (let j = 58; j < 86; j += 6) for (const i of [134, 138]) p.rect(i, j, 1, 4, '#6c5868');
  /* the roofs in front, each with its pots */
  const roof = (x, y, w, c) => {
    p.part(t => {
      for (let j = 0; j < B - y; j++) {
        const q = Math.min(w / 2, 5 + j * 1.3);
        for (let i = -q; i <= q; i++)
          t.put(
            x + i,
            y + j,
            j % 4 === 3
              ? mix(c, INK, 0.3)
              : mod(i + (j >> 2) * 3, 6) === 0
                ? mix(c, INK, 0.18)
                : i < 0
                  ? mix(c, '#ffe0c8', 0.14)
                  : c,
          );
      }
    });
    p.part(t => {
      t.rect(x - 9, y - 9, 13, 16, '#8c5648');
      t.rect(x - 9, y - 9, 3, 16, '#ac7058');
      for (let j = 0; j < 14; j += 3) t.rect(x - 8 + (j % 2) * 3, y - 7 + j, 5, 1, '#6c4040');
      t.rect(x - 10, y - 10, 15, 2, '#b4886c');
      for (const i of [-8, -3, 2]) {
        t.rect(x + i - 1, y - 16, 3, 6, '#c8704c');
        t.rect(x + i - 1, y - 16, 1, 6, '#e89468');
      }
    });
  };
  roof(18, 80, 58, '#4c4a70');
  roof(172, 80, 58, '#4c4a70');
  roof(60, 82, 46, '#5a5680');
  roof(148, 84, 50, '#5a5680');
  for (let y = 93; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(x, y, y === 93 ? '#a8a0c4' : y % 4 === 0 ? '#2e2c4c' : mod(x + (y >> 2) * 4, 8) === 0 ? '#38365a' : '#46446c');
  return p;
}
/* behind the houses at night. They would all like to sleep */
export function backyard(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#0e1434', '#161e48', '#20295a', '#2e386e'], 70);
  stars(p, 40, 50, ['#ffffff', '#a8b4ec', '#606cb0'], 51);
  p.ell(132, 34, 15, 15, '#c8b8f028');
  disc(p, 132, 34, 11, '#f8ecb4');
  disc(p, 130, 32, 8, '#fffbe0');
  p.rect(134, 37, 3, 2, '#e4d090');
  p.rect(127, 30, 2, 2, '#e4d090');
  const W = [
    [38, 44, '#4a4470'],
    [30, 54, '#3c4a72'],
    [42, 48, '#544060'],
    [34, 58, '#404468'],
  ];
  let x = 97 - 40,
    k = 0;
  while (x > L) x -= W[mod(--k, 4)][0];
  for (; x < R; k++) {
    const [w, y, c] = W[mod(k, 4)];
    p.part(t => {
      t.rect(x, y, w, B - y, c);
      for (let j = y + 3; j < B; j += 4) for (let i = (j % 8) / 2; i < w - 4; i += 9) t.rect(x + i, j, 4, 1, mix(c, INK, 0.18));
      t.rect(x - 1, y - 2, w + 2, 3, mix(c, '#c0c8ff', 0.3));
      t.rect(x + 6, y - 9, 5, 8, mix(c, '#804848', 0.4));
    });
    for (let j = y + 6; j < 84; j += 14)
      for (let i = x + 5; i < x + w - 7; i += 11) {
        const on = hash(i * 3 + j * 5) > 0.62;
        p.rect(i - 1, j - 1, 8, 10, INK);
        p.rect(i, j, 6, 8, on ? '#ffd880' : '#222a50');
        p.rect(i + 3, j, 1, 8, INK);
        p.rect(i, j + 3, 6, 1, INK);
        if (on) p.rect(i, j, 6, 1, '#fff4c8');
        p.rect(i - 2, j + 9, 10, 1, mix(c, '#c0c8ff', 0.4));
      }
    x += w;
  }
  /* washing that nobody took in */
  for (let i = L; i < R; i++) p.put(i, 66 + Math.sin((mod(i - 48, 98) / 98) * Math.PI) * 5, '#a8b0d8');
  each(98, q => {
    for (const [d, c, w, h] of [
      [-34, '#e8e4f0', 8, 9],
      [-22, '#c85a6a', 6, 7],
      [22, '#7ab0d8', 7, 9],
      [34, '#e8e4f0', 5, 6],
    ]) {
      p.rect(q + d, 70 - (Math.abs(d) > 30 ? 1 : 0), w, h, c);
      p.rect(q + d + w - 2, 70, 2, h - 1, mix(c, INK, 0.3));
    }
  });
  land(p, 92, 3, 2, 40, '#22304c', '#486080');
  return p;
}
/* a thousand and one of them */
export function minarets(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#120e38', '#1e1852', '#2e256c', '#4a3484', '#74468e', '#b0608c'], 90);
  stars(p, 70, 72, ['#ffffff', '#d0b8f8', '#8074c4'], 61);
  disc(p, 128, 36, 11, '#fff0c0');
  disc(p, 132, 33, 10, '#231c5a');
  const onion = (t, x, y, r, c) => {
    for (let j = -r * 1.5; j <= r * 0.7; j++) {
      const w =
        j < -r * 0.6 ? r * 0.72 * ((j + r * 1.5) / (r * 0.9)) ** 1.6 : r * Math.sqrt(Math.max(0, 1 - (j / (r * 1.1)) ** 2));
      for (let i = -w; i <= w; i++)
        t.put(x + i, y + j, i < -w * 0.35 ? mix(c, '#ffffff', 0.35) : i > w * 0.45 ? mix(c, INK, 0.35) : c);
    }
    t.rect(x, y - r * 1.5 - 4, 1, 5, '#ffd870');
  };
  const town = (y, c, lit, seed, gap, hi, dome) =>
    each(gap, (x, k) => {
      const h = 6 + hash(k * 3 + seed) * hi,
        w = gap + 1;
      if (hash(k * 5 + seed) > 0.45) p.part(t => onion(t, x + w / 2, y - h, w * 0.36, dome), mix(c, INK, 0.5));
      p.rect(x, y - h, w, B, c);
      p.rect(x, y - h, w, 1, mix(c, '#ffd0c0', 0.3));
      for (let j = 4; j < h + 4; j += 6)
        for (let i = 3; i < w - 3; i += 5)
          if (hash(k * 11 + i + j) > 0.5) {
            p.rect(x + i, y - h + j, 2, 3, lit);
            p.put(x + i, y - h + j, mix(lit, c, 0.5));
          }
    });
  town(80, '#5a3c80', '#f0a878', 3, 16, 14, '#8a5a9c');
  const tower = (x, y, h) => {
    p.part(t => {
      t.rect(x - 3, y - h, 7, h + 20, '#c89a7c');
      t.rect(x - 3, y - h, 2, h + 20, '#ecc49c');
      t.rect(x + 2, y - h, 2, h + 20, '#8c6474');
      for (const j of [0.34, 0.68]) t.rect(x - 5, y - h * j, 11, 2, '#ecc49c');
      onion(t, x + 0.5, y - h - 2, 5, '#3f9ab0');
    });
    p.rect(x, y - h + 4, 1, 4, '#ffd870');
  };
  tower(60, 84, 38);
  tower(146, 84, 26);
  tower(8, 84, 30);
  tower(182, 84, 36);
  town(93, '#3c2a60', '#ffd070', 8, 21, 12, '#c89a4c');
  for (let y = 96; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(x, y, y === 96 ? '#ecc49c' : y === 100 ? '#6c4c6c' : mod(x + (y > 100 ? 8 : 0), 16) === 0 ? '#7c5874' : '#a87c80');
  return p;
}
/* down there is where he hangs his gloves out to dry: snow, sun, and a long way to go */
export function piste(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#2f86e0', '#4c9cea', '#70b4f0', '#9accf4', '#c8e4f8'], 78);
  disc(p, 58, 34, 10, '#fff4b8');
  disc(p, 58, 34, 7.5, '#fffde8');
  mountains(p, {
    tops: [
      [128, 46, 1.5],
      [70, 28, 1.8],
      [168, 30, 1.6],
      [20, 38, 1.6],
    ],
    base: 80,
    to: 88,
    c: '#7c90b8',
    seed: 6,
    cap: 0.75,
  });
  land(p, 84, 3, 7, 60, '#dcecfa', '#ffffff', '#c4dcf2');
  each(
    8,
    (x, k) =>
      hash(k + 2) > 0.35 &&
      spruce(p, x + hash(k) * 5, 86 + hash(k + 4) * 3, 12 + hash(k + 7) * 6, '#3c7a6c', { snow: '#dcecfa' }),
  );
  /* the lift */
  for (const x of [52, 148]) {
    p.rect(x, 54, 2, 34, '#5a6480');
    p.rect(x - 4, 54, 10, 2, '#5a6480');
  }
  for (let x = L; x < R; x++) p.put(x, 55 + Math.sin((mod(x - 52, 96) / 96) * Math.PI) * 3, '#4c5670');
  for (const x of [72, 102, 130]) {
    p.rect(x, 58, 1, 6, '#4c5670');
    p.rect(x - 3, 64, 8, 2, '#e8504c');
    p.rect(x - 3, 61, 1, 4, '#b83840');
  }
  for (let y = 88; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(x, y, y === 88 ? '#ffffff' : hash((x >> 1) * 3 + y * 11) > 0.94 ? '#ffffff' : y > 98 ? '#d4e6f8' : '#e8f2fc');
  for (const [x, d] of [
    [60, 0.9],
    [66, 0.9],
    [128, -1.1],
    [134, -1.1],
  ])
    for (let j = 0; j < 16; j++) p.rect(x + d * j * 1.6 + Math.sin(j / 3) * 2, 88 + j, 2, 1, '#b0cce8');
  for (const [x, y, c] of [
    [50, 99, '#e8504c'],
    [141, 97, '#3c7ce0'],
    [16, 98, '#3c7ce0'],
    [176, 98, '#e8504c'],
  ]) {
    p.rect(x, y - 15, 1, 16, c);
    p.rect(x + 1, y - 15, 6, 5, c);
    p.rect(x + 1, y - 15, 6, 1, mix(c, '#ffffff', 0.4));
  }
  return p;
}
/* long and dark halls under the mountain, and something with fire in it is awake */
export function halls(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  for (let y = T; y < B; y++) {
    const v = y / 96;
    for (let x = L; x < R; x++)
      p.put(
        x,
        y,
        ['#0c0a16', '#140e1e', '#241426', '#40182a', '#6e2428', '#a83c24'][
          Math.max(0, Math.min(5, Math.floor(v * 5.6 + (th(x, y) - 0.5) * 0.6)))
        ],
      );
  }
  const pillar = (x, w, a, b, c, d) => {
    for (let y = T; y < 95; y++) {
      const g = y > 70 ? mix(b, '#e86030', (y - 70) / 60) : b,
        flare = y > 84 ? (y - 84) * 0.5 : y < 30 ? Math.min(7, (30 - y) * 0.4) : 0;
      for (let i = -w - flare; i <= w + flare; i++)
        p.put(x + i, y, i < -w * 0.7 - flare * 0.8 ? a : i > w * 0.6 ? d : mod(Math.round(i), 4) === 0 ? c : g);
    }
    for (const y of [40, 66]) {
      p.rect(x - w - 1, y, w * 2 + 3, 4, b);
      p.rect(x - w - 1, y, w * 2 + 3, 1, a);
      for (let i = -w + 1; i < w; i += 4) p.rect(x + i, y + 2, 2, 1, d);
    }
  };
  each(18, x => pillar(x + 9, 3, '#3a2238', '#28182c', '#1e1222', '#150d1a'));
  for (const x of [54, 140, 8, 186]) pillar(x, 8, '#8a4c44', '#4c3044', '#38243a', '#22162a');
  /* a bridge of stone without a rail */
  for (let y = 95; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(
        x,
        y,
        y === 95 ? '#a89aa8' : y > 101 ? '#2c2230' : mod(x + (y > 98 ? 7 : 0), 15) === 0 || y === 98 ? '#443848' : '#6c5e70',
      );
  for (let k = 0; k < across(46); k++) p.put(along(hash(k * 3)), 30 + hash(k * 7) * 62, ['#ffb050', '#ff7038', '#ffe090'][k % 3]);
  p.glow(97, 96, 70, 34, '#ff7030', 0.5);
  return p;
}
/* the others look out to sea, or away from it. Nobody is sure */
export function heads(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3c8cdc', '#58a4e6', '#7cbcee', '#a8d6f4', '#d4ecf4'], 70);
  const cl = ['#ffffff', '#ffffff', '#e0eef8', '#b4d0ea'];
  high(p, cl);
  puff(
    p,
    [
      [98, 36, 5],
      [107, 32, 8],
      [118, 35, 6],
    ],
    cl,
    40,
  );
  puff(
    p,
    [
      [24, 44, 6],
      [33, 41, 8],
      [172, 40, 6],
      [181, 37, 8],
    ],
    cl,
    48,
  );
  sea(p, 70, ['#5ab8dc', '#3ca0d0', '#2c8cc4'], ['#c8f0f8', '#7cd0ea']);
  for (let x = L; x < R; x++) {
    const y = Math.round(
      84 - 16 * Math.exp(-(((x - 150) / 40) ** 2)) - 10 * Math.exp(-(((x - 40) / 34) ** 2)) - rough(x, 4, 30) * 3,
    );
    for (let j = y; j < B; j++)
      p.put(x, j, j === y ? '#b4d468' : j < y + 3 ? '#8cb84c' : hash(x * 3 + j * 7) > 0.92 ? '#8cb84c' : '#6e9c40');
  }
  const head = (x, y, k, dir) => {
    const q = u => x + u * dir * k;
    p.part(t => {
      for (let j = 0; j < 26 * k; j++) {
        const v = j / k,
          back = v < 3 ? 5 : 6,
          front = v < 3 ? 4 : v < 7 ? 7 : v < 9 ? 5 : v < 16 ? 6 + (v - 9) * 0.45 : v < 18 ? 6 : v < 22 ? 7 : 5.5;
        for (let i = -back * k; i <= front * k; i++) {
          const u = i / k;
          t.put(
            x + i * dir,
            y - 26 * k + j,
            u < -2.5 ? '#9a988c' : hash(i * 3 + j * 5) > 0.9 ? '#a8a698' : u > front - 1.6 ? '#7a786e' : '#8a887c',
          );
        }
      }
    });
    p.rect(Math.min(q(3), q(6)), y - 19 * k, 3 * k, 2 * k, '#4c4a46');
    p.rect(Math.min(q(3), q(6)), y - 8.4 * k, 3 * k, 1, '#4c4a46');
  };
  head(110, 79, 0.45, 1);
  head(84, 80, 0.45, 1);
  head(54, 86, 1, 1);
  head(148, 88, 1.2, -1);
  head(14, 88, 1.1, 1);
  head(182, 88, 1, -1);
  tufts(p, 34, 88, B - 1, ['#4c7430', '#94bc50', '#c4dc7c'], { seed: 7 });
  return p;
}

/* the last bus on a wet night, with the wood right behind the road */
export function rainwood(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#0c1a2c', '#12263a', '#1a3448', '#244656'], 84);
  each(13, (x, k) => {
    const w = 2 + hash(k) * 2;
    p.rect(x + hash(k * 3) * 6, T, w, 90 - T, '#1a3042');
  });
  each(21, (x, k) => crown(p, x + hash(k) * 8, 74 + hash(k * 3) * 6, 12, '#1f4a48', k, 0.7));
  each(29, (x, k) => {
    const q = x + 14 + hash(k * 5) * 6;
    for (let j = T; j < 92; j++) {
      const w = 3.5 + (j > 82 ? (j - 82) * 0.5 : 0);
      for (let i = -w; i <= w; i++)
        p.put(
          q + i,
          j,
          i < -w * 0.4 ? '#3c4c54' : i > w * 0.4 ? '#141f2a' : hash(i * 3 + (j >> 2)) > 0.7 ? '#202e38' : '#2a3a44',
        );
    }
  });
  for (let k = 0; k * 16 + L < R + 16; k++) crown(p, L + k * 16, 24 + hash(k) * 5, 13, '#2a5a50', k, 0.62);
  if (T < 14)
    for (let y = T; y < 20; y++)
      for (let x = L; x < R; x++)
        if (hash(x * 3.3 + y * 9.1) > 0.12) p.put(x, y, hash((x >> 1) * 5 + (y >> 1) * 3) > 0.7 ? '#2a5a50' : '#183a3c');
  each(12, (x, k) => crown(p, x, 88 + hash(k) * 2, 7, '#2f6650', k + 3, 0.7));
  /* a lamp */
  p.glow(136, 48, 40, 48, '#ffe0a0', 0.75);
  p.part(t => {
    t.rect(148, 40, 2, 52, '#5c6a78');
    t.rect(136, 40, 14, 2, '#5c6a78');
    t.rect(132, 41, 8, 3, '#7c8a98');
  });
  p.rect(133, 44, 6, 2, '#fff8d8');
  for (let y = 92; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(
        x,
        y,
        y === 92
          ? '#8094a0'
          : y < 95
            ? '#4a5c68'
            : hash(Math.floor((x + y * 7) / 6) + y * 3) > 0.84
              ? Math.abs(x - 132) < 22
                ? '#d8c088'
                : '#587082'
              : '#2c3c4a',
      );
  for (let k = 0; k < across(150); k++) {
    const x = along(hash(k * 3)),
      y = T + hash(k * 7) * (92 - T);
    for (let j = 0; j < 5; j++) p.put(x - (j >> 1), y + j, '#a8c8e07a');
  }
  return p;
}
/* the day of the tournament */
export function lists(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#4a9ce4', '#66b0ec', '#8cc6f2', '#b8def6', '#e0f0f4'], 86);
  const cl = ['#ffffff', '#ffffff', '#e0eef8', '#b8d2ec'];
  high(p, cl);
  puff(
    p,
    [
      [126, 32, 5],
      [135, 28, 8],
      [146, 31, 6],
    ],
    cl,
    36,
  );
  puff(
    p,
    [
      [22, 36, 6],
      [31, 33, 8],
    ],
    cl,
    41,
  );
  land(p, 82, 3, 10, 50, '#8cbc6c', '#b4d888');
  /* the castle on its hill */
  p.part(t => {
    const w = (x, y, a, b) => {
      t.rect(x, y, a, b, '#b8b0b8');
      t.rect(x, y, 2, b, '#dcd6da');
      t.rect(x + a - 2, y, 2, b, '#8c8494');
      for (let i = 0; i < a; i += 4) t.rect(x + i, y - 2, 2, 2, '#b8b0b8');
    };
    w(58, 54, 34, 24);
    w(54, 44, 9, 34);
    w(88, 44, 9, 34);
    w(70, 36, 11, 42);
    for (const [x, y, r] of [
      [58, 42, 6],
      [92, 42, 6],
      [75.5, 34, 7],
    ])
      for (let j = 0; j < 11; j++) t.rect(x - (r * j) / 11, y - 11 + j, (2 * r * j) / 11 + 1, 1, '#c8504c');
  });
  p.rect(71, 68, 9, 10, INK);
  p.rect(72, 69, 7, 9, '#5a3c34');
  for (const [x, y] of [
    [58, 50],
    [92, 50],
    [75, 44],
    [75, 54],
  ])
    p.rect(x, y, 2, 4, '#3a3444');
  p.rect(75, 18, 1, 6, INK);
  p.rect(76, 18, 6, 3, '#ffd050');
  each(15, (x, k) => crown(p, x, 85 + hash(k) * 2, 6 + hash(k + 2) * 3, '#4f8f4c', k, 0.75));
  const tent = (x, y, a, b) => {
    p.part(t => {
      for (let j = 0; j < 26; j++) {
        const w = j < 11 ? j * 1.2 + 1 : 12 + (j - 11) * 0.16;
        for (let i = -w; i <= w; i++)
          t.put(
            x + i,
            y - 26 + j,
            mod(Math.floor((i / w) * 3 + 20.5), 2) ? (i > w * 0.4 ? mix(a, INK, 0.25) : a) : i > w * 0.4 ? mix(b, INK, 0.2) : b,
          );
      }
      t.rect(x - 13, y - 15, 27, 2, '#ffd050');
    });
    p.rect(x, y - 34, 1, 8, INK);
    p.rect(x + 1, y - 34, 6, 3, a);
  };
  tent(142, 93, '#3c6cc8', '#f0ece4');
  tent(20, 93, '#c8483c', '#f0ece4');
  tent(180, 93, '#c8483c', '#f0ece4');
  land(p, 92, 6, 2, 40, '#6aa84c', '#a8d470', '#82bc58');
  for (let x = L; x < R; x++) {
    p.rect(x, 86, 1, 6, mod(x - 97, 16) < 8 ? '#c8483c' : '#f0ece4');
    p.put(x, 86, '#ffd050');
    p.put(x, 92, INK);
  }
  tufts(p, 24, 95, B - 1, ['#3f7434', '#8cc45c', '#c4e48c'], { seed: 3 });
  return p;
}
/* all the way to the north, seen from a goose */
export function north(more, { up, down, on = 1 } = {}) {
  /* from the ground the horizon is low, and it goes down as he goes up */
  const p = sheet(more, up, down),
    q = Math.round(32 * (1 - on));
  sky(p, ['#5aa8e4', '#78bcec', '#9cd0f0', '#c4e2f2', '#ecf0e4'], 60 + q);
  mountains(p, { tops: chain(5, 18, 30, 1.6), base: 59 + q, to: 60 + q, c: '#8ca4c4', seed: 9, cap: 0.7 });
  const C = ['#6ea84c', '#8cbc54', '#d8bc58', '#4f8c48', '#a8c860', '#c89c50'];
  for (let y = 57; y + q < B; y++) {
    const z = 1 + (y - 57) * 0.11;
    for (let x = L; x < R; x++) {
      const u = (x - 97) / z + 200 + rough(y, 3, 20) * 3,
        v = Math.log(y - 52) * 9,
        a = Math.floor(u / 11 + Math.floor(v / 3.4) * 0.37),
        b = Math.floor(v / 3.4),
        k = Math.floor(hash(a * 3 + b * 11) * 6),
        edge = mod(u + b * 0.37 * 11, 11) < 0.7 || mod(v, 3.4) < 0.35;
      let c = edge ? '#3f7440' : C[k];
      if (!edge && k > 1 && k !== 3 && mod(Math.floor(x + y * 1.5), 4) === 0) c = mix(c, '#5a4020', 0.16);
      if (k === 3 && hash(x * 3 + y * 7) > 0.6) c = '#3c7440';
      p.put(x, y + q, y < 60 ? mix(c, '#b8d0dc', 0.5) : c);
    }
  }
  /* a river, and lakes with the sky in them */
  for (let y = 58; y < B; y++) {
    const z = 1 + (y - 57) * 0.13,
      m = 62 + Math.sin((y - 58) / 7) * 11 + (y - 58) * 0.4;
    for (let i = -z * 1.5; i <= z * 1.5; i++) p.put(m + i, y + q, i < -z ? '#d4ecf4' : '#5cb0e0');
  }
  for (const [x, y, w, h] of [
    [122, 66, 14, 2],
    [140, 80, 17, 4],
    [16, 74, 14, 3],
    [178, 70, 13, 3],
  ]) {
    p.ell(x, y + q, w + 1, h + 1, '#3f7440');
    p.ell(x, y + q, w, h, '#5cb0e0');
    p.rect(x - w * 0.6, y + q - 1, w * 0.7, 1, '#d4ecf4');
  }
  for (const [x, y] of [
    [88, 74],
    [104, 88],
    [50, 92],
    [160, 92],
  ]) {
    p.rect(x, y + q, 5, 3, '#c8483c');
    p.rect(x, y + q - 2, 5, 2, '#6c4450');
    p.put(x + 2, y + q + 1, '#ffffff');
  }
  const cl = ['#ffffff', '#ffffff', '#e4f0f8', '#c0d8ec'];
  high(p, cl);
  puff(
    p,
    [
      [124, 38, 5],
      [133, 34, 8],
      [144, 37, 6],
    ],
    cl,
    42,
  );
  puff(
    p,
    [
      [52, 46, 4],
      [60, 43, 6],
      [68, 46, 4],
    ],
    cl,
    49,
  );
  puff(
    p,
    [
      [20, 34, 6],
      [30, 31, 8],
      [178, 44, 7],
    ],
    cl,
    48,
  );
  return p;
}
/* follow the road */
export function emerald(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#5cb4e8', '#7cc6ec', '#a4daea', '#ccecdc', '#f0f8cc'], 86);
  p.ell(97, 66, 50, 38, '#e8ffb850');
  p.ell(97, 66, 36, 30, '#f4ffd060');
  const tower = (x, y, w, h) => {
    p.part(t => {
      for (let j = -w; j < h; j++) {
        const q = j < 0 ? (w / 2) * ((j + w) / w) ** 0.7 : w / 2;
        for (let i = -q; i <= q; i++) t.put(x + i, y + j, i < -q * 0.45 ? '#a8f4b8' : i > q * 0.4 ? '#1f8c60' : '#46c880');
      }
      t.rect(x, y - w - 5, 1, 6, '#d8ffd0');
    }, '#146048');
    for (let j = 3; j < h - 2; j += 5) p.rect(x, y + j, 1, 3, '#f4ffd0');
  };
  for (const [x, y, w] of [
    [78, 60, 7],
    [116, 58, 7],
    [86, 50, 8],
    [108, 47, 8],
    [97, 40, 11],
    [70, 68, 6],
    [124, 67, 6],
  ])
    tower(x, y, w, 80 - y);
  land(p, 80, 5, 5, 50, '#7cc45c', '#b0e480');
  land(p, 85, 8, 3, 40, '#5aa84c', '#8cd068');
  for (let y = 78; y < B; y++) {
    const z = 2 + (y - 78) * 1.45,
      m = 97 + Math.sin((y - 78) / 4.2) * 9 * (1 - (y - 78) / 26);
    for (let i = -z; i <= z; i++) {
      const row = Math.floor(Math.sqrt(y - 77) * 3.2),
        e = Math.abs(i) > z - 1;
      p.put(
        m + i,
        y,
        e
          ? '#a87820'
          : mod(i / (0.5 + z * 0.05) + row * 3, 6) < 1
            ? '#d8a030'
            : hash(Math.floor(i / 4) + row * 7) > 0.6
              ? '#ffe888'
              : '#f8d050',
      );
    }
  }
  for (let k = 0; k < across(150); k++) {
    const y = 84 + hash(k * 5) ** 0.8 * (B - 85),
      x = along(hash(k * 3)),
      z = 3 + (y - 78) * 1.45,
      m = 97 + Math.sin((y - 78) / 4.2) * 9 * (1 - (y - 78) / 26);
    if (Math.abs(x - m) < z + 1) continue;
    const s = y > 93 ? 3 : 2;
    p.rect(x, y, s, 2, '#e8403c');
    p.put(x, y, '#ff8a70');
    if (s > 2) p.put(x + 1, y + 1, INK);
  }
  return p;
}
/* an old town at night, all gables and towers */
export function oldtown(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#141830', '#1e2444', '#2c3258', '#40426c', '#5c5480'], 84);
  const cl = ['#6c6c98', '#54567f', '#40446a', '#303656'];
  high(p, cl);
  puff(
    p,
    [
      [108, 36, 6],
      [119, 32, 9],
      [132, 35, 8],
      [142, 39, 5],
    ],
    cl,
    42,
  );
  puff(
    p,
    [
      [14, 40, 7],
      [25, 36, 9],
      [176, 30, 8],
      [186, 33, 7],
    ],
    cl,
    44,
  );
  disc(p, 70, 33, 9, '#f4ecc4');
  disc(p, 69, 32, 7, '#fffce4');
  puff(
    p,
    [
      [60, 39, 4],
      [68, 38, 5],
      [77, 40, 4],
    ],
    cl,
    43,
  );
  const spire = (x, y, w, h, c) =>
    p.part(t => {
      for (let j = 0; j < h; j++) t.rect(x - (w / 2) * (j / h) ** 1.2, y - h + j, w * (j / h) ** 1.2 + 1, 1, c);
      t.rect(x - w / 2 + 1, y, w - 1, 95 - y, '#4a4468');
      t.rect(x - w / 2 + 1, y, 2, 95 - y, '#6c648c');
      for (const s of [-1, 1])
        for (let j = 0; j < h * 0.4; j++)
          t.rect(x + (s * w) / 2 - (j / (h * 0.4)) * 1.5, y - h * 0.4 + j, (j / (h * 0.4)) * 3 + 1, 1, c);
    }, '#1a1a34');
  spire(122, 56, 11, 26, '#2c2c50');
  spire(136, 56, 11, 26, '#2c2c50');
  p.rect(121, 60, 2, 5, '#ffd070');
  p.rect(135, 60, 2, 5, '#ffd070');
  spire(20, 60, 12, 24, '#2c2c50');
  const H = [
    ['#6a5478', '#8c4850'],
    ['#4f5c80', '#6c3c4c'],
    ['#7a5c6c', '#5c4468'],
    ['#5a6a78', '#84484c'],
  ];
  each(20, (x, k) => {
    const [c, r] = H[mod(k * 3, 4)],
      y = 70 - hash(k * 5) * 8,
      w = 20;
    p.part(t => {
      t.rect(x, y, w, B - y, c);
      if (k % 2) for (let j = 0; j < 12; j++) t.rect(x + 10 - ((j >> 2) * 3.4 + 2), y - 12 + j, (j >> 2) * 6.8 + 4, 1, c);
      else for (let j = 0; j < 12; j++) t.rect(x + 9 - j * 0.86, y - 12 + j, 2 + j * 1.72, 1, j % 3 === 2 ? mix(r, INK, 0.3) : r);
      t.rect(x + w - 2, y, 2, B - y, mix(c, INK, 0.3));
    });
    if (k % 2) p.rect(x + 9, y - 5, 2, 4, '#ffd880');
    for (let j = y + 4; j < 88; j += 9)
      for (const i of [3, 12]) {
        const on = hash(k * 7 + j + i) > 0.5;
        p.rect(x + i - 1, j - 1, 6, 7, INK);
        p.rect(x + i, j, 4, 5, on ? '#ffd070' : '#28304c');
        p.rect(x + i + 2, j, 1, 5, INK);
      }
  });
  for (let y = 93; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(
        x,
        y,
        y === 93
          ? '#7c7c9c'
          : mod(x + (mod(y, 6) > 2 ? 4 : 0), 8) === 0 || y % 3 === 0
            ? '#34385a'
            : hash((x >> 3) + (y >> 1) * 5) > 0.7
              ? '#5c6080'
              : '#4a4e70',
      );
  return p;
}
/* that famous night, in thick paint */
export function starry(more, { up, down, on = 1 } = {}) {
  const p = sheet(more, up, down),
    C = ['#142a6c', '#1f4494', '#2f62b4', '#4c86c8', '#7cb0d8', '#b8d8e0'],
    whirl = [
      [88, 44, 15, 1],
      [66, 52, 9, -1],
      [118, 50, 10, -1],
      [18, 40, 13, 1],
      [178, 50, 12, -1],
    ],
    lights = [
      [56, 32, 6],
      [76, 26, 4],
      [108, 28, 5],
      [122, 38, 4],
      [48, 54, 4],
      [8, 24, 5],
      [164, 28, 5],
      [186, 36, 4],
    ],
    moon = [140, 34, 9];
  for (let y = T; y < 90; y++)
    for (let x = L; x < R; x++) {
      /* every stroke goes along with the wind */
      let ph = y * 0.55 + Math.sin(x / 15 + y / 22) * 4.2,
        glow = 0;
      for (const [a, b, r, s] of whirl) {
        const d = Math.hypot(x - a, (y - b) * 1.15);
        if (d < r * 1.6) {
          const m = Math.max(0, Math.min(1, (r * 1.6 - d) / (r * 0.7)));
          ph = ph * (1 - m) + (d * 0.75 - Math.atan2(y - b, x - a) * s * 1.6 + 20) * m;
        }
      }
      let c = C[Math.min(4, Math.floor(mod(ph + rough(x + y * 3, 5, 9) * 1.4, 5)))];
      for (const [a, b, r] of [...lights, moon]) {
        const d = Math.hypot(x - a, y - b) / r;
        if (d < 2) glow = Math.max(glow, 2 - d);
        if (d < 2)
          c =
            d < 0.55
              ? '#fffbd0'
              : d < 1
                ? '#ffd84c'
                : mod(Math.floor(d * 5 + hash(Math.floor(Math.atan2(y - b, x - a) * 3)) * 2), 2)
                  ? d < 1.5
                    ? '#f0e088'
                    : '#a8d0c8'
                  : C[2 + Math.floor(d)];
      }
      p.put(x, y, c);
    }
  disc(p, 144, 32, 6.5, '#e8b83c');
  disc(p, 140, 34, 1, '#ffd84c');
  const hills = ['#1c3a78', '#24508c', '#183060'];
  for (let k = 0; k < 3; k++)
    for (let x = L; x < R; x++) {
      const y = Math.round(80 + k * 5 - rough(x, k * 4 + 2, 34) * 14);
      for (let j = y; j < B; j++)
        p.put(
          x,
          j,
          j === y ? '#5c94c0' : mod(j + Math.round(rough(x, k + 3, 12) * 5), 4) === 0 ? mix(hills[k], '#7cb0d8', 0.35) : hills[k],
        );
    }
  each(9, (x, k) => {
    const h = 5 + hash(k) * 4,
      y = 93 - hash(k + 4) * 3;
    p.rect(x, y - h, 8, h + 3, k % 2 ? '#2c4c78' : '#3c5c80');
    for (let j = 0; j < 4; j++) p.rect(x - 1 + j, y - h - j, 10 - j * 2, 1, k % 3 ? '#4c3c5c' : '#2c3c5c');
    p.rect(x + 2, y - h + 3, 2, 2, '#ffc848');
    if (hash(k + 9) > 0.5) p.rect(x + 5, y - h + 3, 2, 2, '#ffe080');
  });
  for (let j = 0; j < 22; j++) p.rect(108 - (j / 22) * 1.6, 68 + j, 1 + (j / 22) * 3.2, 1, '#2c4470');
  land(p, 97, 3, 3, 24, '#143050', '#3c7c8c', '#245c6c');
  /* the cypress */
  for (const [x, h, w] of [
    [52, 58, 7],
    [60, 34, 4],
  ])
    for (let j = 0; j < h; j++) {
      const v = j / h,
        q = w * Math.sin(Math.min(1, v * 1.25) * 1.5) * (0.8 + Math.sin(j / 3.2) * 0.16);
      for (let i = -q; i <= q; i++)
        p.put(
          x + i + Math.sin(j / 6) * 1.4,
          100 - h + j,
          mod(Math.floor(i * 1.3 + Math.sin(j / 4) * 2), 3) === 0 ? '#2f5c4c' : i > q * 0.5 ? '#0c1c24' : '#17382f',
        );
    }
  /* he paints it from one side to the other. What he hasn't come to yet is bare canvas, with a few lines in charcoal */
  if (on < 1) {
    const edge = 24 + on * 148;
    for (let y = T; y < B; y++)
      for (let x = L; x < R; x++) {
        if (x < edge + (hash(y >> 1) - 0.5) * 12) continue;
        const hill = Math.abs(y - 80 + rough(x, 2, 34) * 14) < 0.6 || Math.abs(y - 90 + rough(x, 10, 34) * 14) < 0.6,
          round = Math.abs(Math.hypot(x - moon[0], y - moon[1]) - 11) < 0.6 || Math.abs(Math.hypot(x - 88, y - 44) - 12) < 0.5;
        p.put(
          x,
          y,
          (hill || round) && hash(x * 3 + y * 5) > 0.25 ? '#a89a88' : (x + y) % 2 === 0 && y % 2 === 0 ? '#e4d8bc' : '#efe6cf',
        );
      }
  }
  return p;
}
/* the wood where her house walks about */
export function birches(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#1c2a44', '#2a3c58', '#3c546c', '#58747c', '#7c988c'], 94);
  disc(p, 122, 36, 11, '#e8e4c0');
  disc(p, 121, 35, 9, '#faf6da');
  each(7, (x, k) => p.rect(x + hash(k) * 5, T, 1 + (k & 1), 90 - T, '#486474'));
  each(14, (x, k) => spruce(p, x + hash(k) * 8, 90, 26 + hash(k + 3) * 16, '#2c4a50', { wide: 0.7 }));
  const birch = (x, w, s) => {
    for (let j = T; j < 96; j++) {
      const q = x + Math.sin(j / 17 + s) * 1.5,
        f = j > 90 ? (j - 90) * 0.4 : 0;
      for (let i = -w - f; i <= w + f; i++) p.put(q + i, j, i < -w * 0.3 ? '#f4f0e8' : i > w * 0.5 ? '#98a0a8' : '#d4d4d0');
      p.put(q - w - f - 1, j, INK);
      p.put(q + w + f + 1, j, INK);
    }
    for (let j = T; j < 94; j += 5) {
      const k = hash(j * 3 + s),
        q = x + Math.sin(j / 17 + s) * 1.5;
      p.rect(q + (k > 0.5 ? -w : 0), j + k * 3, w * (0.6 + k), 1, '#3a3c44');
      if (k > 0.7) p.rect(q - 1, j + k * 3 + 1, 3, 1, '#3a3c44');
    }
  };
  for (const [x, w, s] of [
    [52, 3, 1],
    [68, 2, 4],
    [140, 3, 7],
    [148, 2, 2],
    [30, 3, 5],
    [10, 3, 8],
    [168, 3, 3],
    [188, 3, 9],
  ])
    birch(x, w, s);
  for (let k = 0; k < across(230); k++) {
    const x = along(hash(k * 3)),
      y = T + hash(k * 7) ** 1.3 * (34 - T);
    p.rect(x, y, 2, 1, ['#d8b048', '#b88c3c', '#e8cc6c', '#8a8c48'][k % 4]);
  }
  land(p, 92, 4, 3, 30, '#3a4c40', '#6c8460', '#4c6050');
  tufts(p, 34, 92, B - 1, ['#24342c', '#58744c', '#94a868'], { seed: 5 });
  for (const [x, y] of [
    [62, 98],
    [132, 97],
    [20, 98],
    [178, 99],
  ]) {
    p.part(t => {
      t.rect(x, y - 3, 3, 4, '#f0e8d8');
      t.ell(x + 1, y - 4, 4, 2.4, '#d84038');
    });
    p.put(x - 1, y - 5, '#fff0e8');
    p.put(x + 3, y - 4, '#fff0e8');
  }
  return p;
}
/* thar she blows */
export function stormsea(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#2a3240', '#3a4654', '#50606a', '#6e8484', '#98a898', '#c8c8a4'], 76);
  const cl = ['#7c8890', '#606c78', '#485460', '#343e4c'];
  each(14, (x, k) =>
    puff(
      p,
      [
        [x, 26 + hash(k) * 7, 9],
        [x + 7, 30 + hash(k + 2) * 7, 7],
      ],
      cl,
      999,
    ),
  );
  p.rect(L, T, R - L, 22 - T, cl[3]);
  each(15, (x, k) => puff(p, [[x + 4, 19 + hash(k + 7) * 5, 8]], cl, 999));
  for (const o of [0, 1])
    p.line(
      [
        [138 + o, 38],
        [134 + o, 47],
        [139 + o, 48],
        [132 + o, 62],
      ],
      o ? '#ffe890' : '#fffbe0',
    );
  /* waves, one row behind the other */
  const wave = (y0, tall, long, seed, c, d, e) => {
    for (let x = L; x < R; x++) {
      const u = mod(x / long + seed, 1),
        y = Math.round(y0 - tall * (u < 0.7 ? (u / 0.7) ** 2 : ((1 - u) / 0.3) ** 1.4) - rough(x, seed, 9) * 2);
      for (let j = y; j < B; j++)
        p.put(
          x,
          j,
          j < y + 2
            ? u > 0.35 && u < 0.86
              ? '#eef6f8'
              : e
            : mod(j - y + Math.round(rough(x, seed + 4, 14) * 5), 7) === 0
              ? e
              : j > y + 9
                ? c
                : d,
        );
    }
  };
  wave(76, 7, 34, 0.2, '#3c5c70', '#4c7084', '#7ca0ac');
  wave(83, 9, 46, 0.62, '#2c4a62', '#3a6078', '#6a94a4');
  wave(93, 9, 58, 0.1, '#203a54', '#2c5068', '#5a8498');
  for (let k = 0; k < across(110); k++) {
    const x = along(hash(k * 3)),
      y = 24 + hash(k * 7) * 70;
    for (let j = 0; j < 5; j++) p.put(x - j, y + j, '#c0d4dc70');
  }
  return p;
}
/* where the bricks are made of snow */
export function arctic(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#080e28', '#0e1a3c', '#142a50', '#1c4060', '#2a5c74'], 82);
  stars(p, 60, 66, ['#ffffff', '#b0d4f0', '#5c80a8'], 81);
  for (const [y0, tall, seed, c] of [
    [52, 26, 3, ['#50f0a0', '#38c890', '#2f8c98', '#3c5ca8']],
    [40, 20, 8, ['#70f4b8', '#40b8a0', '#4470b0', '#5c4c98']],
  ])
    for (let x = L; x < R; x++) {
      const m = y0 - 14 + rough(x, seed, 42) * 26,
        k = tall * (0.5 + rough(x, seed + 5, 6) * 0.9);
      for (let j = 0; j < k; j++) {
        const v = j / k;
        if (th(x, m - j) > v * 1.15 - 0.1) p.put(x, m - j, c[Math.min(3, Math.floor(v * 4))] + (v < 0.3 ? 'c0' : '80'));
      }
    }
  mountains(p, { tops: chain(12, 16, 26, 1.5), base: 84, to: 88, c: '#5c7ca8', seed: 7, cap: 0.9, snow: '#d0ecf8' });
  land(p, 88, 5, 4, 60, '#a8cce4', '#e4f8fc', '#c0dcee');
  ripples(p, 16, 90, B - 1, '#eefafe', '#7ca8cc', { seed: 3 });
  for (const [x, y, w, h] of [
    [50, 93, 13, 14],
    [144, 94, 15, 18],
    [12, 94, 14, 16],
    [182, 94, 12, 14],
  ]) {
    p.part(
      t =>
        t.poly(
          [
            [x - w / 2, y],
            [x - w * 0.3, y - h * 0.7],
            [x, y - h],
            [x + w * 0.35, y - h * 0.5],
            [x + w / 2, y],
          ],
          '#8cc4e4',
        ),
      '#2c5078',
    );
    p.poly(
      [
        [x, y - h + 1],
        [x - w * 0.26, y - h * 0.66],
        [x - w * 0.36, y - 1],
        [x - 1, y - 1],
      ],
      '#d4f0fa',
    );
  }
  return p;
}
/* red rock as far as you can see, and a very long way down */
export function canyon(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3f94dc', '#62aae4', '#90c4ea', '#c0dce4', '#f0e4c4', '#ffdca4'], 86);
  const cl = ['#ffffff', '#fff4e4', '#ecdcd8', '#ccc0d0'];
  high(p, cl);
  puff(
    p,
    [
      [118, 30, 4],
      [126, 27, 7],
      [136, 30, 5],
    ],
    cl,
    34,
  );
  puff(
    p,
    [
      [20, 38, 5],
      [29, 35, 7],
      [176, 40, 6],
    ],
    cl,
    43,
  );
  const butte = (x, y, w, base, c) => {
    const bands = [c, mix(c, '#5a2430', 0.22), mix(c, '#ffe0b0', 0.22), mix(c, '#5a2430', 0.1)];
    for (let j = y; j < base; j++) {
      const v = (j - y) / (base - y),
        half = w * (v < 0.55 ? 1 : 1 + (v - 0.55) * 1.7) + rough(j, x, 5) * 2 - 1;
      for (let i = -half; i <= half; i++) {
        const k = bands[mod(Math.floor((j + rough(x + i, 4, 14) * 4) / 4), 4)],
          crack = v < 0.6 && mod(Math.round(i + rough(j, x + 3, 9) * 2), 7) === 0;
        p.put(
          x + i,
          j,
          j === y
            ? mix(c, '#fff0d0', 0.5)
            : crack
              ? mix(k, '#5a2430', 0.4)
              : i > half * 0.35
                ? mix(k, '#5a2450', 0.34)
                : i < -half * 0.7
                  ? mix(k, '#ffe8c0', 0.25)
                  : k,
        );
      }
    }
  };
  for (const [x, y, w] of [
    [88, 62, 9],
    [112, 58, 6],
    [160, 60, 12],
    [30, 60, 10],
  ])
    butte(x, y, w, 80, '#d8a08c');
  for (const [x, y, w] of [
    [58, 45, 10],
    [142, 42, 12],
    [4, 48, 12],
    [190, 46, 12],
  ])
    butte(x, y, w, 86, '#d0704c');
  land(p, 84, 3, 4, 50, '#d88c58', '#f8c488');
  land(p, 93, 6, 3, 40, '#c87444', '#f0b070', '#b0603a');
  ripples(p, 14, 94, B - 1, '#e8a468', '#a45a38', { seed: 8 });
  for (const [x, y, h] of [
    [66, 90, 9],
    [128, 89, 8],
    [24, 91, 10],
    [172, 90, 9],
  ]) {
    p.rect(x, y - h, 2, h, '#4c8450');
    p.rect(x, y - h, 1, h, '#7cb468');
    p.rect(x - 3, y - h + 3, 1, 3, '#7cb468');
    p.rect(x - 3, y - h + 5, 3, 1, '#4c8450');
    p.rect(x + 4, y - h + 2, 1, 3, '#4c8450');
    p.rect(x + 2, y - h + 4, 3, 1, '#4c8450');
  }
  return p;
}
/* the mountain he comes from, on one of its louder days */
export function volcano(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#1c1226', '#321a34', '#541f3c', '#842c3e', '#bc483a', '#ec7c3c'], 84);
  const smoke = ['#a86458', '#74424c', '#4c2c40', '#321e32'];
  for (let k = 0; k < 7 - T / 6; k++) {
    const y = 40 - k * 6,
      r = 5 + k * 1.5,
      q = 124 + k * 3 + (hash(k) - 0.5) * 6;
    puff(
      p,
      [
        [q, y, r],
        [q + r, y - 3, r * 0.8],
        [q - r * 0.9, y + 1, r * 0.8],
      ],
      smoke,
      999,
    );
  }
  const cone = (m, top, wide, c, d, base) => {
    for (let y = top; y < base; y++) {
      const h = 7 + (y - top) ** 1.12 * wide;
      for (let i = -h; i <= h; i++)
        p.put(
          m + i,
          y,
          i < -h * 0.72 + rough(y, m, 7) * 6
            ? mix(c, '#ff9a60', 0.3)
            : hash(i * 1.7 + (y >> 1) * 5) > 0.86
              ? d
              : i > h * 0.3
                ? d
                : c,
        );
    }
  };
  cone(40, 60, 1.1, '#4c2a3c', '#3a2030', 90);
  cone(178, 56, 1.1, '#4c2a3c', '#3a2030', 90);
  cone(124, 44, 0.95, '#3c2434', '#2a1826', 90);
  p.glow(124, 43, 24, 18, '#ff8030', 0.8);
  p.rect(117, 43, 15, 2, '#ffd860');
  for (const [a, s, w] of [
    [-3, 1, 3],
    [4, 4, 2],
    [0, 7, 2],
  ])
    for (let y = 44; y < 90; y++) {
      const x = 124 + a * (1 + (y - 44) / 12) + Math.sin(y / 5 + s) * 2;
      p.rect(x, y, w, 1, '#ff7a28');
      p.put(x + (w >> 1), y, '#ffe070');
    }
  for (let k = 0; k < 26; k++) {
    const a = hash(k) * 3.1,
      r = 6 + hash(k * 3) * 26;
    p.rect(124 + Math.cos(a) * r, 42 - Math.sin(a) * r * 0.9, 1 + (k % 2), 1 + (k % 2), k % 3 ? '#ffb040' : '#fff0a0');
  }
  land(p, 89, 4, 5, 30, '#2c1c2a', '#6c3c40', '#3c2834');
  for (let y = 95; y < B; y++)
    for (let x = L; x < R; x++) {
      const l = hash(Math.floor((x + y * 5) / 7) + y * 11);
      p.put(x, y, y === 95 ? '#ffe880' : l > 0.8 ? '#ffd050' : l > 0.45 ? '#ff9434' : '#f06a24');
    }
  for (const [x, w] of [
    [54, 12],
    [142, 14],
    [90, 8],
    [16, 12],
    [180, 12],
  ]) {
    p.ell(x, 97, w, 2, '#2c1c2a');
    p.rect(x - w * 0.7, 95, w * 1.2, 1, '#7c4844');
  }
  return p;
}
/* the beach in the evening. Somebody put the lamps up */
export function boardwalk(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#24205c', '#443078', '#7a4090', '#b8588c', '#f08080', '#ffb878'], 72);
  stars(p, 24, 34, ['#ffffff', '#d8b8f4', '#9080c8'], 17);
  disc(p, 97, 66, 15, '#ffd890');
  disc(p, 97, 66, 12, '#fff2c0');
  sea(p, 70, ['#c0688c', '#84508c', '#543c80'], ['#ffc8a0', '#d888a0'], 0.82);
  path(p, 97, 71, '#ffe0a8', 6);
  const palm = (x, y, h, s) => {
    for (let j = 0; j < h; j++) p.rect(x + Math.sin(j / h) * s * 8, y - j, 3, 1, mod(j, 4) === 0 ? '#2c1c3c' : '#4c2c4c');
    const a = x + Math.sin(1) * s * 8 + 1;
    for (const [dx, dy] of [
      [-14, 5],
      [-13, -3],
      [-6, -9],
      [6, -9],
      [13, -3],
      [14, 5],
    ])
      for (let k = 0; k <= 14; k++) {
        const u = k / 14,
          q = a + dx * u,
          r = y - h + dy * u + u * u * 7;
        p.rect(q, r, 2, 1, '#3c5c5c');
        for (let j = 1; j < 4 * Math.sin(u * 3); j++) p.put(q, r + j, '#24383f');
      }
  };
  for (let y = 84; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(
        x,
        y,
        y < 86 - rough(x, 3, 20) * 3 ? '#ffd8c0' : hash(x * 3.1 + y * 7.3) > 0.94 ? '#ffd0a0' : y < 88 ? '#c88878' : '#e0a080',
      );
  ripples(p, 14, 90, B - 1, '#ffc89c', '#b87070', { seed: 5 });
  palm(50, 92, 46, 1);
  palm(146, 92, 50, -1);
  palm(6, 92, 44, 1);
  palm(188, 92, 46, -1);
  for (let x = L; x < R; x++) {
    const y = 42 + Math.sin((mod(x - 57, 80) / 80) * Math.PI) * 9;
    p.put(x, y, '#2c1c3c');
    if (mod(x, 8) === 0) {
      p.glow(x, y + 2, 5, 5, ['#ffd860', '#70e0ff', '#ff80b0'][mod(x >> 3, 3)], 0.7);
      p.rect(x, y + 1, 2, 2, ['#ffe890', '#a8f0ff', '#ffb0d0'][mod(x >> 3, 3)]);
    }
  }
  return p;
}
/* one, two, three, and most people are asleep by then */
export function pasture(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#18204c', '#242e66', '#364480', '#5464a0', '#8090bc'], 80);
  stars(p, 60, 60, ['#ffffff', '#b8c4f8', '#7080c0'], 71);
  p.ell(66, 34, 15, 15, '#d8d8ff28');
  disc(p, 66, 34, 10, '#fff2c4');
  disc(p, 70, 31, 8.5, '#2a3670');
  const cl = ['#a8b4e0', '#8090c8', '#6070ac', '#4a5894'];
  high(p, cl);
  puff(
    p,
    [
      [116, 36, 5],
      [125, 33, 8],
      [136, 35, 6],
    ],
    cl,
    40,
  );
  puff(
    p,
    [
      [14, 48, 5],
      [23, 45, 7],
      [172, 48, 6],
      [181, 45, 8],
    ],
    cl,
    52,
  );
  land(p, 76, 3, 14, 60, '#3c5c84', '#6484a8');
  land(p, 84, 8, 10, 50, '#2f5470', '#5c8c98');
  const sheep = (x, y) => {
    p.ell(x, y, 4, 2.4, '#dce4f8');
    p.rect(x - 2, y - 2, 4, 1, '#ffffff');
    p.rect(x + 3, y - 1, 2, 2, '#2c3454');
    p.rect(x - 2, y + 2, 1, 2, '#2c3454');
    p.rect(x + 2, y + 2, 1, 2, '#2c3454');
  };
  for (const [x, y] of [
    [54, 79],
    [80, 82],
    [128, 76],
    [144, 81],
    [20, 80],
    [174, 79],
  ])
    sheep(x, y);
  land(p, 92, 5, 4, 40, '#2c5c54', '#64a078', '#3a6c5e');
  each(11, x => {
    p.rect(x, 84, 3, 11, '#8c7c94');
    p.rect(x, 84, 1, 11, '#b8a8bc');
    p.rect(x, 95, 3, 1, '#1c3c40');
  });
  for (const y of [86, 90]) {
    full(p, y, 1, '#a898b0');
    full(p, y + 1, 1, '#6c5c78');
  }
  tufts(p, 34, 95, B - 1, ['#1c4040', '#4c8468', '#88bc88'], { seed: 9 });
  return p;
}

/* a very long runway, for a ship: the sun is down and somebody has a need for speed */
export function deck(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#2c2a5c', '#5a3c74', '#98507c', '#d86c6c', '#f89c5c', '#ffd078'], 78);
  disc(p, 66, 62, 18, '#ffb060');
  disc(p, 66, 62, 14, '#ffe08c');
  disc(p, 66, 62, 11, '#fff8d8');
  streaks(
    p,
    [
      [44, 40, 30],
      [92, 32, 34],
      [112, 48, 26],
      [10, 48, 26],
      [160, 38, 30],
    ],
    ['#ffb488', '#c8687c'],
  );
  high(p, ['#ffc8a0', '#e88c84', '#a85c80', '#6c4474']);
  sea(p, 74, ['#c86c6c', '#84507c', '#4c3c70'], ['#ffd08c', '#e8907c'], 0.82);
  path(p, 66, 75, '#ffe4a0', 6);
  /* the bridge of the ship */
  p.part(t => {
    t.rect(126, 62, 22, 24, '#5c6480');
    t.rect(126, 62, 5, 24, '#8088a4');
    t.rect(129, 52, 15, 10, '#5c6480');
    t.rect(129, 52, 4, 10, '#8088a4');
    t.rect(135, 36, 2, 16, '#5c6480');
    t.rect(130, 42, 12, 2, '#5c6480');
    t.rect(131, 38, 3, 3, '#8088a4');
  });
  p.rect(130, 55, 13, 3, '#ffd890');
  for (const x of [133, 137, 141]) p.rect(x, 55, 1, 3, INK);
  p.rect(136, 34, 2, 2, '#ff5a5a');
  p.part(t => {
    t.rect(134, 70, 2, 8, '#f4f0ff');
    t.rect(138, 70, 6, 2, '#f4f0ff');
    t.rect(142, 70, 2, 8, '#f4f0ff');
    t.rect(138, 76, 6, 2, '#f4f0ff');
    t.rect(138, 70, 2, 8, '#f4f0ff');
  }, '#5c6480');
  for (let y = 86; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(
        x,
        y,
        y === 86
          ? '#98a0b8'
          : y === 87
            ? INK
            : mod(x + (y - 87) * 2, 26) === 0
              ? '#40465e'
              : hash(x * 3 + y * 7) > 0.95
                ? '#6c7490'
                : '#50566f',
      );
  for (let x = 97 - Math.ceil((97 - L) / 20) * 20; x < R; x += 20) p.rect(x, 98, 12, 2, '#f0e4b8');
  each(16, x => {
    p.glow(x, 89, 5, 4, '#70e0ff', 0.6);
    p.rect(x, 89, 2, 1, '#b8f4ff');
  });
  return p;
}

/* the airfield at night, in the fog. `on` is how far the last plane has got: from the runway to out of sight */
export function airfield(more, { up, down, on = 0 } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#262b48', '#30365a', '#3d4469', '#4d5478', '#626a8c', '#7a819e'], 84);
  p.glow(120, 34, 24, 22, '#fff4c8', 0.34);
  disc(p, 120, 34, 8, '#fff3c4');
  disc(p, 121, 35, 6, '#fffbe6');
  streaks(
    p,
    [
      [118, 40, 34],
      [58, 30, 40],
      [84, 46, 30],
      [4, 38, 40],
      [160, 32, 34],
    ],
    ['#6a7296', '#555c80'],
  );
  /* what is left of a town behind it */
  for (let x = L; x < R; x++) {
    const y = 78 - Math.round(rough(x, 5, 30) * 5);
    for (let j = y; j < 86; j++) p.put(x, j, '#565d80');
  }
  /* the hangar, with somebody still at work */
  const hangar = (x, w) =>
    p.part(t => {
      for (let i = 0; i < w; i++) {
        const h = 11 + Math.round(9 * Math.sqrt(Math.max(0, 1 - ((i - w / 2) / (w / 2)) ** 2)));
        t.rect(x + i, 88 - h, 1, h, i % 6 ? '#474d6c' : '#3f4562');
        t.rect(x + i, 88 - h, 1, 2, '#7d84a6');
      }
      t.rect(x + 7, 77, w - 14, 11, '#ffd98a');
      t.rect(x + 7, 77, w - 14, 2, '#c99a5c');
      for (let i = 13; i < w - 8; i += 7) t.rect(x + i, 77, 1, 11, '#a87e50');
    });
  hangar(30, 42);
  hangar(-24, 42);
  hangar(196, 42);
  /* the tower, and its lamp */
  p.part(t => {
    t.rect(134, 60, 8, 28, '#4c5272');
    t.rect(134, 60, 2, 28, '#7d84a6');
    t.rect(130, 50, 16, 9, '#ffe6a0');
    for (const x of [134, 138, 142]) t.rect(x, 50, 1, 9, '#5a5470');
    t.rect(129, 47, 18, 3, '#5c6384');
    t.rect(129, 59, 18, 2, '#3f4562');
    t.rect(138, 41, 1, 6, '#7d84a6');
  });
  p.glow(138, 40, 8, 7, '#ff6a5a', 0.7);
  p.rect(137, 39, 3, 2, '#ff9a86');
  /* the tarmac is wet, and shows every lamp once more */
  for (let y = 86; y < B; y++)
    for (let x = L; x < R; x++)
      p.put(x, y, y === 86 ? '#8088a6' : hash(x * 0.5 + y * 9.1) > 0.9 ? '#535a78' : y < 91 ? '#454b69' : '#3b415d');
  each(18, x => {
    p.glow(x, 89, 6, 4, '#ffd87a', 0.6);
    p.rect(x, 88, 2, 2, '#fff0b8');
    p.rect(x, 91, 2, 1, '#c8a866');
    p.rect(x, 93, 1, 2, '#8a7a66');
  });
  /* the plane has two engines and a tail that sits on the ground, until it is fast enough */
  if (on < 1) {
    const x0 = 62 + 124 * on,
      rise = Math.max(0, Math.min(1, (on - 0.12) / 0.8)),
      y0 = 78 - 66 * rise * rise * (3 - 2 * rise),
      nose = (on < 0.12 ? 0.16 * (1 - on / 0.12) : 0) + 0.26 * Math.min(1, rise * 4),
      at = u => y0 - u * nose;
    p.part(t => {
      for (let u = -20; u <= 18; u++) {
        const h = u > 15 ? 4 : u > 12 ? 6 : u > -6 ? 8 : u > -13 ? 6 : 4,
          y = Math.round(at(u) - h / 2);
        t.rect(x0 + u, y, 1, h, '#b4bccd');
        t.rect(x0 + u, y, 1, 2, '#eef2f8');
        t.rect(x0 + u, y + h - 1, 1, 1, '#7c86a0');
      }
      for (let u = -21; u < -14; u++)
        t.rect(x0 + u, Math.round(at(u) - 3 - Math.min(8, (-13 - u) * 1.5)), 1, 4 + Math.min(8, (-13 - u) * 1.5), '#c8505a');
      for (let u = -23; u < -13; u++) t.rect(x0 + u, Math.round(at(u)), 1, 2, '#8c96b0');
    });
    for (const u of [-9, -5, -1, 3, 7]) p.rect(x0 + u, Math.round(at(u) - 2), 2, 2, '#ffe08a');
    p.rect(x0 + 13, Math.round(at(13) - 2), 3, 2, '#39405c');
    p.part(t => {
      for (let u = -7; u < 9; u++) t.rect(x0 + u, Math.round(at(u) + 2), 1, 3, u > 5 ? '#eef2f8' : '#8c96b0');
      for (let u = 5; u < 12; u++) t.rect(x0 + u, Math.round(at(u) + 2), 1, 4, '#6b748e');
      if (rise < 0.3) t.rect(x0 + 4, Math.round(at(4) + 5), 3, 4, '#39405c');
    });
    const long = Math.round(on * 24) % 2;
    p.rect(x0 + 13, Math.round(at(13) + (long ? -2 : 1)), 1, long ? 12 : 6, '#ffffffb0');
  }
  /* and the fog over all of it */
  for (const [x, y, w] of [
    [48, 82, 34],
    [108, 79, 30],
    [128, 86, 28],
    [66, 91, 26],
    [4, 80, 38],
    [166, 82, 36],
  ]) {
    p.rect(x, y, w, 2, '#a4aac470');
    p.rect(x + 5, y - 1, w - 13, 1, '#a4aac470');
    p.rect(x + 3, y + 2, w - 9, 1, '#a4aac450');
  }
  return p;
}
