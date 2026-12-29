/* What moves in each background, drawn on an empty sheet above it. f counts up, SPEED times a second; what comes back does so
   after a while of its own, so nothing ever jumps. Pictures that stand still show f = 0. */
import { POOL, WIRES, along as wire } from './dunes.js';
import { BAY, THRONE, candles } from './throne.js';
import { HIGH, INK, L, R, T, WIDE, across, along, hash, mix, mod, within } from './brushes.js';
import { lavafall } from './cave.js';
import { brink, floors, lantern, steam, waterfall } from './places.js';
import { CHIMNEY, FLAGS, flags } from './pasture.js';
import { POLE, bird } from './sill.js';
import { bricks, drum, jib } from './site.js';
import { FANS } from './rooms.js';
import { NOODLES } from './rooms.js';
import { aurora } from './trips.js';

export const SPEED = 6;
const SIDE = (WIDE - 134) / 2; // where a room begins

const water = (r, g, b) => b > r + 45,
  night = (r, g, b) => r + g + b < 330,
  hot = (r, g, b) => r > 180 && b < 175;
/* stars that light up and go out again */
const twinkle = (p, f, n, top, c = '#ffffff', seed = 1) => {
  for (let i = 0; i < across(n); i++) {
    const at = mod(f + hash(i + seed) * 40, 40),
      x = along(hash(i * 3 + seed + 200)),
      y = hash(i * 7 + seed + 90) * top;
    if (at > 7) continue;
    p.put(x, y, c);
    if (at > 2 && at < 5)
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        p.put(x + a, y + b, c + '80');
  }
};
/* light on water: short dashes that come and go within an ellipse */
const glints = (p, f, n, [cx, cy, rx, ry], c = '#ffffff') => {
  for (let i = 0; i < n; i++) {
    const round = Math.floor(f / 9 + hash(i)),
      at = mod(f / 9 + hash(i), 1),
      a = hash(i * 5 + round * 3) * 6.283,
      k = Math.sqrt(hash(i * 11 + round)) * 0.86,
      long = at < 0.25 || at > 0.75 ? 2 : 4;
    p.rect(cx + Math.cos(a) * rx * k - long / 2, cy + Math.sin(a) * ry * k, long, 1, c);
  }
};
const sea = (p, f, n, from, to, c) => {
  for (let i = 0; i < across(n); i++) {
    const round = Math.floor(f / 11 + hash(i)),
      at = mod(f / 11 + hash(i), 1),
      y = Math.floor(from + hash(i * 7 + round) * (to - from)),
      long = (at < 0.25 || at > 0.75 ? 2 : 5) + (y - from) * 0.1;
    p.rect(along(hash(i * 13 + round * 5)) + at * 3, y, long, 1, c);
  }
};
/* smoke from a chimney: puffs that rise, grow and thin out */
const smoke = (p, f, x, y, c = '#d8dcec', high = 20) => {
  for (let i = 0; i < 5; i++) {
    const u = mod(f / 26 + i / 5, 1),
      r = 1 + u * 2.6;
    p.ell(
      x + Math.sin(u * 5 + i) * 1.6 + u * 5,
      y - u * high,
      r,
      r,
      c + (u < 0.3 ? 'b0' : u < 0.6 ? '78' : u < 0.85 ? '44' : '20'),
    );
  }
};
/* rising from something hot */
const fumes = (p, f, x, y, high, seed, c) => {
  for (let j = 0; j < high; j++) {
    const u = j / high,
      w = Math.sin(j / 3 - f / 2 + seed) * (0.6 + u * 1.6);
    if (mod(j - f + seed * 5, 9) < 6) p.rect(x + w, y - j, u < 0.6 ? 2 : 1, 1, c + (u < 0.4 ? '90' : u < 0.7 ? '60' : '30'));
  }
};
const flame = (p, f, x, y, n, gap, high) => {
  for (let i = 0; i < n; i++) {
    const h = high * (0.55 + hash(i + 5 + Math.floor(f + hash(i) * 3) * 7) * 0.55) * (1 - (Math.abs(i - (n - 1) / 2) / n) * 0.9);
    for (let j = 0; j < h; j++)
      p.rect(
        x + i * gap - (j < h / 2 ? 1 : 0) + Math.sin(j / 2 + i + f) * 0.8,
        y - j,
        j < h / 2 ? 3 : 2,
        1,
        j < h * 0.3 ? '#fff0b0' : j < h * 0.6 ? '#ffb43a' : '#f0601c',
      );
  }
};
const sparks = (p, f, n, [x, y, w, h], cols) => {
  for (let i = 0; i < n; i++) {
    const u = mod(f / (22 + hash(i) * 20) + hash(i + 3), 1);
    if (u < 0.9) p.put(x + hash(i + 7) * w + Math.sin(u * 9 + i) * 2.4, y - u * h, cols[Math.floor(u * cols.length)]);
  }
};
const fly = (p, f, x, y, c, light) => {
  const open = f % 2;
  p.art(
    x,
    y,
    open ? ['bb...bb', 'bcb.bcb', '.bbkbb.', '..bkb..', '.bb.bb.'] : ['.......', '..b.b..', '..bkb..', '..bkb..', '...b...'],
    { b: c, c: light, k: INK },
  );
};
const gull = (p, f, i, y, c = '#ffffff') => {
  const long = R - L + 30,
    x = R + 10 - mod(f * 0.7 + i * 71, long),
    up = mod(Math.floor(f / 2) + i, 6) < 2;
  p.art(x, y + Math.sin(f / 9 + i) * 2, up ? ['w.....w', '.w...w.', '..wgw..'] : ['.......', '.ww.ww.', 'w..g..w'], {
    w: c,
    g: '#8a98b0',
  });
};
const leafDown = (p, f, i, [x, y, w, h], cols) => {
  const t = f / (50 + hash(i) * 26) + hash(i + 2),
    u = mod(t, 1),
    m = x + hash(i * 3 + Math.floor(t)) * w + Math.sin(u * 13 + i) * 5;
  if (u > 0.96) return;
  p.rect(m, y + u * h, Math.sin(u * 13 + i) > 0 ? 2 : 1, 1, cols[i % cols.length]);
  p.put(m, y + u * h + 1, mix(cols[i % cols.length], INK, 0.3));
};
const bubbles = (p, f, i, x, y, high) => {
  const u = mod(f / (34 + hash(i) * 20) + hash(i + 5), 1),
    r = hash(i + 9) > 0.5 ? 1 : 0,
    m = x + Math.sin(u * 12 + i) * 2,
    q = y - u * high;
  if (r)
    for (const [a, b] of [
      [1, 0],
      [2, 0],
      [0, 1],
      [3, 1],
      [0, 2],
      [3, 2],
      [1, 3],
      [2, 3],
    ])
      p.put(m + a, q + b, '#c8f4ffb0');
  else p.rect(m, q, 1, 1, '#e8fcffc0');
};

