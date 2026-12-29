/* Six more of the small ones, drawn over whoever it is about like the others in small.js. a.tint: which colours it is this time */
import { PAPER, bounce, clamp, ease, ink, lerp, luck, mix, out, upTo } from './stage.js';
import { LOOKS, about, lookOf, size } from './looks.js';
import { RED, ribbon, title } from './title.js';

const art = (s, rows, x, y, pal, flip) =>
  rows.forEach((r, j) =>
    [...r].forEach((c, i) => pal[c] && s.dot(Math.round(x) + (flip ? r.length - 1 - i : i), Math.round(y) + j, ink(pal[c]))),
  );
/* where the name stands when it has come: above their head, with the line below it */
const spot = (s, a, k) => {
  const low = a.line ? 21 : 0;
  return {
    x: about(s, a.x, Math.max(s.wide(a.name, k), a.line ? s.wide(a.line) + 40 : 0)),
    y: Math.max(k + 3, Math.round(a.y - a.high - 8 - low - k * 10)),
  };
};
const large = (s, a, most = 2) => size(s, a.name, Math.max(10, (a.y - a.high - 6 - (a.line ? 21 : 0)) * 0.6), most);
const count = (s, a) => Math.max(1, s.letters(a.name).length);

/* ---- a rocket bursts, and the name is in it ---- */
const burst = (s, x, y, t, r, seed, light = 1) => {
  if (t <= 0 || t > 1.7) return;
  const n = Math.round(clamp(r * 0.7, 14, 40)),
    [a, b] = PAPER[seed % 5],
    go = 1 - Math.exp(-t * 4.2),
    left = clamp((1.7 - t) / 0.8, 0, 1) * light;
  for (let i = 0; i < n; i++) {
    const w = (i / n) * 6.283 + luck(i + seed) * 0.3,
      d = r * (i % 3 ? 1 : 0.58) * (0.86 + luck(i * 3 + seed) * 0.2);
    for (let j = 0; j < 5; j++) {
      const q = Math.max(0, go - j * 0.07 * (1.2 - Math.min(1, t))),
        u = x + Math.cos(w) * d * q,
        v = y + Math.sin(w) * d * q * 0.92 + 13 * t * t;
      s.rect(
        u - 1,
        v - 1,
        j < 2 ? 3 - j : 1,
        j < 2 ? 3 - j : 1,
        j === 0 ? (t < 0.35 ? '#ffffff' : a) : j < 3 ? a : b,
        left * (1 - j * 0.14),
      );
    }
    if (t > 0.6 && i % 4 === 0)
      s.star(x + Math.cos(w) * d * go, y + Math.sin(w) * d * go + 13 * t * t, (t - 0.6 + luck(i)) % 1, a, 1);
  }
};
const ROCKETS = [
  '...w...',
  '..wrw..',
  '.wrrrw.',
  '.wrrRw.',
  '.wyyyw.',
  '.wrrRw.',
  '.wyyyw.',
  '.wrrRw.',
  '.wddDw.',
  'wrw.wrw',
  'ww...ww',
];
const rocket = (s, t, a) => {
  const k = large(s, a),
    p = spot(s, a, k),
    n = count(s, a),
    by = p.y + k * 5,
    far = clamp(s.h * 0.26, 22, 64),
    gone = upTo(ROCKET.long - 0.5, ROCKET.long, t),
    shot = (t0, x0, x, y, i) => {
      const at = z => [lerp(x0, x, z) + Math.sin(z * 9 + i) * 1.6, lerp(a.y - 6, y, out(z))],
        q = upTo(t0, t0 + 0.75, t);
      if (q <= 0 || q >= 1) return;
      const [u, v] = at(q),
        c = PAPER[(i + (a.tint || 0)) % 5];
      for (let j = 1; j < 16; j++) {
        const [e, f] = at(Math.max(0, q - j * 0.022));
        s.rect(
          e + (luck(j + Math.floor(t * 30)) - 0.5) * j * 0.4,
          f + 9,
          j < 5 ? 2 : 1,
          2,
          ['#ffffff', '#ffe08a', '#ffb03a', '#e2664a'][j >> 2],
          1 - j / 17,
        );
      }
      art(s, ROCKETS, u - 3, v - 5, { w: '#3a1030', r: c[0], R: c[1], y: '#fff3cc', d: '#c9c0da', D: '#8d86a6' });
    };
  shot(0.1, a.x + a.high * 0.7, p.x, by, 0);
  shot(0.9, a.x - a.high * 0.8, p.x - s.wide(a.name, k) * 0.42, by - 4, 1);
  shot(1.25, a.x + a.high * 0.9, p.x + s.wide(a.name, k) * 0.42, by - 7, 2);
  burst(s, p.x, by, t - 0.85, far * 1.25, (a.tint || 0) + 0);
  burst(s, p.x - s.wide(a.name, k) * 0.42, by - 4, t - 1.65, far * 0.8, (a.tint || 0) + 1);
  burst(s, p.x + s.wide(a.name, k) * 0.42, by - 7, t - 2, far * 0.8, (a.tint || 0) + 2);
  ribbon(s, a.line, p.x, p.y + k * 10 + 4, Math.min(upTo(1.5, 1.9, t), 1 - gone), RED);
  title(s, a.name, p.x, p.y, k, lookOf(a), {
    glint: upTo(2.2, 3, t),
    at: (i, r) => {
      const q = out(upTo(0.85, 1.4, t));
      return q
        ? {
            x: (p.x - r.x - r.wide / 2) * (1 - q),
            y: -Math.sin(q * Math.PI) * 16 * luck(i + 4) + gone ** 2 * 26 * (0.5 + luck(i)),
            a: Math.min(1, q * 1.6) * (1 - gone),
          }
        : null;
    },
  });
  if (t > 2.3) for (let i = 0; i < 6; i++) s.star(p.x + (luck(i + 9) - 0.5) * s.wide(a.name, k) * 1.2, p.y + (luck(i + 30) - 0.3) * k * 14, (t * 0.7 + i / 6) % 1, PAPER[i % 5][0], 2); // prettier-ignore
};
const ROCKET = {
  draw: rocket,
  long: 5,
  one: 'party',
  sounds: [
    [0.1, 'whoosh'],
    [0.85, 'pop'],
    [1.65, 'pop'],
    [2, 'pop'],
    [2.1, 'twinkle'],
  ],
}; // prettier-ignore

