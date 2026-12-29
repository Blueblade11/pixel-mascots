import {
  S,
  E,
  X,
  Y,
  dput,
  INK,
  W,
  H,
  CX,
  mk,
  put,
  get,
  cl,
  R,
  obj,
  ball,
  turn,
  deg,
  wall,
  lid,
  run,
  iced,
  slice,
  sprite,
  P,
  swirl,
  straw,
  candle,
  plate,
  shadow,
  poly,
  ink,
  rnd,
  free,
} from './bakery.js';
const C = {};
const PY = 68;
const spot = (d, x, y, rows, pal) => sprite(d, x - (rows[0].length - 1) / 2, y - (rows.length - 1) / 2, rows, pal);
const cherryS = (d, x, y) =>
  spot(d, x, y, ['...g.', '..g..', '.krk.', 'klrsk', 'krrsk', '.kkk.'], {
    g: '#5b7a33',
    k: R.berry[0],
    r: R.berry[3],
    l: '#ffe0dc',
    s: R.berry[2],
  });
const dropp = (d, x, y, r) => sprite(d, x - 3, y - 2, ['..kkk..', '.klmsk.', 'klwmsdk', 'kmmmsdk', '.ksddk.', '..kkk..'], P(r));
const pea = (d, x, y, r) => sprite(d, x - 2, y - 2, ['.kk.', 'kwmk', 'kmsk', '.kk.'], P(r));
/* round the rim, the ones at the back first */
const round = (cx, cy, rx, ry, n, off, f, cut) =>
  Array.from({ length: n }, (_, i) => (off + (i * 360) / n) % 360)
    .filter(a => !(cut && a > cut[0] - 4 && a < cut[1] + 4))
    .sort((a, b) => Math.sin(a * deg) - Math.sin(b * deg))
    .forEach((a, i) => f(Math.round(cx + Math.cos(a * deg) * rx), Math.round(cy + Math.sin(a * deg) * ry), a, i));

C.gus = d => {
  plate(d, 31, PY);
  const y = 42,
    rx = 26,
    ry = 9,
    h = 24,
    cut = [22, 112];
  shadow(d, CX + 2, PY, 28, 9);
  iced(
    d,
    CX,
    y,
    rx,
    ry,
    h,
    run(
      [
        [128, 9, 8],
        [146, 8, 4],
        [163, 8, 9],
        [8, 9, 6],
      ],
      4,
    ),
    R.sponge,
    R.cream,
    {
      cut,
      paint: (u, v, t, a) =>
        v > 11 && v < 15 ? [R.berry, t] : v >= 15 && v < 16.5 ? [R.cream, t] : ((a * 7 + v * 13) | 0) % 23 === 0 ? t - 1 : null,
    },
  );
  slice(d, CX, y, rx, ry, h, cut, (q, v, r, dk, x) => {
    const t = dk ? -1 : 0;
    if (v < 4) return R.cream[4 + t];
    if (v > 10 && v < 15) return R.cream[(v > 13 ? 3 : 4) + t];
    if (v >= 11 && v < 14) return R.berry[3];
    const n = (x * 5 + v * 3) % 11;
    return R.sponge[(n === 0 ? 2 : n === 4 ? 4 : 3) + t];
  });
  /* strawberries cut through, in the filling */
  for (const [x, k] of [
    [43, 0],
    [49, 0],
    [55, 0],
    [33, 1],
  ]) {
    const r = (x - CX) / (rx * Math.cos((k ? cut[1] : cut[0]) * deg)),
      yy = Math.round(y + r * ry * Math.sin((k ? cut[1] : cut[0]) * deg) + 12);
    sprite(d, x - 2, yy - 1, ['.sms.', 'smlms', 'smlms', '.sms.'], P(R.berry));
  }
  round(
    CX,
    y - 1,
    20,
    6.4,
    9,
    12,
    (x, yy, a) => {
      swirl(d, x, yy, R.cream);
    },
    cut,
  );
  for (const [x, yy] of [
    [22, 41],
    [31, 35],
    [45, 35],
    [56, 40],
  ])
    straw(d, x, yy);
  candle(d, 38, 41, R.blue, 11);
  /* what the thief left behind */
  for (const [x, yy] of [
    [47, 71],
    [50, 73],
    [53, 70],
    [44, 74],
  ]) {
    put(d, x, yy, R.sponge[3]);
    put(d, x + 1, yy, R.sponge[4]);
    put(d, x, yy + 1, R.sponge[2]);
  }
  spot(d, 55, 71, ['.......kkk', '.....kkllk', '...kkllwsk', '..klllwsk.', '.kllwssk..', '.kwwskk...', 'wkkkk.....'], P(R.white));
};

C.moby = d => {
  plate(d, 31, PY);
  const y = 43,
    rx = 25,
    ry = 8.5,
    h = 24;
  shadow(d, CX + 2, PY, 28, 9);
  const rows = [R.sea, R.sea, R.blue, R.blue, R.blue],
    sh = [1, 0, 1, 0, -1];
  wall(d, CX, y, rx, ry, h, R.blue, {
    paint: (u, v, t, a) => {
      /* frills like waves, one row over the next */ const n = 5,
        q = h / n;
      let i = Math.min(n - 1, (v / q) | 0);
      const off = (i % 2) * 9;
      const w = Math.abs(((a + off) % 18) / 18 - 0.5) * 2;
      const edge = q - 1.5 + w * -1.8;
      const vv = v - i * q;
      if (vv > edge + 1.2 && i < n - 1) i++;
      const e = vv > edge && vv <= edge + 1.2;
      const g = vv < 1.4 && i > 0;
      return [rows[i], cl(t + sh[i] + (e ? 1.4 : g ? -1.4 : 0), 1, 5)];
    },
  });
  lid(d, CX, y, rx, ry, R.sea, {
    base: 3,
    paint: (a, b, x, yy) => {
      const r = Math.hypot(a, b);
      const w = Math.sin(r * 15 + a * 2);
      return r < 0.8 && w > 0.75 ? 5 : r < 0.8 && w > 0.4 ? 4 : null;
    },
  });
  /* foam round the edge */
  const foam = (x, yy, a, i) => ball(d, x, yy, i % 3 === 1 ? 3.6 : 3, R.cream, { ry: i % 3 === 1 ? 3.1 : 2.6 });
  round(CX, y, 24, 7.6, 19, 4, (x, yy, a, i) => (a > 180 ? foam(x, yy, a, i) : 0));
  /* his tail, going under */
  const tail = (x, yy) => {
    const v = yy - 10;
    if (v < 0 || yy > 43) return false;
    const c = CX + Math.sin((yy - 43) / 12) * -1.5;
    const st = 2.6 + Math.pow(cl((yy - 23) / 20, 0, 1), 1.5) * 5;
    if (yy >= 22) return Math.abs(x - c) <= st;
    return false;
  };
  const fl = s =>
    poly([
      [CX, 24],
      [CX + s * 4, 17],
      [CX + s * 10, 11],
      [CX + s * 17, 9],
      [CX + s * 20.5, 10.5],
      [CX + s * 18, 16],
      [CX + s * 13, 21],
      [CX + s * 6, 25],
      [CX, 27],
    ]);
  const a1 = fl(-1),
    a2 = fl(1);
  const all = (x, y) => tail(x, y) || a1(x + 0.5, y + 0.5) || a2(x + 0.5, y + 0.5);
  obj(
    d,
    all,
    (x, yy) => {
      if (yy < 27) {
        const s = x < CX ? -1 : 1;
        if (!all(x, yy - E) || !all(x - E, yy)) return 4.6;
        if (!all(x, yy + E) || !all(x, yy + 2 * E) || !all(x + E, yy)) return 1;
        return s < 0 ? 3 : 2.4;
      }
      const u = (x - CX) / 6;
      return u < -0.45 ? 4 : u < 0.15 ? 3 : u < 0.6 ? 2 : 1;
    },
    R.blue,
  );
  for (const [x, yy] of [
    [28, 14],
    [25, 13],
    [33, 20],
    [36, 30],
    [36, 31],
  ])
    put(d, x, yy, R.blue[5]);
  /* where it goes in */
  for (const [x, yy, r] of [
    [29, 42, 3],
    [47, 42, 3],
    [33, 45, 3.4],
    [43, 45, 3.4],
    [38, 46, 3.6],
  ])
    ball(d, x, yy, r, R.cream, { ry: r * 0.85 });
  round(CX, y, 24, 7.6, 19, 4, (x, yy, a, i) => (a <= 180 ? foam(x, yy, a, i) : 0));
  spot(d, 18, 63, ['..l..', '.lmk.', 'lmmmk', '.mmk.', 'm.k.m'], P(R.yuzu));
  spot(d, 56, 66, ['.kkk.', 'klmsk', 'klsmk', '.kkk.'], P(R.salmon));
  candle(d, 56, 45, R.yuzu, 8);
  candle(d, 20, 45, R.yuzu, 8);
};

