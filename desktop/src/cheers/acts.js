/* The big act each of them has: draw(s, t, { who, name, line }) draws the moment t (in seconds) on a picture of any size. For a
   few seconds the stream becomes the place of the one who acts, and the name is made of what belongs there. One pixel is one of
   the mascot, everywhere, so nothing looks blown up. The stream lies behind the picture: it can be covered, but never moved */
import { basalt, blinds, brickAt, clouds, dim, leaves, steam, wall } from './covers.js';
import { cut } from './letters.js';
import { bounce, clamp, ease, ink, lerp, luck, mix, out, upTo } from './stage.js';
import { RED, ribbon, room, title } from './title.js';

const LONG = 6.6,
  LEAVES = 5.3; // when it starts to go
/* the cover comes, opens to the place, comes again and is gone. What is played there gets its own time, from 0 on */
const framed = (cover, scene, play) =>
  Object.assign(
    (s, t, a) => {
      const there = t > 0.65 && t < LEAVES + 0.65;
      if (there) {
        s.place(scene, t);
        play(s, t - 0.9, a, layout(s, a));
      }
      if (t < 1.3) cover(s, t / 0.65, t);
      else if (t > LEAVES) cover(s, (t - LEAVES) / 0.65, t);
    },
    { scene },
  );
/* where the name, the line and the one who acts are, so that none is in front of another */
const layout = (s, { name, line }) => {
  const { w, h, ground } = s,
    low = h < 130, // a strip: they stand beside the name instead of below it
    free = low ? h - 4 : ground - 50,
    k = room(s, name, w * (low ? 0.64 : 0.88), Math.max(10, (free - (line ? 24 : 0)) * (low ? 0.75 : 0.62)), 5),
    all = k * 10 + (line ? 24 : 0),
    y = Math.round(low ? Math.max(3 + k, (free - all) * 0.5) : clamp((free - all) * 0.5, 4 + k, h * 0.2));
  return {
    k,
    y,
    low,
    under: y + k * 10 + Math.min(4, k) + 5,
    mid: w * (low ? 0.62 : 0.5),
    at: low ? Math.max(36, w * 0.13) : w / 2,
    w,
    h,
    ground,
  };
};
/* so many seconds between two letters that the last one is there in time */
const each = (l, all, most = 0.16) => Math.min(most, all / Math.max(1, l));
const drops = (s, t, x, y, n, seed, c, force = 1) => {
  if (t < 0 || t > 1.1) return;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * (0.1 + 0.8 * luck(i + seed)),
      v = (40 + 70 * luck(i + seed + 40)) * force;
    s.rect(x + Math.cos(a) * v * t, y + Math.sin(a) * v * t + 120 * t * t, luck(i + seed) > 0.6 ? 2 : 1, 2, c[i % c.length]);
  }
};