/* ---- a small plane pulls the name across on a long cloth ---- */
const PLANE = [
  '..............eeeeeeeeeeee........',
  '..............eWWWWWWWWWWe........',
  '..............erRrRrRrRrRe........',
  '..............eeeeeeeeeeee........',
  '................e..kkk..e.........',
  '.ee.............e.kfggk.e.........',
  'erre............e.kffmk.e...ee....',
  'errre........eeeeeeeeeeeeeeeGe....',
  'erRrreeeeeeeerWWWWWWWWWWWWrrGGe...',
  '.erRrrrrrrrrrrrrrrrrrrrrrrrrGGenn.',
  '..eRRrrrWWrrrrrrrrrrrrrrrrrRGgenn.',
  '..eeRRRRRRRRRRRRRRRRRRRRRRRRgge...',
  '....eeeeeDDDDDDDDDDDDDDDDDDDee....',
  '.........eeeeeeeeeeeeeeeeeee......',
  '............eWWWWWWWWWWe..........',
  '............eeeeeeeeeeee..........',
  '...............e.....e............',
  '..............eee...eee...........',
  '..............ebe...ebe...........',
  '..............eee...eee...........',
];
const plane = (s, t, a) => {
  const k = Math.min(large(s, { ...a, line: '' }), s.fits(a.name, s.w * 0.6, 99)),
    look = lookOf(a),
    wide = s.wide(a.name, k) + 18,
    high = k * 10 + 14,
    all = wide + 24 + 34,
    left = (a.tint || 0) % 2, // sometimes the other way
    stay = s.w / 2 + all / 2 - 17,
    x0 =
      t < 1.5
        ? lerp(-24, stay - 8, out(upTo(0, 1.5, t)))
        : t < 4.6
          ? stay - 8 + (t - 1.5) * 5
          : stay + 7.5 + ((t - 4.6) * 11) ** 2 * 0.55 * (all / 160) + (t - 4.6) * 5,
    mid = Math.max(high / 2 + 4, Math.min(a.y - a.high - 14 - high / 2, s.h * 0.34)),
    wave = u => Math.sin(u / 17 + t * 7) * lerp(1, 3.2, clamp((x0 - u) / all, 0, 1)),
    fly = Math.sin(t * 2.6) * 2.2,
    X = x => (left ? s.w - 1 - x : x), // the letters stay as they are
    end = x0 - 17 - 24, // where the cloth begins
    y = u => Math.round(mid + wave(u) + fly * clamp(1 - (x0 - u) / all, 0, 1));
  /* two lines to a bar, and the cloth on that */
  for (let i = 0; i < 24; i++) for (const d of [-1, 1]) s.rect(X(x0 - 17 - i), y(end) + d * (i / 24) * (high / 2 - 2) + (1 - i / 24) * 2, 1, 1, '#4a3a5a'); // prettier-ignore
  for (let i = 0; i <= wide; i++) {
    const u = end - i,
      w = y(u),
      top = Math.round(w - high / 2),
      cut = i > wide - 8 ? Math.round(((i - wide + 8) * high) / 30) : 0, // a swallow's tail
      light = Math.cos(u / 17 + t * 7),
      at = X(u);
    for (let j = 0; j < high; j++) {
      const m = Math.abs(j - (high - 1) / 2);
      if (cut && m < cut) continue;
      const rim = j === 0 || j === high - 1 || i === 0 || i === wide || (cut && m < cut + 1);
      s.rect(at, top + j, 1, 1, rim ? look.edge : j < 3 || j > high - 4 ? look.face[3] : mix('#ffffff', look.face[2], 0.14 + (light < -0.35) * 0.26 + (light < -0.8) * 0.14)); // prettier-ignore
    }
  }
  s.rect(X(end) - 1, y(end) - high / 2 - 2, 3, high + 4, '#2b1226');
  s.rect(X(end), y(end) - high / 2 - 1, 1, high + 2, '#e8b070');
  const cx = X(end - wide / 2 + 3);
  title(s, a.name, cx + k / 2, 0, k, { ...look, face: [look.shade, look.side], light: look.face[3], shade: look.edge, side: '#ffffff', edge: '#ffffff', bare: true }, {
    at: (_, r) => ({ y: y(X(r.x + r.wide / 2)) - k * 5 }),
  }); // prettier-ignore
  const py = mid + fly - 9,
    c = PAPER[(a.tint || 0) % 5],
    pal = { e: '#2b1226', r: c[0], R: c[1], D: mix(c[1], '#2b1226', 0.35), W: '#fff6ea', k: '#3a2430', f: '#ffd9b0', g: '#8fe8ff', m: '#d08a6a', G: '#ffe08a', n: '#8d86a6', b: '#8d86a6' }; // prettier-ignore
  art(s, PLANE, left ? s.w - 1 - x0 - 16 : x0 - 17, py, pal, left);
  /* the propeller is only a shimmer */
  const px = X(x0 + 16),
    f = Math.floor(t * 20) % 3;
  s.rect(px, py + 1, 1, 18, '#ffffff', 0.35);
  s.rect(px, py + 10 - [9, 5, 2][f], 1, [18, 10, 4][f], '#e4e0f4', 0.9);
};
const PLANES = { draw: plane, long: 6.4, all: 'hello', sounds: [[0, 'engine'], [4.7, 'whoosh']] }; // prettier-ignore