C.cobble = d => {
  plate(d, 31, PY);
  shadow(d, CX + 2, PY, 30, 9);
  const top = 30,
    base = PY,
    n = base - top;
  const rad = t => 8 + Math.pow(t, 1.55) * 19;
  const at = (x, y) => {
    for (let v = n; v >= 0; v -= 0.5) {
      const q = rad(v / n),
        u = (x - CX) / q;
      if (u * u <= 1 && Math.abs(top + v + q * 0.31 * Math.sqrt(1 - u * u) - y) <= 0.6) return [u, v / n];
    }
    return null;
  };
  const memo = {};
  const A = (x, y) => {
    const k = x + '_' + y;
    return k in memo ? memo[k] : (memo[k] = at(x, y));
  };
  const an = u => Math.acos(cl(u, -1, 1)) / deg;
  const st = [
    [94, 9, 15, 1.04, 0],
    [52, 9, 8, 0.52, 1],
    [136, 10, 9, 0.68, 2],
  ];
  const lava = (a, v) =>
    st.some(([p, w1, w2, l, s]) => {
      const w = w1 + (w2 - w1) * v * 1.0;
      const c = p + Math.sin(v * 7 + s * 2) * 5;
      const e = v > l - 0.1 ? Math.sqrt(cl((l - v) / 0.1, 0, 1)) : 1;
      return v < l && Math.abs(a - c) < w * e + (v < 0.16 ? 18 * (1 - v / 0.16) + 4 : 0);
    });
  obj(
    d,
    (x, y) => !!A(x, y),
    (x, y) => {
      const [u, v] = A(x, y),
        a = an(u);
      if (lava(a, v)) {
        const i = lava(a + 5, v),
          j = lava(a - 5, v),
          b = lava(a, v + 0.05);
        if (!b) return R.lava[2];
        if (!i) return R.lava[4];
        if (!j) return R.lava[2];
        return lava(a + 11, v) && lava(a - 9, v) ? R.lava[5] : R.lava[i && !lava(a + 9, v) ? 4 : 3];
      }
      if (lava(a - 7, v) || lava(a + 7, v)) return R.lava[1];
      /* broken chocolate: facets */ const fa = Math.floor((a + v * 22) / 15),
        fv = Math.floor(v * 6.5 + (fa % 2) * 0.5);
      const f = (((fa * 7 + fv * 13) % 5) + 5) % 5;
      const ex = ((a + v * 22) / 15) % 1,
        ev = (v * 6.5 + (fa % 2) * 0.5) % 1;
      let t = turn(u) + [-0.7, 0, 0.5, -0.3, 0.2][f];
      if (ev < 0.2 && ex < 0.75) t += 1;
      if (ex > 0.86 || ev > 0.88) t -= 1.3;
      return cl(t, 1, 4);
    },
    R.rock,
  );
  /* and it runs on over the plate */
  const pool = (x, y) => ((x - 37) / 13) ** 2 + ((y - 74) / 4.4) ** 2 <= 1 || ((x - 28) / 5) ** 2 + ((y - 76) / 2.4) ** 2 <= 1;
  obj(
    d,
    (x, y) => pool(x, y) && y > 71,
    (x, y) =>
      !pool(x, y + E) || !pool(x + E, y)
        ? 1
        : !pool(x, y + 2 * E)
          ? 2
          : !pool(x - 2, y)
            ? 3
            : Math.abs(x - 36) < 6 && y < 75
              ? 5
              : Math.abs(x - 36) < 9 && y < 76
                ? 4
                : 3,
    R.lava,
    { line: 0 },
  );
  /* the crater */
  spot(
    d,
    CX,
    top,
    ['...kkkkkkkk...', '.kksssssssskk.', 'kmsrooooooorsmk', 'kmmoyywwyyommk.', '.klmmoooommlk..', '..kkkmmmmkkk...'].map(l =>
      l.slice(0, 14).padEnd(14, '.'),
    ),
    { k: R.rock[0], s: R.rock[1], m: R.rock[3], l: R.rock[4], r: R.lava[1], o: R.lava[3], y: R.lava[4], w: R.lava[5] },
  );
  candle(d, CX, top + 1, R.sea, 9);
  /* sweets that look like stones, and sugar crystals */
  const gem = (x, y, r) => sprite(d, x, y, ['..kk...', '.klmk..', 'klwmsk.', 'klmmsk.', 'klmmsdk', 'klmssdk', '.kkkkk.'], P(r));
  gem(8, 60, R.lilac);
  gem(13, 64, R.pink);
  gem(59, 63, R.lilac);
  ball(d, 17, 71, 3, R.rock, { ry: 2.4 });
  ball(d, 56, 72, 3.4, R.rock, { ry: 2.7 });
  ball(d, 51, 75, 2.4, R.lava, { ry: 2 });
};

C.rollo = d => {
  plate(d, 31, PY);
  shadow(d, CX + 2, PY + 1, 29, 8);
  const r = 16,
    x0 = 24,
    y0 = 54,
    len = 30,
    rise = -6; /* a roll lying on its side */
  const mid = t => [x0 + len * t, y0 + rise * t];
  const at = (x, y) => {
    let best = null;
    for (let t = 1; t >= 0; t -= 0.03) {
      const [a, b] = mid(t);
      const u = (x - a) / 13.5,
        v = (y - b) / r;
      if (u * u + v * v <= 1) best = [t, v, u];
    }
    return best;
  };
  const memo = {},
    A = (x, y) => {
      const k = x + '_' + y;
      return k in memo ? memo[k] : (memo[k] = at(x, y));
    };
  obj(
    d,
    (x, y) => !!A(x, y),
    (x, y) => {
      const [a] = [A(x, y)];
      let t = a[0];
      const v = (y - (y0 + rise * t)) / r;
      const s = (x - x0 - 13.5 * Math.sqrt(Math.max(0, 1 - v * v))) / len;
      const vv = (y - (y0 + rise * cl(s, 0, 1))) / r;
      let q = vv < -0.8 ? 4 : vv < -0.42 ? 4.6 : vv < 0 ? 3 : vv < 0.5 ? 2 : 1;
      const w = (s * 4.2 + vv * 0.35) % 1;
      /* bands, as when he changes colour */ const b = [R.green, R.yuzu, R.green, R.sea, R.green][
        cl(Math.floor(s * 4.2 + vv * 0.35), 0, 4)
      ];
      const band = w > 0.62;
      return (band && s > 0 ? (b === R.green ? R.mint : b) : R.green)[cl(Math.round(q), 1, 5)];
    },
    R.green,
  );
  /* the end you see: cake and cream, round and round, like his tail */
  obj(
    d,
    (x, y) => ((x - x0) / 13.5) ** 2 + ((y - y0) / r) ** 2 <= 1,
    (x, y) => {
      const a = (x - x0) / 13.5,
        b = (y - y0) / r,
        q = Math.hypot(a, b),
        th = Math.atan2(b, a) / (2 * Math.PI);
      if (q > 0.93) return R.green[a + b < 0 ? 4 : 2];
      const s = (((q * 3.15 - th) % 1) + 1) % 1;
      if (s < 0.36) return R.cream[a + b > 0.75 ? 2 : s < 0.1 ? 3 : 4];
      if (s < 0.45) return R.berry[3];
      const n = (x * 7 + y * 5) % 13;
      return R.green[(a + b > 0.7 ? 2 : 3) + (n === 0 ? 1 : n === 5 ? -1 : 0)];
    },
    R.green,
  );
  /* peaks of cream down its back */
  for (let i = 4; i >= 0; i--) {
    const t = i / 4.4 + 0.06;
    swirl(d, Math.round(x0 + 4 + len * t), Math.round(y0 - r + rise * t), i % 2 ? R.pink : R.cream, 1);
  }
  for (const [x, y] of [
    [62, 68],
    [67, 65],
  ])
    ball(d, x, y, 3.4, R.berry);
  ball(d, 57, 72, 3.4, R.lilac);
  sprite(d, 60, 61, ['..kkk', '.klmk', 'klmsk', 'kkkk.'], P(R.leaf));
  candle(d, x0 + 15, y0 - r - 4, R.yuzu, 9);
};