/* ---- Moby: the sea comes in, and there it is, with all that lives in it ---- */
const GOLD = {
  face: ['#fff6c2', '#ffe27a', '#ffc83d', '#f59a23'],
  light: '#fffbe6',
  shade: '#c96a1a',
  side: '#8a3f18',
  edge: '#2a1230',
};
const sea = (s, t, a) => {
  const { w, h } = s,
    p = layout(s, a),
    q = t < LEAVES ? out(upTo(0, 1.15, t)) : 1 - ease(upTo(LEAVES, LONG - 0.1, t)),
    top = lerp(h + 6, -14, q),
    wave = x => top + Math.sin(x / 19 + t * 5) * 3.2 + Math.sin(x / 7.3 - t * 6) * 1.4,
    line = Array.from({ length: w }, (_, x) => Math.round(wave(x)));
  s.place('seafloor', t, (x, y) => y >= line[x]);
  const under = y => y > top + 4;
  /* those who swim along with him */
  const n = t - 0.7,
    way = upTo(0, 2, n),
    x = lerp(-60, p.low ? p.at : w * 0.24, out(way)),
    y = p.ground - 3 - Math.sin(way * Math.PI) * h * 0.2;
  title(s, a.name, p.mid, p.y, p.k, GOLD, {
    glint: upTo(2.6, 3.4, t),
    at: (i, r, l) => {
      const e = upTo(1.1 + i * each(l, 0.9), 1.9 + i * each(l, 0.9), t);
      if (!e) return null;
      const X = r.x + r.wide / 2,
        Y = lerp(-p.y - p.k * 14, 0, out(e)) + Math.sin(t * 2.6 + i * 0.8) * 1.6;
      for (let b = 0; b < 3; b++) {
        const up = (n * 0.8 + luck(i * 3 + b)) % 1;
        if (e > 0.3 && under(p.y + Y - up * 24))
          bubble(s, X + Math.sin(up * 9 + b) * 3 + (b - 1) * p.k * 2, p.y + Y - up * 26, 1 + (b % 2));
      }
      return under(p.y + Y) ? { x: Math.sin((1 - e) * 7 + i) * 7 * (1 - e), y: Y } : null;
    },
  });
  if (t < LEAVES + 0.5) ribbon(s, a.line, p.mid, p.under + 2, upTo(2.3, 2.7, t) - upTo(LEAVES - 0.2, LEAVES + 0.1, t), RED);
  if (t > 0.6 && under(p.ground - 60)) {
    const dir = 1;
    if (a.who.pack.little && !p.low)
      for (let i = 0; i < 3; i++) {
        const u = upTo(0.25 + i * 0.16, 2.3 + i * 0.16, n);
        s.kid(a.who.pack, i, u < 1 ? 'walking' : 'happy', t + i * 0.2, lerp(-40, w * (0.62 + i * 0.12), out(u)), p.ground + 1 - Math.sin(u * Math.PI) * h * (0.3 - i * 0.05), { dir }); // prettier-ignore
      }
    s.pet(a.who, way < 1 ? 'fly' : 'party', way < 1 ? t : n - 2, x, way < 1 ? y : p.ground, { dir, rate: way < 1 ? 1.5 : 1 });
    if (way < 1)
      for (let i = 0; i < 9; i++)
        bubble(s, x - 28 - i * 6 - luck(i) * 5, y - 16 + Math.sin(i * 2 + t * 9) * 5, 1 + (i % 3 === 0));
  }
  for (let i = 0; i < 16; i++) {
    const up = (t * (0.16 + luck(i) * 0.14) + luck(i + 5)) % 1,
      by = p.ground - up * h;
    if (under(by)) bubble(s, luck(i + 9) * w + Math.sin(up * 12 + i) * 3, by, i % 4 ? 1 : 2);
  }
  /* the crest */
  if (top > -13)
    for (let i = 0; i < w; i++) {
      const y0 = line[i];
      s.rect(i, y0 - 1, 1, 1, '#ffffff');
      s.rect(i, y0, 1, 2 + (Math.sin(i / 5 + t * 9) > 0.2), '#ffffff');
      s.rect(i, y0 + 3, 1, 2, '#c4f1ff');
      s.rect(i, y0 + 5, 1, 3, '#7fd8f2', 0.75);
      s.rect(i, y0 + 8, 1, 6, '#4fb9e6', 0.4);
      if (luck(i * 3 + Math.floor(t * 12)) > 0.93) s.rect(i, y0 - 2 - luck(i) * 9, 1 + (i % 2), 2, i % 3 ? '#ffffff' : '#a9e6ff');
    }
};
const bubble = (s, x, y, r) => {
  x = Math.round(x);
  y = Math.round(y);
  if (r < 2) return s.rect(x, y, 1, 1, '#d8f7ff');
  for (const [i, j] of [[1, 0], [2, 0], [0, 1], [0, 2], [3, 1], [3, 2], [1, 3], [2, 3]]) s.rect(x + i, y + j, 1, 1, '#bdeeff'); // prettier-ignore
  s.rect(x + 1, y + 1, 1, 1, '#ffffff');
};

/* ---- Gus: he drags a whole other place in over the stream ---- */
const SIGN = {
  face: ['#ffffff', '#ffffff', '#f3f0f5', '#d9d3e2'],
  light: '#ffffff',
  shade: '#b0a7c0',
  side: '#c22f3b',
  edge: '#3a0f22',
};
const pond = (s, t, a) => {
  const { w, h } = s,
    p = layout(s, a),
    pull = upTo(0.45, 1.75, t),
    away = ease(upTo(LEAVES, LONG - 0.15, t)),
    left = t < 3 ? w - Math.round((ease(pull) + Math.sin(pull * Math.PI * 5) * 0.025 * (pull < 1)) * (w + 8)) : -8,
    right = w + 8 - Math.round(away * (w + 20)),
    slack = pull > 0 && pull < 1 ? 7 : 0,
    bend = y => Math.round(Math.sin((y / h) * Math.PI) * slack + Math.sin(y / 9 + t * 9) * (slack ? 1 : 0)),
    seen = (x, y) => x >= left + bend(y) && x < right + (away ? bend(y) : 0);
  s.place('pond', t, seen);
  const n = t - 1.9,
    honk = [3.1, 4.35].map(x => t - x).find(x => x > 0 && x < 0.9);
  title(s, a.name, p.mid, p.y, p.k, SIGN, {
    glint: upTo(4.3, 5, t),
    at: (i, r, l) => {
      const X = r.x + r.wide / 2,
        e = bounce(upTo(i * each(l, 0.5, 0.08), 0.45 + i * each(l, 0.5, 0.08), n));
      if (n < i * each(l, 0.5, 0.08) || !seen(X, p.y)) return null;
      /* his honk goes through the letters like a gust */
      const z = honk === undefined ? 0 : Math.max(0, 1 - Math.abs(honk * w * 1.6 - (X - w * 0.2)) / 40);
      return { y: lerp(-p.y - p.k * 14, 0, e) - z * 9, x: z * 3 };
    },
  });
  ribbon(s, a.line, p.mid, p.under + 2, upTo(0.6, 1, n), RED);
  if (left > 0 || away) for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (!seen(x, y)) s.px[i] = 0;
  /* the hem of it: cloth with loops, as if it hung on a line */
  for (let y = 0; y < h; y++)
    for (const [e, on] of [[left + bend(y), pull > 0 && pull < 1], [right + bend(y), away > 0 && away < 1]])
      if (on) {
        s.rect(e - 3, y, 1, 1, '#3a0f22');
        s.rect(e - 2, y, 4, 1, (y >> 2) % 2 ? '#e0384f' : '#fff6ea');
        s.rect(e + 2, y, 1, 1, '#3a0f22');
        s.rect(e + 3, y, 5, 1, '#1c1730', 0.25);
      } // prettier-ignore
  const at = p.low ? p.at : w * 0.2;
  if (t < 0.45) s.pet(a.who, 'run', t, lerp(w + 40, w - 6, t / 0.45), p.ground, { dir: -1, rate: 2 });
  else if (pull < 1) s.pet(a.who, 'walk', t, Math.max(at, left - 18), p.ground, { dir: -1, rate: 2.4 });
  else if (t < 2.4) s.pet(a.who, 'proud', t - 1.75, at, p.ground, { dir: 1 });
  else if (t < LEAVES) {
    s.pet(a.who, 'honk', t - 2.4, at, p.ground, { dir: 1 });
    if (honk !== undefined)
      for (let i = 0; i < 3; i++) {
        const r = honk * 150 - i * 9;
        if (r > 4)
          for (let j = -12; j <= 12; j++) {
            const an = -0.45 + j * 0.045;
            s.rect(
              at + 26 + Math.cos(an) * r,
              p.ground - 34 + Math.sin(an) * r,
              2,
              2,
              i ? '#ffffff' : '#ffd257',
              Math.min(1, 1.8 - honk * 2),
            );
          }
      }
  } else s.pet(a.who, 'run', t, Math.min(at, right - 14) - Math.max(0, away - 0.9) * 300, p.ground, { dir: -1, rate: 1.6 });
  if (pull > 0 && pull < 1) for (let i = 0; i < 6; i++) dust(s, left - 4 + luck(i) * 10, p.ground, (t * 3 + luck(i + 3)) % 1, i);
};
const dust = (s, x, y, q, i) =>
  s.ball(x + (luck(i) - 0.5) * 16 * q + q * 12, y - q * 8, 3.4 * (1 - q) + 0.6, ['#fff6ea', '#e6d3c4', '#c4a899']);

