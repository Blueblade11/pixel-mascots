/* Dunk the mallard: the gentleman next to Gus. */
(root => {
const W = 104, H = 80, OX = 16, OY = 20, FLOOR = 55, FPS = 16, LOOP = 48;
const INK = '#17131f', WHITE = '#ffffff', PAPER = '#fbf5ea';

/* ---- pixels ---- */
const layer = () => new Array(W * H).fill(null);
let M = [1, 0, 0, 1, 0, 0];                             // where the drawing sits right now: turned and moved
const at = (x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
const inFrame = (dx, dy, a, cx, cy, fn) => {            // moved by (dx, dy), turned a radians round (cx, cy)
  const o = M, c = Math.cos(a), s = Math.sin(a), e = cx + dx - c * cx + s * cy, f = cy + dy - s * cx - c * cy;
  M = [o[0] * c + o[2] * s, o[1] * c + o[3] * s, -o[0] * s + o[2] * c, -o[1] * s + o[3] * c, o[0] * e + o[2] * f + o[4], o[1] * e + o[3] * f + o[5]]; fn(); M = o;
};
/* a thing always stands on whole pixels, wherever it is carried: half a pixel to the side would give it another outline, and it
   would wobble on its way */
const planted = (x, y, fn) => { const o = M, a = Math.round(x), b = Math.round(y), [u, v] = at(x, y); M = [...o.slice(0, 4), Math.round(u) - o[0] * a - o[2] * b, Math.round(v) - o[1] * a - o[3] * b]; try { return fn(a, b); } finally { M = o; } };
const still = fn => { const o = M; M = [1, 0, 0, 1, 0, 0]; fn(); M = o; };
/* A face is made of single pixels, and turned a little they would come out different in every picture. So it goes where the turn takes
   it, but stays as it is drawn: upright, or turned by a quarter when he lies on his side */
const level = (x, y, fn) => { const o = M, [u, v] = at(x, y), k = Math.round(Math.atan2(o[1], o[0]) / Math.PI * 2) * Math.PI / 2, c = Math.round(Math.cos(k)), s = Math.round(Math.sin(k)), X = Math.round(x), Y = Math.round(y); if (!o[1] && o[0] > 0) return fn(x, y); M = [c, s, -s, c, Math.round(u) - c * X + s * Y, Math.round(v) - s * X - c * Y]; try { return fn(X, Y); } finally { M = o; } };
const raw = (l, x, y, c) => { x = Math.round(x) + OX; y = Math.round(y) + OY; if (x >= 0 && y >= 0 && x < W && y < H) l[y * W + x] = c; };
const put = (l, x, y, c) => { const [u, v] = at(x, y); raw(l, u, v, c); };
const cell = (l, x, y) => { x = Math.round(x) + OX; y = Math.round(y) + OY; return x >= 0 && y >= 0 && x < W && y < H ? l[y * W + x] : null; };
/* turned by any angle, however small: every pixel in reach asks whether it lies in the bar. So stripes, bands and the thing they
   sit on step at the same places, and nothing slides about on a tool that swings. A line never gets thinner than a pixel */
const tilted = (w, h) => Math.abs(M[1]) > .02 && w * h > 4;
const leaning = (l, x, y, w, h, c) => { const cx = x + (w - 1) / 2, cy = y + (h - 1) / 2, a = Math.max(w, 1) / 2, b = Math.max(h, 1) / 2, [u, v] = at(cx, cy), D = M[0] * M[3] - M[1] * M[2], r = Math.ceil(Math.hypot(a, b)) + 1, m = Math.round(u), n = Math.round(v); for (let q = n - r; q <= n + r; q++) for (let p = m - r; p <= m + r; p++) { const i = p - u, j = q - v, e = (i * M[3] - j * M[2]) / D, f = (j * M[0] - i * M[1]) / D; if (e >= -a && e < a && f >= -b && f < b) raw(l, p, q, c); } };
const rect = (l, x, y, w, h, c = 1) => { if (tilted(w, h)) return leaning(l, x, y, w, h, c); if (h === 1 && w > 3 && Math.abs(M[1]) > .3) return line(l, x, y, x + w - 1, y, c); let [u, v] = at(x, y); if (M[0] < -.7) { u -= w - 1; v -= h - 1; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) raw(l, Math.round(u) + i, Math.round(v) + j, c); };
const art = (l, x, y, rows, pal, flip) => {
  if (M[0] < .85) {                                     // well turned: ask for every pixel in reach what is drawn there
    const w = rows[0].length, h = rows.length, [u, v] = at(x + w / 2, y + h / 2), r = Math.ceil(Math.hypot(w, h) / 2) + 1;
    for (let q = Math.round(v) - r; q <= v + r; q++) for (let p = Math.round(u) - r; p <= u + r; p++) { const a = p - u, b = q - v, i = Math.floor(a * M[0] + b * M[1] + w / 2), j = Math.floor(a * M[2] + b * M[3] + h / 2), k = rows[j]?.[flip ? w - 1 - i : i]; if (pal[k]) raw(l, p, q, pal[k]); } return;
  }
  const [u, v] = at(x, y).map(Math.round); rows.forEach((r, j) => [...r].forEach((k, i) => { if (pal[k]) raw(l, u + (flip ? r.length - 1 - i : i), v + j, pal[k]); })); };
const fill = (l, p, c) => {                             // p is already in place
  let a = 1e9, b = -1e9; for (const [, y] of p) { a = Math.min(a, y); b = Math.max(b, y); }
  for (let y = Math.floor(a); y <= b; y++) { const v = y + .01, cut = []; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [m, n] = p[i], [q, r] = p[j]; if ((n > v) !== (r > v)) cut.push((q - m) * (v - n) / (r - n) + m); } cut.sort((m, n) => m - n); for (let i = 0; i + 1 < cut.length; i += 2) for (let x = Math.ceil(cut[i] - .01); x < cut[i + 1] - .01; x++) raw(l, x, y, c); }
};
const poly = (l, p, c = 1) => fill(l, p.map(([x, y]) => at(x, y)), c);
const blob = (l, p, c = 1) => { const o = [], n = p.length; for (let i = 0; i < n; i++) { const [a, b, d, e] = [-1, 0, 1, 2].map(k => p[(i + k + n) % n]); for (let t = 0; t < .95; t += .1) o.push([0, 1].map(k => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t ** 3))); } poly(l, o, c); };
const ell = (l, cx, cy, rx, ry, c = 1) => { const [u, v] = at(cx, cy), turned = Math.abs(M[1]) > .3; if (turned && Math.abs(rx - ry) > .5) { const o = []; for (let i = 0; i < 28; i++) o.push([cx + rx * Math.cos(i * TAU / 28), cy + ry * Math.sin(i * TAU / 28)]); return poly(l, o, c); } for (let y = Math.ceil(v - ry); y <= v + ry; y++) for (let x = Math.ceil(u - rx); x <= u + rx; x++) if (((x - u) / rx) ** 2 + ((y - v) / ry) ** 2 <= 1) raw(l, x, y, c); };
const curve = (l, p, w0, w1, col = 1) => { const [a, b, c, d] = p.map(q => at(...q)); for (let i = 0; i <= 60; i++) { const t = i / 60, v = 1 - t, q = k => v ** 3 * a[k] + 3 * v * v * t * b[k] + 3 * v * t * t * c[k] + t ** 3 * d[k], r = (w0 + (w1 - w0) * t) / 2, x = q(0), y = q(1); if (r < .8) { raw(l, x, y, col); continue; } for (let Y = Math.floor(y - r); Y <= y + r; Y++) for (let X = Math.floor(x - r); X <= x + r; X++) if ((X + .5 - x) ** 2 + (Y + .5 - y) ** 2 <= r * r + .2) raw(l, X, Y, col); } };
const line = (l, x0, y0, x1, y1, c = 1, w = 1) => { const a = at(x0, y0), b = at(x1, y1), n = Math.max(1, Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])))); for (let i = 0; i <= n; i++) for (let j = 0; j < w; j++) raw(l, a[0] + (b[0] - a[0]) * i / n + j, a[1] + (b[1] - a[1]) * i / n, c); };
/* no single pixel sticking out of a part, or missing from it */
const tidy = (s, a, b, c, d) => { for (let k = 0; k < 2; k++) { const o = s.slice(); for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const i = y * W + x, m = (x && o[i - 1] ? 1 : 0) + (x < W - 1 && o[i + 1] ? 1 : 0) + (y && o[i - W] ? 1 : 0) + (y < H - 1 && o[i + W] ? 1 : 0); if (o[i] && m < 2) s[i] = null; else if (!o[i] && m > 2) s[i] = o[i - 1] || o[i + 1]; } } };
/* one part: a flat colour, a thin light edge at the top left, a thin shade at the bottom right, an ink line round it.
   ramp is [shade, base, light]; n is how deep the shade goes */
function part(d, fn, ramp, o = {}) {
  const s = layer(); fn(s); let a = W, b = H, c = -1, e = -1;
  for (let i = 0; i < s.length; i++) if (s[i]) { const x = i % W, y = (i - x) / W; if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > e) e = y; } if (c < 0) return s;
  a = Math.max(0, a - 1); b = Math.max(0, b - 1); c = Math.min(W - 1, c + 1); e = Math.min(H - 1, e + 1); if (o.tidy !== false) tidy(s, a, b, c, e);
  const g = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? null : s[y * W + x], [dk, base, hi] = ramp.length > 2 ? ramp : ramp.length > 1 ? [ramp[0], ramp[1], ramp[1]] : [ramp[0], ramp[0], ramp[0]], n = o.n ?? 1, q = Math.ceil(n * .7), h = Math.max(1, n - 1);
  for (let y = b; y <= e; y++) for (let x = a; x <= c; x++) if (g(x, y)) d[y * W + x] = s[y * W + x] !== 1 ? s[y * W + x] : !g(x, y + n) || !g(x + h, y) || !g(x + q, y + q) ? dk : !g(x, y - 1) || !g(x - 1, y - 1) ? hi : base; else if (o.ink !== null && (g(x - 1, y) || g(x + 1, y) || g(x, y - 1) || g(x, y + 1))) d[y * W + x] = o.ink || INK;
  return s;
}
const inked = (d, x, y, rows, pal, flip) => part(d, l => art(l, x, y, rows, pal, flip), [WHITE], { tidy: false });
/* the star postie: a gold star, and the red bag it sits on with a letter looking out; (x, y) is the middle of its upper edge */
const POST = { b: '#33479c', h: '#6b82d6', s: '#22306e', r: '#dc4654', q: '#a82438', k: '#23222f', y: '#ffc83d', w: '#fff0b0' };
const badge = (d, x, y, big) => art(d, x - (big ? 3 : 2), y - 2, big ? ['...w...', '..wyy..', 'wwyyyyy', '.yyyyy.', '.yy.yy.'] : ['..w..', 'wyyyy', '.yyy.', 'yy.yy'], POST);
const satchel = (d, x, y, w, h, tilt = 0) => {
  const a = w / 2, box = (u, v, p, q) => [[x + u, y + v], [x + p, y + v], [x + p + tilt, y + q], [x + u + tilt, y + q]];
  part(d, l => poly(l, [[x - a + 2.6, y - 2.4], [x + a - 3, y - 3.6], [x + a - 2, y + 2], [x - a + 3, y + 2]]), ['#cfd6ea', WHITE, WHITE], { tidy: false });
  part(d, l => poly(l, box(-a, 0, a, h)), [POST.q, POST.r, '#ff8a86'], { tidy: false });
  line(d, x - a + 1 + tilt * .5, y + h * .55, x + a - 1 + tilt * .5, y + h * .55, POST.q); badge(d, x + tilt * .5, y + h * .5, w > 13);
};
const shadow = (d, cx, w, k = 1) => { for (let i = 0; i < 2; i++) for (let x = Math.round(cx - w); x <= cx + w; x++) { const j = Math.round(FLOOR + 1 + i + OY) * W + x + OX; if (x + OX >= 0 && x + OX < W && !d[j] && Math.abs(x - cx) <= w - i * 3) d[j] = k > .6 ? '#00000070' : '#00000048'; } };

/* ---- time ---- */
const TAU = Math.PI * 2, wave = (f, n = 1, o = 0) => Math.sin(TAU * (f * n / LOOP + o)), DEG = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ramp = (f, a, b) => clamp((f - a) / (b - a)), ease = t => t * t * (3 - 2 * t), arc = t => 4 * t * (1 - t), snap = t => 1 + 2.3 * (t - 1) ** 3 + 1.3 * (t - 1) ** 2;
const go = (f, a, b) => ease(ramp(f, a, b)), bump = (f, a, b, c, d) => go(f, a, b) * (1 - go(f, c, d));   // up between a and b, down again between c and d
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
/* through a list of [frame, value], easing from each to the next */
const keys = (f, ...k) => { if (f <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (f <= k[i][0]) return lerp(k[i - 1][1], k[i][1], go(f, k[i - 1][0], k[i][0])); return k[k.length - 1][1]; };
const flip = (f, n, w = 5) => { const s = Math.floor(f / n) % 2 ? 1 : -1; return lerp(-s, s, go(f % n, 0, w)); };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], clamp(t))).toString(16).padStart(2, '0')).join(''); };

/* ---- growing in and shrinking away ---- */
const grow = (d, k, x, y, fn) => {
  if (k >= 1) return fn(d); if (k < .1) return; const t = layer(); fn(t); const cx = Math.round(x) + OX, cy = Math.round(y) + OY;
  const s = layer(), side = (l, i) => !l[i - 1] || !l[i + 1] || !l[i - W] || !l[i + W]; let edge = 0, ink = 0, n = 0;
  for (let i = W; i < W * H - W; i++) if (t[i] && side(t, i)) { edge++; if (t[i] === INK) ink++; }
  for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) { const p = Math.round(cx + (u - cx) / k), q = Math.round(cy + (v - cy) / k), c = p >= 0 && q >= 0 && p < W && q < H && t[q * W + p]; if (c) { s[v * W + u] = c; n++; } }
  if (ink > edge * .6) { if (n < 14) return; const o = s.slice(); for (let i = W; i < W * H - W; i++) if (!s[i] && [i - 1, i + 1, i - W, i + W].some(j => s[j] && s[j] !== INK)) o[i] = INK; for (let i = 0; i < o.length; i++) s[i] = o[i]; } // an outline stays whole, however small
  s.forEach((c, i) => { if (c) d[i] = c; });
};
/* every loose piece of layer t, each shrunk to size k towards the middle of its own bottom edge */
const pieces = (d, t, k, free) => {
  if (k <= 0) return; const seen = new Uint8Array(W * H);
  for (let s = 0; s < t.length; s++) if (t[s] && !seen[s]) {
    const q = [s]; seen[s] = 1; let l = W, r = 0, b = 0; for (let h = 0; h < q.length; h++) { const x = q[h] % W, y = q[h] / W | 0; l = Math.min(l, x); r = Math.max(r, x); b = Math.max(b, y); for (let v = y - 1; v < y + 2; v++) for (let u = x - 1; u < x + 2; u++) { const i = v * W + u; if (u >= 0 && v >= 0 && u < W && v < H && t[i] && !seen[i]) { seen[i] = 1; q.push(i); } } }
    const mine = new Set(q), m = (l + r) / 2, w = Math.ceil((r - l) / 2 * k), top = Math.min(...q) / W | 0;
    for (let y = b - Math.ceil((b - top) * k); y <= b; y++) for (let x = Math.round(m - w); x <= m + w; x++) { const i = Math.round(b + (y - b) / k) * W + Math.round(m + (x - m) / k), j = y * W + x; if (mine.has(i) && !(free && d[j])) d[j] = t[i]; }
  }
};
/* comes up through the floor: what is below it stays hidden */
const ground = (d, fn, y = FLOOR) => { const t = layer(); fn(t); for (let i = 0; i < W * (y + OY + 1); i++) if (t[i]) d[i] = t[i]; };
/* scenery comes up through the floor like on a stage, and goes down again; k: how far it is up */
const rises = (d, k, x, fn, y = 56) => { if (k <= 0) return; const t = layer(); fn(t); let top = 0; while (top < H && !t.slice(top * W, top * W + W).some(c => c)) top++; const b = y + OY, s = k >= 1 ? 0 : Math.round((b + 1 - top) * (1 - k)); for (let v = b; v - s >= top; v--) for (let u = 0; u < W; u++) { const c = t[(v - s) * W + u]; if (c) d[v * W + u] = c; } if (k < 1) for (const q of [-1, 1]) { const z = 1.6 * arc(clamp(k)); if (z > .6) ell(d, x + q * (9 + 4 * k), y - 1, z, z * .7, DUSTY); } };

/* ---- sparks and things ---- */
const GOLD = ['#c98a1b', '#ffc94d', '#ffe9a0'], REDS = ['#a81b2c', '#d62f3f', '#f0616a'], FUR = ['#c9cbe6', '#ffffff', '#ffffff'], WOOD = ['#5b3a29', '#8a5a3b', '#b98154'], GREEN = ['#2c7a4b', '#46b06a', '#8fdc95'], BLUE = ['#3568b8', '#5b9bec', '#a9d1ff'], GREY = ['#5a5b67', '#8a8c9c', '#c3c6d4'], DUSTY = '#a09ab0';
const star = (d, x, y, n, c = GOLD[1]) => { for (let i = -n; i <= n; i++) { raw(d, x + i, y, c); raw(d, x, y + i, c); } raw(d, x, y, WHITE); };
const twinkle = (d, f, spots, c) => { for (const [x, y, t] of spots) { const k = (f + t) % 48; if (k < 20) star(d, x, y, k > 4 && k < 14 ? 2 : k > 2 && k < 18 ? 1 : 0, c); } };
const heart = (d, x, y, c, big) => art(d, x, y, big ? ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'] : ['#.#', '###', '.#.'], { '#': c });
const hearts = (d, f, x, y, n = 3, a = 4, step = 8) => { for (let i = 0; i < n; i++) { const k = f - a - i * step; if (k < 0 || k > 24) continue; heart(d, x + (i % 2 ? 7 : -5) * (.4 + k / 40) + Math.sin(k / 4 + i) * 1.5, y - k * .8, ['#ff6b8a', '#ff9db0', '#ff4d6d'][i % 3], k > 4 && k < 18); } };
const zz = (d, f, x, y) => { for (const o of [0, 24]) { const k = (f + o) % 48; if (k < 40) art(d, x - k / 7 + Math.sin(k / 6) * 1.5, y - k / 4, k > 18 ? ['####', '..#.', '.#..', '####'] : ['###', '.#.', '###'], { '#': k > 32 ? '#6d6a94' : '#cfc8ff' }, MIRROR); } };
const dust = (d, k, x, w = 12, y = FLOOR) => { if (k >= 0 && k < 8) for (const s of [-1, 1]) { const z = 1.8 - k * .2; ell(d, x + s * (w + k * 1.4), y - k * .5, z, z, DUSTY); if (k < 6) ell(d, x + s * (w - 4 + k), y - 1 - k * .8, z * .7, z * .7, '#7d788f'); } };
const smoke = (d, f, x, y, a = -1e9, b = 1e9, c = ['#5d5967', '#3a3742']) => { for (let i = 0; i < 3; i++) { const p = (f + i * 8) % 24, k = p / 24; if (f - p < a || f - p > b) continue; const z = 1 + k * 1.8; ell(d, x + Math.sin(k * 4 + i) * 2, y - k * 14, z, z, k > .6 ? c[1] : c[0]); } };
const steam = (d, f, x, y, n = 3, w = 5) => { for (let i = 0; i < n; i++) { const p = (f + i * 48 / n) % 48, k = p / 48; for (let j = 0; j < 4; j++) if (k > .05 && k < .9) raw(d, x + (i - (n - 1) / 2) * w + Math.sin((y - k * 16 - j) * .7 + i) * 1.4, y - k * 16 - j, k > .65 ? '#8f8bab88' : '#dcd8f0'); } };
const confetti = (d, f, x, y, k0) => { const k = f - k0; if (k < 0 || k > 20) return; for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + .2, z = Math.sqrt(k) * 4.2; raw(d, x + Math.cos(a) * z, y + Math.sin(a) * z * .85 + k * k * .03, ['#ff6b7d', '#ffd166', '#4fd18b', '#6cc4ec', '#b496f5'][i % 5]); if (k < 15) raw(d, x + Math.cos(a + .2) * z * .6, y + Math.sin(a + .2) * z * .5 + k * k * .02, ['#ffd166', '#b496f5', '#ff6b7d'][i % 3]); } if (k < 2) star(d, x, y, 2); };
let ROOM = null;                                         // how far the page goes to each side of his feet and up, in pixels of the drawing
/* where something w x h with letters has to go so that the edge of the page doesn't cut it off */
const onPage = (x, y, w, h) => { if (!ROOM) return [x, y]; const lo = 38 - ROOM[0] + 2, hi = 38 + ROOM[1] - w - 2; return [Math.max(lo, Math.min(x, Math.max(lo, hi))), Math.max(y, FLOOR - ROOM[2] + 2)]; };
const bubble = (d, x0, y0, w, h, draw, k = 1, tail = 1) => { const [x, y] = onPage(x0, y0, w, h + 2); return grow(d, k, tail > 0 ? x + w - 3 : x + 3, y + h + 2, d => still(() => { part(d, t => { rect(t, x + 1, y, w - 2, h, PAPER); rect(t, x, y + 1, w, h - 2, PAPER); rect(t, tail > 0 ? x + w - 6 : x + 3, y + h, 3, 1, PAPER); put(t, tail > 0 ? x + w - 4 : x + 3, y + h + 1, PAPER); }, [PAPER], { tidy: false }); if (k >= 1) draw?.(x, y, d); })); };
const LETTERS = { H: ['#.#', '#.#', '###', '#.#', '#.#'], O: ['###', '#.#', '#.#', '#.#', '###'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], '!': ['#', '#', '#', '.', '#'], '?': ['##.', '..#', '.#.', '...', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], I: ['#', '#', '#', '#', '#'], E: ['###', '#..', '##.', '#..', '###'], '.': ['.', '.', '.', '.', '#'], Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], B: ['##.', '#.#', '##.', '#.#', '##.'], A: ['.#.', '#.#', '###', '#.#', '#.#'], G: ['.##', '#..', '#.#', '#.#', '.##'], ' ': ['..'], P: ['##.', '#.#', '##.', '#..', '#..'], R: ['##.', '#.#', '##.', '#.#', '#.#'], D: ['##.', '#.#', '#.#', '#.#', '##.'], S: ['.##', '#..', '.#.', '..#', '##.'], T: ['###', '.#.', '.#.', '.#.', '.#.'], Q: ['###', '#.#', '#.#', '###', '..#'], U: ['#.#', '#.#', '#.#', '#.#', '###'], C: ['.##', '#..', '#..', '#..', '.##'], L: ['#..', '#..', '#..', '#..', '###'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], W: ['#...#', '#...#', '#.#.#', '##.##', '#...#'], V: ['#.#', '#.#', '#.#', '#.#', '.#.'], J: ['..#', '..#', '..#', '#.#', '.#.'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'], ',': ['.', '.', '.', '#', '#'], 1: ['.#', '##', '.#', '.#', '.#'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 0: ['###', '#.#', '#.#', '#.#', '###'] };
let MIRROR = false;                                      // the page shows this drawing the other way round, so words are written backwards
let LOOK = {};                                           // what he wears and his colour: whatever comes off him or looks like him takes it from here
const as = (o, fn) => { const was = LOOK; LOOK = o || {}; try { return fn(); } finally { LOOK = was; } };
const word = (d, x, y, t, c = INK) => { for (const k of MIRROR ? [...t].reverse() : t) { still(() => art(d, x, y, LETTERS[k], { '#': c }, MIRROR)); x += LETTERS[k][0].length + 1; } };
const drop = (d, x, y, c = '#7cc7ff') => { raw(d, x, y - 1, c); raw(d, x, y, c); raw(d, x - 1, y, c); };
const stars3 = (d, f, x, y, r = 8) => { for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); if (Math.sin(a) > -.95) star(d, x + Math.cos(a) * r, y + Math.sin(a) * 2.4, 1); } };

