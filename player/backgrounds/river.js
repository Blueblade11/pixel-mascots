/* Dunk: early on the river, when nobody honks yet. The old bridge, the boathouse, and a sign that says ducks may */
import {
  B,
  INK,
  L,
  R,
  bump,
  crown,
  cumulus,
  disc,
  full,
  hash,
  high,
  mix,
  puff,
  rough,
  shadow,
  sheet,
  sky,
  th,
  tones,
} from './brushes.js';
import { pebbles, tufts } from './nature.js';

const TOP = 63, // where the water begins
  BANK = 86; // and where it ends
/* the arches of the bridge: [middle, half as wide, how high] */
const ARCHES = [
  [28, 14, 15],
  [66, 16, 19],
  [104, 14, 15],
];
const FROM = 8,
  TO = 124,
  WATER = ['#5f97b8', '#5390b6', '#4886b0', '#3f7ba8', '#386f9c'];
/* how high the water stands at the bank: it has bays */
export const edge = x => BANK - 1 + rough(x, 6, 17) * 3;
const deck = x => 43 + ((x - 66) / 58) ** 2 * 8;
const hole = (x, y) => ARCHES.some(([m, w, h]) => ((x - m) / w) ** 2 + ((TOP + 3 - y) / h) ** 2 < 1);

