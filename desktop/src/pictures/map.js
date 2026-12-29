/* The torn map of the story, as large as it lies in the book: the island, the way to the X, and the five pieces it is torn into.
   Drawn once, and then only the pieces that are there are put together. */
import { box, dice, dots, grain, make, mix, title, wide } from './grid.js';

export const W = 640,
  H = 344;
const L = '#4b2f22', // its ink
  HEX = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
/* soft hills between 0 and 1, the same ones every time */
const noise = seed => {
  const v = (x, y) => {
      let n = Math.imul(x * 374761393 + y * 668265263 + seed * 69069, 1274126177);
      n ^= n >>> 13;
      n = Math.imul(n, 1103515245);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    },
    s = t => t * t * (3 - 2 * t);
  return (x, y) => {
    const X = Math.floor(x),
      Y = Math.floor(y),
      a = s(x - X),
      b = s(y - Y);
    return (v(X, Y) * (1 - a) + v(X + 1, Y) * a) * (1 - b) + (v(X, Y + 1) * (1 - a) + v(X + 1, Y + 1) * a) * b;
  };
};
const steps = (list, v, x, y) => {
  const t = Math.max(0, Math.min(0.9999, v)) * (list.length - 1),
    i = Math.floor(t);
  return list[t - i > grain(x, y) ? i + 1 : i];
};
/* what the way goes past */
const SPOTS = [
  [0.2, 0.33],
  [0.25, 0.72],
  [0.49, 0.47],
  [0.77, 0.33],
  [0.76, 0.74],
]; // a volcano, a hot spring, a pond, a harbour, and the X
/* standing on b */
const S = (x, rows, ink, a, b) =>
  dots(x, rows, { k: L, ...ink }, Math.round(a - rows[0].length / 2), Math.round(b - rows.length));

