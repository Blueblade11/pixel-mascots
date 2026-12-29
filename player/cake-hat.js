/* The cake hat, made to measure for every head: as wide as the head and a pixel over on each side. `pin` is the middle of its
   lowest row, and `front` the one that sits straight when the head slopes. */
import { R } from './bakery.js';

/* w and h: the head it sits on. deep: how far down over it. slope: how much a head leans when it looks to the side */
export const FIT = {
  rollo: { w: 13, h: 5 },
  cobble: { w: 25, h: 8, deep: 3 },
  bruno: { w: 18, h: 7, deep: 1, slope: -0.14 },
  gus: { w: 9, h: 5, deep: 1 },
  moby: { w: 21, h: 7, deep: 3 },
  brick: { w: 27, h: 8, deep: 3 },
  nimbo: { w: 27, h: 8, deep: 6 },
  nook: { w: 23, h: 7, deep: 2 },
  dunk: { w: 11, h: 5, deep: 1 },
  lump: { w: 21, h: 7, deep: 2 },
  mop: { w: 19, h: 7, deep: 6 },
  noodle: { w: 11, h: 5, deep: 3 },
};
const draw = ({ w, h, deep = 0, slope = 0 }, n) => {
  const W = w + 2,
    small = w < 16,
    ry = small ? 1.5 : 2.4,
    ch = small ? 3 : 4,
    fh = small ? 3 : 5,
    top = ch + fh + 1,
    H = top + Math.ceil(ry * 2) + h + 4 + (slope ? 8 : 0),
    px = Array(W * H).fill(null),
    m = (W - 1) / 2,
    off = slope ? 4 : 0;
  const put = (x, y, c) => {
    x = Math.round(x);
    y = Math.round(y + off + slope * (x - m));
    if (c && x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
  };
  const rx = w / 2 - 0.5,
    y0 = top + ry; /* the middle of the top */
  const tone = u => (u < -0.55 ? 4 : u < 0.3 ? 3 : u < 0.72 ? 2 : 1);
  const side = h - 2;
  for (let x = 0; x < W; x++) {
    const u = (x - m) / rx;
    if (Math.abs(u) > 1.001) continue;
    const f = ry * Math.sqrt(Math.max(0, 1 - u * u));
    for (let v = 0; v < side + 1; v++) {
      const drip = [1, 2, 3, 2, 1, 1, 2, 2][Math.round(x - m + 80) % 8] - (small ? 1 : 0);
      const y = y0 + f * (small ? 0.5 : 0.6) + v;
      const t = tone(u);
      put(x, y, v <= drip ? R.pink[v === drip ? Math.max(1, t - 1) : t] : R.sponge[v === drip + 1 ? Math.max(1, t - 1) : t]);
    }
    for (let y = Math.ceil(y0 - f); y <= y0 + f * (small ? 0.5 : 0.6); y++)
      put(x, y, y <= y0 - f + 1 && !small ? R.pink[3] : R.pink[4]);
  }
  /* cream all round where it sits on the head: whole pearls, the same on both sides */
  const base = y0 + side + (small ? 0 : 1),
    k = small ? 2 : 3,
    c = Math.floor(W / k);
  const pad = (W - c * k) / 2;
  for (let x = 0; x < W; x++) {
    const i = x - Math.floor(pad),
      g = ((i % k) + k) % k,
      u = (x - m) / (W / 2),
      sag = Math.round((small ? 1 : 1.6) * Math.sqrt(Math.max(0, 1 - u * u)));
    const e = x === 0 || x === W - 1;
    if (!e) put(x, base - 1 + sag, g === 0 ? R.cream[4] : g === k - 1 && k > 2 ? R.cream[2] : R.cream[4]);
    put(x, base + sag, g === 0 ? R.cream[5] : g === k - 1 ? R.cream[2] : R.cream[4]);
    if (!e) put(x, base + 1 + sag, g === k - 1 ? R.cream[1] : R.cream[u > 0.5 ? 2 : 3]);
    if (e) put(x, base + 1, R.cream[u > 0 ? 1 : 3]);
  }
  /* one candle for every year, always even round the middle */
  const RC = [R.sea, R.gold, R.green],
    gap = small ? (w < 10 ? 3 : 4) : 7,
    cs = n === 1 ? [0] : n === 2 ? (small ? [-2, 2] : [-gap / 2, gap / 2]) : [-gap, 0, gap],
    even = W % 2 === 0;
  cs.forEach((q, i) => {
    const r = n === 1 ? RC[0] : RC[i],
      y = y0 + (n === 3 && i === 1 ? (small ? 0 : 0.8) : 0);
    if (even || (Number.isInteger(q) === false && !small)) {
      /* two wide, so it can stand in the middle */ const x = Math.round(m + q - 0.5);
      for (let j = 0; j < ch; j++) {
        put(x, y - j, j % 2 ? '#ffffff' : r[4]);
        put(x + 1, y - j, j % 2 ? '#e6ebf7' : r[2]);
      }
      (small ? ['yo', 'wy', 'oo'] : ['.o', 'yo', 'yw', 'wy', 'oo']).forEach((l, j) =>
        [...l].forEach((k2, a) => put(x + a, y - ch - fh + 1 + j, { o: '#ff8f1f', y: '#ffd23f', w: '#fffbd0' }[k2])),
      );
    } else {
      const x = Math.round(m + q);
      for (let j = 0; j < ch; j++) {
        if (small) put(x, y - j, j % 2 ? '#ffffff' : r[3]);
        else {
          put(x - 1, y - j, j % 3 === 1 ? '#ffffff' : r[4]);
          put(x, y - j, j % 3 === 1 ? '#ffffff' : r[3]);
          put(x + 1, y - j, j % 3 === 1 ? '#e6ebf7' : r[2]);
        }
      }
      (small ? ['.o.', '.y.', '.w.'] : ['.o.', '.o.', 'oyo', 'ywy', 'oyo']).forEach((l, j) =>
        [...l].forEach((k2, a) => put(x - 1 + a, y - ch - fh + 1 + j, { o: '#ff8f1f', y: '#ffd23f', w: '#fffbd0' }[k2])),
      );
    }
  });
  /* trim */ let b = 0;
  px.forEach((c, i) => {
    if (c) b = Math.max(b, (i / W) | 0);
  });
  let t = 0;
  while (px.slice(t * W, (t + 1) * W).every(c => !c)) t++;
  return {
    w: W,
    h: b - t + 1,
    px: px.slice(t * W, (b + 1) * W),
    pin: [m, b - t - deep - (slope ? Math.round(Math.abs(slope) * m) : 0)],
  };
};

/* nobody has measured a mascot somebody made: its head is a good half of it */
const guess = ({ body }) => {
  const w = Math.min(23, Math.max(9, 2 * Math.round(body.w * 0.27) + 1));
  return { w, h: w < 16 ? 5 : 7, deep: 1 };
};
export const hat = (pack, n) => {
  const f = FIT[pack.id] || guess(pack),
    p = draw(f, n);
  return f.slope ? { ...p, front: draw({ ...f, slope: 0 }, n) } : p;
};
