/* The big act each of them has: fn(s, t, { who, name, line }) draws the moment t (in seconds) on a stage of any size, on
   nothing, since the stream lies behind it. `long` is how long it takes, `sounds` what is heard and when. The one who acts
   is drawn here, larger than life, and is gone from the ground meanwhile */
import { bounce, clamp, ease, ink, lerp, luck, mix, out, shine, upTo } from './stage.js';

const DARK = '#1c1730';
/* what all of them need to know: how large the letters, the one who acts and the line below are */
const plan = (s, { name, line }, { wide = 0.86, high = 0.34, big = 1 } = {}) => {
  const k = s.fits(name, s.w * wide, s.h * high),
    small = line ? s.fits(line, s.w * 0.94, Math.min(k * 5, s.h * 0.12), 3) : 0;
  return { k, small, u: clamp(Math.round((s.h / 90) * big), 1, 5), mid: s.w / 2, ms: s.h / 270 };
};
const under = (s, p, line, y, edge) => line && s.text(line, p.mid, y, { k: p.small, edge, thick: Math.max(1, p.small) });

/* ---- Moby: the sea rises, and he leaps over the name ---- */
const sea = (s, t, a) => {
  const p = plan(s, a, { high: 0.3 }),
    { w, h } = s,
    deep = t < 3.8 ? ease(upTo(0, 1.1, t)) : 1 - ease(upTo(3.8, 4.8, t)),
    top = h - deep * h * 0.6,
    level = x => top + (Math.sin(x / (26 * p.ms + 6) + t * 5) * 5 + Math.sin(x / 11 - t * 7) * 2) * p.ms;
  const q = upTo(1, 2.8, t);
  if (q > 0 && q < 1)
    s.pet(a.who, 'fall', t, lerp(-w * 0.18, w * 1.18, q), top + h * 0.3 - Math.sin(q * Math.PI) * h * 0.52, {
      s: p.u,
      dir: 1,
      turn: -Math.cos(q * Math.PI) * 0.75,
    });
  for (let i = 0; i < 130; i++) {
    const back = i > 64,
      ago = t - (back ? 2.45 : 1.15) - luck(i) * 0.15;
    if (ago < 0 || ago > 1.6) continue;
    const an = -Math.PI * (0.15 + 0.7 * luck(i + 7)),
      v = (110 + 190 * luck(i + 3)) * p.ms;
    s.disc(
      w * (back ? 0.87 : 0.14) + Math.cos(an) * v * ago * 0.8,
      top + Math.sin(an) * v * ago + 190 * p.ms * ago * ago,
      (1 + 3 * luck(i + 11)) * Math.max(0.5, p.ms),
      i % 3 ? '#bfe6ff' : '#ffffff',
    );
  }
  if (t > 1.7)
    s.text(a.name, p.mid, top - p.k * 9 + lerp(h * 0.5, 0, out(upTo(1.7, 2.4, t))) + ease(upTo(4, 4.8, t)) * p.k * 14, {
      k: p.k,
      c: shine('#ffffff', '#c9ecff'),
      edge: '#1b3fae',
      at: i => [0, Math.sin(t * 5 + i * 1.1) * p.k * 0.7],
    });
  if (deep <= 0) return;
  for (let x = 0; x < w; x++) {
    const y = Math.round(level(x));
    s.rect(x, y, 1, 3 * p.ms + 1, '#ffffff');
    s.rect(x, y + 3 * p.ms + 1, 1, 3, '#a9dcff');
    s.rect(x, y + 3 * p.ms + 4, 1, 34 * p.ms, '#3f7df0', 0.86);
    s.rect(x, y + 3 * p.ms + 4 + Math.round(34 * p.ms), 1, h, '#2f5fd8', 0.88);
  }
  for (let i = 0; i < 22; i++)
    s.disc(luck(i) * w, h - ((t * 40 + luck(i + 4) * 160) % (h * 0.52)) * deep, 1 + luck(i + 8) * 2 * p.ms, '#a9dcff');
  if (t > 1.9) under(s, p, a.line, top + 20 * p.ms + 5, '#1b3fae');
};