/* ---- what stands on it ---- */
function mount(x, a, b, h, snow = 1, c = ['#e3c791', '#c39a63', '#9a7148']) {
  const r = dice(a * 7 + b);
  let ridge = 0;
  for (let j = 0; j < h; j++) {
    const w = Math.round(j * 0.92 + 1);
    if (j % 3 === 0) ridge = Math.round((r() - 0.5) * 3);
    for (let i = -w; i <= w; i++) {
      const e = Math.abs(i) >= w || j === 0,
        lit = i < ridge + (j % 5 < 2 ? 1 : 0),
        top = snow && j < h * 0.34 + ((i * 7 + 20) % 3) * 1.4;
      box(
        x,
        e
          ? L
          : top
            ? lit
              ? '#fffaf0'
              : '#cfd9e2'
            : lit
              ? i < -w * 0.55
                ? mix(c[0], '#fff6d8', 0.4)
                : c[0]
              : i > w * 0.5
                ? c[2]
                : c[1],
        a + i,
        b - h + j,
      );
    }
  }
}
function volcano(x, a, b, h = 34) {
  for (let i = 0; i < 5; i++) {
    const R = [4, 5, 7, 6, 4][i],
      X = a + [0, 4, 9, 16, 22][i],
      Y = b - h - [5, 10, 15, 20, 22][i];
    for (let q = -R; q <= R; q++)
      for (let j = -R; j <= R; j++) {
        const d = Math.hypot(q, j);
        if (d < R + 0.3) box(x, d > R - 0.8 ? '#8b7a78' : q + j < -R * 0.5 ? '#f1e7dd' : '#cbbab2', X + q, Y + j);
      }
  }
  for (let j = 0; j < h; j++) {
    const w = Math.round(6 + j * 0.8 + (j * j) / 120);
    for (let i = -w; i <= w; i++)
      box(
        x,
        Math.abs(i) >= w ? L : i < -w * 0.5 ? '#8f7f8a' : i < 0 ? '#75667a' : i < w * 0.5 ? '#5e5068' : '#4a3d55',
        a + i,
        b - h + j,
      );
  }
  for (let i = -6; i <= 6; i++)
    for (let j = -2; j < 2; j++)
      if (Math.abs(i) < 7 - Math.abs(j))
        box(x, j === -2 || Math.abs(i) > 5 ? L : j < 0 ? '#ffd76a' : '#ff9a3c', a + i, b - h + j);
  [
    [-1, 24],
    [3, 17],
    [-4, 13],
  ].forEach(([d, n], q) => {
    for (let j = 0; j < n; j++) {
      const X = a + d * (1 + j / 14) + Math.round(1.6 * Math.sin(j / 3 + q));
      box(x, j > n - 3 ? '#d9452f' : '#ff7a35', X, b - h + 1 + j, 2, 1);
      if (j < n - 5) box(x, '#ffcf5a', X, b - h + 1 + j);
    }
  });
}
/* k: a fir */
function tree(x, a, b, k = 0) {
  if (k === 1) {
    for (let j = 0; j < 14; j++) {
      const w = j < 5 ? j * 0.8 + 0.5 : j < 10 ? (j - 3) * 0.85 : (j - 6) * 0.9,
        W = Math.round(w);
      for (let i = -W; i <= W; i++)
        box(x, Math.abs(i) === W || j === 13 ? '#27402f' : i < 0 ? '#5f9a62' : '#3f7a50', a + i, b - 17 + j);
    }
    box(x, L, a - 1, b - 3, 3, 3);
    return;
  }
  box(x, L, a - 1, b - 5, 3, 5);
  box(x, '#9a6a42', a, b - 5, 1, 4);
  for (let j = -6; j <= 6; j++)
    for (let i = -6; i <= 6; i++) {
      const d = Math.hypot(i, j * 1.08) + 0.5 * Math.sin(Math.atan2(j, i) * 5);
      if (d < 6) box(x, d > 4.9 ? '#2c4a2f' : i + j < -4 ? '#b5d27a' : i + j < 2 ? '#7fb05a' : '#558745', a + i, b - 10 + j);
    }
}
const PALM = [
  '...kkk..kkk....',
  '..kggGkkGggk...',
  '.kgGkkgGkkGgk..',
  'kgGkkgGgGk.kGk.',
  'kGk.kGkkGgk.kk.',
  '.k.kGk.kkGGk...',
  '....k..kwk.k...',
  '......kwWk.....',
  '......kwk......',
  '.....kwWk......',
  '.....kwk.......',
  '.....kwWk......',
  '....kkwwkk.....',
];
const PALMI = { g: '#9ccc62', G: '#5b9348', w: '#c99a5e', W: '#94673c' };
const LIGHT = [
  '.....k.....',
  '....krk....',
  '...krrrk...',
  '..kkkkkkk..',
  '..kYyyyok..',
  '..kYyyyok..',
  '.kkkkkkkkk.',
  '...kwwsk...',
  '...kwwsk...',
  '...krrRk...',
  '..kRrrrRk..',
  '..kwwwwsk..',
  '..kwwwwsk..',
  '..krrrrRk..',
  '..krrrrRk..',
  '.kwwwwwssk.',
  '.kwwwwwssk.',
  '.krrrrrRRk.',
  '.krrrkkRRk.',
  'kwwwkddkssk',
  'kwwwkddkssk',
  'kkkkkkkkkkk',
];
const LIGHTI = { r: '#dc5240', R: '#a83a30', w: '#fff6e4', s: '#d5c6b0', y: '#ffd95e', Y: '#fff3ae', o: '#f0a63a', d: '#7a4a2c' };
const HUT = [
  '......kkkkk..k..',
  '....kkrrrrrkkmk.',
  '..kkrrrrrrrrkmk.',
  '.krrrrRrrrRrrrk.',
  'krrRrrrrRrrrrrRk',
  'kkkkkkkkkkkkkkkk',
  '.kwwwwwwwwwwssk.',
  '.kwkkkwwkkkwssk.',
  '.kwkbkwwkdkwssk.',
  '.kwkkkwwkdkwssk.',
  '.kwwwwwwkdkwssk.',
  '.kkkkkkkkkkkkkk.',
];
const HUTI = { r: '#cf6146', R: '#a5452f', w: '#f6e3bd', s: '#d2b98c', b: '#8fd0e0', d: '#8a5530', m: '#b0a79c' };
const SHIP = [
  '............k..............',
  '...........krrk............',
  '............krrrk..........',
  '............k.kk...........',
  '......kkkkkkkkkkkkkk.......',
  '.....kwwwwwwwwwwwwsk.......',
  '.....kwwwwwkkwwwwssk..k....',
  '......kwwwkwwkwwwsk..kwk...',
  '......kwwwkkkkwwwsk..kwwk..',
  '.....kwwwwkwwkwwwssk.kwwsk.',
  '.....kwwwwwwwwwwwssk.kwwwsk',
  '.....kkkkkkkkkkkkkkkkkkkkkk',
  '............kk........k....',
  'kkk.........kk.......kk....',
  'kbbkkkkkkkkkkkkkkkkkkkbkkkk',
  'kbbbbbbbbbbbbbbbbbbbbbbbbk.',
  '.kByBByBByBByBByBByBBbbbk..',
  '.kBBBBBBBBBBBBBBBBBBBBbk...',
  '..kDDDDDDDDDDDDDDDDDDDk....',
  '...kkkkkkkkkkkkkkkkkkk.....',
];
const SHIPI = { r: '#dc5240', w: '#fff3da', s: '#d8c199', b: '#c98a52', B: '#a4683a', D: '#7a4a2c', y: '#ffd95e' };
const SNAKE = [
  '....kkkkk.............................',
  '..kkgggggk............................',
  '.kggwkgggGk........kkkkk..............',
  'kgggkkgggGk......kkgggggkk......kkkk..',
  'kgggggggGGk.....kggGGGGGggk....kggGGk.',
  '.kkkkkgggGk....kggGkkkkkGggk..kgGkkgk.',
  '.....kgggGk....kgGk.....kgGk..kgGk.kk.',
  '.....kgggGk...kggGk.....kggGkkggGk....',
  '.....kgggGk...kggGk.....kggGGggGk.....',
];
const SNAKEI = { g: '#7fc08a', G: '#4b8d6c', w: '#ffffff' };
const CROSS = [
  '.kkkk......kkkk.',
  'kRrrrk....krrrRk',
  'krrrrrk..krrrrrk',
  '.krrrrrkkrrrrrk.',
  '..krrrrrrrrrrk..',
  '...krrrrrrrrk...',
  '....krrrrrrk....',
  '...krrrrrrrrk...',
  '..krrrrkkrrrrk..',
  '.krrrrk..krrrrk.',
  'krrrrk....krrrrk',
  'krrRk......kRrrk',
  '.kkk........kkk.',
];
/* hot: with steam instead of reeds */
function pond(x, a, b, w = 26, h = 11, hot) {
  for (let j = -h - 1; j <= h + 1; j++)
    for (let i = -w - 1; i <= w + 1; i++) {
      const q = Math.atan2((j * w) / h, i),
        R = 1 + 0.08 * Math.sin(q * 3 + 1) + 0.05 * Math.sin(q * 7),
        d = Math.hypot(i / w, j / h) / R;
      if (d < 1)
        box(
          x,
          d > 0.9
            ? j < 0
              ? L
              : '#6e5236'
            : d > 0.78 && j < 0
              ? hot
                ? '#5a98a4'
                : '#4f88b0'
              : (j + 40) % 5 === 0 && (i + j * 3 + 90) % 13 < 5
                ? '#e4f8fb'
                : hot
                  ? '#8ed2cd'
                  : '#79b9dc',
          a + i,
          b + j,
        );
    }
  if (hot)
    for (const [i, k] of [
      [-10, 0],
      [0, 2],
      [11, 1],
    ])
      for (let j = 0; j < 14; j++)
        box(x, j > 10 ? '#fdf4dfaa' : '#ffffff', a + i + Math.round(2 * Math.sin(j / 2.4 + k)), b - 6 - j, 2, 1);
  else
    for (const i of [-w + 2, -w + 5, w - 4]) {
      box(x, '#4f7a3c', a + i, b - 10, 1, 9);
      box(x, '#8a5530', a + i - 0, b - 12, 1, 4);
      box(x, '#4f7a3c', a + i + 2, b - 6, 1, 6);
    }
}
function compass(x, a, b, R = 25) {
  for (let j = -R; j <= R; j++)
    for (let i = -R; i <= R; i++) {
      const d = Math.hypot(i, j);
      if (d < R - 5.5 && d > R - 7) box(x, L, a + i, b + j);
      else if (d <= R - 7) box(x, d > R - 10 ? '#f7e8c0' : '#ecd3a0', a + i, b + j);
    }
  for (const [n, c, e] of [
    [R * 0.62, '#c08c55', '#8a5c36'],
    [R, '#d9563f', '#8f2f28'],
  ])
    for (let k = 0; k < 4; k++)
      for (let t = 0; t < n; t++) {
        const w = (n - t) * 0.24;
        for (let q = -Math.ceil(w); q <= Math.ceil(w); q++) {
          if (Math.abs(q) > w + 0.4) continue;
          const c2 = Math.abs(q) > w - 0.7 ? L : q < 0 === k % 2 > 0 ? c : e,
            D =
              n < R
                ? [
                    [1, 1],
                    [1, -1],
                    [-1, 1],
                    [-1, -1],
                  ][k]
                : [
                    [0, -1],
                    [1, 0],
                    [0, 1],
                    [-1, 0],
                  ][k];
          if (n < R) box(x, c2, a + D[0] * (t * 0.8) + q * 0.7, b + D[1] * (t * 0.8) - q * 0.7 * D[0] * D[1], 1, 1);
          else box(x, c2, a + D[0] * t + (D[0] ? 0 : q), b + D[1] * t + (D[1] ? 0 : q));
        }
      }
  box(x, L, a - 2, b - 2, 5, 5);
  box(x, '#ffd95e', a - 1, b - 1, 3, 3);
  title(x, 'N', a + 1, b - R - 3, { colour: L, align: 'center' });
}

