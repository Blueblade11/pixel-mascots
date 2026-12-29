/* Lump's place: the windowsill, where the sun is, with a view of somebody else's birds. One window after the other, so it may be as
   wide as it likes; what Lump doesn't need any more lies about on it. */
import {
  B,
  FEET,
  HIGH,
  INK,
  L,
  R,
  T,
  WIDE,
  crown,
  full,
  hash,
  mix,
  mod,
  puff,
  rough,
  shadow,
  sheet,
  sky,
  tones,
} from './brushes.js';

/* a window: from its left post to the next one, and where they begin */
const LONG = 97,
  FIRST = 0,
  SILL = 86;
export const POLE = [146, 49]; // the bird table: its middle and its floor
const wood = '#efe6d6';

const bird = (p, x, y, c, belly) =>
  p.part(t => t.art(x, y, ['..cc.', '.ckcy', 'cccb.', '.cbb.'], { c, k: INK, b: belly, y: '#ffb23e' }), '#2f4a3c');
export { bird };
const pot = (p, x, y, c, leaf) => {
  const [a, b, d] = tones(c),
    [e, f, g] = tones(leaf);
  shadow(p, x, y, 16);
  p.part(t => {
    for (let i = 0; i < 9; i++) {
      const lean = i - 4,
        high = 13 - Math.abs(lean) * 1.4 + hash(i + x) * 3;
      for (let j = 0; j < high; j++) t.rect(x + lean * (0.7 + j * 0.09), y - 9 - j, 2, 1, i % 3 === 0 ? e : i % 3 === 1 ? f : g);
    }
  });
  p.part(t => {
    for (let j = 0; j < 9; j++) {
      const half = 6 - (j > 2 ? Math.floor((j - 1) / 3) : 0);
      t.rect(x - half, y - 9 + j, half * 2 + 1, 1, j === 3 ? a : b);
      t.rect(x - half, y - 9 + j, 2, 1, d);
      t.rect(x + half - 1, y - 9 + j, 2, 1, a);
    }
  });
};
/* the one that was in the way */
const fallen = (p, x, y, c, leaf) => {
  const [a, b, d] = tones(c),
    [e, f, g] = tones(leaf);
  shadow(p, x + 2, y, 26);
  p.part(t => {
    t.rect(x + 4, y - 3, 9, 3, '#5a3f34');
    t.rect(x + 6, y - 4, 4, 1, '#7a584a');
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 9 - (i % 3) * 2; j++) t.rect(x + 9 + j, y - 6 + i - j * (0.5 - i * 0.12), 1, 1, [e, f, g][i % 3]);
  });
  p.part(t => {
    for (let i = 0; i < 10; i++) {
      const half = 4 + Math.floor(i / 4);
      t.rect(x - 6 + i, y - 6 - half + 5, 1, half * 2 - 1, i === 7 ? a : b);
      t.rect(x - 6 + i, y - 6 - half + 5, 1, 2, d);
      t.rect(x - 6 + i, y - 7 + half + 3, 1, 1, a);
    }
  });
};