/* ---- Nimbo: clouds close over the stream, and his lightning writes on the night ---- */
const NEON = {
  face: ['#ffffff', '#d5f6ff', '#8fe3ff', '#4fb4ff'],
  light: '#ffffff',
  shade: '#3a7be0',
  side: '#3b3aa6',
  edge: '#120f38',
};
const bolt = (s, x0, y0, x1, y1, seed) => {
  let [x, y] = [x0, y0];
  const n = Math.max(3, Math.round(Math.abs(y1 - y0) / 9)),
    l = [[x, y]];
  for (let j = 1; j <= n; j++) l.push([lerp(x0, x1, j / n) + (j < n ? (luck(seed + j) - 0.5) * 17 : 0), lerp(y0, y1, j / n)]);
  const run = (thick, c) => {
    [x, y] = l[0];
    for (const [u, v] of l.slice(1)) {
      s.line(x, y, u, v, thick, c);
      [x, y] = [u, v];
    }
  };
  run(5, '#5a6cf0');
  run(3, '#9fe8ff');
  for (const j of [1, 3]) if (l[j]) s.line(...l[j], l[j][0] + (luck(seed + j * 7) - 0.5) * 34, l[j][1] + 13, 1, '#9fe8ff');
  run(1, '#ffffff');
};
const storm = framed(clouds, 'clouds', (s, t, a, p) => {
  const { w } = s,
    hover = Math.sin(t * 3) * 2,
    feet = p.ground - 1 + hover,
    l = s.spread(a.name, p.mid, p.k),
    pause = each(l.length, 1.9, 0.3),
    start = 0.35,
    done = start + pause * l.length;
  dim(s, 0.28 * upTo(0, 0.3, t));
  title(s, a.name, p.mid, p.y, p.k, NEON, {
    glint: upTo(done + 0.6, done + 1.4, t),
    at: i => {
      const ago = t - start - i * pause;
      if (ago < 0) return null;
      const hot = 1 - upTo(0.05, 0.4, ago),
        off = ago > 0.12 && ago < 0.18;
      return {
        y: -hot * 3,
        look:
          hot > 0.5
            ? { face: ['#ffffff'], shade: '#ffffff', side: '#9fe8ff' }
            : off
              ? { face: ['#5a6cf0'], light: '#5a6cf0' }
              : {},
      };
    },
  });
  l.forEach(({ x, wide }, i) => {
    const ago = t - start - i * pause,
      X = x + wide / 2 - p.k / 2;
    /* never more than three of them in a second are bright */
    if (ago > 0 && ago < 0.13) bolt(s, lerp(X, p.mid, 0.3), -4, X, p.y + p.k, i * 11 + Math.floor(ago * 16));
    if (ago > 0 && ago < 0.6)
      for (let j = 0; j < 7; j++) {
        const an = luck(j + i * 9) * 6.28;
        s.star(
          X + Math.cos(an) * ago * 46,
          p.y + p.k * 5 + Math.sin(an) * ago * 34 + ago * ago * 30,
          ago / 0.6,
          '#fff29a',
          1 + (j % 2),
        );
      }
  });
  ribbon(s, a.line, p.mid, p.under + 2, upTo(done, done + 0.4, t), {
    light: '#a58cff',
    full: '#7355e0',
    dark: '#4a33a8',
    edge: '#120f38',
    ink: '#ffffff',
  });
  s.pet(a.who, t < done ? 'thunder' : 'dance', t < done ? 0.8 + ((t * 0.9) % 1.1) : t - done, p.at, feet);
  if (t > done)
    for (let i = 0; i < 14; i++)
      s.star(luck(i) * w, luck(i + 4) * p.ground * 0.8, (t * 0.9 + luck(i + 7)) % 1, i % 2 ? '#fff29a' : '#9fe8ff', 2 + (i % 2));
});