/* ---- Gus: he drags a wall in over the stream, and there it is ---- */
const wall = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { wide: 0.66, high: 0.34, big: 0.75 }),
    far = w * 0.84,
    has = t < 3 ? ease(upTo(0.8, 1.9, t)) * far : lerp(far, 0, bounce(upTo(4.1, 4.8, t))),
    edge = y =>
      Math.round(w - has + (t < 3 ? Math.sin(y / (40 * p.ms)) * 9 * p.ms * upTo(0.8, 1.2, t) : 0) - ((h - y) / h) * has * 0.1),
    mid = w * 0.6,
    ground = h - 3;
  if (has > 0) {
    const [bw, bh] = [Math.max(10, Math.round(32 * p.ms)), Math.max(5, Math.round(14 * p.ms))];
    for (let y = 0; y < h; y++) {
      const e = edge(y),
        r = Math.floor(y / bh),
        shift = (r % 2) * (bw >> 1),
        lit = t > 1.7 ? (y + h * 0.07) * 0.95 : 0;
      for (let x = Math.max(0, e); x < w; x++) {
        const joint = (x + shift) % bw < 1 || y % bh < 1,
          c = joint ? '#2a1c2e' : luck(r * 31 + Math.floor((x + shift) / bw)) > 0.5 ? '#4b3148' : '#543850';
        s.px[y * w + x] = Math.abs(x - mid) < lit ? mix(c, '#ffd9a0', 0.3) : ink(c);
      }
      s.rect(e - 4, y, 4, 1, '#fff4dc');
    }
    const y = h * 0.16,
      half = Math.min(w * 0.36, s.wide(a.name, p.k) / 2 + 12 * p.ms),
      seen = (x, at) => x > edge(at) + 4,
      n = Math.max(6, Math.round(half / (8 * p.ms)));
    s.text(a.name, mid, y, {
      k: p.k,
      c: shine('#fff3b8', '#ffd257'),
      edge: '#7a3a12',
      at: i => (seen(s.spread(a.name, mid, p.k)[i].x, y) ? [0, 0] : null),
    });
    for (let i = 0; i <= n; i++)
      for (const at of [y - 11 * p.ms - 2, y + p.k * 10 + 10 * p.ms + 2]) {
        const x = mid - half + (i * 2 * half) / n;
        if (seen(x, at)) s.disc(x, at, Math.max(1, 3 * p.ms), (i + Math.floor(t * 8)) % 3 ? '#fff3b8' : '#e0803a');
      }
    if (has > w * 0.75) under(s, p, a.line, y + p.k * 10 + 20 * p.ms + 5, '#2a1c2e');
  }
  const o = { s: p.u, dir: -1 };
  if (t < 0.8) s.pet(a.who, 'walk', t, lerp(w * 1.12, w - 8 * p.ms, t / 0.8), ground, { ...o, rate: 1.6 });
  else if (t < 1.95) s.pet(a.who, 'walk', t, w - has - 6 * p.ms, ground, { ...o, rate: 2 });
  else if (t < 4.1) s.pet(a.who, t < 3 ? 'proud' : 'honk', t - (t < 3 ? 1.95 : 3), w * 0.16, ground, { s: p.u, dir: 1 });
  else s.pet(a.who, 'flee', t, w * 0.16 - (t - 4.1) * w * 0.55, ground, { ...o, rate: 1.5 });
};

