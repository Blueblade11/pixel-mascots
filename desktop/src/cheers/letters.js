/* The names in large pixels. The pixel font knows the Latin letters; for all others the font of the computer is made into
   pixels too, so a name in Japanese or Greek is there as well */
const SIZE = 1400 / 75, // px: then one pixel of the font is exactly one pixel
  UP = 18,
  DOWN = 8,
  /* letters that change with those beside them stay together */
  JOINED =
    /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Devanagari}\p{Script=Bengali}\p{Script=Tamil}\p{Script=Thai}\p{Script=Khmer}]/u;

export const EMPTY = { wide: 5, w: 0, top: 0, rows: [] };
/* rows of a picture that have something in them. ink(x, y) says whether there is */
export function glyphOf(wide, w, ink) {
  const rows = [];
  for (let y = 0; y < UP + DOWN; y++) rows.push(Array.from({ length: w }, (_, x) => (ink(x, y) ? '#' : '.')).join(''));
  const full = rows.map(r => r.includes('#')),
    a = full.indexOf(true);
  if (a < 0) return { ...EMPTY, wide };
  /* the top of a capital letter is row 0 */
  return { wide, w, top: a - (UP - 10), rows: rows.slice(a, full.lastIndexOf(true) + 1) };
}
export const cut = text =>
  JOINED.test(text) ? [text] : [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)].map(x => x.segment);

export function letters(family) {
  const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }),
    known = new Map();
  const make = c => {
    const font = `${SIZE}px ${family}`;
    x.font = font;
    const wide = Math.max(1, Math.round(x.measureText(c).width)),
      w = wide + 4;
    x.canvas.width = w;
    x.canvas.height = UP + DOWN;
    x.font = font;
    x.fillText(c, 0, UP);
    const { data } = x.getImageData(0, 0, w, UP + DOWN);
    return glyphOf(wide, w, (a, b) => data[(b * w + a) * 4 + 3] > 127);
  };
  return text =>
    cut(text).map(c => {
      if (!known.has(c)) {
        if (known.size > 2000) known.clear();
        known.set(c, make(c));
      }
      return known.get(c);
    });
}