C.bruno = d => {
  plate(d, 31, PY);
  shadow(d, CX + 2, PY, 30, 9);
  const y = 42,
    rx = 26,
    ry = 9,
    h = 24;
  const finger = (x, yb, t, back) => {
    /* a sponge finger, standing */ for (let j = -4; j < h; j++)
      for (let i = -3; i <= 3; i++) {
        if (j < -2 && Math.abs(i) > (j < -3 ? 1 : 2)) continue;
        put(
          d,
          x + i,
          yb + j,
          Math.abs(i) === 3 ? R.sponge[0] : R.sponge[cl(t + (i < 0 ? 1 : i > 1 ? -1 : 0) + (j < -2 ? 1 : 0), 1, 5)],
        );
      }
    for (const [i, j] of [
      [0, 0],
      [-1, 5],
      [1, 16],
      [0, 20],
    ])
      if (!back) put(d, x + i, yb + j, R.sponge[5]);
  };
  round(CX, y, rx - 2, ry - 1, 24, 0, (x, yy, a) => {
    if (a > 180) finger(x, yy, 2, 1);
  });
  lid(d, CX, y + 2, rx - 3, ry - 1, R.cream, {
    base: 4,
    line: 0,
    paint: (a, b) => {
      const q = Math.hypot(a, b);
      return Math.sin(q * 13 + a) > 0.86 ? 3 : null;
    },
  });
  /* somebody is in there already */
  spot(
    d,
    38,
    28.5,
    [
      '.......gG......',
      '......kgk......',
      '.....kylyk.....',
      '.....kyyok.....',
      '.kk..koook..kk.',
      'kmskkkkkkkkkmsk',
      'ksllllllllmmmsk',
      '.kllllllmmmmsk.',
      '.klmmmmmmmmmsk.',
      '.kleemmmmmeesk.',
      '.kemmdddddmmek.',
      '.kpmdndddndmpk.',
      '.kmmdddddddmsk.',
      '.kmmdddkdddmsk.',
      '.kmmddkkkddmsk.',
    ],
    {
      ...P(R.capy),
      d: '#6f4033',
      n: '#2a1416',
      e: '#1d1013',
      p: '#f08f80',
      g: R.leaf[2],
      G: R.leaf[4],
      y: R.yuzu[3],
      o: R.yuzu[2],
    },
  );
  for (let x = 25; x < 52; x++) {
    const q = Math.abs(x - 38) / 13.4;
    if (q < 1) {
      const e = 40 + Math.round(Math.sqrt(1 - q * q) * 2.4);
      for (let j = e; j < 48; j++) put(d, x, j, R.cream[j === e ? 5 : j === e + 1 && q < 0.86 ? 3 : 4]);
    }
  }
  const half = (x, yy) =>
    sprite(d, x - 4, yy - 3, ['..kkkkk..', '.klwwwlk.', 'klywywymk', 'kwwyyywwk', 'klywywymk', '.kmwwwmk.', '..kkkkk..'], {
      k: R.yuzu[0],
      l: R.yuzu[4],
      m: R.yuzu[3],
      w: '#fff1b8',
      y: R.yuzu[3],
    });
  half(21, 43);
  half(55, 43);
  round(CX, y, rx, ry, 24, 7.5, (x, yy, a) => {
    if (a <= 180) {
      const u = (x - CX) / rx;
      finger(x, yy + 2, Math.round(turn(u)));
    }
  });
  /* the ribbon */
  wall(d, CX, y + 14, rx + 1, ry, 5, R.berry, { paint: (u, v, t) => (v < 1 ? t + 1 : v >= 4 ? t - 1 : null) });
  obj(
    d,
    poly([
      [36, 67],
      [27, 60],
      [25, 63],
      [25, 70],
      [28, 72],
      [36, 69],
    ]),
    (x, y) => (y < 65 ? 4 : x > 32 ? 1 : 3),
    R.berry,
  );
  obj(
    d,
    poly([
      [41, 67],
      [49, 60],
      [52, 63],
      [52, 70],
      [49, 72],
      [41, 69],
    ]),
    (x, y) => (y < 65 ? 4 : x < 44 ? 1 : 2),
    R.berry,
  );
  obj(
    d,
    poly([
      [36, 69],
      [32, 78],
      [36, 77],
      [39, 70],
    ]),
    () => 2,
    R.berry,
  );
  obj(
    d,
    poly([
      [41, 69],
      [45, 78],
      [41, 77],
      [38, 70],
    ]),
    () => 1.6,
    R.berry,
  );
  ball(d, 38, 67.5, 3.2, R.berry);
  candle(d, 56, 41, R.sea, 8);
  for (const [x, yy] of [
    [14, 28],
    [13, 27],
    [13, 26],
    [14, 25],
    [15, 24],
    [15, 23],
    [14, 22],
    [20, 24],
    [21, 23],
    [21, 22],
    [20, 21],
    [19, 20],
  ])
    free(d, x, yy, '#ffffffb0');
};

C.brick = d => {
  plate(d, 31, PY + 1);
  shadow(d, CX + 2, PY + 2, 30, 8);
  const x0 = 12,
    w = 40,
    y0 = 41,
    rh = 10,
    dx = 14,
    dy = -9;
  const rows = 3,
    yb = y0 + rows * rh;
  const M = R.cream;
  /* mortar first, then the bricks on it */
  obj(
    d,
    poly([
      [x0 + w, y0],
      [x0 + w + dx, y0 + dy],
      [x0 + w + dx, yb + dy],
      [x0 + w, yb],
    ]),
    () => M[1],
    M,
  );
  obj(
    d,
    (x, y) => x >= x0 && x < x0 + w && y >= y0 && y < yb,
    () => M[2],
    M,
  );
  const front = (x, y, ww, r = R.brick) => {
    const n = rnd(x * 31 + y * 7 + 3);
    for (let j = 0; j < rh - 2; j++)
      for (let i = 0; i < ww; i++) {
        const c = (i === 0 || i === ww - 1) && (j === 0 || j === rh - 3);
        if (c) continue;
        let t = j === 0 || i === 0 ? 4.4 : j === rh - 3 || i === ww - 1 ? 1 : j === 1 && i < ww - 3 ? 4 : i > ww - 4 ? 2 : 3;
        if (t === 3 && n() < 0.1) t = 2;
        if (t === 3 && n() < 0.04) t = 4;
        put(d, x + i, y + j, r[Math.round(t)]);
      }
  };
  const bx = Math.round(X(d, x0)),
    by = Math.round(Y(d, y0)); /* seven high with the mortar */
  const bk = (x, y, w) => {
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < w; i++) {
        const t = j === 0 || i === 0 ? 4 : j === 5 || i === w - 1 ? 1 : (i * 5 + j * 3 + x) % 13 === 0 ? 2 : 3;
        dput(d, bx + x + i, by + y + j, R.brick[t]);
      }
  };
  [
    [
      [0, 13],
      [14, 13],
    ],
    [
      [0, 6],
      [7, 13],
      [21, 6],
    ],
    [
      [0, 13],
      [14, 13],
    ],
  ].forEach((l, r) => l.forEach(([x, w]) => bk(x, r * 7, w)));
  for (let r = 0; r < rows; r++) {
    const seg =
      r % 2
        ? [[0, 1]]
        : [
            [0, 0.46],
            [0.54, 1],
          ];
    for (const [a, b] of seg)
      obj(
        d,
        (x, y) => {
          const t = (x - x0 - w) / dx;
          return t >= a + 0.04 && t <= b - 0.02 && y >= y0 + 1 + r * rh + dy * t && y < y0 + (r + 1) * rh - 1 + dy * t;
        },
        (x, y) => {
          const t = (x - x0 - w) / dx;
          return y - (y0 + 1 + r * rh + dy * t) < 1 ? 3 : 1.5;
        },
        R.brick,
        { line: 0 },
      );
  }
  /* cream squeezed out between them */
  for (const [x, y, l] of [
    [4, 6, 1],
    [18, 6, 2],
    [10, 13, 2],
    [23, 13, 1],
  ])
    for (let j = 0; j <= l; j++) {
      dput(d, bx + x, by + y + j, R.cream[5]);
      dput(d, bx + x + 1, by + y + j, R.cream[j === l ? 2 : 3]);
    }
  /* the top: a thick bed of cream, not smoothed yet */
  const tp = poly([
    [x0 - 1, y0 + 1],
    [x0 + dx - 1, y0 + dy - 1],
    [x0 + w + dx + 1, y0 + dy - 1],
    [x0 + w + 1, y0 + 1],
  ]);
  obj(
    d,
    (x, y) =>
      tp(x + 0.5, y + 0.5) ||
      (y >= y0 &&
        x >= x0 - 1 &&
        x <= x0 + w &&
        y < y0 + 2 + [1, 2, 3, 2, 1, 1, 2, 4, 3, 1, 1, 2, 2, 1][(((x - x0 + 1) / 3) | 0) % 14]) ||
      (x > x0 + w && x <= x0 + w + dx && y >= y0 + (dy * (x - x0 - w)) / dx && y < y0 + 3 + (dy * (x - x0 - w)) / dx),
    (x, y) =>
      x > x0 + w - 1 && y > y0 + (dy * (x - x0 - w)) / dx - 0
        ? 2
        : y >= y0
          ? y >= y0 + 2
            ? 2
            : 4
          : y === y0 - 1
            ? 5
            : (x + y * 3) % 17 < 5 && y % 3 === 0
              ? 3
              : 4,
    M,
  );
  /* one brick is left over, and the trowel sticks where he left it */
  front(44, 27, 13);
  for (let i = 0; i < 13; i++) for (let j = 1; j < 4; j++) put(d, 44 + i + j, 27 - j, R.brick[j === 3 ? 5 : 4]);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 3; i++) put(d, 57 + i, 26 + j - i, R.brick[i === 0 ? 2 : 1]);
  obj(
    d,
    poly([
      [17, 26],
      [30, 26],
      [24, 39],
    ]),
    (x, y) => (x < 23.5 ? (x - 17 - (y - 26) * 0.5 < 1.4 ? 5 : 4) : x < 25 ? 3 : 2),
    R.steel,
  );
  for (let y = 20; y < 26; y++) {
    put(d, 23, y, R.steel[4]);
    put(d, 24, y, R.steel[2]);
  }
  obj(
    d,
    (x, y) => x >= 21 && x <= 26 && y >= 10 && y <= 19 && !((x === 21 || x === 26) && (y === 10 || y === 19)),
    (x, y) => (x < 23 ? 4 : x < 25 ? 3 : 2),
    R.ginger,
  );
  for (const x of [21, 22, 23, 24, 25, 26]) put(d, x, 18, R.gold[x < 24 ? 4 : 2]);
  for (const [x, y] of [
    [20, 37],
    [22, 38],
    [27, 36],
    [25, 38],
    [23, 39],
    [24, 39],
  ])
    ball(d, x, y, 1.6, M, { line: 0, shine: false });
  candle(d, 36, 37, R.blue, 9);
  candle(d, 61, 33, R.blue, 8);
};