/* ---- Nimbo: a storm that writes with lightning ---- */
const storm = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { high: 0.36, big: 0.7 }),
    d = t < 4.6 ? upTo(0, 0.5, t) : 1 - upTo(4.6, 5.2, t);
  if (d <= 0) return;
  s.fill('#0e1030', 0.72 * d);
  const step = 70 * p.ms;
  for (let i = 0; i < w / step + 2; i++) {
    const x = ((i * step + t * 14) % (w + 2 * step)) - step,
      y = lerp(-50, 4, d) * p.ms;
    for (const [q, z, r] of [[0, 0, 26], [26, 6, 20], [-24, 5, 19]]) s.disc(x + q * p.ms, y + z * p.ms, r * p.ms, '#3a3f78'); // prettier-ignore
    s.disc(x - 4 * p.ms, y - 6 * p.ms, 18 * p.ms, '#565ca0');
  }
  const up = p.u * a.who.pack.body.h,
    feet = lerp(-20, Math.max(up + 6 * p.ms, h * 0.3), out(upTo(0.2, 0.9, t))) - (t > 4.6 ? (t - 4.6) * h : 0),
    y = Math.max(h * 0.4, h * 0.3 + 14 * p.ms),
    l = s.spread(a.name, p.mid, p.k),
    pause = Math.min(0.45, 1.5 / l.length),
    turn = Math.floor(t * 15);
  let flash = 0;
  l.forEach(({ g, x, wide }, i) => {
    const at = 1.1 + i * pause,
      ago = t - at;
    if (ago < 0) return;
    const hot = 1 - upTo(0, 0.5, ago),
      mid = x + wide / 2 - p.k;
    if (t < 4.6)
      s.glyph(
        g,
        x,
        y,
        p.k,
        hot > 0.5 ? '#ffffff' : shine('#fff7a8', '#ffcf3d'),
        hot > 0.3 ? '#8fd0ff' : '#7a3a12',
        p.k > 2 ? 3 : p.k,
      );
    if (ago < Math.min(0.22, pause)) {
      /* the whole picture lights up twice a second at most: more can harm somebody who watches */
      const half = q => Math.floor((1.1 + q * pause) / 0.55);
      if (!i || half(i) > half(i - 1)) flash = 1;
      let [u, v] = [mid + (p.mid - mid) * 0.25, h * 0.05];
      const n = 8,
        [u0, v0] = [u, v];
      for (let j = 1; j <= n; j++) {
        const z = [lerp(u0, mid, j / n) + (luck(j + i * 9 + turn) - 0.5) * 30 * p.ms * (j < n), lerp(v0, y + p.k * 2, j / n)];
        s.line(u, v, ...z, Math.max(3, 7 * p.ms), '#8fd0ff');
        s.line(u, v, ...z, Math.max(1, 3 * p.ms), '#ffffff');
        [u, v] = z;
      }
    }
    if (ago < 0.7)
      for (let j = 0; j < 12; j++) {
        const an = luck(j + i * 20) * 6.28;
        s.rect(
          mid + Math.cos(an) * ago * 130 * p.ms,
          y + p.k * 5 + Math.sin(an) * ago * 90 * p.ms + 60 * ago * ago,
          2,
          2,
          '#fff7a8',
        );
      }
  });
  const struck = t > 1.1 + pause * l.length;
  s.pet(a.who, struck ? 'dance' : 'thunder', t, p.mid, feet, { s: p.u });
  if (struck) {
    const t0 = 1.1 + pause * l.length;
    for (let i = 0; i < 40 + w / 8; i++) {
      const ago = t - t0 - luck(i) * 1.5;
      if (ago < 0) continue;
      const floor = h - (8 + luck(i + 3) * 18) * p.ms,
        fell = (-10 + ago * ago * 230 + 40 * ago) * p.ms,
        lies = fell > floor,
        gone = t > 4.7 ? (t - 4.7) ** 2 * 400 : 0;
      s.coin(
        luck(i + 20) * w,
        lies ? floor - Math.abs(Math.sin(ago * 6)) * 22 * p.ms * Math.exp(-ago * 2.2) + gone : fell,
        Math.max(2, 7 * p.ms),
        lies ? 1 : Math.abs(Math.cos(t * 7 + i)),
      );
    }
    if (t < 4.6) under(s, p, a.line, y + p.k * 11 + 6 * p.ms + 2, '#0e1030');
  }
  if (flash) s.fill('#ffffff', 0.18);
};

