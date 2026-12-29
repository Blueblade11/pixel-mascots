/* The Monthly Pixel: a newspaper about every month that is over, for the book and to share. Its front page has the picture of the
   month, so it is laid out like the other things a moment can be made into (formats.js): it can move, and have its sound with it. */
import { ICONS, INKS } from './icons.js';
import { behind } from './formats.js';
import { Print, box, dice, dim, dots, line, mix, wide } from './grid.js';

const INK = '#2f2a2a',
  SOFT = '#7b746a',
  PAPER = '#f3efe4',
  M = 13; // its margin
export const SHEET_OF_PAPER = { w: 300, h: 338 };

const rule = (p, y, thick = 1) => box(p.x, INK, M, y, p.w - 2 * M, thick);
const sheet = (w, h, seed) => {
  const p = new Print(w, h),
    r = dice(seed);
  box(p.x, PAPER, 0, 0, w, h);
  /* newsprint is never quite clean */
  for (let i = 0; i < (w * h) / 60; i++)
    box(p.x, mix(PAPER, '#b7ab92', 0.15 + 0.15 * r()), r() * w, r() * h, r() > 0.7 ? 2 : 1, 1);
  box(p.x, '#d9d2c0', 0, h - 1, w, 1);
  box(p.x, '#d9d2c0', w - 1, 0, 1, h);
  return p;
};
/* a title with a line on both sides of it */
const between = (p, text, y) => {
  const c = p.w / 2,
    n = wide(text) / 2 + 9;
  p.title(text, c, y, { align: 'center', colour: INK, lines: 1 });
  for (const s of [-1, 1])
    for (const [long, down] of [
      [p.w / 2 - M - n, 0],
      [p.w / 2 - M - n - 18, 3],
    ])
      box(p.x, INK, s < 0 ? c - n - long : c + n, y - 7 + down, Math.round(long), 1);
};
const said = (p, [icon, text], x, y, most) => {
  dots(p.x, ICONS[icon], INKS, x, y - 7);
  p.small(text, x + 12, y, { colour: INK, size: 8.2, most });
};
/* heads of some of them on a line, with a word below each */
const row = (p, l, a, y, w) =>
  l.forEach(({ head, word }, i) => {
    const each = Math.min(w / l.length, 64),
      c = Math.round(a + each * (i + 0.5));
    p.x.drawImage(head, Math.round(c - head.width / 2), y - head.height);
    box(p.x, SOFT, c - Math.floor(each / 2) + 2, y, Math.floor(each) - 4, 1);
    p.small(word, c, y + 9, { align: 'center', colour: INK, size: 6.8, most: each - 4 });
  });

/* issue: { nr, month, taken, fashion: { title, l: [{ head, word }], words }, numbers: [[icon, text]], name, motto, title }, see issueOf() in
   issue.js */
export function paper({ facts, cut, look, issue, low }) {
  const wideIt = cut.box[2] - cut.box[0] > 168 ? 254 : 212,
    high = low ? 100 : Math.max(100, Math.min(236, Math.ceil(cut.ground - cut.box[1]) + 18)),
    p = sheet(SHEET_OF_PAPER.w, SHEET_OF_PAPER.h - 100 + high, 8),
    /* on the page of the book it is only so tall: who doesn't fit is looked at from further away */
    s = [1, 1.5, 2, 3].find(q => cut.box[2] - cut.box[0] <= (wideIt - 8) * q && cut.ground - cut.box[1] <= (high - 16) * q) || 3,
    c = p.w / 2;
  p.small(issue.nr, M, 13, { colour: SOFT, size: 7.4 });
  p.small(issue.motto, c, 13, { colour: SOFT, size: 7.4, align: 'center' });
  p.small(issue.month, p.w - M, 13, { colour: SOFT, size: 7.4, align: 'right' });
  rule(p, 18);
  between(p, issue.name, 38);
  rule(p, 45, 2);
  rule(p, 48);
  p.title(facts.name, c, 67, { align: 'center', colour: INK, most: p.w - 2 * M, lines: 1 });
  const a = Math.round((p.w - wideIt) / 2),
    { under, ...at } = behind(wideIt * s, high * s, Math.round((high - 11) * s), cut, look);
  line(p.x, INK, a - 1, 74, wideIt + 2, high + 2);
  p.window(a, 75, under);
  p.far = s;
  let y = 75 + high + 11;
  p.small(issue.taken, c, y, { align: 'center', colour: SOFT, size: 7.6, most: p.w - 2 * M });
  rule(p, (y += 6));
  y += 17;
  const half = p.w - 112;
  box(p.x, INK, half - 8, y - 11, 1, p.h - y + 1);
  p.title(issue.fashion.title, M, y, { colour: INK, lines: 1, most: half - M - 12 });
  row(p, issue.fashion.l, M - 2, y + 66, half - M - 6);
  issue.fashion.words.forEach((l, i) => p.small(l, M, y + 91 + i * 11, { colour: INK, size: 8, most: half - M - 12 }));
  p.title(issue.title, half, y, { colour: INK, lines: 1 });
  issue.numbers.slice(0, 5).forEach((n, i) => said(p, n, half, y + 18 + i * 17, 88));
  return { print: p, ...at };
}

