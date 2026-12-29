/* The airship a raid comes with. SHIP.w wide and SHIP.h high at size 1, x and y are the middle of the hull. A smaller one is drawn
   with the same pixels, only fewer of them. kids: packs whose little ones look out of the windows */
import { clamp, ink, lerp, mix } from './stage.js';
import { lookOf } from './looks.js';
import { room, title } from './title.js';

export const SHIP = { w: 256, h: 141, mid: 54 };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - 0.47),
  DARK = '#2b1226',
  /* from the light to the shade: the cloth, and the stripes on it */
  CLOTH = ['#fffefa', '#fff4e2', '#ffe3c4', '#f3c5a6', '#d79c93', '#a86f83', '#7a4a70'],
  STRIPES = [
    ['#ffdbe4', '#ff9fb8', '#f8688f', '#dc4474', '#b02d61', '#82204f', '#5c163f'],
    ['#fff0c0', '#ffd66e', '#ffb834', '#ec9022', '#c26a20', '#8f4722', '#643022'],
    ['#dcf4ff', '#98d8ff', '#58b0f6', '#368adc', '#2768b4', '#1f4b88', '#1a3462'],
    ['#e2ffd8', '#a6ec9c', '#60cc78', '#38a765', '#267f56', '#1c5c48', '#16403a'],
    ['#efe4ff', '#c9adff', '#a27df6', '#7f58da', '#5d3cb0', '#432a84', '#2f1e60'],
    ['#ffe6d2', '#ffb98e', '#ff8c62', '#e66648', '#b84640', '#863040', '#5e2038'],
  ],
  BRASS = ['#fff6c2', '#ffd257', '#d8932c', '#8a5020'],
  WOOD = ['#f0bd80', '#cf8c50', '#a5653a', '#74422c'],
  BUNTING = ['#ff5f8f', '#ffd257', '#6ee0d0', '#a98cff', '#8be87a'];
/* how high the hull is at u, -1 its tail and 1 its nose: round in front, and slowly thinner towards the back */
const slim = u => (u > 0 ? Math.sqrt(1 - u ** 2.2) : Math.sqrt(1 - Math.abs(u) ** 2.4) * (1 + u * 0.2));