/* ---- Rollo: every flick of his tongue is a splash of paint ---- */
const PAINT = ['#ff5f8f', '#ffb52e', '#6ee080', '#45c8ff', '#a77bff'];
const paint = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { high: 0.36, wide: 0.8, big: 0.9 }),
    off = t > 4.6 ? ease(upTo(4.6, 5.2, t)) : 0,
    x = lerp(-w * 0.2, w * 0.13, out(upTo(0, 0.7, t))) - off * w * 0.4,
    ground = h - 3,
    y = h * 0.2 - off * h,
    l = s.spread(a.name, p.mid + w * 0.05, p.k),
    pause = Math.min(0.42, 1.9 / l.length),
    mouth = [x + 27 * p.u, ground - 13 * p.u];
  const c = i => PAINT[i % PAINT.length];
  let shot = null;
  /* the splashes first, so that they lie behind all letters */
  l.forEach(({ x: gx, wide }, i) => {
    const ago = t - 0.9 - i * pause - 0.1;
    if (ago < 0) return;
    const [mx, my] = [gx + wide / 2 - p.k, y + p.k * 5],
      r = p.k * 7 * out(Math.min(1, ago * 5));
    for (let j = 0; j < 9; j++) {
      const an = luck(i * 13 + j) * 6.28,
        z = r * (0.5 + 0.6 * luck(i * 7 + j));
      s.disc(mx + Math.cos(an) * z, my + Math.sin(an) * z * 0.9, r * (0.16 + 0.3 * luck(i + j * 3)), c(i));
    }
    s.disc(mx, my, r * 0.85, c(i));
    /* it runs down */
    for (let j = 0; j < 3; j++) {
      const z = mx + (luck(i * 3 + j) - 0.5) * r * 1.4,
        long = Math.min(1, ago * 0.7) * h * (0.12 + 0.16 * luck(i + j * 5));
      s.rect(z - p.k / 2, my + r * 0.4, p.k, long + r * 0.4, c(i));
      s.disc(z, my + r * 0.8 + long, p.k * 0.8, c(i));
    }
  });
  l.forEach(({ g, x: gx, wide }, i) => {
    const ago = t - 0.9 - i * pause;
    if (t < 0.5) return;
    if (ago > 0.1)
      s.glyph(g, gx, y - Math.max(0, 1 - ago * 3) * p.k * 2, p.k, shine('#ffffff', '#fff1d6'), DARK, p.k > 2 ? 3 : p.k);
    else s.glyph(g, gx, y, p.k, DARK, '#ffffff', 1);
    if (ago > 0 && ago < Math.min(pause, 0.3))
      shot = [gx + wide / 2, y + p.k * 5, Math.sin((ago / Math.min(pause, 0.3)) * Math.PI)];
  });
  const done = t > 0.9 + pause * l.length + 0.2;
  s.pet(a.who, t < 0.7 || off ? 'walk' : done ? 'done-cheer' : 'lick-out', t, x, ground, {
    s: p.u,
    dir: off ? -1 : 1,
    rate: off ? 2 : 1,
  });
  if (shot) {
    const [u, v] = [lerp(mouth[0], shot[0], shot[2]), lerp(mouth[1], shot[1], shot[2])];
    s.line(...mouth, u, v, 3 * p.u, '#a3324f');
    s.line(...mouth, u, v, 2 * p.u, '#ff7a94');
    s.disc(u, v, 3 * p.u, '#a3324f');
    s.disc(u, v, 2.4 * p.u, '#ff7a94');
  }
  if (done && !off)
    under(s, { ...p, mid: w * 0.6, small: s.fits(a.line || ' ', w * 0.74, h * 0.12, p.small) }, a.line, h * 0.86, DARK);
};

/* ---- Bruno: a whole caravan of him brings the letters ---- */
const caravan = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { high: 0.3, wide: 0.8, big: 0.8 }),
    wide = s.wide(a.name, p.k),
    each = 60 * p.u,
    n = clamp(Math.ceil((wide + 8) / each), 1, 8),
    span = Math.max(wide + 12 * p.u, n * each),
    go = t < 2 ? out(upTo(0, 2, t)) - 1 : t > 3.9 ? ease(upTo(3.9, 5.4, t)) : 0,
    mid = p.mid + go * (w + span) * 0.62,
    ground = h - 3,
    moves = go !== 0,
    step = i => (moves ? Math.abs(Math.sin(t * 8 + i)) * 1.5 * p.u : 0),
    top = ground - (a.who.pack.body.h + 3) * p.u;
  for (let i = 0; i < n; i++) {
    const x = mid + (i - (n - 1) / 2) * (span / n);
    s.pet(a.who, moves ? 'walk' : 'cheer', t + i * 0.23, x, ground, { s: p.u, dir: 1, rate: 1.4 });
  }
  for (let i = 0; i < 4; i++)
    s.kid(a.who.pack, i, moves ? 'walking' : 'happy', t + i * 0.2, mid - span / 2 - (22 + i * 24) * p.u, ground, {
      dir: 1,
      s: p.u,
    });
  /* a long board on their backs, and the letters stand on it */
  const board = top + step(0);
  s.rect(mid - span / 2, board, span, 5 * p.u, DARK);
  s.rect(mid - span / 2 + p.u, board + p.u, span - 2 * p.u, 3 * p.u, '#c98f4e');
  s.rect(mid - span / 2 + p.u, board + p.u, span - 2 * p.u, p.u, '#e0ad6c');
  s.text(a.name, mid, board - p.k * 10, {
    k: p.k,
    c: shine('#fff3b8', '#ffc93d'),
    edge: '#7a3a12',
    at: i => [
      0,
      moves ? -Math.abs(Math.sin(t * 8 + i * 0.8)) * p.k * 0.5 : -Math.max(0, Math.sin((t - 2) * 6 - i * 0.7)) * p.k * 2.5,
    ],
  });
  if (!moves) {
    s.confetti(t - 2.1, w * 0.12, h * 0.8, 50, 3, p.ms);
    s.confetti(t - 2.1, w * 0.88, h * 0.8, 50, 90, p.ms);
    under(s, p, a.line, Math.max(3, board - p.k * 13 - p.small * 14), '#7a3a12');
  }
};