C.nimbo = d => {
  plate(d, 31, PY);
  const y = 44,
    rx = 26,
    ry = 9,
    h = 23,
    cut = [34, 122];
  shadow(d, CX + 2, PY, 28, 9);
  const B = [R.berry, R.yuzu, R.gold, R.green, R.sea, R.lilac];
  wall(d, CX, y, rx, ry, h, R.cream, {
    cut,
    paint: (u, v, t, a) => {
      const k = Math.round(a / 9) * 9;
      if (v > 3 && v < h - 3 && Math.abs(a - k) < 2.4 && (k * 7 + ((v / 3) | 0) * 11) % 17 === 0)
        return B[(k + ((v / 3) | 0)) % 6][3];
      return v > h - 2 ? t - 1 : null;
    },
  });
  lid(d, CX, y, rx, ry, R.cream, { cut });
  slice(d, CX, y, rx, ry, h, cut, (q, v, r, dk, x) => {
    const t = dk ? -1 : 0;
    if (v < 2 || r > 0.95) return R.cream[4 + t];
    const i = Math.min(5, ((v - 2) / 3.5) | 0),
      m = v - 2 - i * 3.5;
    if (m >= 2.6 && i < 5) return R.cream[4 + t];
    return B[i][cl(3 + t + ((x * 3 + v * 5) % 9 === 0 ? 1 : 0), 1, 5)];
  });
  /* it was full of sweets */
  [
    [43, 66, 0],
    [36, 70, 2],
    [41, 73, 4],
    [48, 71, 3],
    [54, 72, 1],
    [46, 75, 5],
    [52, 76, 0],
    [59, 74, 4],
    [34, 75, 3],
    [39, 68, 1],
    [50, 68, 2],
  ]
    .sort((a, b) => a[1] - b[1])
    .forEach(([x, yy, i]) => pea(d, x, yy, B[i]));
  /* a sugar sun behind, and the cloud */
  obj(
    d,
    (x, yy) => {
      const a = x - 57,
        b = yy - 21,
        r = Math.hypot(a, b);
      const q = Math.cos(Math.atan2(b, a) * 10);
      return r <= 7 || (r <= 10 && q > 0.25 && r < 8.6 + q * 1.8);
    },
    (x, yy) => {
      const r = Math.hypot(x - 57, yy - 21);
      return r > 7.2 ? 2.6 : r > 6.2 ? 2 : x - 57 + (yy - 21) < -4 ? 5 : x - 57 + (yy - 21) < 3 ? 4 : 3;
    },
    R.gold,
  );
  const cloud = [
    [19, 37, 8, 7],
    [29, 29, 10, 9.5],
    [42, 26, 11, 11],
    [54, 34, 9, 8],
    [60, 40, 6, 5],
    [25, 41, 9, 6],
    [37, 41, 12, 6.5],
    [50, 42, 10, 5.5],
  ];
  const on = (x, yy) => cloud.some(([a, b, p, q]) => ((x - a) / p) ** 2 + ((yy - b) / q) ** 2 <= 1);
  obj(
    d,
    on,
    (x, yy) => {
      let best = -9;
      for (const [a, b, p, q] of cloud) {
        const i = (x - a) / p,
          j = (yy - b) / q,
          e = i * i + j * j;
        if (e <= 1) {
          const z = Math.sqrt(1 - e);
          best = Math.max(best, z * Math.min(p, q) * 0.0 + (-0.45 * i - 0.72 * j + 0.5 * z) - (yy - 26) * 0.012);
        }
      }
      return best > 0.62 ? 4 : best > 0.22 ? 3 : best > -0.2 ? 2 : 1.2;
    },
    ['#5b67a8', '#8f9cd4', '#bcc8ee', '#e4ebfb', '#ffffff', '#ffffff'],
  );
  for (const [x, yy] of [
    [36, 20],
    [37, 19],
    [25, 24],
    [26, 23],
  ])
    put(d, x, yy, '#ffffff');
  [
    [23, 33, 0],
    [33, 31, 4],
    [40, 37, 1],
    [49, 33, 3],
    [56, 38, 5],
    [30, 40, 2],
    [44, 25, 5],
    [20, 40, 3],
  ].forEach(([x, yy, i]) => {
    put(d, x, yy, B[i][4]);
    put(d, x + 1, yy, B[i][3]);
    put(d, x + 1, yy + 1, B[i][2]);
    put(d, x, yy + 1, B[i][3]);
  });
  candle(d, 41, 17, R.lilac, 6);
};

