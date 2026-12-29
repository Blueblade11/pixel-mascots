/* The still pictures of the panel's stage: the background (player/backgrounds), words in pixel letters, a coin.
   Each gives { w, h, px } in drawn pixels. */
import { cut } from '../../player/backgrounds/index.js';
import { seasonOf } from '../../player/rules.js';
import { ink } from './page.js';
import { HIGH, UNDER, dotsOf } from './written.js';

const sheet = (w, h) => {
  const px = new Uint32Array(w * h);
  return {
    box(colour, x, y, wide, tall) {
      [x, y] = [Math.round(x), Math.round(y)];
      const v = ink(colour);
      for (let j = Math.max(0, y); j < Math.min(h, y + tall); j++)
        px.fill(v, j * w + Math.max(0, x), j * w + Math.max(0, Math.min(w, x + wide)));
    },
    get done() {
      return { w, h, px };
    },
  };
};
/* What is behind them, both what stands still and what moves in DeepSeek Harness: here all of it stands still */
export function landscape(scene, w, h, dark, date) {
  const { data } = cut(scene, w, h, { dark, season: seasonOf(date) });
  return { w, h, px: new Uint32Array(data.buffer) };
}

/* ---- words ---- */
/* edge: a dark one keeps them readable on snow and on sky */
export function written(text, colour, edge) {
  const { wide, dots } = dotsOf(text),
    s = sheet(wide + 1, HIGH + UNDER + 3);
  for (const [d, c] of edge
    ? [
        [1, edge],
        [0, colour],
      ]
    : [[0, colour]])
    for (const [x, y] of dots) s.box(c, x + d, y + HIGH + 2 + d, 1, 1);
  return s.done;
}
const COIN = [
    '..kkkkk..',
    '.khhhyyk.',
    'khyyyyydk',
    'khydydydk',
    'khyyyyydk',
    'kyydddydk',
    'kyyyyyydk',
    '.kyyyddk.',
    '..kkkkk..',
  ],
  INK = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
export const coin = () => {
  const s = sheet(9, 9);
  COIN.forEach((row, y) => [...row].forEach((c, x) => INK[c] && s.box(INK[c], x, y, 1, 1)));
  return s.done;
};