/* ---- Brick: the name falls into place, brick by brick, until he stamps ---- */
const CLAY = ['#e08a6a', '#d9795a', '#cf6d4f', '#e59a7c'];
const bricks = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { high: 0.42, wide: 0.88, big: 0.8 }),
    y0 = h * 0.14,
    bang = 4,
    all = [];
  for (const { g, x } of s.spread(a.name, p.mid, p.k))
    g.rows.forEach((r, j) => {
      for (let i = 0; i < r.length; i++) if (r[i] === '#') all.push([x + i * p.k, y0 + (j + g.top) * p.k, j + g.top]);
    });
  const low = Math.max(9, ...all.map(b => b[2])),
    cells = all.map(([x, y, j], i) => {
      const at = 0.35 + (low - j) * 0.17 + luck(i) * 0.16,
        q = upTo(at, at + 0.32, t);
      if (t < at) return null;
      if (t < bang) return [x, lerp(-p.k * 4, y, q * q), i, t - at - 0.32];
      const ago = t - bang - luck(i + 5) * 0.08,
        an = Math.atan2(y - h, x - p.mid);
      if (ago < 0) return [x, y, i, 1];
      return [x + Math.cos(an) * ago * w * 0.5 * (0.5 + luck(i)), y - ago * h * (0.5 + luck(i + 2)) + 1.9 * h * ago * ago, i, 1];
    }).filter(Boolean); // prettier-ignore
  const k = p.k;
  for (const [x, y] of cells) s.rect(x - 2, y - 2, k + 4, k + 4, '#3a1c1c');
  for (const [x, y, i, ago] of cells) {
    s.rect(x, y, k, k, ago < 0.12 && ago >= 0 ? '#ffe9d8' : CLAY[Math.floor(luck(i) * 4)]);
    if (k < 4) continue;
    s.rect(x, y, k, 1, '#f6bfa6');
    s.rect(x, y + k - 1, k, 1, '#a65238');
    s.rect(x + k - 1, y, 1, k, '#a65238');
  }
  if (t > 2.5 && t < bang) under(s, p, a.line, y0 + (low + 1) * k + 8 * p.ms + 2, '#3a1c1c');
  const x = lerp(w * 1.15, w * 0.8, out(upTo(0, 0.6, t))) + (t > 4.9 ? (t - 4.9) * w * 0.6 : 0),
    jump = upTo(bang - 0.5, bang, t),
    air = jump < 1 ? 4 * jump * (1 - jump) * h * 0.22 : 0;
  s.pet(a.who, t < 0.6 || t > 4.9 ? 'walk' : air ? 'jump' : t > bang ? 'proud' : 'hammer', t, x, h - 3 - air, {
    s: p.u,
    dir: t > 4.9 ? 1 : -1,
    rate: 1.5,
  });
  const dust = t - bang;
  if (dust > 0 && dust < 0.7)
    for (let i = 0; i < 16; i++) {
      const d = (i % 2 ? 1 : -1) * (16 + dust * (60 + 90 * luck(i))) * p.u;
      s.disc(x + d, h - 4 - luck(i + 4) * 12 * p.u * dust, (5 - dust * 6) * p.u, '#e9d8cc', 1 - dust);
    }
};

/* ---- Nook: he opens a terminal as large as the stream ---- */
const SCREEN = '#0b1512',
  GREEN = '#5ef2a0';