/* ---- Rollo: leaves close, and he licks the paint onto every letter ---- */
const PAINT = [
  ['#ffb3cb', '#ff5f8f', '#c92e68'],
  ['#ffe08a', '#ffb52e', '#d07a14'],
  ['#c5f59a', '#6fd35f', '#358f43'],
  ['#a5ecff', '#45c8ff', '#2283cf'],
  ['#dcc6ff', '#a77bff', '#6c46c9'],
];
const WHITE = { face: ['#ffffff', '#fffaf0', '#ffeccf'], light: '#ffffff', shade: '#e3bf96', side: '#6b3f3a', edge: '#2a1626' };
const splat = (s, x, y, r, ago, n) => {
  const c = PAINT[n % PAINT.length],
    z = r * out(Math.min(1, ago * 6)),
    l = [[0, 0, 0.78]];
  for (let j = 0; j < 9; j++) {
    const an = (j / 9 + luck(n * 5 + j) * 0.08) * 6.28,
      far = 0.62 + 0.45 * luck(n * 7 + j);
    l.push([Math.cos(an) * far, Math.sin(an) * far * 0.85, 0.14 + 0.2 * luck(n + j * 3)]);
  }
  const runs = [0, 1, 2].map(j => [(luck(n * 3 + j) - 0.5) * 1.1, Math.min(1, ago * 0.8) * (0.5 + luck(n + j * 5) * 0.9)]);
  for (const [grow, dy, col] of [[1, 0, '#2a1626'], [0, 0, c[2]], [-1, -1, c[1]]]) {
    for (const [u, v, q] of l) s.disc(x + u * z, y + v * z + dy, Math.max(0.5, q * z + grow), col);
    for (const [u, d] of runs) {
      s.rect(x + u * z - 1 - grow, y + dy, 3 + 2 * grow, z * (0.5 + d) + grow, col);
      s.disc(x + u * z, y + z * (0.5 + d) + dy, 2 + grow, col);
    }
  }
  s.rect(x - z * 0.45, y - z * 0.5, Math.max(1, z * 0.3), 1, c[0]);
  s.rect(x - z * 0.55, y - z * 0.5 + 1, 1, Math.max(1, z * 0.2), c[0]);
}; // prettier-ignore
const paint = framed(leaves, 'rainforest', (s, t, a, p) => {
  const { w } = s,
    x = p.low ? p.at : w * 0.16,
    l = s.spread(a.name, p.mid, p.k),
    pause = each(l.length, 2.1, 0.32),
    done = 0.35 + l.length * pause + 0.15,
    mouth = [x + 25, p.ground - 14];
  let hit = null;
  l.forEach(({ x: X, wide }, i) => {
    const ago = t - 0.35 - i * pause,
      at = [X + wide / 2 - p.k / 2, p.y + p.k * 5];
    if (ago > pause * 0.45) splat(s, ...at, p.k * 6 + 3, ago - pause * 0.45, i);
    if (ago > 0 && ago < pause) hit = [...at, Math.sin((ago / pause) * Math.PI)];
  });
  title(s, a.name, p.mid, p.y, p.k, WHITE, {
    glint: upTo(done + 0.5, done + 1.3, t),
    at: i => {
      const ago = t - 0.35 - (i + 0.45) * pause;
      if (ago < 0) return null;
      return {
        y: -Math.sin(Math.min(1, ago * 3.4) * Math.PI) * 5 - Math.max(0, Math.sin((t - done) * 7 - i * 0.6)) * 3 * (t > done),
      };
    },
  });
  ribbon(s, a.line, p.mid + w * 0.04, p.under + 8, upTo(done, done + 0.4, t), {
    light: '#ffd87a',
    full: '#ff9d2e',
    dark: '#d0661a',
    edge: '#2a1626',
    ink: '#fffaf0',
  });
  s.pet(a.who, t < done ? 'lick-out' : 'party', t < done ? 9 : t - done, x, p.ground, { dir: 1, hold: t < done });
  /* the tongue bends on its way up, as tongues do */
  if (hit && t < done) {
    const [hx, hy, q] = hit,
      [ex, ey] = [lerp(mouth[0], hx, q), lerp(mouth[1], hy, q)],
      [cx, cy] = [lerp(mouth[0], ex, 0.75), mouth[1] + 5 * q];
    for (const [r, c] of [
      [2.4, '#6b1d3a'],
      [1.4, '#ff7a9c'],
      [0.4, '#ffb3c6'],
    ]) {
      for (let i = 0; i <= 70; i++) {
        const z = i / 70,
          o = r * (1 - z * 0.25);
        s.disc(
          (1 - z) ** 2 * mouth[0] + 2 * z * (1 - z) * cx + z * z * ex,
          (1 - z) ** 2 * mouth[1] + 2 * z * (1 - z) * cy + z * z * ey - (r < 1 ? 1 : 0),
          o,
          c,
        );
      }
      if (r > 1) s.disc(ex, ey, r + 1.6, c);
    }
    s.rect(ex - 2, ey - 2, 2, 1, '#ffe1ea');
  }
  if (t > done) for (let i = 0; i < 26; i++) flake(s, i, t - done, PAINT[i % 5][1]);
});
const flake = (s, i, t, c) => {
  const y = -6 + t * (26 + luck(i) * 22) - luck(i + 9) * 40;
  if (y > -4) s.rect(luck(i + 3) * s.w + Math.sin(t * 3 + i) * 7, y, 1 + Math.round(Math.abs(Math.sin(t * 5 + i)) * 2), 2, c);
};