/* ---- things they hold, eat and carry; (x, y) is the middle of the bottom edge ---- */
/* the coin looks the same with every mascot */
const COIN = ['..kkkkk..', '.khhhyyk.', 'khyyyyydk', 'khydydydk', 'khyyyyydk', 'kyydddydk', 'kyyyyyydk', '.kyyyddk.', '..kkkkk..'], COINS = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
const ITEMS = {
  coin: (d, x, y) => still(() => art(d, Math.round(x) - 4, Math.round(y) - 8, COIN, COINS)),
  bread: (d, x, y) => part(d, l => { rect(l, x - 4, y - 4, 9, 5); rect(l, x - 3, y - 6, 7, 2); }, ['#b9783a', '#e6b06a', '#f8d9a2']),
  crumb: (d, x, y) => part(d, l => { rect(l, x - 1, y - 2, 3, 2); rect(l, x, y - 1, 3, 2); }, ['#b9783a', '#e6b06a', '#f8d9a2'], { tidy: false }),
  grass: (d, x, y) => part(d, l => { for (const [i, h] of [[-3, 5], [-1, 8], [1, 7], [3, 4]]) line(l, x + i * .4, y, x + i, y - h, 1, 2); }, GREEN, { tidy: false }),
  corn: (d, x, y) => { part(d, l => ell(l, x, y - 5, 2.6, 5), GOLD); for (let i = 0; i < 4; i++) put(d, x - 1 + (i % 2) * 2, y - 8 + i * 2, GOLD[0]); part(d, l => blob(l, [[x - 4, y - 5], [x - 1, y - 2], [x + 1, y - 2], [x + 4, y - 5], [x + 2, y + 1], [x - 2, y + 1]]), GREEN); },
  melon: (d, x, y, k = 3) => { part(d, l => poly(l, [[x - 7, y - 7], [x + 8, y - 7], [x + 5, y - 2], [x + 2, y + .9], [x - 2, y + .9], [x - 5, y - 2]]), ['#2c7a4b', '#46b06a', '#46b06a']); poly(d, [[x - 5, y - 7], [x + 6, y - 7], [x + 3, y - 2], [x + 1, y - .9], [x - 1, y - .9], [x - 3, y - 2]], '#ff5f6d'); for (const [i, j] of [[-2, -5], [1, -4], [3, -6], [0, -2]]) put(d, x + i, y + j, INK); },
  yuzu: (d, x, y) => { part(d, l => ell(l, x, y - 3, 3.4, 3.2), ['#d9821e', '#ffb02e', '#ffd98a']); rect(d, x, y - 7, 2, 1, '#46b06a'); },
  mug: (d, x, y) => { part(d, l => { rect(l, x + 3, y - 5, 3, 1); rect(l, x + 5, y - 5, 1, 4); rect(l, x + 3, y - 2, 3, 1); }, BLUE, { tidy: false }); part(d, l => rect(l, x - 3, y - 7, 7, 8), BLUE, { tidy: false }); rect(d, x - 2, y - 7, 5, 1, '#7a4a2a'); },
  fish: (d, x, y) => { part(d, l => { ell(l, x, y - 2, 4, 2.2); poly(l, [[x + 3, y - 2], [x + 7, y - 5], [x + 7, y + 1]]); }, BLUE, { tidy: false }); put(d, x - 2, y - 2, INK); },
  gift: (d, x, y) => { part(d, l => rect(l, x - 5, y - 8, 11, 9), REDS, { tidy: false }); rect(d, x - 5, y - 9, 11, 2, REDS[2]); rect(d, x, y - 9, 2, 10, GOLD[1]); part(d, l => { rect(l, x - 3, y - 12, 3, 2); rect(l, x + 2, y - 12, 3, 2); }, GOLD, { tidy: false }); },
  egg: (d, x, y, gold) => part(d, l => ell(l, x, y - 3.4, 3.4, 4.2), gold ? GOLD : ['#c9b79a', '#f4e7d0', '#ffffff']),
  ball: (d, x, y, a = 0) => part(d, l => { const [u, v] = at(x, y - 4); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j <= 20) raw(l, u + i, v + j, i * i + j * j < 2 ? GOLD[1] : ['#d62f3f', '#ffffff'][Math.floor(((Math.atan2(j, i) - a) / TAU % 1 + 2) * 6) % 2]); }, REDS, { tidy: false }),
  note: (d, x, y) => { part(d, l => rect(l, x - 4, y - 9, 9, 10), ['#d9cfae', PAPER, WHITE], { tidy: false }); for (let i = 0; i < 3; i++) rect(d, x - 2, y - 7 + i * 2, i === 2 ? 3 : 5, 1, '#8f8bb8'); },
  sock: (d, x, y) => { part(d, l => { rect(l, x - 1, y - 9, 4, 7); rect(l, x - 4, y - 3, 7, 4); }, BLUE, { tidy: false }); rect(d, x - 1, y - 9, 4, 2, WHITE); rect(d, x - 1, y - 6, 4, 1, WHITE); },
  key: (d, x, y) => part(d, l => { ell(l, x, y - 7, 2.6, 2.6); rect(l, x, y - 5, 2, 6); rect(l, x + 2, y - 1, 2, 1); rect(l, x + 2, y - 3, 1, 1); }, GOLD, { tidy: false }),
  shoe: (d, x, y) => { part(d, l => { rect(l, x, y - 7, 5, 6); rect(l, x - 5, y - 3, 10, 3); }, ['#5a3fa8', '#8b62e0', '#b496f5'], { tidy: false }); rect(d, x - 5, y, 10, 1, WHITE); },
};
/* a book on the floor, seen a little from above; k 0 shut to 1 open, f turns its pages. It is drawn column by column on whole pixels,
   so the cover and the pages keep their size all the way over, and shut or open it is always the same book */
const book = (d, x, y, k, f) => planted(x, y, (x, y) => {
  const w = 12, h = 5, C = ['#12664e', '#23966f', '#5fd3a3'], LINES = '#a9a3c9', a = Math.PI * ease(clamp(k));
  const leaf = (u, v, n, tones, opt, b = 0) => { const m = Math.round(Math.abs(u)), up = c => (m ? Math.round(v * c / m) : 0); part(d, l => { if (m < 2) rect(l, x, y - b - n + 1 - v, 1, n + v); else for (let c = 0; c <= m; c++) rect(l, x + Math.sign(u) * c, y - b - n + 1 - up(c), 1, n); }, tones, { tidy: false, ...opt }); return (from, to, j, c) => { for (let i = from; i <= Math.min(to, m - 1); i++) rect(d, x + Math.sign(u) * i, y - b - j - up(i), 1, 1, c); }; };
  const page = (on, n) => { for (let j = 2; j <= n; j++) on(1, w - 2, j, PAPER); for (let j = n - 1; j > 1; j -= 2) on(3, w - 4, j, LINES); };
  if (k < .04) { part(d, l => rect(l, x, y - h + 1, w, h), C, { tidy: false }); rect(d, x - 1, y - h + 1, 1, h, INK); rect(d, x + Math.round(w * .35), y - (h >> 1), Math.round(w * .4), 1, GOLD[1]); return; }
  page(leaf(w, 0, h + 1, C), h);
  if (k >= 1) page(leaf(-w, 0, h + 1, C), h);
  else { const u = Math.cos(a) * w, v = Math.round(Math.sin(a) * w * .66), on = leaf(u, v, h, C); if (u < -2) page(on, h - 1); else if (u > 3) on(Math.round(u * .35), Math.round(u * .75), h >> 1, GOLD[1]); }
  rect(d, x, y - h, 1, h + 1, C[0]);
  const p = (f % 24) / 9; if (k > .95 && p > 0 && p < 1) { const t = Math.PI * p, u = Math.cos(t) * (w - 2), on = leaf(u, Math.round(Math.sin(t) * w * .5), h - 2, ['#d9cfae', PAPER, WHITE], { ink: '#8f8bb8' }, 3); if (Math.abs(u) > 5) on(3, w - 5, 1, LINES); }
});
const flame = (d, f, x, y, h = 9, w = 4) => { const s = (n, o) => Math.sin(TAU * (f * n / 24 + o)); part(d, l => blob(l, [[x - w, y - 2], [x - w * .8, y - h * .5], [x - 1 + s(3, .2), y - h - s(2, 0)], [x + w * .7, y - h * .55], [x + w, y - 2], [x, y + .9]]), ['#dc3a1a', '#ff7a1f', '#ffb545'], { ink: null }); blob(d, [[x - w * .5, y - 1], [x + s(2, .4) * .6, y - h * .6 - s(3, .1)], [x + w * .5, y - 1], [x, y + .9]], '#ffe08a'); };

/* what is left of something after a few bites from the right */
const bitten = (d, item, x, y, left) => {
  if (left <= 0) return; if (left >= 1) return ITEMS[item](d, x, y); const t = layer(); ITEMS[item](t, x, y); let a = W, b = 0; for (let i = 0; i < t.length; i++) if (t[i]) { a = Math.min(a, i % W); b = Math.max(b, i % W); }
  const lim = v => Math.round(lerp(a, b + 1, left)) - [0, 1, 2, 1, 0][(v % 5)]; for (let i = 0; i < t.length; i++) { const u = i % W, v = i / W | 0, l = lim(v); if (t[i] && u <= l) d[i] = u === l ? INK : t[i]; }
};
const ID = 'dunk', NAME = 'Dunk', SHADE = 38, WIDE = 13, PULL = 34;
/* what he can wear: one thing on his head and one round his neck, joined with a plus ('bow+bowler'), or a whole costume */
const SLOTS = { head: [], neck: [], full: [] };
const OUTFITS = ['plain'], wears = o => (o.outfit || 'plain').split('+');
/* head, ring round his neck, body, wing, bill, near leg, far leg */
const YL = ['#d28a14', '#f9c43a', '#ffe388'], OR = ['#d25f1c', '#f58a35', '#ffb668'], FAR = ['#a94a14', '#cf6a22', '#e98a42'], PW = ['#a9a7bd', '#d0cfde', '#ecebf4'], RING = ['#c3cbe0', '#f4f7ff', '#ffffff'], BR = ['#6d3a2c', '#985440', '#bd7657'], GR = ['#12664e', '#23966f', '#5fd3a3'];
const COLOURS = {
  mallard: [GR, RING, BR, PW, YL, OR, FAR],
  hen: [['#6b4a30', '#a3794f', '#cda274'], ['#a98c66', '#dcc29a', '#f2e2c4'], ['#5b4030', '#86603f', '#b0855c'], ['#b39770', '#d6bd94', '#efdfc0'], ['#b45a1c', '#e58a36', '#ffb668'], OR, FAR],
  white: [['#b7c0dc', '#f3f6fd', '#ffffff'], ['#a3aed0', '#dfe5f3', '#ffffff'], ['#b7c0dc', '#f3f6fd', '#ffffff'], ['#a3aed0', '#dfe5f3', '#ffffff'], ['#d9731a', '#ffa032', '#ffcc7a'], OR, FAR],
  teal: [['#7a3420', '#b0563a', '#da8663'], ['#0f5f5c', '#22a394', '#7be0c4'], ['#6f7488', '#a3a9bd', '#cdd2e0'], ['#d9cfae', '#f3ead0', '#ffffff'], ['#2f3246', '#4d5270', '#7d84a6'], ['#5a5b67', '#8a8c9c', '#c3c6d4'], ['#474854', '#6f717f', '#a4a7b6']],
  tufted: [['#1b1a2e', '#332f55', '#6a5fa0'], ['#1b1a2e', '#332f55', '#6a5fa0'], ['#23253a', '#3a3e5c', '#62688f'], ['#b9c0d8', '#eef1fb', '#ffffff'], ['#5b7fae', '#93b8e2', '#d2e6fb'], ['#4d5270', '#7a81a3', '#a9b0cd'], ['#3b3f5a', '#5f6587', '#8b92b3'], '#ffe08a'],
  mandarin: [['#b8481c', '#ee7a2e', '#ffb06a'], ['#d9cfae', '#fff3d6', '#ffffff'], ['#3b2a68', '#6446a6', '#9a7de0'], ['#c96a1a', '#ffa23a', '#ffd08a'], ['#a81b36', '#e23b4e', '#ff8a8a'], OR, FAR],
  gold: [['#c98a1b', '#ffc94d', '#ffeeb0'], ['#d9b25a', '#fff3c4', '#ffffff'], ['#b57614', '#f2b436', '#ffe08a'], ['#d49a2a', '#ffd769', '#fff0b8'], OR, OR, FAR],
};
/* the pose: every number here glides from one animation to the next */
const REST = {
  sunk: 0,                                // how far he is down behind the edge he stands on, see peeping
  dx: 0, dy: 0, rot: 0, zoom: 1,          // all of him: moved, turned
  thin: 0, long: 0,                       // pressed against something in front of him
  by: 0, lean: 0, sq: 0,                  // body lower, turned round the hips (below 0: tail up), breathing out
  hx: 0, hy: 0, ha: 0, face: 1,           // head, its tilt, and which way it looks (1 ahead, -1 back)
  beak: 0, lx: 0, ly: 0,                  // bill open, eye looking
  wing: 0, far: 0, tail: 0,               // wings from folded (0) to straight up (1), tail wagging
  arm: 0,                                 // his near wing held out in front of him: he shows, offers and bows with it
  l1x: 0, l1y: 0, l2x: 0, l2y: 0, toe: 0, // feet: near, far
};
const turn2 = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
const hips = (P, x, y) => { const [u, v] = turn2(x - 39, y - 47, P.lean * DEG); return [39 + u, 47 + v + P.by]; };
const CX = 29, CY = 28, BILL = [-13, 3];                 // the middle of his head, and from there the tip of his bill
const tip = P => { const [u, v] = turn2(BILL[0] * P.face, BILL[1], P.ha * DEG), [p, q] = turn2(CX + P.hx + u - 38, CY + P.hy + v - 43, P.rot); return [38 + p + P.dx, 43 + q + P.dy]; };
/* where his head has to be for the tip of his bill to be at (x, y) */
const reach = (x, y, ha = 0, more) => { const [u, v] = turn2(BILL[0], BILL[1], ha * DEG); return { hx: x - CX - u, hy: y - CY - v, ha, ...more }; };
/* the end of his near wing when it is held out */
const hand = P => { const [x, y] = hips(P, 35, 42), a = (18 + 156 * clamp(P.arm, 0, 1.6) + P.lean) * DEG; return [x + 15 * Math.cos(a) + P.dx, y + 15 * Math.sin(a) + P.dy]; };
const neck = P => { const [bx, by] = hips(P, 29.5, 41.5), a = P.ha * DEG, [u, v] = turn2(0, 3.5, a), [m, n] = turn2(0, 9, a), h = [CX + P.hx, CY + P.hy], [p, q] = turn2(-.6, -4, P.lean * DEG); return [[bx, by], [bx + p + P.hx * .12, by + q], [h[0] + m, h[1] + n], [h[0] + u, h[1] + v]]; };
const along = (p, t) => { const v = 1 - t; return [0, 1].map(k => v ** 3 * p[0][k] + 3 * v * v * t * p[1][k] + 3 * v * t * t * p[2][k] + t ** 3 * p[3][k]); };
const HEAD = [[22.8, 30.4], [23.4, 25.8], [27.4, 23], [31.2, 23], [35, 26.6], [35.3, 31], [33, 34.6], [25.4, 34.6]], HEADF = [[23, 30.4], [23.4, 26], [27, 23], [31.2, 23], [34.8, 26], [35.2, 30.4], [33, 34.6], [25.2, 34.6]];
const headBlob = (l, P) => inFrame(P.hx, P.hy, P.ha * DEG, CX, CY, () => blob(l, Math.abs(P.face) < .45 ? HEADF : HEAD.map(([x, y]) => [P.face < 0 ? 58.2 - x : x, y])));
const BODY = P => { const t = P.tail; return [[23.9, 39], [25.5 - P.sq * .8, 42.6], [30, 47.2], [36.4, 49.4], [46, 48], [53.6, 43], [57.4, 36.4 + t], [56.4, 33.6 + t], [50.4, 36.4 + t * .5], [43, 38.4], [35.4, 37], [29, 36]]; };
const FOLD = [[35.6, 41.2], [41.4, 40.4], [48, 40.4], [51.4, 41.4], [47.4, 44.2], [41.6, 45.8], [36.6, 44.8]];
/* open: turned round the shoulder, feathers on the trailing edge */
const OPEN = [[35, 41], [41, 39], [49, 38.6], [55.6, 40.4], [53, 42.2], [54, 44], [49.6, 44], [49.4, 46], [44, 45.4], [36.6, 45]];
const wingOf = (w, z = 1) => l => (w < .12 ? blob(l, FOLD) : inFrame(0, 0, -(w * 78 + 4) * DEG, 37, 42.6, () => poly(l, z === 1 ? OPEN : OPEN.map(([x, y]) => [37 + (x - 37) * z, 42.6 + (y - 42.6) * z]))));
/* held out in front: a narrow wing with three feathers for fingers */
const armOf = a => l => inFrame(0, 0, (16 + 156 * clamp(a, 0, 1.6)) * DEG, 35, 42.4, () => poly(l, [[33, 40], [41, 39.4], [47.6, 40], [51, 41], [49, 42.2], [50.6, 43.6], [47.4, 44.2], [48, 45.6], [42, 45.6], [33.6, 45]]));
/* whole costumes and what goes on a head, filled in below */
const SUITS = {}, HATS = {}, NECKS = {};
const low = (P, v) => (P.rot || P.dy > 0 ? v : Math.min(v, 55 - P.dy));
const leg = (d, P, hip, u, v, C, wet) => {
  const x = hip + Math.round(u), y = 55 + Math.round(v), [hx, hy] = hips(P, hip, 47), t = Math.min(hy, y - 3);
  part(d, l => { poly(l, [[hx, t], [hx + 1.4, t], [x + 1.4, y - 1], [x, y - 1]]); rect(l, x, y - 2, 2, 2); rect(l, x - 2, y - 1, 5, 1); rect(l, x - 3, y, 6, 1); }, C, { tidy: false });
  if (wet) part(d, l => { rect(l, x - 1, y - 4, 4, 5); rect(l, x - 4, y - 1, 7, 2); }, wet, { tidy: false });
};
/* recolours the pixels of a part: which(i) says which ramp */
const dyed = (d, s, from, which) => { for (let i = 0; i < s.length; i++) if (s[i]) { const n = from.indexOf(d[i]); if (n < 0) continue; const r = which(i); if (r) d[i] = r[n]; } };
/* which part of him each pixel of his outline is: 1 body, 2 ring, 3 head */
const zones = (P, s) => {
  const h = layer(), n = layer(), p = neck(P), z = new Uint8Array(W * H), pts = []; headBlob(h, P); trunk(n, P);
  for (let i = 0; i <= 24; i++) { const [x, y] = at(...along(p, i / 24)); pts.push([x + OX, y + OY]); }
  for (let i = 0; i < s.length; i++) if (s[i]) { z[i] = 1; if (!h[i] && !n[i]) continue; const x = i % W, y = i / W | 0; let b = 1e9, t = 0; for (let k = 0; k < 25; k++) { const q = (pts[k][0] - x) ** 2 + (pts[k][1] - y) ** 2; if (q < b) { b = q; t = k / 24; } } z[i] = t >= .76 ? 3 : t > .42 ? 2 : 1; }
  return z;
};
const trunk = (l, P) => { const p = neck(P), n = Math.hypot(p[3][0] - p[0][0], p[3][1] - p[0][1]), k = clamp(Math.sqrt(10.5 / n), .66, 1); curve(l, p, 12.6 * k, 11.8 * Math.max(k, .8)); };
const GLASS = 27; let TILT = 0;
const pressed = (P, fn) => { if (!P.thin && !P.long) return fn(); const o = M, a = 1 - P.thin, b = 1 + P.long; M = [o[0] * a, o[1] * b, o[2] * a, o[3] * b, GLASS + (o[4] - GLASS) * a, 43 + (o[5] - 43) * b]; TILT = P.rot; try { fn(); } finally { M = o; } };
/* what comes from outside (player/addons.js), worn like his own: { rows, pal, w, h, x, y }, x and y are the spot of it that sits on him. Without a picture it goes again */
const LENT = {}, tailor = {
  bite: ['eat', 'bread'], // what he plays with a snack from outside, and what is drawn in it that it stands in for
  head: (id, p) => { if (p) HATS[id] = [p.rows, p.x, p.pal, p.h - 1 - p.y]; else delete HATS[id]; },
  neck: (id, p) => { if (p) LENT[id] = p; else delete LENT[id]; },
  colour: (id, c, eye) => { if (c) COLOURS[id] = [c, [mix(c[0], WHITE, .45), mix(c[1], WHITE, .6), mix(c[2], WHITE, .7)], [mix(c[0], INK, .15), mix(c[1], c[0], .5), mix(c[2], c[1], .5)], [mix(c[0], WHITE, .3), mix(c[1], WHITE, .35), mix(c[2], WHITE, .5)], YL, OR, FAR, eye]; else delete COLOURS[id]; },
};
const hung = (d, x, y, p, flip) => { const [u, v] = at(x, y); still(() => inked(d, Math.round(u) - (flip ? p.w - 1 - p.x : p.x), Math.round(v) - p.y, p.rows, p.pal, flip)); };
const suitOf = o => SUITS[wears(o).find(k => SUITS[k])];
const toneOf = o => { const own = COLOURS[o.colour] || COLOURS.mallard, c = suitOf(o)?.c; return c ? own.map((v, i) => c[i] || v) : own; };
function figure(d, P, o = {}) {
  for (const k of ['dx', 'dy', 'hx', 'hy', 'by']) P[k] = Math.round(P[k]);
  const on = wears(o), suit = suitOf(o), [HD, RG, BD, WG, BL, L1, L2, EYE] = toneOf(o), boots = on.map(k => HATS[k]?.boots || NECKS[k]?.boots).find(Boolean);
  pressed(P, () => inFrame(P.dx, P.dy, P.rot, 38, 43, () => {
    const body = fn => inFrame(0, P.by, P.lean * DEG, 39, 47, fn), w = P.wing, far = P.far || w, sits = P.by > 5 && !P.rot && P.l1y > -2 && P.l2y > -2, X = { P, o, body, suit, low: v => low(P, v) };
    suit?.back?.(d, P, X); for (const k of on) NECKS[k]?.back?.(d, P, X);
    if (far > .12) body(() => inFrame(4, -1.4, 0, 0, 0, () => part(d, suit?.far || wingOf(far, .9), [WG[0], mix(WG[0], WG[1], .5), WG[1]])));
    o.behind?.(d);
    if (!sits) { leg(d, P, 42, P.l2x, P.l2y, L2, boots); leg(d, P, 35, P.l1x, P.l1y, L1, boots); }
    const shape = part(d, l => { body(() => blob(l, BODY(P))); trunk(l, P); headBlob(l, P); suit?.shape?.(l, P, X); }, BD, { n: 2 }), z = zones(P, shape);
    if (suit?.dye) suit.dye(d, P, X, shape, z, BD, [HD, RG]); else dyed(d, shape, BD, i => (z[i] === 3 ? HD : z[i] === 2 ? RG : null));
    X.shape = shape; X.z = z;
    suit?.on?.(d, P, X);
    const wing = () => body(() => { if (suit?.wing) suit.wing(d, P, WG, X); else { part(d, P.arm > .1 ? armOf(P.arm) : wingOf(w), WG); suit?.mark?.(d, P, X); } });
    if (P.arm <= .1) wing();
    for (const k of on) { NECKS[k]?.draw?.(d, P, X); if (LENT[k]) { const p = neck(P), [x, y] = along(p, .55), q = LENT[k]; if (q.cord) { ribbon(d, P, [q.cord.colours[1], q.cord.colours[0], mix(q.cord.colours[0], WHITE, .4)]); hung(d, x - 2 * clamp(P.face, -1, 1), Math.min(y + 3, X.low(99) - q.h), q, P.face < 0); } else hung(d, x - 3 * clamp(P.face, -1, 1), y, q, P.face < 0); } }
    suit?.over?.(d, P, X); o.wear?.(d);
    if (P.arm > .1) wing();
    head(d, P, o, BL, EYE, X);
  }));
}
/* a band round his neck where the white ring is, for whatever hangs from it */
const ringAt = (P, t = .58) => { const p = neck(P), [x, y] = along(p, t), [u, v] = along(p, t - .12), a = Math.atan2(y - v, x - u) + Math.PI / 2; return { x, y, q: (i, j) => { const [m, n] = turn2(i, j, a); return [x + m, y + n]; } }; };
const ribbon = (d, P, C, h = 1.6) => { const { q } = ringAt(P); part(d, l => poly(l, [q(-6.6, -h), q(6.6, -h), q(7, h), q(-7, h)]), C, { tidy: false }); };
const EYES = {   // to the left, his bill is on the left; o is the light in it
  calm: [0, 0, ['o#', '##', '##']], open: [0, -1, ['o#', '##', '##', '##']], half: [0, 0, ['###', '##.', '##.']], shut: [-1, 2, ['###']], happy: [-1, 0, ['.##.', '#..#']], mad: [-1, -1, ['..##', '###.', '.o#.', '.##.']], sad: [-1, -1, ['##..', '..##', '.o#.', '.##.']], x: [-1, 0, ['#.#', '.#.', '#.#']], wide: 1,
};
const eyeAt = (d, x, y, e, P, m, C = INK) => level(x, y, (x, y) => {
  const lx = clamp(Math.round(P.lx), -1, 1), ly = clamp(Math.round(P.ly), -1, 1);
  if (e === 'wide') { const u = x - 1, v = y - 1; part(d, l => { rect(l, u, v + 1, 4, 3); rect(l, u + 1, v, 2, 5); }, [WHITE], { tidy: false }); rect(d, x + (m > 0 ? -1 : 1) + (lx ? lx : m > 0 ? 0 : -0), y + (ly || 0), 2, 3, INK); return; }
  const [u, v, rows] = EYES[e] || EYES.calm, w = rows[0].length, moves = e === 'calm' || e === 'open';
  art(d, m > 0 ? x + u + (moves ? lx : 0) : x + 1 - u - (w - 1) + (moves ? lx : 0), y + v + (moves ? ly : 0), rows, { '#': C, o: C === INK ? WHITE : INK }, m < 0);
});
/* his bill from the front, always straight */
const billOn = (d, b, C) => level(CX, 31, (x, y) => { const n = Math.round(b * 2); part(d, l => { rect(l, x - 1, y, 3, 1); rect(l, x - 3, y + 1, 7, 3 + n); rect(l, x - 2, y + 4 + n, 5, 1); }, C, { tidy: false }); rect(d, x - 3, y + 3, 7, 1, C[0]); if (n) rect(d, x - 2, y + 3, 5, n, '#c24e60'); put(d, x - 1, y + 1, INK); put(d, x + 1, y + 1, INK); });
function head(d, P, o, C, EYE, S) {
  const fc = P.face, b = clamp(Math.max(P.beak, o.talk || 0)), e = P.eye || 'calm', side = Math.abs(fc) > .45, s = fc < 0 ? -1 : 1, suit = S.suit, on = wears(o);
  inFrame(P.hx, P.hy, P.ha * DEG, CX, CY, () => {
    const X = x => (s > 0 ? x : 58 - x), shape = (l, p) => poly(l, p.map(([x, y]) => [X(x), y]));
    suit?.face?.(d, P, S, side, X);
    if (!side) { o.held?.(d); billOn(d, b, C); }
    else {
      const j = b * 3.4; if (b > .12) { part(d, l => shape(l, [[24, 31.4], [17.6, 31.4 + j * .8], [17, 32.6 + j], [18.4, 33.6 + j], [24, 34 + j * .3]]), [C[0], C[1], C[1]], { tidy: false }); poly(d, [[24, 31.4], [18, 31.8 + j * .5], [18.4, 32.4 + j * .8], [24, 32.6 + j * .3]].map(([x, y]) => [X(x), y]), '#c24e60'); }
      o.held?.(d);
      part(d, l => shape(l, [[23, 28], [21, 28], [19, 29], [16, 29], [15, 30], [15, 31], [16, 32], [23, 32.4]]), C, { tidy: false }); if (b <= .12) line(d, X(17), 31, X(22), 31, C[0]); put(d, X(20), 29, C[0]);
    }
    if (side) eyeAt(d, s > 0 ? 26 : 31, 27, e, P, s, EYE); else for (const m of [1, -1]) eyeAt(d, m > 0 ? 25 : 32, 25, e, P, m, EYE);
    suit?.chin?.(d, P, S, side, X);
    if (!P.nohat) { const hat = on.find(k => HATS[k]); if (hat) { const [u, v] = at(CX, 23.4), f = HATS[hat].front && !side ? HATS[HATS[hat].front] : HATS[hat]; if (M[0] < .85) hatArt(d, f, CX, 23.4, s < 0); else still(() => hatArt(d, f, Math.round(u + (P.hatx || 0)), Math.round(v + (P.haty || 0)), s < 0)); } suit?.hat?.(d, P, S, side, X); }
    o.onHead?.(d, X);
  });
}
const hatArt = (d, h, x, y, flip) => { const [rows, c, pal, deep = 0] = h, w = rows[0].length; inked(d, flip ? Math.round(x) - (w - 1 - c) : Math.round(x) - c, Math.round(y) - rows.length + deep, rows, pal, flip); };

