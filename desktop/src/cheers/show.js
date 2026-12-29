/* What is the same for everybody: the show with all who are in the window, and the airship a raid comes with */
import { bounce, clamp, ease, lerp, luck, out, shine, upTo } from './stage.js';

const LAMPS = ['#ff6fae', '#ffd257', '#6ee0ff', '#9b7bff'];
const cloth = (s, x0, x1, t, ms) => {
  for (let x = Math.max(0, Math.floor(x0)); x < Math.min(s.w, x1); x++) {
    const f = Math.sin((x - (x0 <= 0 ? x1 : x0)) / (7 * ms) + Math.sin(t * 2) * 0.4),
      hem = Math.round(Math.sin(x / 9) * 2 * ms);
    s.rect(x, 0, 1, s.h - 6 * ms + hem, f > 0.55 ? '#e2455a' : f > -0.2 ? '#c32c48' : f > -0.7 ? '#9c1f3c' : '#741530');
    s.rect(x, s.h - 14 * ms + hem, 1, Math.max(1, 4 * ms), '#ffd257');
  }
};
const bulbs = (s, x, y, w, h, t, r) => {
  const step = r * 4,
    n = Math.max(2, Math.round(w / step)),
    m = Math.max(2, Math.round(h / step)),
    lit = i => ((i + Math.floor(t * 9)) % 3 ? '#fff6c8' : '#d9772f');
  for (let i = 0; i <= n; i++) {
    s.disc(x + (w * i) / n, y, r, lit(i));
    s.disc(x + (w * i) / n, y + h, r, lit(2 * n + m - i));
  }
  for (let i = 1; i < m; i++) {
    s.disc(x + w, y + (h * i) / m, r, lit(n + i));
    s.disc(x, y + (h * i) / m, r, lit(2 * (n + m) - i));
  }
};
/* a: { name, line, cast: [{ pack, dress }] } */
const showtime = (s, t, a) => {
  const { w, h } = s,
    ms = h / 270,
    LAST = SHOW.long,
    shut =
      t < 1.1
        ? bounce(upTo(0.1, 0.95, t))
        : t < 1.5
          ? 1
          : t < LAST - 2.2
            ? 1 - 0.88 * ease(upTo(1.5, 2.3, t))
            : t < LAST - 1.2
              ? 0.12 + 0.88 * ease(upTo(LAST - 2.2, LAST - 1.5, t))
              : 1 - ease(upTo(LAST - 1.1, LAST - 0.1, t)),
    open = t > 1.05 && t < LAST - 1.2,
    floor = h * 0.785,
    plays = t > 2.3;
  if (open) {
    for (let i = 0; i < 4; i++) s.rect(0, (h * i) / 4, w, h / 4 + 1, ['#241238', '#2a1542', '#32194d', '#3a1d58'][i]);
    if (t > 2)
      LAMPS.forEach((c, i) => {
        const x = w * (0.125 + i * 0.25),
          to = x + Math.sin(t * 1.9 + i * 1.6) * w * 0.23;
        for (let y = 0; y < floor; y++) {
          const k = y / floor,
            half = (4 + k * 30) * ms;
          s.rect(lerp(x, to, k) - half, y, half * 2, 1, c, 0.2);
        }
      });
    s.rect(0, floor, w, h, '#8a4f33');
    s.rect(0, floor, w, Math.max(1, 3 * ms), '#d18a55');
    for (let y = floor + 8 * ms; y < h; y += Math.max(4, 8 * ms)) s.rect(0, y, w, 1, '#6d3b26');
    /* the board with the name */
    const k = s.fits(a.name, w * 0.58, h * 0.32),
      wide = Math.max(s.wide(a.name, k) + 6 * k, w * 0.3),
      high = k * 14,
      r = Math.max(1, Math.round(3 * ms)),
      top = h * 0.075 + r,
      l = s.spread(a.name, w / 2, k),
      pause = Math.min(0.28, 1.2 / l.length);
    s.rect((w - wide) / 2, top, wide, high, '#180b28');
    bulbs(s, (w - wide) / 2, top, wide, high, t > 2.4 ? t : 0, r);
    l.forEach(({ g, x }, i) => {
      const at = 2.35 + i * pause;
      if (t < at) return;
      const lit = Math.floor(t * 4 + i) % 4 === 0;
      s.glyph(
        g,
        x + k / 2,
        lerp(-k * 14, top + k * 2, bounce(upTo(at, at + 0.5, t))),
        k,
        lit ? '#ffffff' : shine('#fff3b8', '#ffc93d'),
        '#d6336c',
        k > 2 ? 3 : k,
      );
    });
    const all = 2.35 + pause * l.length + 0.3,
      small = a.line ? s.fits(a.line, w * 0.78, Math.min(k * 5, h * 0.11), 3) : 0;
    /* whoever is in the window plays, the small ones in front */
    const cast = a.cast.slice(0, 5),
      n = cast.length,
      u = clamp(Math.round((h / 100) * (n > 3 ? 0.8 : 1)), 1, 4),
      span = w * 0.62;
    cast.forEach((c, i) => {
      const x = w / 2 + (n > 1 ? (i / (n - 1) - 0.5) * span : 0),
        near = i % 2 ? 0 : 1,
        hops = plays ? Math.abs(Math.sin(t * 6.3 + i)) * 2 * u : 0;
      s.pet(c, plays ? 'music' : 'ready', t * 1.1, x, floor + (h - floor) * (0.5 + near * 0.32) - hops, {
        s: u,
        dir: x < w / 2 - 1 ? 1 : -1,
      });
    });
    if (t > all) {
      under(s, a.line, w / 2, top + high + r + 5 * ms, small);
      for (const [d, x, e] of [[0, 0.1, 1.2], [0.1, 0.9, 1.2], [1.6, 0.25, 1], [1.7, 0.75, 1]]) s.confetti(t - all - d, w * x, h * 0.8, 60, Math.round(x * 90), e * ms); // prettier-ignore
    }
    /* the small ones who watch */
    const kids = a.cast.filter(c => c.pack.little && (c.pack.little.scale ?? 1) >= 1), // finer pixels than the rest would look wrong here
      many = kids.length ? Math.floor(w / (34 * Math.max(1, Math.round(ms)))) : 0;
    for (let i = 0; i < many; i++) {
      const up = out(upTo(1.6 + i * 0.05, 2.2 + i * 0.05, t));
      s.kid(kids[i % kids.length].pack, i, 'happy', t + i * 0.3, ((i + 0.5) * w) / many, h + (24 - up * 19 - Math.abs(Math.sin(t * 6.3 + i)) * 4 * plays) * Math.max(1, Math.round(ms)), {
        dir: i % 2 ? 1 : -1,
        s: Math.max(1, Math.round(ms)),
      }); // prettier-ignore
    }
  }
  if (shut <= 0) return;
  cloth(s, 0, (w / 2) * shut + 1, t, ms);
  cloth(s, w - (w / 2) * shut - 1, w, t, ms);
  const down = Math.min(1, shut * 4);
  for (let x = 0; x < w; x++) {
    const y = (12 + Math.abs(Math.sin((x / w) * Math.PI * 4)) * 10) * down * ms;
    s.rect(x, 0, 1, y, Math.sin(x / (6 * ms)) > 0.2 ? '#e2455a' : '#9c1f3c');
    s.rect(x, y, 1, Math.max(1, 3 * ms), '#ffd257');
  }
};
const under = (s, line, x, y, k) => line && s.text(line, x, y, { k, edge: '#180b28', thick: Math.max(1, k) });
export const SHOW = {
  draw: showtime,
  long: 9.4,
  sounds: [[0.1, 'slide'], [0.5, 'thump'], [1.5, 'drumroll'], [2.4, 'sting'], [3.7, 'tada'], [4.2, 'crowd'], [7.3, 'crowd'], [8.3, 'slide']], // prettier-ignore
};