/* ---- every letter in a soap bubble of its own ---- */
const bubbles = (s, t, a) => {
  const l = s.letters(a.name),
    n = Math.max(1, l.length),
    look = lookOf(a),
    k = clamp(Math.min(Math.floor((s.w * 0.94) / (n * 9 + 9)), Math.floor((a.y - a.high) / 34)), 1, Math.max(2, Math.floor(s.h / 120))), // prettier-ignore
    r = Math.round(k * 7.6),
    step = Math.min(k * 14, (s.w * 0.94 - 2 * r) / Math.max(1, n - 1)),
    over = step < r * 1.8 ? r * 0.55 : r * 0.12, // without room for all beside each other every second one is higher
    x0 = about(s, a.x, step * (n - 1) + 2 * r) - (step * (n - 1)) / 2,
    y0 = Math.max(r + over + 3, a.y - a.high - 12 - r - over),
    pause = Math.min(0.13, 1.1 / n),
    skin = LOOKS[((a.tint || 0) + 2) % LOOKS.length].face;
  for (let i = 0; i < 9; i++) {
    const q = (t * 0.35 + luck(i)) % 1,
      m = 1 + Math.round(luck(i + 5) * 2.4);
    if (t < 0.3 || t > BUBBLES.long - 0.7) break;
    const [u, v] = [
      a.x + (luck(i + 20) - 0.5) * (step * n + 30) + Math.sin(t * 2 + i) * 4,
      a.y - a.high * 0.4 - q * (a.y - a.high * 0.4),
    ];
    s.disc(u, v, m, skin[2], 0.35 * Math.sin(q * Math.PI));
    s.rect(u - 1, v - 1, 1, 1, '#ffffff', Math.sin(q * Math.PI));
  }
  l.forEach((g, i) => {
    if (!g.w) return;
    const q = upTo(0.15 + i * pause, 1.35 + i * pause, t),
      pop = 3.7 + i * Math.min(0.09, 0.7 / n),
      z = t - pop;
    if (q <= 0) return;
    const e = ease(q),
      x = lerp(a.x + a.high * 0.3, x0 + i * step, e) + Math.sin(t * 1.9 + i * 1.7) * 1.4,
      y = lerp(a.y - a.high * 0.5, y0 + (i % 2 ? over : -over), out(q)) + Math.sin(t * 2.3 + i * 1.1) * 1.8,
      R = r * (0.25 + 0.75 * out(Math.min(1, q * 1.5))),
      wob = 1 + Math.sin(t * 5 + i) * 0.035;
    if (z < 0) {
      for (let j = -Math.ceil(R); j <= R; j++)
        for (let u = -Math.ceil(R * wob); u <= R * wob; u++) {
          const d = Math.hypot(u / (R * wob + 0.3), j / (R / wob + 0.3));
          if (d > 1) continue;
          const an = Math.atan2(j, u) + t * 0.8 + i,
            hue = PAPER[[0, 3, 2, 4][Math.floor(((an / 6.283 + 4) % 1) * 4)]][0],
            rim = 1 - d < 1.5 / R;
          s.dot(
            Math.round(x) + u,
            Math.round(y) + j,
            ink(rim ? mix(hue, '#ffffff', 0.45) : skin[1]),
            rim ? 0.95 : 0.2 + d ** 4 * 0.3,
          );
        }
    }
    const fall = Math.max(0, z);
    if (R > r * 0.6 && fall < 0.9)
      title(s, a.name, 0, 0, k, look, {
        at: (j, c) => (j === i ? { x: x - c.x - c.wide / 2 + k / 2, y: y - k * 5 + fall * fall * 60 - Math.sin(Math.min(1, fall * 3) * Math.PI) * 6, a: clamp((0.9 - fall) * 3, 0, 1) } : null), // prettier-ignore
      });
    if (z < 0) {
      const m = Math.max(1, Math.round(k * 0.8));
      s.rect(x - R * 0.55, y - R * 0.55, m * 2, m, '#ffffff', 0.95);
      s.rect(x - R * 0.68, y - R * 0.38, m, m * 2, '#ffffff', 0.95);
      s.rect(x + R * 0.5, y + R * 0.5, m, m, '#ffffff', 0.7);
    } else if (z < 0.35)
      for (let j = 0; j < 9; j++) {
        const w = j * 0.7 + i,
          d = R * (1 + z * 1.6);
        s.rect(x + Math.cos(w) * d, y + Math.sin(w) * d, 1 + (j & 1), 1 + (j & 1), j % 2 ? '#ffffff' : skin[2], 1 - z / 0.35);
      }
  });
};
const BUBBLES = {
  draw: bubbles,
  long: 5.4,
  one: 'happy',
  sounds: [
    [0.2, 'bubbles'],
    [0.9, 'bubbles'],
    [3.7, 'pop'],
    [3.9, 'pop'],
    [4.1, 'pop'],
    [4.3, 'pop'],
  ],
}; // prettier-ignore