/* ---- his puddle: whatever he needs lies in there ----
   It spreads in front of him, he dunks his head in with his tail in the air, and comes up with the thing. It goes back the same way. */
const PUD = 9;                                           // where it is
const puddle = (d, k, f = 0, x = PUD) => { if (k < .08) return; const r = 12 * k; ell(d, x, 56, r, 1.9 * Math.min(1, k * 1.5), '#2f62b8'); if (r > 3) ell(d, x, 55.7, r - 2, 1.1, '#6cb6f2'); const q = (f >> 2) % 3; if (r > 6) rect(d, x - r + 4 + q, 55, 3, 1, '#d8f0ff'); };
/* rings and drops where his head goes in or comes out; k counts frames */
const splash = (d, k, x = PUD, n = 6) => { if (k < 0 || k > 12) return; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 2, t = k / 12, y = 54 - (13 + 5 * (i % 2)) * 4 * t * (1 - t) * .8; if (t < .95) { raw(d, x + a * (3 + 11 * t), y, i % 2 ? '#7cc7ff' : '#d8f0ff'); raw(d, x + a * (3 + 11 * t), y + 1, '#5b9bec'); } } };
const DUNKED = { ...reach(PUD + 1, 63, -68), lean: -30, tail: 0, eye: 'shut' }, OVERIT = { ...reach(PUD + 2, 47, -44), lean: -12, eye: 'open' };
const given = o => !!(o?.inHand || o?.lying);
let TURN = 1, GROWN = 1, AWAY = 0;
const pull = (a, k, P, m) => {
  const [tx, ty] = a.at, meal = a.back === 'gone' && !given(P.o), q = glide(k * 100, [0, {}], [14, OVERIT], [28, DUNKED], [46, DUNKED], [62, { hy: -2, hx: -1, ha: 14, lean: 4 }], [70, { hy: -1, ha: 6 }], [86, { ...reach(clamp(tx, 6, 18), ty - 5, -26), lean: -9 }], [100, {}]);
  for (const n in REST) if (n in q) P[n] = k < .7 ? q[n] : lerp(P[n], q[n], 1 - go(k, .9, 1)); if (k > .3 && k < .46) P.tail += 1.6 * Math.sin(k * 140); P.eye = q.eye || (k > .5 && k < .72 ? 'happy' : 'calm'); if (meal) P.eye = 'calm';
  const [x, y] = tip(P), on = go(k, .82, .9); return { x: lerp(x, tx, on), y: lerp(y + 5, ty, on), size: k > .36 ? 1 : 0, beak: k < .86, pool: Math.min(go(k, 0, .16), 1 - go(k, .64, .86)), k };
};

/* ---- his things ---- */
const SILVER = ['#7d7f97', '#b9bccf', '#f0f2fa'], CHINA = ['#b9c3e2', '#f3f6fd', '#ffffff'], LINEN = ['#cfd6ea', '#ffffff', '#ffffff'], NAVY = ['#1c2036', '#2d3557', '#4d5a8c'], PINE = ['#12664e', '#23966f', '#5fd3a3'], ROSE = ['#d2557f', '#ff8fb0', '#ffd0dc'];
const row = (d, x, y, c, ...l) => l.forEach(([i, j, w = 1, h = 1]) => rect(d, x + i, y + j, w, h, c));
Object.assign(ITEMS, {
  hanky: (d, x, y) => { part(d, l => poly(l, [[x - 4, y - 8], [x + 5, y - 7], [x + 4, y - 1], [x, y + .9], [x - 4, y - 2]]), LINEN, { tidy: false }); row(d, x, y, '#5b9bec', [-3, -6], [2, -2]); },
  watch: (d, x, y) => { part(d, l => ell(l, x, y - 3.4, 3.6, 3.6), GOLD); ell(d, x, y - 3.4, 2.3, 2.3, PAPER); row(d, x, y, INK, [0, -5, 1, 2], [1, -3]); part(d, l => rect(l, x - 1, y - 9, 2, 1), GOLD, { tidy: false }); },
  card: (d, x, y) => { part(d, l => rect(l, x - 4, y - 5, 9, 6), ['#d9cfae', PAPER, WHITE], { tidy: false }); row(d, x, y, PINE[1], [-2, -3, 5], [-2, -1, 3]); },
  glove: (d, x, y) => { part(d, l => { rect(l, x - 3, y - 4, 7, 5); rect(l, x - 5, y - 3, 3, 2); rect(l, x + 4, y - 4, 2, 5); for (const i of [-3, -1, 1]) rect(l, x + i, y - 6, 1, 2); }, LINEN, { tidy: false }); rect(d, x + 4, y - 4, 1, 5, '#8f8bb8'); },
  cup: (d, x, y) => { part(d, l => rect(l, x - 5, y, 11, 1), CHINA, { tidy: false }); part(d, l => { rect(l, x + 4, y - 5, 2, 1); rect(l, x + 5, y - 5, 1, 3); }, CHINA, { tidy: false }); part(d, l => { rect(l, x - 3, y - 6, 7, 4); rect(l, x - 2, y - 3, 5, 3); }, CHINA, { tidy: false }); rect(d, x - 2, y - 6, 5, 1, '#a9642c'); row(d, x, y, PINE[1], [-2, -4, 1, 1], [0, -4], [2, -4]); },
  pot: (d, x, y) => { part(d, l => { rect(l, x - 9, y - 7, 3, 2); rect(l, x - 7, y - 6, 3, 3); }, CHINA, { tidy: false }); part(d, l => { rect(l, x + 5, y - 8, 3, 1); rect(l, x + 7, y - 8, 1, 5); rect(l, x + 5, y - 3, 3, 1); }, CHINA, { tidy: false }); part(d, l => { ell(l, x, y - 4, 5.4, 4.6); rect(l, x - 3, y, 7, 1); }, CHINA); part(d, l => rect(l, x - 1, y - 10, 2, 1), GOLD, { tidy: false }); rect(d, x - 3, y - 8, 7, 1, PINE[1]); row(d, x, y, PINE[1], [-2, -4], [0, -5], [2, -4], [0, -3]); },
  letter: (d, x, y) => { part(d, l => rect(l, x - 6, y - 7, 13, 8), ['#d9cfae', PAPER, WHITE], { tidy: false }); line(d, x - 6, y - 7, x, y - 3, '#b9a878'); line(d, x + 6, y - 7, x, y - 3, '#b9a878'); rect(d, x - 1, y - 4, 3, 3, REDS[1]); },
  pen: (d, x, y) => { part(d, l => { rect(l, x - 1, y - 11, 3, 8); rect(l, x, y - 3, 1, 3); }, NAVY, { tidy: false }); rect(d, x - 1, y - 7, 3, 1, GOLD[1]); rect(d, x, y - 3, 1, 3, GOLD[1]); },
  inkpot: (d, x, y) => { part(d, l => { rect(l, x - 3, y - 4, 7, 5); rect(l, x - 1, y - 6, 3, 2); }, BLUE, { tidy: false }); rect(d, x - 1, y - 6, 3, 1, INK); },
  lens: (d, x, y) => { part(d, l => rect(l, x - 1, y - 4, 2, 5), WOOD, { tidy: false }); part(d, l => ell(l, x, y - 8.5, 4.4, 4.4), GOLD); ell(d, x, y - 8.5, 3, 3, '#bfe6ff'); row(d, x, y, WHITE, [-1, -11, 1, 2], [0, -11]); },
  boat: (d, x, y) => { part(d, l => poly(l, [[x, y - 12], [x + 5, y - 5], [x - 4, y - 5]]), ['#d9cfae', PAPER, WHITE], { tidy: false }); part(d, l => poly(l, [[x - 9, y - 5], [x + 10, y - 5], [x + 6, y + .9], [x - 5, y + .9]]), ['#d9cfae', PAPER, WHITE], { tidy: false }); line(d, x - 5, y - 3, x + 6, y - 3, '#8f8bb8'); },
  stone: (d, x, y) => part(d, l => ell(l, x, y - 1.4, 3.6, 2), GREY, { tidy: false }),
  peas: (d, x, y, k = 1) => { if (k > 0) part(d, l => { ell(l, x, y - 6, 5 * k + 1, 3 * k); }, GREEN, { tidy: false }); if (k > .3) for (const [i, j] of [[-3, -7], [0, -8], [3, -7]]) put(d, x + i, y + j, GREEN[2]); part(d, l => { rect(l, x - 7, y - 5, 15, 2); rect(l, x - 6, y - 3, 13, 2); rect(l, x - 4, y - 1, 9, 2); }, CHINA, { tidy: false }); rect(d, x - 6, y - 4, 13, 1, PINE[1]); },
  sandwich: (d, x, y) => { part(d, l => poly(l, [[x - 7, y + .9], [x + 8, y + .9], [x + 8, y - 8]]), ['#d9b98a', '#fff0cf', WHITE], { tidy: false }); line(d, x - 4, y - 1, x + 7, y - 6, GREEN[1]); line(d, x - 3, y, x + 7, y - 5, '#c9f2a8'); },
  tart: (d, x, y) => { part(d, l => { rect(l, x - 6, y - 4, 13, 3); rect(l, x - 5, y - 1, 11, 2); }, ['#b9783a', '#e6b06a', '#f8d9a2'], { tidy: false }); for (const i of [-4, -1, 2, 5]) part(d, l => ell(l, x + i, y - 5.4, 1.7, 1.7), REDS, { tidy: false }); row(d, x, y, WHITE, [-1, -8, 3, 1], [0, -9]); },
  plate: (d, x, y) => { part(d, l => { rect(l, x - 8, y - 2, 17, 1); rect(l, x - 5, y - 1, 11, 2); }, CHINA, { tidy: false }); },
  fiddle: (d, x, y) => { part(d, l => rect(l, x - 1, y - 18, 2, 8), WOOD, { tidy: false }); part(d, l => { ell(l, x, y - 3, 4.4, 3.6); ell(l, x, y - 8.4, 3.2, 2.8); }, ['#7a3514', '#b8571f', '#e98a42']); line(d, x, y - 16, x, y - 2, '#f3ead0'); row(d, x, y, INK, [-2, -5, 1, 2], [2, -5, 1, 2], [-1, -1, 3]); },
  umbrella: (d, x, y) => { part(d, l => { rect(l, x, y - 14, 1, 12); rect(l, x - 2, y, 3, 1); rect(l, x - 2, y - 2, 1, 2); }, WOOD, { tidy: false }); part(d, l => poly(l, [[x - 1, y - 14], [x + 2, y - 14], [x + 3, y - 5], [x - 2, y - 5]]), NAVY, { tidy: false }); },
  stamp: (d, x, y) => { part(d, l => { rect(l, x - 3, y - 2, 7, 3); rect(l, x - 1, y - 6, 3, 4); }, WOOD, { tidy: false }); },
  trunk: (d, x, y, open = 0) => { const h = Math.round(6 * open); part(d, l => rect(l, x - 9, y - 9, 19, 10), ['#6b3f28', '#a5683c', '#d6955c'], { tidy: false }); part(d, l => poly(l, [[x - 9, y - 9 - h], [x - 7, y - 12 - h], [x + 8, y - 12 - h * .3], [x + 10, y - 9 - h * .2]]), ['#6b3f28', '#a5683c', '#d6955c'], { tidy: false }); for (const i of [-6, 6]) rect(d, x + i, y - 9, 2, 10, GOLD[1]); rect(d, x - 1, y - 8, 3, 3, GOLD[1]); put(d, x, y - 7, INK); },
  kettle: (d, x, y) => { part(d, l => { rect(l, x - 8, y - 8, 4, 2); rect(l, x - 6, y - 6, 3, 3); }, SILVER, { tidy: false }); part(d, l => { rect(l, x - 5, y - 14, 11, 1); rect(l, x - 5, y - 14, 1, 5); rect(l, x + 5, y - 14, 1, 5); }, WOOD, { tidy: false }); part(d, l => { ell(l, x, y - 4, 6, 4.8); rect(l, x - 5, y - 1, 11, 2); }, SILVER); rect(d, x - 1, y - 10, 3, 1, INK); },
  musicbox: (d, x, y, a = 0) => { part(d, l => rect(l, x - 7, y - 6, 15, 7), ['#3b2a68', '#6446a6', '#9a7de0'], { tidy: false }); rect(d, x - 5, y - 3, 11, 1, GOLD[1]); const c = Math.round(2.4 * Math.cos(a)), s = Math.round(2.4 * Math.sin(a)); line(d, x + 8, y - 3, x + 10 + c, y - 3 + s, GOLD[0]); rect(d, x + 10 + c, y - 4 + s, 2, 2, GOLD[1]); },
  brush: (d, x, y) => { part(d, l => { rect(l, x - 5, y - 3, 11, 2); }, WOOD, { tidy: false }); rect(d, x - 5, y - 1, 11, 2, '#f3ead0'); },
});
/* ---- the animations ----
   pose(f)       numbers from REST to change, plus an eye
   bg, fx        what is drawn behind and in front of him; held goes in his beak
   item, at      something he takes out first, and where it stands
   intro, outro  how he gets ready for a loop and how he clears up after it: small animations of their own ({ len, pose, bg, held … }),
                 after `item` is out and before it goes back. With no outro he does the intro backwards
   stays         [from, to] in frames of the whole of it, below 0 from the end: his head stays down there and goes straight from
                 the one to the other, where it would come up only to go down again
   once          plays through and stops; the others are loops
   speed         how far he moves over the floor per frame, for walking */
const A = {}, back = p => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, typeof v === 'function' ? (...a) => { const i = k === 'pose' ? 0 : k === 'onHead' ? 2 : 1; a[i] = p.len - 1 - a[i]; return v(...a); } : v])), add = (id, group, name, def) => { A[id] = { group, name, len: LOOP, ...def, outro: def.outro || def.intro && back(def.intro) }; }, EGG = 'Easter eggs';
const step = (f, v, n, lift) => { const foot = k => { k = ((k % n) + n) % n; const h = n / 2; return k < h ? [v * (k - h / 2), 0] : [v * (h / 2 - (k - h)), -lift * arc((k - h) / h)]; }, [a, b] = foot(f), [c, e] = foot(f + n / 2); return { l1x: a, l1y: b, l2x: c, l2y: e, toe: 1.5 }; };
const breathe = f => ({ sq: wave(f, 2) > .3 ? 1 : 0 });
const pose = (a, k) => Object.fromEntries(Object.entries(a).map(([n, v]) => [n, (REST[n] || 0) + (v - (REST[n] || 0)) * k]));
/* through a list of [frame, pose], easing from each to the next */
const glide = (f, ...k) => {
  let i = 0; while (i < k.length - 2 && f >= k[i + 1][0]) i++;
  const [a, p] = k[i], [b, q] = k[i + 1] || k[i], u = b > a ? ramp(f, a, b) : 1, o = {}, from = p.face ?? 1, to = q.face ?? 1, turns = from * to < 0, back = to < 0, v = back ? u : 1 - u;
  /* looking over his back: first the head turns, held high, and only then it goes down to the wing; the other way round coming back */
  const T = { face: ease(ramp(v, 0, .55)), hx: ease(ramp(v, .1, .85)), hy: ease(ramp(v, .4, 1)), ha: ease(ramp(v, .4, .95)), wing: ease(ramp(v, .7, 1)) }, at = n => (turns && n in T ? (back ? T[n] : 1 - T[n]) : ease(u));
  for (const n of new Set([...Object.keys(p), ...Object.keys(q)])) if (n in REST) { let a0 = p[n] ?? REST[n], b0 = q[n] ?? REST[n]; if (turns && (n === 'hy' || n === 'ha')) { const up = ease(ramp(v, 0, .45)); if (back) a0 = lerp(a0, 0, up); else b0 = lerp(b0, 0, up); } o[n] = lerp(a0, b0, at(n)); } else o[n] = (u < .5 ? p : q)[n];
  if (turns) o.hy = (o.hy ?? 0) - 2.4 * arc(ramp(v, 0, .7)); return o;
};
const plus = (...p) => { const o = {}; for (const q of p) for (const k in q) o[k] = typeof q[k] === 'number' && k in o && k !== 'face' ? o[k] + q[k] : q[k]; return o; };
const lines = (d, P, f) => { const [x, y] = tip(P), n = f % 6 < 3 ? 0 : 1; for (const [i, j, r] of [[-4, -8, ['.#', '#.']], [-8, -4, ['##.', '..#']], [-10, 1, ['##']], [-7, 6, ['..#', '##.']]]) art(d, x + i - n, y + j, r, { '#': '#cfc8ff' }); };
/* what he says, in a bubble like everybody's; loose letters (shout) are for noises */
const says = (d, x, y, t, k = 1, tail = 1) => bubble(d, x - 4, y - 5, [...t].reduce((n, q) => n + LETTERS[q][0].length + 1, 7), 11, (a, b, l) => word(l, a + 4, b + 3, t), k, tail);
const shout = (d, x0, y0, t, k, c = '#ffd166') => { const [x, y] = onPage(x0, y0, [...t].reduce((n, q) => n + LETTERS[q][0].length + 1, -1), 5); return grow(d, k, x + 9, y + 5, l => part(l, m => word(m, x, y, t, 1), [c, c, c], { tidy: false })); };
const honks = (f, ...at) => +at.some(s => f >= s - 1 && f < s + 9);
const pointer = (d, x, y) => inked(d, x, y, ['#', '##', '###', '####', '#####', '######', '#######', '####', '#.##', '...##', '...##'], { '#': WHITE });
const VANE = [[0, 0], [2.4, -3], [2, -8], [0, -10], [-2, -7], [-1.8, -3]];
const feather = (d, x, y, a = 0, o) => inFrame(x, y, a, 0, 0, () => part(d, l => blob(l, VANE), coat(o), { tidy: false }));
/* A feather comes loose: up a little, down to the floor in curves, there it settles flat and then it thins out. air: he is
   up in the air himself, so there is no floor for it, and it thins out on the way */
const plume = (d, k, x, y, s = 1, o, air) => {
  const lands = Math.ceil((54 - y) / .85), out = air ? 18 : lands + 7; if (k < 0 || k > out + 6) return;
  const t = Math.min(k, lands), flat = air ? 0 : ease(ramp(k, lands - 5, lands)), a = lerp(Math.sin(t / 4) * .9 + s, Math.sign(s) * Math.PI / 2, flat), low = Math.max(...VANE.map(([u, v]) => u * Math.sin(a) + v * Math.cos(a)));
  const w = layer(), thin = 1 - ramp(k, out, out + 7); feather(w, x + s * Math.min(12, t * .5) + Math.sin(t / 4) * 4, Math.min(55 - low, y - 6 * arc(Math.min(1, t / 12)) + t * .85), a, o);
  w.forEach((c, i) => { if (c && (thin === 1 || !d[i])) d[i] = thin === 1 ? c : c.slice(0, 7) + Math.round(255 * thin).toString(16).padStart(2, '0'); });
};
/* Nobody and nothing comes in through the side of the picture, which is no side at all on a page: what is further out than it is wide climbs up over the edge everybody stands on (and goes down behind it again), `half` as wide to either side, `rate` pixels for each one it is out */
const climb = (d, x, half, fn, rate = 1.25) => { const at = clamp(x, half - OX + 1, W - OX - half - 2), down = Math.round(Math.abs(x - at) * rate); if (!down) return fn(d, x); const t = layer(); fn(t, at); lower(d, t, down); };
/* that layer, so many pixels lower and only what is still above the edge */
const lower = (d, t, n = 0) => { const k = Math.round(n) * W, end = (57 + OY) * W; for (let i = 0; i + k < end; i++) if (t[i]) d[i + k] = t[i]; };
const sunk = (d, k, h, fn) => { if (k <= .01) return; const t = layer(); fn(t); lower(d, t, h * (1 - k)); };
const coat = o => { const c = toneOf(o || {}); return suitOf(o || {})?.down || c[3]; };
/* something in his bill, as he carries it: k is how big it is */
const inBill = (d, P, id, k = 1, down = 4) => { const [x, y] = tip(P); TURN = P.face; GROWN = k; AWAY = 1; grow(d, k, x, y, l => ITEMS[id](l, x + 1, y + down)); };
/* a duckling, facing left; (x, y) is under its feet */
const DOWNY = [['#c99a2e', '#ffd95e', '#fff2ad'], ['#5b4030', '#8f6b48', '#c29a6c'], ['#c9833a', '#ffb765', '#ffe0b0'], ['#6f8fae', '#a9cdef', '#dff0ff'], ['#8f8bab', '#dcd8f0', '#ffffff']];
const duckling = (d, x, y, f = 0, o = {}) => climb(d, x, 7, (l, a) => duckie(l, a, y, f, o), 1.5);
const duckie = (d, x, y, f = 0, o = {}) => { const s = f % 8 < 4 ? 1 : 0, c = DOWNY[(o.kind || 0) % 5]; still(() => {
  x = Math.round(x); y = Math.round(y); const b = o.walk ? s + 1 : o.sit ? 0 : 1, h = -(o.up || 0), w = o.flap && f % 4 < 2 ? 2 : 0;
  part(d, l => { ell(l, x + 1.6, y - 3.2 - b, 4, 2.6); poly(l, [[x + 3, y - 5 - b], [x + 7, y - 7 - b], [x + 6, y - 3 - b]]); ell(l, x - 1, y - 7 - b + h, 2.7, 2.6); rect(l, x - 3, y - 7 - b + h, 4, 4 - h); }, c, { tidy: false });
  if (!o.sit) { if (o.walk) { rect(d, x - 1 - s, y - 1 - s, 2, 2 + s, OR[1]); rect(d, x + 2 + s, y - 1 - (1 - s), 2, 2 + 1 - s, OR[1]); } else { rect(d, x - 1, y - 1, 2, 2, OR[1]); rect(d, x + 2, y - 1, 2, 2, OR[1]); } }
  if (w) rect(d, x + 2, y - 6 - b, 3, 2, c[2]); rect(d, x - 6, y - 6 - b + h, 3, 1, YL[1]); if (o.open) rect(d, x - 5, y - 4 - b + h, 2, 1, OR[0]); if (o.shut) rect(d, x - 3, y - 7 - b + h, 2, 1, INK); else rect(d, x - 2, y - 8 - b + h, 1, 2, INK); o.gear?.(d, x - 1, y - 10 - b + h); }); };