/* ---- the airship: about 230 wide and 112 high at size 1, x and y are the middle of the balloon ---- */
export const SHIP = { w: 250, h: 116, mid: 38 };
export function airship(s, t, name, x, y, k = 1) {
  const rect = (a, b, w, h, c) => s.rect(x + a * k, y + b * k, Math.max(1, w * k), Math.max(1, h * k), c),
    curve = j => Math.sqrt(Math.max(0, 1 - (j / 35) ** 2));
  for (let j = -34 * k; j <= 34 * k; j++) {
    const r = j / k,
      w = curve(r) * 112;
    s.rect(x - (w + 2) * k, y + j, (w * 2 + 4) * k, 1, '#2b2433');
    s.rect(x - w * k, y + j, w * 2 * k, 1, r < -20 ? '#ff9fb8' : r < 2 ? '#f0567c' : r < 20 ? '#cf3560' : '#9c1f48');
    for (const q of [-84, -42, 0, 42, 84]) s.rect(x + (q * curve(r) - 2) * k, y + j, 4 * k, 1, r < 2 ? '#fff3b8' : '#e8b84a');
  }
  const size = s.fits(name, 176 * k, 36 * k);
  s.text(name, x, y - size * 5, { k: size, edge: '#5a1030', thick: size > 2 ? 3 : 2 });
  rect(-124, -26, 14, 52, '#2b2433');
  rect(-122, -24, 10, 48, '#ffb52e');
  for (const q of [-44, -15, 15, 44]) s.line(x + q * 1.1 * k, y + 32 * k, x + q * k, y + 52 * k, 1, '#2b2433');
  rect(-60, 50, 120, 26, '#2b2433');
  rect(-58, 52, 116, 22, '#a8683a');
  rect(-58, 52, 116, 4, '#c98f4e');
  for (let i = 0; i < 6; i++) {
    rect(-50 + i * 18, 59, 11, 9, '#2b2433');
    rect(-49 + i * 18, 60, 9, 7, '#ffe9a0');
  }
  const flat = Math.floor(t * 14) % 2;
  rect(-72, 60, 12, 4, '#2b2433');
  rect(-75, flat ? 46 : 57, 4, flat ? 32 : 10, '#d8d8ee');
}
/* a parachute; its lines meet at x, y */
const SILK = ['#ff5f8f', '#4b9bff', '#ffb52e', '#7bd06a', '#9b7bff'];
export function parachute(s, x, y, i, k = 1) {
  const c = SILK[i % SILK.length];
  for (let j = -13; j <= 13; j++) {
    const h = Math.round(Math.sqrt(1 - (j / 13.5) ** 2) * 11);
    s.rect(x + j * k, y - (12 + h) * k, k, h * k, Math.floor((j + 13) / 5.4) % 2 ? '#ffffff' : c);
    s.rect(x + j * k, y - (13 + h) * k, k, k, '#2b2433');
  }
  s.rect(x - 13 * k, y - 12 * k, 27 * k, k, '#2b2433');
  for (const d of [-12, 0, 12]) s.line(x + d * k, y - 11 * k, x, y, k, '#2b2433');
}