export const live = {
  /* ---- a thank-you ---- */
  throne(p, f) {
    /* a flame on every candle, each with a mind of its own */
    candles().forEach(([x, y], i) => {
      const k = hash(i * 5 + Math.floor(f / 2 + hash(i) * 4) * 3),
        lean = k > 0.74 ? 1 : k < 0.2 ? -1 : 0;
      p.rect(x - 1, y - 2, 3, 3, '#ffb04a');
      p.rect(x, y - 3, 1, 4, '#fff0a8');
      p.put(x + lean, y - 4, '#ffb04a');
      if (k > 0.5) p.put(x + lean, y - 5, '#ff7a3a90');
    });
    /* dust that dances where the sun comes in */
    for (let i = 0; i < 14; i++) {
      const u = mod(f / (90 + hash(i) * 60) + hash(i + 7), 1),
        y = 34 + u * 52,
        x = 82 + hash(i * 3 + 1) * 32 - (y - 34) * 0.3 + Math.sin(f / 9 + i) * 2;
      if (mod(f + i * 7, 16) < 11) p.put(x, y, u < 0.12 || u > 0.88 ? '#fff4c870' : '#fff8dcd0');
    }
    /* the gold shines now here, now there */
    const [gx, gy] = [
        [THRONE - 5, 23],
        [THRONE + 12, 51],
        [THRONE - 11, 37],
        [THRONE + 5, 23],
      ][Math.floor(f / 17) % 4],
      s = mod(f, 17);
    if (s < 5) {
      p.put(gx, gy, '#ffffff');
      if (s > 0 && s < 4)
        for (const [i, j] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ])
          p.put(gx + i, gy + j, '#fff4c8b0');
    }
    /* somebody is in there after all: eyes in the helmet that look round, and blink */
    const w = mod(f, 150);
    if (w > 96 && w < 132 && w !== 112 && w !== 113) {
      const look = w < 106 ? -1 : w < 120 ? 0 : 1;
      for (const i of [-2, 2]) p.put(97 - BAY + i + look, 46, '#fff6d8');
    }
    /* and a mouse crosses the hall, stops in the middle of it, sits up, and goes on */
    const m = mod(f, 210) - 60;
    if (m > 0 && m < 96) {
      const sits = m >= 36 && m < 58,
        x = Math.round(66 + (m < 36 ? m : sits ? 36 : m - 22) * 0.9),
        y = 90;
      p.part(t =>
        sits
          ? t.art(x, y - 4, ['pp..', 'mmm.', 'mkmn', '.mm.', 'mmm.', 'mmm.'], {
              m: '#a49cb0',
              p: '#f0a8b0',
              k: INK,
              n: '#f0a8b0',
            })
          : t.art(x, y - 1, ['..pp.', 'mmmkn', mod(f, 2) ? 'm..m.' : '.m.m.'], {
              m: '#a49cb0',
              p: '#f0a8b0',
              k: INK,
              n: '#f0a8b0',
            }),
      );
      p.put(x - 2, y + (mod(f, 4) < 2 ? 0 : 1), '#f0a8b0');
      p.put(x - 3, y + 1, '#f0a8b0');
    }
  },
  /* ---- places of their own ---- */
  spring(p, f, below) {
    within(p, below, water, () => glints(p, f, 9, [98, 84, 66, 5], '#d4fbe4'));
    [
      [72, 30, 1],
      [93, 36, 3],
      [113, 26, 0],
      [130, 32, 5],
    ].forEach(([x, h, s]) => steam(p, x, 82, h, s, '#fff4f0', f));
    for (let i = 0; i < 7; i++) leafDown(p, f, i, [4, 28, 80, 66], ['#ffc4d8', '#ff9ec0', '#ffe4ee']);
    within(p, below, night, () => twinkle(p, f, 6, 24, '#ffffff', 4));
  },
  cave(p, f, below) {
    lavafall(p, f + 1);
    for (let i = 0; i < across(16); i++) {
      const y = 78 + Math.floor(hash(i + 4) * 8),
        x = L + mod(hash(i) * (R - L) + f * (0.4 + hash(i + 2) * 0.4), R - L);
      within(p, below, hot, () => p.rect(x, y, 3 + hash(i + 9) * 5, 1, i % 3 ? '#ffe694' : '#fff6c8'));
    }
    sparks(p, f, 22, [74, 82, 104, 62], ['#fff0a8', '#ffb04a', '#ff8a3a', '#d8502a']);
  },
  clouds(p, f, below) {
    within(p, below, night, () => twinkle(p, f, 26, 58, '#ffffff', 8));
    /* a little airship makes its round */
    const long = R - L + 60,
      at = p.ox,
      y = Math.round(Math.sin(f / 14) * 1.4 + T * 0.3) - 4;
    p.ox += Math.round(L - 100 + mod(f * 0.3 + 88 - L, long));
    p.part(t => {
      t.ell(88, 32 + y, 12, 5, '#e8705a');
      t.rect(77, 30 + y, 23, 1, '#ffb08a');
      t.ell(86, 30 + y, 8, 2, '#ff9a7a');
      t.rect(77, 34 + y, 22, 1, '#a8425a');
      t.poly(
        [
          [74, 28 + y],
          [79, 31 + y],
          [79, 33 + y],
          [74, 36 + y],
        ],
        '#ffd45e',
      );
    });
    p.block(84, 39 + y, 9, 3, '#7a4a5a');
    p.rect(86, 40 + y, 1, 1, '#ffe9a0');
    p.rect(89, 40 + y, 1, 1, '#ffe9a0');
    p.ox = at;
    /* the dish calls out: rings that travel up to the left, and then a rest */
    const sent = mod(f, 30);
    for (let k = 0; k < 2; k++) {
      const r = sent - k * 4 + 3;
      if (r < 4 || r > 14) continue;
      for (let i = -r; i <= r; i++)
        for (let j = -r; j <= 0; j++)
          if (i <= 0 && Math.round(Math.hypot(i, j)) === r && Math.abs(i - j) < r * 0.75)
            p.put(18 + i, 34 + j, r < 9 ? '#a8f0ff' : '#a8f0ff90');
    }
    if (mod(f, 12) < 6) p.rect(37, 25, 3, 3, '#7a2f4a');
    else p.ell(38, 26, 5, 5, '#ff5a6e50');
  },
  rainforest(p, f, below) {
    waterfall(p, f, brink(), 77);
    within(p, below, water, () => glints(p, f, 8, [150, 87, 40, 3.4], '#e4fff4'));
    sparks(p, f, 9, [126, 86, 32, 12], ['#ffffff', '#e4faff', '#b8e8f0']);
    fly(p, f, 100 + Math.sin(f / 17) * 26, 50 + Math.sin(f / 7) * 8, '#3f8af0', '#a8dcff');
    fly(p, f + 1, 50 + Math.sin(f / 23 + 2) * 18, 62 + Math.sin(f / 9 + 1) * 7, '#ff9a3c', '#ffe08a');
  },
  pond(p, f, below) {
    within(p, below, water, () => glints(p, f, 10, [92, 84, 50, 5], '#f0fcff'));
    fly(p, f, 74 + Math.sin(f / 19) * 40, 58 + Math.sin(f / 8) * 7, '#ffffff', '#ffe27a');
    /* somebody lives in there: rings on the water */
    const u = mod(f / 40, 1);
    if (u < 0.3) {
      const r = 1 + u * 22;
      for (let a = 0; a < 40; a++) p.put(100 + Math.cos(a / 6.366) * r, 85 + Math.sin(a / 6.366) * r * 0.32, '#d8f4ff90');
    }
    for (let i = 0; i < 3; i++) leafDown(p, f, i, [L, 40, 44 - L, 50], ['#a4dc68', '#74bc54']);
  },
  harbour(p, f, below) {
    within(p, below, water, () => sea(p, f, 18, 66, 82, '#c8ecf8'));
    for (let i = 0; i < 3; i++) gull(p, f, i, 34 + i * 5);
    const on = mod(f, 24) < 9,
      { x, y } = lantern();
    p.rect(x - 1, y - 4, 3, 7, on ? '#ffffff' : '#ffd86a');
    if (on) p.ell(x, y - 1, 11, 8, '#fff2b038');
  },
  site(p, f) {
    /* the load goes up and down and swings a little */
    const lift = Math.round((1 - Math.cos(f / 22)) * 3),
      dx = Math.round(Math.sin(f / 9) * 1.4),
      x = 88 + dx,
      y = jib() + 13 + lift;
    p.block(85, jib() + 5, 7, 2, '#5a5f74');
    p.rect(88, jib() + 8, 1, y - jib() - 8, INK);
    p.block(x - 1, y - 2, 3, 3, '#e8a13c');
    for (const [from, to] of [
      [x - 1, x - 8],
      [x + 1, x + 8],
    ])
      p.line(
        [
          [from, y + 2],
          [to, y + 7],
        ],
        INK,
      );
    p.part(t => bricks(t, x - 9, y + 8, 19, 8, '#d0603c', 5));
    p.wood(x - 10, y + 16, 21, 2, '#c89058');
    /* the drum turns: what is welded on it goes round */
    drum(p, (s, u) => {
      if (Math.abs(u) > 0.94) return null;
      const a = mod(Math.asin(u) / 6.283 - f / 26 + s * 0.012, 0.25);
      if (s > -3.4 && s < 0.6) return Math.abs(s + 1.4) < 1 || mod(a * 24, 1) > 0.5 ? null : '#c4c2cc';
      return a < 0.022 && s > 1 && s < 11 ? '#a8501c' : a > 0.022 && a < 0.04 && s > 1 && s < 11 ? '#ffc888' : null;
    });
    gull(p, f, 1, 24);
  },
  river(p, f, below) {
    within(p, below, water, () => sea(p, f, 12, 66, 84, '#dcecf0'));
    /* the last of the mist */
    for (let i = 0; i < across(5); i++) {
      const long = R - L + 60,
        x = L - 40 + mod(f * 0.22 + i * 47 + hash(i) * 30, long),
        y = 63 + hash(i + 4) * 9;
      p.ell(x, y, 17 + hash(i + 7) * 9, 1.6, '#fff4e02c');
      p.ell(x + 6, y + 1, 10, 1, '#fff4e03c');
    }
    /* a duck takes her ducklings across, all in one line */
    const x = R + 12 - mod(f * 0.5, R - L + 70);
    within(p, below, water, () => {
      for (let i = 0; i < 6; i++) {
        const at = Math.round(x + (i ? 8 + i * 6 : 0)),
          y = 75 + (mod(Math.floor(f / 3) + i, 4) < 2 ? 0 : 1);
        if (i) p.art(at, y - 2, ['.yy.', 'oyyy', '.yyy'], { y: i % 2 ? '#ffd95e' : '#f2c648', o: '#e8862c' });
        else
          p.art(at, y - 5, ['.bbb.......', 'obkb.......', '.bbb.....b.', '..bbdddbbb.', '..bbbdddbb.', '...bbbbbb..'], {
            b: '#a8794e',
            d: '#7d5638',
            k: INK,
            o: '#e8a02c',
          });
        p.rect(at + (i ? 4 : 10), y + 1, i ? 2 : 5, 1, '#dcecf0');
      }
    });
  },
  pasture(p, f) {
    smoke(p, f, CHIMNEY[0], CHIMNEY[1] - 1, '#f0ece8', 24);
    /* small flags in the wind, one after the other */
    flags.forEach(([x, y], i) => {
      const k = Math.sin(f / 2.4 - i * 0.9),
        c = FLAGS[i % 5];
      for (let j = 0; j < 4; j++)
        p.rect(x - 1 + Math.round((j / 3) * k * 1.4), y + 1 + j, 3 - (j > 2), 1, j ? c : mix(c, '#ffffff', 0.35));
    });
    /* a large bird goes round up there and hardly moves its wings */
    const a = f / 26,
      x = 92 + Math.cos(a) * 46,
      y = 20 + Math.sin(a) * 7 + T * 0.4,
      beat = mod(f, 60) < 6 ? (mod(f, 2) ? 1 : -1) : 0;
    p.rect(x - 1, y, 3, 1, '#2c2a3c');
    for (const s of [-1, 1])
      for (let i = 1; i < 6; i++) p.put(x + s * i, y - (i > 3 ? 1 : 0) - (i > 1 ? beat : 0), i > 4 ? '#6a6880' : '#2c2a3c');
    p.put(x - Math.sign(Math.sin(a)) * 2, y, '#f4f0e8');
    /* and a butterfly nobody sees */
    fly(p, f, 98 + Math.sin(f / 17) * 26, 76 + Math.sin(f / 7) * 6, '#f4b04a', '#e0704a');
  },
  street(p, f, below) {
    within(p, below, night, () => twinkle(p, f, 18, 40, '#ffffff', 31));
    smoke(p, f, 24, 32 - floors(0), '#a8a4d0', 18);
    smoke(p, f + 9, 76, 37 - floors(2), '#a8a4d0', 16);
    /* moths round the lamp */
    for (let i = 0; i < 3; i++)
      p.put(148 + Math.sin(f / 3 + i * 2) * (5 + i * 2), 45 + Math.cos(f / 2.3 + i * 4) * (5 + i), '#fff6d8');
  },
  /* somebody else's birds: one eats, one comes and goes. Dust in the sun */
  sill(p, f) {
    const [x, y] = POLE,
      u = mod(f, 150),
      off = (u < 30 ? 1 - u / 30 : u > 110 ? (u - 110) / 40 : 0) ** 1.5;
    bird(p, x - 7, y - 5 + (mod(f, 11) < 3 ? 1 : 0), '#5b8cd0', '#ffd45e');
    if (off < 0.98)
      bird(p, x + 3 + off * 60, y - 5 - off * 46 + (off ? Math.sin(f) * 1.4 : mod(f, 17) < 2 ? 1 : 0), '#c8503c', '#f4d8c0');
    for (let i = 0; i < across(12); i++) {
      const at = mod(f / (70 + hash(i) * 60) + hash(i + 4), 1);
      if (at > 0.12 && at < 0.88)
        p.put(along(hash(i + 9)) + Math.sin(f / 11 + i) * 5 + at * 12, 50 + hash(i + 2) * 34 + at * 10, '#fff6c8b0');
    }
  },
  meadow(p, f, below, { season = 'summer', dark = false } = {}) {
    if (dark) within(p, below, night, () => twinkle(p, f, 16, 34, '#ffffff', 61));
    if (season === 'winter')
      for (let i = 0; i < across(30); i++) {
        const u = mod(f / (44 + hash(i) * 40) + hash(i + 5), 1);
        p.rect(along(hash(i + 8)) + Math.sin(u * 9 + i) * 4, u * HIGH, i % 4 ? 1 : 2, i % 4 ? 1 : 2, '#ffffffe0');
      }
    else if (season === 'spring' || season === 'autumn')
      for (let i = 0; i < across(7); i++)
        leafDown(
          p,
          f,
          i,
          [L, 40, R - L, 56],
          season === 'spring' ? ['#ffc4d8', '#ffffff', '#f7a0c0'] : ['#e07b35', '#c4532f', '#f0b04a'],
        );
    else if (dark)
      for (let i = 0; i < across(12); i++) {
        if (Math.sin(f / 5 + i * 1.7) < 0) continue;
        p.put(
          along(hash(i + 3)) + Math.sin(f / (13 + i) + i) * 8,
          66 + hash(i + 11) * 32 + Math.sin(f / 9 + i * 2) * 4,
          '#f4ff9a',
        );
      }
    else {
      fly(p, f, 60 + Math.sin(f / 21) * 30, 66 + Math.sin(f / 8) * 7, '#ff9a3c', '#ffe08a');
      fly(p, f + 1, 138 + Math.sin(f / 27 + 2) * 20, 62 + Math.sin(f / 9 + 1) * 8, '#ffffff', '#ffe27a');
    }
  },
  /* ---- trips ---- */
  beach(p, f, below) {
    within(p, below, water, () => sea(p, f, 16, 62, 78, '#e8fffb'));
    /* a wave runs up the sand and back */
    const u = (1 - Math.cos(f / 9)) / 2;
    for (let x = L; x < R; x++) {
      if (R > WIDE + 24 && ((x > -76 && x < -52) || (x > -28 && x < -6) || (x > 208 && x < 253) || x > 258)) continue;
      if ((x > 16 && x < 31) || (x > 41 && x < 75) || (x > 160 && x < 167)) continue;
      const s = 81 + Math.sin(x / 21) * 2 + Math.sin(x / 7) * 0.8 + u * 5;
      p.rect(x, s, 1, 1, u > 0.12 ? '#ffffff' : '#ffffff80');
      if (u > 0.2) p.rect(x, s - 2, 1, 2, '#c4f4ee80');
    }
    for (let i = 0; i < 2; i++) gull(p, f, i, 33 + i * 9);
  },
  city(p, f, below) {
    within(p, below, night, () => twinkle(p, f, 14, 34, '#ffffff', 12));
    for (let k = 0; k < 3; k++) fumes(p, f, 160 + k * 4, 50, 7, k, '#ff9ac8');
    /* the lights on the string take turns */
    for (let i = 1; i < 12; i++)
      if (mod(Math.floor(f / 4) + i, 3) === 0)
        p.ell(45 + (i / 12) * 101, 49 + Math.sin((i / 12) * Math.PI) * 15, 2.4, 2.4, '#fff4c070');
    /* a plane, far up */
    const x = L - 10 + mod(f * 0.5, R - L + 60);
    p.put(x, 27, mod(f, 6) < 3 ? '#ff5a6e' : '#ffffff');
    p.put(x - 2, 27, '#d8e0ff');
  },
  moon(p, f, below) {
    within(p, below, night, () => twinkle(p, f, 28, 60, '#ffffff', 20));
    if (mod(f, 14) < 7) p.ell(159, 44, 3.4, 3.4, '#ff5a6e60');
    /* a shooting star now and then */
    const u = mod(f, 90);
    if (u > 40 && u < 48)
      for (let i = 0; i < 9; i++)
        p.put(100 + (u - 40) * 8 - i, 24 + (u - 40) * 2.4 - i * 0.3, '#ffffff' + (i < 3 ? 'ff' : i < 6 ? '90' : '40'));
  },
  seafloor(p, f) {
    for (let i = 0; i < 13; i++) {
      const x = R + 40 - mod(f * 0.9 + 70 - hash(i + 3) * 46, R - L + 90),
        y = 30 + hash(i + 30) * 17 + Math.sin(f / 5 + i) * 1.2,
        tail = mod(f + i, 4) < 2 ? 1 : 0;
      p.rect(x, y, 4, 2, i % 3 ? '#a8ecf4' : '#e0fcff');
      p.put(x + 4, y + tail, '#6cc4e0');
      p.put(x + 5, y - 1 + tail, '#6cc4e0');
      p.put(x + 5, y + tail + 1, '#6cc4e0');
      p.put(x, y, '#1c4680');
    }
    /* weed */
    for (const [x, h, c] of [
      [70, 20, '#3f9a5c'],
      [74, 13, '#5fb45a'],
      [134, 24, '#3f9a5c'],
      [130, 15, '#5fb45a'],
      [139, 17, '#2f8a58'],
    ])
      for (let j = 0; j < h; j++) {
        const m = x + Math.sin(j / 4 - f / 5 + x) * (j / h) * 2.6;
        p.rect(m, 96 - j, 2, 1, c);
        if (j % 4 === 1) p.rect(m + (j % 8 < 4 ? 2 : -2), 96 - j, 2, 1, mix(c, '#e8ffb0', 0.3));
      }
    const b = Math.round(Math.sin(f / 7) * 1.4);
    p.part(t =>
      t.art(57 + Math.round(Math.sin(f / 13) * 3), 82 + b, ['..oowo..o', '.oowwoooo', 'okowwowoo', '.oowwoooo', '..oowo..o'], {
        o: '#ff8a34',
        w: '#ffffff',
        k: INK,
      }),
    );
    /* a turtle on its way */
    const at = p.ox,
      y = Math.round(Math.sin(f / 12) * 2),
      down = Math.sin(f / 5) * 4;
    p.ox += Math.round(L - 80 + mod(f * 0.35 + 80 - L, R - L + 60));
    p.part(t => {
      t.poly(
        [
          [62, 47 + y],
          [67, 51 + y + down * 0.8],
          [63, 50 + y + down * 0.7],
          [58, 48 + y],
        ],
        '#a4c878',
      );
      t.poly(
        [
          [50, 46 + y],
          [45, 51 + y - down * 0.4],
          [48, 47 + y],
        ],
        '#a4c878',
      );
      t.ell(58, 44 + y, 9, 5.4, '#4f9a5c');
      for (let j = -5; j <= 5; j++)
        for (let i = -9; i <= 9; i++)
          if ((i / 9) ** 2 + (j / 5.4) ** 2 < 0.9 && (mod(i + j, 6) === 0 || mod(i - j, 6) === 0))
            t.put(58 + i, 44 + y + j, '#2f6a4c');
      t.rect(53, 40 + y, 7, 1, '#9adc8a');
      t.ell(69, 42 + y, 3.2, 2.6, '#b8d884');
      t.put(70, 41 + y, INK);
    });
    p.ox = at;
    for (let i = 0; i < 8; i++) bubbles(p, f, i, [22, 30, 41, 155, 164, 118, 86, 176][i], 84, 84);
  },
  dunes(p, f, below) {
    within(p, below, night, () => {
      twinkle(p, f, 26, 50, '#ffffff', 31);
      /* a falling star, not very often */
      const k = mod(f, 97);
      if (k < 7)
        for (let i = 0; i < 9; i++)
          p.put(58 - k * 6 + i, 14 + k * 2.4 - i * 0.4, i < 2 ? '#ffffff' : i < 5 ? '#c8ccff' : '#8f94e0');
    });
    glints(p, f, 7, [POOL[0], POOL[1], POOL[2] - 4, POOL[3] - 1], '#c8c4f8');
    /* something runs through the wires and in at the door */
    WIRES.forEach(([c, pts], i) => {
      const l = wire(pts),
        at = Math.floor(mod(f * 2.2 + i * 23, l.length + 26));
      for (let j = 0; j < 4; j++) {
        const q = l[at - j];
        if (q) p.rect(q[0], q[1], 1, j < 2 ? 2 : 1, j < 1 ? '#ffffff' : mix(c, '#ffffff', 0.6 - j * 0.15));
      }
    });
    /* he has left the light on, and it isn't quite steady */
    if (hash(Math.floor(f / 3)) > 0.4) p.ell(161, 90, 5, 5, '#ffc87a60');
    for (let i = 0; i < across(5); i++) {
      const on = Math.sin(f / 5 + i * 1.9);
      if (on > 0)
        p.put(
          POOL[0] - 30 + hash(i + 2) * 60 + Math.sin(f / 13 + i) * 6,
          72 + hash(i + 9) * 14 + Math.sin(f / 8 + i * 2) * 3,
          on > 0.5 ? '#fbffc8' : '#c8e870',
        );
    }
  },
  desert(p, f) {
    /* a tumbleweed comes by */
    const long = R - L + 120,
      x = R + 20 - mod(f * 1.5 + 60, long),
      y = 92 - Math.abs(Math.sin(f / 5)) * 6,
      turn = f / 4;
    p.rect(x - 5, 99, 10, 1, '#8a523060');
    for (let k = 0; k < 3; k++)
      for (let a = 0; a < 26; a++) {
        const q = (a / 26) * 6.283,
          r = 3 + k * 1.6 + Math.sin(q * 3 + k * 2) * 1.4;
        p.put(x + Math.cos(q + turn) * r, y + Math.sin(q + turn) * r, ['#7a4a2c', '#b07c48', '#d8a868'][(a + k) % 3]);
      }
    for (let i = 0; i < across(9); i++)
      p.rect(R - mod(f * (1.4 + hash(i)) + hash(i + 4) * (R - L), R - L), 84 + hash(i + 8) * 18, 4 + hash(i) * 4, 1, '#ffe8b880');
    /* a buzzard goes round and round */
    p.art(74 + Math.cos(f / 16) * 18, 31 + Math.sin(f / 16) * 4, ['kk...kk', '..kkk..'], { k: '#4a3458' });
  },
  woods(p, f, below) {
    within(p, below, night, () => twinkle(p, f, 8, 30, '#ffffff', 44));
    for (let i = 0; i < across(20); i++) {
      const x = along(hash(i + 3)) + Math.sin(f / (13 + i) + i) * 9,
        y = 48 + hash(i + 11) * 46 + Math.sin(f / (9 + (i % 5)) + i * 2) * 5,
        on = Math.sin(f / 5 + i * 1.7);
      if (on < -0.4) continue;
      if (on > 0.3) p.ell(x, y, 2, 2, '#e8ff9040');
      p.put(x, y, on > 0.3 ? '#fbffc8' : '#c8e870');
    }
    sparks(p, f, 8, [10, 70, 30, 30], ['#c8f4ff', '#8ad8f8', '#5aa8e0']);
    sparks(p, f + 11, 8, [148, 78, 36, 34], ['#ffe0f0', '#ff9ac8', '#c85a98']);
  },
  cabin(p, f, below) {
    within(p, below, night, () => twinkle(p, f, 24, 46, '#ffffff', 52));
    smoke(p, f, 180, 41, '#c8d4e8', 26);
    /* rays that wander through the lights */
    for (let i = 0; i < across(8); i++) {
      const x = L + mod(hash(i) * (R - L) + f * (0.3 + hash(i + 1) * 0.5), R - L),
        a = Math.sin(f / 11 + i * 2);
      if (a < 0) continue;
      for (let k = 0; k < 6; k++) {
        const long = (k < 1 || k > 4 ? 11 : k === 2 ? 23 : 17) - T * 0.2;
        for (let j = 0; j < long; j++)
          p.put(
            x + k,
            aurora() + Math.sin((x + k) / 26 + 3) * 7 - j,
            '#b8ffdc' + (j < long * 0.3 ? '34' : j < long * 0.7 ? '22' : '12'),
          );
      }
    }
    for (let i = 0; i < across(34); i++) {
      const u = mod(f / (40 + hash(i) * 40) + hash(i + 5), 1);
      p.rect(along(hash(i + 8)) + Math.sin(u * 9 + i) * 4, u * HIGH, i % 4 ? 1 : 2, i % 4 ? 1 : 2, '#ffffffd0');
    }
  },
};

