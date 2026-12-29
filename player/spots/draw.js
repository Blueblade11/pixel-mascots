/* How the things of their own are drawn (spot.js): with the brushes of the backgrounds, around (0, 0), which is the ground under
   the middle of the thing. Nothing is seen below the ground. */
import { INK, Picture, hash, mix, tones } from '../backgrounds/brushes.js';
export { INK, hash, mix, tones };

const W = 184,
  H = 132,
  X = W / 2,
  Y = H - 6;
const hex = new Map(),
  code = (r, g, b, a) => {
    const k = ((r << 24) | (g << 16) | (b << 8) | a) >>> 0;
    let v = hex.get(k);
    if (!v)
      hex.set(
        k,
        (v =
          '#' +
          k
            .toString(16)
            .padStart(8, '0')
            .slice(0, a === 255 ? 6 : 8)),
      );
    return v;
  };
export const clamp01 = v => Math.max(0, Math.min(1, v)),
  ramp = (t, a, b) => clamp01((t - a) / (b - a)),
  ease = t => t * t * (3 - 2 * t),
  arc = t => 4 * t * (1 - t),
  lerp = (a, b, t) => a + (b - a) * t;

/* what fn draws, cut to size: { w, h, px, x, y }, with (x, y) for where (0, 0) is in it. Null when it draws nothing */
export function picture(fn) {
  const p = new Picture(W, H);
  p.ox = X;
  p.oy = Y;
  fn(p);
  let [x0, y0, x1, y1] = p.box;
  y1 = Math.min(y1, Y + 1); // the last row is the outline on the ground
  if (x1 < x0 || y1 < y0) return null;
  const w = x1 - x0 + 1,
    h = y1 - y0 + 1,
    px = Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = ((y + y0) * W + x + x0) * 4,
        d = p.data;
      px[y * w + x] = d[i + 3] ? code(d[i], d[i + 1], d[i + 2], d[i + 3]) : null;
    }
  return { w, h, px, x: X - x0, y: Y - y0 };
}
/* only what is above the ground of what fn draws, `down` lower than it draws it */
export function risen(p, down, fn) {
  const t = new Picture(W, H);
  t.ox = X;
  t.oy = Y + Math.round(down);
  fn(t);
  t.data.fill(0, W * 4 * (Y + 2));
  p.paste(t, 0, 0);
  const [a, b, c, d] = t.box;
  if (c >= a)
    p.box = [Math.min(p.box[0], a), Math.min(p.box[1], b), Math.max(p.box[2], c), Math.max(p.box[3], Math.min(d, Y + 1))];
}
/* what fn draws standing on the ground, k of its height: a flat thing that is just being put up */
export function stands(p, k, fn) {
  if (k <= 0.02) return;
  const t = new Picture(W, H);
  t.ox = X;
  t.oy = Y;
  fn(t);
  const [x0, y0, x1, y1] = t.box;
  for (let y = Math.floor(y0 * k + Y * (1 - k)); y <= Math.max(y1, Y); y++) {
    const v = y > Y ? y : Math.round(Y + (y - Y) / k);
    if (v < 0 || v >= H) continue;
    for (let x = x0; x <= x1; x++) {
      const i = (v * W + x) * 4,
        d = t.data;
      if (d[i + 3]) p.put(x - X, y - Y, code(d[i], d[i + 1], d[i + 2], d[i + 3]));
    }
  }
}
/* a drawing of its own, for things that fly and turn: gives put(p, x, y, a), which draws it with its middle at (x, y), turned by a */
export function piece(fn, r = 40) {
  let pic = null;
  return (p, x, y, a = 0) => {
    if (!pic) {
      pic = new Picture(r * 2, r * 2);
      pic.ox = pic.oy = r;
      fn(pic);
    }
    const c = Math.cos(a),
      s = Math.sin(a);
    x = Math.round(x);
    y = Math.round(y);
    for (let v = -r; v < r; v++)
      for (let u = -r; u < r; u++) {
        const i = Math.round(u * c + v * s) + r,
          j = Math.round(v * c - u * s) + r,
          k = (j * pic.w + i) * 4;
        if (i < 0 || j < 0 || i >= pic.w || j >= pic.h || !pic.data[k + 3]) continue;
        const d = pic.data;
        p.put(x + u, y + v, code(d[k], d[k + 1], d[k + 2], d[k + 3]));
      }
  };
}
/* a picture somebody else has drawn, a colour for each pixel */
export function stick(p, px, w, x, y, flip) {
  for (let i = 0; i < px.length; i++)
    if (px[i]) {
      const u = i % w;
      p.put(x + (flip ? w - 1 - u : u), y + Math.floor(i / w), px[i]);
    }
}
export const disc = (p, x, y, a, b, c) => p.ell(x, y, a > 1.5 ? a + 0.35 : a, b > 1.5 ? b + 0.35 : b, c);
/* steam that rises: f counts pictures, `round` of them until it is back where it was */
export function steam(p, x, y, high, f, round, seed = 0) {
  for (let n = 0; n < 2; n++) {
    const k = (((f / round + n / 2 + seed * 0.37) % 1) + 1) % 1,
      at = y - k * high,
      long = Math.round(5 * Math.sin(Math.PI * k));
    for (let j = 0; j < long; j++)
      p.rect(
        x + Math.round(Math.sin((at - j) / 2.6 + seed) * 1.6),
        at - j,
        k < 0.6 ? 2 : 1,
        1,
        k < 0.55 ? '#ffffffcc' : '#ffffff77',
      );
  }
}
/* a flame: w wide at its widest, h high */
export function flame(p, x, y, w, h, s) {
  const tongue = (t, k, c) => {
    for (let j = 0; j <= h * k; j++) {
      const v = j / (h * k),
        half = (w / 2) * k * Math.sin(Math.PI * Math.min(1, 0.3 + v * 0.7)),
        q = Math.sin(v * 4 + s) * v * 2.2;
      if (half > 0.3) t.rect(Math.round(x + q - half), Math.round(y - j), Math.max(1, Math.round(half * 2)), 1, c);
    }
  };
  p.part(t => {
    tongue(t, 1, '#e2542a');
    tongue(t, 0.74, '#ff9a35');
    tongue(t, 0.45, '#ffe07a');
  }, '#8a2f1c');
}
