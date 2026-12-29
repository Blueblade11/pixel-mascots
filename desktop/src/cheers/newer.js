/* The big acts of Dunk, Mop, Lump and Noodle. How they are made is described in acts.js */
import { dunes, quilt, reeds, wool } from './covers.js';
import { each, framed } from './frame.js';
import { bounce, clamp, ease, ink, lerp, luck, mix, out, upTo } from './stage.js';
import { RED, ribbon, room, title } from './title.js';

const kids = (s, t, a, p, l, state = 'happy') => {
  if (a.who.pack.little && !p.low)
    for (const [i, u] of l.entries()) s.kid(a.who.pack, i, state, t + i * 0.3, s.w * u, p.ground + 1, { dir: u < 0.5 ? 1 : -1 });
};

/* ---- Dunk: a flock of ducks brings the name over the river, one letter each ---- */
/* w: wings, W: their light edge, b: back, g: head, k: ring, o: bill */
const DUCK = {
  body: ['...........gg..', '..........gegoo', '.nbbbbbbbkgggoo', 'nnbbbbbbbkgg...', '..bbccccccc....', '....cccc.......'],
  up: ['..W............', '..WwW..........', '...wwW.........', '...wwwW........', '....wwww.......'],
  mid: ['WWwwww.........', '.WWwwwww.......'],
  down: ['....wwww.......', '...wwwW........', '...wwW.........', '..wwW..........'],
};
const PLUME = { g: '#2f9a5f', e: '#0f1a24', k: '#f6f2ea', o: '#f2b23a', n: '#4a3a44', b: '#a9745a', c: '#d9d2cc', w: '#8f8a9c', W: '#4a68c8', x: '#241a2c' }; // prettier-ignore
const art = (s, rows, x, y, c, edge) => {
  const on = (i, j) => rows[j]?.[i] && rows[j][i] !== '.';
  for (let j = -1; j <= rows.length; j++)
    for (let i = -1; i <= rows[0].length; i++)
      if (on(i, j)) s.dot(Math.round(x) + i, Math.round(y) + j, ink(c[rows[j][i]]));
      else if (edge && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1)))
        s.dot(Math.round(x) + i, Math.round(y) + j, ink(edge));
};
const duck = (s, x, y, f) => {
  const beat = f % 4,
    w = beat === 0 ? DUCK.up : beat === 2 ? DUCK.down : DUCK.mid;
  if (beat !== 2) art(s, w, x - 7, y - (beat ? 1 : 4), PLUME, PLUME.x);
  art(s, DUCK.body, x - 7, y, PLUME, PLUME.x);
  if (beat === 2) art(s, w, x - 7, y + 2, PLUME, PLUME.x);
  else art(s, w.slice(-1), x - 7, y, PLUME);
};
const SKY = { face: ['#ffffff', '#fff7e2', '#ffe2a8', '#ffc46a'], light: '#ffffff', shade: '#d98a3a', side: '#9a4a2c', edge: '#2a1430' }; // prettier-ignore
export const flock = framed(reeds, 'river', (s, t, a, p) => {
  const n = s.letters(a.name).length,
    k = room(s, a.name, s.w * (p.low ? 0.64 : 0.88), (p.low ? p.h - (a.line ? 56 : 36) : p.ground - 104) * 0.9, 4),
    y = Math.max(p.y, 27) + (p.low ? 0 : 5),
    skip = Math.ceil(17 / Math.max(6, s.wide(a.name, k) / Math.max(1, n))), // short of room, one duck carries two or three
    at = i => {
      /* the last letter flies in front, for they come from the left */
      const late = (n - 1 - Math.floor(i / skip) * skip) * each(n, 0.8, 0.12),
        q = out(upTo(0.1 + late, 1.7 + late, t)),
        j = Math.floor(i / skip);
      return { x: lerp(-s.w * 1.05, 0, q), y: lerp(18, 0, q) + Math.sin(t * 3.1 + j * 0.9) * 2 + (j % 2) * 3, q };
    },
    l = s.spread(a.name, p.mid, k);
  for (let i = 0; i < n; i += skip) {
    const g = l.slice(i, i + skip).filter(r => r.g.w),
      m = at(i);
    if (!g.length) continue;
    const [x0, x1] = [g[0].x + m.x, g.at(-1).x + g.at(-1).wide - k + m.x],
      x = (x0 + x1) / 2,
      Y = y + m.y - 21 - Math.sin(t * 13 + i) * 1.2;
    for (const e of [x0 + k, x1 - k * 1.5]) s.line(x, Y + 5, e, y + m.y + 2, 1, '#fff7e2');
    duck(s, x, Y, Math.floor(t * 13 + i * 1.7));
  }
  title(s, a.name, p.mid, y, k, SKY, { at: i => at(i), glint: upTo(2.7, 3.5, t) });
  /* a feather or two is lost on the way */
  for (let i = 0; i < 7; i++) {
    const q = upTo(0.7 + i * 0.35, 4 + i * 0.35, t);
    if (q > 0 && q < 1) {
      const [x, f] = [s.w * (0.15 + luck(i) * 0.7) + Math.sin(q * 15 + i) * 8, y + 18 + q * (p.ground - y - 20)];
      s.rect(x, f, 4, 1, '#ffffff');
      s.rect(x + 1, f + 1, 2, 1, '#c9ced8');
    }
  }
  ribbon(s, a.line, p.mid, y + k * 10 + 14, upTo(2.3, 2.7, t), RED);
  s.pet(a.who, t < 1.9 ? 'wave' : t < 3.2 ? 'bow' : 'party', t < 1.9 ? t : t < 3.2 ? t - 1.9 : t - 3.2, p.at, p.ground, {
    dir: 1,
  });
  kids(s, t, a, p, [0.22, 0.3, 0.78]);
});

