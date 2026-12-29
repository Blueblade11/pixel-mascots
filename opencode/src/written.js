/* Words in the letters of the player's pixel font, as dots: { wide, dots: [[x, y]] }, y from the line they stand on */
import { LETTERS } from './letters.js';

const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
  known = ch => LETTERS[ch] || LETTERS['?'];
export const HIGH = 10,
  UNDER = 3;
/* a letter's shape is made of straight lines: a dot is in it when an odd number of them lies to its left */
const cells = new Map();
const cellsOf = ch => {
  if (cells.has(ch)) return cells.get(ch);
  const [wide, path] = known(ch),
    lines = [],
    out = [];
  let [x, y, x0, y0] = [0, 0, 0, 0];
  for (const [, k, args] of path.matchAll(/([MHVz])([^MHVz]*)/g)) {
    const v = args.trim().split(/[ ,]+/).map(Number);
    if (k === 'M') [x, y, x0, y0] = [v[0], v[1], v[0], v[1]];
    else if (k === 'H') x = v[0];
    else {
      const to = k === 'V' ? v[0] : y0;
      if (to !== y) lines.push([x, Math.min(y, to), Math.max(y, to)]);
      y = to;
      if (k === 'z') x = x0;
    }
  }
  for (let j = -HIGH - 2; j < UNDER; j++)
    for (let i = -1; i <= wide; i++) if (lines.filter(([a, b, c]) => a <= i && b <= j && c > j).length % 2) out.push([i, j]);
  cells.set(ch, { wide, out });
  return cells.get(ch);
};
export function dotsOf(text) {
  let wide = 0;
  const dots = [];
  for (const c of [...plain(text)].map(cellsOf)) {
    for (const [x, y] of c.out) dots.push([wide + x, y]);
    wide += c.wide;
  }
  return { wide, dots };
}
