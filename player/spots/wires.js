/* A nest of wires, every cable that was lying around. He pulls one after the other out from under the edge and throws it on the
   heap, until it is soft enough. When it has to go he eats it like spaghetti. The colours are the ones of the nodes. */
import { INK, arc, ease, hash, lerp, mix, picture, ramp, stick } from './draw.js';

const AT = [16, -16], // his mouth, from his feet, with his head up
  LOOP = 24,
  IN = 6400,
  OUT = 5600;
const COLOURS = ['#e2495b', '#ffc83d', '#6fbf5a', '#6cc4ec', '#b48cf0', '#ff8a35', '#f6a0d0'],
  EDGE = '#3a2c48';
/* When he throws and when he swallows, in parts of the time it takes. His own picture does it at the same moments (`nest` and
   `unnest` in his drawings) */
export const THROWS = [0.08, 0.21, 0.34, 0.47, 0.6, 0.73],
  FLIES = 0.07,
  SLURPS = [0.05, 0.2, 0.35, 0.5, 0.65, 0.8],
  SLURP = 0.13;
const N = THROWS.length;

const cable = (p, points, c, edge = EDGE) => {
  const low = points.map(([x, y]) => [Math.round(x), Math.min(-1, Math.round(y))]);
  p.part(t => {
    for (const [x, y] of low) t.rect(x, y, 2, 2, c);
    for (const [x, y] of low) t.put(x, y, mix(c, '#ffffff', 0.5));
  }, edge);
};
const bow = (r, y, deep, off, k) => {
  const l = [];
  for (let i = -r; i <= r; i += 0.6)
    l.push([i + off, y + Math.sqrt(1 - (i / r) ** 2) * deep - deep * 0.6 + Math.sin(i / 6 + k) * 1.1]);
  return l;
};
const ring = (x, y, r) => Array.from({ length: 64 }, (_, a) => [x + Math.cos(a / 10) * r, y + Math.sin(a / 10) * r * 0.7]);
/* the front ones, the lowest first, four for each throw */
const FRONT = Array.from({ length: 24 }, (_, k) => ({
  y: -3 - hash(k * 3) * 11,
  r: 30 + hash(k) * 8,
  deep: 3 + hash(k * 5) * 4,
  off: (hash(k * 7) - 0.5) * 8,
  c: COLOURS[k % 7],
  k,
}))
  .sort((a, b) => b.y - a.y)
  .map(q => ({ c: q.c, l: bow(q.r, q.y, q.deep, q.off, q.k) }));
const BACK = Array.from({ length: 12 }, (_, i) => {
  const k = i + 40;
  return {
    c: mix(COLOURS[k % 7], EDGE, 0.3),
    l: bow(29 + hash(k) * 6, -10 - (i / 12) * 7, -3 - hash(k * 5) * 2, (hash(k * 7) - 0.5) * 6, k),
  };
});
const RINGS = [
  [1, 3, -5, 6, COLOURS[0]],
  [3, -27, -8, 6, COLOURS[3]],
  [4, 26, -8, 7, COLOURS[1]],
];
/* the two ends that stick out: a plug and a socket */
const ends = p => {
  const reach = (x0, y0, x, y, high) =>
    Array.from({ length: 34 }, (_, k) => [lerp(x0, x, k / 33), lerp(y0, y, k / 33) - high * Math.sin((k / 33) * 3.14)]);
  cable(p, reach(26, -9, 40, -3, 5), COLOURS[4]);
  p.part(t => {
    t.rect(40, -5, 5, 4, '#f1e3c4');
    t.rect(40, -5, 5, 1, '#ffffff');
  });
  p.rect(46, -5, 2, 1, '#8b8794');
  p.rect(46, -3, 2, 1, '#8b8794');
  cable(p, reach(-27, -9, -41, -3, 7), COLOURS[2]);
  p.part(t => t.ell(-43, -3, 2.4, 2.4, COLOURS[2]));
};
/* the heap after n throws, drawn once */
const kept = {};
const heap = n =>
  (kept[n] ??= {
    far: picture(p => BACK.slice(0, n * 2).forEach(q => cable(p, q.l, q.c, mix(q.c, EDGE, 0.78)))),
    near: picture(p => {
      FRONT.slice(0, n * 4).forEach(q => cable(p, q.l, q.c, mix(q.c, EDGE, 0.78)));
      for (const [at, x, y, r, c] of RINGS) if (n > at) cable(p, ring(x, y, r), c);
      if (n === N) ends(p);
    }),
  });