/* ---- all of it ---- */
function island(name) {
  const [c, x] = make(W, H),
    n1 = noise(3),
    n2 = noise(9),
    r = dice(21);
  const land = (a, b) => {
    const X = a / W,
      Y = b / H,
      q = (cx, cy, rx, ry) => 1 - Math.hypot((X - cx) / rx, (Y - cy) / ry),
      z = 26;
    return (
      Math.max(
        q(0.33, 0.49, 0.235, 0.36),
        q(0.61, 0.53, 0.28, 0.29),
        q(0.73, 0.42, 0.16, 0.27),
        q(0.75, 0.68, 0.15, 0.17),
        q(0.84, 0.52, 0.09, 0.16),
        q(0.47, 0.33, 0.18, 0.2),
      ) +
        (n1(a / z, b / z) - 0.5) * 0.42 +
        (n1((a / z) * 3, (b / z) * 3) - 0.5) * 0.13 -
        Math.max(0, q(0.62, 0.12, 0.1, 0.2)) * 0.9 >
        0 || q(0.93, 0.56, 0.035, 0.06) + (n1(a / 9, b / 9) - 0.5) * 0.6 > 0
    );
  };
  /* what is land, and how far every spot is from the shore */
  const M = new Uint8Array(W * H),
    D = new Int16Array(W * H).fill(999);
  for (let i = 0; i < W * H; i++) M[i] = land(i % W, Math.floor(i / W)) ? 1 : 0;
  const l = [];
  for (let y = 0; y < H; y++)
    for (let a = 0; a < W; a++) {
      const i = y * W + a;
      for (const [p, q] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const X = a + p,
          Y = y + q;
        if (X >= 0 && Y >= 0 && X < W && Y < H && M[Y * W + X] !== M[i]) {
          D[i] = 0;
          l.push(i);
          break;
        }
      }
    }
  for (let i = 0; i < l.length; i++) {
    const a = l[i] % W,
      y = Math.floor(l[i] / W);
    for (const [p, q] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const X = a + p,
        Y = y + q,
        j = Y * W + X;
      if (X >= 0 && Y >= 0 && X < W && Y < H && D[j] === 999) {
        D[j] = D[l[i]] + 1;
        l.push(j);
      }
    }
  }
  const im = x.createImageData(W, H);
  for (let y = 0; y < H; y++)
    for (let a = 0; a < W; a++) {
      const i = y * W + a,
        d = D[i],
        v = n2(a / 40, y / 40);
      let col;
      if (M[i])
        col =
          d === 0
            ? L
            : d < 3
              ? '#f8e9bd'
              : steps(['#ecd6a0', '#e2cf92', '#cfcb86', '#b9c47c'], (n2(a / 30 + 9, y / 30) - 0.3) * 1.3 + d / 160, a, y);
      else {
        col =
          d === 0 ? '#8a7250' : steps(['#e7efd4', '#c4dfd0', '#9fcfcb', '#8cc2c6', '#7fb5bf'], d / 46 + (v - 0.5) * 0.25, a, y);
        if ([4, 9].includes(d) && (a + y) % 9 < 6) col = '#f4f7e4';
      }
      const e = Math.min(a, y, W - 1 - a, H - 1 - y),
        s = (1 - e / 26) * 0.8 + (n2(a / 14, y / 14 + 30) - 0.55) * 0.55;
      if (e < 30 && s > grain(a, y)) col = mix(col, '#b98a4c', e < 5 ? 0.55 : 0.33);
      if (r() > 0.985) col = mix(col, '#8a6238', 0.22);
      im.data.set([...HEX(col), 255], i * 4);
    }
  x.putImageData(im, 0, 0);
  for (let i = 0; i < 60; i++) {
    const a = Math.floor(12 + r() * (W - 30)),
      y = Math.floor(12 + r() * (H - 24));
    if (!M[y * W + a] && D[y * W + a] > 13) {
      for (const q of [0, 6]) dots(x, ['.ww...', 'w..w..'], { w: '#5f9fae' }, a + q, y);
    }
  }
  const at = i => [Math.round(SPOTS[i][0] * W), Math.round(SPOTS[i][1] * H)];
  /* the way there */
  const way = [
      at(0),
      [0.17 * W, 0.5 * H],
      at(1),
      [0.36 * W, 0.66 * H],
      at(2),
      [0.6 * W, 0.33 * H],
      at(3),
      [0.86 * W, 0.55 * H],
      at(4),
    ],
    cr = (p0, p1, p2, p3, t) =>
      0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3);
  let far = 0,
    last;
  for (let i = 0; i < way.length - 1; i++)
    for (let t = 0; t < 1; t += 0.002) {
      const q = [0, 1].map(j => cr((way[i - 1] || way[i])[j], way[i][j], way[i + 1][j], (way[i + 2] || way[i + 1])[j], t));
      if (last) far += Math.hypot(q[0] - last[0], q[1] - last[1]);
      last = q;
      if (far % 9 < 5) box(x, '#c3392c', q[0], q[1] + 4, 3, 2);
    }
  /* whatever stands further down is in front */
  const T = [],
    put = (y, f) => T.push([y, f]),
    q = (a, b) => [Math.round(a * W), Math.round(b * H)];
  {
    const [a, b] = at(0);
    put(b, () => volcano(x, a, b, 44));
    for (const [i, j, s] of [
      [-34, 12, 20],
      [30, 16, 18],
      [48, 8, 14],
    ])
      put(b + j, () => mount(x, a + i, b + j, s, 0));
  }
  {
    const [a, b] = at(1);
    put(b, () => pond(x, a, b, 26, 10, 1));
    for (const [i, j, s] of [
      [-42, -8, 26],
      [-26, -16, 20],
      [40, -12, 18],
    ])
      put(b + j, () => mount(x, a + i, b + j, s));
  }
  {
    const [a, b] = at(2);
    put(b, () => pond(x, a, b, 30, 12));
    put(b - 16, () => S(x, HUT, HUTI, a + 34, b - 14));
    for (const [i, j] of [
      [-40, -8],
      [-48, 2],
      [-36, 14],
      [44, 12],
      [54, 4],
    ])
      put(b + j, () => tree(x, Math.round(a + i), Math.round(b + j)));
  }
  {
    const [a, b] = at(3);
    put(b - 8, () => S(x, LIGHT, LIGHTI, a + 14, b - 6));
    put(b + 8, () => S(x, HUT, HUTI, a - 24, b + 6));
    for (const [i, j] of [
      [40, 8],
      [-46, 14],
      [52, 18],
    ])
      put(b + j, () => S(x, PALM, PALMI, a + i, b + j));
  }
  {
    const [a, b] = at(4);
    put(b + 7, () => S(x, CROSS, { r: '#e04a3a', R: '#ff8d78' }, a, b + 7));
    for (const [i, j] of [
      [-34, -16],
      [-44, -6],
      [-52, 4],
      [-36, 6],
      [-22, -24],
      [28, -20],
      [38, -10],
      [34, 4],
      [-46, 16],
      [22, 18],
    ])
      put(b + j, () => tree(x, Math.round(a + i), Math.round(b + j), 1));
  }
  for (const [a, b, kind, s] of [
    [0.33, 0.24, 2, 15],
    [0.37, 0.27, 2, 20],
    [0.41, 0.24, 2, 14],
    [0.34, 0.5, 0],
    [0.32, 0.54, 0],
    [0.355, 0.55, 0],
    [0.44, 0.74, 1],
    [0.46, 0.77, 1],
    [0.425, 0.78, 1],
    [0.6, 0.62, 2, 18],
    [0.635, 0.65, 2, 24],
    [0.57, 0.66, 2, 13],
    [0.66, 0.27, 0],
    [0.64, 0.3, 0],
    [0.13, 0.6, 1],
    [0.15, 0.64, 1],
    [0.58, 0.47, 0],
    [0.6, 0.5, 0],
    [0.88, 0.7, 3],
    [0.38, 0.4, 0],
  ]) {
    const [A, B] = q(a, b);
    put(B, () => (kind === 2 ? mount(x, A, B, s) : kind === 3 ? S(x, PALM, PALMI, A, B) : tree(x, A, B, kind)));
  }
  T.sort((a, b) => a[0] - b[0]).forEach(t => t[1]());
  S(x, SHIP, SHIPI, 0.06 * W, 0.6 * H);
  S(x, SNAKE, SNAKEI, 0.42 * W, 0.955 * H);
  compass(x, Math.round(0.925 * W), Math.round(0.17 * H) + 6, 23);
  /* it was folded */
  for (const [f, v] of [
    [1 / 4, 1],
    [1 / 2, 1],
    [3 / 4, 1],
    [1 / 2, 0],
  ])
    for (let i = 0; i < (v ? H : W); i++) {
      const p = Math.round(f * (v ? W : H));
      if (v) {
        box(x, '#6b442820', p, i);
        box(x, '#fffbe440', p + 1, i);
      } else {
        box(x, '#6b442820', i, p);
        box(x, '#fffbe440', i, p + 1);
      }
    }
  {
    const m = Math.round(0.36 * W),
      Y = 12,
      t = wide(name) + 30,
      a = m - (t >> 1);
    for (const s of [-1, 1])
      for (let j = 0; j < 17; j++)
        for (let i = 0; i < 17; i++) {
          const e = i > 11 + Math.abs(j - 8) * 0.6;
          if (!e)
            box(
              x,
              j === 0 || j === 16 || i > 9 + Math.abs(j - 8) * 0.6 ? L : '#c98f55',
              s < 0 ? a - i + 3 : a + t - 4 + i,
              Y + 6 + j,
            );
        }
    box(x, L, a, Y, t, 21);
    box(x, '#fbeac0', a + 1, Y + 1, t - 2, 19);
    box(x, '#e6c98e', a + 1, Y + 17, t - 2, 3);
    title(x, name, m, Y + 16, { colour: L, align: 'center' });
  }
  return c;
}