C.nook = d => {
  plate(d, 31, PY + 1);
  shadow(d, CX + 2, PY + 2, 30, 8);
  const G = R.ginger,
    x0 = 12,
    w = 25,
    yb = 73,
    yt = 50,
    ap = 30,
    dx = 26,
    dy = -7;
  const mx = x0 + w / 2;
  /* the long wall */
  obj(
    d,
    poly([
      [x0 + w, yt],
      [x0 + w + dx, yt + dy],
      [x0 + w + dx, yb + dy],
      [x0 + w, yb],
    ]),
    (x, y) => ((x * 5 + y * 3) % 19 === 0 ? 1 : 2),
    G,
  );
  obj(
    d,
    poly([
      [x0, yb],
      [x0, yt],
      [mx, ap],
      [x0 + w, yt],
      [x0 + w, yb],
    ]),
    (x, y) => (x < x0 + 2 ? 4.4 : (x * 7 + y * 5) % 23 === 0 ? 2 : (x * 3 + y * 11) % 29 === 0 ? 4 : 3),
    G,
  );
  /* the window on the side */
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8; j++) {
      const x = Math.round(X(d, 45)) + i,
        y = Math.round(Y(d, 55.5)) + j - (i >> 2);
      dput(
        d,
        x,
        y,
        i === 0 || i === 7 || j === 0 || j === 4 || i === 3 ? R.cream[4] : j === 7 ? R.cream[5] : R.gold[j < 4 ? 4 : 3],
      );
    }
  /* the roof with icing like snow */
  const roof = poly([
    [mx - 1, ap - 4],
    [mx + dx + 1, ap + dy - 4],
    [x0 + w + dx + 5, yt + dy + 3],
    [x0 + w + 4, yt + 3],
  ]);
  const low = (x, y) => {
    const e = yt + 3 + ((x - x0 - w - 4) * dy) / dx;
    return (
      x >= x0 + w + 3 &&
      x <= x0 + w + dx + 5 &&
      y >= e - 1 &&
      y < e + [1, 3, 4, 2, 1, 3, 2, 1, 2, 4, 2][(((x - x0 - w) / 2.6) | 0) % 11]
    );
  };
  obj(
    d,
    (x, y) => roof(x + 0.5, y + 0.5) || low(x, y),
    (x, y) =>
      low(x, y + 0) && !low(x, y + 1) && !roof(x + 0.5, y + 1.5) ? 2 : !roof(x + 0.5, y + 0.5 - E) ? 5 : roof(x + 4, y) ? 4 : 3,
    R.cream,
  );
  for (const [x, y, i] of [
    [31, 31, 0],
    [40, 29, 1],
    [49, 26, 2],
    [34, 38, 3],
    [43, 36, 4],
    [52, 34, 0],
    [38, 45, 2],
    [47, 43, 5],
    [56, 41, 1],
  ])
    pea(d, x, y, [R.berry, R.green, R.gold, R.sea, R.lilac, R.yuzu][i]);
  /* the front edge of the roof, piped */
  for (let t = 0; t <= 1; t += 0.004)
    for (const s of [-1, 1]) {
      const x = mx + s * (w / 2 + 4.5) * t,
        y = ap - 4 + (yt - ap + 8) * t;
      for (let j = 0; j < 4; j++) put(d, x, y + j, R.cream[j === 0 ? 5 : j === 3 ? 1 : s < 0 ? 4 : 3]);
    }
  for (const s of [-1, 1])
    for (let i = 1; i < 5; i++)
      ball(d, mx + (s * (w / 2 + 4.5) * i) / 4.6, ap - 2 + ((yt - ap + 8) * i) / 4.6, 1.8, i % 2 ? R.berry : R.cream, {
        shine: false,
      });
  ball(d, mx, ap - 3, 2.8, R.berry);
  /* his oven for a door: it is warm in there, and somebody is home */
  spot(
    d,
    24.4,
    64.2,
    [
      '.kkkkkkk.',
      'kwwllllsk',
      'kwkkkkksk',
      'kwkkkkksk',
      'kwkekeksk',
      'kwkekeksk',
      'kwkkkkksk',
      'kwroooRsk',
      'kwoyoyosk',
      'kwyYyYysk',
      'kkkkkkkkk',
    ],
    {
      k: '#2a1a24',
      w: R.steel[4],
      l: R.steel[3],
      s: R.steel[2],
      e: '#ffffff',
      r: R.lava[1],
      R: R.lava[1],
      o: R.lava[2],
      y: R.lava[4],
      Y: R.lava[5],
    },
  );
  spot(d, mx, 46, ['.ccc.', 'cywyc', 'cwcwc', 'cywyc', '.ccc.'], { c: R.cream[3], y: R.gold[4], w: R.gold[5] });
  /* chimney, and the candle is the smoke */
  obj(
    d,
    (x, y) => x >= 52 && x <= 58 && y >= 14 && y <= 27,
    (x, y) => (y % 4 === 1 ? R.cream[2] : (x + ((y >> 2) & 1) * 3) % 6 === 0 ? R.cream[2] : x < 54 ? 4 : x < 57 ? 3 : 2),
    R.brick,
  );
  obj(
    d,
    (x, y) => x >= 51 && x <= 59 && y >= 12 && y <= 15 && !(y === 15 && x % 3 === 0),
    (x, y) => (y === 12 ? 5 : y === 15 ? 2 : 4),
    R.cream,
  );
  candle(d, 55, 12, R.sea, 0);
  for (let i = 0, x = 9; x < 70; x += 6, i++) if (x < 14 || x > 66) swirl(d, x, 71 - (x > 60 ? 4 : 0), R.cream);
  obj(
    d,
    poly([
      [62, 70],
      [66, 56],
      [70, 70],
    ]),
    (x, y) => (x < 65 ? 4 : x < 67 ? 3 : 2),
    R.leaf,
  );
  for (const [x, y] of [
    [65, 60],
    [64, 65],
    [68, 66],
  ])
    put(d, x, y, '#ffffff');
};
/* tea for one, and everything in its place */
C.dunk = d => {
  const S = R.white,
    G = R.gold;
  wall(d, CX, 74, 11, 3, 3, G);
  lid(d, CX, 74, 11, 3, G);
  const tray = (y, rx) => {
    const ry = rx * 0.27;
    wall(d, CX, y, rx, ry, 3, S, { paint: (u, v, t, a) => (v < 1 ? [G, t + 1] : a % 12 < 4 && v > 2 ? 1 : t) });
    lid(d, CX, y, rx, ry, S, {
      base: 4,
      paint: (a, b) => {
        const e = a * a + b * b;
        return e < 0.74 && e > 0.6 ? [G, 3] : null;
      },
    });
  };
  const pole = (a, b) => {
    for (let y = a; y <= b; y++) {
      for (const [i, t] of [
        [-2, 0],
        [-1, 4],
        [0, 3],
        [1, 1],
        [2, 0],
      ])
        put(d, CX + i, y, G[t]);
    }
  };
  const mac = (x, y, r) => {
    obj(
      d,
      (i, j) => Math.abs(i - x) <= 4 && j >= y - 6 && j <= y && !(Math.abs(i - x) === 4 && (j === y - 6 || j === y)),
      (i, j) =>
        j === y - 3
          ? R.cream[4]
          : j === y - 6
            ? i < x + 1
              ? 5
              : 4
            : j < y - 3
              ? i < x - 1
                ? 4
                : i < x + 3
                  ? 3
                  : 2
              : i < x + 1
                ? 2.6
                : 1.4,
      r,
    );
  };
  const cup = (x, y, r, b) => {
    obj(
      d,
      (i, j) => j > y - 6 && j <= y && Math.abs(i - x) <= 4.4 - (y - j < 2 ? 1 : 0),
      (i, j) => ((i - x + 9) % 2 ? (i < x ? 3 : 2) : i < x ? 4 : 1.6),
      b,
    );
    ball(d, x, y - 7, 5, r, { ry: 3 });
    ball(d, x, y - 10, 3.4, r, { ry: 2.4 });
    ball(d, x, y - 12.4, 1.7, r, { shine: false });
  };
  tray(66, 33);
  pole(45, 64);
  mac(24, 60, R.mint);
  mac(54, 60, R.lilac);
  cup(15, 70, R.pink, R.berry);
  cup(61, 70, R.mint, R.green);
  /* chequered like a proper tea cake */
  const chess = (x, y) => {
    obj(
      d,
      (i, j) => i >= x && i < x + 11 && j >= y && j < y + 11,
      (i, j) =>
        i === x || j === y || i === x + 10 || j === y + 10
          ? R.gold[j === y || i === x ? 4 : 2]
          : (((i - x - 1) / 4.6) | 0) ^ (((j - y - 1) / 4.6) | 0)
            ? R.pink[3]
            : R.sponge[4],
      R.gold,
    );
    for (let j = 0; j < 11; j++) for (let i = 0; i < 4; i++) put(d, x + 11 + i, y - i + j, R.gold[j === 0 ? 4 : 2]);
  };
  chess(24, 60);
  mac(48, 72, R.yuzu);
  mac(48, 66, R.berry);
  tray(43, 22);
  pole(33, 41);
  cup(24, 43, R.cream, R.blue);
  cup(52, 43, R.cream, R.blue);
  cherryS(d, 24, 29.5);
  cherryS(d, 52, 29.5);
  mac(38, 49, R.pink);
  /* on top his cup of tea, with a biscuit in it */
  tray(30, 11);
  obj(
    d,
    (x, y) =>
      x >= 45 &&
      x <= 51 &&
      y >= 17 &&
      y <= 26 &&
      !(((x - 47.5) / 2.1) ** 2 + ((y - 21) / 2.2) ** 2 <= 1) &&
      ((x - 46) / 5) ** 2 + ((y - 21) / 4.6) ** 2 <= 1.05,
    (x, y) => (x < 48 ? 3 : 2),
    S,
  );
  wall(d, CX - 1, 17, 9, 2.8, 11, S, {
    rx2: 5,
    paint: (u, v, t) => (v < 1 ? [G, t + 1] : v > 4 && v < 6.5 ? [R.leaf, t] : null),
  });
  lid(d, CX - 1, 17, 9, 2.8, S, { paint: (a, b) => (a * a + b * b < 0.72 ? [R.yuzu, b < -0.2 ? 1 : 2] : null) });
  obj(
    d,
    poly([
      [28, 6],
      [35, 4],
      [39, 17],
      [33, 18],
    ]),
    (x, y) => ((x + y * 2) % 5 === 0 && x > 31 && x < 37 ? 1 : x < 33 ? 4 : 3),
    R.sponge,
  );
  candle(d, 42, 17, R.leaf, 5);
};

C.dunk = d => {
  /* tea for one, and everything in its place */ const S = R.white,
    G = R.gold;
  wall(d, CX, 74, 11, 3, 3, G);
  lid(d, CX, 74, 11, 3, G);
  const tray = (y, rx) => {
    const ry = rx * 0.27;
    wall(d, CX, y, rx, ry, 3, S, { paint: (u, v, t, a) => (v < 1 ? [G, t + 1] : a % 12 < 4 && v > 2 ? 1 : t) });
    lid(d, CX, y, rx, ry, S, {
      base: 4,
      paint: (a, b) => {
        const e = a * a + b * b;
        return e < 0.74 && e > 0.6 ? [G, 3] : null;
      },
    });
  };
  const pole = (a, b) => {
    for (let y = a; y <= b; y++) {
      for (const [i, t] of [
        [-2, 0],
        [-1, 4],
        [0, 3],
        [1, 1],
        [2, 0],
      ])
        put(d, CX + i, y, G[t]);
    }
  };
  const mac = (x, y, r) => {
    obj(
      d,
      (i, j) => Math.abs(i - x) <= 4 && j >= y - 6 && j <= y && !(Math.abs(i - x) === 4 && (j === y - 6 || j === y)),
      (i, j) =>
        j === y - 3
          ? R.cream[4]
          : j === y - 6
            ? i < x + 1
              ? 5
              : 4
            : j < y - 3
              ? i < x - 1
                ? 4
                : i < x + 3
                  ? 3
                  : 2
              : i < x + 1
                ? 2.6
                : 1.4,
      r,
    );
  };
  const cup = (x, y, r, b) => {
    obj(
      d,
      (i, j) => j > y - 6 && j <= y && Math.abs(i - x) <= 4.4 - (y - j < 2 ? 1 : 0),
      (i, j) => ((i - x + 9) % 2 ? (i < x ? 3 : 2) : i < x ? 4 : 1.6),
      b,
    );
    ball(d, x, y - 7, 5, r, { ry: 3 });
    ball(d, x, y - 10, 3.4, r, { ry: 2.4 });
    ball(d, x, y - 12.4, 1.7, r, { shine: false });
  };
  tray(66, 33);
  pole(45, 64);
  mac(24, 60, R.mint);
  mac(54, 60, R.lilac);
  cup(15, 70, R.pink, R.berry);
  cup(61, 70, R.mint, R.green);
  /* chequered like a proper tea cake */
  const chess = (x, y) => {
    obj(
      d,
      (i, j) => i >= x && i < x + 11 && j >= y && j < y + 11,
      (i, j) =>
        i === x || j === y || i === x + 10 || j === y + 10
          ? R.gold[j === y || i === x ? 4 : 2]
          : (((i - x - 1) / 4.6) | 0) ^ (((j - y - 1) / 4.6) | 0)
            ? R.pink[3]
            : R.sponge[4],
      R.gold,
    );
    for (let j = 0; j < 11; j++) for (let i = 0; i < 4; i++) put(d, x + 11 + i, y - i + j, R.gold[j === 0 ? 4 : 2]);
  };
  chess(24, 60);
  mac(48, 72, R.yuzu);
  mac(48, 66, R.berry);
  tray(43, 22);
  pole(33, 41);
  cup(24, 43, R.cream, R.blue);
  cup(52, 43, R.cream, R.blue);
  cherryS(d, 24, 29.5);
  cherryS(d, 52, 29.5);
  mac(38, 49, R.pink);
  /* on top his cup of tea, with a biscuit in it */
  tray(30, 11);
  obj(
    d,
    (x, y) =>
      x >= 45 &&
      x <= 51 &&
      y >= 17 &&
      y <= 26 &&
      !(((x - 47.5) / 2.1) ** 2 + ((y - 21) / 2.2) ** 2 <= 1) &&
      ((x - 46) / 5) ** 2 + ((y - 21) / 4.6) ** 2 <= 1.05,
    (x, y) => (x < 48 ? 3 : 2),
    S,
  );
  wall(d, CX - 1, 17, 9, 2.8, 11, S, {
    rx2: 5,
    paint: (u, v, t) => (v < 1 ? [G, t + 1] : v > 4 && v < 6.5 ? [R.leaf, t] : null),
  });
  lid(d, CX - 1, 17, 9, 2.8, S, { paint: (a, b) => (a * a + b * b < 0.72 ? [R.yuzu, b < -0.2 ? 1 : 2] : null) });
  obj(
    d,
    poly([
      [28, 6],
      [35, 4],
      [39, 17],
      [33, 18],
    ]),
    (x, y) => ((x + y * 2) % 5 === 0 && x > 31 && x < 37 ? 1 : x < 33 ? 4 : 3),
    R.sponge,
  );
  candle(d, 42, 17, R.leaf, 5);
};