/* ---- Bruno: steam, his hot spring, and a lantern for every letter ---- */
const lantern = (s, x, y, wide, high, lit, n) => {
  const half = Math.round(wide / 2),
    ramp = lit ? ['#fff0b0', '#ffc95c', '#ff9a3d', '#e8602c'] : ['#a35a48', '#8a4640', '#713839', '#5a2c33'];
  if (lit) for (let r = 3; r > 0; r--) s.disc(x, y + high / 2, half + 2 + r * 3, '#ffb45a', 0.09, 1);
  s.rect(x - 3, y - 3, 7, 3, '#2a1420');
  s.rect(x - 2, y - 2, 5, 1, '#6a4a3a');
  for (let j = 0; j < high; j++) {
    const v = (j + 0.5) / high,
      e = Math.round(half * Math.min(1, 0.72 + Math.sin(v * Math.PI) * 0.42)),
      rib = j % 5 === 4;
    s.rect(x - e, y + j, e * 2 + 1, 1, '#2a1420');
    for (let i = -e + 1; i < e; i++) {
      const d = Math.abs(i / e),
        q = clamp(Math.floor(d * d * 4 + ((i + j) & 1) * 0.5), 0, 3);
      s.dot(x + i, y + j, ink(rib ? ramp[Math.min(3, q + 1)] : ramp[q]));
    }
  }
  s.rect(x - half * 0.7, y - 1, half * 1.4 + 1, 1, '#2a1420');
  s.rect(x - 3, y + high, 7, 2, '#2a1420');
  s.rect(x, y + high + 2, 1, 5, '#ffcf5a');
  s.rect(x - 1, y + high + 4 + (n % 2), 3, 2, '#e0384f');
};
const INKED = { face: ['#5a1a22'], bare: true };
const bath = framed(steam, 'spring', (s, t, a, p) => {
  const { w } = s,
    n = s.letters(a.name).length,
    k = room(s, a.name, w * (p.low ? 0.7 : 0.94) - n * 9, p.low ? p.h - (a.line ? 52 : 34) : p.ground - 92, 3),
    l = s.spread(a.name, p.mid, k),
    pad = Math.min(9, (w * (p.low ? 0.7 : 0.94) - s.wide(a.name, k)) / n), // many letters hang close together
    pause = each(n, 1.3, 0.16),
    high = k * 10 + 8,
    done = 1 + pause * n,
    rope = x => 5 + Math.round(9 * (1 - ((x - p.mid) / (w / 2)) ** 2)),
    down = bounce(upTo(0, 0.7, t));
  for (let x = 0; x < w; x++) {
    s.rect(x, rope(x) - 30 * (1 - down), 1, 2, '#2a1420');
    if (x % 4 < 2) s.rect(x, rope(x) - 30 * (1 - down), 1, 1, '#b98a5a');
  }
  l.forEach(({ g, x, wide }, i) => {
    if (!g.w) return;
    const X = Math.round(x + wide / 2 - k / 2 + (i - (n - 1) / 2) * pad),
      swing = Math.round(Math.sin(t * 2.4 + i * 0.7) * 1.2 + Math.sin(t * 9) * 3 * (1 - upTo(0.4, 1.4, t))),
      Y = Math.round(lerp(-high - 20, rope(X) + 6, down)),
      ago = t - 0.9 - i * pause,
      lit = ago > 0 && !(ago > 0.08 && ago < 0.14);
    s.rect(X, Y - 6, 1, 4, '#2a1420');
    lantern(s, X + swing, Y, Math.max(k * 7, wide) + Math.min(7, Math.max(2, pad)), high, lit, i);
    title(
      s,
      cut(a.name)[i],
      X + swing + k / 2,
      /* in the middle of it, only a line or a dot is where it is in a word */
      Y + (g.rows.length > 3 ? ((high - g.rows.length * k) >> 1) - g.top * k : (high - 10 * k) >> 1),
      k,
      lit ? INKED : { ...INKED, face: ['#2f141d'] },
    );
    if (ago > 0 && ago < 0.5) s.star(X + swing + 5, Y + 3, ago / 0.5, '#fff6c2', 3);
  });
  ribbon(s, a.line, p.mid, Math.min(rope(p.mid) + high + 17, p.h - 19), upTo(done, done + 0.4, t), {
    light: '#7fb6e6',
    full: '#3f78c0',
    dark: '#2a5291',
    edge: '#1a1a38',
    ink: '#ffffff',
  });
  s.pet(a.who, t < 3 ? 'soak' : 'cheer', t, p.at, p.ground, { dir: 1 });
  if (a.who.pack.little && !p.low)
    for (const [i, x] of [0.2, 0.8, 0.9].entries())
      s.kid(a.who.pack, i, 'happy', t + i * 0.2, w * x, p.ground + 1, { dir: i ? -1 : 1 });
  for (let i = 0; i < 26; i++) {
    const q = (t * (0.13 + luck(i) * 0.1) + luck(i + 5)) % 1,
      [x, y] = [luck(i + 2) * w * 1.2 - q * 40 + Math.sin(q * 14 + i) * 6, q * p.h];
    s.rect(x, y, 2, 1, '#ffc2d8');
    s.rect(x + (Math.sin(q * 30 + i) > 0 ? 1 : 0), y + 1, 1, 1, '#f08fb4');
  }
});