/* torn into five: which one every pixel belongs to, or -1 where the edge of it is gone */
function tear() {
  const n = noise(17),
    of = new Int8Array(W * H),
    seeds = [
      [0.19, 0.22],
      [0.22, 0.8],
      [0.48, 0.5],
      [0.8, 0.22],
      [0.79, 0.8],
    ];
  const rough = (x, y, a, b) => (n(x / 11 + a, y / 11) - 0.5) * 15 + (n(x / 4, y / 4 + b) - 0.5) * 5;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const e = Math.min(x, y, W - 1 - x, H - 1 - y),
        X = x + rough(x, y, 0, 0),
        Y = y + rough(x, y, 50, 60),
        far = seeds.map(([p, q], i) => Math.hypot((X - p * W) * (i === 2 ? 1.12 : 1), (Y - q * H) * 1.25));
      of[y * W + x] = e < 1 + n(x / 6, y / 6) * 4.4 ? -1 : far.indexOf(Math.min(...far));
    }
  /* no crumbs: a spot of one piece in the middle of another belongs to that */
  const seen = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (seen[i] || of[i] < 0) continue;
    const l = [i];
    let beside = -1;
    seen[i] = 1;
    for (const q of l)
      for (const k of [q - 1, q + 1, q - W, q + W]) {
        if (of[k] === undefined) continue;
        if (of[k] !== of[i]) beside = Math.max(beside, of[k]);
        else if (!seen[k]) l.push(k) && (seen[k] = 1);
      }
    if (l.length < 2000) for (const q of l) of[q] = beside;
  }
  return of;
}

