/* How the birthday cakes are drawn: seen a little from above, five tones for every colour, light from the top left. A drawing is
   built up from round walls, lids, balls and small sprites, and gets its dark outline last. */
const INK = '#1d1420',
  W = 76,
  H = 84,
  CX = 38;
/* flame: 0 for a candle that is out, 1 and 2 for the two pictures of one that burns */
/* flame: 1 and 2 are the two pictures of a burning candle, 0 is out, and with -1 there is none */
const mk = (w = W, h = H, flame = 1) => ({ w, h, flame, lights: [], px: Array(w * h).fill(null) });
/* the drawings are laid out on a bigger sheet and drawn at S of that, pixel for pixel. small things (sprites, candles) are drawn by hand in their own size */
const S = 0.68,
  E = 1 / S,
  BY = 80;
const X = (d, x) => (d.raw ? x : CX + (x - CX) * (d.s || S)),
  Y = (d, y) => (d.raw ? y : BY + (y - BY) * (d.s || S));
const dput = (d, x, y, c) => {
  x = Math.round(x);
  y = Math.round(y);
  if (x >= 0 && y >= 0 && x < d.w && y < d.h) d.px[y * d.w + x] = c;
};
const put = (d, x, y, c) => dput(d, X(d, x), Y(d, y), c);
const dget = (d, x, y) => (x >= 0 && y >= 0 && x < d.w && y < d.h ? d.px[y * d.w + x] : null);
const get = (d, x, y) => dget(d, Math.round(X(d, x)), Math.round(Y(d, y)));
const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
/* ramps: line, dark, shade, colour, light, shine */
const R = {
  cream: ['#8d6f93', '#b9a5c9', '#dccfe2', '#f8eef0', '#fffaf5', '#ffffff'],
  pink: ['#8f2f5c', '#c9527f', '#ef82a4', '#ffabc0', '#ffcdd8', '#fff0f3'],
  sponge: ['#8a4a24', '#b8702f', '#dd9a45', '#f6c56d', '#ffdf98', '#fff1c4'],
  choc: ['#1f1219', '#38202a', '#54323a', '#75484a', '#99665d', '#c79a86'],
  rock: ['#17131c', '#2b2630', '#433b45', '#5f5560', '#827683', '#b3a6b0'],
  lava: ['#7d1420', '#c9281c', '#f2571a', '#ff8f1f', '#ffc83a', '#fff3a6'],
  berry: ['#5e0f2b', '#9c1a36', '#d32f43', '#f5505a', '#ff8a86', '#ffe0dc'],
  green: ['#1f4a35', '#2f7541', '#4ba34a', '#78cc55', '#aee874', '#e3ffb0'],
  leaf: ['#17402e', '#25663a', '#3b9147', '#62bd57', '#9be07c', '#d4ffb0'],
  blue: ['#1b2560', '#2a3f9c', '#3d5fd6', '#5a85f5', '#8db3ff', '#dbeaff'],
  sea: ['#1d4d80', '#2a78b0', '#42a5d8', '#72cdf0', '#aeebff', '#f0fdff'],
  brick: ['#54211c', '#8a3a2b', '#b9563d', '#dc7a58', '#f2a07c', '#ffd0b0'],
  gold: ['#6e3d12', '#a8661a', '#d8942a', '#f7c443', '#ffe27e', '#fff8cf'],
  white: ['#5d6485', '#939cc0', '#c1c9e2', '#e6ebf7', '#ffffff', '#ffffff'],
  ginger: ['#4c2413', '#7a3e1c', '#a85c2a', '#cc813f', '#e6a862', '#ffd49a'],
  yuzu: ['#9a4a0c', '#d0760f', '#f39a1c', '#ffbf33', '#ffdc6b', '#fff6c0'],
  wool: ['#6b2f14', '#a14d1f', '#ca6c2d', '#e88f45', '#fbb56c', '#ffdfa8'],
  salmon: ['#7d2f36', '#b84f4c', '#e27a65', '#ff9f82', '#ffc4a5', '#ffe8d3'],
  lilac: ['#4a3a86', '#6c5ab8', '#9280dc', '#b8a8f5', '#d8cdff', '#f4f0ff'],
  mint: ['#1e6a60', '#2f9484', '#58bfa6', '#8ce0c4', '#c0f5df', '#effff8'],
  steel: ['#33384c', '#5b627c', '#8a93ad', '#b8c1d6', '#e0e6f2', '#ffffff'],
  capy: ['#3f2016', '#66391f', '#8d552c', '#b3733c', '#cf9355', '#ebbb80'],
};
/* one thing: where it is, how bright each spot is (1..5), and a thin line in its own dark colour where it lies on something */
const obj = (d, on, tone, r, { line = 1, under = 1 } = {}) => {
  const hit = [],
    s = d.raw ? 1 : d.s || S,
    ux = x => (d.raw ? x : CX + (x - CX) / s),
    uy = y => (d.raw ? y : BY + (y - BY) / s);
  const M = new Uint8Array(d.w * d.h);
  for (let y = 0; y < d.h; y++)
    for (let x = 0; x < d.w; x++)
      if (on(ux(x), uy(y))) {
        hit.push([x, y]);
        M[y * d.w + x] = 1;
      }
  if (line)
    for (const [x, y] of hit)
      for (const [i, j] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        if (!M[(y + j) * d.w + x + i] && dget(d, x + i, y + j) && (under || j < 1)) dput(d, x + i, y + j, r[0]);
  for (const [x, y] of hit) {
    const t = tone(ux(x), uy(y));
    dput(d, x, y, typeof t === 'string' ? t : r[cl(Math.round(t), 0, 5)]);
  }
};
const L = [-0.52, -0.66, 0.54];
const ball = (d, cx, cy, rx, r, { ry = rx, shine = rx > 2.6, line = 1 } = {}) => {
  const n = (x, y) => [(x - cx) / rx, (y - cy) / ry],
    on = (x, y) => {
      const [a, b] = n(x, y);
      return a * a + b * b <= 1;
    };
  obj(
    d,
    on,
    (x, y) => {
      const [a, b] = n(x, y),
        z = Math.sqrt(Math.max(0, 1 - a * a - b * b)),
        t = a * L[0] + b * L[1] + z * L[2];
      return t > 0.95 && shine ? 5 : t > 0.66 ? 4 : t > 0.2 ? 3 : t > -0.28 ? 2 : 1;
    },
    r,
    { line },
  );
};
const turn = u => (u < -0.9 ? 2.2 : u < -0.72 ? 3 : u < -0.32 ? 4 : u < 0.3 ? 3 : u < 0.72 ? 2 : 1);
const EL = (cx, y0, rx, ry) => ({
  cx,
  y0,
  rx,
  ry,
  f: x => {
    const u = (x - cx) / rx;
    return u * u > 1 ? null : ry * Math.sqrt(1 - u * u);
  },
});
const deg = Math.PI / 180;
const inCut = (a, cut) => cut && a > cut[0] && a < cut[1];
/* the wall of something round. paint(u,v,tone,angle) may give another ramp, tone or colour */
const wall = (d, cx, y0, rx, ry, h, r, { paint, cut, rx2 = rx, line = 1 } = {}) => {
  const e = EL(cx, y0, rx, ry);
  const rows = (x, y) => {
    /* narrower or wider towards the bottom */
    if (rx2 === rx) {
      const f = e.f(x);
      if (f === null) return null;
      const v = y - y0 - f;
      return v >= 0 && v < h ? [(x - cx) / rx, v] : null;
    }
    for (let v = 0; v < h; v += 0.5) {
      const q = rx + ((rx2 - rx) * v) / h,
        u = (x - cx) / q;
      if (u * u <= 1 && Math.abs(y0 + v + ((ry * q) / rx) * Math.sqrt(1 - u * u) - y) <= 0.5) return [u, v];
    }
    return null;
  };
  const an = u => Math.acos(cl(u, -1, 1)) / deg;
  obj(
    d,
    (x, y) => {
      const q = rows(x, y);
      return !!q && !inCut(an(q[0]), cut);
    },
    (x, y) => {
      const [u, v] = rows(x, y);
      const t = turn(u);
      const p = paint ? paint(u, v, t, an(u), x, y) : null;
      if (p == null) return t;
      if (typeof p === 'number') return p;
      if (typeof p === 'string') return p;
      return p[0][cl(Math.round(p[1]), 0, 5)];
    },
    r,
    { line },
  );
};
const lid = (d, cx, y0, rx, ry, r, { paint, cut, base = 4, line = 1 } = {}) => {
  const q = (x, y) => [(x - cx) / rx, (y - y0) / ry],
    on = (x, y) => {
      const [a, b] = q(x, y);
      if (a * a + b * b > 1.02) return false;
      return !inCut(Math.atan2(b, a) / deg, cut);
    };
  obj(
    d,
    on,
    (x, y) => {
      const [a, b] = q(x, y);
      const p = paint && paint(a, b, x, y);
      if (p != null) return Array.isArray(p) ? p[0][p[1]] : p;
      const e = a * a + b * b;
      if (b > 0 && !on(x, y + (d.raw ? 1 : E))) return 5;
      return e > 0.62 && a > 0.15 && b < 0.35 ? base - 1 : base;
    },
    r,
    { line },
  );
};
/* icing that has run: drips = [angle, half width in degrees, how far] */
const run =
  (drips, least = 2) =>
  a => {
    let m = least;
    for (const [p, w, n] of drips) {
      const q = Math.abs(a - p) / w;
      if (q < 1) m = Math.max(m, least + n * Math.pow(1 - q * q, 0.36));
    }
    return m;
  };
const iced = (d, cx, y0, rx, ry, h, len, cake, ice, { paint, cut, top } = {}) => {
  wall(d, cx, y0, rx, ry, h, cake, {
    cut,
    paint: (u, v, t, a, x, y) => {
      const n = len(a);
      if (v < n) {
        /* on the icing: lit from the left, a soft lower lip */ const l = len(cl(a + 7, 0, 180)),
          rr = len(cl(a - 7, 0, 180));
        let q = t;
        if (v >= n - 1.2) q = Math.min(t, 2);
        else if (l < v && n > 4) q = Math.min(5, t + 1);
        else if (rr < v && n > 4) q = t - 1;
        if (v < 1.2) q = Math.max(q, 4);
        return [ice, cl(q, 1, 5)];
      }
      if (v < n + 1.6) return [cake, cl(t - 1.6, 0, 5)];
      return paint ? paint(u, v, t, a, x, y) : null;
    },
  });
  lid(d, cx, y0, rx, ry, ice, { cut, ...top });
};
/* the two inner walls where a slice is gone */
const slice = (d, cx, y0, rx, ry, h, cut, col) => {
  for (const [a, dk] of [
    [cut[1], 1],
    [cut[0], 0],
  ]) {
    const c = Math.cos(a * deg),
      s = Math.sin(a * deg),
      x1 = cx + rx * c;
    for (let x = Math.round(cx); c > 0 ? x <= x1 : x >= x1; x += c > 0 ? 1 : -1) {
      const r = (x - cx) / (rx * c),
        y = y0 + r * ry * s;
      for (let v = 0; v < h; v++) put(d, x, y + v, col(v / h, v, r, dk, x));
    }
  }
};
const sprite = (d, x, y, rows, pal) => {
  const w = rows[0].length,
    h = rows.length;
  const a = Math.round(X(d, x + (w - 1) / 2) - (w - 1) / 2),
    b = Math.round(Y(d, y + (h - 1) / 2) - (h - 1) / 2);
  rows.forEach((l, j) =>
    [...l].forEach((c, i) => {
      if (pal[c]) dput(d, a + i, b + j, pal[c]);
    }),
  );
};
const P = r => ({ k: r[0], d: r[1], s: r[2], m: r[3], l: r[4], w: r[5] });
/* a swirl of cream, squeezed out in a circle and pulled up */
const swirl = (d, x, y, r = R.cream) => sprite(d, x - 2, y - 4, ['..l..', '.lmk.', '.kks.', 'llmsk', 'lmmsk', '.kkk.'], P(r));
const straw = (d, x, y) =>
  sprite(d, x - 3, y - 6, ['..G.g..', '.GgGgk.', 'klwmmdk', 'klymsdk', '.kmyd k'.replace(' ', '.'), '..ksk..', '...k...'], {
    ...P(R.berry),
    g: '#4ba34a',
    G: '#9be07c',
    y: '#ffd98a',
  });
const candle = (d, x, y, r, h = 6) => {
  if (d.flame < 0) return;
  const a = Math.round(X(d, x)),
    b = Math.round(Y(d, y));
  h = 6;
  for (let j = 0; j < h; j++) {
    const yy = b - j;
    dput(d, a - 2, yy, INK);
    dput(d, a + 2, yy, INK);
    const s = q => (j + q) % 4 < 2;
    dput(d, a - 1, yy, s(1) ? r[4] : '#ffffff');
    dput(d, a, yy, s(2) ? r[3] : '#fff6ee');
    dput(d, a + 1, yy, s(3) ? r[2] : '#dccfe2');
  }
  const yy = b - h;
  dput(d, a, yy, '#4a2a20');
  for (const i of [-1, 1]) dput(d, a + i, yy, INK);
  d.lights.push([a, yy - 3]);
  if (!d.flame) return;
  const F = ['..o..', '..oo.', '.oyo.', 'oywyo', 'oywyo', '.owo.'];
  F.forEach((l, j) =>
    [...l].forEach((c, i) => {
      if (c !== '.') dput(d, a + (d.flame === 2 ? 2 - i : i - 2), yy - 6 + j, { o: '#ff8f1f', y: '#ffd23f', w: '#fffbd0' }[c]);
    }),
  );
};
const plate = (d, rx, y, r = R.white, ry = rx * 0.3) => {
  wall(d, CX, y, rx, ry, 3, r, { paint: (u, v, t) => (v < 1.5 ? 5 : t - 1) });
  lid(d, CX, y, rx, ry, r, {
    base: 3,
    paint: (a, b) => {
      const e = a * a + b * b;
      return e < 0.8 && e > 0.68 ? 2 : e > 0.9 && b < 0 ? 4 : null;
    },
  });
};
/* what lies on the plate throws a shadow on it */
const shadow = (d, cx, y, rx, ry) => {
  for (let j = -ry; j <= ry; j++)
    for (let i = -rx; i <= rx; i++)
      if ((i / rx) ** 2 + (j / ry) ** 2 <= 1 && get(d, cx + i, y + j)) put(d, cx + i, y + j, '#a7aecb');
};
const poly = pts => (x, y) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [a, b] = pts[i],
      [e, f] = pts[j];
    if (b > y !== f > y && x < ((e - a) * (y - b)) / (f - b) + a) c = !c;
  }
  return c;
};
/* last of all the dark line round everything */
const ink = d => {
  const o = d.px.slice();
  for (let y = 0; y < d.h; y++)
    for (let x = 0; x < d.w; x++)
      if (!o[y * d.w + x]) {
        if (
          [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ].some(([i, j]) => {
            const X = x + i,
              Y = y + j;
            return (
              X >= 0 &&
              Y >= 0 &&
              X < d.w &&
              Y < d.h &&
              o[Y * d.w + X] &&
              o[Y * d.w + X] !== INK &&
              !(d.free && d.free.has(Y * d.w + X))
            );
          })
        )
          d.px[y * d.w + x] = INK;
      }
};
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const free = (d, x, y, c) => {
  x = Math.round(X(d, x));
  y = Math.round(Y(d, y));
  (d.free = d.free || new Set()).add(y * d.w + x);
  dput(d, x, y, c);
};

export {
  S,
  E,
  X,
  Y,
  dput,
  INK,
  W,
  H,
  CX,
  mk,
  put,
  get,
  cl,
  R,
  obj,
  ball,
  turn,
  deg,
  wall,
  lid,
  run,
  iced,
  slice,
  sprite,
  P,
  swirl,
  straw,
  candle,
  plate,
  shadow,
  poly,
  ink,
  rnd,
  free,
};
