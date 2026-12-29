/* What closes in front of the stream before a place is seen, and in front of the place before the stream is back:
     cover(s, q, t)   q from 0 to 1 it closes, at 1 nothing behind it is seen, from 1 to 2 it opens */
import { clamp, ease, ink, lerp, luck, mix, out } from './stage.js';

const shut = q => (q <= 1 ? q : 2 - q);

/* pillars of basalt shoot up, and sink again */
const STONE = ['#a79fbd', '#857b9c', '#645b7c', '#4a4260', '#2e283f'];
export function basalt(s, q) {
  const w = 13,
    n = Math.ceil(s.w / w) + 1,
    high = s.h + 26;
  for (const row of [0, 1])
    for (let i = -1; i < n; i++) {
      const late = luck(i * 3 + row) * 0.45,
        z = q <= 1 ? out(clamp((q - late) / 0.55, 0, 1)) : 1 - ease(clamp((q - 1 - late) / 0.55, 0, 1));
      if (z <= 0) continue;
      const x = i * w + row * 6,
        y = Math.round(s.h + 8 - z * high - (row ? 0 : luck(i) * 6)),
        c = row ? 0 : 1;
      /* a top with six corners, and three sides in three lights */
      for (let u = 0; u < w; u++) {
        const e = u < 3 ? 3 - u : u > w - 4 ? u - w + 4 : 0,
          side = u === 0 || u === w - 1 ? 4 : u < 4 ? 1 : u < 9 ? 2 : 3;
        s.rect(x + u, y + 8 - e, 1, s.h - y, STONE[Math.min(4, side + c)]);
        s.rect(x + u, y + e, 1, 8 - 2 * e, STONE[c]);
        s.rect(x + u, y + e, 1, 1, '#b9b2d0');
        s.rect(x + u, y + 8 - e, 1, 1, STONE[4]);
      }
      for (let y1 = y + 20 + luck(i + 5) * 14, n1 = 0; y1 < s.h; y1 += 21, n1++) {
        const hot = row && luck(i * 5 + n1) > 0.72;
        s.rect(x + 1, y1, w - 2, 1, hot ? '#ff8a2e' : STONE[4]);
        s.rect(x + 1, y1 + 1, w - 2, 1, hot ? '#7a3a3a' : STONE[1 + c]);
        if (hot) s.rect(x + 3, y1, 4, 1, '#ffd75a');
      }
    }
}
/* a wall is built from below, and then it bursts */
const CLAY = ['#d98a62', '#c9714c', '#bb613f', '#cf7c55'];
export const brickAt = (s, x, y, w, h, n) => {
  s.rect(x, y, w, h, '#5b2a24');
  s.rect(x, y, w - 1, h - 1, CLAY[n % 4]);
  s.rect(x, y, w - 1, 1, '#f0b088');
  s.rect(x, y + h - 2, w - 1, 1, '#97472f');
  if (n % 5 === 0) s.rect(x + 3, y + 3, 3, 1, '#97472f');
};
export function wall(s, q) {
  const [w, h] = [18, 9],
    rows = Math.ceil(s.h / h);
  for (let j = 0; j < rows; j++)
    for (let i = -1; i <= s.w / w; i++) {
      const n = j * 37 + i + 1,
        x = i * w + (j % 2) * 9,
        y = s.h - (j + 1) * h;
      if (q <= 1) {
        const at = (j / rows) * 0.62 + luck(n) * 0.2,
          z = clamp((q - at) / 0.18, 0, 1);
        if (z) brickAt(s, x, Math.round(lerp(y - s.h * 0.7, y, z * z)), w, h, Math.floor(luck(n) * 40));
        continue;
      }
      const cx = x + 9 - s.w / 2,
        cy = y - s.h * 0.6,
        far = Math.hypot(cx, cy) / Math.hypot(s.w / 2, s.h * 0.6),
        z = q - 1 - far * 0.3;
      if (z <= 0) brickAt(s, x, y, w, h, Math.floor(luck(n) * 40));
      else {
        const a = Math.atan2(cy, cx),
          v = s.w * (0.5 + luck(n + 2) * 0.6);
        brickAt(s, x + Math.cos(a) * v * z, y + Math.sin(a) * v * z * 0.7 + s.h * 2.2 * z * z, w, h, Math.floor(luck(n) * 40));
      }
    }
}
/* large leaves from both sides */
const GREENS = [['#7fd07a', '#4fae5c', '#2f8a4c'], ['#5fbf74', '#37965a', '#22734a'], ['#a5dd78', '#6cbc55', '#42954a'], ['#4fae72', '#2b8055', '#1b6245']]; // prettier-ignore
const DEEP = '#0f3a2c',
  cutLeaves = new Map();