/* ---- Brick: a wall, a building site behind it, and the crane brings the name ---- */
const YELLOW = {
  face: ['#fff2a0', '#ffd93d', '#ffc21f', '#f2a012'],
  light: '#fffbd6',
  shade: '#c97a10',
  side: '#7a3f1c',
  edge: '#2a1620',
};
const site = framed(wall, 'site', (s, t, a, p) => {
  const { w } = s,
    wide = Math.min(w * (p.low ? 0.7 : 0.96), s.wide(a.name, p.k) + 22),
    left = Math.round(p.mid - wide / 2),
    q = bounce(upTo(0.1, 1.1, t)),
    sway = Math.sin(t * 3.2) * 2.2 * (1 - upTo(0.6, 3.4, t)) + Math.sin(t * 1.7) * 0.5,
    Y = Math.round(lerp(-p.k * 14 - 30, p.y, q)),
    beam = Y + p.k * 10 + Math.min(4, p.k),
    tilt = x => Math.round(((x - p.mid) / (wide / 2)) * sway),
    n = s.letters(a.name).length;
  /* chains up to the hook */
  for (const d of [-1, 1]) {
    const x = Math.round(p.mid + d * (wide / 2 - 6));
    for (let y = -2; y < beam + tilt(x); y++) {
      const X = x - d * Math.max(0, Math.round((beam - y) * 0.06));
      s.rect(X - 1, y, 3, 1, '#2a1620');
      if (y % 4 < 3) s.rect(X, y, 1, 1, y % 4 === 1 ? '#e8edf5' : '#9aa4b8');
    }
  }
  /* a steel beam in the colours of a site */
  for (let i = 0; i < wide; i++) {
    const x = left + i,
      y = beam + tilt(x);
    s.rect(x, y, 1, 9, '#2a1620');
    if (i === 0 || i >= wide - 1) continue;
    s.rect(x, y + 1, 1, 7, (((i + 40) / 5) | 0) % 2 ? '#ffc21f' : '#38303f');
    for (let j = 1; j < 8; j++)
      s.rect(
        x,
        y + j,
        1,
        1,
        (((i + j + 40) / 6) | 0) % 2 ? (j < 2 ? '#fff2a0' : j > 6 ? '#d08a10' : '#ffc21f') : j < 2 ? '#6b6075' : '#38303f',
      );
  }
  title(s, a.name, p.mid, Y, p.k, YELLOW, {
    glint: upTo(2.5, 3.3, t),
    at: (i, r) => {
      /* he bangs, and they all jump */
      const z = [1.6, 2.2].map(b => t - b - i * 0.02).find(b => b > 0 && b < 0.3);
      return { y: tilt(r.x + r.wide / 2) - (z ? Math.sin((z / 0.3) * Math.PI) * 6 : 0) };
    },
  });
  if (n) ribbon(s, a.line, p.mid, beam + (p.low ? 9 : 14), upTo(1.9, 2.3, t), RED);
  const x = p.at;
  s.pet(a.who, t < 2.4 ? 'hammer' : 'party', t < 2.4 ? t + 2 : t - 2.4, x, p.ground, { dir: 1 });
  if (a.who.pack.little && !p.low)
    for (const [i, u] of [0.37, 0.75].entries())
      s.kid(a.who.pack, i, 'happy', t + i * 0.3, w * u, p.ground + 1, { dir: i ? -1 : 1 });
  if (t < 0.9)
    for (let i = 0; i < 9; i++) {
      const u = t * 1.1;
      brickAt(s, luck(i) * w, p.ground - 40 * u * (1 + luck(i + 3)) + 160 * u * u - 3, 9, 6, i);
      dust(s, luck(i + 6) * w, p.ground, u, i);
    }
  if (t > 2.4)
    (s.confetti((t - 2.4) * 1.1, w * 0.1, p.ground, 34, 5, 0.62), s.confetti((t - 2.4) * 1.1, w * 0.9, p.ground, 34, 70, 0.62));
});