/* ---- a present falls down, and the name springs out of it ---- */
const gift = (s, t, a) => {
  const k = large(s, a),
    p = spot(s, a, k),
    look = lookOf(a),
    bow = LOOKS[((a.tint || 0) + 3) % LOOKS.length],
    dir = a.x > s.w / 2 ? -1 : 1,
    w = 34,
    h = 24,
    x = clamp(a.x + dir * (a.high * 0.62 + 32), w / 2 + 4, s.w - w / 2 - 4),
    land = bounce(upTo(0, 0.75, t)),
    gone = upTo(GIFT.long - 0.45, GIFT.long, t),
    shake = t > 0.95 && t < 1.55 ? Math.round(Math.sin(t * 48) * 1.6) : 0,
    y = Math.round(lerp(-10, a.y, land) + gone * gone * 60),
    free = Math.max(0, t - 1.6),
    n = count(s, a),
    pause = Math.min(0.07, 0.6 / n);
  for (let j = 0; j < 4; j++) s.rect(x - w / 2 - 2 + j, a.y - 1 + j * 0.5, w + 4 - j * 2, 1, '#000000', 0.16 * land * (1 - gone));
  const box = (x0, y0, wide, high, c, open) => {
    s.rect(x0 - 1, y0 - 1, wide + 2, high + 2, '#2b1226');
    for (let i = 0; i < wide; i++) {
      const q = i / wide;
      s.rect(x0 + i, y0, 1, high, c.face[q < 0.62 ? 2 : 3]);
      if ((i + 3) % 8 < 2) for (let j = 3 + ((i >> 3) % 2) * 4; j < high - 2; j += 8) s.rect(x0 + i, y0 + j, 1, 2, c.face[1]);
    }
    s.rect(x0, y0, wide, open ? 3 : 1, open ? '#3a1530' : c.face[0]);
    s.rect(x0, y0 + high - 2, wide, 2, c.shade);
    s.rect(x0 + wide / 2 - 3, y0 + (open ? 3 : 0), 7, high - (open ? 3 : 0), bow.shade);
    s.rect(x0 + wide / 2 - 2, y0 + (open ? 3 : 0), 5, high - (open ? 3 : 0), bow.face[2]);
    s.rect(x0 + wide / 2 - 2, y0 + (open ? 3 : 0), 1, high - (open ? 3 : 0), bow.face[0]);
  };
  const lid = (cx, top) => {
    box(cx - w / 2 - 2, top, w + 4, 6, look);
    for (const d of [-1, 1])
      for (let i = 0; i < 11; i++) {
        const half = Math.round(Math.sin((i / 10) * Math.PI * 0.86 + 0.25) * 4);
        s.rect(cx + d * (i + 1), top - 5 - half, 1, half * 2 + 1, '#2b1226');
        if (half > 1)
          s.rect(cx + d * (i + 1), top - 4 - half, 1, half * 2 - 1, i > 2 && i < 7 && half > 2 ? bow.shade : bow.face[2]);
        if (half > 1) s.rect(cx + d * (i + 1), top - 4 - half, 1, 1, bow.face[0]);
      }
    s.rect(cx - 2, top - 8, 5, 6, '#2b1226');
    s.rect(cx - 1, top - 7, 3, 4, bow.face[1]);
  };
  if (free > 0 && free < 1.4)
    for (let i = 0; i < 9; i++) {
      const half = (free < 0.5 ? 1 : 1 - (free - 0.5) / 0.9) * 0.16;
      for (let j = 0; j < 40 * Math.min(1, free * 4); j++)
        s.rect(x + (i - 4) * (2 + j * 0.13), y - h - j, 2, 1, '#fff0b0', half * (1 - j / 40));
    }
  box(x - w / 2 + shake, y - h, w, h, look, free > 0);
  if (free <= 0) lid(x + shake, y - h - 4 - (shake ? Math.abs(shake) : 0));
  else {
    /* the lid flies off to the side and comes to lie on the floor */
    const q = Math.min(1, free / 0.9);
    lid(clamp(x + dir * q * 38, 24, s.w - 24), Math.min(y - 6, y - h - 4 - Math.sin(q * Math.PI) * 46 + q ** 2 * (h - 2)));
    s.confetti(free, x, y - h, 30, (a.tint || 0) * 7, clamp(s.h / 220, 0.4, 0.8));
  }
  ribbon(s, a.line, p.x, p.y + k * 10 + 4, Math.min(upTo(2.2, 2.6, t), 1 - gone), RED);
  title(s, a.name, p.x, p.y, k, look, {
    glint: upTo(3, 3.8, t),
    at: (i, r) => {
      const q = upTo(1.6 + i * pause, 2.25 + i * pause, t);
      if (!q) return null;
      const e = out(q);
      return {
        x: (x - r.x - r.wide / 2) * (1 - e),
        y: (y - h - p.y - k * 5) * (1 - e) - Math.sin(q * Math.PI) * 18 - (q === 1 ? Math.max(0, Math.sin(t * 5 - i * 0.6)) * k : 0) - gone * 12, // prettier-ignore
        a: 1 - gone,
      };
    },
  });
};
const GIFT = {
  draw: gift,
  long: 5.4,
  one: 'party',
  sounds: [
    [0.35, 'thump'],
    [1, 'rustle'],
    [1.3, 'rustle'],
    [1.6, 'pop'],
    [1.7, 'tada'],
  ],
}; // prettier-ignore