/* ---- while nothing is running ---- */
const DOWN = (x, y = 52, a = -34, m) => ({ ...reach(x, y, a), lean: -10, ...m });
const BOW = { hx: -7, hy: 11, ha: -34, lean: -13, arm: .2, eye: 'shut' };
const near = P => tip(P);
add('idle', 'Waiting', 'Stands there', { pose: f => ({ track: 1, ...breathe(f), hy: wave(f, 2, -.08) > .3 ? 1 : 0 }) });
add('sway', 'Waiting', 'Wags his tail', { len: 96, pose: f => ({ ...breathe(f), tail: f > 48 && f < 76 ? (f % 4 < 2 ? -1 : 1) : 0, by: f > 46 && f < 78 ? 1 : 0, face: f < 10 || f > 38 ? 1 : f < 13 || f > 35 ? 0 : -1, eye: f > 9 && f < 13 || f > 35 && f < 39 ? 'shut' : f > 52 && f < 74 ? 'happy' : 'calm' }) });
add('stare', 'Waiting', 'Catches himself staring, and nods', { len: 96, pose: f => ({ ...breathe(f), face: f > 8 && f < 58 ? 0 : 1, ...(f > 60 ? pose({ hx: -2, hy: 4, ha: -14 }, bump(f, 62, 68, 71, 79)) : {}), eye: f > 24 && f < 27 || f > 7 && f < 10 || f > 57 && f < 60 ? 'shut' : f > 46 && f < 58 ? 'wide' : f > 62 && f < 78 ? 'shut' : 'calm' }) });
add('guard', 'Waiting', 'Keeps an eye out for Gus', { len: 128, pose: f => { const up = bump(f, 6, 14, 56, 64), b = bump(f, 72, 80, 112, 122); return { ...breathe(f), hy: -4 * up - 3 * b, ha: 4 * up, face: b > .5 ? -1 : b > .1 ? 0 : 1, eye: up > .4 || b > .4 ? 'open' : 'calm', lx: up > .8 ? (f % 24 < 12 ? -1 : 1) : 0, tail: b > .8 && f % 8 < 4 ? 1 : 0 }; } });
add('preen', 'Small moments', 'Combs his feathers flat', { len: 72, once: 1, pose: f => { const k = bump(f, 12, 20, 50, 58), n = k > .9 ? 2 * Math.sin(f * .9) : 0; return { face: f < 7 || f > 64 ? 1 : f < 11 || f > 60 ? 0 : -1, hx: 7 * k + n, hy: 8 * k + Math.abs(n) * .5, ha: 30 * k, wing: .12 * k, eye: k > .3 ? 'shut' : 'calm', beak: n > .8 ? .3 : 0 }; }, fx: (d, f, P, o) => plume(d, f - 38, 50, 40, 1, o) });
add('yawn', 'Small moments', 'Yawns behind his wing', { len: 56, once: 1, pose: f => { const k = bump(f, 6, 16, 34, 44); return { hy: -2 * k, ha: 14 * k, beak: k, arm: 1.22 * bump(f, 2, 12, 38, 50), sq: -Math.round(k), eye: k > .25 ? 'shut' : 'calm' }; } });
add('flap', 'Small moments', 'Stretches his wings', { once: 1, pose: f => { const k = bump(f, 4, 11, 32, 41); return { wing: k * (f % 6 < 3 ? 1 : .7), hy: -2 * k, lean: 7 * k, by: f > 1 && f < 5 ? 1 : 0, eye: k > .5 ? 'happy' : 'calm', tail: k > .5 ? (f % 6 < 3 ? 1 : -1) : 0 }; }, fx: (d, f, P, o) => { plume(d, f - 16, 44, 28, 1, o); plume(d, f - 24, 50, 32, 1, o); } });
/* water runs off him, and off you */
add('drip', 'Small moments', 'Shakes himself dry', { len: 56, once: 1, pose: f => { const k = bump(f, 8, 12, 34, 40), s = f % 4 < 2 ? 1 : -1; return { hx: 2 * s * k, ha: 9 * s * k, tail: 2 * s * k, by: k > .5 ? 1 : 0, wing: .22 * k, sq: -Math.round(k), eye: k > .2 ? 'shut' : f > 42 && f < 52 ? 'open' : 'calm' }; }, fx: (d, f) => { for (let i = 0; i < 22; i++) { const k = f - 9 - i; if (k < 0 || k > 11) continue; const a = -Math.PI * hash(i), v = 2 + 1.6 * hash(i + 30), x = 36 + Math.cos(a) * (12 + v * k), y = 36 + Math.sin(a) * (6 + v * k) + k * k * .14; if (y < 55) drop(d, x, y); } } });
/* somebody very small wants to cross. He waits, naturally */
const snail = (d, x, y, f, dir = -1) => climb(d, x, 7, (l, a) => { a = Math.round(a); const s = f % 16 < 8 ? 1 : 0, m = u => (dir < 0 ? a + u : a - u); part(l, t => { rect(t, Math.min(m(-6 - s), m(6)), y - 1, 13 + s, 2); rect(t, m(-6 - s), y - 3, 1, 2); }, ['#b98154', '#e6b98a', '#f8dcb8'], { tidy: false }); part(l, t => ell(t, m(1), y - 4.4, 4, 3.8), ['#7a3f8f', '#a965c4', '#dba0ee'], { tidy: false }); rect(l, m(1), y - 5, 2, 1, '#7a3f8f'); rect(l, m(2), y - 4, 1, 2, '#7a3f8f'); put(l, m(-7 - s), y - 5, INK); put(l, m(-5 - s), y - 5, INK); });
add('snail', 'Small moments', 'Lets a snail go first', { len: 144, once: 1, keep: 1, pose: f => { const k = bump(f, 12, 20, 30, 38), x = snailAt(f); return { ...pose({ hx: -5, hy: 8, ha: -24, lean: -8 }, k), arm: .95 * bump(f, 24, 34, 48, 58), hy: 8 * k + 3 * bump(f, 40, 48, 84, 92), ha: -24 * k - 16 * bump(f, 40, 48, 84, 92), face: x < 30 ? 1 : x < 48 ? 0 : -1, ly: 1, eye: k > .5 ? 'shut' : f > 118 && f < 138 ? 'happy' : 'calm', tail: f > 120 && f < 136 ? (f % 4 < 2 ? 1 : -1) : 0 }; }, fx: (d, f) => snail(d, snailAt(f), 55, f, 1) });
const snailAt = f => lerp(-26, 100, f / 143);
/* it hangs on a chain, and it is always a minute slow */
const chain = (d, x0, y0, x1, y1) => { for (let i = 0; i <= 8; i++) { const t = i / 8; put(d, lerp(x0, x1, t), lerp(y0, y1, t) + 3 * arc(t), i % 2 ? GOLD[2] : GOLD[0]); } };
add('watch', 'Small moments', 'Looks at his watch', { len: 72, once: 1, pose: f => { const k = bump(f, 4, 14, 52, 64); return { arm: .92 * k, hy: 4 * bump(f, 12, 20, 36, 42), hx: -1 * k, ha: -18 * bump(f, 12, 20, 36, 42), face: 1, ly: 1, eye: f > 38 && f < 50 ? 'wide' : k > .5 ? 'half' : 'calm', tail: f > 40 && f < 50 ? (f % 4 < 2 ? 1 : -1) : 0 }; }, fx: (d, f, P) => { const k = Math.min(ramp(f, 6, 12), 1 - ramp(f, 56, 62)); if (k <= 0) return; const [x, y] = hand(P); if (k > .5) chain(d, 30, 42, x + 1, y - 1); grow(d, k, x, y, l => ITEMS.watch(l, x - 1, y - 2)); } });
add('dust', 'Small moments', 'Dusts the place where he stands', { len: 80, once: 1, item: 'brush', at: [8, 55], high: 1, pose: f => { const k = bump(f, 0, 6, 58, 68), s = Math.sin(f * .55); return { ...pose(DOWN(13 + 4 * s, 51, -40), k), tail: s > 0 ? 1 : -1, eye: k > .5 ? 'shut' : f > 68 ? 'happy' : 'calm' }; }, held: 0, fx: (d, f, P) => { const k = bump(f, 0, 6, 58, 68); if (k > .9) { const [x] = tip(P); ITEMS.brush(d, x - 1, 55); for (const o of [0, 5]) { const q = (f + o) % 10; if (q < 7) ell(d, x - 6 - q, 54 - q * .6, 1.6 - q * .2, 1.6 - q * .2, DUSTY); } } else ITEMS.brush(d, lerp(8, tip({ ...P })[0] - 1, k), 55); if (f > 66) star(d, 6, 48, f < 74 ? 2 : 1, WHITE); } });
add('sneeze', 'Small moments', 'Sneezes, and begs your pardon', { len: 72, once: 1, pose: f => { const a = bump(f, 4, 16, 18, 20), b = bump(f, 18, 20, 24, 32), c = bump(f, 40, 48, 54, 64); return { ha: 20 * a - 26 * b - 18 * c, hy: -3 * a + 7 * b + 6 * c, hx: 2 * a - 6 * b - 4 * c, lean: 5 * a - 9 * b - 6 * c, beak: a > .4 ? a : b, wing: .5 * b, arm: b > .05 ? 0 : .3 * c, tail: b > .4 ? 2 : 0, eye: a > .3 || b > .2 || c > .3 ? 'shut' : 'calm' }; }, fx: (d, f) => { const k = f - 20; if (k >= 0 && k < 9) for (let i = 0; i < 9; i++) raw(d, 12 - k * (1 + hash(i) * 1.6), 40 + (hash(i + 9) - .4) * k * 2.4, '#d8f0ff'); if (f > 38) says(d, -6, 14, 'PARDON', Math.min(ramp(f, 38, 44), 1 - ramp(f, 66, 71))); } });
/* a hat he hasn't got on: he greets with it all the same */
add('bow', 'Small moments', 'Takes a bow', { len: 56, once: 1, pose: f => { const k = bump(f, 6, 18, 32, 44); return { ...pose(BOW, k), arm: .16 * k, wing: 0, tail: k > .8 && f % 6 < 3 ? 1 : 0, l1x: -5 * k, eye: k > .2 ? 'shut' : 'calm' }; } });

/* ---- toys and hobbies ---- */
add('story', 'Toys and hobbies', 'Reads a chapter to himself', { len: 144, item: 'tome', at: [9, 55], keep: 1, bg: (d, f) => book(d, 6, 56, 1, f), pose: f => { const n = lerp(-1, 1, ramp(f % 24, 3, 18)), a = bump(f, 88, 94, 106, 112); return { hx: -4 + Math.round(n), hy: 5 - 5 * a, ha: -24 + 24 * a, lean: -4, ly: 1, lx: Math.round(n), arm: .7 * a, eye: a > .4 ? (f < 104 ? 'wide' : 'shut') : f % 48 > 44 ? 'shut' : 'half' }; } });
ITEMS.tome = (d, x, y) => book(d, x - 6, y + 1, 0, 0);
/* a thank-you letter: dear Gus, about the key */
const sheetOf = (d, n, x = 5) => { part(d, l => rect(l, x - 9, 54, 20, 2), ['#d9cfae', PAPER, WHITE], { tidy: false }); for (let i = 0; i < n; i++) put(d, x + 7 - i, 54, '#5b55a0'); };
add('letter', 'Toys and hobbies', 'Answers his post', { len: 112, item: 'letter', at: [6, 55], pose: f => { const s = bump(f, 4, 14, 40, 48), k = bump(f, 56, 64, 92, 104); return { ...glide(f, [0, {}], [12, DOWN(13, 49)], [24, { ...DOWN(13, 47), hy: 14 }], [38, DOWN(13, 49)], [48, { hy: 2, ha: -10 }], [62, { hy: 2, ha: -14 }], [96, { hy: 2, ha: -14 }], [112, {}]), arm: 1.02 * k, ly: 1, lx: k > .8 ? Math.round(wave(f, 3)) : 0, eye: f > 82 && f < 98 ? 'happy' : s > .5 ? 'calm' : k > .5 ? 'half' : 'calm', tail: f > 84 && f < 96 ? (f % 4 < 2 ? 1 : -1) : 0 }; }, bg: (d, f) => ITEMS.letter(d, 6, 55), fx: (d, f, P) => { const k = Math.min(ramp(f, 44, 52), 1 - ramp(f, 98, 106)); if (k > 0) { const [x, y] = hand(P); grow(d, k, x, y, l => ITEMS.note(l, x - 3, y + 5)); } } });
/* three hops over the water, and he is quietly proud */
add('stones', 'Toys and hobbies', 'Skips a stone', { len: 96, once: 1, item: 'stone', at: [14, 55], bg: (d, f) => { const k = Math.min(ramp(f, 4, 12), 1 - ramp(f, 82, 94)); if (k > 0) { ell(d, -2, 56, 13 * k, 1.8 * k, '#2f62b8'); ell(d, -2, 55.7, 11 * k, 1.1 * k, '#6cb6f2'); } }, back: 'gone', pose: f => ({ ...glide(f, [0, {}], [8, DOWN(15, 52)], [12, DOWN(15, 52)], [22, { hx: 3, hy: -2, ha: 18, lean: 6, eye: 'half' }], [27, { hx: 3, hy: -1, ha: 18, lean: 7, eye: 'half' }], [30, { hx: -6, hy: 5, ha: -12, lean: -9 }], [40, { hx: -3, hy: 1 }], [70, { hy: 0 }], [96, {}]), eye: f > 30 && f < 58 ? 'open' : f > 58 && f < 80 ? 'happy' : 'calm', tail: f > 58 && f < 78 ? (f % 4 < 2 ? 1 : -1) : 0 }), held: (d, f, P) => { if (f > 9 && f < 30) { const [x, y] = tip(P); ITEMS.stone(d, x - 1, y + 2); } }, fx: (d, f) => { if (f < 10) ITEMS.stone(d, 14, 55); const H = [[30, 38, 14, 4, 34], [38, 45, 4, -3, 8], [45, 51, -3, -8, 5], [51, 55, -8, -11, 3]]; for (const [a, b, u, v, h] of H) if (f >= a && f < b) { const t = (f - a) / (b - a); ITEMS.stone(d, lerp(u, v, t), a === 30 ? lerp(36, 54, t * t) : 54 - h * arc(t)); } for (const [s, x] of [[38, 4], [45, -3], [51, -8], [55, -11]]) { const k = f - s; if (k >= 0 && k < 10) { splash(d, k + 2, x, 4); } } } });
/* it goes round, it comes back, he waves it off again */
add('boat', 'Toys and hobbies', 'Launches a paper boat', { len: 128, item: 'boat', at: [4, 55], intro: { len: 16, pose: f => ({ ...pose(DOWN(14, 48), bump(f, 0, 4, 6, 14)) }), bg: (d, f) => { pondOf(d, go(f, 0, 12)); ITEMS.boat(d, 4, 55); } }, bg: (d, f) => { pondOf(d, 1, f); const w = Math.round(Math.sin(TAU * f / 32)); ITEMS.boat(d, Math.round(1 + 6 * Math.cos(TAU * f / 128) - 3), 54 + (w > 0 ? 1 : 0)); }, pose: f => { const b = bump(f, 40, 48, 60, 68), c = bump(f, 88, 94, 106, 114); return { hx: -4 * b, hy: 7 * b + 2, ha: -10 * b - 8, lean: -5 * b, beak: b > .8 ? .5 : 0, ly: 1, arm: .9 * c, eye: b > .6 ? 'shut' : c > .3 ? 'happy' : 'calm', lx: -1 }; }, fx: (d, f, P) => { if (f > 48 && f < 62) for (const o of [0, 4, 8]) { const k = (f + o) % 12; raw(d, 10 - k, 42 + o * .4, '#e6f4ff'); raw(d, 9 - k, 42 + o * .4, '#e6f4ff'); } } });
const pondOf = (d, k, f = 0) => { if (k < .06) return; ell(d, 1, 56, 15 * k, 2 * Math.min(1, k * 1.4), '#2f62b8'); ell(d, 1, 55.8, 13 * k, 1.2 * k, '#6cb6f2'); if (k > .8) { rect(d, -7 + (f >> 3) % 3, 55, 3, 1, '#d8f0ff'); rect(d, 7 - (f >> 3) % 3, 56, 2, 1, '#d8f0ff'); } };
/* it needn't be his shoe. It needs a shine */
add('polish', 'Toys and hobbies', 'Shines your shoe', { len: 80, item: 'shoe', at: [15, 55], bg: d => ITEMS.shoe(d, 15, 55), pose: f => { const k = bump(f, 4, 12, 54, 62), s = Math.sin(f * .8); return { hy: 5 + 2 * k, hx: -3, ha: -20, lean: -6, arm: k > .1 ? .78 + .07 * s : .1 * k, ly: 1, tail: k > .8 ? Math.sign(s) : 0, eye: f > 62 && f < 78 ? 'happy' : 'half' }; }, fx: (d, f, P) => { const k = bump(f, 4, 12, 54, 62); if (k > .5) { const [x, y] = hand(P); part(d, l => ell(l, x - 1, y - 1, 3, 2), ['#d9a23a', '#ffd34d', '#fff0a0'], { tidy: false }); } if (f > 58) for (const [x, y, o] of [[11, 50, 0], [19, 46, 6]]) if (f > 58 + o && f < 72 + o) star(d, x, y, f < 68 + o ? 2 : 1, WHITE); } });
add('keyback', 'Toys and hobbies', 'Has your key, and a label for it', { len: 80, item: 'key', at: [8, 55], pose: f => { const k = bump(f, 4, 14, 62, 74); return { ...glide(f, [0, {}], [8, DOWN(13, 47)], [16, { hy: 1, ha: 4 }], [62, { hy: 1, ha: 4 }], [72, DOWN(13, 47)], [80, {}]), arm: .9 * bump(f, 24, 32, 48, 56), face: f > 22 && f < 58 ? .2 : 1, tail: f > 28 && f < 52 ? (f % 4 < 2 ? 1 : -1) : 0, eye: f > 26 && f < 54 ? 'happy' : 'calm' }; }, held: (d, f, P) => { if (f < 10 || f > 71) return; const [x, y] = tip(P), u = P.face > .5 ? x + 1 : 29 + P.hx, v = P.face > .5 ? y : 36 + P.hy; line(d, u, v, u, v + 2, '#8f8bb8'); ITEMS.key(d, u, v + 11); part(d, l => rect(l, u + 2, v + 2, 7, 5), ['#d9cfae', PAPER, WHITE], { tidy: false }); rect(d, u + 4, v + 4, 4, 1, REDS[1]); }, fx: (d, f) => { if (f < 10 || f > 71) ITEMS.key(d, 8, 55); } });
/* he does stamp in puddles. Only when he thinks nobody is looking */
add('puddle', 'Toys and hobbies', 'Hops in a puddle when nobody looks', { len: 112, once: 1, noundo: 1, bg: (d, f) => { const k = Math.min(ramp(f, 0, 10), 1 - ramp(f, 100, 111)); if (k > 0) { ell(d, 38, 56, 24 * k, 2.2 * k, '#2f62b8'); ell(d, 38, 55.7, 21 * k, 1.3 * k, '#6cb6f2'); } }, pose: f => { const j = [[40, 50], [54, 64], [68, 78]].reduce((n, [a, b]) => n + (f > a && f < b ? arc((f - a) / (b - a)) : 0), 0), l = [50, 64, 78].some(t => f >= t && f < t + 3); return { dy: -9 * j, by: l || f > 37 && f < 41 ? 2 : 0, wing: j > 0 ? .4 + .5 * j : 0, face: f > 10 && f < 22 ? -1 : f > 86 && f < 98 ? 0 : 1, hy: -2 * j, l1y: 3 * j, l2y: 3 * j, eye: f > 8 && f < 12 || f > 21 && f < 24 ? 'shut' : j > 0 || l ? 'happy' : f > 86 && f < 98 ? 'wide' : 'calm', tail: j > 0 ? 1 : 0, noshadow: f > 6 && f < 104 ? 1 : 0 }; }, fx: (d, f) => { for (const s of [50, 64, 78]) for (const x of [24, 52]) splash(d, f - s, x, 6); } });
add('tea', 'Toys and hobbies', 'Has tea at four', { len: 128, item: 'cup', at: [16, 55], pose: f => { const k = bump(f, 4, 18, 96, 110), s = bump(f, 26, 32, 42, 48) + bump(f, 66, 72, 80, 86); return { arm: .8 * bump(f, 0, 6, 108, 116) + .42 * k, ha: 8 * s, hy: 1 - 2 * s, beak: 0, ly: k > .2 && k < .9 ? 1 : 0, eye: s > .3 ? 'shut' : f > 50 && f < 64 || f > 88 && f < 98 ? 'happy' : 'calm', tail: f > 50 && f < 62 ? (f % 4 < 2 ? 1 : -1) : 0 }; }, fx: (d, f, P) => { const k = bump(f, 4, 18, 96, 110), s = bump(f, 26, 32, 42, 48) + bump(f, 66, 72, 80, 86), [x, y] = hand(P), u = lerp(16, x - 6 - s, k), v = lerp(55, y + 4 - 2 * s, k); ITEMS.cup(d, u, v); if (s < .2) steam(d, f, u, v - 8, 1, 4); } });


/* ---- loading, thinking, looking things up ---- */
ITEMS.stove = (d, x, y) => { part(d, l => { rect(l, x - 6, y - 4, 13, 1); rect(l, x - 6, y - 3, 1, 4); rect(l, x + 6, y - 3, 1, 4); }, GOLD, { tidy: false }); ITEMS.kettle(d, x, y - 5); };
add('load', 'Loading a model', 'Waits for the kettle', { item: 'stove', at: [2, 55], len: 96, bg: (d, f) => { const h = ramp(f, 40, 70), j = f > 56 && f < 88 ? f % 2 : 0; flame(d, f, 2, 56, 3, 3); part(d, l => { rect(l, -4, 51, 13, 1); rect(l, -4, 52, 1, 4); rect(l, 8, 52, 1, 4); }, GOLD, { tidy: false }); ITEMS.kettle(d, 2 + j, 50); if (f > 24 && f < 92) steam(d, f, -5, 42, 1, 4); if (h > .5 && f < 90) for (const o of [0, 4]) { const k = (f + o) % 8; raw(d, -8 - k, 42 - k * .4, '#dcd8f0'); raw(d, -8 - k, 44 + k * .1, '#dcd8f0'); } }, pose: f => ({ ...breathe(f), hx: -1, hy: f < 52 ? 2 : 0, ha: f < 52 ? -8 : 0, ly: f < 52 ? 1 : 0, l1y: f < 50 && f % 8 < 3 ? -2 : 0, eye: f > 56 && f < 64 ? 'wide' : f > 64 && f < 88 ? 'happy' : f > 26 && f < 29 ? 'shut' : 'half', tail: f > 62 && f < 88 ? (f % 4 < 2 ? 1 : -1) : 0 }) });
/* everything has its place, but there is only one trunk: he sits on the lid */
const PAPERS = [[-6, 52], [0, 40], [4, 46]];
add('pack', 'Loading a model', 'Folds it all into one trunk', { len: 112, item: 'trunk', at: [2, 55], bg: (d, f) => { const o = 1 - go(f, 60, 66) + go(f, 104, 112); if (o > .2) for (let i = 0; i < 3; i++) { const k = ramp(f, 6 + i * 16, 14 + i * 16); if (k > 0) rect(d, -5 + i * 2, 45 - i * (1 - go(f, 54, 64)), 13, 1, i % 2 ? '#d9cfae' : PAPER); } ITEMS.trunk(d, 2, 55, clamp(o)); }, pose: f => { const n = [0, 1, 2].reduce((q, i) => q + bump(f, 2 + i * 16, 8 + i * 16, 10 + i * 16, 15 + i * 16), 0), p = bump(f, 56, 62, 90, 100), s = f > 64 && f < 90 ? (f % 8 < 3 ? 1 : 0) : 0; return { ...pose(DOWN(13, 41, -24), n), ...(p > 0 ? pose({ ...reach(11, 40 + s, -70), lean: -14 }, p) : {}), eye: p > .5 ? 'shut' : f > 94 ? 'happy' : 'calm', wing: p > .5 ? .2 + .3 * s : 0, tail: s }; }, held: (d, f, P) => { for (let i = 0; i < 3; i++) { const g = f - i * 16; if (f < 50 && g > -6 && g < 10) { const [x, y] = tip(P); ITEMS.note(d, x, y + 8); } } }, fx: 0 });
/* a pipe, but only for bubbles */
const PIPE = (d, x, y) => { part(d, l => { rect(l, x - 6, y - 1, 7, 1); rect(l, x - 8, y - 3, 3, 4); }, WOOD, { tidy: false }); };
ITEMS.pipe = (d, x, y) => { x = Math.round(x) + 2; y = Math.round(y); part(d, l => { rect(l, x - 6, y - 1, 9, 1); rect(l, x - 8, y - 4, 4, 5); }, WOOD, { tidy: false }); };
add('think', 'Thinking', 'Smokes a bubble pipe', { len: 96, item: 'pipe', at: [10, 55], pose: f => ({ ...breathe(f), hx: 0, ha: 6 + 3 * wave(f / 2), eye: f % 48 > 28 && f % 48 < 34 ? 'shut' : 'half', arm: .3 * bump(f, 40, 50, 80, 90), ly: -1 }), held: (d, f, P) => { const [x, y] = tip(P); PIPE(d, x + 2, y + 1); }, fx: (d, f, P) => { const [x, y] = tip(P); for (let i = 0; i < 4; i++) { const k = (f + i * 24) % 96; if (k > 60) { if (k < 63) for (const [u, v] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) raw(d, 8 + 6 * Math.sin(60 / 9 + i) + u, y - 6 - 36 + v, '#d8f0ff'); continue; } const r = Math.min(3.2, .8 + k * .07), u = lerp(x - 5, 8 + 6 * Math.sin(k / 9 + i), Math.min(1, k / 20)), v = y - 4 - k * .6; part(d, l => ell(l, u, v, r, r), ['#a9d8f8', '#d8f0ff', WHITE], { ink: '#5b9bec', tidy: false }); } } });
add('pace', 'Thinking', 'Walks up and down, wings behind his back', { len: 96, speed: .9, pose: f => ({ ...step(f, .9, 16, 3), hy: 3 + (f % 8 < 2 ? 1 : 0), by: f % 8 < 2 ? 1 : 0, ha: -10, hx: -1, wing: -.05, eye: f % 48 > 40 ? 'shut' : 'half', tail: f % 16 < 8 ? 0 : 1 }) });
/* he asks the one in the puddle, who always agrees */
add('ponder', 'Thinking', 'Asks the duck in the puddle', { len: 128, intro: { len: 14, pose: f => pose({ hx: -7, hy: 12, ha: -30, lean: -9 }, go(f, 2, 13)), bg: (d, f) => puddle(d, 1.3 * go(f, 0, 12), f, 5) }, bg: (d, f) => puddle(d, 1.3, f, 5), pose: f => { const n = [56, 66].reduce((q, s) => q + bump(f, s, s + 3, s + 4, s + 8), 0), t = bump(f, 20, 26, 40, 46); return { hx: -7, hy: 12 + 3 * n, ha: -30 + 14 * t, lean: -9, ly: 1, eye: f > 76 && f < 100 ? 'happy' : f > 104 && f < 107 ? 'shut' : 'calm', tail: f > 78 && f < 96 ? (f % 4 < 2 ? 1 : -1) : 0, beak: f > 8 && f < 18 && f % 4 < 2 ? .4 : 0 }; }, fx: (d, f, P) => { const s = f > 60 && f < 78 ? 1 : 0; for (let i = 0; i < 9; i++) if ((i + (f >> 2)) % 5) rect(d, 1 + i, 55, 1, 1, i < 3 ? '#f0c04a' : '#3fae86'); if (f > 46 && f < 56 || s) for (const r of [1, 2]) { rect(d, 5 - r * 4 - (f % 4), 55, 2, 1, '#d8f0ff'); rect(d, 5 + r * 4 + (f % 4), 55, 2, 1, '#d8f0ff'); } bubble(d, -6, 12, 11, 11, (x, y) => word(d, x + 4, y + 3, f < 56 ? '?' : '!', '#5b55a0'), f < 56 ? bump(f, 10, 14, 44, 48) : bump(f, 76, 80, 100, 106)); } });
add('read', 'Using tools', 'Looks it up through a glass', { len: 112, item: 'tome', at: [7, 55], bg: (d, f) => book(d, 3, 56, 1, f < 60 ? 20 : f), pose: f => { const x = keys(f, [0, 0], [30, 5], [36, 0], [56, 4], [112, 0]), a = bump(f, 58, 64, 92, 102); return { hx: -4 + x * .4 + 3 * a, hy: 7 - 6 * a, ha: -28 + 26 * a, lean: -6 + 4 * a, ly: 1, arm: .92, eye: a > .4 ? (f < 78 ? 'wide' : 'happy') : 'half' }; }, fx: (d, f, P) => { const [x, y] = hand(P), u = Math.round(x - 1 - 4 * wave(f / 3)), v = Math.round(y + 3); ITEMS.lens(d, u - 2, v); if (f > 64 && f < 92) bubble(d, -4, 12, 11, 11, (a, b) => word(d, a + 5, b + 3, '!', '#5b55a0'), bump(f, 64, 68, 88, 92)); } });
/* cards in a drawer. A to D he knows by heart */
const drawer = (d, x, y, n, out) => { part(d, l => rect(l, x - 9, y - 9, 19, 10), WOOD, { tidy: false }); for (let i = 0; i < 6; i++) { const q = i === n ? Math.round(4 * out) : 0; part(d, l => rect(l, x - 7 + i * 2, y - 12 - q + (i % 2), 4, 4 + q), ['#d9cfae', PAPER, WHITE], { tidy: false }); rect(d, x - 6 + i * 2, y - 11 - q + (i % 2), 2, 1, [REDS[1], PINE[1], '#5b9bec'][i % 3]); } part(d, l => rect(l, x - 9, y - 7, 19, 8), WOOD, { tidy: false }); rect(d, x - 1, y - 4, 4, 2, GOLD[1]); };
ITEMS.drawer = (d, x, y) => drawer(d, Math.round(x), Math.round(y), -1, 0);
add('sort', 'Using tools', 'Keeps a card for everything', { len: 96, item: 'drawer', at: [3, 55], bg: (d, f) => { const i = Math.min(5, f >> 3); drawer(d, 3, 55, f < 48 ? i : f > 88 ? -1 : 5, f < 48 ? bump(f % 8, 0, 3, 4, 7) : 0); }, pose: f => { const n = f < 48 ? bump(f % 8, 0, 3, 4, 7) : 0, k = bump(f, 50, 58, 80, 90); return { ...glide(f, [0, DOWN(6, 42, -20)], [46, DOWN(15, 41, -20)], [54, { hy: 2, ha: -4 }], [82, { hy: 2, ha: -4 }], [96, DOWN(6, 42, -20)]), ...(f < 48 ? { hy: DOWN(6, 42, -20).hy + 1.5 * n } : {}), arm: 1.0 * k, ly: 1, eye: k > .6 ? (f < 66 ? 'half' : 'happy') : 'calm', tail: f > 66 && f < 80 ? (f % 4 < 2 ? 1 : -1) : 0 }; }, fx: (d, f, P) => { const k = bump(f, 52, 58, 82, 88); if (k > 0) { const [x, y] = hand(P); grow(d, k, x, y, l => ITEMS.card(l, x - 3, y + 3)); } } });
/* a stitch in time. The sock is Gus's */
add('mend', 'Using tools', 'Darns a sock, stitch by stitch', { len: 96, item: 'sock', at: [12, 55], bg: d => ITEMS.sock(d, 12, 55), pose: f => { const g = f % 24, u = bump(g, 4, 11, 12, 18); return f < 72 ? { ...glide(u, [0, DOWN(15, 50, -30)], [1, { hx: 1, hy: 0, ha: 10 }]), eye: u > .6 ? 'half' : 'calm', ly: 1 } : { ...glide(f, [72, DOWN(15, 50, -30)], [80, { hy: 3, ha: -12 }], [90, { hy: 3, ha: -12 }], [96, DOWN(15, 50, -30)]), eye: f > 78 && f < 92 ? 'happy' : 'calm' }; }, fx: (d, f, P) => { const n = Math.min(3, Math.floor((f + 12) / 24)); for (let i = 0; i < n; i++) if (f < 94) line(d, 11 + i, 48, 11 + i, 50, REDS[1]); if (f < 74) { const [x, y] = tip(P); line(d, x, y, 13, 49, REDS[2]); rect(d, x - 1, y, 1, 3, SILVER[2]); } } });

