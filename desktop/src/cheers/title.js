/* The name, as it is written in every celebration: letters with an edge, a side and light on them, made for the size they have.
   The font has one pixel for each stroke, so larger letters are rounded at their corners instead of only being blown up */
import { clamp, ink, lerp, mix, out, upTo } from './stage.js';

const BAYER = [0, 0.5, 0.75, 0.25];
/* twice as large, and slanting lines stay lines (Scale2x) */
const twice = m => {
  const at = (y, x) => (m[y] ? m[y][x] || 0 : 0),
    r = [];
  for (let y = 0; y < m.length; y++) {
    const [a, b] = [[], []];
    for (let x = 0; x < m[y].length; x++) {
      const p = at(y, x),
        [u, l, d, q] = [at(y - 1, x), at(y, x - 1), at(y + 1, x), at(y, x + 1)],
        on = u !== d && l !== q;
      a.push(on && l === u ? l : p, on && u === q ? q : p);
      b.push(on && l === d ? l : p, on && d === q ? q : p);
    }
    r.push(a, b);
  }
  return r;
};
const thrice = m => {
  const at = (y, x) => (m[y] ? m[y][x] || 0 : 0),
    r = [];
  for (let y = 0; y < m.length; y++) {
    const l = [[], [], []];
    for (let x = 0; x < m[y].length; x++) {
      const [A, B, C, D, E, F, G, H, I] = [-1, 0, 1].flatMap(j => [-1, 0, 1].map(i => at(y + j, x + i)));
      if (B === H || D === F) for (const q of l) q.push(E, E, E);
      else {
        l[0].push(D === B ? D : E, (D === B && E !== C) || (B === F && E !== A) ? B : E, B === F ? F : E);
        l[1].push((D === B && E !== G) || (D === H && E !== A) ? D : E, E, (B === F && E !== I) || (H === F && E !== C) ? F : E);
        l[2].push(D === H ? D : E, (D === H && E !== I) || (H === F && E !== G) ? H : E, H === F ? F : E);
      }
    }
    r.push(...l);
  }
  return r;
}; // prettier-ignore
const plain = (m, k) => m.flatMap(r => Array.from({ length: k }, () => r.flatMap(c => Array(k).fill(c))));
const larger = (m, k) => {
  if (k === 1) return m;
  if (k % 3 === 0) return larger(thrice(m), k / 3);
  if (k % 2 === 0) return larger(twice(m), k / 2);
  return k === 5 ? plain(m, 5) : plain(m, k);
};
export const [FACE, LIGHT, SHADE, SIDE, EDGE] = [1, 2, 3, 4, 5];
const PAD = 2,
  made = new WeakMap();
/* what each pixel of a letter is: its face, the lit and the dark rim of that, its side below, or the edge around everything */
export function cutOut(g, k) {
  let l = made.get(g);
  if (!l) made.set(g, (l = new Map()));
  if (l.has(k)) return l.get(k);
  const deep = k < 2 ? 1 : Math.min(4, k),
    m = larger([Array(g.w + 2).fill(0), ...g.rows.map(r => [0, ...[...r.padEnd(g.w, '.')].map(c => +(c === '#')), 0]), Array(g.w + 2).fill(0)], k), // prettier-ignore
    [mw, mh] = [m[0].length, m.length],
    [w, h] = [mw + 2 * PAD, mh + 2 * PAD + deep],
    px = new Uint8Array(w * h),
    on = (x, y) => !!m[y - PAD]?.[x - PAD],
    solid = (x, y) => {
      for (let d = 0; d <= deep; d++) if (on(x, y - d)) return true;
      return false;
    };
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let c = 0;
      if (on(x, y)) c = k < 3 ? FACE : !on(x, y - 1) || !on(x - 1, y) ? LIGHT : !on(x, y + 1) || !on(x + 1, y) ? SHADE : FACE;
      else if (solid(x, y)) c = SIDE;
      else {
        const thick = k > 3 ? 2 : 1;
        for (let j = -thick; j <= thick && !c; j++) for (let i = -thick; i <= thick; i++) if (Math.abs(i) + Math.abs(j) <= thick + 0.5 && solid(x + i, y + j)) c = EDGE; // prettier-ignore
      }
      px[y * w + x] = c;
    }
  const r = { w, h, px, k, dx: -PAD - k, dy: (g.top - 1) * k - PAD };
  l.set(k, r);
  return r;
}
/* look: { face: [from the top down], light, shade, side, edge }. at(i): where letter i has gone and how it looks there,
   { x, y, look, a } or nothing. glint: how far a light has run over all of them.
   show(x, y, i): whether that pixel is there yet */