const lay = (p, pic) => pic && stick(p, pic.px, pic.w, -pic.x, -pic.y);
/* what still runs through them: a spark in three of the upper ones, and a small light on the socket */
const sparks = (p, f) => {
  for (const [i, s] of [
    [15, 0],
    [19, 9],
    [22, 17],
  ]) {
    const { l } = FRONT[i],
      at = ((f + s) % LOOP) / LOOP;
    for (const [d, c] of [
      [0, '#ffffff'],
      [0.03, '#fff3b0'],
    ]) {
      const [x, y] = l[Math.floor(Math.max(0, at - d) * (l.length - 1))];
      p.rect(Math.round(x), Math.min(-1, Math.round(y)), 2, 1, c);
    }
  }
  p.rect(-44, -4, 2, 2, f % LOOP < LOOP / 2 ? '#e8ffd8' : '#3f8449');
};

const coming = ({ t, at }) => {
  const [x0, y0] = at || [-70, -16],
    side = Math.sign(x0),
    n = THROWS.filter(a => t >= a + FLIES).length;
  return {
    far: picture(p => lay(p, heap(n).far)),
    near: picture(p => {
      lay(p, heap(n).near);
      THROWS.forEach((a, i) => {
        const k = ramp(t, a, a + FLIES);
        if (!at || k <= 0 || k >= 1) return;
        const x = lerp(x0, side * 6, k),
          y = lerp(y0, -10, k) - 20 * arc(k),
          turn = k * 5 * -side;
        cable(p, Array.from({ length: 46 }, (_, j) => { const w = j / 9 + turn, r = 3 + j / 9; return [x + Math.cos(w) * r, y + Math.sin(w) * r * 0.8]; }), COLOURS[(i * 3) % 7]); // prettier-ignore
      });
    }),
  };
};
/* t: 0 to 1. He has the end of one in his mouth, it gets shorter, and the heap is that much lower */
const eaten = ({ t, at }) => {
  const [x0, y0] = at || [-70, -16],
    side = Math.sign(x0),
    n = N - SLURPS.filter(a => t >= a + SLURP * 0.4).length;
  return {
    far: picture(p => lay(p, heap(n).far)),
    near: picture(p => {
      lay(p, heap(n).near);
      SLURPS.forEach((a, i) => {
        const k = ramp(t, a, a + SLURP);
        if (!at || k <= 0 || k >= 1) return;
        const c = COLOURS[(i * 3) % 7],
          long = 1 - ease(ramp(k, 0.4, 1)),
          whip = 7 * Math.sin(k * 26) * ramp(k, 0.4, 0.7),
          to = [side * 20, -6],
          l = [];
        for (let j = 0; j <= 40; j++) {
          const v = (j / 40) * long;
          l.push([lerp(x0, to[0], v), lerp(y0, to[1], v) + 9 * arc(v) * (1 - 0.6 * ramp(k, 0.4, 1)) + whip * v]);
        }
        cable(p, l, c);
        const [x, y] = l.at(-1);
        if (k > 0.4) p.part(q => q.rect(Math.round(x) - 1, Math.round(Math.min(-4, y)) - 1, 4, 4, '#f1e3c4'), INK);
      });
    }),
  };
};

export const WIRES = {
  ends: [44, 44],
  wall: 14,
  hop: 30,
  seats: [
    { x: 0, up: 9, shared: -14 },
    { x: 21, up: 10 },
  ],
  hit: [-40, -18, 40, 1],
  sound: 'rustle',
  ms: { in: IN, out: OUT },
  cues: {
    in: THROWS.flatMap((a, i) => [
      [a * IN, i % 2 ? 'whoosh' : 'pop'],
      [(a + FLIES) * IN, 'rustle'],
    ]),
    out: SLURPS.map(a => [(a + SLURP * 0.4) * OUT, 'slurp']),
  },
  loop: LOOP,
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far) => ({ at: [far - Math.sign(far) * AT[0], AT[1]] }),
  pic: s => {
    if (s.k === 'in') return coming(s);
    if (s.k) return eaten({ ...s, t: 1 - s.t });
    return {
      far: heap(N).far,
      near: picture(p => {
        lay(p, heap(N).near);
        if (!s.low) sparks(p, s.f);
      }),
    };
  },
};