/* ---- writing ---- */
const LINES = [51, 53];
/* paper lying on the floor, seen a little from above; n: how many lines are there, each as far as it is written */
const page = (d, x, l, sign = 0) => { part(d, t => poly(t, [[x - 9, 55.9], [x + 10, 55.9], [x + 13, 49], [x - 6, 49]]), ['#d9cfae', PAPER, WHITE], { tidy: false }); l.forEach((n, i) => { if (n > .1) rect(d, x - 4 + (2 - i), 50 + i * 2 - (i > 1 ? 0 : 0), Math.round(12 * n), 1, '#5b55a0'); }); if (sign) { rect(d, x + 6, 53, 3, 2, REDS[1]); } };
ITEMS.sheet = (d, x, y) => page(d, Math.round(x), []);
const PEN = (d, P) => { const [x, y] = tip(P); inFrame(x, y, .5, 0, 0, () => ITEMS.pen(d, 0, 6)); };
add('work', 'Writing the answer', 'Writes it out in his best hand', { len: 96, item: 'sheet', at: [3, 55], bg: (d, f) => { const L = f < 84 ? [0, 1, 2].map(i => clamp((f - i * 24) / 20)) : [0, 1, 2].map(i => 1 - go(f, 84, 94)); page(d, 3, L); }, pose: f => { const i = Math.min(2, f / 24 | 0), g = f - i * 24, x = g < 20 ? lerp(2, 13, g / 20) : lerp(13, 2, ease((g - 20) / 4)), w = f % 4 < 2 ? 0 : 1; return f < 72 ? { ...DOWN(x + 1 - i, 45 + i * 2 - w - (g > 20 ? 2 : 0), -22), ly: 1, eye: 'half' } : { ...glide(f, [72, DOWN(12, 47, -22)], [79, { hy: 1, ha: 4 }], [88, { hy: 1, ha: 4 }], [96, DOWN(3, 45, -22)]), eye: 'happy' }; }, held: (d, f, P) => PEN(d, P) });
/* one envelope after the other, and every one gets a seal */
const post3 = (d, x, y, s) => { part(d, l => rect(l, x - 5, y - 2, 11, 3), ['#d9cfae', PAPER, WHITE], { tidy: false }); if (s) rect(d, x - 1, y - 2, 3, 2, REDS[1]); };
add('rush', 'Writing the answer', 'Stamps them as fast as they come', { len: 48, bg: (d, f) => { for (let i = 0; i < 4; i++) { const k = (f + i * 12) % 48, x = 27 - k * 1.0; climb(d, x - 2, 8, (l, a) => post3(l, Math.round(a), 55, k > 20), 1); } }, pose: f => { const g = f % 12, k = bump(g, 4, 7, 8, 11); return { ...DOWN(7, 44 + 6 * k, -50 - 6 * k), lean: -8 - 3 * k, eye: k > .5 ? 'shut' : 'open', ly: 1, tail: k > .5 ? 1 : -1, wing: .2 * k }; }, held: (d, f, P) => { const [x, y] = tip(P); ITEMS.stamp(d, x - 1, y + 4); }, fx: (d, f) => { const g = f % 12 - 8; if (g >= 0 && g < 3) for (const s of [-1, 1]) raw(d, 6 + s * (6 + g), 51 - g, '#ffb0b8'); } });
add('scribe', 'Writing the answer', 'Signs it with his foot', { len: 96, item: 'sheet', at: [6, 55], bg: (d, f) => { page(d, 6, [1, 1]); if (f > 46 && f < 90) art(d, 6, 52, ['#.#.#', '.###.', '..#..'], { '#': f < 56 ? '#2f62b8' : '#5b55a0' }); }, pose: f => { const a = bump(f, 8, 16, 28, 36), b = bump(f, 36, 43, 46, 54); return { l1x: -8 * a - 20 * b, l1y: -3 * bump(f, 8, 12, 14, 18) - 3 * bump(f, 26, 30, 36, 40) - 2 * bump(f, 44, 48, 50, 54), hx: 2 * b, lean: 6 * b, wing: .35 * (a + b), hy: 2, ly: 1, ha: -8, eye: f > 58 && f < 84 ? 'happy' : 'calm', tail: f > 60 && f < 78 ? (f % 4 < 2 ? 1 : -1) : 0 }; } });

/* ---- agents, asking, done, gone wrong ---- */
const wag = (f, a, b, n = 1) => (f > a && f < b ? (f % 4 < 2 ? n : -n) : 0), blink = (f, ...at) => at.some(t => f >= t && f < t + 3);
const BROOD = [[56, 1], [67, 0], [78, 2]];
const mirrored = (d, x, on, fn) => { if (!on) return fn(d); const t = layer(), c = Math.round(x) + OX; fn(t); t.forEach((v, i) => { if (!v) return; const u = 2 * c - i % W; if (u >= 0 && u < W) d[(i / W | 0) * W + u] = v; }); };
const quack = (f, ...at) => +at.some(s => f >= s && f < s + 7);
const ticks = (d, P, f) => { const [x, y] = tip(P), n = f % 6 < 3 ? 0 : 1; for (const [i, j, r] of [[-5, -6, ['#.', '.#']], [-7, 0, ['##']], [-5, 5, ['.#', '#.']]]) art(d, x + i - n, y + j, r, { '#': '#cfc8ff' }); };
add('call', 'Using subagents', 'Calls the ducklings', { len: 64, once: 1, keep: 1, pose: f => (f < 26 ? { hy: -2 * bump(f, 0, 5, 20, 26), ha: 8 * bump(f, 0, 5, 20, 26), beak: quack(f, 5, 14), arm: 1.2 * bump(f, 2, 7, 20, 26), eye: 'calm' } : { face: f < 29 || f > 61 ? 0 : -1, hy: 3 * bump(f, 28, 34, 54, 62), eye: 'happy', tail: wag(f, 40, 56) }), bg: (d, f) => BROOD.forEach(([x, k], i) => { const t = ramp(f, 22 + (2 - i) * 4, 44 + i * 5), u = lerp(40, x, t); if (t > 0) mirrored(d, u, t < 1, l => duckling(l, u, 55, f + i * 3, { kind: k, walk: t < 1 })); }), fx: (d, f, P) => { if (P.beak > .5) ticks(d, P, f); } });
add('crew', 'Using subagents', 'Goes ahead, and they follow in a line', { len: 48, speed: 1, keep: 1, pose: f => ({ ...step(f, 1, 16, 3), by: f % 8 < 2 ? 1 : 0, hy: -1, hx: f % 8 < 4 ? -1 : 0, tail: f % 16 < 8 ? -1 : 1, face: f > 17 && f < 31 ? -1 : f > 14 && f < 34 ? 0 : 1, eye: f > 17 && f < 31 ? 'happy' : 'calm' }), fx: (d, f) => BROOD.forEach(([x, k], i) => duckling(d, x + (i === 2 ? Math.round(2 * bump(f, 6, 14, 30, 42)) : 0), 55, f + i * 3, { kind: k, walk: 1 })) });
/* one, two, three. Three? Three */
add('teach', 'Using subagents', 'Counts them, and counts them again', { len: 96, keep: 1, pose: f => { const i = Math.min(2, Math.floor((f % 48) / 12)), n = f % 48 < 36 ? bump(f % 12, 0, 3, 5, 9) : 0; return { face: -1, hx: 2 + i, hy: 3 + 2 * n, ha: 10 * n + 4, beak: n > .7 ? .5 : 0, eye: f > 84 ? 'happy' : f > 36 && f < 48 ? 'wide' : 'calm', tail: wag(f, 84, 95) }; }, fx: (d, f) => BROOD.forEach(([x, k], i) => { const t = i * 12 + 2, g = f % 48, on = g > t && g < t + 8; duckling(d, x, 55, 0, { kind: k, open: on, up: on ? 1 : 0 }); if (on) word(d, x - 2, 37, '123'[i], '#fff3d6'); }) });
add('thanks', 'Using subagents', 'Has a pea for each of them', { len: 72, once: 1, keep: 1, pose: f => { const i = Math.floor((f - 10) / 14), g = (f - 10) % 14, k = f > 10 && f < 52 ? bump(g, 0, 5, 6, 12) : 0; return { face: f < 5 || f > 66 ? 1 : f < 9 || f > 62 ? 0 : -1, hx: 3 * k, hy: 4 * k, ha: (k > .9 ? -14 : 12) * k, lean: 2 * k, eye: f > 50 && f < 62 ? 'happy' : 'calm', beak: k > .9 ? .4 : 0 }; }, fx: (d, f, P) => { BROOD.forEach(([x, k], i) => { const s = 17 + i * 14, ate = f >= s && f < s + 10; duckling(d, x, 55, f, { kind: k, up: f < s && f > s - 7 ? 2 : ate && f % 4 < 2 ? 1 : 0, open: f < s && f > s - 7, flap: f > s + 9 }); }); const i = Math.floor((f - 10) / 14), g = (f - 10) % 14; if (f > 10 && f < 52 && g < 9) { const [x, y] = tip(P), t = ramp(g, 4, 9); pea(d, lerp(x, BROOD[i][0] - 3, t), lerp(y, 47, t) - 9 * arc(t)); } } });
const pea = (d, x, y) => part(d, l => rect(l, x - 1, y - 1, 2, 2), ['#4f9a3a', '#7ccf58', '#c4f19a'], { tidy: false });
add('wave', 'Needs you', 'Waves, not too wildly', { pose: f => ({ face: 0, wing: .86 + .2 * Math.sin(TAU * f / 12), lean: 3, hy: -1, eye: f < 30 ? 'happy' : 'calm' }) });
add('cough', 'Needs you', 'Clears his throat', { len: 80, pose: f => { const n = [8, 20].reduce((q, s) => q + bump(f, s, s + 2, s + 4, s + 7), 0); return { ...breathe(f), hx: -2 * n, hy: 3 * n, ha: -14 * n, arm: 1.22 * bump(f, 2, 7, 28, 36), beak: .5 * n, face: f > 38 && f < 72 ? 0 : 1, eye: n > .2 ? 'shut' : f > 40 && f < 70 ? 'open' : 'calm' }; }, fx: (d, f) => { shout(d, -4, 18, 'EHEM', Math.min(ramp(f, 8, 12), 1 - ramp(f, 30, 36)), '#fff3d6'); } });
add('ask', 'Needs you', 'Has a question, if you have a moment', { pose: f => ({ ...breathe(f), ha: 9 * flip(f, 24, 6), arm: 1.0, eye: 'open' }), fx: (d, f) => bubble(d, -4, 8, 11, 11, (x, y) => word(d, x + 4, y + 3, '?', '#5b55a0'), 1) });
add('knock', 'Needs you', 'Knocks on the glass, and steps back', { len: 80, pose: f => { const n = [6, 14, 22].some(s => f >= s && f < s + 3) ? 1 : 0, b = bump(f, 28, 36, 66, 78); return { face: 0, arm: b > .4 ? .1 * (1 - b) : .92 + .12 * n, hy: 1 + n - b, sq: n, eye: f > 40 && f < 66 ? 'open' : 'calm', lx: f > 44 && f < 62 ? Math.round(flip(f, 9)) : 0, dx: 0 }; }, fx: (d, f) => { for (const s of [6, 14, 22]) { const k = f - s; if (k >= 0 && k < 5) for (const [i, j] of [[-6, -4], [-8, 0], [-6, 4], [-2, -6], [-2, 6]]) raw(d, 18 + i * (1 + k * .1), 43 + j * (1 + k * .1), WHITE); } } });
/* he has had them printed */
add('card', 'Needs you', 'Leaves his card', { len: 96, pose: f => { const k = bump(f, 6, 16, 74, 88); return { ...pose({ hx: -3, hy: 5, ha: -16, lean: -5 }, bump(f, 14, 22, 30, 40)), arm: 1.0 * k, face: f > 42 && f < 74 ? 0 : 1, eye: f > 18 && f < 34 ? 'shut' : f > 46 && f < 70 ? 'open' : 'calm', tail: wag(f, 50, 64) }; }, fx: (d, f, P) => { const k = Math.min(ramp(f, 8, 15), 1 - ramp(f, 76, 82)); if (k > 0) { const [x, y] = hand(P); grow(d, k, x, y, l => ITEMS.card(l, x - 4, y + 3)); } } });
add('party', 'Done', 'Raises a glass to you', { len: 72, once: 1, pose: f => { const k = bump(f, 4, 14, 52, 64), t = bump(f, 22, 26, 30, 36); return { arm: (1.05 + .22 * t) * k, hy: -2 * t, ha: 6 * t, face: f > 14 && f < 38 ? 0 : 1, eye: f > 40 && f < 54 ? 'shut' : k > .4 ? 'happy' : 'calm', tail: wag(f, 24, 48) }; }, fx: (d, f, P) => { const k = Math.min(ramp(f, 5, 12), 1 - ramp(f, 58, 66)); if (k > 0) { const [x, y] = hand(P); grow(d, k, x, y, l => glass(l, x - 3, y + 2, f)); } confetti(d, f, 6, 14, 24); confetti(d, f, 58, 12, 32); } });
const glass = (d, x, y, f = 0) => { x = Math.round(x); y = Math.round(y); part(d, l => { rect(l, x - 1, y - 10, 3, 6); rect(l, x, y - 4, 1, 3); rect(l, x - 1, y, 3, 1); }, ['#a9c8e8', '#dff0ff', WHITE], { tidy: false }); rect(d, x - 1, y - 8, 3, 4, '#ffd76a'); put(d, x - 1 + (f >> 2) % 3, y - 7 + (f >> 1) % 3, WHITE); };
ITEMS.glass = (d, x, y) => glass(d, x, y);
add('dance', 'Done', 'Dances a quiet two-step', { len: 64, pose: f => { const s = wave(f, 4 * 48 / 64), g = f % 16, r = f < 32; return { l1y: r ? -3 * bump(g, 0, 3, 4, 7) : 0, l2y: r ? 0 : -3 * bump(g, 0, 3, 4, 7), l1x: r ? -3 * bump(g, 1, 4, 10, 15) : 0, l2x: r ? 0 : 3 * bump(g, 1, 4, 10, 15), hx: Math.round(1.5 * Math.sin(TAU * f / 16)), by: g % 8 < 3 ? 1 : 0, arm: .95 + .1 * Math.sin(TAU * f / 16), face: f > 26 && f < 32 || f > 58 ? 0 : f < 32 ? 1 : -1, eye: 'happy', tail: g < 8 ? 1 : -1 }; }, fx: (d, f) => { for (const [x, o] of [[2, 0], [62, 32]]) { const k = (f + o) % 64; if (k < 36) art(d, x + 2 * Math.sin(k / 5), 24 - k / 2, ['.##', '.#.', '.#.', '##.', '##.'], { '#': o ? '#b496f5' : '#ffd166' }); } } });
/* he'd rather not make a fuss about it */
const medal = (d, x, y) => { part(d, l => poly(l, [[x - 2, y - 5], [x + 3, y - 5], [x + 1, y], [x, y]]), BLUE, { tidy: false }); part(d, l => ell(l, x + .5, y + 2.4, 2.6, 2.6), GOLD, { tidy: false }); };
add('proud', 'Done', 'Got a medal, and is a little embarrassed', { len: 96, pose: f => { const s = bump(f, 40, 48, 76, 88); return { hy: lerp(-3, 2, s), sq: s > .5 ? 0 : -1, lean: 4 * (1 - s), face: 1 - (f > 44 && f < 80 ? 2 : f > 41 && f < 84 ? 1 : 0), eye: f > 10 && f < 36 ? 'happy' : s > .5 ? 'shut' : 'calm', l1x: f > 52 && f < 76 ? Math.round(1.4 * Math.sin(f / 3)) : 0, l1y: s > .6 ? -1 : 0 }; }, neck: (d, f, P) => medal(d, 26 + P.hx * .3, 42 + P.by), fx: (d, f) => twinkle(d, f % 48, [[16, 40, 4]]) });
add('count', 'Something failed', 'Turns round and counts to three', { len: 112, pose: f => { const n = Math.floor((f - 18) / 18), g = (f - 18) % 18, c = f > 18 && f < 72; return { face: f < 6 || f > 90 ? 1 : f < 10 || f > 84 ? 0 : -1, hy: c ? 1 + bump(g, 0, 3, 6, 12) : -2 * bump(f, 74, 80, 88, 98), sq: f > 72 && f < 84 ? -1 : 0, eye: f > 12 && f < 84 ? 'shut' : f > 100 ? 'happy' : 'half', beak: c && g < 6 ? .4 : 0, tail: f > 96 ? wag(f, 96, 111) : 0 }; }, fx: (d, f) => { for (let i = 0; i < 3; i++) { const k = f - 18 - i * 18; if (k >= 0 && k < 17) bubble(d, 50, 8, 11, 11, (x, y) => word(d, x + 4, y + 3, '123'[i], '#5b55a0'), Math.min(1, (k + 1) / 4, (17 - k) / 4), -1); } } });
add('sorry', 'Something failed', 'Is terribly sorry', { len: 96, pose: f => { const k = bump(f, 4, 14, 80, 92), n = bump(f, 40, 46, 54, 62); return { ...pose({ hx: -4, hy: 7, ha: -22, lean: -5 }, k), hy: 7 * k + 3 * n, face: 1, arm: .8 * bump(f, 24, 32, 68, 78), eye: n > .3 || blink(f, 16) ? 'shut' : 'sad', tail: 0 }; }, fx: (d, f) => { const t = bump(f, 28, 34, 66, 74); if (t > .1) for (const o of [0, 16]) { const q = (f + o) % 32; if (q < 14) drop(d, 21, 37 + q * .9); } } });
add('dizzy', 'Something failed', 'Sees stars', { pose: f => ({ by: 6, hx: Math.round(2 * wave(f, 2)), hy: 4 + Math.round(wave(f, 4)), ha: 8 * wave(f, 2, .2), beak: .4, eye: 'x' }), fx: (d, f, P) => stars3(d, f, 29 + P.hx, 24 + P.hy) });
add('faint', 'Something failed', 'Faints, wing to his brow', { len: 80, once: 1, pose: f => { const a = bump(f, 2, 10, 14, 20), k = go(f, 18, 27), b = go(f, 64, 76), q = k * (1 - b); return { arm: 1.36 * a, ha: 12 * a, rot: 176 * DEG * q, dy: 2 * q - 8 * arc(ramp(f, 18, 27)) - 9 * arc(b), hy: 4 * q, hx: 1 * q, wing: .4 * q, l1y: -3 * bump(f, 38, 41, 42, 46), eye: f < 18 ? 'sad' : f < 66 ? 'x' : f < 74 ? 'wide' : 'calm', beak: .5 * q, noshadow: 0 }; }, fx: (d, f) => dust(d, f - 26, 38, 16) });
/* it rains on him only. He has an umbrella for that */
const cloudlet = (d, x, y) => part(d, l => { ell(l, x - 6, y, 5, 3.4); ell(l, x + 1, y - 2, 6, 4.4); ell(l, x + 8, y, 4.6, 3.2); rect(l, x - 8, y, 18, 3); }, ['#5d5967', '#8a8797', '#b9b6c6'], { tidy: false });
const brolly = (d, x, y, k = 1) => { const w = Math.round(17 * k); if (w < 4) return ITEMS.umbrella(d, x, y); line(d, x, y - 24, x, y, INK, 3); line(d, x + 1, y - 24, x + 1, y, WOOD[2]); part(d, l => { for (let i = -w; i <= w; i++) { const h = Math.round(9 * Math.sqrt(1 - (i / (w + 1)) ** 2)); rect(l, x + 1 + i, y - 24 - h, 1, h + (Math.abs(i % 9) < 5 ? 1 : 0)); } }, NAVY, { tidy: false }); line(d, x - Math.round(w * .3), y - 31, x - Math.round(w * .45), y - 25, NAVY[2]); line(d, x + 2 + Math.round(w * .3), y - 31, x + 2 + Math.round(w * .45), y - 25, NAVY[0]); rect(d, x, y - 36, 2, 2, INK); };
add('rain', 'Something failed', 'It rains on him alone', { len: 96, pose: f => { const k = go(f, 34, 42) * (1 - go(f, 84, 94)); return { hy: 3 * (1 - k), ha: f < 30 ? -6 : 0, arm: 1.12 * bump(f, 28, 36, 86, 95), eye: f < 30 ? 'half' : f > 50 && f < 80 ? 'happy' : 'calm', ly: 0 }; }, bg: (d, f) => { const k = Math.min(ramp(f, 0, 8), 1 - ramp(f, 86, 95)); grow(d, k, 32, 0, l => cloudlet(l, 30, -8)); }, fx: (d, f, P) => { const u = bump(f, 32, 42, 82, 92); if (f > 5 && f < 86) for (let i = 0; i < 9; i++) { const q = (f * 3 + i * 17) % 60, x = 20 + i * 3, y = -4 + q, top = u > .7 ? -2 : x < 36 ? 21 : 36; if (y < top) { raw(d, x, y, '#7cc7ff'); raw(d, x, y + 1, '#5b9bec'); } else if (y < top + 3) raw(d, x + (i % 2 ? 2 : -2), top - 2, '#d8f0ff'); } if (u > .05) { const [x, y] = hand(P); brolly(d, Math.round(x) + 4, Math.round(y) + 2, u); } } });

