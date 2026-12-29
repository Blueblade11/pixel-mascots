/* Three more scenes for easter eggs, in the manner of stages.js: a zebra crossing, some ruins on a mountain, a town in the west */
import {
  B,
  INK,
  L,
  R,
  T,
  cell,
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
  tones,
  tree,
} from './brushes.js';
import { chain, mountains, pebbles, ripples, tufts } from './nature.js';

const WHITE = '#ffffff',
  each = (gap, fn) => {
    for (let k = Math.floor((L - 97) / gap) - 1; 97 + k * gap < R + gap; k++) fn(97 + k * gap, k);
  };

/* four of them, one behind the other: a crossing in the north of London, on a fine morning in summer */
export function crossing(more, { up, down } = {}) {
  const p = sheet(more, up, down),
    FAR = 66, // the row in which the road ends
    MID = 97;
  sky(p, ['#4a9ce0', '#6cb2ea', '#92c8f0', '#b8dcf4', '#dceef4'], FAR);
  const cl = [WHITE, WHITE, '#e2eef8', '#bcd4ea'];
  high(p, cl);
  puff(
    p,
    [
      [86, 32, 4],
      [93, 29, 6],
      [102, 31, 5],
    ],
    cl,
    35,
  );
  puff(
    p,
    [
      [112, 45, 3],
      [118, 43, 4.5],
      [125, 45, 3],
    ],
    cl,
    47,
  );
  /* the far end, where the trees meet */
  each(9, (x, k) => crown(p, x, FAR - 5 - hash(k + 2) * 3, 8, mix('#5a9a78', '#b8dce4', 0.35), k, 0.8));
  /* lawns, pavements, and the road between them, wider and wider */
  for (let y = FAR; y < B; y++) {
    const d = y - FAR,
      road = 3 + d * 2.35,
      kerb = road + 1 + d * 0.12,
      walk = kerb + 2 + d * 0.95;
    for (let x = L; x < R; x++) {
      const far = Math.abs(x - MID);
      p.put(
        x,
        y,
        far < road
          ? hash(x * 3.3 + y * 9.1) > 0.94
            ? '#84849a'
            : far > road - 1 - d * 0.1
              ? '#62627a'
              : '#737389'
          : far < kerb
            ? '#f0eadc'
            : far < walk
              ? mod(Math.round(((x - MID) * 14) / (d + 6)), 7) === 0 || (d > 4 && mod(y, 6) === 0)
                ? '#b8ae9e'
                : '#d2c9b8'
              : hash(x * 1.7 + y * 5.3) > 0.8
                ? '#6cb058'
                : '#4f9450',
      );
    }
  }
  for (const [y, h] of [
    [69, 1],
    [72, 2],
    [77, 2],
  ])
    p.rect(MID, y, 1, h, '#f4f2ea');
  /* white houses behind their garden walls */
  const house = (x, y, w, h, side) => {
    p.part(t => {
      t.rect(x, y, w, h, '#f6f0e2');
      t.rect(side < 0 ? x + w - 4 : x, y, 4, h, side < 0 ? '#d4ccbe' : WHITE);
      t.rect(x - 1, y, w + 2, 2, '#d8d0c0');
      t.rect(x - 1, y, w + 2, 1, WHITE);
      t.rect(x, y + (h >> 1), w, 1, '#d0c6b4');
      t.rect(x + 4, y - 6, 5, 6, '#b0604a');
      t.rect(x + 4, y - 6, 1, 6, '#d08468');
      t.rect(x + 3, y - 7, 7, 1, '#8a4436');
    }, '#6a6478');
    for (let i = x + 4; i < x + w - 4; i += 7)
      for (const j of [y + 4, y + (h >> 1) + 4]) {
        p.rect(i - 1, j - 1, 5, 8, WHITE);
        p.rect(i, j, 3, 6, '#54789c');
        p.rect(i, j, 1, 6, '#a4cce6');
        p.rect(i, j + 3, 3, 1, WHITE);
      }
  };
  house(118, 45, 28, 32, 1);
  house(44, 48, 24, 30, -1);
  house(-6, 42, 36, 40, -1);
  house(168, 40, 38, 42, 1);
  /* trees down both sides, the near ones last */
  for (const [x, y, h, r, k] of [
    [82, 70, 17, 6, 3],
    [111, 70, 16, 6, 5],
    [76, 74, 26, 9, 2],
    [117, 74, 25, 9, 6],
    [64, 80, 41, 14, 4],
    [132, 80, 39, 14, 8],
    [42, 88, 62, 21, 7],
    [156, 88, 60, 20, 9],
    [2, 90, 60, 22, 11],
    [196, 90, 64, 22, 12],
  ])
    tree(p, x, y, h, r, '#3f8a48', { bark: '#6a4c3c', seed: k, flat: 0.86, ...(h < 30 && { ink: '#2f5c48' }) });
  /* the low wall somebody is always writing on */
  for (const s of [-1, 1])
    for (let d = 11; d < 100 + more; d++) {
      const x = MID + s * (d + 15),
        y = Math.round(FAR + 5 + d * 0.27),
        h = Math.round(3 + d * 0.09);
      p.rect(x, y, 1, h, d % 9 === 0 ? '#cfc6b6' : '#ebe4d6');
      p.put(x, y, WHITE);
      p.put(x, y + 1, '#c4baa8');
      p.put(x, y + h, '#5c5468');
    }
  /* a small round car, parked half on the pavement, and a dark one further down */
  const car = (x, y, k, c, plate) => {
    const [a, b, d, e] = tones(c);
    p.part(t => {
      t.ell(x, y - 9 * k, 6.4 * k, 5.4 * k, b);
      t.rect(x - 9 * k, y - 7 * k, 18 * k + 1, 4.6 * k, b);
      t.ell(x, y - 6 * k, 6 * k, 3.4 * k, d);
      t.rect(x - 9 * k, y - 7 * k, 5 * k, 1, e);
      t.rect(x + 4 * k, y - 7 * k, 5 * k + 1, 1, d);
      t.rect(x - 9 * k, y - 3 * k, 18 * k + 1, 1, a);
      t.rect(x - 8 * k, y - 2.4 * k, 4 * k, 2.4 * k + 1, '#2c2838');
      t.rect(x + 4 * k + 1, y - 2.4 * k, 4 * k, 2.4 * k + 1, '#2c2838');
      t.rect(x - 4.4 * k, y - 12.4 * k, 8.8 * k + 1, 4 * k, '#4c6c90');
      t.rect(x - 4.4 * k, y - 12.4 * k, 3 * k, 1, '#c8e6f6');
    });
    for (const s of [-1, 1]) p.rect(x + s * 7 * k - 1, y - 5.6 * k, 2, 2, '#ffe9a0');
    if (plate) p.rect(x - 3, y - 3, 7, 2, '#f4f0e0');
  };
  car(110, 77, 0.6, '#4a5a86');
  car(60, 87, 1.1, '#efe9dc', true);
  /* the stripes, and the row of studs on this side of them */
  for (let y = 86; y < B; y++) {
    const d = (y - FAR) / 31;
    for (let x = L; x < R; x++) {
      const v = (x - MID) / d / 11.5;
      if (y > 86 && Math.abs(x - MID) < 1 + (y - FAR) * 2.35 && mod(v + 0.28, 1) < 0.56)
        p.put(x, y, hash(x * 2.1 + y * 4.7) > 0.95 ? '#d8d6d0' : y > 95 ? WHITE : '#f4f2ec');
      else if (y === 86 && Math.abs(x - MID) < (y - FAR) * 2.3 && mod(x - MID, 5) < 2) p.put(x, y, '#c4c4d0');
    }
  }
  return p;
}