const terminal = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { high: 0.34, wide: 0.82, big: 0.8 }),
    opens = out(upTo(0, 0.25, t)),
    wide = t < 0.25 ? opens : 1 - upTo(5, 5.15, t),
    high = t < 0.5 ? 0.02 + 0.98 * out(upTo(0.2, 0.5, t)) : 1 - 0.98 * ease(upTo(4.7, 5, t)),
    [ww, hh] = [w * 0.94 * wide, h * 0.92 * high],
    [x0, y0] = [(w - ww) / 2, (h - hh) / 2];
  if (ww < 1) return;
  s.rect(x0 - 3, y0 - 3, ww + 6, hh + 6, '#17132b');
  s.rect(x0, y0, ww, hh, high < 0.3 ? '#d8ffe9' : SCREEN);
  if (high < 0.95) return;
  const bar = Math.max(8, Math.round(14 * p.ms));
  s.rect(x0, y0, ww, bar, '#22332d');
  ['#ff6b6b', '#ffd257', '#6ee080'].forEach((c, i) => s.disc(x0 + bar * (0.6 + i * 0.75), y0 + bar / 2, bar * 0.2, c));
  /* he types, and then it is written out line by line */
  const small = Math.max(1, Math.min(p.small || 1, Math.round(2 * p.ms))),
    asks = `> welcome ${a.name.toLowerCase()}`,
    room = s.wide(asks, small) < ww * 0.92,
    said = [...(room ? asks : '> welcome')].slice(0, Math.floor(upTo(0.6, 1.5, t) * asks.length)).join(''),
    left = x0 + 10 * p.ms + 3,
    y = y0 + bar + 7 * p.ms + 2,
    write = (text, x, at, k, c) => s.text(text, x + s.wide(text, k) / 2, at, { k, c });
  write(said, left, y, small, GREEN);
  if (t < 1.6 && Math.floor(t * 6) % 2) s.rect(left + s.wide(said, small) + small, y, small * 5, small * 10, GREEN);
  const n = t - 1.65,
    top = y + small * 13 + h * 0.06;
  if (n > 0) {
    const rows = n * 22;
    for (const { g, x } of s.spread(a.name, p.mid, p.k))
      g.rows.forEach((r, j) => {
        if (j + g.top > rows) return;
        const fresh = rows - j - g.top < 2;
        for (let i = 0; i < r.length; i++)
          if (r[i] === '#') {
            const c = fresh ? '#eafff3' : j + g.top < 4 ? '#a8ffcf' : GREEN;
            s.rect(x + i * p.k, top + (j + g.top) * p.k, p.k - (p.k > 3), p.k - (p.k > 3), c);
          }
      });
  }
  if (n > 0.7) {
    const line = a.line || '';
    if (line)
      under(
        s,
        { ...p, mid: w * 0.42, small: s.fits(line, w * 0.6, h * 0.12, p.small) },
        [...line].slice(0, Math.floor((n - 0.7) * 40)).join(''),
        top + p.k * 11 + 8 * p.ms,
        SCREEN,
      );
    /* a bar that fills up */
    const full = upTo(0.9, 2.2, n),
      by = y0 + hh - 16 * p.ms - 3;
    s.rect(left, by, w * 0.42, 7 * p.ms + 1, '#22332d');
    s.rect(left, by, w * 0.42 * full, 7 * p.ms + 1, GREEN);
  }
  for (let j = Math.round(y0 + bar); j < y0 + hh; j += 3) s.rect(x0, j, ww, 1, '#000000', 0.16);
  s.pet(a.who, n > 1.6 ? 'rave' : n > 0 ? 'proud' : 'types', t, x0 + ww - 34 * p.u, y0 + hh - 2, { s: p.u });
};