/* ---- asleep, awake, clicked, picked up ---- */
const LIE = { by: 6, hx: 1, hy: 3 };
const snore = (d, f, x, y, L = 160) => { for (const a of [0, 26]) { const k = (f + a) % 52; if (k < 40) art(d, x - k / 8 + Math.sin(k / 6) * 1.4, y - k / 3, k > 18 ? ['####', '..#.', '.#..', '####'] : ['###', '.#.', '###'], { '#': k > 32 ? '#8d8ab4' : '#cfc8ff' }, MIRROR); } };
add('sleep', 'Asleep', 'Sleeps with one eye on Gus', { len: 156, pose: f => { const q = Math.sin(TAU * f / 78) > .1 ? 1 : 0, p = f >= 96 && f < 124; return { ...LIE, hy: 3 + q, sq: q, eye: p ? 'calm' : 'shut', lx: p ? (f < 110 ? -1 : 0) : 0 }; }, fx: (d, f) => snore(d, f, 18, 24) });
add('float', 'Asleep', 'Drifts off, on his own puddle', { len: 144, intro: { len: 16, pose: f => pose({ by: 6, hy: 2 }, go(f, 6, 15)), bg: (d, f) => pool3(d, go(f, 0, 12), f) }, bg: (d, f) => pool3(d, 1, f), pose: f => { const b = Math.round(Math.sin(TAU * f / 72)); return { by: 7 + (b > 0 ? 1 : 0), dx: Math.round(2 * Math.sin(TAU * f / 144)), hx: 9, hy: 5, ha: 26, face: -1, eye: 'shut', wing: 0, noshadow: 1 }; }, fx: (d, f, P) => { const x = 38 + P.dx; rect(d, x - 14, 56, 27, 1, '#6cb6f2'); rect(d, x - 11, 57, 20, 1, '#2f62b8'); rect(d, x - 18 - (f >> 3) % 3, 56, 3, 1, '#d8f0ff'); rect(d, x + 16 + (f >> 3) % 3, 56, 3, 1, '#d8f0ff'); snore(d, f % 144, 30, 22); } });
const pool3 = (d, k, f = 0) => { if (k < .06) return; ell(d, 38, 56, 30 * k, 2.4 * Math.min(1, k * 1.4), '#2f62b8'); ell(d, 38, 55.7, 27 * k, 1.4 * k, '#6cb6f2'); };
/* he wears it for five minutes at most */
add('wake', 'Waking up', 'Is awake, he was only resting his eyes', { len: 56, once: 1, pose: f => { const k = 1 - go(f, 4, 10), j = f > 5 && f < 15 ? arc((f - 5) / 10) : 0; return { ...pose(LIE, k), dy: -5 * j, wing: .6 * j, face: f > 20 && f < 32 ? -1 : f > 17 && f < 35 ? 0 : 1, eye: f < 4 ? 'shut' : f < 30 ? 'wide' : f > 40 && f < 52 ? 'happy' : 'calm', tail: wag(f, 40, 54), hy: 3 * k - 2 * bump(f, 8, 12, 34, 42) }; } });
add('stretch', 'Waking up', 'Stretches one leg, then the wing over it', { len: 72, once: 1, pose: f => { const k = 1 - go(f, 2, 14), a = bump(f, 18, 28, 38, 46), b = bump(f, 46, 54, 58, 68); return { ...pose(LIE, k), l2x: 7 * a, l2y: -3 * a, wing: .16 * a + .95 * b, lean: -4 * a + 4 * b, hy: 3 * k + 2 * a - 3 * b, hx: -2 * a, ha: 10 * b, beak: .8 * b, eye: f < 12 || a > .4 || b > .3 ? 'shut' : 'calm' }; } });
add('hearts', 'You click', 'Blushes', { len: 56, once: 1, pose: f => { const k = bump(f, 2, 8, 40, 52); return { face: f > 4 && f < 46 ? 0 : 1, hy: 2 * k, arm: 1.1 * bump(f, 12, 20, 34, 44), eye: k > .5 ? (f % 24 < 14 ? 'happy' : 'shut') : 'calm', tail: wag(f, 8, 40) }; }, onHead: (d, X, f) => { if (f > 7 && f < 45) for (const x of [24, 33]) rect(d, x, 30, 2, 1, '#ff8fb0'); }, fx: (d, f) => hearts(d, f, 29, 16) });
add('kiss', 'You click', 'Bows over your pointer', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 14, 26, 36); return { ...pose({ ...reach(8, 42, -26), lean: -10 }, k), l1x: -4 * k, eye: k > .3 ? 'shut' : f > 34 ? 'happy' : 'calm', tail: wag(f, 34, 50) }; }, fx: (d, f) => { heart(d, 4, 34 - Math.max(0, f - 22) * .7, '#ff6b8a', f > 26 && f < 40); if (f < 18) for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) if (d[(34 + j + OY) * W + 2 + i + OX]?.startsWith?.('#ff6b')) d[(34 + j + OY) * W + 2 + i + OX] = null; } });
add('ruffle', 'You keep clicking', 'Straightens every feather again', { len: 72, once: 1, pose: f => { const k = bump(f, 0, 4, 18, 26), s = f % 4 < 2 ? 1 : -1, c = bump(f, 32, 38, 56, 64); return { hx: s * k + 5 * c, hy: 6 * c, ha: 22 * c + 6 * s * k, wing: .3 * k, tail: 2 * s * k, sq: -Math.round(k), face: f > 30 && f < 62 ? -1 : f > 27 && f < 66 ? 0 : 1, eye: k > .3 ? 'wide' : c > .3 ? 'shut' : 'half' }; }, fx: (d, f, P, o) => { for (let i = 0; i < 3; i++) plume(d, f - 4 - i * 4, 44 + i * 3, 30 + i % 2 * 4, 1, o); } });
/* ducks duck. If there is one thing he can do, it's this */
add('duck', 'You keep clicking', 'Ducks', { len: 72, once: 1, pose: f => { const k = bump(f, 2, 5, 34, 40), b = bump(f, 40, 44, 54, 60); return { by: 7 * k, hx: -2 * k, hy: 8 * k + (k > .9 ? 3 : 0) - 6 * b * 0, ha: -6 * k, sq: Math.round(2 * k), wing: 0, eye: f > 16 && f < 22 ? 'wide' : k > .3 ? 'shut' : f > 40 && f < 56 ? 'wide' : 'calm', lx: f > 44 && f < 50 ? -1 : f > 49 && f < 56 ? 1 : 0, l1y: 0, l2y: 0 }; }, fx: (d, f) => { const k = f - 5; if (k >= 0 && k < 6) for (const y of [16, 21, 26]) rect(d, 44 - k * 8 + (y % 3) * 3, y, 6, 1, '#cfc8ff'); } });
add('drag', 'You pick it up', 'Hangs there with dignity', { pose: f => ({ dy: -8, rot: 4 * DEG * wave(f, 1), wing: .1, l1x: wave(f, 2), l2x: -wave(f, 2), l1y: 3, l2y: 3, hy: -2, eye: f > 30 && f < 34 ? 'shut' : f < 24 ? 'open' : 'half', ly: f < 24 ? 1 : 0, tail: f % 8 < 4 ? 1 : 0, noshadow: 1 }) });
add('fall', 'You pick it up', 'Falls, and remembers his wings late', { pose: f => ({ dy: -8, rot: -12 * DEG, wing: f % 4 < 2 ? 1.05 : .5, l1y: 2, l2y: 3, l1x: 2, beak: .8, eye: 'wide', hy: -1, noshadow: 1 }) });
add('land', 'You pick it up', 'Lands, and looks if anybody saw', { len: 56, once: 1, pose: f => { const k = 1 - go(f, 12, 20); return { dy: f < 2 ? -4 : 0, by: 6 * k, hy: 6 * k, hx: -2 * k, wing: .5 * (1 - go(f, 2, 10)), eye: f < 12 ? 'x' : f < 40 ? 'wide' : 'calm', face: f > 22 && f < 36 ? -1 : f > 19 && f < 39 ? 0 : 1, tail: wag(f, 42, 54) }; }, fx: (d, f) => dust(d, f - 1, 38, 14) });
add('shaken', 'You pick it up', 'Is shaken, and very much stirred', { len: 24, pose: f => { const s = Math.sin(TAU * f / 6); return { dy: -8, rot: 14 * DEG * s, hx: -3 * s, ha: 14 * s, wing: .4 + .4 * Math.abs(s), l1x: 3 * s, l2x: 3 * s, l1y: 3, l2y: 3, tail: 2 * s, beak: .7, eye: 'x', noshadow: 1 }; } });
add('woozy', 'You pick it up', 'Walks it off, more or less', { len: 72, once: 1, pose: f => { const k = 1 - ramp(f, 44, 66), s = Math.sin(TAU * f / 24); return { lean: 7 * s * k, hx: 3 * s * k, hy: 2 * k, ha: 10 * Math.sin(TAU * f / 24 + 1) * k, l1x: 2 * s * k, l1y: Math.min(0, 2 * s * k), l2y: Math.min(0, -2 * s * k), beak: .3 * k, eye: f < 40 ? 'x' : f < 52 ? 'shut' : f < 58 ? 'open' : 'calm' }; }, fx: (d, f, P) => { if (f < 48) stars3(d, f, 29 + P.hx, 21 + P.hy); } });

const kick = (f, n = 8) => (1 - ((f % n) + n) % n / n) ** 2, sway = f => Math.sin(TAU * f / 32), tapping = f => (f % 16 > 7 && f % 16 < 12 ? arc((f % 16 - 7) / 5) : 0);
const TONES = ['#ffd166', '#a9e0ff', '#ff9db0', '#c3a6ff'];
const tones = (d, f, spots) => { for (const [at, x, y, dir, two, c] of spots) { const k = f - at; if (k >= 0 && k < 31) art(d, Math.round(x + dir * k * .32 + 1.8 * Math.sin(k / 4.5)), Math.round(y - k * .7), two ? ['.####', '.#..#', '.#..#', '##.##', '##.##'] : ['.##', '.#.', '.#.', '##.', '##.'], { '#': TONES[c] + (k > 28 ? '55' : k > 25 ? 'aa' : '') }); } };
const YOURS = 'While you type';

/* ---- getting around ---- */
/* he walks with his head up: it stays where it is for a moment and then catches up, as ducks do */
add('walk', 'Getting around', 'Strolls', { len: 48, speed: 1.2, pose: f => { const g = f % 8, t = g < 3 ? -1.4 * ease(g / 3) : -1.4 + 1.4 * (g - 3) / 5; return { ...step(f, 1.2, 16, 3), hx: t, by: f % 8 < 2 ? 1 : 0, lean: 1.5 * wave(f, 3), tail: f % 16 < 8 ? 0 : 1 }; } });
const DUSTS = (d, f, n = 12) => { for (const o of [0, n / 2]) { const k = (f + o) % n; if (k < 7) ell(d, 50 + k * 2.4, 54 - k * .4, 1.8 - k * .2, 1.8 - k * .2, DUSTY); } };
add('run', 'Getting around', 'Is in a hurry, head up all the same', { len: 48, speed: 2.8, pose: f => ({ ...step(f, 2.8, 6, 4), dy: f % 3 < 1 ? -1 : 0, hx: 1, hy: -2, lean: 5, wing: .16 + .08 * Math.sin(f * 2), tail: f % 6 < 3 ? 1 : -1, eye: f > 20 && f < 38 ? 'wide' : 'open', face: f > 22 && f < 36 ? -1 : f > 19 && f < 39 ? 0 : 1 }), fx: (d, f) => DUSTS(d, f) });
add('sneak', 'Getting around', 'Goes on tiptoe, so as not to disturb', { len: 48, speed: .6, pose: f => ({ ...step(f, .6, 24, 7), by: -1, hy: -2, hx: Math.round(1.5 * wave(f, 2)), wing: .14 + .05 * wave(f, 2), lean: 3, eye: f > 20 && f < 34 ? 'open' : 'calm', lx: f > 24 && f < 32 ? 1 : 0, arm: 0 }) });
add('jump', 'Getting around', 'Hops', { len: 32, once: 1, pose: f => { const j = f > 6 && f < 22 ? arc((f - 6) / 16) : 0; return { by: 3 * bump(f, 0, 4, 5, 7) + 3 * bump(f, 21, 23, 24, 30), hy: 2 * bump(f, 0, 4, 5, 8) - 2 * j, dy: -19 * j, lean: f < 14 ? 7 * j : -5 * j, wing: j ? .45 + .45 * Math.sin((f - 6) * 1.6) : 0, l1y: 3 * j, l2y: 3 * j, l1x: 2 * j, eye: j ? 'open' : 'calm', tail: wag(f, 24, 31) }; }, fx: (d, f) => dust(d, f - 22, 38, 10) });
/* ducks have small wings and beat them twice as fast as geese */
const FLY = f => { const s = Math.sin(TAU * f / 6); return { dy: -12 - Math.round(s), hx: -6, hy: 8, wing: .5 + .55 * s, l1x: 9, l2x: 12, l1y: -5, l2y: -5, noshadow: 1 }; };
add('fly', 'Getting around', 'Flies, very fast and a little worried', { len: 48, speed: 4.2, pose: f => ({ ...FLY(f), eye: f > 20 && f < 34 ? 'wide' : 'calm', lx: f > 20 && f < 34 ? 1 : 0, ly: f > 20 && f < 34 ? 1 : 0 }) });
add('glide', 'Getting around', 'Glides, and enjoys the quiet', { len: 48, speed: 3.2, pose: f => ({ ...FLY(0), dy: -12 + Math.round(wave(f, 1)), wing: .42 + .03 * wave(f, 2), rot: 2.5 * DEG * wave(f, 1), eye: 'happy' }) });
add('roof', 'Getting around', 'Sits up there and keeps watch', { len: 96, pose: f => ({ by: 6, ...breathe(f), face: f > 22 && f < 26 || f > 52 && f < 56 || f > 90 ? 0 : f > 25 && f < 53 ? -1 : 1, ly: 1, eye: blink(f, 12, 40, 70) ? 'shut' : 'open', tail: wag(f, 60, 70) }) });
add('peek', 'Getting around', 'Looks round the corner: is it convenient?', { len: 96, pose: f => { const k = bump(f, 8, 20, 70, 80), n = bump(f, 48, 52, 54, 60); return { hx: lerp(4, -8, k), hy: lerp(6, 2, k) + 3 * n, ha: 8 * k - 10 * n, lean: -4 * k, by: 1, eye: n > .3 || blink(f, 34) ? 'shut' : k > .5 ? 'open' : 'calm', lx: k > .8 ? Math.round(flip(f, 14)) : 0 }; } });
/* his mishap: the puddle was a puddle */
const STUCKIN = { rot: -96 * DEG, dy: 3, hx: 2, hy: -2, wing: 0, eye: 'x', noshadow: 1 };
add('dive', 'Getting around', 'Dives into it. It was three centimetres deep', { len: 120, once: 1, bg: (d, f) => pool3(d, go(f, 0, 6) * (1 - go(f, 104, 118)), f), pose: f => { const w = f > 24 && f < 62 ? Math.sin(f * .9) : 0; return { ...glide(f, [0, { dy: -14, rot: -50 * DEG, wing: .8, eye: 'happy', l1x: 8, l2x: 10, l1y: -4, l2y: -4, noshadow: 1 }], [10, STUCKIN], [62, STUCKIN], [74, { rot: 0, dy: -5, by: 4, eye: 'wide', wing: .5 }], [80, { by: 6, hy: 4, eye: 'x' }], [92, { by: 6, hy: 4, eye: 'x' }], [104, { hy: -1 }], [119, {}]), ...(f > 12 && f < 62 ? { l1x: 3 * w, l2x: -3 * w, l1y: 2 * w, l2y: -2 * w, eye: 'x' } : {}), tail: wag(f, 106, 118), face: f > 92 && f < 104 ? 0 : 1 }; }, fx: (d, f, P) => { splash(d, f - 10, 34, 9); splash(d, f - 12, 34, 7); if (f > 80 && f < 94) stars3(d, f, 29 + P.hx, 21 + P.hy); } });

/* ---- bringing things ---- */
add('carry', 'Bringing you things', 'Brings you something', { speed: 1.2, pose: f => ({ ...A.walk.pose(f), ha: 3 }), held: (d, f, P, o) => inBill(d, P, o?.item || 'gift', 1, 8) });
const LAY = { hx: -6, hy: 15, ha: -20, lean: -10 };
add('give', 'Bringing you things', 'Lays it down, and bows', { len: 64, once: 1, keep: 1, pose: f => { const k = bump(f, 4, 14, 20, 28), b = bump(f, 36, 42, 48, 58); return { ...pose(LAY, k), ...(b > 0 ? pose({ hx: -3, hy: 9, ha: -16, lean: -6 }, b) : {}), l1x: 3 * b, eye: b > .3 ? 'shut' : 'calm', tail: wag(f, 52, 63) }; }, held: (d, f, P, o) => { if (f < 17) inBill(d, P, o?.item || 'gift', 1, 8); }, fx: (d, f, P, o) => { if (f > 16) ITEMS[o?.item || 'gift'](d, 8, 55); } });
add('take', 'Bringing you things', 'Takes it, with a nod', { len: 40, once: 1, keep: 1, pose: f => { const n = bump(f, 0, 4, 5, 10), k = bump(f, 8, 18, 22, 34); return { ...pose(LAY, k), hy: 15 * k + 3 * n, eye: n > .3 ? 'shut' : 'calm', beak: f > 14 && f < 20 ? .6 : 0, tail: wag(f, 30, 39) }; }, held: (d, f, P, o) => { if (f > 19) inBill(d, P, o?.item || 'gift', 1, 8); }, fx: (d, f, P, o) => { if (f < 20) ITEMS[o?.item || 'gift'](d, 8, 55); } });
/* somebody will be missing that */
const penny = (d, x, y, k = 1) => { x = Math.round(x); y = Math.round(y); const w = Math.abs(k); if (w > .7) inked(d, x - 4, y - 8, COIN, COINS); else part(d, l => ell(l, x, y - 4, Math.max(.8, 3.4 * w), 3.6), GOLD); };
add('coin', 'Bringing you things', 'Finds a coin in the puddle, and holds it up', { len: 72, once: 1, keep: 1, bg: (d, f) => puddle(d, go(f, 0, 8) * (1 - go(f, 40, 56)), f), pose: f => ({ ...glide(f, [0, {}], [8, OVERIT], [15, DUNKED], [25, DUNKED], [34, { hy: -3, hx: -1, ha: 14, lean: 4 }], [48, { hy: -2, ha: 8 }], [60, { ...reach(8, 47, -26), lean: -8 }], [71, {}]), eye: f > 13 && f < 27 ? 'shut' : f > 34 && f < 50 ? 'happy' : 'open', tail: f > 14 && f < 26 ? 1.6 * Math.sin(f * 1.6) : wag(f, 36, 48) }), fx: (d, f, P) => { splash(d, f - 14); splash(d, f - 26); const [x, y] = tip(P); if (f > 25 && f < 60) { penny(d, x - 1, y + 5, 1); if (f > 34 && f < 48) star(d, x - 3, y - 2, f % 8 < 4 ? 2 : 1); } else if (f > 59) penny(d, 8, 55); } });

/* ---- eating ---- */
/* bill down, a bite, head up, and a dab with the wing: manners */
const dines = (id, name, item, crumbs, at0 = [8, 55]) => { add(id, 'Eating', name, { len: 88, once: 1, item, at: at0, back: 'gone', pose: f => { const n = Math.max(...[2, 18, 34].map(s => bump(f, s, s + 5, s + 6, s + 11))), w = bump(f, 54, 60, 72, 80), up = [12, 28, 44].reduce((q, s) => q + bump(f, s, s + 3, s + 5, s + 8), 0); return { ...pose({ ...reach(at0[0] + 2, at0[1] - 5, -34), lean: -8 }, n), hy: pose({ ...reach(at0[0] + 2, at0[1] - 5, -34) }, n).hy + (up > .3 && f % 4 < 2 ? 1 : 0), beak: n > .8 ? .5 : up > .3 && f % 4 < 2 ? .3 : 0, arm: 1.25 * w + (w > .9 ? .07 * Math.sin(f * 1.3) : 0), eye: up > .3 || w > .4 ? 'shut' : f > 78 ? 'happy' : 'calm', tail: wag(f, 76, 87) }; }, fx: (d, f, P) => { bitten(d, item, ...at0, f < 7 ? 1 : f < 23 ? .7 : f < 39 ? .4 : 0); for (const s of [7, 23, 39]) { const k = f - s; if (k >= 0 && k < 7) for (const i of [-1, 0, 1]) raw(d, at0[0] + i * (2 + k), 50 - 5 * arc(k / 7) + k * .6, crumbs); } const w = bump(f, 58, 61, 70, 74); if (w > .1) { const [x, y] = hand(P); grow(d, w, x, y, l => part(l, m => poly(m, [[x - 4, y - 4], [x + 3, y - 3], [x + 2, y + 3], [x - 3, y + 2]]), LINEN, { tidy: false })); } } }); };
dines('eat', 'Eats some bread, and dabs his bill', 'bread', '#e6b06a'); dines('eat-sandwich', 'Has a cucumber sandwich', 'sandwich', '#c9f2a8'); dines('eat-tart', 'Has a cherry tart', 'tart', '#d62f3f');
/* peas he throws and catches, one by one, because nobody is looking */
add('eat-peas', 'Eating', 'Catches his peas, if nobody is looking', { len: 96, once: 1, item: 'peas', at: [8, 55], back: 'gone', pose: f => { const g = f % 24, i = f / 24 | 0, n = f < 72 ? bump(g, 0, 4, 5, 9) : 0, u = f < 72 ? bump(g, 6, 11, 17, 21) : 0, z = bump(f, 74, 78, 90, 95); return { ...pose({ ...reach(10, 49, -34), lean: -7 }, n), ...(u > n ? { hx: 1 * u, hy: -2 * u, ha: 26 * u, lean: 4 * u } : {}), beak: g > 6 && g < 18 && f < 72 ? .7 : 0, face: f > 77 && f < 86 ? -1 : f > 74 && f < 90 ? 0 : 1, eye: u > .5 ? 'open' : f > 76 && f < 88 ? 'open' : f > 88 ? 'happy' : 'calm', ly: u > .5 ? -1 : 0, tail: wag(f, 86, 95) }; }, fx: (d, f, P) => { const i = Math.min(3, f / 24 | 0), g = f % 24, left = [1, .7, .35, 0][i] - (g > 6 && i < 3 ? .32 : 0); if (f < 92) sunk(d, 1 - go(f, 82, 91), 9, l => ITEMS.peas(l, 8, 55, Math.max(0, left))); if (f < 72 && g > 5 && g < 18) { const t = (g - 5) / 12, [x, y] = tip(P); pea(d, lerp(10, x + 1, t), lerp(46, y, t) - 26 * arc(t)); } } });
add('drink', 'Eating', 'Drinks from his puddle', { len: 72, once: 1, bg: (d, f) => puddle(d, go(f, 0, 8) * (1 - go(f, 54, 70)), f), pose: f => { const a = bump(f, 6, 12, 16, 22) + bump(f, 30, 36, 40, 46), b = bump(f, 20, 25, 28, 32) + bump(f, 44, 49, 54, 60); return { ...pose({ ...reach(PUD + 1, 54, -34), lean: -10 }, a), ...(b > .05 ? { hy: -2 * b, ha: 30 * b, lean: 4 * b } : {}), beak: a > .8 ? .25 : 0, eye: a + b > .5 ? 'shut' : 'calm', tail: wag(f, 60, 71) }; }, fx: (d, f) => { for (const s of [12, 36]) { const k = f - s; if (k > 0 && k < 8) for (const u of [-1, 1]) raw(d, PUD + u * (3 + k), 55, WHITE); } } });

/* ---- hungry ---- */
add('hungry', 'Hungry', 'Would not say no to a sandwich', { len: 96, pose: f => { const k = bump(f, 48, 54, 78, 86); return { ...breathe(f), face: k > .6 ? 0 : 1, hy: 1 + 2 * k, arm: 1 * bump(f, 6, 14, 40, 48), ha: f < 46 ? 6 : 0, eye: k > .5 ? 'sad' : f < 46 ? 'open' : 'calm' }; }, fx: (d, f) => { const k = Math.min(ramp(f, 2, 9), 1 - ramp(f, 86, 93)); bubble(d, -7, 2, 20, 13, (x, y) => ITEMS.sandwich(d, x + 9, y + 10), k); } });
add('tummy', 'Hungry', 'That was not his tummy. Goodness, no', { len: 64, pose: f => { const s = f > 6 && f < 20 ? Math.sin(f * 2.4) : 0, k = bump(f, 20, 26, 52, 60); return { sq: s > 0 ? 1 : 0, face: k > .6 ? -1 : k > .2 ? 0 : 1, hy: -2 * k, arm: .9 * bump(f, 2, 8, 50, 60), ly: k > .6 ? -1 : 1, eye: f > 8 && f < 22 ? 'wide' : k > .6 ? 'half' : 'calm', tail: k > .6 ? 1 : 0 }; }, fx: (d, f) => { for (const s of [6, 12, 17]) { const k = f - s; if (k >= 0 && k < 6) for (const [x, r] of [[16 - k, ['.#', '#.', '.#']], [60 + k, ['#.', '.#', '#.']]]) art(d, x, 42, r, { '#': '#cfc8ff' }); } } });
add('table', 'Hungry', 'Has laid the table, just in case', { len: 96, item: 'plate', at: [6, 55], bg: d => ITEMS.plate(d, 6, 55), pose: f => { const k = bump(f, 10, 20, 34, 42), w = bump(f, 58, 66, 82, 90); return { ...breathe(f), hx: -3 * k, hy: 7 * k, ha: -14 * k, lean: -4 * k, ly: 1, lx: w > .5 ? 0 : -1, face: w > .5 ? 0 : 1, eye: k > .6 ? 'sad' : w > .5 ? 'sad' : 'open' }; }, fx: (d, f) => { if (f > 12 && f < 36) star(d, 8, 51, f % 12 < 6 ? 1 : 0); } });
/* he shares what he doesn't have */
add('beg', 'Hungry', 'Passes the hat round', { len: 64, item: 'hat', at: [5, 55], bg: d => ITEMS.hat(d, 5, 55), pose: f => { const k = bump(f, 4, 12, 22, 30), n = bump(f, 40, 45, 50, 58); return { ...pose({ hx: -2, hy: 7, ha: -14, lean: -5 }, k), hy: 7 * k + 3 * n, face: f > 34 && f < 60 ? 0 : 1, eye: k > .4 || n > .4 ? 'shut' : f > 32 ? 'sad' : 'calm' }; }, fx: (d, f, P) => { } });
ITEMS.hat = (d, x, y) => { part(d, l => { rect(l, x - 7, y - 6, 15, 2); rect(l, x - 4, y - 4, 9, 5); }, ['#17142b', '#2b2747', '#474074'], { tidy: false }); rect(d, x - 5, y - 6, 11, 1, '#0c0a18'); rect(d, x - 4, y - 4, 9, 1, REDS[1]); };