/* they came all this way: the old town up in the mountains, with the steep one behind it */
export function citadel(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#4c9ee0', '#70b4ea', '#98ccf0', '#c0e0f4', '#e0f0f4'], 72);
  const cl = [WHITE, WHITE, '#e4eef6', '#c0d6ea'];
  high(p, cl);
  puff(
    p,
    [
      [128, 33, 4],
      [135, 30, 6],
      [144, 32, 5],
    ],
    cl,
    36,
  );
  mountains(p, { tops: chain(5, 34, 40, 1.4), base: 78, to: 84, c: '#8fb4c4', seed: 4, cap: 0.3, haze: ['#d8ecf2', 52] });
  mountains(p, { tops: chain(9, 24, 31, 1.3), base: 82, to: 88, c: '#6a9c94', seed: 8, snow: null, haze: ['#d0e8ea', 66] });
  /* the steep one everybody knows, and the small one beside it: grass wherever it holds on, bare rock where it doesn't */
  const peak = (m, top, foot, wide, seed, lean = 0) => {
    for (let y = top; y < foot; y++) {
      const v = (y - top) / (foot - top),
        reach = s => wide * (0.05 + 0.5 * v ** 0.72 + 0.45 * v ** 3) + (rough(y, seed + s, 6) - 0.5) * 9 * Math.min(1, v * 5),
        l = -Math.round(reach(0)),
        r = Math.round(reach(4)),
        ridge = lean * v * wide + (rough(y, seed + 8, 7) - 0.5) * 12 * v;
      for (let i = l; i <= r; i++) {
        const x = m + i,
          side = (i - ridge) / (wide * (0.2 + v)),
          gully = rough(x + y * (i < ridge ? 0.55 : -0.55), seed + 3, 6),
          cliff = rough(x * 1.6, seed + 6, 6) * 0.6 + rough(y, seed + 9, 8) * 0.55 > 0.72 && v > 0.06 && v < 0.8,
          tone = side < 0 ? (gully > 0.66 ? 2 : gully < 0.3 ? 0 : 1) : gully > 0.7 ? 2 : 3;
        p.put(
          x,
          y,
          i === l && v < 0.85
            ? '#a8d07c'
            : cliff
              ? ['#d0d4c4', '#b0b8ac', '#8c9894', '#66747c'][tone]
              : ['#84bc6c', '#5c9c54', '#40804e', '#2c604c'][tone],
        );
      }
    }
  };
  peak(100, 24, 92, 44, 5, 0.1);
  peak(62, 54, 92, 24, 11, 0.1);
  /* mist lies between them */
  const mist = ['#ffffff', '#f8fcfe', '#e8f2f6', '#d4e6ee'];
  for (const [x, y, k] of [
    [18, 75, 1],
    [52, 77, 0.8],
    [140, 74, 1],
    [172, 77, 1.1],
    [118, 79, 0.6],
  ])
    puff(
      p,
      [
        [x - 12 * k, y, 3 * k],
        [x - 5 * k, y - 2 * k, 5 * k],
        [x + 4 * k, y - k, 4.4 * k],
        [x + 13 * k, y + k, 3.4 * k],
        [x + 20 * k, y + 1.4 * k, 2.4 * k],
      ],
      mist,
      y + 3 * k,
    );
  /* terraces, step by step down to whoever stands there */
  const terrace = (y, h, from, to) => {
    for (let x = Math.max(L, from); x < Math.min(R, to); x++) {
      p.put(x, y - 1, hash(x * 3.7 + y) > 0.6 ? '#a8dc78' : '#84c460');
      p.put(x, y, '#6cb054');
      p.put(x, y + 1, '#3e7c48');
      for (let j = 2; j < h; j++) {
        const [edge, own, , dy] = cell(x, y + j, 5, 3, y, 0.35);
        p.put(x, y + j, edge < 0.9 ? '#6c6a7c' : dy < -0.5 ? '#c8c4d0' : own > 0.6 ? '#b0acba' : '#9c98a8');
      }
    }
  };
  /* houses without roofs. The gables still stand */
  const ruin = (x, y, w, h, door = true) => {
    const top = i => y - h - Math.round(Math.max(0, w * 0.42 - Math.abs(i - (w - 1) / 2) * 0.84));
    p.part(t => {
      for (let i = 0; i < w; i++)
        for (let j = top(i); j < y; j++) {
          const [edge, own] = cell(x + i, j, 4, 3, x, 0.35);
          t.put(
            x + i,
            j,
            j === top(i) ? '#e0dce4' : edge < 0.8 ? '#858294' : i > w - 3 ? '#8c899a' : own > 0.62 ? '#c4c0cc' : '#aeaab8',
          );
        }
    }, '#3a3848');
    if (!door) return p.rect(x + (w >> 1) - 1, y - h, 3, 4, '#3a3848');
    p.rect(x + (w >> 1) - 1, y - 7, 3, 7, '#3a3848');
    p.rect(x + (w >> 1) - 2, y - 8, 5, 1, '#e0dce4');
  };
  terrace(76, 8, L, 42);
  terrace(74, 10, 152, R);
  ruin(8, 76, 14, 9);
  ruin(26, 76, 12, 7, false);
  ruin(158, 74, 13, 8);
  ruin(176, 74, 14, 10, false);
  terrace(82, 8, L, 66);
  terrace(81, 9, 130, R);
  ruin(47, 82, 14, 9);
  ruin(134, 81, 13, 8);
  ruin(-2, 83, 15, 9);
  for (const x of [28, 170]) for (let k = 0; k < 3; k++) p.rect(x + k * 6, 79, 3, 3, '#b0acba');
  /* down there it is all bushes, and the mist hangs in them */
  for (let x = 60; x < 140; x += 7) crown(p, x + hash(x) * 4, 87 - hash(x * 3) * 3, 6, '#3f8450', x, 0.8);
  for (const [x, y] of [
    [78, 85],
    [122, 84],
  ])
    puff(
      p,
      [
        [x - 8, y, 2.4],
        [x - 2, y - 1, 3.4],
        [x + 5, y, 2.6],
      ],
      mist,
      y + 2,
    );
  terrace(89, 7, L, R);
  for (let y = 96; y < B; y++)
    for (let x = L; x < R; x++) p.put(x, y, y === 96 ? '#8cc864' : hash(x * 2.7 + y * 6.1) > 0.9 ? '#7cbc5c' : '#5ea250');
  tufts(p, 30, 97, B - 1, ['#3c7c44', '#84c460', '#b8e484'], { seed: 5 });
  return p;
}

