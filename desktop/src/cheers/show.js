/* What is the same for everybody: the show with all who are in the window, and the parachutes of those who move in */
import { bounce, clamp, ease, ink, lerp, luck, out, upTo } from './stage.js';
import { RED, ribbon, room, title } from './title.js';

const VELVET = ['#ff7a86', '#e2455a', '#bd2c48', '#8f1f3e', '#5f1430'].map(ink),
  GOLD = ['#fff6c2', '#ffd257', '#e39a2e', '#96551f'],
  DARK = '#1b0a22',
  BAYER = [0, 2, 3, 1];
/* cloth that hangs in folds from x0 to x1. The side that is pulled lies in narrower folds than the one that hangs still */
const cloth = (s, x0, x1, t, pulled) => {
  const wide = x1 - x0,
    folds = Math.max(3, Math.round(s.w / 2 / 17));
  for (let x = Math.max(0, Math.floor(x0)); x < Math.min(s.w, x1); x++) {
    const q = clamp((x - x0) / wide, 0, 1),
      a = q * folds * 6.283 + Math.sin(t * 2.2 + q * 5) * 0.35,
      light = Math.cos(a) * 0.5 + Math.cos(a * 2 + 1) * 0.16 + 0.5,
      hem = s.h - 5 + Math.round(Math.cos(a) * 2 + Math.sin(t * 3 + q * 9) * pulled);
    for (let y = 0; y < hem; y++) {
      const v = (1 - light) * 3.6 + (y < 26 ? (26 - y) / 16 : 0) + (BAYER[(y & 1) * 2 + (x & 1)] - 1.5) * 0.2;
      s.px[y * s.w + x] = VELVET[clamp(Math.round(v), 0, 4)];
    }
    const g = light > 0.7 ? 0 : light > 0.4 ? 1 : 2;
    s.rect(x, hem - 13, 1, 1, GOLD[3]);
    s.rect(x, hem - 12, 1, 4, GOLD[g]);
    s.rect(x, hem - 8, 1, 1, GOLD[3]);
    s.rect(x, hem - 3, 1, x % 2 ? 5 : 3, x % 2 ? GOLD[g] : GOLD[2]);
    s.rect(x, hem + 3, 1, s.h, '#000000', 0.25);
  }
};
/* swags along the top, with tassels where they meet */
const swags = (s, down) => {
  const n = Math.max(3, Math.round(s.w / 64)),
    wide = s.w / n,
    y0 = Math.round((down - 1) * 34);
  for (let x = 0; x < s.w; x++) {
    const q = (x / wide) % 1,
      low = y0 + 8 + Math.round(Math.sin(q * Math.PI) * 9);
    for (let y = Math.max(0, y0); y < low; y++) {
      const c = Math.abs(q - 0.5) * 2,
        z = Math.sin(((y - y0) / (low - y0)) * 11 + c * 2) * 0.5 + 0.5;
      s.dot(x, y, VELVET[clamp(Math.round((1 - z) * 2.6 + c * 1.2 + (BAYER[(y & 1) * 2 + (x & 1)] - 1.5) * 0.2), 0, 4)]);
    }
    s.rect(x, low, 1, 1, GOLD[0]);
    s.rect(x, low + 1, 1, 2, GOLD[1]);
    s.rect(x, low + 3, 1, 1 + (x % 2), GOLD[2]);
    s.rect(x, low + 5, 1, 4, DARK, 0.3);
  }
  for (let i = 0; i <= n; i++) {
    const x = Math.round(i * wide);
    s.ball(x, y0 + 10, 4, GOLD, DARK);
    for (let j = -3; j <= 3; j++) s.rect(x + j, y0 + 15, 1, 8 - Math.abs(j), j % 2 ? GOLD[1] : GOLD[2]);
    s.rect(x - 3, y0 + 14, 7, 1, DARK);
  }
};
const LAMPS = ['#ff8fc0', '#ffe08a', '#8fe8ff', '#c0a6ff'];
/* light from above that ends as a round spot on the floor */
const beam = (s, x, to, y, c) => {
  for (let j = 0; j < y; j++) {
    const k = j / y,
      half = 2 + k * 19,
      mid = lerp(x, to, k);
    for (let i = Math.floor(mid - half); i <= mid + half; i++)
      if (i >= 0 && i < s.w) s.dot(i, j, ink(c), Math.abs(i - mid) > half - 2 ? 0.1 : 0.2 - k * 0.05);
  }
  for (let j = -4; j <= 4; j++) {
    const half = Math.sqrt(1 - (j / 4.6) ** 2) * 21;
    s.rect(to - half, y + j, half * 2, 1, c, 0.32);
  }
};
const bulbs = (s, x, y, w, h, t) => {
  const n = Math.max(2, Math.round(w / 7)),
    m = Math.max(1, Math.round(h / 7)),
    lamp = (u, v, i) => {
      const on = (i + Math.floor(t * 6)) % 3 > 0;
      if (on) s.rect(Math.round(u) - 1, Math.round(v) - 1, 4, 4, '#ffb03a', 0.35);
      s.rect(Math.round(u), Math.round(v), 2, 2, on ? '#fffbe0' : '#a8622a');
    };
  for (let i = 0; i <= n; i++) {
    lamp(x + (w * i) / n, y, i);
    lamp(x + (w * i) / n, y + h, 2 * n + m - i);
  }
  for (let i = 1; i < m; i++) {
    lamp(x + w, y + (h * i) / m, n + i);
    lamp(x, y + (h * i) / m, 2 * (n + m) - i);
  }
};
const NAME = {
  face: ['#fffbe0', '#fff0a0', '#ffd257', '#ffb02e'],
  light: '#ffffff',
  shade: '#d9772f',
  side: '#b02a5e',
  edge: '#3a0a2a',
};
/* a: { name, line, cast: [{ pack, dress }] } */
const showtime = (s, t, a) => {
  const { w, h } = s,
    LAST = SHOW.long,
    shut =
      t < 1.1
        ? bounce(upTo(0.1, 0.95, t))
        : t < 1.5
          ? 1
          : t < LAST - 2.2
            ? 1 - 0.86 * ease(upTo(1.5, 2.3, t))
            : t < LAST - 1.2
              ? 0.14 + 0.86 * ease(upTo(LAST - 2.2, LAST - 1.5, t))
              : 1 - ease(upTo(LAST - 1.1, LAST - 0.1, t)),
    open = t > 1.05 && t < LAST - 1.2,
    floor = Math.round(h - Math.min(60, h * (h < 130 ? 0.3 : 0.38))),
    plays = t > 2.3;
  if (open) {
    /* rays behind them that turn slowly, darker towards the edge */
    const low = h < 130, // a strip: the sign hangs beside them
      cx = w / 2,
      sx = low ? w * 0.28 : cx, // the middle of the sign, and of those who play
      px = low ? w * 0.73 : cx,
      cy = floor - 8;
    for (let y = 0; y < floor; y++)
      for (let x = 0; x < w; x++) {
        const an = Math.atan2(y - cy, x - cx) / 6.283,
          ray = Math.floor((an + 1) * 22 + t * 0.35) & 1,
          far = Math.hypot(x - cx, (y - cy) * 1.3) / (w * 0.56) + (BAYER[(y & 1) * 2 + (x & 1)] - 1.5) * 0.05;
        s.px[y * w + x] = RAYS[ray][clamp(Math.floor(far * 5), 0, 4)];
      }
    /* the floor: boards that run towards the back */
    for (let y = floor; y < h; y++) {
      const k = (y - floor) / (h - floor);
      for (let x = 0; x < w; x++) {
        const u = (x - cx) / (0.72 + k * 0.5) + 1000 * 26,
          n = Math.floor(u / 26),
          joint = u % 26 < 1.1 || Math.abs(((k * 3 + luck(n) * 2) % 1) - 0.5) < 0.012;
        s.px[y * w + x] = joint ? WOOD[3] : WOOD[luck(n * 3) > 0.62 ? 0 : luck(n * 3) > 0.25 ? 1 : 2];
      }
    }
    s.rect(0, floor, w, 1, '#ffd9a0');
    s.rect(0, floor + 1, w, 2, '#5f2f2a', 0.6);
    const l = s.letters(a.name).length,
      k = room(s, a.name, w * (low ? 0.34 : 0.62), low ? 20 : Math.max(10, (floor - 74) * 0.6), 4),
      deep = Math.max(10, ...s.letters(a.name).map(g => g.top + g.rows.length)) * k,
      wide = Math.round(Math.max(s.wide(a.name, k) + 24, w * 0.3)),
      high = deep + 18,
      left = Math.round(sx - wide / 2),
      top = low ? (a.line ? 15 : 24) : 20 + Math.round(Math.max(0, floor - 62 - high - 20 - (a.line ? 24 : 0)) * 0.5),
      pause = Math.min(0.22, 1.2 / l),
      all = 2.4 + pause * l + 0.3;
    if (t > 1.9)
      LAMPS.forEach((c, i) =>
        beam(s, w * (0.14 + i * 0.24), clamp(w * (0.2 + i * 0.2) + Math.sin(t * 1.5 + i * 1.7) * w * 0.16, 0, w), floor + 18, c),
      );
    /* the sign: a gold frame on chains, its corners cut off */
    for (const x of [left + 14, left + wide - 16])
      for (let y = 0; y < top; y++) {
        s.rect(x - 1, y, 4, 1, DARK);
        s.rect(x, y, 2, 1, y % 5 < 3 ? '#ffd257' : '#96551f');
      }
    const board = (d, c) => {
      for (let y = d; y < high - d; y++) {
        const cut = Math.max(0, 5 - Math.min(y - d, high - d - 1 - y));
        s.rect(left + d + cut, top + y, wide - 2 * (d + cut), 1, c);
      }
    };
    s.rect(left + 4, top + high, wide, 3, DARK, 0.35);
    board(-1, DARK);
    board(0, GOLD[0]);
    board(1, GOLD[2]);
    board(5, GOLD[3]);
    board(6, '#2a0f3a');
    for (let y = top + 9; y < top + high - 7; y += 4) s.rect(left + 7, y, wide - 14, 1, '#381650');
    bulbs(s, left + 2, top + 2, wide - 6, high - 6, plays ? t : 0);
    title(s, a.name, sx + 1, top + 9, k, NAME, {
      glint: upTo(all + 0.4, all + 1.3, t) % 1 || upTo(all + 2.4, all + 3.3, t),
      at: i => {
        const e = upTo(2.4 + i * pause, 2.85 + i * pause, t);
        return e ? { y: lerp(-top - k * 14, 0, bounce(e)) - (t > all ? Math.max(0, Math.sin(t * 5.4 - i * 0.6)) * 2 : 0) } : null;
      },
    });
    ribbon(s, a.line, sx, top + high + 4, upTo(all, all + 0.4, t), RED);
    /* whoever is in the window plays, every second one further to the front */
    const cast = a.cast.slice(0, 5),
      n = cast.length,
      span = Math.min(w * (low ? 0.36 : 0.66), n * 62);
    for (const near of [0, 1])
      cast.forEach((c, i) => {
        if ((i + 1) % 2 !== near) return;
        const x = px + (n > 1 ? (i / (n - 1) - 0.5) * span : 0),
          y = floor + (low ? 9 + near * 8 : n > 1 ? 13 + near * 13 : 20),
          hops = plays ? Math.round(Math.abs(Math.sin(t * 5.4 + i)) * 2) : 0;
        for (let j = -2; j <= 2; j++) s.rect(x - 20 + Math.abs(j) * 3, y + j, 40 - Math.abs(j) * 6, 1, DARK, 0.3);
        s.pet(c, plays ? 'music' : 'ready', t, x, y - hops, { dir: x < px - 1 ? 1 : -1 });
      });
    /* lights along the front of the stage, and the heads of those who watch */
    const foot = h - (low ? 7 : 19);
    s.rect(0, foot, w, 1, GOLD[0]);
    s.rect(0, foot + 1, w, 3, GOLD[2]);
    s.rect(0, foot + 4, w, 1, GOLD[3]);
    s.rect(0, foot + 5, w, h, '#1a0a24');
    for (let x = 12; x < w; x += 24) {
      for (let j = 1; j < 12; j++) s.rect(x - 4 - j / 2, foot - j, 9 + j, 1, '#ffe9a0', 0.16 * (1 - j / 12));
      s.disc(x, foot + 1, 4, DARK);
      s.disc(x, foot + 1, 3, GOLD[1]);
      s.rect(x - 2, foot - 1, 3, 1, '#ffffff');
    }
    const kids = a.cast.filter(c => c.pack.little && (c.pack.little.scale ?? 1) >= 1), // finer pixels than the rest would look wrong here
      many = kids.length && !low ? Math.floor(w / 27) : 0;
    for (let i = 0; i < many; i++) {
      const up = out(upTo(1.6 + i * 0.05, 2.2 + i * 0.05, t)),
        wave = plays ? Math.abs(Math.sin(t * 5.4 + i * 0.9)) * 5 : 0;
      s.kid(
        kids[(i * 2 + (i >> 2)) % kids.length].pack,
        i,
        'happy',
        t + i * 0.3,
        ((i + 0.5) * w) / many,
        h + 2 + (1 - up) * 24 - wave,
        { dir: i % 2 ? 1 : -1 },
      );
    }
    if (t > all) {
      for (const [d, x, e] of [[0, 0.16, 0.8], [0.1, 0.84, 0.8], [1.8, 0.3, 0.7], [1.9, 0.7, 0.7]]) s.confetti(t - all - d, w * x, h * 0.86, 44, Math.round(x * 90), e); // prettier-ignore
    }
  }
  if (shut <= 0) return;
  const pulled = t < 1.1 || (t > 1.5 && t < 2.4) || t > LAST - 2.2 ? 1.5 : 0.4;
  cloth(s, 0, (w / 2) * shut + 1, t, pulled);
  cloth(s, w - (w / 2) * shut - 1, w, t, pulled);
  /* a cord holds them at the sides */
  if (shut < 0.2 && open)
    for (const d of [0, 1]) {
      const x = d ? w - (w / 2) * shut : 0,
        y = Math.round(h * 0.6);
      s.rect(x, y, (w / 2) * shut, 5, DARK);
      s.rect(x, y + 1, (w / 2) * shut, 3, GOLD[1]);
      s.rect(x, y + 1, (w / 2) * shut, 1, GOLD[0]);
    }
  swags(s, out(Math.min(1, shut * 5)));
};
const RAYS = [['#c04a8f', '#93387f', '#6a2a6e', '#46205a', '#2c1545'], ['#a63f86', '#7c3076', '#582465', '#3a1b51', '#25113c']].map(l => l.map(ink)), // prettier-ignore
  WOOD = ['#c9824e', '#b8703f', '#a86338', '#7a4028'].map(ink);