/* ---- in their rooms ---- */
const inside = {
  cobble(p, f) {
    flame(p, f, 97, 78, 9, 2.3, 15);
    p.wood(96, 76, 20, 4, '#5a3420');
    sparks(p, f, 5, [98, 70, 16, 12], ['#fff0a8', '#ffb04a', '#ff6a2a']);
    for (let i = 0; i < 4; i++) {
      const u = mod(f / 16 + i / 4, 1);
      p.rect(-21 + i * 4, 67 - u * 12, u < 0.5 ? 2 : 1, u < 0.5 ? 2 : 1, u < 0.6 ? '#9affa0' : '#6ae07a80');
    }
    if (mod(f, 5) < 2)
      for (const [x, y] of [
        [89, 30],
        [94, 33],
      ])
        p.put(x, y - 1, '#fff6c8');
  },
  rollo(p, f) {
    /* a light runs along the wires on the screen */
    const at = mod(f, 16);
    if (at < 9) p.rect(103 + at, at < 5 ? 38 : 43, 2, 1, '#ffffff');
    if (mod(f, 8) < 4) p.rect(119, 48, 3, 1, '#ffffff');
    const y = mod(f / 5, 26);
    if (y < 8) p.ell(56 + y * 3, 24, 2, 1, '#ffffffc0');
    for (let i = 0; i < 2; i++) leafDown(p, f, i, [20, 18, 100, 70], ['#7cc45a', '#5aa848']);
  },
  bruno(p, f) {
    for (let i = 0; i < 4; i++) {
      const u = mod(f / (30 + i * 7) + i / 4, 1);
      p.rect(80 - u * 17 + 0.5, 19 + u * 28 + Math.sin(u * 9 + i) * 2, 1, 1, '#ffc0d0');
    }
    for (let i = 0; i < 3; i++) fumes(p, f, 145 + i * 3, 64, 13, i, '#ffffff');
  },
  gus(p, f) {
    /* the light still works */
    const s = mod(f, 60),
      on = s < 26 ? 2 : s < 32 ? 1 : 0;
    [
      [29, '#ff5a4a'],
      [38, '#ffc93c'],
      [47, '#5fe07a'],
    ].forEach(([y, c], i) => {
      p.ell(-14.5, y, 3.4, 3.4, i === on ? c : mix(c, '#20242e', 0.62));
      if (i === on) p.rect(-16, y - 2, 2, 1, '#ffffff');
    });
  },
  moby(p, f) {
    for (const [cx, c, s] of [
      [38, '#ffb23e', 0],
      [74, '#ff8fa0', 9],
    ]) {
      const u = Math.sin(f / 9 + s),
        left = Math.cos(f / 9 + s) < 0;
      p.art(cx - 2 + u * 4, 33 + Math.sin(f / 5 + s) * 1.5, left ? ['.ff.f', 'fkfff', '.ff.f'] : ['f.ff.', 'fffkf', 'f.ff.'], {
        f: c,
        k: INK,
      });
      for (let i = 0; i < 2; i++) p.put(cx + 5 - i * 9 + Math.sin(f / 4 + i), 40 - mod(f / 3 + i * 6 + s, 13), '#d8f6ff');
    }
    if (mod(f, 20) < 3) p.rect(27 - mod(f, 20) * 5, 60 + mod(f, 2), 1, 1, '#ffffff');
  },
  dunk(p, f) {
    /* the tap still drips, and what swims below it nods */
    const u = mod(f, 14);
    if (u < 5) p.rect(-9, 61 + u * 1.6, 1, 2, '#b8e4f4');
    else if (u < 8) p.rect(-10 - (u - 5), 69, 3 + (u - 5) * 2, 1, '#eafaff');
    /* tea, as it should be */
    for (let i = 0; i < 2; i++) fumes(p, f, 98 + i * 2, 56, 9, i, '#ffffff');
    /* and somebody goes by outside */
    const x = mod(f / 3, 90);
    if (x < 26) p.art(53 + x, 36, ['...gg', '...gg', 'bbbb.', '.bbb.'], { g: '#2f8a5c', b: '#a07a58' });
  },
  brick(p, f) {
    flame(p, f, 100, 79, 7, 2.5, 11);
    sparks(p, f, 4, [99, 74, 16, 10], ['#fff0a8', '#ffb04a', '#ff6a2a']);
  },
  nimbo(p, f) {
    for (const [x, seed] of [
      [5, 1],
      [23, 40],
      [-13, 71],
    ])
      for (let r = 0; r < 8; r++)
        for (let i = 0; i < 2; i++)
          if (hash(seed + r * 3 + i + Math.floor(f / 2 + hash(r + i)) * 17) > 0.55)
            p.rect(x + 10 + i * 2, 29 + r * 6.4 + 2, 1, 1, '#1c2032');
    if (mod(f, 34) < 2) p.rect(104, 41, 8, 2, '#132a4a');
    if (mod(f, 40) < 3) {
      p.rect(149, 63, 1, 2, '#ffffff');
      p.rect(148, 65, 1, 2, '#ffffff');
    }
  },
  mop(p, f) {
    /* the fans of the computer and its lights */
    const spin = mod(f, 4);
    for (const [cx, cy] of FANS)
      for (let k = 0; k < 4; k++) {
        const a = ((k + spin / 4) * Math.PI) / 2;
        p.put(cx + Math.round(Math.cos(a) * 2), cy + Math.round(Math.sin(a) * 2), '#8fe8ff');
        p.put(cx + Math.round(Math.cos(a)), cy + Math.round(Math.sin(a)), '#4a9ab8');
      }
    for (let i = 0; i < 3; i++) if (hash(i + Math.floor(f / 3) * 5) > 0.4) p.rect(116 + i * 2, 79, 1, 1, '#ffd45e');
    if (mod(f, 6) < 3) p.rect(90, 55, 2, 1, '#fff0d0');
    /* warm air over it, for the socks */
    for (const [x, k] of [
      [116, 0],
      [121, 5],
      [126, 2],
    ]) {
      const u = mod(f + k * 2, 14);
      if (u < 9) p.rect(x + (mod(f + k, 6) < 3 ? 0 : 1), 48 - u, 1, 2, '#ffffff70');
    }
  },
  lump(p, f) {
    /* the goldfish goes round. It has seen things */
    const u = Math.sin(f / 10),
      left = Math.cos(f / 10) < 0;
    p.art(41 + u * 3, 58 + Math.round(Math.sin(f / 6)), left ? ['.ff.f', 'fkfff', '.ff.f'] : ['f.ff.', 'fffkf', 'f.ff.'], {
      f: '#ff9a3c',
      k: INK,
    });
    p.put(46, 62 - mod(f / 3, 8), '#d8f6ff');
    /* somebody looks out of the small door now and then */
    const n = mod(f, 90);
    if (n > 50 && n < 74) p.art(64, 73, ['g.g', 'ggg', 'kgk'], { g: '#b9aec6', k: INK });
  },
  noodle(p, f) {
    /* something runs through his plan, box by box */
    const n = Math.floor(f / 2) % 30;
    NOODLES.forEach(([, l], i) => {
      const at = n - (i < 2 ? 2 : 13);
      if (at < 0 || at > 8) return;
      const u = (at / 8) * 3,
        k = Math.min(2, Math.floor(u)),
        [x, y] = [0, 1].map(q => l[k][q] + (l[k + 1][q] - l[k][q]) * (u - k));
      p.rect(x - 0.5, y - 0.5, 2, 2, '#ffffff');
    });
    /* and on the screen a picture comes out of the noise, again and again */
    const done = mod(f, 60) / 60;
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 8; x++) {
        const clear = hash(x * 5 + y * 11) < done * 1.25,
          sun = Math.hypot(x - 5, y - 1.5) < 1.3;
        p.rect(
          113 + x * 2,
          49 + y * 2,
          2,
          2,
          clear
            ? sun
              ? '#fff0c0'
              : y > 2
                ? '#e0a080'
                : '#6a5ab0'
            : ['#64b5f6', '#ff7a7a', '#ffd24a', '#7fcf8d', '#b39ddb', '#5b5678'][
                Math.floor(hash(x + y * 9 + Math.floor(f / 2) * 3) * 6)
              ],
        );
      }
    for (let i = 0; i < 2; i++) fumes(p, f, 118 + i * 5, 37, 9, i, '#ffffff');
    /* one of the lights has a bad contact */
    if (hash(Math.floor(f / 2)) > 0.7) p.rect(4, 15, 2, 3, '#7a5a4a');
  },
  nook(p, f) {
    const x = 18 + Math.round(Math.sin(f / 3) * 2);
    p.line(
      [
        [18, 43],
        [x, 60],
      ],
      '#c99b3e',
    );
    p.part(t => t.ell(x + 0.5, 63, 2.5, 2.5, '#ffd45e'), '#6b4a18');
    if (mod(f, 6) < 3) p.rect(99, 53, 2, 1, '#0d1a14');
  },
};
for (const [id, draw] of Object.entries(inside))
  live['room:' + id] = (p, f, below) => {
    p.ox += SIDE;
    draw(p, f, below);
    p.ox -= SIDE;
  };