const LETTERS = {
  A: ['.#.', '#.#', '###', '#.#', '#.#'],
  B: ['##.', '#.#', '##.', '#.#', '##.'],
  K: ['#.#', '#.#', '##.', '#.#', '#.#'],
  L: ['#..', '#..', '#..', '#..', '###'],
  N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
  O: ['.#.', '#.#', '#.#', '#.#', '.#.'],
  S: ['.##', '#..', '.#.', '..#', '##.'],
};
/* a word on a sign, from x. flip: written backwards */
const word = (p, x, y, text, c, flip) => {
  const rows = [0, 1, 2, 3, 4].map(j => [...text].map(k => LETTERS[k][j]).join('.'));
  p.art(x, y, flip ? rows.map(r => [...r].reverse().join('')) : rows, { '#': c });
};

/* the town isn't big enough for the two of them: one street, at noon, and nobody at the windows */
export function western(more, { up, down, flip } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#e88c4c', '#f2a25a', '#f8b86e', '#fccc88', '#fee0a8', '#ffeec8'], 78);
  p.ell(124, 34, 17, 17, '#ffe8b060');
  disc(p, 124, 34, 11, '#ffeebc');
  disc(p, 124, 34, 8.5, '#fffcf0');
  high(p, ['#fff4dc', '#ffe6bc', '#f8c890', '#e8a870']);
  /* table mountains, the far ones pale */
  const mesa = (x, y, w, base, c) => {
    const [a, b, d] = [mix(c, '#7a2c3a', 0.32), c, mix(c, '#ffe6b8', 0.34)];
    for (let j = y; j < base; j++) {
      const v = (j - y) / (base - y),
        half = w * (v < 0.5 ? 1 : 1 + (v - 0.5) * 1.5) + rough(j, x, 5) * 2 - 1;
      for (let i = -half; i <= half; i++) {
        const crack = v < 0.55 && mod(Math.round(i + rough(j, x + 3, 9) * 2), 6) === 0,
          band = mod(Math.floor((j + rough(x + i, 4, 14) * 3) / 4), 3) === 0;
        p.put(
          x + i,
          j,
          j === y
            ? d
            : crack
              ? mix(b, a, 0.7)
              : i > half * 0.3
                ? a
                : i < -half * 0.65
                  ? mix(b, d, 0.6)
                  : band
                    ? mix(b, a, 0.25)
                    : b,
        );
      }
    }
  };
  for (const [x, y, w] of [
    [80, 60, 8],
    [108, 64, 6],
    [34, 60, 12],
    [166, 58, 10],
  ])
    mesa(x, y, w, 80, '#eaa470');
  mesa(91, 53, 5, 82, '#dc8450');
  mesa(62, 48, 10, 84, '#cc6a40');
  mesa(12, 46, 12, 84, '#cc6a40');
  /* the ground, and the street through the middle of it */
  for (let y = 79; y < B; y++)
    for (let x = L; x < R; x++) {
      const street = Math.abs(x - 97) < 14 + (y - 79) * 3.4 + rough(y, 3, 7) * 6,
        k = hash(x * 2.3 + y * 8.7);
      p.put(x, y, y === 79 ? '#f6cc8c' : street ? (k > 0.95 ? '#d8a060' : '#f0c07c') : k > 0.9 ? '#c8884c' : '#dea25e');
    }
  /* wooden fronts, higher than the houses behind them */
  const front = (x, y, w, base, c, name, trim) => {
    const [a, b, d, e] = tones(c),
      long = name ? [...name].reduce((n, k) => n + LETTERS[k][0].length + 1, -1) : 0;
    p.part(t => {
      t.rect(x, y, w, base - y, b);
      for (let j = y + 3; j < base; j += 3) t.rect(x, j, w, 1, mix(a, b, 0.4));
      t.rect(x, y, 2, base - y, d);
      t.rect(x + w - 2, y, 2, base - y, a);
      t.rect(x - 1, y, w + 2, 2, trim);
      t.rect(x - 1, y, w + 2, 1, mix(trim, WHITE, 0.4));
      t.rect(x + (w >> 1) - 6, y - 3, 13, 3, trim);
      t.rect(x + (w >> 1) - 6, y - 3, 13, 1, mix(trim, WHITE, 0.4));
    });
    if (name) {
      const s = x + ((w - long) >> 1);
      p.rect(s - 3, y + 4, long + 6, 9, a);
      p.rect(s - 2, y + 5, long + 4, 7, '#faeccc');
      word(p, s, y + 6, name, '#7a3a22', flip);
    } else for (const i of [4, w - 9]) p.rect(x + i, y + 5, 5, 6, a);
    /* a roof over the boardwalk, on its posts */
    const m = y + 16;
    p.rect(x + (w >> 1) - 3, base - 11, 7, 11, '#3c2620');
    for (const s of [0, 4]) p.rect(x + (w >> 1) - 3 + s, base - 8, 3, 5, e);
    for (const i of [4, w - 9]) {
      p.rect(x + i - 1, m + 5, 7, 8, a);
      p.rect(x + i, m + 6, 5, 6, '#5a4a50');
      p.rect(x + i, m + 6, 5, 2, '#f8dc94');
      p.rect(x + i + 2, m + 6, 1, 6, a);
    }
    p.part(t => {
      for (let j = 0; j < 3; j++)
        t.rect(x - 2 - (j >> 1), m + j, w + 4 + (j >> 1) * 2, 1, j ? mix(trim, INK, j * 0.14) : mix(trim, WHITE, 0.3));
    });
    for (const i of [-1, w - 1]) p.rect(x + i, m + 4, 2, base - m - 3, a);
    p.rect(x - 2, base, w + 4, 1, a);
    p.rect(x - 2, base + 1, w + 4, 1, '#a86c3c');
  };
  front(112, 50, 34, 86, '#a8683f', 'BANK', '#7c9c8c');
  front(150, 47, 40, 88, '#b88850', 'SALOON', '#a84c3c');
  front(4, 48, 32, 88, '#8c6a5c', '', '#c89c58');
  front(-34, 45, 34, 88, '#a87048', '', '#6c8c9c');
  if (R > 200) front(196, 50, 34, 88, '#94705c', '', '#c89c58');
  /* a barrel, and something to tie a horse to */
  for (const x of [106, 39]) {
    p.block(x - 3, 80, 7, 8, '#9a6238');
    for (const y of [81, 86]) p.rect(x - 3, y, 7, 1, '#54505c');
  }
  pebbles(p, 12, 90, B - 1, '#c08a5c', { seed: 6 });
  ripples(p, 14, 92, B - 1, '#fcdca0', '#cc9450', { seed: 8 });
  return p;
}