/* ---- a mirror ball comes down, and all of them dance ---- */
const LAMPS = ['#ff8fc0', '#ffe08a', '#8fe8ff', '#c0a6ff', '#a5f59a'];
const disco = (s, t, a) => {
  const k = large(s, { ...a, line: '' }),
    r = clamp(Math.round(s.h * 0.075), 9, 17),
    down = out(upTo(0, 0.8, t)) * (1 - ease(upTo(DISCO.long - 0.6, DISCO.long, t))),
    wide = s.wide(a.name, k),
    x = Math.round(about(s, a.x, wide)),
    name = Math.max(2 * r + 16, Math.min(a.y - a.high - 12 - k * 10, s.h * 0.5)),
    y = Math.round(lerp(-r - 4, Math.max(r + 5, name - r - 9), down));
  /* light that goes round slowly, on the floor and in the air */
  for (let i = 0; i < 5; i++) {
    const to = a.x + Math.sin(t * 1.1 + i * 1.26) * (wide / 2 + 40),
      c = ink(LAMPS[(i + (a.tint || 0)) % 5]);
    for (let j = 0; j < a.y - y; j += 1) {
      const q = j / (a.y - y),
        half = 1 + q * 9,
        mid = lerp(x, to, q);
      for (let u = Math.round(mid - half); u <= mid + half; u++) if (((u + y + j) & 1) === 0) s.dot(u, y + j, c, 0.3 * down * (1 - q * 0.45)); // prettier-ignore
    }
    for (let j = -2; j <= 2; j++) s.rect(to - 13 + Math.abs(j) * 3, a.y + j - 1, 26 - Math.abs(j) * 6, 1, c, 0.5 * down);
  }
  s.rect(x, 0, 1, Math.max(0, y - r), '#c9c0da');
  s.rect(x - 1, 0, 1, Math.max(0, y - r), '#2b1226');
  s.rect(x - 3, y - r - 3, 7, 4, '#2b1226');
  s.rect(x - 2, y - r - 2, 5, 2, '#ffd257');
  /* small mirrors in rows round a ball that turns */
  for (let j = -r - 1; j <= r + 1; j++)
    for (let i = -r - 1; i <= r + 1; i++) {
      const d = Math.hypot(i, j) / (r + 1.3);
      if (d > 1) continue;
      if (d > 1 - 1.1 / r) {
        s.dot(x + i, y + j, ink('#2b1226'));
        continue;
      }
      const ring = Math.sqrt(Math.max(0.02, 1 - (j / (r + 1)) ** 2)),
        row = Math.floor((Math.asin(clamp(j / (r + 1), -1, 1)) / Math.PI + 0.5) * 9),
        lon = Math.asin(clamp(i / (r + 1) / ring, -1, 1)) / Math.PI + 0.5,
        col = Math.floor(lon * 8 + t * 1.6),
        v = luck(row * 31 + col * 7),
        lit = 0.62 - (i + j * 1.4) / (r * 3.4) + (v - 0.5) * 0.5;
      s.dot(x + i, y + j, ink(v > 0.86 ? LAMPS[(col + row) % 5] : ['#4b4468', '#7d769c', '#aaa4c6', '#d6d2ea', '#ffffff'][clamp(Math.floor(lit * 5), 0, 4)])); // prettier-ignore
    }
  for (let i = 0; i < 4; i++)
    s.star(x + (luck(i) - 0.5) * r * 1.7, y + (luck(i + 7) - 0.5) * r * 1.7, (t * 0.8 + i / 4) % 1, '#ffffff', 2);
  /* what its mirrors throw about */
  for (let i = 0; i < 26; i++) {
    const w = i * 2.4 + t * 0.5,
      d = 24 + luck(i) * (wide * 0.5 + 40);
    s.rect(x + Math.cos(w) * d, y + 14 + Math.sin(w) * d * 0.45 + d * 0.4, 2, 2, LAMPS[i % 5], 0.75 * down);
  }
  title(s, a.name, x, name, k, LOOKS[0], {
    at: i => {
      const q = upTo(0.7 + i * 0.04, 1.1 + i * 0.04, t),
        gone = upTo(DISCO.long - 0.5, DISCO.long, t);
      return q
        ? {
            look: LOOKS[(i + Math.floor(t * 1.4) + (a.tint || 0)) % LOOKS.length],
            y: (1 - out(q)) * 14 - Math.abs(Math.sin(t * 5.4 + (i % 2) * 1.57)) * 2.4 * k,
            x: Math.sin(t * 2.7) * k,
            a: Math.min(q * 2, 1 - gone),
          }
        : null;
    },
  });
};
const DISCO = {
  draw: disco,
  long: 6,
  all: 'music',
  sounds: [
    [0.1, 'slide'],
    [0.9, 'twinkle'],
    [1, 'crowd'],
  ],
}; // prettier-ignore