/* ---- Salty: the ground breaks open, and the name rises out of the lava ---- */
const lava = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { high: 0.36, big: 0.75 }),
    d = t < 4.6 ? ease(upTo(0.5, 1.3, t)) : 1 - ease(upTo(4.6, 5.3, t)),
    top = h - d * h * 0.24,
    glow = 0.5 + 0.5 * Math.sin(t * 4);
  if (d > 0) {
    s.fill('#1a0708', 0.55 * d);
    for (let j = 0; j < 5; j++) s.rect(0, top - (j + 1) * h * 0.05, w, h * 0.05, '#ff6a1f', (0.3 - j * 0.055) * d);
  }
  /* the letters come up glowing and cool down to stone */
  const l = s.spread(a.name, p.mid, p.k),
    y = h * 0.24;
  l.forEach(({ g, x }, i) => {
    const at = 1.2 + (Math.abs(i - (l.length - 1) / 2) / l.length) * 1,
      q = out(upTo(at, at + 0.8, t)),
      cool = upTo(at + 0.7, at + 1.6, t);
    if (!q) return;
    const sinks = ease(upTo(4.4, 5, t)),
      ly = lerp(h + p.k * 3, y, q) + sinks * h + Math.sin(t * 3 + i) * p.k * 0.25;
    s.glyph(
      g,
      x,
      ly,
      p.k,
      j => mix(j < 4 ? '#fff3b0' : j < 7 ? '#ffc23d' : '#ff7a26', j < 4 ? '#8b8398' : j < 7 ? '#6a6278' : '#4f485c', cool * 0.9),
      mix('#ffef9e', glow > 0.5 ? '#ff8a2a' : '#f0641c', cool),
      p.k > 2 ? 3 : p.k,
    );
    /* cracks that still glow */
    if (cool > 0.2)
      g.rows.forEach((r, j) => {
        for (let c = 0; c < r.length; c++)
          if (r[c] === '#' && luck(i * 50 + j * 9 + c) > 0.86) s.rect(x + c * p.k, ly + (j + g.top) * p.k, p.k, Math.max(1, p.k / 3), glow > 0.4 ? '#ffb03a' : '#ff7a26');
      }); // prettier-ignore
  });
  if (d > 0) {
    for (let x = 0; x < w; x++) {
      const e = top + (Math.sin(x / 17 + t * 2.4) * 2.5 + Math.sin(x / 7 - t * 3) * 1.2) * Math.max(0.6, p.ms);
      s.rect(x, e, 1, 3 * p.ms + 1, '#fff0a0');
      s.rect(x, e + 3 * p.ms + 1, 1, 7 * p.ms + 1, '#ffb52e');
      s.rect(x, e + 10 * p.ms + 2, 1, 16 * p.ms, '#ff7a26');
      s.rect(x, e + 26 * p.ms + 2, 1, h, '#d8431a');
    }
    for (let i = 0; i < 14; i++) {
      const x = ((luck(i) * w + t * 9) % (w + 60)) - 30;
      s.disc(x, top + (18 + luck(i + 3) * 30) * p.ms, (3 + 4 * luck(i + 6)) * p.ms, '#a82c12', 1, 2.4);
    }
    for (let i = 0; i < 60; i++) {
      const q = (t * (0.35 + 0.4 * luck(i)) + luck(i + 9)) % 1;
      s.rect(luck(i + 2) * w + Math.sin(t * 3 + i) * 5, top - q * h * 0.8, 2, 2, q < 0.4 ? '#ffe08a' : '#ff8a3a', d * (1 - q));
    }
  }
  const x = w * 0.12;
  /* the rock he stands on */
  if (d > 0)
    for (let j = 0; j < 12 * p.u; j++)
      s.rect(x - 24 * p.u - j * 0.6, top - 5 * p.u + j, 48 * p.u + j * 1.2, 1, j < p.u ? '#7b7389' : '#3a3344');
  s.pet(
    a.who,
    t < 0.5 ? 'slam' : 'cast',
    t,
    x,
    (d > 0 ? top - 5 * p.u : h) + (t > 5 ? (t - 5) * h * 2 : 0) + (t < 0.4 ? (0.4 - t) * h : 0),
    { s: p.u, dir: 1 },
  );
  if (t > 2.3 && t < 4.4) under(s, p, a.line, y + p.k * 13 + 4 * p.ms, '#1a0708');
};

