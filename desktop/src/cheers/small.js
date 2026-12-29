/* The small ones for every day: they stay where they are and do it themselves, and only what they can't do (the name, a balloon, paper
   bits) is drawn over them. draw(s, t, { name, line, x, y, high }): the feet of the one it is about, and how high they are */
import { bounce, clamp, ease, lerp, luck, out, upTo } from './stage.js';
import { LOOKS, PINK, about, caption, lookOf, size } from './looks.js';
import { MORE } from './more.js';
import { title } from './title.js';

export { LOOKS, PINK };

/* the name drops in letter by letter and dances over them */
const hello = (s, t, a) => {
  const room = a.y - a.high - 6,
    k = size(s, a.name, room * 0.6, 2),
    x = about(s, a.x, s.wide(a.name, k)),
    y = Math.max(k + 3, a.y - a.high - k * 13 - 4),
    away = ease(upTo(HELLO.long - 0.5, HELLO.long, t)),
    pause = Math.min(0.12, 0.8 / s.letters(a.name).length);
  title(s, a.name, x, y, k, lookOf(a), {
    glint: upTo(1.7, 2.5, t),
    at: i => {
      const q = upTo(0.2 + i * pause, 0.7 + i * pause, t);
      return q && away < 1
        ? {
            y: lerp(-y - k * 14, 0, bounce(q)) - Math.max(0, Math.sin(t * 5 - i * 0.7)) * 2 * k * (t > 1.4) - away * (y + k * 14),
          }
        : null;
    },
  });
  if (t > 0.8 && t < HELLO.long - 0.4)
    for (let i = 0; i < 7; i++) {
      const d = (t * 0.55 + i / 7) % 1,
        [u, v] = [a.x + (luck(i + 2) - 0.5) * a.high * 2.6 + Math.sin(d * 7 + i) * 4, a.y - a.high * 0.6 - d * a.high * 1.3];
      if (i % 3 === 2) s.star(u, v, d, '#ffe08a');
      else s.heart(u, v, i % 2 ? 0 : 1, d < 0.12 || d > 0.85 ? 0 : 1);
    }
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

/* a balloon with the name on it is blown up and flies away */
const RUBBER = [
  [['#ffe3ea', '#ff9db6', '#f8688c', '#e0446f', '#b02a55'], '#5a1030', '#8f1f4e'],
  [['#fff6d0', '#ffdc7a', '#ffbe3a', '#ee9420', '#b8651a'], '#5a2c0c', '#9a5212'],
  [['#e4f8ff', '#9fdcff', '#58b4f8', '#3488dc', '#2460a8'], '#0c2a5a', '#1d4f96'],
  [['#eaffdf', '#aaee9c', '#62cf74', '#36a860', '#237850'], '#0a3a2c', '#1c6047'],
  [['#f6ecff', '#d2b4ff', '#a980fa', '#8258de', '#5b3aac'], '#26104f', '#48309c'],
  [['#ffeedd', '#ffc096', '#ff9466', '#ea6a4a', '#b44438'], '#4c1420', '#932c40'],
]; // prettier-ignore
const balloon = (s, t, a) => {
  const [skin, rim, side] = RUBBER[(a.tint || 0) % RUBBER.length],
    k = s.wide(a.name) > 36 ? 1 : size(s, a.name, 30, 2),
    wide = s.wide(a.name, k),
    full = Math.max(18, k * 10),
    half = Math.max(full * 1.05, wide / 2 + 8),
    breath = Math.sin(upTo(0.1, 1, t) * Math.PI * 6) * 0.05 * (t < 1),
    q = Math.max(0.12, ease(upTo(0.1, 1, t)) + breath),
    up = t > 1.4 ? (t - 1.4) ** 1.7 * s.h * 0.17 : 0,
    x = about(s, a.x + Math.sin(t * 2) * 4, half * 2 + 6),
    y = Math.round(a.y - a.high - 6 - up),
    r = full * q,
    mid = y - r - 3;
  for (let j = 0; j < 30; j++) s.rect(x + Math.sin(j / 5 + t * 3) * 1.6, y + j, 1, 1, j % 7 < 5 ? '#ffffff' : '#c9c0da');
  s.ball(x, mid, r, skin, rim, half / full);
  /* its knot, and light that falls on it */
  for (let j = 0; j < 4; j++) {
    s.rect(x - 1 - j, y - 3 + j, 3 + 2 * j, 1, rim);
    if (j && j < 3) s.rect(x - j, y - 3 + j, 1 + 2 * j, 1, skin[3]);
  }
  if (q > 0.5)
    for (const [u, v, w] of [
      [-0.62, -0.5, 0.16],
      [-0.68, -0.4, 0.1],
      [-0.4, -0.68, 0.1],
    ])
      s.rect(x + u * half * q, mid + v * r, Math.max(1, w * half * q), 2, '#ffffff');
  if (q > 0.9)
    title(
      s,
      a.name,
      x + k / 2,
      mid - k * 5,
      k,
      { ...PINK, face: ['#ffffff', '#fff6da', '#ffe3a0'], side, edge: rim },
      { glint: upTo(1.2, 1.9, t) },
    );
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
const FLAGS = ['#ff5f8f', '#ffd257', '#6ee0d0', '#9b7bff', '#7be07a'];
const ride = (s, t, a) => {
  const k = size(s, a.name, (a.y - a.high) * 0.6, 2),
    q = out(upTo(0, 0.4, t)) - ease(upTo(RIDE.long - 0.4, RIDE.long, t)),
    step = Math.round(Math.abs(Math.sin(t * 8)) * 1.5),
    y = Math.round(a.y - a.high - 10 - step - (1 - q) * 60);
  if (q <= 0) return;
  const w = Math.round(Math.max(38, s.wide(a.name, k) + 16)),
    x = Math.round(a.x - w / 2);
  /* a saddle of planks with a cloth over its edge */
  s.rect(x - 1, y - 1, w + 2, 6, '#2a1420', q);
  s.rect(x, y, w, 1, '#f0c080', q);
  s.rect(x, y + 1, w, 2, '#c98f4e', q);
  s.rect(x, y + 3, w, 1, '#8f5a30', q);
  for (let i = 9; i < w - 4; i += 13) s.rect(x + i, y, 1, 4, '#8f5a30', q);
  for (let i = 0; i < w; i++) {
    const d = 3 + (4 - Math.abs((i % 10) - 4.5)) * 0.9;
    s.rect(x + i, y + 5, 1, d + 1, '#2a1420', q);
    s.rect(x + i, y + 5, 1, d, FLAGS[Math.floor(i / 10) % 5], q);
    s.rect(x + i, y + 5, 1, 1, '#1c1730', q * 0.35);
  }
  /* a pole with a small flag at both ends */
  for (const d of [0, 1]) {
    const px = d ? x + w - 3 : x + 1;
    s.rect(px - 1, y - 24, 3, 24, '#2a1420', q);
    s.rect(px, y - 23, 1, 23, '#ffd257', q);
    for (let i = 0; i < 9; i++) {
      const wave = Math.round(Math.sin(t * 9 - i * 0.6 + d) * 1.4),
        c = d ? '#6ee0d0' : '#ff5f8f';
      s.rect(d ? px + 1 + i : px - 1 - i, y - 24 + wave + i * 0.3, 1, 7 - i * 0.6, c, q);
    }
  }
  title(s, a.name, a.x + k / 2, y - k * 10 - Math.min(4, k), k, lookOf(a), {
    at: i => ({ y: -Math.abs(Math.sin(t * 8 + i * 0.8)) * k * 0.6, a: q }),
    glint: (t * 0.4) % 1.5,
  });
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
    dir = from < 0 ? -1 : 1,
    at = t0 => {
      const q = upTo(0.2, 0.95, t0);
      return [lerp(from, a.x + dir * a.high * 0.5, q), a.y - a.high * 0.45 - Math.sin(q * Math.PI) * a.high * 1.3, q];
    },
    [x, y, q] = at(t);
  if (q > 0 && q < 1 && a.treat) {
    for (let i = 1; i < 6; i++) {
      const [u, v, z] = at(t - i * 0.06);
      if (z > 0) s.star(u, v, 0.5 + i * 0.08, i % 2 ? '#ffe08a' : '#ffffff', 2);
    }
    s.put(a.treat.px, a.treat.w, a.treat.h, x - a.treat.w / 2, y - a.treat.h / 2);
  }
  if (t > 0.95 && t < 1.6) for (let i = 0; i < 8; i++) s.star(a.x + dir * a.high * 0.4 + Math.cos(i * 0.8) * (t - 0.95) * 50, a.y - a.high * 0.45 + Math.sin(i * 0.8) * (t - 0.95) * 40, (t - 0.95) / 0.65, FLAGS[i % 5], 2); // prettier-ignore
  caption(s, t, a, TREAT.long);
};
const TREAT = { draw: treat, long: 4.6, eats: 0.95, sounds: [[0.2, 'whoosh']] };

/* all of them cheer */
const cheer = (s, t, a) => {
  for (const i of [0, 1]) s.confetti(t - 0.3, s.w * (i ? 0.8 : 0.2), a.y - 14, 56, i * 90, clamp(s.h / 220, 0.45, 0.9));
  caption(s, t, a, CHEER.long);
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
export const SMALL = { hello: HELLO, balloon: BALLOON, ride: RIDE, treat: TREAT, cheer: CHEER, ...MORE };