export const SHOW = {
  draw: showtime,
  long: 9.4,
  sounds: [[0.1, 'slide'], [0.5, 'thump'], [1.5, 'drumroll'], [2.4, 'sting'], [3.7, 'tada'], [4.2, 'crowd'], [7.3, 'crowd'], [8.3, 'slide']], // prettier-ignore
};

/* a parachute; its lines meet at x, y */
const SILK = [['#ffb3cb', '#ff5f8f', '#c92e68'], ['#b5d8ff', '#4b9bff', '#2566c4'], ['#ffe08a', '#ffb52e', '#d07a14'], ['#c5f59a', '#6fd35f', '#358f43'], ['#dcc6ff', '#a77bff', '#6c46c9']], // prettier-ignore
  WHITE = ['#ffffff', '#f3eef8', '#c9c0da'];
export function parachute(s, x, y, i, k = 1) {
  const c = SILK[i % SILK.length],
    rect = (a, b, w, h, col) => s.rect(x + a * k, y + b * k, w * k, h * k, col);
  for (const d of [-13, -5, 5, 13]) s.line(x + d * k, y - 11 * k, x, y, Math.max(1, k * 0.6), '#4a3a5a');
  for (let j = -14; j <= 14; j++) {
    const q = Math.sqrt(Math.max(0, 1 - (j / 14.6) ** 2)),
      h = Math.round(q * 13),
      hem = Math.abs(Math.sin(((j + 14) / 28) * Math.PI * 4)) * 2,
      col = Math.floor((j + 14) / 5.8) % 2 ? WHITE : c;
    rect(j, -12 - h, 1, h + Math.round(hem) - 1, '#2b1226');
    if (Math.abs(j) < 14) {
      rect(j, -11 - h, 1, h - 2 + Math.round(hem), col[1]);
      rect(j, -11 - h, 1, Math.round(h * 0.35), col[j < 2 ? 0 : 1]);
      rect(j, -14, 1, 2 + Math.round(hem) - 1, col[2]);
    }
  }
}