export function title(s, text, x, y, k, look, { at = () => ({}), glint = -1, gap = 0, show } = {}) {
  const l = s.spread(text, x, k),
    wide = l.length ? l.at(-1).x + l.at(-1).wide - l[0].x : 0,
    from = l[0]?.x || 0,
    all = l
      .map((r, i) => ({ ...r, i, q: at(i, r, l.length) }))
      .filter(r => r.q)
      .map(r => ({
        ...r,
        c: cutOut(r.g, k),
        X: Math.round(r.x + (r.q.x || 0) + (r.i - (l.length - 1) / 2) * gap),
        Y: Math.round(y + (r.q.y || 0)),
      })),
    beam = lerp(-20, wide + 20, glint);
  for (const back of [true, false])
    for (const { c, X, Y, q, i } of all) {
      const o = { ...look, ...q.look },
        a = q.a ?? 1,
        n = o.face.length,
        face = o.face.map(ink),
        high = 10 * k;
      for (let v = 0; v < c.h; v++)
        for (let u = 0; u < c.w; u++) {
          const z = c.px[v * c.w + u];
          if (!z || z > SHADE !== back || (z > SHADE && o.bare)) continue;
          const [px, py] = [X + c.dx + u, Y + c.dy + v];
          if (show && !show(px, py, i)) continue;
          let p;
          if (z === EDGE) p = ink(o.edge);
          else if (z === SIDE) p = ink(o.side);
          else {
            const row = v + c.dy;
            p =
              (o.paint && o.paint(px, py, i, row / high)) ||
              face[clamp(Math.floor((row / high) * n - 0.5 + BAYER[(py & 1) * 2 + (px & 1)]), 0, n - 1)];
            if (z === LIGHT && o.light) p = ink(o.light);
            if (z === SHADE && o.shade) p = ink(o.shade);
            const d = px - from - beam + (py - y) * 0.5;
            if (glint >= 0 && glint <= 1 && ((d > 0 && d < 5) || (d > 7 && d < 9))) p = mix(p, '#ffffff', 0.75);
          }
          if (px >= 0) s.dot(px, py, p, a);
        }
    }
  return { from, wide, all };
}
/* as large as it can be */
export const room = (s, text, wide, high, most = 6) => s.fits(text, wide, high, most);

/* a band of cloth with the line on it, open so far as q says. look: { light, full, dark, edge, ink } */
export const RED = { light: '#ff7d8c', full: '#e0384f', dark: '#a81f3d', edge: '#3a0f22', ink: '#fff6ea' };
export function ribbon(s, text, x, y, q, look = RED) {
  if (!text || q <= 0) return;
  const wide = s.wide(text),
    most = Math.min(s.w / 2 - 12, wide / 2 + 9),
    half = Math.round(most * out(q)),
    high = 16;
  x = Math.round(clamp(x, most + 12, Math.max(most + 12, s.w - most - 12)));
  y = Math.round(y);
  const tail = Math.round(11 * upTo(0.5, 1, q));
  for (const d of [-1, 1])
    for (let i = -4; i < tail; i++) {
      const notch = Math.max(0, i - tail + 6),
        X = x + d * (half + i);
      for (let j = 0; j < high - 2; j++) {
        const m = Math.abs(j - (high - 3) / 2);
        if (notch && m < notch) continue;
        const rim = j === 0 || j === high - 3 || i === tail - 1 || (notch && m < notch + 1);
        s.rect(X, y + 4 + j, 1, 1, rim ? look.edge : i < 0 ? look.edge : j < 2 ? look.full : look.dark);
      }
    }
  for (let i = -half; i <= half; i++) {
    const bend = Math.round((i / most) ** 2 * 2);
    s.rect(x + i, y + bend, 1, high, look.edge);
    if (Math.abs(i) === half) continue;
    s.rect(x + i, y + bend + 1, 1, high - 2, look.full);
    s.rect(x + i, y + bend + 1, 1, 1, look.light);
    s.rect(x + i, y + bend + high - 4, 1, 3, look.dark);
  }
  s.text(text, x, y + 4, {
    c: look.ink,
    at: (n, l) => {
      const g = l ? l.x + l.wide / 2 - x : 0;
      return Math.abs(g) < half - 4 ? [0, Math.round((g / most) ** 2 * 2)] : null;
    },
  });
}
