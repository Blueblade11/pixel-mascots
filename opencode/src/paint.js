/* A sheet (blocks.js) on OpenCode's screen */
import { RGBA } from '@opentui/core';

const colours = new Map();
export const rgba = v => {
  if (!colours.has(v)) colours.set(v, RGBA.fromInts(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, v >>> 24));
  return colours.get(v);
};
/* how a sheet is put on the screen, x and y being its corner. from: nothing is painted left of this column.
   clip: the first and last row of the page that belong to the mascots, so no word lands on OpenCode's own lines */
export const painter = (buf, x0, y0, from = 0, clip = null) => {
  const top = clip ? y0 + clip.top : 0,
    low = clip ? y0 + clip.low : Infinity;
  return [
    (x, y, char, over, under) =>
      x0 + x >= from &&
      y0 + y >= top &&
      y0 + y < low &&
      buf.setCellWithAlphaBlending(x0 + x, y0 + y, char, rgba(over), rgba(under)),
    (x, y, text, over, under, bold) => {
      const off = Math.max(0, from - x0 - x);
      if (y0 + y >= top && y0 + y < low && off < text.length)
        buf.drawText(text.slice(off), x0 + x + off, y0 + y, rgba(over), under ? rgba(under) : undefined, bold ? 1 : 0);
    },
  ];
};
