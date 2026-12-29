/* The small ones for every day: they stay where they are and do it themselves, and only what they can't do (the name, a balloon, paper
   bits) is drawn over them. draw(s, t, { name, line, x, y, high }): the feet of the one it is about, and how high they are */
import { bounce, clamp, ease, lerp, luck, out, shine, upTo } from './stage.js';

const DARK = '#1c1730';
/* room for so many letters beside x, without leaving the picture */
const about = (s, x, wide) => (wide > s.w ? s.w / 2 : clamp(x, wide / 2 + 2, s.w - wide / 2 - 2));
const size = (s, text, room, top) => s.fits(text, s.w * 0.92, Math.max(10, room), top);

/* the name drops in letter by letter and dances over them */
const hello = (s, t, a) => {
  const room = a.y - a.high - 6,
    k = size(s, a.name, room * 0.6, 4),
    x = about(s, a.x, s.wide(a.name, k)),
    y = Math.max(k, a.y - a.high - k * 13),
    away = ease(upTo(HELLO.long - 0.5, HELLO.long, t)),
    n = s.letters(a.name).length,
    pause = Math.min(0.12, 0.8 / n);
  s.text(a.name, x, y, {
    k,
    c: shine('#ffffff', '#ffd9e6'),
    edge: '#d6336c',
    thick: Math.min(3, k),
    at: i => {
      const q = upTo(0.2 + i * pause, 0.7 + i * pause, t);
      return q && away < 1
        ? [0, lerp(-y - k * 14, 0, bounce(q)) - Math.max(0, Math.sin(t * 5 - i * 0.7)) * 2 * k * (t > 1.4) - away * (y + k * 14)]
        : null;
    },
  });
  if (t > 0.8 && t < HELLO.long - 0.4)
    for (let i = 0; i < 6; i++) {
      const d = (t * 0.6 + i / 6) % 1;
      s.heart(a.x + (luck(i + 2) - 0.5) * a.high * 2.4 + Math.sin(d * 6 + i) * 3, a.y - a.high * 0.7 - d * a.high * 1.3, '#ff5f8f', Math.max(1, Math.round((1 - d) * 2)));
    } // prettier-ignore
};
const HELLO = {
  draw: hello,
  long: 4,
  all: 'hello',
  sounds: [
    [0.3, 'pop'],
    [0.45, 'pop'],
    [0.6, 'pop'],
    [0.8, 'twinkle'],
  ],
};

/* a balloon with the name in it is blown up and flies away */
const RED = { edge: '#5a1030', light: '#ff8aa6', plain: '#f0567c', dark: '#cf3560' };
const balloon = (s, t, a) => {
  const k = size(s, a.name, 30, 2),
    wide = s.wide(a.name, k),
    full = Math.max(18, k * 9),
    half = Math.max(full * 1.1, wide / 2 + 7),
    q = ease(upTo(0.1, 1, t)),
    x = about(s, a.x + Math.sin(t * 2) * 4, half * 2 + 6),
    y = a.y - a.high - 8 - (t > 1.4 ? (t - 1.4) ** 1.7 * s.h * 0.17 : 0),
    r = lerp(3, full, q),
    w = lerp(3, half, q);
  for (let j = 0; j < 26; j++) s.rect(x + Math.sin(j / 5 + t * 3) * 1.5, y + j, 1, 1, '#ffffff');
  for (let j = -r - 1; j <= r + 1; j++) {
    const c = Math.sqrt(Math.max(0, 1 - (j / (r + 1)) ** 2));
    s.rect(x - c * (w + 1.5), y - r + j, c * (w + 1.5) * 2, 1, RED.edge);
    if (Math.abs(j) < r)
      s.rect(x - c * w, y - r + j, c * w * 2, 1, j < -r * 0.55 ? RED.light : j > r * 0.45 ? RED.dark : RED.plain);
  }
  s.rect(x - 2, y, 5, 2, RED.edge);
  if (q > 0.9) s.text(a.name, x, y - r - k * 5, { k, edge: RED.edge, thick: 1 });
};
const BALLOON = {
  draw: balloon,
  long: 5,
  one: 'party',
  sounds: [
    [0.1, 'strain'],
    [1, 'pop'],
    [1.5, 'whoosh'],
  ],
};