/* ---- Mop: the name is knitted, and the thread comes from the ball he looks for ---- */
const YARN = [['#ff9db0', '#e8566f', '#b8324f'], ['#ffe6a0', '#ffc13f', '#d48a1c'], ['#a6f0dc', '#3fc4aa', '#238a80'], ['#fff8ee', '#efdcc8', '#c5a58e']]; // prettier-ignore
const stitch = (x, y, row) => {
  /* each stitch is a small v, and the rows change their colour */
  const c = YARN[[0, 0, 3, 1, 1, 3, 2, 2][clamp(Math.floor(row * 8), 0, 7)]],
    u = ((x % 4) + 4) % 4,
    v = (((y + (u === 0 || u === 3 ? 1 : 0)) % 3) + 3) % 3;
  return ink(v === 0 ? c[2] : u < 2 ? c[0] : c[1]);
};
export const knit = framed(wool, 'pasture', (s, t, a, p) => {
  const wide = s.wide(a.name, p.k),
    from = p.mid - wide / 2 - 3,
    above = p.k * Math.min(0, ...s.letters(a.name).map(g => g.top)), // some letters reach higher than ours
    top = p.y - 4 + above,
    high = p.k * Math.max(10, ...s.letters(a.name).map(g => g.top + g.rows.length)) + 12 - above,
    rows = Math.min(9, Math.ceil(high / 3)),
    q = upTo(0.25, 2.7, t) * rows,
    row = Math.floor(q),
    along = row % 2 ? 1 - (q % 1) : q % 1,
    tall = high / rows,
    x = from + (wide + 6) * along,
    y = top + high - (row + 0.5) * tall,
    done = q >= rows,
    there = (X, Y) => {
      const r = Math.floor((top + high - Y) / tall);
      return done || r < row || (r === row && (row % 2 ? X >= x : X <= x));
    },
    /* the ball gets smaller while it rolls about */
    big = lerp(17, 7, upTo(0.2, 2.7, t)),
    bx = p.at + (p.low ? 26 : 62) + Math.sin(t * 2.2) * (p.low ? 6 : 24) * (1 - upTo(2.6, 3.2, t)),
    by = p.ground - big + 1;
  if (!done && t > 0) {
    /* the thread hangs from the needles down to it */
    for (let i = 0; i <= 90; i++) {
      const u = i / 90,
        X = lerp(x, bx, ease(u)),
        Y = lerp(y, by, u) + Math.sin(u * Math.PI) * 16 + Math.sin(u * 9 + t * 7) * 1.5;
      s.rect(X, Y, 2, 2, i % 4 < 2 ? '#e8566f' : '#b8324f');
    }
  }
  title(s, a.name, p.mid, p.y, p.k, { face: ['#efdcc8'], light: '#fff8ee', shade: '#a33a50', side: '#8a2c48', edge: '#2e1226', paint: (X, Y, i, r) => stitch(X, Y, r) }, { show: there, glint: upTo(3, 3.8, t) }); // prettier-ignore
  if (!done && t > 0.2) {
    const c = Math.sin(t * 34) * 3;
    for (const d of [-1, 1]) {
      s.line(x, y, x + d * 15, y - 15 + d * c, 3, '#3a1c20');
      s.line(x, y, x + d * 15, y - 15 + d * c, 1, '#f3c98a');
      s.disc(x + d * 16, y - 16 + d * c, 2, '#3a1c20');
      s.rect(x + d * 16 - 1, y - 17 + d * c, 2, 2, '#ff9db0');
    }
  }
  s.ball(bx, by, big, ['#ffc0cb', '#ff9db0', '#e8566f', '#cc3f5c', '#a02a48'], '#3a0f22');
  for (let i = -2; i < 3; i++)
    for (let j = -big; j < big; j++) {
      const g = Math.sqrt(Math.max(0, big * big - j * j)),
        u = i * big * 0.36 + Math.sin(j / 6 + t * 5) * 2 + j * 0.3;
      if (Math.abs(u) < g - 2) s.rect(bx + u, by + j, 1, 1, '#a02a48');
    }
  ribbon(s, a.line, p.mid, p.under + 2, upTo(2.7, 3.1, t), RED);
  s.pet(a.who, t < 1.6 ? 'stare' : t < 2.9 ? 'lift' : 'party', t < 1.6 ? t : t < 2.9 ? t - 1.6 : t - 2.9, p.at, p.ground, {
    dir: 1,
  });
  kids(s, t, a, p, [0.2, 0.29, 0.83]);
  if (t > 2.8) for (const u of [0.1, 0.9]) s.confetti((t - 2.8) * 1.1, s.w * u, p.ground, 30, u * 90, 0.6);
});