/* a leaf that points to the right, drawn once for each turn and colour: { px, w, h } with its stalk in the middle */
const leaf = (turn, n) => {
  const id = turn * 10 + n;
  if (cutLeaves.has(id)) return cutLeaves.get(id);
  const [long, thick, g] = [50 + (n % 3) * 5, 11 + (n % 2) * 3, GREENS[n % 4]],
    a = turn * 0.16,
    [co, si] = [Math.cos(a), Math.sin(a)],
    box = long + 2,
    w = box * 2 + 1,
    px = new Uint32Array(w * w);
  for (let j = -box; j <= box; j++)
    for (let i = -box; i <= box; i++) {
      const u = i * co + j * si,
        v = -i * si + j * co + Math.sin((u / long) * 3) * 2,
        q = u / long;
      if (q < 0 || q > 1) continue;
      const half = thick * Math.sin(Math.PI * q ** 0.8);
      if (Math.abs(v) > half) continue;
      const vein = Math.abs((u + 200 - Math.abs(v) * 0.9) % 9) < 1,
        c =
          Math.abs(v) > half - 1.2
            ? DEEP
            : Math.abs(v) < 0.8
              ? g[0]
              : v < 0
                ? vein
                  ? g[2]
                  : v < -half * 0.55
                    ? g[0]
                    : g[1]
                : vein
                  ? DEEP
                  : g[2];
      px[(j + box) * w + i + box] = ink(c);
    }
  const r = { px, w, h: w };
  cutLeaves.set(id, r);
  return r;
};
export function leaves(s, q, t) {
  const z = ease(clamp(shut(q), 0, 1)),
    step = 17,
    n = Math.ceil(s.h / step) + 2,
    rows = Math.ceil(s.w / 2 / 26) + 2;
  if (!z) return;
  for (const d of [-1, 1]) {
    /* how far the tips of the first row have come */
    const front = d < 0 ? lerp(-8, s.w / 2 + 26, z) : lerp(s.w + 8, s.w / 2 - 26, z);
    for (let y = 0; y < s.h; y++) {
      const e = Math.round(front + d * (34 + Math.sin(y / 6) * 3));
      if (d < 0) s.rect(0, y, e, 1, '#154c38');
      else s.rect(e, y, s.w - e, 1, '#154c38');
    }
    for (let k = rows - 1; k >= 0; k--) {
      const x = front + d * (52 + k * 26);
      if (x < -60 || x > s.w + 60) continue;
      for (let i = 0; i < n; i++) {
        const m = i * 7 + k * 13 + (d > 0 ? 50 : 0),
          sways = Math.round((luck(m + 3) - 0.5) * 6 + Math.sin(t * 6 + m) * 0.6),
          l = leaf(sways, m % 12);
        s.put(
          l.px,
          l.w,
          l.h,
          x + d * luck(m + 1) * 8 - (l.w >> 1),
          (i - 0.7 + (k % 2) * 0.5) * step + luck(m) * 6 - (l.h >> 1),
          1,
          d > 0,
        );
      }
    }
  }
}
/* banks of cloud or steam roll up one before the other, until there is nothing else, and sink again */
export const banks =
  ([rim, light, full, low, deep]) =>
  (s, q, t) => {
    const n = 6,
      high = s.h / (n - 1),
      [a, b, c, d, e] = [rim, light, full, low, deep].map(ink);
    for (let k = 0; k < n; k++) {
      /* the one behind is the highest, and those in front come up later */
      const late = (k / n) * 0.42,
        z = q <= 1 ? out(clamp((q - late) / 0.58, 0, 1)) : 1 - ease(clamp((q - 1 - (0.42 - late)) / 0.58, 0, 1));
      if (z <= 0) continue;
      const top = lerp(s.h + 34, k * high - 12, z),
        way = (k % 2 ? 1 : -1) * t * 16,
        wide = 34 + (k % 3) * 7,
        line = new Float32Array(s.w).fill(1e4),
        own = new Float32Array(s.w),
        first = Math.floor((-way - 60) / wide);
      /* its edge is made of round heads: a large one, then a small one */
      for (let i = first; i * wide + way < s.w + 60; i++)
      for (const [u, v, r] of [[0, luck(i * 5 + k) * 8, wide * 0.62], [wide * 0.5, 9 + luck(i * 3 + k) * 5, wide * 0.4]]) {
        const [x, y] = [i * wide + way + u, top + v + r];
        for (let g = Math.max(0, Math.ceil(x - r)); g < Math.min(s.w, x + r); g++) {
          const h = y - Math.sqrt(r * r - (g - x) ** 2);
          if (h < line[g]) {
            line[g] = h;
            own[g] = (g - x) / r;
          }
        }
      } // prettier-ignore
      for (let x = 0; x < s.w; x++) {
        const y0 = Math.min(Math.round(line[x]), Math.round(top + 34)),
          /* light comes from the left above, so the right of each head is in shadow */
          lit = 10 - own[x] * 8,
          floor = top + 30 + Math.sin((x - way) / 9) * 3 + Math.sin((x - way) / 23 + k) * 4;
        for (let y = Math.max(0, y0); y < s.h; y++) {
          const v = y - y0 + ((x + y) & 1 ? 1.5 : 0),
            g = y - floor + ((x + y) & 1 ? 2 : 0);
          s.px[y * s.w + x] = v < Math.max(2, lit * 0.45) ? a : v < lit ? b : g < 0 ? c : g < 15 ? d : e;
        }
      }
      /* smaller heads in front of the large ones */
      for (let i = first; i * wide + way < s.w + 60; i++) {
        const [x, y, r] = [
          i * wide + way + wide * (0.2 + luck(i + k * 7) * 0.4),
          top + 32 + luck(i * 3 + k) * 9,
          8 + luck(i * 7 + k) * 5,
        ];
        for (let v = -Math.floor(r); v < r * 0.2; v++)
          for (let u = -Math.floor(r * 1.3); u <= r * 1.3; u++) {
            const [X, Y] = [Math.round(x + u), Math.round(y + v)];
            if (Math.hypot(u / 1.3, v) > r || X < 0 || X >= s.w || Y < 0 || Y >= s.h) continue;
            const z = Math.hypot(u / 1.3 - r * 0.25, v - r * 0.3) + ((X + Y) & 1 ? 1 : 0);
            s.px[Y * s.w + X] = z > r * 1.02 ? b : z > r * 0.55 ? c : d;
          }
      }
    }
  };