/* one of them walks a round with the name on its back, and little ones behind it */
const ride = (s, t, a) => {
  const k = size(s, a.name, (a.y - a.high) * 0.6, 3),
    wide = s.wide(a.name, k),
    q = out(upTo(0, 0.4, t)) - ease(upTo(RIDE.long - 0.4, RIDE.long, t)),
    y = a.y - a.high - 7 - Math.abs(Math.sin(t * 8)) * 1.5 - (1 - q) * 60;
  if (q <= 0) return;
  const w = Math.max(30, wide + 6);
  s.rect(a.x - w / 2, y, w, 5, DARK, q);
  s.rect(a.x - w / 2 + 1, y + 1, w - 2, 3, '#c98f4e', q);
  s.text(a.name, a.x, y - k * 10, { k, c: shine('#fff3b8', '#ffc93d'), edge: '#7a3a12', thick: Math.min(3, k), at: i => [0, -Math.abs(Math.sin(t * 8 + i * 0.8)) * k * 0.6] }); // prettier-ignore
};
const RIDE = {
  draw: ride,
  long: 7,
  walks: true,
  sounds: [
    [0.1, 'pop'],
    [0.4, 'patter'],
    [6.6, 'pop'],
  ],
};

/* a snack is thrown in, and it is eaten. The thing itself is its own drawing: a.treat { w, h, px } */
const treat = (s, t, a) => {
  const from = a.x > s.w / 2 ? -20 : s.w + 20,
    q = upTo(0.2, 0.95, t),
    dir = from < 0 ? -1 : 1,
    x = lerp(from, a.x + dir * a.high * 0.5, q),
    y = a.y - a.high * 0.45 - Math.sin(q * Math.PI) * a.high * 1.3;
  if (q > 0 && q < 1 && a.treat) s.put(a.treat.px, a.treat.w, a.treat.h, x - a.treat.w / 2, y - a.treat.h / 2);
  caption(s, t, a, TREAT.long);
};
const TREAT = { draw: treat, long: 4.6, eats: 0.95, sounds: [[0.2, 'whoosh']] };

/* all of them cheer */
const cheer = (s, t, a) => {
  for (const i of [0, 1]) s.confetti(t - 0.3, s.w * (i ? 0.8 : 0.2), a.y - 14, 45, i * 90, clamp(s.h / 220, 0.45, 1));
  caption(s, t, a, CHEER.long, '#ffd257');
};
const CHEER = {
  draw: cheer,
  long: 4.2,
  all: 'party',
  sounds: [
    [0.3, 'tada'],
    [0.8, 'crowd'],
  ],
};
/* the name and what it was about, in one line, or in two when that doesn't fit */
function caption(s, t, a, long, c = '#ffffff') {
  const q = out(upTo(0.2, 0.5, t)) - upTo(long - 0.3, long, t);
  if (q <= 0) return;
  const one = [a.name, a.line].filter(Boolean).join(' '),
    room = a.y - a.high - 4,
    k = size(s, one, room * 0.45, 3),
    lines = s.wide(one, k) <= s.w * 0.96 ? [one] : [a.name, a.line],
    top = Math.max(2, a.y - a.high - 10 - lines.length * k * 13);
  lines.forEach((x, i) => {
    const kk = s.fits(x, s.w * 0.96, k * 10, k);
    s.text(x, about(s, a.x, s.wide(x, kk)), top + i * k * 13 + (1 - q) * 12, {
      k: kk,
      c: i ? '#ffffff' : c,
      edge: DARK,
      thick: Math.min(2, kk),
    });
  });
}
export const SMALL = { hello: HELLO, balloon: BALLOON, ride: RIDE, treat: TREAT, cheer: CHEER };