/* ---- everybody else, your own mascots too: fireworks that come down as the name ---- */
const fireworks = (s, t, a) => {
  const { w, h } = s,
    p = plan(s, a, { high: 0.36, big: 0.6 }),
    d = t < 4.7 ? upTo(0, 0.4, t) : 1 - upTo(4.7, 5.3, t),
    y0 = h * 0.16;
  s.fill('#0d0b26', 0.6 * d);
  const l = s.spread(a.name, p.mid, p.k);
  l.forEach(({ g, x, wide }, i) => {
    const at = 0.9 + (i / l.length) * 1.1,
      ago = t - at,
      c = PAINT[i % PAINT.length],
      mx = x + wide / 2,
      my = y0 + p.k * 5;
    if (ago < 0) {
      const q = upTo(at - 0.7, at, t);
      if (q > 0)
        for (let j = 0; j < 5; j++)
          s.rect(mx - 1, lerp(h, my, out(q)) + j * 5 * p.ms, 3, 3, j ? '#ffb52e' : '#ffffff', 1 - j * 0.18);
      return;
    }
    if (ago < 0.9)
      for (let j = 0; j < 26; j++) {
        const an = (j / 26) * 6.28,
          r = out(ago / 0.9) * h * 0.24 * (j % 2 ? 1 : 0.65);
        s.rect(mx + Math.cos(an) * r, my + Math.sin(an) * r + ago * ago * 14, 2, 2, ago < 0.15 ? '#ffffff' : c, 1 - ago / 0.9);
      }
    /* the sparks gather to the letter */
    const q = ease(upTo(0.1, 0.8, ago)),
      away = t > 4.4 ? (t - 4.4) ** 2 * h : 0;
    if (q >= 1 && !away) s.glyph(g, x, y0, p.k, c, DARK, p.k > 2 ? 3 : p.k);
    g.rows.forEach((r, row) => {
      for (let j = 0; j < r.length; j++) {
        if (r[j] !== '#') continue;
        const n = i * 200 + row * 14 + j,
          an = luck(n) * 6.28,
          far = (1 - q) * h * 0.2 * (0.4 + luck(n + 1)),
          size = Math.max(1, Math.round(p.k * (0.4 + 0.6 * q)));
        s.rect(
          x + j * p.k + Math.cos(an) * (far + away * 0.3),
          y0 + (row + g.top) * p.k + Math.sin(an) * far + away * (0.4 + luck(n + 2)),
          size,
          size,
          luck(n + Math.floor(t * 10)) > 0.93 || q < 0.4 ? '#ffffff' : row + g.top < 4 ? mix(c, '#ffffff', 0.45) : c,
        );
      }
    });
  });
  s.pet(a.who, t > 0.5 && t < 4.8 ? 'party' : 'idle', t, p.mid, h - 3 + (1 - d) * h * 0.5, { s: p.u });
  if (t > 2.3 && t < 4.5) under(s, p, a.line, y0 + p.k * 12 + 6 * p.ms, DARK);
};

export const ACTS = {
  moby: { draw: sea, long: 4.9, sounds: [[0, 'waves'], [1.1, 'splash'], [1.7, 'tada'], [2.5, 'splash']] },
  gus: { draw: wall, long: 5, sounds: [[0.8, 'strain'], [2, 'fanfare'], [4.1, 'whoosh'], [4.4, 'thump']] },
  nimbo: { draw: storm, long: 5.2, sounds: [[0.1, 'wind'], [1.1, 'boom'], [2, 'crack'], [2.7, 'coin'], [3.1, 'coin'], [3.5, 'coin']] },
  rollo: { draw: paint, long: 5.2, sounds: [[0.9, 'slide'], [1.1, 'splash'], [1.6, 'splash'], [2.2, 'splash'], [3, 'tada']] },
  bruno: { draw: caravan, long: 5.4, sounds: [[0.1, 'patter'], [0.8, 'patter'], [2.1, 'fanfare'], [4, 'patter']] },
  brick: { draw: bricks, long: 5.4, sounds: [[0.6, 'thump'], [1, 'thump'], [1.4, 'thump'], [1.8, 'thump'], [2.4, 'tada'], [4, 'boom'], [4.2, 'crumble']] },
  nook: { draw: terminal, long: 5.15, sounds: [[0, 'startup'], [0.7, 'keys'], [1.1, 'keys'], [2.3, 'levelup'], [4.8, 'powerdown']] },
  cobble: { draw: lava, long: 5.4, sounds: [[0.1, 'thump'], [0.6, 'crumble'], [1.2, 'boom'], [2.2, 'magic'], [4.6, 'bubbles']] },
}; // prettier-ignore
export const OTHER = { draw: fireworks, long: 5.3, sounds: [[0.2, 'whistle'], [0.9, 'boom'], [1.3, 'crackle'], [1.7, 'boom'], [2.3, 'tada'], [2.8, 'crackle']] }; // prettier-ignore
export const actOf = id => (Object.hasOwn(ACTS, id) ? ACTS[id] : OTHER);