export const steam = banks(['#ffffff', '#fdf3f1', '#f7e1e2', '#eccad3', '#dcb2c4']);
export const clouds = banks(['#ded8ff', '#b9aeee', '#9388d4', '#7369b6', '#574e94']);
/* a wooden blind: every slat turns until they are one wall */
export function blinds(s, q) {
  const h = 11,
    n = Math.ceil(s.h / h);
  for (let j = 0; j < n; j++) {
    const late = q <= 1 ? j / n : 1 - j / n,
      z = clamp((shut(q) * 1.5 - late * 0.5) / 1, 0, 1),
      high = Math.round(h * z),
      y = j * h + ((h - high) >> 1);
    if (!high) continue;
    s.rect(0, y, s.w, high, '#8a5a3a');
    s.rect(0, y, s.w, Math.max(1, high * 0.25), '#c98f5a');
    if (high > 4) {
      s.rect(0, y + 1, s.w, 1, '#e3b27a');
      s.rect(0, y + high - 2, s.w, 1, '#6a4029');
      for (let x = luck(j) * 40; x < s.w; x += 38 + luck(x + j) * 30) s.rect(x, y + 4, 12, 1, '#754930');
    }
    s.rect(0, y + high - 1, s.w, 1, '#2f1a18');
  }
  if (q > 0.05 && q < 1.95)
    for (const x of [0.12, 0.5, 0.88]) {
      s.rect(s.w * x - 1, 0, 3, s.h * Math.min(1, shut(q) * 2), '#2f1a18');
      s.rect(s.w * x, 0, 1, s.h * Math.min(1, shut(q) * 2), '#f1dcb8');
    }
}
/* reeds stand up from the water, with the thick brown heads they have */
const REED = [['#a9c76a', '#6f9a4c', '#416b3d'], ['#8db45c', '#557f45', '#30563a'], ['#c3cf7e', '#86a556', '#527444']]; // prettier-ignore
export function reeds(s, q, t) {
  const n = 5;
  for (let k = 0; k < n; k++) {
    const late = (k / n) * 0.4,
      z = q <= 1 ? out(clamp((q - late) / 0.6, 0, 1)) : 1 - ease(clamp((q - 1 - (0.4 - late)) / 0.6, 0, 1));
    if (z <= 0) continue;
    const top = lerp(s.h + 60, (k * s.h) / n - 6, z);
    /* what is between them is dark, and darker further back */
    for (let x = 0; x < s.w; x++)
      s.rect(x, top + 26 + luck(x + k * 90) * 12, 1, s.h, ['#1f4438', '#214b3b', '#24523d', '#285a40', '#2c6243'][k]);
    for (let i = -2; i < s.w / 5 + 2; i++) {
      const m = i * 5 + k * 71,
        c = REED[Math.floor(luck(m) * 3)],
        foot = i * 5 + luck(m + 1) * 4,
        y0 = top + luck(m + 2) * 30,
        lean = (luck(m + 3) - 0.5) * 16 + Math.sin(t * 4 + i * 0.4 + k) * 2.5,
        high = s.h / n + 70;
      for (let j = 0; j < high; j++) {
        const u = 1 - j / high,
          x = foot + lean * u * u,
          wide = u > 0.8 ? 1 : u > 0.45 ? 2 : 3;
        s.rect(x, y0 + j, wide, 1, c[1]);
        s.rect(x, y0 + j, 1, 1, c[0]);
        if (wide > 1) s.rect(x + wide - 1, y0 + j, 1, 1, c[2]);
      }
      if (luck(m + 4) > 0.72) {
        const x = Math.round(foot + lean * 0.94);
        s.rect(x - 2, y0 + 4, 5, 15, '#2f1a18');
        s.rect(x - 1, y0 + 3, 3, 17, '#2f1a18');
        s.rect(x - 1, y0 + 4, 3, 15, '#8a5230');
        s.rect(x - 1, y0 + 5, 1, 12, '#c18350');
        s.rect(x + 1, y0 + 5, 1, 13, '#643620');
      }
    }
  }
}
/* wool falls over everything, lock by lock, as it does over his eyes */
export function wool(s, q, t) {
  const n = 5,
    C = ['#ffc48a', '#f4a062', '#e08148', '#b85a32', '#7c3322'].map(ink);
  for (let k = n - 1; k >= 0; k--) {
    const late = ((n - 1 - k) / n) * 0.35,
      z = q <= 1 ? out(clamp((q - late) / 0.65, 0, 1)) : 1 - ease(clamp((q - 1 - (0.35 - late)) / 0.65, 0, 1));
    if (z <= 0) continue;
    const wide = 17,
      low = ((k + 1) * s.h) / n + 14;
    for (let i = -1; i <= s.w / wide + 1; i++) {
      const m = i * 3 + k * 47,
        mid = i * wide + (k % 2) * (wide / 2) + 4,
        end = low * z + (luck(m) - 0.5) * 16 - 12;
      for (let y = 0; y < end; y++) {
        const tip = clamp((end - y) / 16, 0, 1),
          half = (wide / 2 + 3) * Math.sqrt(tip),
          x = mid + Math.sin(y / 9 + luck(m + 1) * 6 + Math.sin(t * 5 + i) * 0.25) * 3.4;
        for (let u = -Math.round(half); u <= half; u++) {
          const X = Math.round(x + u);
          if (X < 0 || X >= s.w || y >= s.h) continue;
          /* every lock is twisted, so light goes round it */
          const f = u / (half + 0.5),
            curl = (y + f * 7 + luck(m + 2) * 11) % 11,
            v =
              Math.abs(f) > 0.95 || tip < 0.05 ? 3 : curl < 1.2 ? (f > 0.2 ? 3 : 2) : curl < 5 && f < 0.3 ? 0 : f > 0.55 ? 2 : 1;
          s.px[y * s.w + X] = C[v];
        }
      }
    }
  }
}
/* a quilt is pulled up over everything, and falls down again */
const PATCH = [['#e8909a', '#c9606f'], ['#f3dcae', '#d9b67c'], ['#8fb6d8', '#5f8ab4'], ['#c3d59a', '#92ab68'], ['#e9b27a', '#c78649'], ['#c4a5d8', '#9576b0']]; // prettier-ignore
export function quilt(s, q, t) {
  const z = q <= 1 ? out(q) : 1 - ease(q - 1),
    top = lerp(s.h + 16, -16, z),
    size = 27;
  for (let x = 0; x < s.w; x++) {
    const fold = Math.sin(x / 23 + t * 4) * 4 + Math.sin(x / 9 - t * 3) * 1.6,
      y0 = Math.round(top + fold);
    for (let y = Math.max(0, y0); y < s.h; y++) {
      const v = y - y0;
      let c;
      if (v < 9) c = v < 1 || v > 7 ? '#6d2836' : v < 3 ? '#ffb0b8' : (x + v) % 6 < 3 ? '#d84a5c' : '#c33a4e';
      else {
        const [i, j] = [Math.floor((x + 6) / size), Math.floor(v / size)],
          [a, b] = [(x + 6) % size, v % size],
          m = i * 5 + j * 3 + ((i * j) % 4),
          p = PATCH[m % 6];
        c =
          a === 0 || b === 0
            ? '#5a3040'
            : (a === 2 || b === 2 || a === size - 2 || b === size - 2) && (a + b) % 5 < 3
              ? '#fff6e4'
              : p[0];
        if (c === p[0]) {
          const [u, w] = [a - size / 2, b - size / 2];
          if (m % 3 === 0 && (a + b) % 8 < 2) c = p[1];
          else if (m % 3 === 1 && (u + 40) % 7 < 2 && (w + 40) % 7 < 2) c = '#fff6e4';
          else if (m % 3 === 2 && Math.abs(Math.hypot(u, w) - 7) < 1) c = p[1];
          else if (a > size - 5 || b > size - 5) c = mix(p[0], p[1], 0.5);
        }
        const shade = Math.sin(x / 23 + t * 4 + v / 60);
        if (shade < -0.55) c = mix(c, '#5a3040', 0.16);
      }
      s.dot(x, y, ink(c));
    }
  }
}
/* one dune after the other blows across, with the ripples the wind makes */
const SAND = [['#8a5a9c', '#6f4588', '#573572'], ['#b06a98', '#8f5288', '#713f74'], ['#d5868a', '#b0687e', '#8b4e6c'], ['#eda780', '#cf8374', '#a86469'], ['#ffc98c', '#eda67c', '#cb8069']]; // prettier-ignore
export function dunes(s, q, t) {
  const n = SAND.length;
  for (let k = 0; k < n; k++) {
    const late = (k / n) * 0.4,
      z = q <= 1 ? out(clamp((q - late) / 0.6, 0, 1)) : 1 - ease(clamp((q - 1 - (0.4 - late)) / 0.6, 0, 1));
    if (z <= 0) continue;
    const c = SAND[k].map(ink),
      top = lerp(s.h + 20, k ? (k * s.h) / n : -24, z),
      way = (1 - z) * (k % 2 ? -140 : 140) + t * 7 * (k % 2 ? 1 : -1);
    for (let x = 0; x < s.w; x++) {
      const u = (x + way + k * 61) / 46,
        crest = Math.sin(u) * 8 + Math.sin(u * 0.43 + k) * 7,
        steep = Math.max(0, Math.cos(u)) * (16 + Math.sin(u * 2) * 6),
        y0 = Math.round(top + crest);
      for (let y = Math.max(0, y0); y < s.h; y++) {
        const v = y - y0,
          odd = (x + y) & 1,
          wave = (v + Math.sin((x + way) / 7 + v / 15) * 2.2 + 400) % (9 + v / 14);
        s.px[y * s.w + x] =
          v < 2
            ? c[0]
            : v < steep + odd * 3 && steep > 2
              ? c[2]
              : wave < 1.3
                ? c[2]
                : wave < 2.6 || v < 8 + odd * 3
                  ? c[0]
                  : c[1];
      }
    }
    for (let i = 0; i < 16; i++) {
      const g = (t * (0.9 + luck(i)) + luck(i + k * 9)) % 1;
      s.rect(g * s.w, top - 8 + luck(i * 3 + k) * 24 - Math.sin(g * 6) * 5, 3, 1, '#ffdcae', 0.8);
    }
  }
}
export const dim = (s, k, c = '#0d0b26') => {
  if (k > 0) for (let i = 0; i < s.px.length; i++) if (s.px[i]) s.px[i] = mix(s.px[i], c, k);
};