const boat = (p, x, y, c, seat) => {
  p.part(t => {
    const [a, b, d, e] = tones(c);
    for (let j = 0; j < 7; j++) {
      const l = x + j * 1.1,
        r = x + 33 - j * 1.6;
      for (let i = Math.round(l); i < r; i++) t.put(i, y + j, j === 0 ? e : j === 3 ? a : i < x + 9 ? d : i > x + 26 ? a : b);
    }
    t.rect(x - 2, y - 2, 3, 3, d);
    t.rect(x + 32, y - 1, 3, 2, b);
  });
  p.rect(x + 3, y + 1, 28, 1, mix(c, INK, 0.6));
  for (const i of [8, 20]) p.rect(x + i, y, 5, 2, seat);
};
/* a street lamp out of cast iron */
const post = (p, x, y, h) => {
  shadow(p, x, y, 9);
  p.block(x - 2, y - 4, 5, 4, '#3c4658');
  p.block(x, y - h, 1, h - 4, '#4c586c');
  p.rect(x - 1, y - h + 9, 3, 1, '#6d7b90');
  p.part(t => {
    for (let j = 0; j < 8; j++) t.rect(x - 3 + j / 4, y - h - 8 + j, 7 - Math.floor(j / 4) * 2, 1, j < 2 ? '#fff6d0' : '#ffe39a');
    t.rect(x - 4, y - h - 10, 9, 2, '#3c4658');
    t.rect(x - 1, y - h - 12, 3, 2, '#4c586c');
  });
  p.rect(x, y - h - 8, 1, 8, '#fffbe8');
  p.glow(x, y - h - 4, 17, 17, '#ffdf90', 0.55);
};
export function river(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#7e9fd0', '#97b4d9', '#b4c8de', '#d6d9d8', '#f2dfc4', '#fbd9a6'], 62);
  disc(p, 131, 40, 8, '#fff0c8');
  disc(p, 131, 40, 6, '#fffae6');
  p.glow(131, 40, 40, 30, '#ffe9b0', 0.4);
  const cl = ['#fffaf0', '#fbeee0', '#ecd8cc', '#cfc0c8'];
  high(p, cl);
  cumulus(p, 40, 27, 34, 9, cl, 5);
  puff(
    p,
    [
      [160, 20, 4],
      [168, 18, 6],
      [177, 20, 4],
    ],
    cl,
    23,
  );
  /* hills, each a little less in the mist */
  const hill = (seed, base, tall, long, c, mist) => {
    for (let x = L; x < R; x++) {
      const top = Math.round(base - rough(x, seed, long) * tall);
      for (let y = top; y < TOP + 1; y++) {
        const v = Math.max(0, (y - base + 8) / 16) * mist + (th(x, y) - 0.5) * 0.12;
        p.put(
          x,
          y,
          y === top ? mix(c, '#fff6d0', 0.42) : v > 0.34 ? mix(c, '#f4e6d0', 0.5) : v > 0.16 ? mix(c, '#f4e6d0', 0.25) : c,
        );
      }
    }
  };
  hill(3, 54, 20, 58, '#a9b9c4', 1);
  hill(8, 58, 15, 40, '#8dab9c', 0.9);
  /* a big house between the trees, with all its chimneys */
  p.part(t => {
    t.rect(176, 41, 26, 17, '#e6d3b4');
    t.rect(200, 41, 2, 17, '#bda98e');
    for (let j = 0; j < 6; j++) t.rect(174 + j, 40 - j, 30 - j * 2, 1, j % 2 ? '#6a6f8c' : '#7f86a4');
    for (const x of [179, 188, 196]) t.rect(x, 30, 3, 6, '#b0785e');
  }, '#5a5468');
  for (let i = 0; i < 5; i++) for (const y of [44, 51]) p.rect(179 + i * 4.6, y, 2, 4, '#5f7f9c');
  for (let x = L - 4; x < R + 6; x += 8 + hash(x) * 7)
    crown(
      p,
      x,
      58 - hash(x + 4) * 4,
      5 + hash(x + 2) * 3,
      ['#5f9668', '#76a35e', '#a99a4c', '#c98f4a'][Math.floor(hash(x + 9) * 4)],
      x,
    );
  /* the water, with the light of the morning on it */
  for (let y = TOP; y < BANK + 4; y++)
    for (let x = L; x < R; x++) {
      const v = (y - TOP) / (BANK - TOP) + (th(x, y) - 0.5) * 0.2,
        l = hash(Math.floor((x + y * 5) / (5 + (y - TOP) / 4)) + y * 31),
        sun = Math.abs(x - 131) < 5 + (y - TOP) * 0.4 && l > 0.5,
        c = WATER[Math.max(0, Math.min(4, Math.floor(v * 5)))];
      p.put(x, y, sun ? mix(c, '#ffedc0', 0.7) : l > 0.9 ? mix(c, '#dff0f4', 0.5) : l < 0.1 ? mix(c, '#26506e', 0.3) : c);
    }
  full(p, TOP, 1, '#4f7a66');
  /* the bridge: what it throws on the water first */
  for (let x = FROM - 3; x < TO + 3; x++)
    for (let y = TOP + 3; y < TOP + 17; y++) {
      const m = 2 * (TOP + 3) - y;
      if (m > deck(x) + 5 && !hole(x + Math.sin(y * 1.3), m) && (y % 3 || hash(x * 3 + y) > 0.6)) p.put(x, y, '#54758c');
    }
  p.part(t => {
    const [a, b, d, e] = tones('#b8a792');
    for (let x = FROM; x < TO; x++) {
      const y0 = Math.round(deck(x));
      for (let y = y0; y < TOP + 4; y++) {
        if (hole(x, y)) continue;
        const r = Math.floor((y - y0) / 4),
          i = Math.floor((x + (r % 2) * 4) / 8),
          joint = (y - y0) % 4 === 3 || (x + (r % 2) * 4) % 8 === 0,
          k = hash(i * 7 + r * 13);
        t.put(x, y, joint ? mix(b, a, 0.6) : k > 0.78 ? d : k < 0.2 ? mix(b, a, 0.35) : b);
        if (y > TOP + 1) t.put(x, y, hash(x) > 0.4 ? '#6f8a5c' : '#5a7450');
      }
      t.rect(x, y0 - 1, 1, 1, e);
      t.rect(x, y0, 1, 1, d);
      t.rect(x, y0 + 5, 1, 1, a);
      t.rect(x, y0 + 4, 1, 1, d);
    }
    /* the ring of long stones round each arch, and a buttress between them */
    for (const [m, w, h] of ARCHES)
      for (let y = TOP + 2 - h - 4; y < TOP + 3; y++)
        for (let x = m - w - 4; x <= m + w + 4; x++) {
          const at = Math.hypot((x - m) / (w + 3), (TOP + 3 - y) / (h + 3)),
            turn = Math.floor((Math.atan2(TOP + 3 - y, x - m) * 13) / Math.PI);
          if (at < 1 && !hole(x, y)) t.put(x, y, turn % 2 ? '#d2c2aa' : '#c0af97');
        }
    for (const x of [44, 82]) {
      t.rect(x, 53, 6, TOP - 49, '#c4b49c');
      t.rect(x, 53, 1, TOP - 49, e);
      t.rect(x + 5, 53, 1, TOP - 49, a);
      t.rect(x - 1, 52, 8, 1, e);
    }
  }, '#3f3a44');
  /* in the shade below it */
  for (const [m, w, h] of ARCHES)
    for (let y = TOP + 3 - h; y < TOP + 3; y++)
      for (let x = m - w; x < m + w; x++)
        if (hole(x, y) && !hole(x + 4, y - 1) && y < TOP + 1) p.put(x, y, y % 2 ? '#6b6470' : '#5c5664');
  /* where it comes ashore */
  for (const [x, r, s] of [
    [FROM - 6, 9, 3],
    [FROM + 3, 6, 8],
    [TO - 2, 6, 5],
    [TO + 8, 8, 2],
  ])
    crown(p, x, TOP - 2, r, s % 2 ? '#5f9258' : '#7c9a50', s);
  /* the boathouse on its stilts */
  for (const x of [139, 150, 161, 171]) p.block(x, TOP + 2, 2, 11, '#6d5444');
  p.wood(136, 47, 39, 18, '#8f4f44', 3);
  p.part(t => {
    for (let j = 0; j < 12; j++)
      for (let i = 131 + (11 - j) * 1.1; i < 180 - (11 - j) * 1.1; i++)
        t.put(
          i,
          36 + j,
          j % 3 === 2 ? '#4b5468' : (Math.round(i) + (j > 5 ? 2 : 0)) % 5 === 0 ? '#56607a' : j < 3 ? '#7d8aa4' : '#66728c',
        );
  });
  p.part(t => t.rect(142, 52, 14, 13, '#2d2733'));
  p.rect(143, 63, 12, 2, '#46627c');
  for (const x of [140, 157]) p.wood(x, 52, 3, 13, '#e4d8c0');
  p.block(163, 51, 7, 7, '#a9cfdc');
  p.rect(166, 51, 1, 7, '#f0e6d2');
  p.rect(163, 54, 7, 1, '#f0e6d2');
  /* two oars that lean on it */
  for (const x of [131, 134])
    p.part(t => {
      t.rect(x, 48, 1, 18, '#c99a62');
      t.rect(x - 1, 43, 3, 6, '#e8c48c');
    });
  /* the near bank */
  for (let x = L; x < R; x++) {
    const y0 = Math.round(edge(x));
    for (let y = y0; y < B; y++) {
      const v = (y - y0) / 17 + (th(x, y) - 0.5) * 0.2;
      p.put(
        x,
        y,
        y === y0
          ? '#4d6b4a'
          : y === y0 + 1
            ? '#c2cc7c'
            : v < 0.3
              ? '#93b765'
              : v < 0.7
                ? '#7fa65a'
                : v < 1.2
                  ? '#6d9550'
                  : '#5f8648',
      );
    }
  }
  /* a gravel path along it, swept */
  for (let y = 93; y < 101; y++)
    for (let x = L; x < R; x++) {
      const a = 93.6 + bump(x, 4, 30) * 1.6,
        b = 100 - bump(x, 9, 26);
      if (y >= a && y <= b)
        p.put(
          x,
          y,
          y < a + 1 ? '#a98f6c' : hash(x * 3.1 + y * 7) > 0.9 ? '#f2e4c4' : hash(x * 5 + y) < 0.12 ? '#b9a07c' : '#d8c49e',
        );
    }
  pebbles(p, 14, 95, 99, '#c4b08c', { seed: 5 });
  tufts(p, 26, 88, 93, ['#54803f', '#7fae54', '#dbe08a'], { seed: 3 });
  tufts(p, 30, 101, B - 1, ['#4c7440', '#73a04e', '#d2d880'], { seed: 12 });
  /* a jetty, and his boat beside it */
  boat(p, 33, 79, '#3f6f86', '#e0b980');
  for (const x of [9, 26]) p.block(x, 78, 3, 14, '#76583f');
  p.wood(-6, 82, 38, 4, '#b58a5c');
  p.line(
    [
      [28, 79],
      [31, 82],
      [34, 78],
    ],
    '#f0e2c0',
  );
  /* rushes */
  for (const [x, y, n, s] of [
    [72, 88, 6, 3],
    [181, 88, 7, 8],
    [-34, 88, 7, 5],
    [226, 88, 6, 9],
  ])
    for (let i = 0; i < n; i++) {
      const q = x + i * 2.5,
        h = 8 + hash(i + s) * 9,
        lean = (hash(i + s + 8) - 0.5) * 4;
      p.line(
        [
          [q, y],
          [q + lean, y - h],
        ],
        i % 2 ? '#4f7c46' : '#7ba055',
      );
      if (i % 2 === 0) p.part(t => t.rect(q + lean, y - h - 4, 1, 5, '#96643e'));
    }
  /* ducks may. Somebody has asked, and they have put up a sign */
  shadow(p, 180, 97, 10);
  p.block(179, 79, 2, 18, '#8a6a4c');
  p.block(169, 61, 22, 19, '#fff8ea');
  p.part(t => {
    t.ell(180, 70, 7.6, 7.6, '#3f9a5c');
    t.ell(180, 70, 5.8, 5.8, '#ffffff');
  }, '#2c6b48');
  p.art(175, 66, ['..ggg.....', '.ogg......', 'oogg....b.', '..wwbbbbb.', '..bbbbbb..', '...bbbb...', '...o.o....'], {
    g: '#2f8a5c',
    b: '#7a5240',
    w: '#d8d4cc',
    o: '#eaa02c',
  });
  for (let i = 0; i < 9; i++) for (const x of [-52 - i * 96, 236 + i * 96]) if (x > L - 6 && x < R + 6) post(p, x, 95, 47);
  return p;
}