/* ---- Nook: the blinds go down, and up again on his street, where a sign lights up ---- */
const TUBES = [['#ffe3f1', '#ff6fb0', '#c42d78'], ['#dffbff', '#58dcff', '#2089c4'], ['#fff6cf', '#ffcf4a', '#cf861c']]; // prettier-ignore
const street = framed(blinds, 'street', (s, t, a, p) => {
  const { w } = s,
    wide = Math.min(w * (p.low ? 0.72 : 0.97), s.wide(a.name, p.k) + 20),
    high = p.k * Math.max(10, ...s.letters(a.name).map(g => g.top + g.rows.length)) + 16,
    left = Math.round(p.mid - wide / 2),
    top = Math.max(1, p.y - 7),
    n = s.letters(a.name).length,
    pause = each(n, 1.5, 0.2),
    done = 0.6 + pause * n;
  /* the sign: a frame of steel, a dark board, and bulbs around it */
  for (const x of [left + 12, left + wide - 15]) {
    s.rect(x - 1, 0, 5, top, '#120f24');
    s.rect(x, 0, 2, top, '#6d6690');
  }
  s.rect(left - 1, top - 1, wide + 2, high + 2, '#120f24');
  s.rect(left, top, wide, high, '#8d86b0');
  s.rect(left, top + high - 1, wide, 1, '#4d4670');
  s.rect(left + 2, top + 2, wide - 4, high - 4, '#120f24');
  s.rect(left + 3, top + 3, wide - 6, high - 6, '#1f1a3a');
  for (let y = top + 6; y < top + high - 4; y += 5) s.rect(left + 3, y, wide - 6, 1, '#282249');
  const l = s.spread(a.name, p.mid, p.k);
  /* the glow lies on the board before the tubes do */
  l.forEach(({ x, wide: v }, i) => {
    const ago = t - 0.6 - i * pause;
    if (ago > 0) for (let r = 3; r > 0; r--) s.disc(x + v / 2, p.y + p.k * 5 + 1, p.k * (3 + r * 1.6), TUBES[i % 3][1], 0.1);
  });
  title(
    s,
    a.name,
    p.mid,
    p.y + 1,
    p.k,
    {},
    {
      at: i => {
        const ago = t - 0.6 - i * pause,
          on = ago > 0 && !(ago > 0.07 && ago < 0.12) && !(ago > 0.2 && ago < 0.24),
          c = TUBES[i % 3];
        return {
          look: on
            ? { face: [c[0], c[0], c[1], c[1]], light: '#ffffff', shade: c[1], side: c[2], edge: '#120f24' }
            : { face: ['#4a4470'], light: '#5f588a', shade: '#3a3560', side: '#2c2850', edge: '#120f24' },
        };
      },
    },
  );
  if (t > done) {
    const m = Math.round((wide - 6) / 8),
      f = Math.floor(t * 6);
    for (let i = 0; i <= m; i++)
      for (const y of [top + 1, top + high - 3]) {
        const on = (i + f) % 3 > 0;
        s.rect(left + 2 + (i * (wide - 6)) / m, y, 2, 2, on ? '#fff2b0' : '#9a6a2a');
      }
  }
  ribbon(s, a.line, p.mid, top + high + 5, upTo(done, done + 0.4, t), {
    light: '#ff8fbd',
    full: '#d9417f',
    dark: '#9c2560',
    edge: '#1a1030',
    ink: '#ffffff',
  });
  s.pet(a.who, t < done ? 'idle' : 'party', t < done ? t : t - done, p.at, p.ground);
  if (a.who.pack.little && !p.low)
    for (const [i, u] of [0.22, 0.78].entries())
      s.kid(a.who.pack, i, t < done ? 'resting' : 'happy', t + i * 0.3, w * u, p.ground + 1, { dir: i ? -1 : 1 });
  if (t > done) rockets(s, t - done, p.ground * 0.5);
});
const rockets = (s, t, low) => {
  for (let i = 0; i < 7; i++) {
    const ago = t - i * 0.42,
      x = s.w * (i % 2 ? 0.06 + luck(i) * 0.16 : 0.78 + luck(i) * 0.16),
      y = low * (0.35 + luck(i + 3) * 0.5),
      c = PAINT[i % 5];
    if (ago < 0 || ago > 1.5) continue;
    if (ago < 0.4) {
      s.rect(x, lerp(s.ground - 20, y, out(ago / 0.4)), 1, 5, '#fff2b0');
      continue;
    }
    const q = (ago - 0.4) / 1.1;
    for (let j = 0; j < 26; j++) {
      const an = (j / 13) * 6.28 + (j > 12 ? 0.2 : 0),
        r = out(q) * (j > 12 ? 12 : 24);
      if (q < 0.8 || (j + Math.floor(t * 20)) % 2)
        s.rect(
          x + Math.cos(an) * r,
          y + Math.sin(an) * r + q * q * 12,
          q < 0.5 ? 2 : 1,
          q < 0.5 ? 2 : 1,
          c[q < 0.3 ? 0 : q < 0.65 ? 1 : 2],
        );
    }
  }
};

/* ---- Salty: pillars shoot up, and in his cave the name comes out of the lava ---- */
const HOT = ['#fffbd0', '#ffe45c', '#ffb02e', '#ff7326'],
  COLD = ['#f1ecff', '#cbc3e2', '#a398c0', '#ff9a3d'];