const drawn = new Map();
let whole = null;
/* the first n pieces of it, with torn edges and their shadow on the paper. name: what is written on it */
export function mapOf(n, name) {
  const key = `${n} ${name}`;
  if (drawn.has(key)) return drawn.get(key);
  if (whole?.name !== name) {
    whole = { name, of: whole?.of || tear(), px: island(name).getContext('2d').getImageData(0, 0, W, H).data };
    drawn.clear();
  }
  const { of, px } = whole,
    [c, x] = make(W + 4, H + 4),
    im = x.createImageData(W + 4, H + 4),
    at = (a, y) => {
      const i = a >= 0 && y >= 0 && a < W && y < H ? of[y * W + a] : -1;
      return i < n ? i : -1;
    };
  for (let y = 0; y < H + 4; y++)
    for (let a = 0; a < W + 4; a++) {
      const me = at(a, y),
        to = (y * (W + 4) + a) * 4;
      if (me < 0) {
        const d = [1, 2, 3].find(q => at(a - q, y - q) >= 0);
        if (d) im.data.set([94, 62, 30, [0, 77, 51, 31][d]], to);
        continue;
      }
      const near = (l, is) => l.some(([p, q]) => is(at(a + p, y + q))),
        sides = [
          [1, 0],
          [0, 1],
          [-1, 0],
          [0, -1],
        ],
        further = [
          [2, 0],
          [-2, 0],
          [0, 2],
          [0, -2],
          [1, 1],
          [-1, -1],
          [1, -1],
          [-1, 1],
        ];
      const colour = near(sides, i => i < 0)
        ? '#7b5636'
        : near(sides.slice(0, 2), i => i !== me)
          ? '#a47b4a'
          : near(further, i => i < 0) || near(sides.slice(2), i => i !== me)
            ? '#fff5d8'
            : null;
      const from = (y * W + a) * 4;
      im.data.set(colour ? [...HEX(colour), 255] : px.subarray(from, from + 4), to);
    }
  x.putImageData(im, 0, 0);
  drawn.set(key, c);
  return c;
}