export function sill(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  /* a garden on a fine morning */
  sky(p, ['#6fb7e2', '#86c6ea', '#9ed4ef', '#b9e2f2', '#d5eff2'], 66);
  for (let k = 0, x = L + 16; x < R; k++, x += 66)
    for (let y = 14; y > T; y -= 34)
      puff(
        p,
        [[0, 0, 4], [6, -3, 5.4], [13, -1, 5], [19, 1, 3.4], [-5, 2, 3]].map(([a, b, r]) => [x + a + hash(k + y) * 20, y + b + hash(k) * 6, r]),
        ['#ffffff', '#f6fbff', '#dcedf8', '#bcd9ec'],
        y + 5 + hash(k) * 6,
      ); // prettier-ignore
  for (let x = L; x < R; x++) {
    const h = 62 - rough(x, 5, 40) * 12;
    p.rect(x, h, 1, 40, '#86bf86');
    p.rect(x, 66 - rough(x, 9, 26) * 9, 1, 40, '#6aac6c');
  }
  for (let k = 0, x = L - mod(L, 58) - 12; x < R + 20; k++, x += 58) {
    p.rect(x - 1, 52, 3, 24, '#7a5848');
    crown(p, x, 48 - hash(k) * 6, 12 + hash(k + 4) * 3, k % 2 ? '#4f9a5a' : '#63ab55', k + 2, 0.8);
  }
  /* a fence, a hedge that flowers */
  for (let x = L - mod(L, 7); x < R; x += 7) {
    p.rect(x, 64, 5, 16, '#f7f3ea');
    p.rect(x + 1, 63, 3, 1, '#f7f3ea');
    p.rect(x + 4, 65, 1, 15, '#cfcabc');
  }
  full(p, 69, 2, '#e3ddcf');
  for (let x = L; x < R; x++) {
    const h = 77 - rough(x, 13, 12) * 5;
    for (let y = h; y < SILL; y++) p.put(x, y, hash(x * 3 + y * 7) > 0.62 ? '#5fae5a' : y < h + 2 ? '#7cc46a' : '#458f50');
    if (hash(x * 1.7) > 0.86) p.rect(x, h + 1 + hash(x) * 5, 2, 2, ['#ff9fb6', '#ffffff', '#ffe27a'][x % 3 < 0 ? 0 : mod(x, 3)]);
  }
  /* the bird table */
  const [bx, by] = POLE;
  for (let s = Math.floor((L - bx) / (LONG * 2)); s <= Math.ceil((R - bx) / (LONG * 2)); s++) {
    const x = bx + s * LONG * 2;
    p.wood(x - 1, by + 3, 3, SILL - by, '#a87148');
    p.part(t => {
      t.rect(x - 11, by, 23, 2, '#c98a52');
      t.rect(x - 9, by - 11, 2, 11, '#a87148');
      t.rect(x + 8, by - 11, 2, 11, '#8a5a3a');
      for (let j = 0; j < 7; j++)
        t.rect(x - 1 - j * 2, by - 18 + j, j * 4 + 3, 1, j === 6 ? '#8f4436' : j % 2 ? '#c4604a' : '#d9785a');
    });
    p.rect(x - 5, by - 1, 10, 1, '#f0d28a');
  }
  /* the glass shines a little */
  for (let x = L; x < R; x++)
    for (let y = T; y < SILL; y++) {
      const u = mod(x + y, LONG);
      if ((u > 20 && u < 27) || (u > 30 && u < 33)) p.put(x, y, '#ffffff30');
    }
  /* posts and rails */
  const [a, , d] = tones(wood);
  const post = x => {
    p.rect(x - 4, T, 9, SILL - T, wood);
    p.rect(x - 4, T, 1, SILL - T, INK);
    p.rect(x + 5, T, 1, SILL - T, INK);
    p.rect(x - 3, T, 2, SILL - T, '#fffaf0');
    p.rect(x + 3, T, 2, SILL - T, mix(wood, a, 0.5));
    p.rect(x, T, 1, SILL - T, mix(wood, a, 0.35));
  };
  const rail = y => {
    full(p, y, 4, wood);
    full(p, y, 1, d);
    full(p, y + 3, 1, mix(wood, a, 0.5));
    full(p, y - 1, 1, INK);
    full(p, y + 4, 1, INK);
  };
  for (let y = 24; y > T; y -= 74) rail(y);
  for (let x = FIRST + Math.floor((L - FIRST) / LONG) * LONG; x < R + 6; x += LONG) post(x);
  /* the curtain of every window hangs to one side. Its lower edge has met somebody with claws */
  const CLOTH = tones('#d8606a');
  for (let x = FIRST + Math.floor((L - FIRST) / LONG) * LONG - LONG, k = 0; x < R + LONG; x += LONG, k++)
    for (const s of [-1, 1])
      p.part(t => {
        for (let i = 0; i < 15; i++) {
          const q = x + s * (3 + i),
            low = 74 - i * 1.1 - (i % 4 === 1 ? 7 + hash(i + k * 3) * 5 : 0) - (i % 4 === 2 ? 3 : 0);
          for (let y = T; y < low; y++) t.put(q, y, i % 5 === 0 ? CLOTH[0] : i % 5 === 2 ? CLOTH[2] : CLOTH[1]);
          for (let y = mod(6, 12) + Math.floor(T / 12) * 12; y < low - 3; y += 12)
            if (i % 5 === 1) t.rect(q, y + (i % 2) * 6, 1, 2, '#ffd9b0');
        }
      });
  /* the sill: warm, and wide enough for a cushion */
  full(p, SILL, B - SILL, '#f1e4cb');
  full(p, SILL, 1, INK);
  full(p, SILL + 1, 1, '#fffaf0');
  for (let y = SILL + 4; y < B; y += 5)
    for (let x = L; x < R; x++) if (hash(Math.floor(x / 9) + y * 3) > 0.45) p.put(x, y, '#dcc9a6');
  /* the light of the window lies on it */
  for (let y = SILL + 2; y < B; y++)
    for (let x = L; x < R; x++) {
      const u = mod(x - (y - SILL) * 1.2 - FIRST, LONG);
      if (u > 18 && u < LONG - 14 && Math.abs(u - LONG / 2) > 1.5) p.put(x, y, '#fff6c890');
    }
  /* what stands on it, and what doesn't any more */
  for (let s = Math.floor(L / WIDE) - 1; s <= Math.ceil(R / WIDE); s++) {
    const x = s * WIDE;
    pot(p, x + 24, 93, '#c4633f', '#5fa860');
    fallen(p, x + 166, 93, '#5f8fb0', '#6fb46a');
  }
  p.glow((L + R) / 2, FEET, (R - L) * 0.5, 26, '#ffe6a0', 0.22, 4);
  return p;
}
export { HIGH };
