/* A small wall with a gap that is exactly his size. He throws it up brick by brick, a handful at a time, all of them out of
   himself, as he does with his small bricks. With his eyes shut he can't be told from it. */
import { INK, arc, hash, lerp, mix, picture, piece } from './draw.js';

const AT = [32, -30], // his hand, from his feet
  LOOP = 8,
  MS = 7000;
const brick = (t, x, y, w, c) => {
  t.rect(x, y, w, 5, c);
  t.rect(x, y, w, 1, mix(c, '#fff0cf', 0.35));
  t.rect(x, y + 4, w, 1, mix(c, INK, 0.25));
};
/* Every brick, row by row from the ground: { x, y, w, c }, dark for those at the back of the gap */
const BRICKS = [],
  GAP = [-18, 17]; // from where to where the bricks beside it don't go
for (let r = 0; r < 6; r++) {
  const y = -6 - r * 6,
    off = r % 2 ? 6 : 0,
    [a, b] = GAP;
  for (let k = -4; k < 4; k++) {
    let x0 = k * 12 + off,
      x1 = x0 + 11;
    if (r < 4 && x1 > a && x0 < b) {
      const d0 = Math.max(a + 1, x0),
        d1 = Math.min(b, x1);
      if (d1 - d0 > 1) BRICKS.push({ x: d0, y, w: d1 - d0, c: mix('#6b3f34', '#7c4a3c', hash(k * 5 + r)), dark: true });
      if (x0 >= a && x1 <= b) continue;
      if (x0 < a) x1 = a;
      else x0 = b + 1;
    }
    /* a sliver beside the gap belongs to the brick next to it */
    if (r < 4 && x0 > b && x0 - b < 6) x0 = b + 1;
    if (r < 4 && x1 < a && a - x1 < 6) x1 = a;
    if ((r === 5 && (k === -4 || k > 1)) || x0 < -42 || x1 > 44 || x1 - x0 < 4) continue;
    BRICKS.push({ x: x0, y, w: x1 - x0, c: mix('#c8603f', '#e08a68', hash(k * 7 + r * 3) * 0.7) });
  }
}
const lays = (p, l) => {
  for (const dark of [true, false])
    p.part(t => {
      for (const b of l) if (!!b.dark === dark) t.rect(b.x - 1, b.y - 1, b.w + 2, 7, dark ? '#5a3a34' : '#d8c4b4');
      for (const b of l) if (!!b.dark === dark) brick(t, b.x, b.y, b.w, b.c);
    });
};
const trowel = piece(p => {
  p.part(t => {
    t.poly([[-8, 0], [2, 0], [-1, 3], [-8, 3]], '#b8c0cc'); // prettier-ignore
    t.rect(-8, 0, 9, 1, '#eef2f8');
    t.rect(2, 0, 5, 2, '#a87044');
  });
}, 12);
const loose = BRICKS.map(b => piece(p => p.part(t => brick(t, -(b.w >> 1), -2, b.w, b.c)), 9));
const TROWEL = [30, -40];

/* He throws a handful each time his arm goes round. HANDFULS: the moments, in parts of the time it takes (wall in his drawings) */
export const HANDFULS = Array.from({ length: 14 }, (_, i) => 0.06 + i * 0.062);
const AIR = 0.055,
  EACH = Math.ceil(BRICKS.length / (HANDFULS.length - 1)),
  leaves = i => HANDFULS[Math.floor(i / EACH)] + (i % EACH) * 0.012;
const coming = ({ t, at }) => {
  const [x0, y0] = at || [-60, -20],
    there = BRICKS.filter((b, i) => t >= leaves(i) + AIR),
    n = (t - HANDFULS.at(-1)) / AIR;
  return {
    far:
      there.length || n > 0
        ? picture(p => {
            lays(p, there);
            if (n >= 1) trowel(p, ...TROWEL);
          })
        : null,
    near: picture(p => {
      BRICKS.forEach((b, i) => {
        const k = (t - leaves(i)) / AIR;
        if (k <= 0 || k >= 1) return;
        const x = b.x + (b.w >> 1);
        loose[i](p, lerp(x0, x, k), lerp(y0, b.y + 2, k) - 12 * arc(k), (1 - k) * -Math.PI * (i % 2 ? 2 : 1));
      });
      if (n > 0 && n < 1) trowel(p, lerp(x0, TROWEL[0], n), lerp(y0, TROWEL[1], n) - 14 * arc(n), (1 - n) * -Math.PI * 2);
    }),
  };
};

export const WALL = {
  ends: [43, 44],
  wall: 0,
  hop: 0,
  walks: true, // he goes in on his feet: the gap is open to the front
  side: -1,
  seats: [
    { x: 0, up: 0, own: true, dir: 1 },
    { x: 46, beside: true, dir: -1 },
    { x: -46, beside: true, dir: 1 },
  ],
  /* while he is in there, what is above him: the rest of it is him */
  hit: inside => [-43, -38, 44, inside ? -25 : 1],
  sound: 'thump',
  ms: { in: MS, out: 5000 },
  cues: {
    in: HANDFULS.map((a, i) => [(a + AIR) * MS, i === HANDFULS.length - 1 ? 'clink' : i % 2 ? 'knock' : 'thump']),
    out: HANDFULS.map((a, i) => [(1 - a - AIR) * 5000, i === HANDFULS.length - 1 ? 'clink' : 'knock']).reverse(),
  },
  loop: LOOP,
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far) => ({ at: [far - Math.sign(far) * AT[0], AT[1]] }),
  pic: s => {
    if (s.k) return coming(s);
    return {
      far: picture(p => {
        lays(p, BRICKS);
        trowel(p, ...TROWEL);
      }),
    };
  },
};