/* ---- looking after him ---- */
add('over', 'Looking after him', 'Looks over the edge, twice, to be sure', { len: 192, about: 'Quiet hours: he only wants to know if all is well', pose: f => ({ level: 1, ...glide(f, [0, { sunk: 38 }], [12, { sunk: 38 }], [30, { sunk: 20, eye: 'open' }], [56, { sunk: 20, eye: 'open' }], [64, { sunk: 20, face: -1, eye: 'open' }], [88, { sunk: 20, face: -1, eye: 'open' }], [96, { sunk: 17, face: 0, eye: 'happy' }], [112, { sunk: 17, face: 0, eye: 'happy' }], [124, { sunk: 38, face: 1 }], [148, { sunk: 38, face: 1 }], [156, { sunk: 22, eye: 'wide' }], [170, { sunk: 22, eye: 'wide' }], [186, { sunk: 38 }], [192, { sunk: 38 }]) }) });
add('full', 'Looking after him', 'Could not possibly. Well, one more', { len: 96, pose: f => ({ by: 6, sq: -1 + (wave(f / 2, 2) > .2 ? 1 : 0), hy: 3, hx: 1, arm: .86 * bump(f, 6, 14, 44, 52), eye: f > 60 && f < 82 ? 'open' : 'happy', beak: f > 34 && f < 39 ? .5 : 0, face: f > 62 && f < 80 ? 0 : 1 }), fx: (d, f, P) => { if (f > 34 && f < 46) { const [x, y] = tip(P), k = f - 34; part(d, l => ell(l, x - 2 - k * .8, y - k * 1.2, 1.4 + k * .06, 1.4 + k * .06), ['#a9e0ff', '#dff0ff', WHITE], { tidy: false }); } } });
/* croquet, naturally. He knocks it through the hoop with his bill and applauds you for watching */
const HOOP = (d, x) => { part(d, l => { rect(l, x - 5, 45, 11, 1); rect(l, x - 5, 45, 1, 11); rect(l, x + 5, 45, 1, 11); }, [GREY[1], WHITE, WHITE], { tidy: false }); };
add('ball', 'Looking after him', 'Plays croquet, and lets you win', { len: 112, once: 1, item: 'ball', at: [14, 55], bg: (d, f) => sunk(d, Math.min(go(f, 0, 10), 1 - go(f, 98, 110)), 12, l => HOOP(l, -4)), pose: f => { const k = bump(f, 14, 24, 25, 28), h = bump(f, 26, 29, 32, 40), c = bump(f, 48, 54, 76, 84), r = bump(f, 84, 90, 96, 106); return { ...pose({ hx: 4, hy: 6, ha: -10, lean: 3 }, k), ...(h > .05 ? { ...pose({ ...reach(16, 49, -30), lean: -9 }, h) } : {}), arm: c > .1 ? (.95 + .14 * Math.sin(f * 1.6)) * c : 0, eye: c > .4 ? 'happy' : 'open', tail: wag(f, 50, 80), ly: 1, hy: h > .05 ? pose({ ...reach(16, 49, -30) }, h).hy : 6 * k + 0 * r }; }, fx: (d, f) => { const p = f < 29 ? [14, 0] : f < 48 ? [lerp(14, -12, go(f, 29, 50)), -f / 3] : f < 84 ? [-11, 0] : [lerp(-11, 14, go(f, 86, 108)), f / 3]; ITEMS.ball(d, p[0], 55, p[1]); if (f > 38) part(d, l => rect(l, -9, 45, 1, 11), [GREY[1], WHITE, WHITE], { tidy: false }); } });
add('grow', 'Looking after him', 'Grows a little, and hopes it is no trouble', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 18, 40, 52), s = f > 6 && f < 30 ? Math.sin(f * 2) : 0; return { sq: -2 * k, hy: -5 * k, wing: k * .5 + .1 * s, ha: 8 * k, face: f > 28 && f < 46 ? 0 : 1, eye: k > .4 ? (f < 28 ? 'wide' : 'happy') : 'open' }; }, fx: (d, f) => { for (let i = 0; i < 8; i++) { const k = (f - 6 - i * 3); if (k > 0 && k < 18) star(d, 38 + 26 * Math.cos(i * 2.4), 52 - k * 2.2, k > 5 && k < 12 ? 1 : 0); } confetti(d, f, 38, 12, 28); } });
add('quiet', 'Looking after him', 'Not a sound. You have his word', { len: 96, pose: f => ({ by: 6, hy: 2, ...breathe(f), arm: 1.24 * bump(f, 10, 18, 40, 50), face: f > 20 && f < 38 ? 0 : 1, eye: f > 20 && f < 38 ? 'open' : blink(f, 60, 80) ? 'shut' : 'calm' }) });

/* ---- music ---- */
add('tunes', 'Listening to music', 'Winds up his music box', { len: 64, item: 'musicbox', at: [2, 55], bg: (d, f) => { ITEMS.musicbox(d, 2, 55, TAU * f / 32); tones(d, f, [[0, -4, 44, -1, 0, 3], [20, 3, 44, 1, 1, 0], [34, -2, 44, -1, 1, 2]]); }, pose: f => { const s = Math.sin(TAU * f / 32); return { hx: Math.round(2.4 * s), hy: 2 + Math.round(Math.abs(s)), ha: 6 * s, lean: 3 * s, l1y: -2 * tapping(f), tail: f % 16 < 8 ? 0 : 1, eye: 'shut' }; } });
add('nod', 'Listening to music', 'Conducts, only a little', { len: 64, pose: f => { const s = f % 16 / 16, up = Math.abs(Math.sin(Math.PI * s)); return { arm: .8 + .42 * up, hy: Math.round(1.6 * kick(f)), hx: Math.round(1.2 * sway(f)), lean: 2 * sway(f), eye: f > 36 ? 'shut' : 'happy' }; }, fx: (d, f, P) => { const [x, y] = hand(P); line(d, x, y, x - 6, y - 5, INK, 2); line(d, x, y - 1, x - 6, y - 6, WHITE); }, bg: (d, f) => tones(d, f, [[0, 14, 20, -1, 0, 0], [32, 34, 18, 1, 1, 1]]) });

/* ---- while you type ---- */
const PEER = { ...reach(4, 38, 6), lean: -5 };
/* he looks, is seen, and apologises */
add('mind', YOURS, 'Reads along, if you do not mind', { len: 96, pose: (f, o = {}) => (o.gaze ? { eye: blink(f, 40) ? 'shut' : 'open' } : { ...glide(f, [0, {}], [14, PEER], [44, { ...PEER, hx: PEER.hx + 3 }], [60, { ...PEER, hx: PEER.hx + 3 }], [70, { hy: 3, ha: -8 }], [76, { hy: 3, ha: -8 }], [96, {}]), lx: f < 60 ? -1 + 1.6 * ramp(f, 14, 50) : 0, ly: f < 60 ? 1 : 0, eye: f > 64 && f < 80 ? 'shut' : blink(f, 30) ? 'shut' : 'open', tail: wag(f, 80, 92) }) });
add('well', YOURS, 'Very well put', { len: 40, once: 1, pose: f => { const c = bump(f, 6, 12, 28, 36); return { arm: (.95 + .14 * Math.sin(f * 1.6)) * c, hy: 2 * bump(f, 2, 6, 8, 14), face: f > 8 && f < 32 ? 0 : 1, eye: 'happy' }; } });
/* one key at a time, with the tip of his bill, and he reads it back */
ITEMS.typer = (d, x, y, f = -1) => { const t = f >= 0 ? Math.round(6 * ramp(f % 96, 0, 64)) : 0; part(d, l => rect(l, x - 4 - t + 3, y - 17, 9, 9), [PAPER, PAPER, WHITE], { tidy: false }); for (let i = 0; i < 3; i++) rect(d, x - t + 1, y - 15 + i * 2, [6, 5, Math.min(6, t)][i], 1, '#8f8bb8'); part(d, l => rect(l, x - 8 - t + 3, y - 10, 17, 2), GREY, { tidy: false }); part(d, l => poly(l, [[x - 6, y - 8], [x + 6, y - 8], [x + 9, y + .9], [x - 8, y + .9]]), PINE, { tidy: false }); for (const [i, j] of [[-5, -4], [-2, -4], [1, -4], [4, -4], [-4, -2], [-1, -2], [2, -2], [5, -2]]) rect(d, x + i, y + j, 2, 1, PAPER); };
const TYPED = [6, 16, 26, 38, 48, 58], keyAt = f => Math.max(...TYPED.map(s => bump(f, s - 4, s, s + 1, s + 5)));
add('types', YOURS, 'Types a copy, for his records', { len: 96, item: 'typer', at: [2, 55], high: 18, bg: (d, f) => ITEMS.typer(d, 2, 55, f), pose: f => { const k = keyAt(f), at0 = { ...reach(9, lerp(41, 49, k), -34), lean: -7 }; return { ...glide(f, [0, at0], [64, at0], [72, { hx: -4, hy: 5, ha: -4 }], [86, { hx: -4, hy: 5, ha: -4 }], [96, at0]), ly: f > 68 ? 0 : 1, lx: -1, eye: f > 74 && f < 88 ? 'happy' : k > .7 ? 'half' : 'open', tail: wag(f, 74, 86) }; }, fx: (d, f) => { if (f > 66 && f < 72) star(d, 10, 40, 1, WHITE); } });

/* ---- with the others ---- */
add('homage', 'With the others', 'Bows, as it should be done', { reward: 'tip', len: 60, once: 1, keep: 1, pose: f => { const k = bump(f, 6, 18, 42, 54); return { ...pose({ hx: -4, hy: 17, ha: -30, lean: -10, l1x: -5, wing: .3 }, k), eye: k > .4 ? 'shut' : 'calm' }; } });
add('dine', 'With the others', 'Eats at a table, with a napkin', { reward: 'tip', len: 46, once: 1, keep: 1, pose: f => { const k = bump(f, 0, 7, 11, 18), ch = f > 16 && f < 34 ? 1 : 0, c = ch * (f % 6 < 3 ? 1 : 0); return { hx: -4 * k, hy: 12 * k + c, ha: -10 * k, beak: bump(f, 3, 7, 9, 12) + .3 * c, arm: 1.25 * bump(f, 30, 34, 38, 44), eye: f < 5 ? 'open' : f < 14 ? 'calm' : f < 42 ? 'happy' : 'open' }; }, neck: (d, f, P) => part(d, l => poly(l, [[20 + P.hx * .4, 38 + P.hy * .5], [32 + P.hx * .4, 38 + P.hy * .5], [25 + P.hx * .3, 46]]), LINEN, { tidy: false }) });
add('sing', 'With the others', 'Hums along, in tune', { pose: f => { const k = .5 + .5 * wave(f, 4, -.2); return { hy: -2 - Math.round(k), hx: wave(f), ha: 8 + 4 * k, lean: 3 + 2 * wave(f), beak: .2 + .4 * k, arm: 1, eye: 'shut' }; } });
const sweat = (d, f, x, y) => { for (let i = 0; i < 3; i++) { const k = (f + i * 5) % 15; if (k < 10) drop(d, x + [4, 0, 8][i] + k * [.7, 0, 1][i], y - [2, 4, 0][i] - 5 * arc(k / 14)); } };
add('scared', 'With the others', 'Oh dear. Oh dear, oh dear', { pose: f => { const t = f % 4 < 2 ? 1 : 0; return { dx: t, hx: 3, hy: -2, lean: 5, arm: 1.2, tail: t, eye: 'wide', lx: -1, l1x: 1, l2x: 1 }; }, bg: (d, f, P) => sweat(d, f, 36 + P.hx, 22 + P.hy) });
add('flee', 'With the others', 'Runs, but lets the others go first', { len: 48, speed: 3, pose: f => { const back = f > 19 && f < 39 ? (f > 22 && f < 36 ? -1 : 0) : 1; return { ...step(f, 3, 6, 4), dy: f % 3 < 1 ? -1 : 0, hx: -2, hy: 0, lean: -4, face: back, wing: .55 + .35 * wave(f, 8), beak: .4, eye: 'wide' }; }, bg: (d, f, P) => sweat(d, f, 37 + P.hx, 22 + P.hy), fx: (d, f, P, o) => { DUSTS(d, f); plume(d, f - 6, 54, 34, 1, o); } });
const FLATOUT = { by: 6, hx: -7, hy: 19, wing: 0 };
add('ko', 'With the others', 'Is bowled over', { len: 72, once: 1, hold: 1, pose: f => { const t = ramp(f, 3, 21), k = go(f, 17, 22), b = arc(ramp(f, 21, 28)); return { ...pose(FLATOUT, k), rot: f < 21 ? -2 * TAU * ease(t) : 0, dy: -24 * arc(t) - 4 * b, sq: f > 20 && f < 24 ? 2 : 0, wing: f < 21 ? .9 * bump(f, 3, 7, 16, 21) : .35 * (1 - go(f, 21, 34)), beak: f < 24 ? .8 : 0, eye: f < 4 ? 'wide' : 'x' }; }, fx: (d, f, P, o) => { dust(d, f - 21, 36, 20); for (let i = 0; i < 4; i++) plume(d, f - 6 - i * 3, 34 + i * 5, 26 + i % 2 * 5, i % 2 ? 1 : -1, o); if (f > 26) stars3(d, f, 28 + P.hx, 21 + P.hy, 8 * ramp(f, 26, 34)); } });
add('getup', 'With the others', 'Gets up. No harm done, really', { len: 56, once: 1, pose: f => { const k = 1 - go(f, 14, 28), s = f > 28 && f < 36 ? Math.sin(f * 2) : 0; return { ...pose(FLATOUT, k), lean: 4 * s, wing: .3 * Math.abs(s), tail: 2 * s, arm: .95 * bump(f, 38, 42, 47, 54), face: f > 40 && f < 52 ? 0 : 1, eye: f < 8 ? 'x' : f < 16 ? 'shut' : f > 38 ? 'happy' : s ? 'shut' : 'open' }; }, fx: (d, f, P, o) => plume(d, f - 30, 44, 32, 1, o) });
add('leap', 'With the others', 'Jumps off the edge, eyes shut', { len: 28, once: 1, pose: f => { const c = bump(f, 0, 7, 8, 11), t = ramp(f, 9, 26), e = go(f, 18, 27); return { by: 4 * c, hy: 4 * c - e, lean: 12 * bump(f, 9, 13, 16, 25), dy: f > 9 ? -18 * arc(t * .62) + 9 * e : 0, rot: -14 * DEG * e, wing: f > 8 ? lerp(.3 + .7 * Math.abs(Math.sin(f)), 1.05, e) * go(f, 8, 12) : 0, l1x: 3 * t, l1y: 3 * t, l2y: 4 * t, eye: f < 5 ? 'open' : f < 20 ? 'shut' : 'wide', ly: f < 9 ? 1 : 0, noshadow: f > 10 ? 1 : 0 }; }, fx: (d, f) => dust(d, f - 10, 42, 10) });
add('cheer', 'With the others', 'Celebrates, within reason', { len: 48, pose: f => { const h = Math.abs(Math.sin(TAU * f / 24)), s = wave(f, 2); return { dy: -5 * h, by: h < .15 ? 2 : 0, arm: .95 + .16 * Math.sin(TAU * f / 6), lean: 2 * s, hx: Math.round(-1.5 * wave(f, 4)), l1y: 2 * h, l2y: 2 * h, tail: f % 6 < 3 ? 1 : -1, eye: f % 24 < 12 ? 'happy' : 'shut' }; }, fx: (d, f) => { confetti(d, f, 60, 4, 6); confetti(d, f, 14, 0, 28); } });
const rays = (d, k, x, y, c = '#ffe08a') => { if (k > .05) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = 27 + (i % 2 ? 4 : 0), u = [Math.cos(a), Math.sin(a) * .85]; line(d, x + u[0] * r, y + u[1] * r, x + u[0] * (r + 7 * k), y + u[1] * (r + 7 * k), c); } };
add('hero', 'With the others', 'Stands with the heroes', { len: 80, once: 1, pose: f => { const k = bump(f, 6, 16, 64, 76), c = bump(f, 0, 5, 6, 10); return { by: 3 * c, lean: 8 * k, hy: -4 * k + 2 * c, hx: 1 * k, arm: .92 * k, l2x: -4 * k, tail: k, eye: k > .5 ? 'open' : 'calm' }; }, bg: (d, f) => rays(d, bump(f, 14, 20, 58, 66), 37, 34), fx: (d, f) => twinkle(d, f, [[6, 12, 0], [64, 16, 16]]) });
add('takeoff', 'With the others', 'Takes off, straight up', { len: 32, once: 1, pose: f => { const c = bump(f, 0, 6, 8, 11), k = go(f, 9, 28), F = FLY(f + 4), s = Math.sin(TAU * f / 5); return { by: 4 * c, hy: lerp(4 * c, F.hy, k), hx: F.hx * k, dy: Math.round(F.dy * k), rot: 26 * DEG * bump(f, 9, 14, 18, 28), wing: f > 7 ? lerp(.5 + .55 * s, F.wing, go(f, 24, 31)) : 0, l1x: 9 * k, l2x: 12 * k, l1y: -5 * k, l2y: -5 * k, eye: f < 9 ? 'open' : f < 22 ? 'wide' : 'calm', noshadow: k > .5 ? 1 : 0 }; }, fx: (d, f, P, o) => { dust(d, f - 10, 40, 12); plume(d, f - 12, 46, 36, 1, o); } });
add('touchdown', 'With the others', 'Lands on his heels', { len: 44, once: 1, pose: f => { const k = 1 - go(f, 0, 14), F = FLY(f), s = Math.sin(TAU * f / 5), b = bump(f, 2, 7, 18, 28), q = bump(f, 13, 16, 20, 28); return { dy: Math.round(F.dy * k), hx: F.hx * k + 2 * b, hy: F.hy * k - b, lean: 16 * b, wing: lerp(.7 + .3 * s, F.wing, k > .8 ? 1 : 0) * (1 - go(f, 22, 30)), l1x: 9 * k - 7 * b, l2x: 12 * k - 8 * b, l1y: -5 * k, l2y: -5 * k, by: 2 * q, tail: wag(f, 32, 43), eye: f < 16 ? 'wide' : f < 28 ? 'shut' : 'calm', noshadow: k > .5 ? 1 : 0 }; }, fx: (d, f) => { dust(d, f - 13, 30, 12); dust(d, f - 18, 24, 10); } });
add('slip', 'With the others', 'Slips on the ice', { len: 100, once: 1, pose: f => { const a = bump(f, 0, 3, 22, 26), k = go(f, 24, 36), u = go(f, 72, 86), q = k * (1 - u); return { l1x: a * 7 * Math.sin(f * 1.5) - 8 * q, l2x: -a * 7 * Math.sin(f * 1.5) - 5 * q, l1y: a * Math.min(0, 3 * Math.cos(f * 1.5)), l2y: -a * Math.max(0, 3 * Math.cos(f * 1.5)), lean: a * 7 * Math.sin(f / 3), rot: 62 * DEG * q, dy: -15 * arc(ramp(f, 24, 38)) + q - 3 * arc(ramp(f, 38, 44)), hx: a * 3 * Math.sin(f / 2.4) + q, hy: 3 * a, wing: a * (.7 + .3 * wave(f, 8)) + .45 * q, far: a, beak: f < 40 ? .7 : 0, face: f > 86 && f < 96 ? 0 : 1, eye: f < 38 ? 'wide' : f < 66 ? 'x' : f < 74 ? 'shut' : f > 84 ? 'happy' : 'calm', tail: wag(f, 86, 98) }; }, fx: (d, f, P, o) => { dust(d, f - 37, 44, 12); if (f > 42 && f < 70) stars3(d, f, 48, 16, 8 * Math.min(ramp(f, 42, 48), 1 - ramp(f, 64, 70))); plume(d, f - 38, 58, 44, 1, o); if (f < 24) for (let i = 0; i < 3; i++) { const k = ((f + i * 4) % 12) / 12; rect(d, 44 + k * 12, 55 - 5 * arc(k), 1, 1, WHITE); } } });
/* his own instrument. The fiddle sits under his bill, the bow is in his wing */
const FID = (d, dx = 0, dy = 0) => { const x = 19 + dx, y = 37 + dy; part(d, l => { line(l, x - 5, y - 2, x - 13, y - 5, '#ffffff', 2); }, WOOD, { tidy: false }); rect(d, x - 15, y - 7, 2, 3, WOOD[0]); part(d, l => { ell(l, x + 2.4, y + .8, 4.6, 3.6); ell(l, x - 3, y - 1.2, 3.4, 2.8); }, ['#7a3514', '#b8571f', '#e98a42']); line(d, x + 4, y, x - 13, y - 6, '#f3ead0'); put(d, x + 1, y + 2, INK); put(d, x + 2, y - 1, INK); };
const bowIn = (d, P, s) => { const [x, y] = hand(P); line(d, x + 2, y + 5, x - 7, y - 11, INK, 3); line(d, x + 2, y + 5, x - 7, y - 11, WOOD[2]); line(d, x + 1, y + 5, x - 8, y - 11, WHITE); };
const fiddling = f => { const s = Math.sin(TAU * f / 16); return { arm: 1 + .1 * s, hx: -1 + Math.round(wave(f, 1)), hy: 3 + (f % 16 < 4 ? 1 : 0), ha: -6 + 3 * wave(f, 1), lean: 2.4 * wave(f, 1), l1y: -2 * tapping(f), eye: f % 64 > 34 ? 'shut' : 'happy' }; };
const played = { held: (d, f, P) => { FID(d, P.hx + 1, P.hy - 3); }, fx: (d, f, P) => bowIn(d, P) };
add('fiddle', 'Small moments', 'Plays the violin', { len: 64, keep: 1, pose: fiddling, ...played, bg: (d, f) => tones(d, f, [[0, -4, 26, -1, 0, 3], [22, 8, 16, -1, 1, 0], [34, -8, 34, 1, 0, 2]]) });
add('fiddle-wait', 'With the others', 'Waits with his violin', { len: 96, keep: 1, pose: f => ({ ...breathe(f), arm: .92, hx: -1, hy: 3, ha: -6, face: 1, lx: f > 20 && f < 48 ? 1 : f > 60 && f < 86 ? -1 : 0, eye: f % 48 > 44 ? 'shut' : 'open' }), ...played });

/* ---- Gus and him ---- */
/* there is a way to do this. First one bows */
add('bows', 'With the others', 'Good day, Gus', { len: 48, once: 1, keep: 1, pose: f => { const k = bump(f, 6, 16, 26, 36); return { ...pose({ hx: -4, hy: 12, ha: -22, lean: -8, l1x: -4 }, k), arm: .9 * bump(f, 2, 8, 34, 44), eye: k > .3 ? 'shut' : 'calm' }; } });
add('glove', 'With the others', 'Lays his glove down. He has thought about this', { len: 88, once: 1, keep: 1, pose: f => { const k = bump(f, 26, 38, 44, 54); return { ...pose({ ...reach(6, 47, -26), lean: -8 }, k), arm: 1 * bump(f, 2, 8, 12, 20), face: f > 66 && f < 80 ? 0 : 1, hy: k ? pose({ ...reach(6, 47, -26) }, k).hy : -2 * bump(f, 56, 62, 80, 87), eye: k > .8 ? 'shut' : 'open' }; }, held: (d, f, P) => { if (f > 9 && f < 41) inBill(d, P, 'glove', go(f, 9, 14), 5); }, fx: d => { }, bg: (d, f) => { if (f > 40) ITEMS.glove(d, 6, 55); } });
/* it has been eaten. Never mind, he has another */
add('spare', 'With the others', 'Has a second glove with him', { len: 80, once: 1, keep: 1, pose: f => ({ arm: 1 * bump(f, 34, 40, 66, 76), hy: 2 * bump(f, 18, 22, 26, 32), face: f > 8 && f < 26 ? 0 : 1, eye: f < 14 ? 'wide' : f < 32 ? 'half' : f > 48 && f < 60 ? 'shut' : 'calm' }), fx: (d, f, P) => { const k = Math.min(go(f, 38, 44), 1 - go(f, 68, 74)); if (k > .1) { const [x, y] = hand(P); grow(d, k, x, y, l => ITEMS.glove(l, x - 4, y + 3)); } } });
/* he waits. He has all day */
add('waits', 'With the others', 'Holds out his wing and waits', { len: 64, keep: 1, pose: f => ({ ...breathe(f), arm: .9 + .03 * wave(f, 4), lean: -2, hy: 0, l1y: f % 16 < 3 ? -1 : 0, eye: blink(f, 20, 52) ? 'shut' : 'half' }) });
add('tug', 'With the others', 'Has hold of the other end', { len: 32, keep: 1, pose: f => { const s = wave(f, 4 * 1.5), q = Math.sin(TAU * f / 8); return { ...reach(3 + 1.4 * q, 41, -8), lean: 6 + 3 * q, by: 1, l1x: -4, l2x: 3, tail: q > 0 ? 1 : -1, wing: .2 + .12 * q, eye: 'shut' }; }, held: (d, f, P) => { const [x, y] = tip(P); part(d, l => rect(l, x - 9, y - 1, 11, 4), ['#c98f4e', '#e6b06a', '#ffe0a8'], { tidy: false }); } });
/* his own half goes over, too. There is nothing you can do against that */
add('yours', 'With the others', 'Here, have mine as well', { len: 64, once: 1, keep: 1, pose: f => { const k = bump(f, 14, 26, 34, 44), n = bump(f, 48, 52, 55, 60); return { ...pose({ ...reach(6, 48, -26), lean: -8 }, k), eye: n > .4 ? 'shut' : f > 40 ? 'happy' : 'calm', tail: wag(f, 44, 62), hy: k ? pose({ ...reach(6, 48, -26) }, k).hy : 3 * n }; }, held: (d, f, P) => { if (f < 30) { const [x, y] = tip(P); part(d, l => rect(l, x - 4, y - 1, 6, 4), ['#c98f4e', '#e6b06a', '#ffe0a8'], { tidy: false }); } }, bg: (d, f) => { if (f > 29 && f < 58) part(d, l => rect(l, 3, 52, 6, 4), ['#c98f4e', '#e6b06a', '#ffe0a8'], { tidy: false }); } });
add('tuts', 'With the others', 'Tut, tut', { len: 48, once: 1, keep: 1, pose: f => { const s = f > 8 && f < 38 ? Math.sin(TAU * f / 10) : 0; return { hx: Math.round(1.6 * s), hy: 1, arm: 1.05 * bump(f, 2, 8, 38, 46), eye: f > 6 && f < 40 ? 'shut' : 'half' }; }, fx: (d, f) => shout(d, -6, 16, 'TUT TUT', Math.min(ramp(f, 6, 10), 1 - ramp(f, 34, 40)), '#fff3d6') });
/* he held it for Gus as well, and Gus walked over his foot */
add('after', 'With the others', 'After you', { len: 64, once: 1, keep: 1, pose: f => { const k = bump(f, 6, 16, 46, 58); return { ...pose({ hx: 3, hy: 8, ha: -14, lean: 4, l2x: 4 }, k), arm: .86 * k, eye: k > .5 ? 'shut' : 'calm', tail: k > .5 ? 1 : 0 }; } });