/* ---- Lump: a shelf comes down, and the mice put the name on it. It is made of cheese ---- */
const CHEESE = { face: ['#fff3a6', '#ffe070', '#ffc93f', '#f5a92a'], light: '#fffbd8', shade: '#d9831c', side: '#b8621a', edge: '#3a1a1c' }; // prettier-ignore
const MOUSE = [
  ['...........pp..', '...........pdg.', '.....ggggggggg.', '...gGGGgggggeg.', '..gGGGggggggggn', 't.ggggggggggGg.', '.ttgggggggGGg..', '...ll....ll....'],
  ['...........pp..', '...........pdg.', '.....ggggggggg.', 't..gGGGgggggeg.', '.tgGGGggggggggn', '..ggggggggggGg.', '...gggggggGGg..', '....ll..ll.....'],
]; // prettier-ignore
const FUR = { p: '#ffb3c0', d: '#e07a90', g: '#b9b0c4', G: '#e4deea', n: '#ff7f98', e: '#1c1420', t: '#ef9fae', l: '#ef9fae' };
const mouse = (s, x, y, f, right = true) => {
  const rows = MOUSE[f & 1];
  art(s, right ? rows : rows.map(r => [...r].reverse().join('')), x - 7, y - 7, FUR, '#2a1c2c');
};
export const cheese = framed(quilt, 'sill', (s, t, a, p) => {
  const { k } = p,
    high = p.y + (p.low ? 4 : 7),
    l = s.spread(a.name, p.mid, k),
    n = l.length,
    deep = Math.max(10, ...s.letters(a.name).map(g => g.top + g.rows.length)),
    down = bounce(upTo(0, 0.75, t)),
    y = Math.round(lerp(-k * 14 - 30, high, down)),
    plank = y + k * deep + Math.min(4, k) + 1,
    left = -4, // it goes on to the left, where they come from
    wide = Math.round(Math.min(s.w - 6, p.mid + s.wide(a.name, k) / 2 + 17)) + 4,
    pause = each(n, 1.5, 0.22),
    /* they come from the left, so the last letter goes first */
    way = i => {
      const at = 0.75 + (n - 1 - i) * pause;
      return upTo(at, at + 0.75, t);
    };
  for (const d of [Math.max(9, Math.round(p.mid - s.wide(a.name, k) / 2 - 13)), left + wide - 9])
    for (let j = -2; j < plank; j++) {
      s.rect(d - 1, j, 4, 1, '#3a1a1c');
      s.rect(d, j, 2, 1, (j + d) % 4 < 2 ? '#e6c48c' : '#b98a55');
    }
  title(s, a.name, p.mid, y, k, CHEESE, {
    glint: upTo(3.1, 3.9, t),
    at: (i, r) => {
      const q = way(i);
      if (!q) return null;
      const hop = t > 3 ? Math.max(0, Math.sin((t - 3) * 9 - i * 0.6)) * 3 * (1 - upTo(3.4, 4.6, t)) : 0;
      return {
        x: lerp(-r.x - r.wide - 4, 0, q),
        y: (q < 1 ? -Math.abs(Math.sin(q * 16)) * 1.4 : 0) - hop,
        look: {
          /* holes, each with a dark upper edge and a lit lower one */
          paint: (X, Y, m, row) => {
            const [u, v] = [X - Math.round(lerp(-r.x - r.wide - 4, 0, q)) - r.x, row * 10 * k];
            for (let h = 0; h < 5; h++) {
              const [a1, b1, c1] = [luck(m * 7 + h) * r.wide, luck(m * 5 + h + 30) * k * 10, 1.2 + luck(m + h * 3) * k * 0.55],
                e = Math.hypot(u - a1, v - b1);
              if (e < c1) return ink(v - b1 < -c1 * 0.2 ? '#a8571a' : '#d98a22');
            }
            return 0;
          },
        },
      };
    },
  });
  /* the shelf is in front of their feet */
  s.rect(left - 1, plank - 1, wide + 2, 9, '#3a1a1c');
  /* one mouse behind each letter, and then up on it to see the rest */
  const some = Math.ceil(n / 5);
  l.forEach((r, i) => {
    const q = way(i),
      at = 0.75 + (n - 1 - i) * pause + 0.75,
      up = upTo(at, at + 0.35, t),
      x = lerp(-r.x - r.wide - 4, 0, q) + r.x;
    if (!q || !r.g.w) return;
    if (q < 1) return mouse(s, x - 9, plank - 1, Math.floor(t * 16 + i));
    const sits = i % some === 0;
    if (up >= 1 && !sits) return;
    const top = y + r.g.top * k - 2,
      glad = t > 3 ? Math.abs(Math.sin(t * 7 + i * 1.3)) * 4 : 0;
    if (sits)
      mouse(s, lerp(x - 9, x + r.wide / 2, up), lerp(plank - 1, top, out(up)) - Math.sin(up * Math.PI) * 6 - glad, 0, i < n / 2);
    else mouse(s, x - 9, lerp(plank - 1, plank + 8, up), 0);
  });
  s.rect(left, plank, wide, 7, '#b8733f');
  s.rect(left, plank, wide, 2, '#e8b070');
  s.rect(left, plank + 5, wide, 2, '#8a4c2c');
  for (let i = 12; i < wide - 14; i += 31) s.rect(left + i, plank + 3, 11 + luck(i) * 9, 1, '#96552f');
  ribbon(s, a.line, p.mid, plank + 12, upTo(2.9, 3.3, t), RED);
  s.pet(a.who, t < 3 ? 'stare' : 'party', t < 3 ? t : t - 3, p.at, p.ground, { dir: 1 });
  kids(s, t, a, p, [0.2, 0.8]);
});