C.lump = d => {
  plate(d, 33, PY, R.white, 10);
  shadow(d, CX + 1, PY - 1, 31, 8);
  const S = R.salmon,
    cy = 55;
  /* lemon under it */
  const lem = (x, y) =>
    spot(d, x, y, ['..kkk..', '.klwlk.', 'klywylk', 'kwwywwk', 'klywylk', '.kkkkk.'], {
      k: R.gold[0],
      l: R.gold[4],
      m: R.gold[3],
      w: '#fffbe0',
      y: R.gold[4],
    });

  const tail = poly([
    [52, 54],
    [58, 46],
    [66, 37],
    [71, 38],
    [69, 47],
    [66, 53],
    [70, 61],
    [70, 67],
    [64, 66],
    [57, 61],
    [52, 59],
  ]);
  obj(
    d,
    (x, y) => tail(x + 0.5, y + 0.5),
    (x, y) => {
      const q = Math.abs((y - 54) / (x - 46));
      return !tail(x + 0.5, y + 0.5 - E) ? 5 : (((q * 10) | 0) % 2 ? 2 : 3) + (y < 50 ? 1 : 0);
    },
    R.berry,
  );
  const fin = poly([
    [24, 40],
    [31, 29],
    [42, 31],
    [50, 42],
    [47, 46],
    [26, 44],
  ]);
  obj(
    d,
    (x, y) => fin(x + 0.5, y + 0.5),
    (x, y) => (!fin(x + 0.5, y + 0.5 - E) ? 5 : (x + (y >> 2)) % 5 === 0 ? 1 : x < 34 ? 4 : 3),
    R.berry,
  );
  const on = (x, y) => {
    const u = (x - 31) / 25;
    const r = u < -1 || u > 1 ? 0 : 16 * Math.pow(1 - Math.abs(u) ** (u < 0 ? 2.3 : 1.9), 0.55);
    return Math.abs(y - cy) <= r - 0.2;
  };
  obj(
    d,
    on,
    (x, y) => {
      const v = (y - cy) / 16;
      let t = v < -0.62 ? 4 : v < -0.1 ? 3.4 : v < 0.45 ? 2.6 : 1.4;
      const hx = 16 + Math.sqrt(Math.max(0, 1 - ((y - cy) / 17) ** 2)) * 5;
      if (x < hx) {
        return R.cream[cl(Math.round(t + (x < 10 ? 0 : 0.4)), 1, 5)];
      }
      if (x < hx + 1.2) return S[0];
      /* scales: rows of round ends, each lit at its edge */ const p = 6.2,
        row = Math.floor((x - hx + 62) / p),
        yy = (((y - cy + 90 + (row % 2) * 3.7) % 7.4) + 7.4) % 7.4,
        f = (x - hx + 62) % p,
        g = f - (p - 1.5) + Math.pow(Math.abs(yy - 3.7) / 3.7, 2) * 3;
      if (g > 0 && g < 1.5) return S[cl(Math.round(t - 1.4), 0, 5)];
      if (g > -1.5 && g <= 0 && yy < 4) return S[cl(Math.round(t + 1.1), 1, 5)];
      return t;
    },
    S,
  );
  for (let x = 12; x < 46; x += 1) {
    if (on(x, cy - 14 + Math.abs(x - 29) * 0.12) && x % 7 > 2 && x > 20)
      put(d, x, Math.round(cy - 13 + ((x - 29) / 15) ** 2 * 4), S[5]);
  }
  obj(
    d,
    poly([
      [29, 57],
      [39, 54],
      [43, 58],
      [41, 64],
      [33, 63],
    ]),
    (x, y) => (y < 57 ? 4 : (x + y) % 4 === 0 ? 1 : 3),
    R.berry,
  );
  spot(d, 14, 51, ['.kkk.', 'kwwwk', 'kwiik', 'kwiik', '.kkk.'], { k: '#5d6485', w: '#ffffff', i: INK });
  for (const [i, j] of [
    [6, 59],
    [7.5, 60.5],
    [9, 60.5],
    [10.5, 59],
  ])
    put(d, i, j, R.salmon[0]);
  put(d, 17, 58.5, R.pink[2]);
  put(d, 18.5, 58.5, R.pink[2]);
  lem(24, 75);
  /* a marzipan mouse, and it isn't sorry */
  spot(
    d,
    53,
    70,
    [
      '..kkk.......',
      '.kpplkkkk...',
      '.kpplllmmk..',
      '.kkkllmmmsk.',
      'kliimmmmmsk.',
      'plliimmmmssk',
      'kkmmmmmmsskk',
      '..kpkkkkpk..',
    ],
    { ...P(['#2b2538', '#4f4862', '#8e86a3', '#bdb6cc', '#e6e1f0', '#ffffff']), p: '#ff9fb0', i: INK },
  );
  for (const [a, b] of [
    [62.5, 71],
    [64, 69.5],
    [64, 68],
    [65.4, 66.6],
  ])
    put(d, a, b, '#ff9fb0');
  for (const x of [21, 31, 41]) candle(d, x, x === 31 ? 39 : 42, x === 31 ? R.yuzu : R.sea, 8);
};