export function airship(s, t, name, x, y, k = 1, { kids = [], tint = 0 } = {}) {
  x = Math.round(x);
  y = Math.round(y);
  const [rx, ry] = [Math.round(114 * k), Math.round(36 * k)],
    red = STRIPES[tint % STRIPES.length],
    X = u => Math.round(x + u * rx),
    H = u => slim(clamp(u, -1, 1)) * ry,
    box = (a, b, w, h, c) => {
      s.rect(a - 1, b - 1, w + 2, h + 2, DARK);
      s.rect(a, b, w, h, c);
    };
  /* the fins: those above and below, and the one that looks at us comes last */
  const fin = d => {
    const long = Math.round(32 * k),
      from = X(-0.66);
    for (let i = 0; i <= long; i++) {
      const q = i / long,
        a = from - i,
        root = y + d * H((a - x) / rx) * 0.72,
        tip = y + d * lerp(H(-0.66) * 0.9, ry * 1.12, Math.min(1, q * 1.35) ** 0.8),
        [v0, v1] = d < 0 ? [tip, root] : [root, tip];
      s.rect(a, v0 - 1, 1, v1 - v0 + 2, DARK);
      if (i && i < long)
        for (let v = Math.round(v0); v < v1; v++) {
          const m = Math.abs(v - root) / Math.max(1, Math.abs(tip - root)),
            shade = (d < 0 ? 1 : 3) + q * 1.2 + (BAYER[(v & 3) * 4 + (a & 3)] || 0);
          s.dot(a, v, ink((m > 0.72 ? CLOTH : red)[clamp(Math.round(shade), 0, 6)]));
        }
      if (i === Math.round(long * 0.62)) s.rect(a, v0, 1, v1 - v0, DARK, 0.45); // the rudder
    }
  };
  fin(-1);
  fin(1);
  /* the hull: long stripes that meet at both ends, light from above and a little from below, where the clouds are bright */
  for (let i = -rx - 1; i <= rx + 1; i++) {
    const u = i / (rx + 1),
      h = slim(clamp(u, -1, 1)) * (ry + 0.6),
      next = Math.min(slim(clamp(u - 1.2 / rx, -1, 1)), slim(clamp(u + 1.2 / rx, -1, 1))) * (ry + 1);
    for (let j = -Math.floor(h); j <= h; j++) {
      const a = x + i,
        b = y + j;
      if (Math.abs(j) > h - 1 || Math.abs(j) > next) {
        s.dot(a, b, ink(DARK));
        continue;
      }
      const v = j / h,
        turn = Math.asin(clamp(v, -1, 1)) / Math.PI + 0.5, // 0 is on top, 1 below
        band = Math.floor(turn * 7 + 0.02),
        edge = (turn * 7 + 0.02) % 1,
        light = 0.35 + v * 2.9 + Math.max(0, u) ** 4 * 1.5 + u * u * 0.6 - (v > 0.72 ? (v - 0.72) * 5 : 0),
        spot = Math.hypot((u - 0.28) * 1.4, v + 0.62) < 0.2 + (BAYER[(b & 3) * 4 + (a & 3)] || 0) * 0.08 ? -1.2 : 0,
        frame = Math.abs(((u * 5.5 * (1 + 0.05 * v * v) + 50) % 1) - 0.5) < 0.5 / rx * 3 ? 0.7 : 0, // prettier-ignore
        c = (band % 2 ? CLOTH : red)[clamp(Math.round(light + 0.9 + spot + frame + (edge * h < 1.1 ? 0.8 : 0) + (BAYER[(b & 3) * 4 + (a & 3)] || 0) * 0.6), 0, 6)]; // prettier-ignore
      s.dot(a, b, ink(c));
    }
  }
  /* its nose: a brass cap with a ring, and lines that hold it */
  const cap = 0.93;
  for (let i = X(cap); i <= x + rx; i++) {
    const h = slim(Math.min(1, (i - x) / (rx + 1))) * (ry + 1) - 1;
    for (let j = -Math.floor(h); j <= h; j++)
      s.dot(i, y + j, ink(BRASS[clamp(Math.floor((j / h + 0.9) * 1.7 + BAYER[(j & 3) * 4 + (i & 3)]), 0, 3)]));
    if (i === X(cap)) s.rect(i - 1, y - h, 1, h * 2, DARK, 0.6);
  }
  box(x + rx + 1, y - 1, 3, 3, BRASS[1]);
  /* the name on a cloth that lies round the hull */
  const size = room(s, name, rx * 1.36, ry * 0.95, 3),
    half = Math.round(Math.min(rx * 0.8, s.wide(name, size) / 2 + 11)),
    deep = Math.max(10, ...s.letters(name).map(g => g.top + g.rows.length)) * size,
    high = deep + 10,
    cx = x + Math.round(4 * k),
    bend = i => Math.round((1 - (i / (half + 6)) ** 2) * 3 * Math.min(1, k + 0.2)),
    look = lookOf({ tint });
  for (let i = -half; i <= half; i++) {
    const top = y - Math.round(high / 2) + bend(i) - 1,
      side = Math.abs(i) === half,
      fold = Math.abs(i) > half - 5 ? 0.3 : 0;
    s.rect(cx + i, top + 2, 1, high + 2, '#000000', 0.22);
    s.rect(cx + i, top - 1, 1, high + 2, DARK);
    if (side) continue;
    s.rect(cx + i, top, 1, high, mix(look.edge, look.side, 0.55 - fold));
    s.rect(cx + i, top, 1, 1, BRASS[0]);
    s.rect(cx + i, top + 1, 1, 1, BRASS[2]);
    s.rect(cx + i, top + high - 2, 1, 1, BRASS[1]);
    s.rect(cx + i, top + high - 1, 1, 1, BRASS[2]);
    if (i % 3) s.rect(cx + i, top + high + 1, 1, 2 + (i % 2), BRASS[i % 2 ? 1 : 2]); // fringes
  }
  title(s, name, cx + size / 2, y - Math.round(high / 2) + 4, size, { ...look, edge: DARK }, {
    at: (_, r) => ({ y: bend(r.x + r.wide / 2 - cx) }),
    glint: (t * 0.35) % 1.8,
  }); // prettier-ignore
  /* the fin that looks at us */
  const long = Math.round(30 * k);
  for (let i = 0; i <= long; i++) {
    const h = Math.max(1, Math.round((2 + (i / long) * 4) * k)),
      a = X(-0.7) - i;
    s.rect(a, y - h - 1, 1, h * 2 + 2, DARK);
    if (i && i < long) {
      s.rect(a, y - h, 1, h * 2, red[3]);
      s.rect(a, y - h, 1, Math.max(1, h * 0.7), red[1]);
    }
  }
  /* ---- the cabin ---- */
  const w = Math.round(52 * k), // half of it
    ch = Math.round(22 * k) + 2,
    top = y + ry + Math.round(9 * k),
    mid = x + Math.round(2 * k);
  /* a keel under the hull, and ropes that cross */
  for (let i = -Math.round(w * 1.25); i <= w * 1.25; i++) {
    const b = Math.round(y + H((mid + i - x) / rx)) - 1;
    s.rect(mid + i, b, 1, 4, DARK);
    s.rect(mid + i, b + 1, 1, 2, i % 6 ? WOOD[1] : WOOD[3]);
  }
  for (const q of [-0.9, -0.32, 0.32, 0.9])
    for (const d of [-0.2, 0.2]) s.line(mid + (q + d) * w, y + H(q * 0.45) + 1, mid + q * w, top, 1, '#5a3a4a');
  /* bunting from the nose along to the cabin, and on to the tail */
  const string = (x0, y0, x1, y1, sag, seed) => {
    const n = Math.round(Math.hypot(x1 - x0, y1 - y0));
    for (let i = 0; i <= n; i++) {
      const q = i / n,
        a = Math.round(lerp(x0, x1, q)),
        b = Math.round(lerp(y0, y1, q) + Math.sin(q * Math.PI) * sag);
      s.rect(a, b, 1, 1, DARK);
      if (i % 8 === 3 && i < n - 5) {
        const c = BUNTING[(seed + (i >> 3)) % 5],
          blow = Math.round(Math.sin(t * 6 + i * 0.5));
        for (let j = 0; j < 5; j++) s.rect(a - 2 + (j >> 1) + (j > 2 ? blow : 0), b + 1 + j, 5 - 2 * (j >> 1), 1, j < 1 ? mix(c, '#ffffff', 0.4) : c); // prettier-ignore
      }
    }
  };
  if (k > 0.5) {
    string(X(0.9), y + H(0.9) * 0.8, mid + w, top + 1, 5 * k, 0);
    string(mid - w, top + 1, X(-0.72), y + H(-0.72) + 2, 5 * k, 2);
  }
  /* the engine, on an arm behind, and its propeller: only a shimmer with a blade in it now and then */
  const ex = mid - w - Math.round(9 * k),
    ey = top + Math.round(ch * 0.5);
  s.rect(ex, ey, mid - w - ex, 2, DARK);
  s.ball(ex, ey, Math.max(3, 5 * k), ['#f4f0ff', '#c4bcdc', '#8d86a6', '#5a5274'], DARK, 1.5);
  const f = Math.floor(t * 16) % 4,
    px = ex - Math.round(8 * k) - 1,
    r = Math.round(13 * k);
  for (let j = -r; j <= r; j++) {
    const m = Math.sqrt(1 - (j / (r + 0.5)) ** 2);
    s.rect(px - Math.round(m * 2), ey + j, Math.round(m * 4) + 1, 1, '#ffffff', 0.26);
  }
  s.rect(px, ey - [r, r * 0.7, r * 0.25, r * 0.7][f], 1, [r, r * 0.7, r * 0.25, r * 0.7][f] * 2 + 1, '#f4f0ff', 0.9);
  s.rect(px, ey - 1, 3, 3, BRASS[1]);
  /* a boat of planks, round in front */
  for (let j = 0; j < ch; j++) {
    const q = j / ch,
      back = Math.round(q > 0.7 ? ((q - 0.7) * 8) ** 2 * k * 0.9 : 0),
      bow = Math.round(q > 0.35 ? ((q - 0.35) * 4.4) ** 2 * k * 1.3 : 0);
    s.rect(mid - w - 1 + back, top + j, w * 2 + 6 * k + 2 - back - bow, 1, DARK);
    if (!j || j === ch - 1) continue;
    s.rect(
      mid - w + back,
      top + j,
      w * 2 + 6 * k - back - bow,
      1,
      j < 3 ? WOOD[0] : j > ch * 0.72 ? WOOD[3] : (j - 3) % 5 === 4 ? WOOD[2] : WOOD[1],
    );
    if (j > 3 && j < ch * 0.72) s.rect(mid - w + back, top + j, 2, 1, WOOD[0]);
  }
  s.rect(mid - w, top + Math.round(ch * 0.72), w * 2 + 4 * k, 1, BRASS[1]);
  s.rect(mid - w, top + Math.round(ch * 0.72) + 1, w * 2 + 3 * k, 1, BRASS[3]);
  /* somebody looks out of every window. Those in finer pixels than the rest would look wrong here */
  const out = kids.filter(p => p.little && (p.little.scale ?? 1) >= 1);
  const wide = k > 0.7 ? 14 : 9,
    n = Math.max(2, Math.floor((w * 2 - 4) / (wide + 6))),
    tall = Math.max(4, Math.round(ch * 0.56) - 1);
  for (let i = 0; i < n; i++) {
    const a = Math.round(mid - w + 5 + (i * (w * 2 - 10 - wide)) / Math.max(1, n - 1)),
      b = top + 3;
    box(a, b, wide, tall, '#ffcf6a');
    s.rect(a, b, wide, Math.ceil(tall / 2), '#ffe9a8');
    const pack = out[i % Math.max(1, out.length)];
    if (pack && k > 0.5) {
      const l = pack.little,
        p = l.draw(i, Math.sin(t * 1.3 + i * 2) > 0.2 ? 'happy' : 'resting', Math.floor((t + i * 0.4) * l.fps), {
          dir: i % 2 ? 1 : -1,
          like: {},
        }),
        /* its head, whatever else there is of it stays below the sill */
        rows =
          Array.from({ length: p.h }, (_, j) => j).find(j =>
            Array.from({ length: p.w }, (_, u) => p.px[j * p.w + u]).some(Boolean),
          ) || 0,
        left = Math.round((p.w - wide) / 2),
        up = Math.round(Math.max(0, Math.sin(t * 5 + i * 1.4)) * 1.4);
      for (let v = 0; v < tall; v++)
        for (let u = 0; u < wide; u++) {
          const j = v + rows - 2 + up,
            m = p.flip ? p.w - 1 - (u + left) : u + left;
          const c = j >= 0 && j < p.h && m >= 0 && m < p.w && p.px[j * p.w + m];
          if (c) s.dot(a + u, b + v, ink(c));
        }
    }
    s.rect(a, b, wide, 1, '#ffffff', 0.5);
    s.rect(a - 1, b + tall, wide + 2, 1, BRASS[1]);
  }
  /* sandbags along its side, and lamps below that take turns */
  if (k > 0.6)
    for (let i = 0; i < 4; i++) {
      const a = Math.round(mid - w * 0.72 + i * w * 0.42),
        b = top + ch - 1 + Math.round(Math.sin(t * 2 + i));
      s.rect(a, b, 1, 4, DARK);
      box(a - 2, b + 4, 5, 5, '#d8b48a');
      s.rect(a + 1, b + 4, 2, 5, '#a8805e');
      s.rect(a - 1, b + 3, 3, 1, red[3]);
    }
  /* a flag at the very back */
  const fx = X(-0.66) - Math.round(30 * k),
    fy = y - Math.round(ry * 1.12);
  s.rect(fx, fy - 11 * k, 1, 12 * k, DARK);
  for (let i = 0; i < 15 * k; i++) {
    const v = fy - 11 * k + Math.sin(t * 7 - i * 0.45) * 1.5 * (i / 15);
    s.rect(fx - i, v - 1, 1, 8 * k + 2, DARK);
    s.rect(fx - i, v, 1, 8 * k, i % 6 < 3 ? '#ffffff' : red[2]);
  }
}
