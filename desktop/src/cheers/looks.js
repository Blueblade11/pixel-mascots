/* What the small celebrations share: the colours of the name, another one each time, and where it has room */
import { clamp, out, upTo } from './stage.js';
import { RED, ribbon, title } from './title.js';

/* room for so many letters beside x, without leaving the picture */
export const about = (s, x, wide) => (wide > s.w ? s.w / 2 : clamp(x, wide / 2 + 5, s.w - wide / 2 - 5));
export const size = (s, text, room, top) => s.fits(text, s.w * 0.92, Math.max(10, room), Math.max(top, Math.floor(s.h / 120)));

export const PINK = {
  face: ['#ffffff', '#fff0f5', '#ffc6da', '#ff8fb8'],
  light: '#ffffff',
  shade: '#e0508a',
  side: '#a3245e',
  edge: '#3a0a2a',
};
export const HONEY = {
  face: ['#fffbe0', '#ffe98a', '#ffcb3d', '#f79a24'],
  light: '#ffffff',
  shade: '#c96a1a',
  side: '#8a3f18',
  edge: '#2a1230',
};

const look = (face, shade, side, edge) => ({ face, light: '#ffffff', shade, side, edge });
/* PINK and HONEY first, so what always looked like that still does */
export const LOOKS = [
  PINK,
  HONEY,
  look(['#f2fdff', '#c9f3ff', '#86dcff', '#46b0f5'], '#2a7fd0', '#1d4f96', '#0c1f45'),
  look(['#f6fff0', '#d2fbc4', '#93ea92', '#4cc777'], '#2c9660', '#1c6047', '#0a2a26'),
  look(['#fdf6ff', '#ead9ff', '#cbaaff', '#a27bff'], '#7450dc', '#48309c', '#1c0f45'),
  look(['#fff8ee', '#ffdcb8', '#ffb07a', '#ff7f5c'], '#dc4f44', '#932c40', '#380f22'),
];
export const lookOf = a => LOOKS[(a.tint || 0) % LOOKS.length];

/* the name, and on a ribbon below it what it was about. Without room for both the name is smaller */
export function caption(s, t, a, long) {
  const gone = upTo(long - 0.35, long, t),
    room = a.y - a.high - 6,
    low = a.line ? 21 : 0,
    k = size(s, a.name, Math.max(10, (room - low) * 0.6), 2),
    y = Math.max(k + 3, Math.round(a.y - a.high - 8 - low - k * 10)),
    x = about(s, a.x, Math.max(s.wide(a.name, k), a.line ? s.wide(a.line) + 40 : 0)),
    pause = Math.min(0.05, 0.4 / s.letters(a.name).length);
  if (t < 0.2 || gone >= 1) return;
  ribbon(s, a.line, x, y + k * 10 + 4, Math.min(upTo(0.5, 0.9, t), 1 - gone), RED);
  title(s, a.name, x, y, k, lookOf(a), {
    glint: upTo(1.2, 2, t),
    at: i => {
      const q = upTo(0.2 + i * pause, 0.5 + i * pause, t);
      return q ? { y: (1 - out(q)) * 16 - Math.sin(q * Math.PI) * 5 - gone * 12, a: Math.min(q * 2, 1 - gone) } : null;
    },
  });
}