/* ---- the name grows out of the ground, a flower for every letter ---- */
const flowers = (s, t, a) => {
  const k = large(s, { ...a, line: '' }),
    p = { ...spot(s, { ...a, line: '' }, k) },
    y = p.y - 4,
    l = s.spread(a.name, p.x, k),
    n = Math.max(1, l.length),
    pause = Math.min(0.1, 0.8 / n),
    gone = upTo(FLOWERS.long - 0.6, FLOWERS.long, t);
  const at = i => {
      const g = out(upTo(0.05 + i * pause, 1.1 + i * pause, t)) - ease(gone);
      return g;
    },
    sway = (i, q) => Math.sin(t * 2.2 + i * 0.7) * 2.2 * q;
  l.forEach((r, i) => {
    const g = at(i);
    if (g <= 0 || !r.g.w) return;
    const x = r.x + r.wide / 2 - k / 2,
      behind = Math.abs(x - a.x) < a.high * 0.42, // these grow behind its head
      foot = behind ? a.y - a.high + 2 : a.y,
      top = y + k * 10,
      deep = foot - top,
      now = deep * g;
    if (deep < 3) return;
    for (let j = 0; j < now; j++) {
      const q = j / deep,
        u = Math.round(x + sway(i, q) + Math.sin(q * 5 + i * 2) * 1.6 * (1 - q));
      s.rect(u - 1, foot - j, 3, 1, '#123822');
      s.rect(u, foot - j, 1, 1, j % 5 < 3 ? '#6fd35f' : '#3f9c4a');
    }
    for (const [q, d] of [
      [0.3, 1],
      [0.55, -1],
      [0.78, 1],
    ]) {
      // prettier-ignore
      const big = clamp((g - q) * 5, 0, 1) * (deep > 24 ? 6 : 4);
      if (big < 1) continue;
      const v = foot - deep * q,
        u = x + sway(i, q) + Math.sin(q * 5 + i * 2) * 1.6 * (1 - q),
        e = i % 2 ? -d : d;
      for (let j = 0; j <= big; j++) {
        const half = Math.sin(((j + 0.6) / (big + 1)) * Math.PI) * 1.7;
        s.rect(u + e * (j + 1), v - j * 0.6 - half - 1, 1, half * 2 + 3, '#123822');
        s.rect(u + e * (j + 1), v - j * 0.6 - half, 1, half * 2 + 1, j < 2 ? '#3f9c4a' : '#8be87a');
      }
    }
    /* petals open behind the letter */
    const open = clamp((g - 0.8) * 5, 0, 1) * (1 - gone);
    if (!open) return;
    const [cx, cy] = [x + sway(i, 1), y + k * 5],
      R = Math.min(k * 7.5, r.wide * 0.86 + 2) * open,
      c = LOOKS[(i + (a.tint || 0)) % LOOKS.length];
    for (const rim of [true, false])
      for (let j = 0; j < 7; j++) {
        const w = (j / 7) * 6.283 + i + Math.sin(t * 1.4 + i) * 0.12,
          m = R * 0.42 + (rim ? 1 : 0);
        s.disc(cx + Math.cos(w) * R * 0.66, cy + Math.sin(w) * R * 0.66, m, rim ? c.edge : j % 2 ? c.face[2] : c.face[3]);
      }
    s.disc(cx, cy, R * 0.5, c.face[1]);
  });
  title(s, a.name, p.x, y, k, { face: ['#ffffff', '#fffdf4', '#fff1d8'], light: '#ffffff', shade: '#e8c9a0', side: '#8a4a5e', edge: '#3a1030' }, {
    glint: upTo(2, 2.9, t),
    at: i => {
      const q = clamp((at(i) - 0.8) * 5, 0, 1);
      return q ? { x: sway(i, 1), y: (1 - out(q)) * 7, a: Math.min(1, q * 2) } : null;
    },
  }); // prettier-ignore
  /* butterflies that come to look */
  if (t > 1.3)
    for (let i = 0; i < 3; i++) {
      const w = t * (0.8 + i * 0.17) + i * 2.1,
        u = Math.round(p.x + Math.cos(w) * (s.wide(a.name, k) / 2 + 12)),
        v = Math.round(y + k * 4 + Math.sin(w * 1.7) * 13 - upTo(1.3, 0.8, t) * 40 - gone * 50),
        f = Math.floor(t * 9 + i) % 3,
        c = LOOKS[(i * 2 + 1 + (a.tint || 0)) % LOOKS.length].face;
      for (const d of [-1, 1]) {
        s.rect(d < 0 ? u - 3 + f : u + 1, v - 3, 3 - f, 3, c[2]);
        s.rect(d < 0 ? u - 2 + (f >> 1) : u + 1, v, 2 - (f >> 1), 2, c[3]);
      }
      s.rect(u, v - 2, 1, 5, '#2b1226');
    }
};
const FLOWERS = {
  draw: flowers,
  long: 5.6,
  one: 'happy',
  sounds: [
    [0.1, 'rustle'],
    [1, 'pop'],
    [1.2, 'pop'],
    [1.4, 'twinkle'],
  ],
}; // prettier-ignore

export const MORE = { rocket: ROCKET, plane: PLANES, bubbles: BUBBLES, gift: GIFT, disco: DISCO, flowers: FLOWERS };