/* somebody has put an advertisement in. large: with whoever it is */
function ad(p, { title, words, by }, x, y, w, h, large) {
  line(p.x, INK, x, y, w, h);
  line(p.x, INK, x + 2, y + 2, w - 4, h - 4);
  const seen = large && by && by.height <= h - 12 && by,
    c = x + (seen ? Math.round((w + seen.width + 20) / 2) : w / 2),
    most = seen ? w - seen.width - 36 : w - 12,
    b = y + Math.round((h - 12 - words.length * 11) / 2);
  if (seen) p.x.drawImage(seen, x + 14, y + h - 7 - seen.height);
  p.small(title, c, b + 9, { colour: INK, size: large ? 12 : 9.6, align: 'center', most });
  words.forEach((l, i) => p.small(l, c, b + 23 + i * 11, { colour: INK, size: large ? 9 : 7.8, align: 'center', most }));
}

/* The page behind it. issue.short: the news in one line each, issue.stars: who was in the pictures most, issue.ads: two of { title, words, by }.
   Small pictures of other moments are laid on it by the book, `room` says where */
export function inside({ issue, stories }) {
  const p = sheet(SHEET_OF_PAPER.w, SHEET_OF_PAPER.h, 21);
  p.small(issue.month, M, 13, { colour: SOFT, size: 7.4 });
  p.small('2', p.w - M, 13, { colour: SOFT, size: 7.4, align: 'right' });
  rule(p, 18);
  let y = 35;
  if (stories.length) {
    p.title(issue.also, M, y, { colour: INK, lines: 1 });
    const each = (p.w - 2 * M + 8) / stories.length;
    y += 8;
    p.room = stories.map((s, i) => {
      const w = Math.floor(each) - 8,
        x = Math.round(M + i * each);
      line(p.x, INK, x, y, w, 74);
      p.small(s.name, x, y + 84, { colour: INK, size: 8.4, most: w });
      p.small(s.day, x, y + 94, { colour: SOFT, size: 7.2 });
      return { x: x + 1, y: y + 1, w: w - 2, h: 72 };
    });
    rule(p, y + 101);
    y += 118;
  }
  p.title(issue.briefly, M, y, { colour: INK, lines: 1 });
  const lines = issue.short.slice(0, stories.length ? 5 : 11);
  lines.forEach(([icon, day, text], i) => {
    dots(p.x, ICONS[icon], INKS, M, y + 9 + i * 13);
    p.small(day, M + 12, y + 16 + i * 13, { colour: SOFT, size: 7.6 });
    p.small(text, M + 38, y + 16 + i * 13, { colour: INK, size: 8.4, most: p.w - 2 * M - 40 });
  });
  y += 16 + lines.length * 13;
  if (issue.rest) p.small(issue.rest, M + 12, y, { colour: SOFT, size: 8.2, most: p.w - 2 * M - 14 });
  const foot = p.h - 89,
    room = foot - y;
  if (room > 70)
    ad(p, issue.ads[1], M, y + Math.max(4, Math.round((room - 100) / 2)), p.w - 2 * M, Math.min(92, room - 10), true);
  rule(p, foot);
  p.title(issue.most, M, foot + 17, { colour: INK, lines: 1 });
  row(p, issue.stars, M - 2, foot + 74, 162);
  ad(p, issue.ads[0], p.w - M - 108, foot + 8, 108, 74);
  return p;
}
/* the small picture of another moment on it, as large as it is drawn from far away */
export function story(cut, { box: b, ground }, look, { w, h }) {
  const s = [1, 1.5, 2, 3].find(q => b[2] - b[0] <= (w - 4) * q && ground - b[1] <= (h - 10) * q) || 3,
    [wide, high] = [Math.round(w * s), Math.round(h * s)], // half a pixel would be no picture at all
    { under, dx, dy } = behind(wide, high, Math.round((h - 7) * s), { box: b, ground }, look),
    x = under.getContext('2d');
  dim(x, cut, wide, high);
  x.drawImage(cut, dx, dy);
  return under;
}