const lava = framed(basalt, 'cave', (s, t, a, p) => {
  const { w } = s,
    pool = p.ground - 18,
    glow = 0.5 + 0.5 * Math.sin(t * 5);
  dim(s, 0.2 * upTo(0, 0.4, t), '#1a0708');
  for (let i = 0; i < 40; i++) {
    const q = (t * (0.3 + luck(i) * 0.35) + luck(i + 8)) % 1;
    s.rect(
      luck(i + 3) * w + Math.sin(q * 11 + i) * 6,
      pool - q * pool,
      q < 0.5 && i % 3 === 0 ? 2 : 1,
      q < 0.5 ? 2 : 1,
      q < 0.35 ? '#fff0a0' : q < 0.7 ? '#ffb02e' : '#ff7326',
      1 - q * 0.6,
    );
  }
  title(
    s,
    a.name,
    p.mid,
    p.y,
    p.k,
    {},
    {
      glint: upTo(3.1, 3.9, t),
      at: (i, r, l) => {
        const at = 0.35 + (Math.abs(i - (l - 1) / 2) / l) * 0.9,
          q = out(upTo(at, at + 0.75, t)),
          cool = upTo(at + 0.7, at + 1.5, t),
          X = r.x + r.wide / 2;
        if (!q) return null;
        if (q < 0.9) drops(s, t - at, X, pool, 9, i * 13, ['#ffe45c', '#ff9a2e', '#ff7326'], 0.9);
        if (cool < 0.8) for (let j = 0; j < 3; j++) s.rect(X + (luck(i * 5 + j) - 0.5) * r.wide, lerp(pool, p.y, q) + p.k * 11 + ((t * 40 + j * 9 + i * 5) % 18), 1, 3, '#ffb02e'); // prettier-ignore
        return {
          y: lerp(pool + 6 - p.y, 0, q) + (cool >= 1 ? 0 : Math.sin(t * 6 + i) * 0.8),
          look: {
            face: HOT.map((c, n) => mix(c, COLD[n], cool)),
            light: '#ffffff',
            shade: mix('#ff5a1f', '#ff7326', cool),
            side: mix('#c4340f', '#a32a12', cool),
            edge: mix('#4a0f08', '#1a0d18', cool),
            /* what is still hot shines through the cracks */
            paint: (x, y) => {
              if (cool < 0.4) return 0;
              const z = Math.abs(Math.sin(x * 0.55 + Math.sin(y * 0.9 + i * 2) * 1.6) + Math.sin(y * 0.6 + i));
              return z < 0.09 ? mix('#ff7326', '#ffe45c', glow) : 0;
            },
          },
        };
      },
    },
  );
  ribbon(s, a.line, p.mid, p.under + 3, upTo(2, 2.4, t), RED);
  s.pet(a.who, t < 2.3 ? 'cast' : 'cheer', t < 2.3 ? t : t - 2.3, p.at, p.ground, { dir: 1 });
  if (a.who.pack.little && !p.low)
    for (const [i, u] of [0.3, 0.7].entries())
      s.kid(a.who.pack, i, 'happy', t + i * 0.3, w * u, p.ground + 1, { dir: i ? -1 : 1 });
});

/* ---- everybody else, your own mascots too: a roof in the city at night, and fireworks ---- */
const fireworks = framed(clouds, 'city', (s, t, a, p) => {
  rockets(s, t - 0.2, p.ground * 0.5);
  rockets(s, t - 2.3, p.ground * 0.5);
  title(s, a.name, p.mid, p.y, p.k, GOLD, {
    glint: upTo(1.9, 2.7, t),
    at: (i, r, l) => {
      const e = upTo(0.3 + i * each(l, 0.8), 0.75 + i * each(l, 0.8), t);
      return e ? { y: lerp(-p.y - p.k * 14, 0, bounce(e)) - Math.max(0, Math.sin(t * 5 - i * 0.6)) * 2 * (t > 2) } : null;
    },
  });
  ribbon(s, a.line, p.mid, p.under + 2, upTo(1.5, 1.9, t), RED);
  s.pet(a.who, 'party', t, p.at, p.ground);
});

/* scene: the place in it, which takes a moment to draw for the first time */
const act = (draw, ...sounds) => ({ draw, long: LONG, sounds, scene: draw.scene });
export const ACTS = {
  moby: act(
    Object.assign(sea, { scene: 'seafloor' }),
    [0, 'waves'],
    [1.1, 'splash'],
    [1.8, 'bubbles'],
    [2.7, 'tada'],
    [5.3, 'waves'],
  ),
  gus: act(Object.assign(pond, { scene: 'pond' }), [0.5, 'strain'], [1.8, 'thump'], [3.1, 'fanfare'], [5.3, 'whoosh']),
  nimbo: act(storm, [0.1, 'wind'], [1.3, 'boom'], [2.2, 'crack'], [3.3, 'tada'], [5.4, 'wind']),
  rollo: act(paint, [0.1, 'whoosh'], [1.4, 'splash'], [2, 'splash'], [2.7, 'splash'], [3.5, 'tada'], [5.3, 'whoosh']),
  bruno: act(bath, [0.1, 'wind'], [1.8, 'magic'], [3.1, 'fanfare'], [5.3, 'wind']),
  brick: act(site, [0.1, 'thump'], [0.4, 'thump'], [0.7, 'crumble'], [2.5, 'thump'], [3.1, 'thump'], [3.3, 'tada']),
  nook: act(street, [0.1, 'slide'], [1.5, 'startup'], [3.1, 'levelup'], [3.6, 'boom'], [4.4, 'crackle'], [5.3, 'slide']),
  cobble: act(lava, [0, 'crumble'], [1.3, 'boom'], [2.1, 'magic'], [3, 'tada'], [5.3, 'crumble']),
};
export const OTHER = act(fireworks, [0.1, 'wind'], [1.5, 'boom'], [2.2, 'crackle'], [2.6, 'tada'], [3.6, 'boom']);
export const actOf = id => (Object.hasOwn(ACTS, id) ? ACTS[id] : OTHER);