/* ---- Noodle: every letter is a box of its own, and once the wires are in, it comes out of the noise ---- */
const BOXES = [['#ff8fb8', '#d9467e'], ['#7fdcff', '#2f8fd0'], ['#ffd76a', '#dc9226'], ['#8df0b0', '#2fa866'], ['#c9a6ff', '#8456d8']]; // prettier-ignore
export const graph = framed(dunes, 'dunes', (s, t, a, p) => {
  const n = s.letters(a.name).length,
    most = s.w * (p.low ? 0.72 : 0.96),
    k = room(s, a.name, most - n * 6, (p.low ? p.h - (a.line ? 48 : 26) : p.ground - 92) * 0.85, 4),
    wire = clamp(Math.floor((most - s.wide(a.name, k)) / Math.max(1, n)), 2, 12),
    l = s.spread(a.name, p.mid, k),
    pause = each(n, 1.3, 0.2),
    tall = k * Math.max(10, ...s.letters(a.name).map(g => g.top + g.rows.length)) + 15,
    y = Math.max(16, p.y + 6),
    box = i => {
      const r = l[i],
        q = bounce(upTo(0.1 + i * 0.05, 0.75 + i * 0.05, t)),
        dy = (i % 2 ? 4 : -3) + Math.sin(t * 1.8 + i) * 1.2;
      return { x: Math.round(r.x + (i - (n - 1) / 2) * wire - 3 - k / 2), y: Math.round(lerp(p.ground + 60, y - 12 + dy, q)), w: Math.round(r.wide + 5), c: BOXES[i % 5] }; // prettier-ignore
    },
    on = i => t - 0.95 - i * pause;
  const all = l.map((_, i) => box(i));
  /* the wires hang between them, and light runs through */
  for (let i = 0; i < n - 1; i++) {
    const [b, d] = [all[i], all[i + 1]],
      ago = on(i) - 0.05;
    if (ago < 0) continue;
    const [x0, y0, x1, y1] = [b.x + b.w - 1, b.y + tall - 3, d.x + 1, d.y + tall - 3],
      open = upTo(0, pause * 0.9, ago),
      steps = 40;
    for (let j = 0; j <= steps * open; j++) {
      const u = j / steps,
        X = lerp(x0, x1, u) + Math.sin(u * Math.PI * 2) * -5,
        Y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * 13,
        lit = Math.abs(((t * 1.3 - i * 0.3 + 9) % 1) - u) < 0.12;
      s.rect(X - 1, Y - 1, 4, 4, '#150d2c');
      s.rect(X, Y, 2, 2, lit ? '#ffffff' : b.c[0]);
    }
  }
  all.forEach((b, i) => {
    const live = on(i) > 0;
    s.rect(b.x - 1, b.y - 1, b.w + 2, tall + 2, live ? b.c[1] : '#150d2c');
    s.rect(b.x, b.y, b.w, tall, '#2a2448');
    s.rect(b.x, b.y, b.w, 6, live ? b.c[1] : '#4a4272');
    s.rect(b.x, b.y, b.w, 1, live ? b.c[0] : '#6a6196');
    s.rect(b.x + 2, b.y + 2, 2, 2, live ? '#ffffff' : '#2a2448');
    if (b.w > 12) s.rect(b.x + 6, b.y + 3, b.w - 9, 1, live ? b.c[0] : '#6a6196');
    s.rect(b.x, b.y + tall - 1, b.w, 1, '#191433');
    for (const x of [b.x - 1, b.x + b.w - 2]) {
      s.rect(x - 1, b.y + tall - 5, 5, 5, '#150d2c');
      s.rect(x, b.y + tall - 4, 3, 3, live ? b.c[0] : '#8a82b4');
    }
  });
  title(s, a.name, p.mid, 0, k, {}, {
    glint: upTo(2.9, 3.7, t),
    gap: wire,
    at: i => {
      const ago = on(i),
        b = all[i],
        clear = ease(upTo(0.05, 0.8, ago)),
        f = Math.floor(t * 9);
      if (ago < 0) return null;
      return {
        y: b.y + 10,
        look: {
          face: ['#ffffff', '#ffffff', b.c[0], b.c[0]],
          light: clear < 1 ? 0 : '#ffffff',
          shade: clear < 1 ? 0 : b.c[1],
          side: b.c[1],
          edge: '#150d2c',
          paint: (X, Y) => (luck(X * 3.1 + Y * 17.7) < clear ? 0 : mix('#5a5088', b.c[Math.floor(luck(X * 5 + Y * 11 + f) * 2)], luck(X * 7 + Y * 3 + f) * 0.8)), // prettier-ignore
        },
      };
    },
  }); // prettier-ignore
  const done = 1.2 + pause * n;
  ribbon(s, a.line, p.mid, y - 12 + tall + 15, upTo(done, done + 0.4, t), {
    light: '#ffb98a',
    full: '#e8743f',
    dark: '#a8452c',
    edge: '#2a1030',
    ink: '#fff6ea',
  });
  s.pet(a.who, t < done ? 'connect' : 'party', t < done ? t : t - done, p.at, p.ground, { dir: 1 });
  kids(s, t, a, p, [0.2, 0.3, 0.8]);
  if (t > done)
    for (let i = 0; i < 16; i++) {
      const q = ((t - done) * 0.5 + luck(i)) % 1;
      s.star(s.w * luck(i + 9), p.ground * (0.9 - q * 0.8), q, BOXES[i % 5][0]);
    }
});
