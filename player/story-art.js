/* What the story of the torn map needs as pictures, { w, h, px } like everything they carry: the map and its five pieces, the spade,
   the chest, and the earth that is dug up. The large map is in the book, this is the same island very small. */
const INK = '#1d1420',
  W = 46,
  H = 27;

const plot = (w, h, fn) => ({ w, h, px: Array.from({ length: w * h }, (_, i) => fn(i % w, Math.floor(i / w)) || null) });
const rows = (l, ink) => plot(l[0].length, l.length, (x, y) => ink[l[y][x]]);

/* ---- the map ---- */
const wavy = (t, k) => Math.round(1.5 * Math.sin(t * 0.6 + k) + 0.8 * Math.sin(t * 1.4 + k * 2)),
  torn = (t, k) => Math.max(0, wavy(t, k) - 1),
  paper = (x, y) => x >= torn(y, 7) && x < W - torn(y, 9) && y >= torn(x, 3) && y < H - torn(x, 6);
/* which of the five it belongs to */
const partOf = (x, y) => {
  if (x < 15 + wavy(y, 1)) return y < 13 + wavy(x, 2) ? 0 : 1;
  if (x < 30 + wavy(y, 4)) return 2;
  return y < 14 + wavy(x, 5) ? 3 : 4;
};
// prettier-ignore
const TRAIL = [[8, 13], [7, 16], [9, 19], [13, 20], [17, 18], [20, 16], [24, 13], [28, 10], [33, 9], [37, 12], [38, 15]],
  TREES = [[31, 18], [32, 21], [41, 17], [17, 8], [28, 17]];
function land(x, y) {
  if (Math.abs(Math.abs(x - 36) - Math.abs(y - 19)) < 1 && Math.abs(y - 19) < 3) return '#d8432f';
  if (TRAIL.some(([a, b]) => (a === x || a + 1 === x) && b === y)) return '#c3392c';
  const down = y - 4; // the volcano
  if (down >= 0 && down < 8 && Math.abs(x - 9) <= down * 0.7 + 1) return down < 2 ? '#ff8a3c' : x < 9 ? '#8f7f8a' : '#5e5068';
  if (Math.hypot((x - 23) / 4, (y - 13) / 2) < 1) return '#79b9dc';
  if (Math.hypot((x - 11) / 3, (y - 21) / 1.6) < 1) return '#8ed2cd';
  if (x > 35 && x < 38 && y > 3 && y < 9) return y % 2 ? '#dc5240' : '#fff6e4'; // the lighthouse
  for (const [a, b] of TREES) if (Math.hypot(x - a, y - b) < 1.9) return x < a ? '#7fb05a' : '#3f7a50';
  if (Math.min(x, y, W - 1 - x, H - 1 - y) < 3) return '#e2c48a';
  const coast = Math.hypot((x - 23) / 20, (y - 13.5) / 10.5) + 0.07 * Math.sin(x * 0.9) + 0.05 * Math.sin(y * 1.3);
  if (coast > 1.03) return '#a5cfc9';
  if (coast > 0.95) return '#8a6a42';
  return (x * 7 + y * 13) % 23 ? '#ecd6a0' : '#cfcb86';
}
const AROUND = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
/* some of the pieces, side by side, with an outline round all of them. at: where its bottom middle is, from the bottom middle of
   the whole map */
function some(list) {
  const seen = (x, y) => x >= 0 && y >= 0 && x < W && y < H && paper(x, y) && list.includes(partOf(x, y));
  let [a, b, c, d] = [W, 0, H, 0];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) if (seen(x, y)) [a, b, c, d] = [Math.min(a, x), Math.max(b, x), Math.min(c, y), Math.max(d, y)];
  const pic = plot(b - a + 3, d - c + 3, (i, j) => {
    const [x, y] = [a - 1 + i, c - 1 + j];
    if (!seen(x, y)) return AROUND.some(([p, q]) => seen(x + p, y + q)) && INK;
    const joint = [
      [1, 0],
      [0, 1],
    ].some(([p, q]) => seen(x + p, y + q) && partOf(x + p, y + q) !== partOf(x, y));
    return joint ? '#b98f58' : land(x, y);
  });
  return { ...pic, at: [a + (b - a + 1) / 2 - W / 2, H - 1 - d] };
}
export const PIECES = Array.from({ length: 5 }, (_, i) => some([i])),
  MAP = some([0, 1, 2, 3, 4]);