C.mop = d => {
  plate(d, 31, PY);
  shadow(d, CX + 2, PY, 29, 9);
  const y = 36,
    rx = 24,
    ry = 8,
    h = 30,
    w = R.wool;
  wall(d, CX, y, rx - 1, ry, h, w, { paint: () => 1 });
  lid(d, CX, y, rx, ry, w, { base: 1, paint: () => 1 });
  /* long ears, bent like bananas */
  const ear = [
      [27, 34],
      [23, 29],
      [21, 22],
      [22, 15],
      [26, 9],
      [29, 8],
      [29, 13],
      [28, 19],
      [30, 25],
      [34, 31],
    ],
    inn = [
      [27, 30],
      [24, 24],
      [24, 17],
      [27, 11],
      [27, 18],
      [29, 26],
    ];
  for (const f of [0, 1]) {
    const m = l => l.map(([a, b]) => [f ? 76 - a : a, b]),
      p = poly(m(ear)),
      q = poly(m(inn));
    obj(
      d,
      (x, yy) => p(x + 0.5, yy + 0.5),
      (x, yy) =>
        q(x + 0.5, yy + 0.5)
          ? R.salmon[(f ? 76 - x : x) > 26 ? 3 : 2]
          : !p(x + 0.5 - E, yy + 0.5) || !p(x + 0.5, yy + 0.5 - E)
            ? 4.4
            : !p(x + 0.5 + E, yy + 0.5)
              ? 1.4
              : 3,
      w,
    );
  }
  /* wool of butter cream, squeezed out one lock at a time, from the bottom up */
  const lock = (x, yy, l, t, b = 1) => {
    for (let j = 0; j <= l; j++) {
      const s = Math.round(Math.pow(j / l, 2) * 2.6 * b),
        left = l - j,
        a = left > 4 ? -2 : left > 2 ? -1 : 0,
        z = left > 3 ? 2 : left > 1 ? 1 : 0;
      for (let i = a - 1; i <= z + 1; i++) {
        const o = i < a || i > z;
        if (o && j < 1) continue;
        put(
          d,
          x + i + s,
          yy + j,
          o || j === l
            ? w[left < 6 ? 0 : 1]
            : w[cl(Math.round(t + (i === a ? 0.4 : i === a + 1 ? 1.3 : i === z ? -1.1 : 0) - (left < 3 ? 0.8 : 0)), 1, 5)],
        );
      }
    }
  };
  [
    [16, 15, 0],
    [7, 15, 9],
    [-2, 15, 0],
  ].forEach(([v, l, o], r) =>
    round(CX, y + v, rx + [-0.5, 0.3, 0.3][r], ry + 0.5, 20, o, (x, yy, a, i) => {
      if (a <= 186 || a >= 354)
        lock(x, yy, l - ((i * 5) % 3), turn(cl((x - CX) / rx, -1, 1)) - (r === 0 ? 0.5 : 0), i % 3 ? 1 : -1);
    }),
  );
  lid(d, CX, y - 4, rx, ry, w, {
    base: 4,
    line: 0,
    paint: (a, b, x, yy) => {
      const t = Math.atan2(b, a);
      return Math.sin(t * 15 + Math.hypot(a, b) * 5) > 0.55 ? 2 : Math.sin(t * 15 + Math.hypot(a, b) * 5) < -0.75 ? 5 : 4;
    },
  });
  round(CX, y - 5, rx * 0.6, ry * 0.6, 11, 9, (x, yy) => lock(x, yy, 10, 3.3, x < CX ? -1.6 : 1.6));
  /* the muzzle peeps out. so this is the front. probably */
  ball(d, 38, 59, 8, R.cream, { ry: 5.6 });
  for (const [i, j] of [
    [-2, -3],
    [-1, -3],
    [0, -3],
    [1, -3],
    [2, -3],
    [-1, -2],
    [0, -2],
    [1, -2],
    [0, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
    [-2, 2],
    [2, 2],
    [-3, 2],
    [3, 2],
  ])
    put(d, 38 + i, 59 + j, '#4a2430');
  for (const [x, l, b] of [
    [30, 13, -1],
    [47, 13, 1],
    [34, 12, -1],
    [43, 12, 1],
    [38, 14, 0.5],
  ])
    lock(x, 43, l, 3.2, b);
  for (const [x, yy] of [
    [12, 70],
    [64, 69],
  ])
    sprite(d, x - 3, yy - 3, ['.kk.kk.', 'klmkmsk', '.kkykk.', 'klmkmsk', '.kk.kk.'], { ...P(R.pink), y: R.gold[4] });
  candle(d, 38, 31, R.green, 9);
};

C.noodle = d => {
  const cx = CX,
    y = 46,
    rx = 29,
    ry = 9.5,
    B = R.blue;
  shadow(d, CX, PY, 0, 0);
  lid(d, cx, y, rx, ry, R.white, { base: 3, paint: (a, b) => (a * a + b * b < 0.86 ? [R.sponge, b < -0.4 ? 1 : 2] : null) });
  const N = R.gold; /* the heap */
  obj(
    d,
    (x, yy) => ((x - cx) / 25) ** 2 + ((yy - 46) / (yy < 46 ? 19 : 7)) ** 2 <= 1,
    () => N[2],
    N,
  );
  const strand = pts => {
    const n = 90,
      q = [];
    for (let k = 0; k <= n; k++) {
      const t = (k / n) * (pts.length - 1),
        i = Math.min(pts.length - 2, t | 0),
        f = t - i;
      const g = j => pts[cl(j, 0, pts.length - 1)];
      const h = c => {
        const [a, b, e, z] = [g(i - 1)[c], g(i)[c], g(i + 1)[c], g(i + 2)[c]];
        return 0.5 * (2 * b + (e - a) * f + (2 * a - 5 * b + 4 * e - z) * f * f + (3 * b - a - 3 * e + z) * f * f * f);
      };
      q.push([Math.round(h(0)), Math.round(h(1))]);
    }
    for (const [a, b] of q)
      for (let j = -1; j <= 3; j++) for (let i = -1; i <= 2; i++) if (get(d, a + i, b + j)) put(d, a + i, b + j, N[1]);
    for (const [a, b] of q) {
      put(d, a, b, N[5]);
      put(d, a + 1, b, N[4]);
      put(d, a, b + 1, N[4]);
      put(d, a + 1, b + 1, N[3]);
      put(d, a, b + 2, N[3]);
      put(d, a + 1, b + 2, N[2]);
    }
  };
  [
    [
      [14, 47],
      [18, 36],
      [28, 31],
      [37, 37],
      [35, 47],
    ],
    [
      [62, 47],
      [60, 38],
      [50, 32],
      [41, 38],
      [42, 48],
    ],
    [
      [20, 50],
      [24, 41],
      [34, 36],
      [45, 37],
      [52, 46],
      [53, 51],
    ],
    [
      [17, 42],
      [27, 35],
      [40, 29],
      [53, 34],
      [59, 43],
    ],
    [
      [27, 51],
      [29, 43],
      [38, 40],
      [47, 43],
      [46, 52],
    ],
    [
      [24, 33],
      [31, 28],
      [42, 28],
      [50, 34],
      [48, 41],
      [40, 42],
      [34, 38],
      [36, 33],
      [43, 33],
    ],
    [
      [55, 50],
      [57, 44],
      [52, 39],
    ],
    [
      [21, 45],
      [20, 40],
      [24, 37],
    ],
  ].forEach(strand);
  /* chopsticks, laid across, never stuck in */
  for (const o of [0, 1])
    for (let t = 0; t <= 1; t += 0.005) {
      const x = 43 + t * 31,
        yy = 47 - o * 3 - t * (22 + o * 2);
      for (let j = 0; j < 2; j++) put(d, x, yy + j, t > 0.82 ? R.gold[j ? 2 : 4] : R.berry[j ? 1 : 3]);
      put(d, x, yy + 2, R.berry[0]);
      put(d, x, yy - 1, R.berry[0]);
    }
  /* egg, fish cake, green */
  obj(
    d,
    (x, yy) => ((x - 22) / 7) ** 2 + ((yy - 39) / 6) ** 2 <= 1,
    (x, yy) => {
      const e = ((x - 22) / 4) ** 2 + ((yy - 39) / 3.6) ** 2;
      return e <= 1 ? R.yuzu[e < 0.2 && x < 22 ? 5 : x + yy < 61 ? 4 : 3] : x + yy > 66 ? 2 : 4;
    },
    R.cream,
  );
  spot(d, 34, 29, ['..w.w.w..', '.wwwwwww.', 'wwpppwwws', '.wpwwpws.', 'wwpwppwws', '.wwpwwws.', 'wwwwwwwss', '..s.s.s..'], {
    w: R.cream[4],
    p: R.pink[2],
    s: R.cream[2],
  });
  for (const [x, yy] of [
    [44, 40],
    [30, 45],
    [39, 47],
    [49, 47],
    [27, 33],
  ]) {
    for (const [i, j] of [
      [0, 0],
      [1, 0],
      [2, 1],
      [2, 2],
      [1, 3],
      [0, 3],
      [-1, 2],
      [-1, 1],
    ])
      put(d, x + i, yy + j, R.leaf[i < 1 ? 4 : 2]);
    put(d, x, yy + 1, R.leaf[1]);
    put(d, x + 1, yy + 1, R.leaf[1]);
  }
  /* the bowl */
  const bowl = (x, yy) => {
    const f = Math.abs(x - cx) <= rx ? ry * Math.sqrt(1 - ((x - cx) / rx) ** 2) : -1;
    if (f < 0 || yy < y + f) return null;
    const v = (yy - y) / 29;
    if (v > 1.18) return null;
    const q = rx * Math.sqrt(Math.max(0, 1 - Math.pow(cl(v, 0, 1.18) / 1.24, 2.6)));
    return Math.abs(x - cx) <= q ? [(x - cx) / q, yy - y - f] : null;
  };
  obj(
    d,
    (x, yy) => Math.abs(x - cx) <= 12 - (yy < 78 ? 0 : -1) && yy >= 74 && yy <= 79,
    (x, yy) => (x < cx - 5 ? 4 : x < cx + 4 ? 3 : 1.6),
    B,
  );
  obj(
    d,
    (x, yy) => !!bowl(x, yy),
    (x, yy) => {
      const [u, v] = bowl(x, yy);
      const t = turn(u);
      if (v < 1.6) return R.white[5];
      if (v < 2.8) return R.white[2];
      {
        const an = Math.acos(cl(u, -1, 1)) / deg;
        const w = 8.5 + Math.sin((an * Math.PI) / 15) * 2.4;
        if (v > w - 0.9 && v <= w + 0.9) return R.white[cl(Math.round(t + 0.6), 2, 4)];
        if (v > 13.2 && v < 14.8) return R.white[cl(Math.round(t), 2, 4)];
      }
      if (u < -0.55 && u > -0.68 && v > 14 && v < 20) return B[5];
      return t - 0.3;
    },
    B,
  );
  candle(d, 47, 33, R.berry, 9);
};

C.shared = (d, n = 3) => {
  plate(d, 31, PY);
  shadow(d, CX + 2, PY, 29, 9);
  iced(
    d,
    CX,
    50,
    26,
    8.6,
    17,
    run(
      [
        [20, 8, 6],
        [40, 8, 3],
        [60, 8, 8],
        [84, 9, 4],
        [104, 8, 9],
        [126, 8, 5],
        [146, 9, 8],
        [166, 8, 4],
      ],
      3,
    ),
    R.sponge,
    R.pink,
    { paint: (u, v, t) => (v > 11 && v < 13 ? [R.cream, t] : null) },
  );
  round(CX, 69, 27, 8.6, 30, 0, (x, y, a) => {
    if (a < 184) ball(d, x, y, 2.6, R.cream, { shine: false });
  });
  iced(
    d,
    CX,
    31,
    17,
    5.8,
    18,
    run(
      [
        [25, 11, 5],
        [52, 10, 8],
        [80, 12, 4],
        [106, 11, 9],
        [132, 10, 5],
        [158, 11, 7],
      ],
      3,
    ),
    R.sponge,
    R.cream,
    {},
  );
  round(CX, 50, 18.5, 6.4, 20, 0, (x, y, a) => {
    if (a < 184) ball(d, x, y, 2.2, R.pink, { shine: false });
  });
  round(CX, 50, 22, 7.3, 9, 10, (x, y, a) => {
    if (a < 184 && a > 0) straw(d, x, y + 4);
  });
  round(CX, 30, 13, 4, 8, 20, (x, y) => swirl(d, x, y, R.pink));
  ({ 1: [38], 2: [33, 43], 3: [30, 38, 46] })[n].forEach((x, i) =>
    candle(d, x, i === 1 && n === 3 ? 33 : 31, [R.sea, R.gold, R.green][i], 9),
  );
};
C.cup = d => {
  d.s = 0.5; // it is held in one hand
  const cx = CX;
  obj(
    d,
    (x, y) => y >= 62 && y < 78 && Math.abs(x - cx) <= 12 - (y - 62) * 0.24,
    (x, y) => {
      const q = (x - cx + (x - cx) * (y - 62) * 0.02 + 30) % 4;
      const t = turn((x - cx) / 12);
      return q < 1 ? t - 1 : q < 2 ? t + 1 : t;
    },
    R.sea,
  );
  for (let x = cx - 12; x <= cx + 12; x++) if ((x + 1) % 4 < 2) put(d, x, 61, R.sea[4]);
  [
    [58, 14, 5.4],
    [52, 11, 5],
    [46, 7.6, 4.4],
    [41, 4, 3.4],
  ].forEach(([y, rx, ry], i) => {
    obj(
      d,
      (x, yy) => {
        const w = (x - cx) * 0.14;
        return ((x - cx) / rx) ** 2 + ((yy - y - w) / ry) ** 2 <= 1;
      },
      (x, yy) => {
        const u = (x - cx) / rx,
          v = (yy - y - (x - cx) * 0.14) / ry,
          t = -0.55 * u - 0.75 * v;
        return t > 0.62 ? 5 : t > 0.2 ? 4 : t > -0.25 ? 3 : t > -0.65 ? 2 : 1;
      },
      R.pink,
    );
  });
  for (const [x, y, r] of [
    [29, 58, R.gold],
    [36, 54, R.sea],
    [44, 59, R.green],
    [47, 53, R.gold],
    [33, 49, R.green],
    [41, 47, R.lilac],
    [38, 61, R.lilac],
  ]) {
    put(d, x, y, r[4]);
    put(d, x + 1, y, r[3]);
    put(d, x + 1, y + 1, r[2]);
  }
  straw(d, cx + 6, 45);
  candle(d, cx - 1, 41, R.gold, 9);
};
/* the trolley. one sees its top, so that a cake can stand ON it: REST is how high above the floor the front of a plate comes */
const REST = 20;
const MID = 62, // where its middle is in its picture
  LEFT = MID - 44;
const bare = {};
/* without the handle. foot: 1 for a cake with a small foot, whose shadow is smaller */
const cart = foot => {
  const d = mk(78, 40);
  d.raw = 1;
  const G = R.gold;
  const bar = (x, y, w, h, k = 0) =>
    obj(
      d,
      (i, j) => i >= x && i < x + w && j >= y && j < y + h,
      (i, j) => (w > h ? (j === y ? 4 : j === y + h - 1 ? 1 : 3) : i === x ? 4 : i === x + w - 1 ? 1 : 3) - k,
      G,
    );
  const wheel = (x, y, k) => {
    ball(d, x, y, k ? 2.6 : 3.4, k ? R.rock : R.steel, { shine: false });
    if (!k) ball(d, x, y, 1.1, G, { shine: false });
  };
  /* behind */ bar(20, 20, 2, 12, 1);
  bar(65, 20, 2, 12, 1);
  wheel(21, 33, 1);
  wheel(66, 33, 1);
  /* the lower shelf, with plates and presents */
  obj(
    d,
    poly([
      [17, 25],
      [70, 25],
      [73, 31],
      [14, 31],
    ]),
    (x, y) => (y > 29 ? 1 : 3),
    G,
  );
  bar(13, 30, 61, 2);
  for (let i = 0; i < 3; i++)
    obj(
      d,
      (x, y) => x >= 20 && x <= 32 && y >= 27 - i * 2 && y < 29 - i * 2,
      (x, y) => (y === 27 - i * 2 ? 5 : 2),
      R.white,
    );
  const box = (x, y, w, h, r, b) => {
    obj(
      d,
      (i, j) => i >= x && i < x + w && j >= y && j < y + h,
      (i, j) => (i === x || j === y ? 4 : i > x + w - 3 || j === y + h - 1 ? 1.4 : 3),
      r,
    );
    for (let j = 0; j < h; j++) {
      put(d, x + (w >> 1), y + j, b[4]);
      put(d, x + (w >> 1) + 1, y + j, b[2]);
    }
  };
  box(38, 23, 10, 7, R.berry, G);
  box(53, 24, 12, 6, R.blue, R.cream);
  bar(13, 18, 2, 17);
  bar(72, 18, 2, 17);
  wheel(14, 35.4);
  wheel(73, 35.4);
  /* the top, under a cloth that hangs over the front */
  const top = poly([
    [15, 3],
    [72, 3],
    [77, 19],
    [10, 19],
  ]);
  obj(
    d,
    (x, y) => top(x + 0.5, y + 0.5),
    (x, y) => (!top(x + 0.5, y - 0.5) ? 5 : x > 70 + (y - 3) * 0.3 ? 2 : 3.4),
    R.cream,
  );
  const lace = x => [1, 2, 3, 3, 2, 1][(x - 10) % 6];
  obj(
    d,
    (x, y) => x >= 10 && x <= 76 && y >= 19 && y <= 20 + lace(x),
    (x, y) => (y === 19 ? 5 : y === 20 + lace(x) ? R.pink[2] : (x - 10) % 6 === 5 ? 1 : 2),
    R.cream,
  );
  /* the shadow of the plate */
  for (let y = 4; y < 19; y++)
    for (let x = 12; x < 76; x++)
      if (
        ((x - 45) / (foot ? 13 : 24)) ** 2 + ((y - (foot ? 15.4 : 11.4)) / (foot ? 3.4 : 6.6)) ** 2 <= 1 &&
        top(x + 0.5, y + 0.5)
      )
        put(d, x, y, '#b9a5c9');
  return d;
};
/* hand: [x, y] of whoever pushes it, from the middle of the trolley and from the floor in drawn pixels: the handle reaches up to
   there. Nobody holds it: it stands on its own */
const trolley = (foot = 0, hand = [-46, 14]) => {
  const c = (bare[foot] ||= cart(foot)),
    d = mk(c.w + LEFT, c.h),
    G = R.gold;
  d.raw = 1;
  for (let y = 0; y < c.h; y++) for (let x = 0; x < c.w; x++) d.px[y * d.w + x + LEFT] = c.px[y * c.w + x];
  /* from the lower shelf up to the hand, two pixels thick */
  const [a, b] = [LEFT + 14, 29],
    x1 = Math.max(1, Math.round(MID + hand[0])),
    y1 = Math.max(1, Math.round(39 - hand[1])),
    n = Math.max(Math.abs(x1 - a), Math.abs(y1 - b), 1),
    flat = Math.abs(x1 - a) > Math.abs(y1 - b);
  for (let i = 0; i <= n; i++) {
    const x = Math.round(a + ((x1 - a) * i) / n),
      y = Math.round(b + ((y1 - b) * i) / n);
    dput(d, x, y, G[4]);
    if (flat) dput(d, x, y + 1, G[1]);
    else dput(d, x + 1, y, G[1]);
  }
  ink(d);
  return d;
};
/* The cake somebody has. flame: see mk(). How many years only the one for everybody shows, up to three.
   lights: where its candles burn */
const cake = (id, flame = 1, years = 3) => {
  const d = mk(W, H, flame);
  (C[id] || C.shared)(d, Math.min(3, Math.max(1, years)));
  ink(d);
  return d;
};
/* the candle of the cupcake on its own */
const wick = () => {
  const d = mk(7, 11, 0);
  d.raw = 1;
  candle(d, 3, 9, R.gold);
  for (let x = 1; x < 6; x++) dput(d, x, 10, INK);
  return d;
};
/* What is in it is the hat. The lid is what is above the ribbon, see unpack.js */
const gift = () => {
  const d = mk(21, 21);
  d.raw = 1;
  const at = (x0, x1, y0, y1) => (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1,
    red = (x, y, x0, x1, y1) => (x === x0 ? 4 : x > x1 - 3 || y === y1 ? 2 : 3);
  obj(d, at(3, 17, 11, 19), (x, y) => red(x, y, 3, 17, 19), R.berry);
  obj(d, at(2, 18, 7, 10), (x, y) => (y === 7 ? 4 : red(x, y, 2, 18, 10)), R.berry);
  for (let y = 7; y < 20; y++) [5, 4, 2].forEach((k, i) => dput(d, 9 + i, y, R.gold[k]));
  /* the bow */
  sprite(d, 5, 1, ['.ggg...ggg.', 'gllmg.glmmg', 'gl..mgm..mg', 'gmmmmlmmddg', '.ggggmgggg.', '....gmg....'], {
    g: R.gold[1],
    l: R.gold[5],
    m: R.gold[4],
    d: R.gold[2],
  });
  ink(d);
  return d;
};
export const own = Object.keys(C);
export { MID, REST, cake, gift, trolley, wick };