/* ---- in winter, and off ---- */
const flake = (d, x, y, n) => art(d, x - 2, y - 2, n ? ['#.#.#', '.###.', '#####', '.###.', '#.#.#'] : ['..#..', '.#.#.', '#.#.#', '.#.#.', '..#..'], { '#': '#dff5ff' });
add('flake', 'In winter', 'Studies a snowflake until it is gone', { len: 88, once: 1, pose: f => ({ arm: .92 * bump(f, 6, 16, 72, 82), hy: 2 * bump(f, 38, 46, 60, 66), hx: -1 * bump(f, 38, 46, 60, 66), ly: f < 34 ? -1 : 1, lx: -1, eye: f > 66 && f < 80 ? 'sad' : f > 40 && f < 58 ? 'happy' : 'open' }), fx: (d, f, P) => { const [x, y] = hand(P), k = ramp(f, 0, 36); if (f < 36) flake(d, lerp(2, x - 1, k) + 5 * Math.sin(f / 6) * (1 - k), lerp(-14, y - 4, k), f % 12 < 6); else if (f < 56) flake(d, x - 1, y - 4, 1); else if (f < 63) flake(d, x - 1, y - 4, 0); else if (f < 74) drop(d, x - 1, y + (f - 63) * 1.2); } });
/* it is lifesize, and it gets the scarf */
const SNOW = ['#b9c9e6', '#eaf2ff', '#ffffff'], SNOWDUCK = (d, x, k) => { sunk(d, k[0], 12, l => part(l, m => { blob(m, [[x - 9, 47], [x, 45], [x + 10, 42], [x + 8, 50], [x + 4, 55.9], [x - 6, 55.9]]); }, SNOW)); if (k[1] > .1) grow(d, k[1], x - 5, 46, l => part(l, m => ell(m, x - 5, 40, 5, 5), SNOW)); if (k[2] > .1) { rect(d, x - 6, 38, 1, 2, INK); part(d, l => rect(l, x - 14, 40, 5, 2), OR, { tidy: false }); part(d, l => { rect(l, x - 10, 44, 10, 2); rect(l, x - 3, 45, 2, 6); }, REDS, { tidy: false }); } };
add('snowduck', 'In winter', 'Builds a duck, and gives it his scarf', { len: 120, once: 1, keep: 1, pose: f => { const n = [8, 26, 44].reduce((q, s) => Math.max(q, bump(f, s, s + 5, s + 7, s + 13)), 0), b = bump(f, 74, 82, 90, 100); return { ...pose({ hx: -4, hy: 9, lean: -8, ha: -14 }, n), ...(b > .05 ? pose({ hx: -2, hy: 7, ha: -16, lean: -5 }, b) : {}), eye: b > .4 ? 'shut' : f > 62 && f < 74 ? 'happy' : 'calm', tail: wag(f, 60, 74) }; }, bg: (d, f) => { const g = 1 - ramp(f, 106, 119), t = layer(); SNOWDUCK(t, 0, [go(f, 12, 22), go(f, 30, 38), f > 49 ? 1 : 0]); lower(d, t, 30 * (1 - g)); } });
add('skate', 'In winter', 'Skates, one leg up', { len: 48, speed: 2.6, bg: (d, f) => { for (let i = 0; i < 4; i++) { const x = ((f * 2.6 + i * 31.2) % 124.8) - 20, n = Math.min(6, (x + 14) / 2, (84 - x) / 2); if (n > 1) rect(d, x, 57, n, 1, '#bfe6ff'); } }, pose: f => ({ lean: -8 + 2 * wave(f, 1), l2x: 9, l2y: -5 + Math.round(wave(f, 1)), l1x: -1, wing: .32 + .04 * wave(f, 2), hx: -2, hy: 1, tail: 1, eye: f < 30 ? 'happy' : 'shut' }) });
add('off', 'Switched off', 'Winds his watch, and goes to bed', { len: 72, once: 1, hold: 1, pose: f => { const w = bump(f, 0, 7, 20, 28), k = go(f, 34, 48); return { arm: .98 * w + (w > .9 ? .03 * Math.sin(f * 2) : 0), hy: 3 * w + LIE.hy * k + k, hx: LIE.hx * k, ha: -8 * w, by: 6 * k, beak: bump(f, 27, 30, 33, 37) * .7, eye: w > .4 ? 'open' : k > .3 || f > 27 ? 'shut' : 'calm', ly: 1 }; }, fx: (d, f, P) => { const k = Math.min(go(f, 3, 8), 1 - go(f, 20, 25)); if (k > .1) { const [x, y] = hand(P); grow(d, k, x, y, l => ITEMS.watch(l, x - 3, y + 6)); } } });
const EXTRA = { duckling, feather, coat };
const fpsOf = id => A[id].fps || FPS, ANIMS = Object.keys(A);
const inLen = id => (A[id]?.item ? PULL : 0) + (A[id]?.intro?.len || 0), outLen = id => (A[id]?.item && A[id].back !== 'gone' ? PULL : 0) + (A[id]?.outro?.len || 0);
const total = (id, cycles = 1, inHand) => inLen(id) + outLen(id) - (inHand && A[id].item ? PULL : 0) + A[id].len * cycles;
/* he looks where the pointer is, right round to his back. o: where, k: how much (player/gaze.js) */
const GAZE = (P, { k, x, y }) => { const s = clamp(-x * 2.6, -1, 1), up = clamp(-y, 0, 1), dn = clamp(y, 0, 1); P.face = lerp(P.face, s, k); P.ha = lerp(P.ha, s * Math.abs(s) * (20 * up - 20 * dn), k); P.hx = lerp(P.hx, (s > 0 ? -2 * dn - 1 : 2) * Math.abs(s), k); P.hy = lerp(P.hy, 3 * dn - 2 * up, k); P.lx = P.ly = 0; if (k > .5 && P.eye === 'calm') P.eye = 'open'; };
/* the pose at frame f of an animation: numbers from REST, plus a few words such as eye */
function poseAt(id, f, o = {}) {
  const a = A[id], L = a.len, n = o.cycles || 1, P = { ...REST }; if (o.undo) f = total(id, n, o.inHand) - 1 - f; let part = a, phase = 'loop', g = f, it = null, k = 1;
  P.o = o; if (a.item && o.inHand) f += PULL;
  const S = a.item ? PULL : 0, I = a.intro?.len || 0, E = a.outro?.len || 0, end = S + I + L * n;
  f = Math.max(0, f); if (f < S) { phase = 'in'; k = f / PULL; } else if (f < S + I) { part = a.intro; g = f - S; } else if (f < end) g = f - S - I; else if (f < end + E) { part = a.outro; g = f - end; } else if (S) { phase = 'out'; k = Math.max(0, 1 - (f - end - E + 1) / PULL); } else g = f - S - I - E;
  if (phase === 'loop') { g = part !== a ? g : a.once ? Math.min(g, L - 1) : ((g % L) + L) % L; Object.assign(P, part.pose(g, o)); if (part === a.outro && E && g < 5) { const q = { ...REST, ...a.pose((o.cut ?? L - 1) % L, o) }; for (const key in REST) P[key] = lerp(q[key], P[key], ease((g + 1) / 6)); } }
  else { const q = { ...REST, ...(phase === 'in' ? (a.intro || a).pose(0, o) : (a.outro || a).pose((a.outro || a).len - 1, o)) }, m = go(k, .55, 1); for (const key in REST) P[key] = lerp(REST[key], q[key], m); P.sit = q.sit; it = pull(a, k, P, m); }
  if (!P.eye) P.eye = phase === 'loop' && !a.once && (g % 48 === 30 || g % 48 === 31) ? 'shut' : 'calm';
  const T = end + E + S; if (a.stays && !o.loose) for (let [u, v] of a.stays) { if (u < 0) { u += T; v += T; } if (f > u && f < v) { const [p, q] = [u, v].map(t => poseAt(id, t, { ...o, undo: 0, inHand: 0, gaze: null, loose: 1 })); for (const key of ['hx', 'hy', 'ha', 'lean']) P[key] = lerp(p[key], q[key], ease((f - u) / (v - u))); } }
  if (P.track && o.lx !== undefined) { P.lx = o.lx; P.ly = o.ly; }
  if (o.gaze) GAZE(P, o.gaze);
  const before = phase === 'loop' ? { ...REST, ...part.pose(a.once || part !== a ? Math.max(0, g - 2) : (g - 2 + L) % L, o) } : P; P.vx = clamp((P.dx + (P.hx - before.hx) - before.dx) * .8, -4, 4); P.vy = clamp(((P.dy + P.hy) - (before.dy + before.hy)) * .6, -4, 4);   // loose ends are always a moment late
  P._ = { id, g, f, phase, it, k, part, age: f - S, left: total(id, n) - 1 - f }; return P;
}
const HANDED = ['mic', 'mic-wait', 'early', 'croon', 'micdrop', 'call', 'teach', 'crew', 'thanks', 'carry', 'give', 'take'];             // what is there stays there from one of these to the next
const sizeOf = (a, P, o) => o.coming !== undefined && !a.item && !o.item ? o.coming : a.item || a.intro || o.steady || a.keep ? 1 : Math.min(1, (P._.left + 1) / 6, (P._.age + 1) / 6);
/* His neck doesn't fold through his chest: while he turns, the head comes up, and goes down again on the other side */
const upright = P => { const u = ease(ramp(Math.abs(P.face), .3, .96)); if (u >= 1 || P.level) return; if (P.hy > 4) P.hy = 4 + (P.hy - 4) * u; if (P.hx > 7) P.hx = 7 + (P.hx - 7) * u; if (Math.abs(P.ha) > 24) P.ha = Math.sign(P.ha) * (24 + (Math.abs(P.ha) - 24) * u); globalThis.SEEN?.(P); };
/* Down behind the edge he stands on: all of him that much lower, what is under the edge out of sight, and his grip on it in front */
const peeping = (d, P, grip) => { const l = layer(), k = Math.round(P.sunk) * W, end = (56 + OY) * W; for (let i = 0; i + k < end; i++) if (d[i]) l[i + k] = d[i]; if (grip) still(() => grip(l)); return l; };
/* what of him is above the water */
const under = l => { for (let i = (56 + OY) * W; i < l.length; i++) l[i] = null; return l; };
function render(P, o = {}) {
  [TURN, GROWN, AWAY] = [1, 1, 0]; // nothing is left over from the picture before, or a book on the floor is a slice too
  LOOK = o; upright(P);
  const d = layer(), { g, phase, it, f } = P._, a = A[P._.id], q = P._.part, now = phase === 'loop', size = sizeOf(a, P, o), props = fn => { if (size >= 1) return fn(d); const t = layer(); fn(t); pieces(d, t, size); }; M = [1, 0, 0, 1, 0, 0];
  if (now && q.bg) props(l => q.bg(l, g, P, o)); const thing = l => still(() => { if (it && it.size !== 0) ITEMS[phase === 'out' && a.back || a.item](l, it.x, it.y); });
  const him = (l, w) => figure(l, P, { ...o, f, held: now && q.held ? l => still(() => q.held(l, g, P, o)) : it?.beak ? thing : null, onHead: now && q.onHead ? (l, X) => q.onHead(l, X, g, P, o) : null, wear: now && q.neck ? l => q.neck(l, g, P, o) : null, behind: it?.under ? thing : now && q.mid ? l => q.mid(l, g, P, o) : null }); const own = layer(); if (P.zoom < 1) grow(own, P.zoom, SHADE + P.dx, 43 + P.dy, him); else him(own); const pool = it?.pool || P.pool || 0; if (pool) puddle(d, pool, f, P.poolx ?? PUD); (pool ? under(own) : own).forEach((c, i) => { if (c) d[i] = c; }); if (pool > .9 && it) { splash(d, Math.round((it.k - .24) * PULL)); splash(d, Math.round((it.k - .46) * PULL)); } if (it && !it.under && !it.beak) it.size !== 0 && grow(d, it.size ?? 1, it.x, it.y, thing);
  if (now && q.fx) props(l => q.fx(l, g, P, o)); if (o.shadow !== false && !P.noshadow) shadow(d, SHADE + P.dx + (P.sx || 0), Math.max(5, WIDE + Math.min(0, P.dy) * .3), 1 + P.dy / 40);
  const all = now && q.post && !o.nopost ? q.post(d, g, P, o) : d; return P.sunk > .4 ? peeping(all, P, q.edge && now ? l => q.edge(l, g, P, o) : null) : all;
}
const around = (P, o) => { const { id, g, phase, it, part: q } = P._, a = A[id], under = layer(), over = layer(); if (phase === 'loop') { q.bg?.(under, g, P, o); q.fx?.(over, g, P, o); } else if (it && it.size !== 0) ITEMS[phase === 'out' && a.back || a.item](over, it.x, it.y); if (phase === 'loop' && q.post) { const p = { ...P }, was = render(p, { ...o, nopost: 1 }), now = q.post(was.slice(), g, p, o); now.forEach((c, i) => { if (c && c !== was[i]) over[i] = c; }); } return [under, over]; };
const draw = (id, f, o) => render(poseAt(id, f, o), o);
const paint = (canvas, d) => {
  const x = canvas.getContext('2d'), img = x.createImageData(W, H);
  for (let i = 0; i < d.length; i++) if (d[i]) { const c = d[i], j = i * 4; img.data[j] = parseInt(c.slice(1, 3), 16); img.data[j + 1] = parseInt(c.slice(3, 5), 16); img.data[j + 2] = parseInt(c.slice(5, 7), 16); img.data[j + 3] = c.length > 7 ? parseInt(c.slice(7, 9), 16) : 255; }
  x.putImageData(img, 0, 0);
};

/* ---- the living thing: plays animations and glides between them ---- */
class Mascot {
  constructor(canvas, opts = {}) {
    this.canvas = canvas; canvas.width = W; canvas.height = H; this.opts = opts; this.still = opts.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.onframe = null; this.id = 'idle'; this.t0 = performance.now(); this.last = -1; this.o = {}; this.end = null; this.blend = 0;
    const tick = now => { this.raf = requestAnimationFrame(tick); this.step(now); }; this.raf = requestAnimationFrame(tick);
  }
  /* Plays an animation. The promise resolves when it is over; a looping one runs `cycles` times (or on and on, with cycles: 0). */
  play(id, o = {}) {
    if (!A[id]) throw new Error('No animation called ' + id);
    this.end?.(false); this.from = this.pose; const p = this.pose?._;
    if (p && p.left > 5 && id !== this.id) this.rest = { l: around(this.pose, { ...this.opts, ...this.o }), n: 5 };   // what was around him shrinks away
    this.blend = this.pose ? 6 : 0; this.id = id; this.o = { cycles: 1, ...o }; this.forever = o.cycles === 0; if (this.forever) this.o.cycles = 1e6; this.t0 = performance.now(); this.last = -1;
    return new Promise(r => { this.end = ok => { this.end = null; r(ok); }; });
  }
  look(x, y) { this.lx = x; this.ly = y; }
  step(now) {
    let f = Math.floor((now - this.t0) / 1000 * fpsOf(this.id) * (this.opts.speed || 1)); if (f === this.last || f < 0) return; const n = f - this.last; this.last = f;
    const a = A[this.id], len = total(this.id, this.o.cycles, this.o.inHand);
    if (!this.forever && f >= len) { if (a.hold) f = len - 1; else { const end = this.end; if (end) { end(true); if (this.end || this.last === -1) return; } f = a.once ? len - 1 : f % len; } if (a.hold) this.end?.(true); }
    const o = { ...this.opts, ...this.o }; if (this.lx !== undefined) { o.lx = this.lx; o.ly = this.ly; }
    const P = poseAt(this.id, this.still ? (inLen(this.id) ? inLen(this.id) + 20 : a.once ? Math.min(20, a.len - 1) : 20) : f, o);
    if (this.blend > 0 && this.from && !this.still) { const t = ease(1 - this.blend / 7); for (const k in REST) { let v = this.from[k]; if (k === 'rot') v -= Math.round((v - P[k]) / TAU) * TAU; P[k] = lerp(v, P[k], t); } this.blend -= 1; }
    this.pose = P; const d = render(P, o);
    if (this.rest && !this.still) { const { l, n } = this.rest; pieces(d, l[0], n / 6, true); pieces(d, l[1], n / 6); if (--this.rest.n < 1) this.rest = null; }
    paint(this.canvas, d); this.onframe?.(n, f);
  }
  destroy() { cancelAnimationFrame(this.raf); }
}

/* ---- for the pack next to this file ---- */
/* One frame, easing out of the drawing before it: the pose glides, and what was around him shrinks away. */
const frame = (id, f, o = {}) => {
  const was = o.from, k = was?.P ? o.mix : 1; MIRROR = o.flip ?? o.dir > 0; ROOM = o.room;
  try {
    const P = poseAt(id, f, o); if (k < 1) { const e = ease(k); for (const key in REST) { let v = was.P[key]; if (key === 'rot') v -= Math.round((v - P[key]) / TAU) * TAU; P[key] = lerp(v, P[key], e); } }
    if (k < 1) { if (was.P.shades && !P.shades) P.shades = was.P.shades * (1 - k); if (was.P.birdshades && k < .6) P.birdshades = 1; const w = was.P.wig; if (w && !P.wig) P.wig = (d, X, front) => { const [u, v] = at(X(26), 20); grow(d, 1 - k, u, v, l => w(l, X, front)); }; }
    const last = was?.P?._.id, d = render(P, k < 1 && last !== id && !(HANDED.includes(last) && HANDED.includes(id)) ? { ...o, coming: k } : o); if (k < 1 && was.P._.left > 5 && was.P._.id !== id) { was.rest ??= around(was.P, was.o); pieces(d, was.rest[0], 1 - k, true); pieces(d, was.rest[1], 1 - k); }
    d.P = P; d.o = o; return d;
  } finally { MIRROR = false; ROOM = null; }
};
/* only the drawn part of what fn draws, or a picture of w x h whose bottom middle is (0, 0) */
const crop = fn => { const l = layer(); fn(l); let x0 = W, y0 = H, x1 = 0, y1 = 0; l.forEach((c, i) => { if (!c) return; const x = i % W, y = i / W | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); const px = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px.push(l[y * W + x]); return { w: Math.max(0, x1 - x0 + 1), h: Math.max(0, y1 - y0 + 1), px, x0, y0 }; };
const picture = (w, h, fn) => { const l = layer(); fn(l); const px = [], a = OX - (w >> 1), b = OY - h + 2; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px.push(x + a >= 0 ? l[(y + b) * W + x + a] : null); return { w, h, px }; };
/* ---- something in his mouth: held where one would hold it, not wherever it happens to end up ----
   Where that is, as parts of its width and height, for all that isn't held at the middle of its top. A third number turns it by that many quarters: a stick lies across, with the rest of it in front of him. */
for (const k in ITEMS) { const fn = ITEMS[k]; ITEMS[k] = Object.assign((d, x, y, ...a) => planted(x, y, (x, y) => fn(d, x, y, ...a)), fn); }
const HOLDS = { 'cobble mug': [.5, .35], radio: [.6, .3], umbrella: [.5, 1, -1], pinwheel: [.5, 1, -1], marsh: [.5, 1, -1], balloon: [.5, 1], bottle: [1, .5], usb: [1, .5], plug: [1, .5], paperplane: [1, .5], leaf: [1, .5], lily: [1, .7], cactus: [1, .75], plant: [1, .75], weight: [.5, .4], feather: [1, 0], camera: [.7, 0], level: [.7, 0] }, held = {};
/* what they call a thing of somebody else is 'whose what'; one that says itself where its grip is (player/twists.js) is held there */
/* kept for good, so it is drawn whole: also when he is just getting another one out, bit by bit, or turns his head */
const holdOf = id => (held[id + MIRROR + (id === 'feather' ? coat(LOOK) : '')] ??= (() => { const was = [TURN, GROWN, AWAY]; [TURN, GROWN, AWAY] = [1, 1, 0]; const pic = crop(l => ITEMS[id](l, 30, 50)), own = ITEMS[id].grip, [x, y, turn = 0] = HOLDS[id] || HOLDS[id.split(' ').pop()] || [.5, 0]; [TURN, GROWN, AWAY] = was; return own ? { ...pic, turn: 0, x: 30 + OX + own[0] - pic.x0, y: 50 + OY + own[1] - pic.y0 } : { ...pic, turn, x: Math.round(x * (pic.w - 1)), y: Math.round(y * (pic.h - 1)) }; })());
/* k 1: at x, y in his mouth. k 0: on the floor with its bottom middle at fx, fy. In between it is on its way */
const hold = (d, id, x, y, k = 1, fx = 0, fy = 55) => {
  if (!ITEMS[id]) return;
  const p = holdOf(id), gx = Math.round(lerp(fx - (p.w >> 1) + p.x, x, k)), gy = Math.round(Math.min(lerp(fy - p.h + 1 + p.y, y, k), 55 - (p.turn && k ? 0 : p.h - 1 - p.y))), a = p.turn * k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), r = p.w + p.h;
  for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) { const i = Math.round(u * c + v * s) + p.x, j = Math.round(v * c - u * s) + p.y, q = i >= 0 && j >= 0 && i < p.w && j < p.h && p.px[j * p.w + i]; if (q) rect(d, gx + u, gy + v, 1, 1, q); }
};
/* what a little one works on, to its left */
const task = (d, i, x, y, f) => { const n = i % 3; if (n === 0) { part(d, l => rect(l, x - 4, y, 7, 1), GREY, { tidy: false }); part(d, l => line(l, x - 4, y - 1, x - 6, y - 6, 1, 2), GREY, { tidy: false }); if (f % 12 < 7) put(d, x - 4, y - 4, '#8fd6ff'); } else if (n === 1) { part(d, l => { rect(l, x - 5, y - 1, 9, 2); }, ['#8b62e0'], { tidy: false }); rect(d, x - 4, y - 2, 3, 1, PAPER); rect(d, x, y - 2, 3, 1, PAPER); if (f % 24 < 5) line(d, x - 1, y - 2, x - 1 + (f % 24) - 2, y - 5, WHITE); } else { const u = x - 2 + Math.round(2 * Math.sin(f / 6)); part(d, l => { rect(l, u - 2, y - 4, 4, 4); line(l, u + 2, y, u + 4, y + 1); }, ['#a9e0ff'], { tidy: false }); } };
const infoOf = () => Object.fromEntries(ANIMS.map(k => [k, { name: A[k].name, group: A[k].group, once: !!A[k].once, ...(A[k].reward && { reward: A[k].reward }) }])), introOf = inLen, outroOf = outLen;
const kit = { as, turned: inFrame, REST, INK, WHITE, PAPER, layer, part, inked, ell, rect, line, blob, poly, still, lerp, ease, clamp, wave, ITEMS, frame, crop, picture, task, infoOf, introOf, outroOf, ...EXTRA };
/* only the things of frame f, each on its own drawing: for tools/shape.js, which looks for one that turns into another */
const things = (id, f, o = {}) => { const P = poseAt(id, f, o), { g, phase, it, part: q } = P._, a = A[id], alone = fn => { const l = layer(); still(() => fn(l)); return l; }; if (phase !== 'loop') return it && it.size !== 0 ? [alone(l => ITEMS[phase === 'out' && a.back || a.item](l, it.x, it.y))] : []; return ['bg', 'mid', 'held', 'fx'].filter(k => q[k]).map(k => alone(l => q[k](l, g, P, o))); };
const seams = id => { const a = A[id], S = a.item ? PULL : 0, I = S + (a.intro?.len || 0), E = I + a.len; return [S, I, E, E + (a.outro?.len || 0)]; };
const api = { id: ID, name: NAME, OUTFITS, SLOTS, COLOURS, CREW: [], fpsOf, A, ANIMS, ITEMS, W, H, OX, OY, FPS, FLOOR, PULL, total, draw, things, seams, layer, paint, Mascot, kit, tailor };
if (typeof module !== 'undefined') module.exports = api; else (root.PIXEL_MASCOTS ??= {})[ID] = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