/* it is folded twice before it is put away: the right half over the left one, and then the top over the bottom. What you see is its back */
const back = (w, h, creases) =>
  plot(w, h, (x, y) => {
    if (!x || !y || x === w - 1 || y === h - 1) return INK;
    if (creases.some(([p, q]) => p === x || q === y)) return '#c9a66c';
    return x < 3 || y < 3 ? '#fbeac0' : (x * x * 3 + y * y * 7 + x * y) % 37 ? '#ecd6a0' : '#d3b67c';
  });
export const HALF = back(25, 28, [[-1, 14]]),
  FOLDED = back(17, 15, [[8, -1]]);

/* ---- digging ---- */
export const SPADE = rows(
  [
    '..kkkkk..',
    '.kwwwwwk.',
    '.kwkkkwk.',
    '..kkwkk..',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '.kkkwkkk.',
    'klllwlmmk',
    'kllllmmmk',
    'kllllmmdk',
    'kllllmmdk',
    'klllmmmdk',
    '.kllmmdk.',
    '..klmdk..',
    '...kkk...',
  ],
  { k: INK, w: '#b9783f', l: '#dfe7ee', m: '#a9b6c4', d: '#7d8a9b' },
);
export const EARTH = ['#7a5232', '#94663f', '#5f3f27', '#b98452'];
/* the heap it makes, so many of 6 */
export const HEAPS = Array.from({ length: 7 }, (_, n) =>
  plot(74, 13, (x, y) => {
    const u = (x - 36.5) / 37,
      up = 12.5 - y,
      high = (n / 6) * 11 * (1 - u * u) + (x % 3 ? 0 : 0.8) - 0.4;
    if (!n || up > high) return null;
    return up > high - 1.4 ? EARTH[3] : (x * 5 + y * 3) % 7 ? EARTH[0] : EARTH[2];
  }),
);

/* ---- the chest ---- */
const WOOD = ['#74402a', '#a8653a', '#c98550'],
  GOLD = ['#d9952a', '#ffc93f', '#fff0ab'];
const band = x => (x > 4 && x < 8) || (x > 25 && x < 29);
const gilt = x => (x === 7 || x === 28 ? GOLD[0] : GOLD[1]);
/* the box, without its lid */
export const BOX = plot(34, 15, (x, y) => {
  if (!x || !y || x === 33 || y === 14) return INK;
  if (x > 13 && x < 20 && y < 8)
    return x === 14 || x === 19 || y === 7 ? INK : x > 15 && x < 18 && y > 2 && y < 5 ? INK : GOLD[1];
  if (band(x)) return gilt(x);
  return y < 3 ? WOOD[2] : y === 8 || y === 12 ? WOOD[0] : WOOD[1];
});
/* the lid, shut, and leaning back with its inside to the front */
export const LID = plot(34, 11, (x, y) => {
  const round = [4, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0][y];
  if (x < round || x > 33 - round) return null;
  if (x === round || x === 33 - round || !y || y === 10) return INK;
  if (band(x)) return gilt(x);
  return y < 3 ? WOOD[2] : y === 6 ? WOOD[0] : WOOD[1];
});
export const OPEN = plot(34, 15, (x, y) => {
  if ((y < 2 && (x < 2 - y || x > 31 + y)) || y > 14) return null;
  if (!x || !y || x === 33 || (y === 1 && (x === 1 || x === 32))) return INK;
  if (x > 2 && x < 31 && y > 3) return '#3a2230';
  return band(x) ? gilt(x) : y < 3 ? WOOD[2] : WOOD[0];
});
/* what is in it, over the edge of the box */
export const HOARD = plot(28, 7, (x, y) => {
  const u = x - 13.5,
    high = 5.2 * Math.cos(u / 10.5) + (x % 4 === 1 ? 1 : 0),
    up = 6.5 - y,
    gem = (a, b) => Math.abs(x - a) < 2 && Math.abs(y - b) < 2;
  if (gem(8, 2)) return x === 7 && y === 1 ? '#ffb3a6' : '#e8503e';
  if (gem(19, 3)) return x === 18 && y === 2 ? '#d8f6ff' : '#4fc3e8';
  if (up > high) return null;
  return up > high - 1 ? GOLD[2] : (x + y) % 3 ? GOLD[1] : GOLD[0];
});
