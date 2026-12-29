/* The surprise button on each mascot's page: something alive that is never quite still. Everything is drawn like the
   mascots, one square at a time. A look draws one frame from { up: 0..1 how far it has come out, wig: ticks of fidgeting
   left, pop: ticks since the press or -1, f: ticks, look: where the eyes go }. */
const SURPRISES = (() => {
  const INK = '#1b1420';
  /* a filled round shape with an outline: half(j) gives half its width at row j */
  const blob = (p, cx, y0, rows, half, fill) => {
    for (let j = 0; j < rows; j++) {
      const a = half(j);
      if (a < 0) continue;
      p.box(cx - a - 1, y0 + j, a * 2 + 3, 1, INK);
    }
    p.box(cx - half(0), y0 - 1, half(0) * 2 + 1, 1, INK);
    p.box(cx - half(rows - 1), y0 + rows, half(rows - 1) * 2 + 1, 1, INK);
    for (let j = 0; j < rows; j++) {
      const a = half(j);
      for (let i = -a; i <= a; i++) p.box(cx + i, y0 + j, 1, 1, fill(i, j, a));
    }
  };
  const sparks = (p, cols, cx, cy) => {
    if (p.pop < 0) return;
    const q = p.pop;
    for (let i = 0; i < 9; i++) {
      const a = (Math.PI * (i + 0.5)) / 9,
        r = 6 + q * 2.6,
        d = q < 6 ? 2 : 1;
      p.box(cx - Math.cos(a) * r * 1.4, cy - Math.sin(a) * r * 0.7 + q * q * 0.08, d, d, cols[i % cols.length]);
    }
  };

  /* Salty: a present that cannot wait */
  const cobble = p => {
    const { w, h, box } = p,
      top = 20,
      up = Math.round(9 * p.up),
      s = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.6)) : 0;
    const slab = (x, y, a, d, base, light, dark) => {
      box(x + 1, y, a - 2, d, INK);
      box(x, y + 1, a, d - 2, INK);
      box(x + 1, y + 1, a - 2, d - 2, base);
      box(x + 1, y + 1, a - 2, 1, light);
      box(x + 1, y + d - 3, a - 2, 2, dark);
    };
    if (up) {
      box(3, top + 1 - up, w - 6, up + 4, '#0f0b14');
      if (up > 5) {
        const k = Math.min(1, (up - 4) / 3);
        for (const u of [0, 8]) {
          const x = w / 2 - 6 + u,
            y = top - 1;
          box(x, y, 5, 5 * k, '#fff');
          if (k > 0.5) {
            box(x + 1 + p.look, y + 1, 3, 3, INK);
            box(x + 2 + p.look, y + 2, 1, 1, '#ff7a33');
          }
        }
      }
    }
    slab(2, top + 4, w - 4, h - top - 5, '#d4531f', '#f07a35', '#a83a14');
    const x = s,
      y = top - up + (p.wig > 0 && !up ? -(p.wig % 2) : 0);
    slab(x, y, w, 6, '#f07a35', '#ffa15e', '#c4481a');
    box(9 + x, y + 1, 5, 4, '#5fd0c0');
    box(9, top + 6, 5, h - top - 10, '#3aa79a');
    for (const [u, v, a, d] of [
      [5, -5, 6, 5],
      [12, -5, 6, 5],
    ]) {
      box(u + x - 1, y + v, a + 2, d, INK);
      box(u + x, y + v - 1, a, d + 2, INK);
      box(u + x, y + v, a, d, '#5fd0c0');
      box(u + x + 2, y + v + 2, a - 4, 1, INK);
    }
    box(10 + x, y - 3, 3, 4, '#b7f3ea');
    sparks(p, ['#ffc04d', '#5fd0c0', '#ff7a33'], w / 2, top);
  };

  /* Rollo: a spotted egg in the leaves. The cap lifts, and each eye looks its own way */
  const rollo = p => {
    const { w, h, box } = p,
      cx = w / 2,
      lean = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.1) * 2) : 0,
      up = Math.round(7 * p.up),
      bottom = h - 1,
      tall = 30,
      cut = 12;
    const half = j =>
      Math.round(17 * Math.sqrt(Math.max(0, 1 - ((j - tall * 0.6) / (tall * (j < tall * 0.6 ? 0.62 : 0.46))) ** 2)));
    const spot = (i, j) =>
      [
        [-9, 9, 3],
        [6, 5, 2],
        [11, 16, 3],
        [-13, 19, 2],
        [-2, 13, 2],
      ].some(([a, b, r]) => (i - a) ** 2 + (j - b) ** 2 <= r * r + 1);
    const shell = (i, j, a) =>
        spot(i, j) ? '#7cb85c' : i < -a + 3 && j < 18 ? '#fffbe8' : i > a - 4 || j > tall - 5 ? '#d9cba0' : '#f3e9c6',
      y = bottom - tall;
    const crack = i => cut + [0, 1, 2, 1, 0, -1, 0, 1][((i % 8) + 8) % 8];
    /* inside */
    if (up) {
      for (let j = -up; j < 3; j++) box(cx - half(cut) + 1, y + cut + j, half(cut) * 2 - 1, 1, '#1d2b1c');
      if (up > 3)
        for (const [u, dx, dy] of [
          [-9, p.look, 0],
          [3, -p.look, p.look],
        ]) {
          const ey = y + cut - up + 3;
          box(cx + u, ey, 7, 7, '#4f8f45');
          box(cx + u + 1, ey - 1, 5, 9, '#4f8f45');
          box(cx + u + 1, ey + 1, 5, 5, '#fff');
          box(cx + u + 2 + dx, ey + 2 + dy, 3, 3, INK);
        }
    }
    blob(
      p,
      cx,
      y,
      tall,
      j => (j < cut - 1 ? -1 : half(j)),
      (i, j, a) => (j < crack(i) && up ? '#1d2b1c' : shell(i, j, a)),
    );
    /* the cap */
    for (let j = 0; j < cut + 3; j++) {
      const a = half(j),
        sx = lean + (up ? 2 : 0),
        t = y - up;
      for (let i = -a - 1; i <= a + 1; i++) {
        if (j >= crack(i)) continue;
        box(cx + i + sx, t + j, 1, 1, Math.abs(i) > a ? INK : shell(i, j, a));
      }
      if (!j) box(cx - a + sx, t - 1, a * 2 + 1, 1, INK);
    }
    if (up) for (let i = -half(cut); i <= half(cut); i++) box(cx + i + lean + 2, y - up + crack(i), 1, 1, INK);
    /* leaves */
    for (let i = 0; i < 11; i++) {
      const x = 3 + i * 6,
        q = [5, 8, 6, 9, 7, 6, 8, 6, 9, 7, 5][i];
      for (let j = 0; j < q; j++) {
        const a = Math.round(Math.sin(((j + 0.6) / q) * Math.PI) * 3);
        box(x - a - 1, h - q + j, a * 2 + 3, 1, INK);
      }
      for (let j = 1; j < q; j++) {
        const a = Math.round(Math.sin(((j + 0.6) / q) * Math.PI) * 3);
        box(x - a, h - q + j, a * 2 + 1, 1, i % 2 ? '#3f8a48' : '#2f6f3c');
      }
      box(x, h - q + 2, 1, q - 2, '#7cc46a');
    }
    sparks(p, ['#7cb85c', '#ff8fb0', '#ffd45e'], cx, y + 4);
  };

  /* Bruno: a yuzu floats in the tub. It is on somebody's head */
  const bruno = p => {
    const { w, h, box } = p,
      cx = w / 2,
      bob = Math.round(Math.sin(p.f / 9)),
      up = Math.round(13 * p.up),
      line = 25,
      hop = p.pop >= 0 ? -Math.round(Math.sin((p.pop / 11) * Math.PI) * 4) : 0,
      tip = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.2) * 2) : 0;
    for (const [x, o] of [
      [10, 0],
      [52, 7],
      [58, 3],
    ])
      for (let j = 0; j < 12; j++) {
        const t = (p.f / 5 + o + j) % 14;
        if (t > 11) continue;
        box(x + Math.round(1.6 * Math.sin((j + p.f / 7 + o) / 2)), line - 3 - j * 1.5, 2, 1, j < 6 ? '#e8dcea' : '#a899b4');
      }
    const top = line + bob - up;
    if (up) {
      for (const s of [-1, 1]) {
        const e = cx + s * 11 - 2 - (s > 0);
        box(e - 1, top - 1, 7, 6, INK);
        box(e, top - 2, 5, 1, INK);
        box(e, top - 1, 5, 5, '#a56e42');
        box(e + 1, top, 3, 3, '#5d3822');
      }
      box(cx - 11, top + 2, 22, 20, INK);
      box(cx - 13, top + 4, 26, 18, INK);
      box(cx - 12, top + 3, 24, 18, INK);
      box(cx - 11, top + 3, 22, 19, '#a56e42');
      box(cx - 12, top + 4, 24, 18, '#a56e42');
      box(cx - 10, top + 3, 20, 1, '#c48c5a');
      const shut = p.f % 40 < 3;
      for (const s of [-1, 1]) {
        const ex = cx + s * 8 - 1;
        box(ex - 1, top + 7, 4, 1, '#6d4429');
        if (!shut) {
          box(ex - 1, top + 8, 4, 3, INK);
          box(ex + (p.look > 0 ? 1 : 0), top + 8, 1, 1, '#fff');
        }
      }
      box(cx - 6, top + 10, 12, 12, '#7d5233');
      box(cx - 4, top + 11, 2, 2, INK);
      box(cx + 2, top + 11, 2, 2, INK);
    }
    const yy = top - 7 + hop,
      yx = cx + tip;
    blob(
      p,
      yx,
      yy,
      9,
      j => [2, 4, 5, 5, 5, 5, 5, 4, 2][j],
      (i, j) => (i < -1 && j < 4 ? '#ffe27a' : i > 2 || j > 6 ? '#e0961e' : '#f7bb35'),
    );
    box(yx, yy - 2, 1, 2, '#5b3a1e');
    box(yx + 1, yy - 3, 4, 2, '#4f8f45');
    /* the water, then the tub in front */
    box(3, line, w - 6, 5, '#4f9fae');
    for (let x = 3; x < w - 3; x++) if ((x + (p.f >> 2)) % 9 < 4) box(x, line, 1, 1, '#bfeef0');
    box(1, line + 2, w - 2, h - line - 3, INK);
    box(2, line + 1, w - 4, h - line - 1, INK);
    box(2, line + 3, w - 4, h - line - 5, '#b57a45');
    box(2, line + 3, w - 4, 1, '#d9a066');
    for (let x = 10; x < w - 4; x += 9) box(x, line + 4, 1, h - line - 6, '#8a5730');
    box(1, line + 5, w - 2, 1, '#5d5a66');
    box(1, h - 5, w - 2, 1, '#5d5a66');
    if (p.pop >= 0)
      for (let i = 0; i < 10; i++) {
        const a = (i / 9) * Math.PI,
          q = p.pop;
        box(
          cx - Math.cos(a) * (8 + q * 2.4),
          line - Math.sin(a) * q * 2.6 + q * q * 0.24,
          2,
          q < 6 ? 2 : 1,
          i % 2 ? '#8fdbe4' : '#e6fbff',
        );
      }
  };

  /* Gus: a button he guards. He comes up behind it, stares, and pecks it before you can */
  const gus = p => {
    const { w, h, box } = p,
      up = Math.round(24 * p.up),
      peck = p.pop >= 0 ? Math.round(Math.sin((Math.min(p.pop, 8) / 8) * Math.PI) * 9) : 0,
      press = p.pop >= 1 && p.pop < 7 ? 3 : 0,
      jig = p.wig > 0 ? p.wig % 2 : 0,
      x = 41,
      top = 26 - up + peck;
    if (up || jig) {
      const y = jig && !up ? 21 : top;
      box(x, y, 11, 24, INK);
      box(x - 1, y + 1, 13, 23, INK);
      box(x, y + 1, 11, 24, '#fbf7ee');
      box(x + 8, y + 2, 3, 23, '#d8d3cf');
      box(x - 9, y + 5, 10, 6, INK);
      box(x - 10, y + 6, 2, 4, INK);
      const wide = p.pop >= 0 ? 1 : 0;
      box(x - 9, y + 6, 10, 2, '#ff9d2e');
      box(x - 9, y + 8 + wide, 9, 2, '#e07a14');
      if (wide) box(x - 8, y + 8, 8, 1, '#8c2038');
      box(x + 2, y + 4, 4, 4, INK);
      box(x + 3 + (p.look < 0 ? -1 : 0), y + 5, 1, 1, '#fff');
      box(x + 1, y + 2, 5, 1, INK);
      box(x + 5, y + 3, 1, 1, INK);
    }
    const by = 20 + press;
    box(5, h - 9, w - 10, 8, INK);
    box(4, h - 8, w - 8, 6, INK);
    box(5, h - 8, w - 10, 6, '#7b8794');
    box(5, h - 8, w - 10, 1, '#b9c4cf');
    box(5, h - 4, w - 10, 2, '#56606c');
    box(9, by, w - 18, h - 8 - by, INK);
    box(8, by + 1, w - 16, h - 9 - by, INK);
    box(9, by + 1, w - 18, h - 10 - by, '#d5343f');
    box(10, by + 1, w - 20, 1, '#ff7a78');
    box(9, by + 2, 1, 4, '#ff7a78');
    box(9, h - 12 + 0, w - 18, 2, '#9c1f33');
    if (p.pop >= 1 && p.pop < 9)
      for (const [a, b, c, d] of [
        [-14, 1, 3, 1],
        [-15, 7, 4, 1],
        [-14, 13, 3, 1],
      ])
        box(x + a - p.pop / 2, 20 - 24 + b + peck, c, d, '#fff');
  };
  /* Moby: a patch of sea with his back in it. He comes up, looks around, and blows the lid off */
  const moby = p => {
    const { w, h, box } = p,
      up = Math.round(13 * p.up),
      bob = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.2) * 2) : 0,
      line = 25,
      y0 = line - 5 - up + bob,
      cx = 31,
      half = j => Math.round(19 * Math.sqrt(Math.max(0, 1 - ((j - 17) / 17.5) ** 2)));
    for (let j = 0; j < line - y0 + 3; j++) {
      const a = half(j);
      box(cx - a - 1, y0 + j, a * 2 + 3, 1, INK);
      if (j) box(cx - a, y0 + j, a * 2 + 1, 1, j < 3 ? '#8fc4ff' : j > 12 ? '#dcefff' : '#4f8fe8');
    }
    if (up > 6) {
      box(cx - 12, y0 + 9, 3, 3, INK);
      box(cx - 12 + (p.look > 0 ? 2 : 0), y0 + 9, 1, 1, '#fff');
      box(cx - 15, y0 + 13, 3, 1, '#f39ab0');
    }
    const tail = 53 + (p.wig > 0 ? p.wig % 2 : 0);
    for (const [i, [a, b]] of [
      [-5, 0],
      [-4, 1],
      [-3, 2],
      [-1, 3],
      [-1, 4],
      [-1, 5],
    ].entries()) {
      const y = line - 6 - Math.round(up / 3) + i;
      box(tail + a - 1, y, 3 - 2 * a > 9 ? 4 : 2 - a * 2, 1, INK);
      if (i < 3) {
        box(tail - a - 2, y, 4, 1, INK);
        box(tail + a, y, 2, 1, '#4f8fe8');
        box(tail - a - 1, y, 2, 1, '#4f8fe8');
      } else box(tail - 1, y, 3, 1, '#4f8fe8');
    }
    if (p.pop >= 0) {
      const q = p.pop,
        high = Math.min(16, q * 4);
      for (let j = 0; j < high && y0 - j > 0; j++) box(cx - 1, y0 - j, 2, 1, j % 3 ? '#8cd0f5' : '#e6f7ff');
      for (const k of [-1, 1])
        for (let i = 1; i < 9; i++)
          box(cx + k * i * 1.6, y0 - high + i * i * 0.22 * (q / 6), 2, 2, i % 2 ? '#e6f7ff' : '#8cd0f5');
    }
    box(1, line, w - 2, h - line - 1, INK);
    box(2, line, w - 4, h - line - 2, '#2f6b94');
    for (let x = 2; x < w - 2; x++) {
      const v = Math.round(Math.sin((x + p.f) / 4));
      box(x, line - 1 + v, 1, 2 - v, '#8cc7dd');
    }
    box(2, h - 5, w - 4, 3, '#24557c');
    for (const [x, y] of [
      [9, 31],
      [24, 36],
      [43, 32],
      [55, 35],
    ])
      box(x, y, 5, 1, '#5fa5c6');
  };
  /* Brick: a low wall, and one of the bricks is him. He pushes up out of it, and a click knocks the dust off */
  const brick = p => {
    const { w, h, box } = p,
      up = Math.round(12 * p.up) + (p.wig > 0 ? p.wig % 3 : 0),
      one = (x, y, a, c, light, dark) => {
        box(x, y, a, 9, INK);
        box(x + 1, y + 1, a - 2, 7, c);
        box(x + 1, y + 1, a - 2, 1, light);
        box(x + 1, y + 7, a - 2, 1, dark);
      };
    const y = 15 - up,
      x = 20;
    box(x + 1, y, 24, 20, INK);
    box(x, y + 1, 26, 18, INK);
    box(x + 1, y + 1, 24, 18, '#d97757');
    box(x + 2, y + 1, 22, 1, '#f2a283');
    box(x + 23, y + 3, 2, 16, '#b4553a');
    for (const a of [x + 6, x + 16]) {
      if (p.wig > 6) box(a, y + 7, 4, 1, INK);
      else {
        box(a + p.look, y + 5, 3, 5, INK);
        box(a + p.look, y + 5, 1, 2, '#fff');
      }
    }
    if (up > 5)
      for (const [a, k] of [
        [x - 5, 1],
        [x + 26, -1],
      ]) {
        const b = 17 - Math.round(up / 2);
        box(a, b, 5, 7, INK);
        box(a + 1, b + 1, 3, 5, '#d97757');
        box(a + 2, b - 2 + (p.f % 8 < 4 ? 1 : 0), 1, 3, INK);
        box(a + 2 - 2 * k, b - 1, 1, 2, INK);
      }
    for (const [a, b, d] of [
      [1, 24, 16],
      [16, 24, 17],
      [32, 24, 17],
      [48, 24, 17],
      [1, 32, 9],
      [9, 32, 17],
      [25, 32, 17],
      [41, 32, 17],
      [57, 32, 8],
    ])
      one(a, b, d, '#8b6f80', '#ad90a0', '#6a5263');
    if (p.pop >= 0)
      for (let i = 0; i < 12; i++)
        box(
          33 + Math.cos(i * 2.4) * (4 + p.pop * 2.4),
          22 - Math.abs(Math.sin(i * 1.7)) * p.pop * 2.2 + p.pop * p.pop * 0.12,
          2,
          2,
          ['#f2a283', '#d97757', '#fff6e6'][i % 3],
        );
  };
  /* Nimbo: an old computer that he lives in. He looks out of the top, and a click makes it rain */
  const nimbo = p => {
    const { w, h, box } = p,
      up = Math.round(13 * p.up) + (p.wig > 0 ? p.wig % 3 : 0),
      y = 14 - up,
      on = p.pop >= 0;
    for (const [c, g] of [
      [INK, 1],
      ['#8196f3', 0],
    ])
      for (const [a, b, d, e] of [
        [20, 6, 27, 14],
        [23, 2, 12, 8],
        [32, 0, 12, 10],
        [17, 9, 33, 8],
      ]) {
        box(a - g + 1, y + b - g, d + g * 2 - 2, e + g * 2, c);
        box(a - g, y + b - g + 1, d + g * 2, e + g * 2 - 2, c);
      }
    box(25, y + 3, 6, 1, '#c3d0ff');
    box(34, y + 1, 6, 1, '#c3d0ff');
    box(24, y + 7, 19, 10, INK);
    box(25, y + 8, 17, 8, '#1b2150');
    for (const a of [28, 36]) {
      if (p.wig > 6 || on) box(a, y + 11, 3, 1, '#8ff0ff');
      else box(a + p.look, y + 10, 3, 4, '#8ff0ff');
    }
    if (on) for (let i = 0; i < 9; i++) box(5 + i * 7, (p.pop * 4 + i * 11) % 24, 1, 3, '#8fd6ff');
    box(9, 22, 48, 16, INK);
    box(8, 23, 50, 14, INK);
    box(9, 23, 48, 14, '#cfc6b8');
    box(9, 23, 48, 1, '#f0e8da');
    box(9, 35, 48, 2, '#a1978a');
    box(50, 26, 4, 2, '#8a8074');
    box(50, 32, 2, 2, p.f % 10 < 5 || p.up ? '#5de08a' : '#3a8a5a');
    box(12, 26, 1, 8, '#a1978a');
    box(14, 26, 1, 8, '#a1978a');
    box(6, 38, 54, 3, INK);
    box(7, 39, 52, 1, '#a1978a');
  };
  /* Nook: his window, with the blinds down. They go up when you come close, and a click is the doorbell: out comes the post */
  const nook = p => {
    const { w, h, box } = p,
      ring = p.pop >= 0 && p.pop < 8 ? (p.pop % 2 ? 1 : -1) : 0,
      x = 12 + ring,
      slat = p.wig > 0 ? 0.25 : 0,
      open = Math.max(p.up, slat),
      low = Math.round(21 * (1 - open));
    box(x + 1, 0, 42, 32, INK);
    box(x, 1, 44, 31, INK);
    box(x + 1, 1, 34, 31, '#f3efe9');
    box(x + 35, 1, 8, 31, '#8f8a86');
    box(x + 1, 1, 42, 2, '#c9c4bd');
    box(x + 7, 5, 22, 25, INK);
    box(x + 8, 6, 20, 23, '#1f1d26');
    const y = p.up > 0.5 ? 10 : 12;
    box(x + 10, y, 16, 30 - y, INK);
    box(x + 11, y + 1, 14, 28 - y, '#5b5a62');
    box(x + 11, y + 1, 14, 1, '#7d7c86');
    for (const a of [x + 12, x + 19]) {
      box(a, y + 5, 5, p.wig > 7 ? 1 : 6, '#ffffff');
      if (p.wig <= 7) box(a + 1 + p.look, y + 7, 2, 4, INK);
    }
    if (p.pop >= 0) box(x + 16, y + 14, 4, 3, INK);
    for (let i = 0; i < low; i++) box(x + 8, 6 + i, 20, 1, i % 3 === 2 ? '#a8842f' : '#f2c46d');
    if (low < 21) box(x + 8, 6 + low, 20, 1, INK);
    box(x + 5, 28, 26, 3, INK);
    box(x + 6, 28, 24, 2, '#c9c4bd');
    if (p.up > 0.5)
      for (const a of [x + 8, x + 23]) {
        box(a, 26, 6, 4, INK);
        box(a + 1, 27, 4, 2, '#7d7c86');
      }
    if (p.pop >= 0)
      for (let i = 0; i < 5; i++) {
        const a = x + 18 + (i - 2) * p.pop * 2.4,
          b = 16 - Math.sin((p.pop + 2) / 5) * 12 + (i % 2) * 5 + p.pop * p.pop * 0.15;
        box(a - 1, b - 1, 8, 6, INK);
        box(a, b, 6, 4, '#fffdf5');
        box(a + 2, b + 1, 2, 1, '#d62f3f');
      }
    box(8, 31, 50, 3, INK);
    box(3, 34, w - 6, 8, INK);
    box(4, 35, w - 8, 6, '#9a6b3f');
    box(4, 35, w - 8, 1, '#c9965e');
    for (let i = 6; i < w - 5; i += 4) box(i, 37, 2, 2, '#7a5230');
  };
  /* Dunk: dinner is served under a silver cover, and it is him. A click, and he hands over the bread */
  const dunk = p => {
    const { w, h, box } = p,
      up = Math.round(14 * p.up),
      tip = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.3)) : 0,
      hop = p.pop >= 0 ? Math.round(Math.sin((p.pop / 11) * Math.PI) * 5) : 0,
      cx = 33,
      foot = 33;
    if (up) {
      /* his head, as far as the cover lets it be seen */
      const y = foot - Math.min(17, up + 3);
      for (const [a, b, c] of [
        [-7, 14, 0],
        [-8, 16, 1],
        [-9, 18, 2],
      ])
        box(cx + a, y + c, b, foot - y - c, INK);
      box(cx - 7, y + 1, 14, foot - y - 1, '#2f8a5c');
      box(cx - 8, y + 3, 16, foot - y - 3, '#2f8a5c');
      box(cx - 5, y + 1, 9, 1, '#5cb884');
      box(cx + 5, y + 4, 3, foot - y - 4, '#1f6446');
      for (const s of [-1, 1]) {
        const e = cx + s * 5 - 1 - (s < 0 ? 1 : 0);
        if (p.f % 44 < 3) box(e, y + 6, 3, 1, INK);
        else {
          box(e, y + 4, 3, 4, INK);
          box(e + (p.look > 0 ? 2 : 0), y + 4, 1, 1, '#fff');
        }
      }
      if (up > 7) {
        box(cx - 5, y + 9, 10, 5, INK);
        box(cx - 4, y + 9, 8, 2, '#f7c64a');
        box(cx - 4, y + 12, 8, 1, '#d8962a');
      }
      if (up > 11) box(cx - 8, foot - 3, 16, 3, '#ffffff');
    }
    /* the cover */
    const base = foot - up - hop;
    for (let j = 0; j < 20; j++) {
      const a = Math.round(20 * Math.sqrt(1 - ((19 - j) / 20.5) ** 2)),
        x = cx + tip,
        y = base - 20 + j;
      box(x - a - 1, y, a * 2 + 2, 1, INK);
      box(x - a, y, a * 2, 1, '#c4ccd8');
      box(x - a + 2, y, Math.max(2, Math.round(a * 0.5)), 1, '#eef3f8');
      box(x + Math.round(a * 0.55), y, a - Math.round(a * 0.55), 1, '#8e9aac');
    }
    box(cx + tip - 9, base - 21, 18, 1, INK);
    box(cx + tip - 22, base - 2, 44, 3, INK);
    box(cx + tip - 21, base - 2, 42, 1, '#eef3f8');
    box(cx + tip - 21, base - 1, 42, 1, '#8e9aac');
    box(cx + tip - 3, base - 26, 6, 6, INK);
    box(cx + tip - 2, base - 25, 4, 4, '#e8b83a');
    box(cx + tip - 2, base - 25, 2, 1, '#fff0a8');
    /* the tray, and a cloth */
    box(3, foot, w - 6, 3, INK);
    box(4, foot, w - 8, 1, '#eef3f8');
    box(4, foot + 1, w - 8, 1, '#8e9aac');
    box(1, foot + 3, w - 2, h - foot - 3, INK);
    box(2, foot + 4, w - 4, h - foot - 5, '#fffaf0');
    for (let x = 4; x < w - 4; x += 6) box(x, foot + 4, 1, h - foot - 5, '#d8d0c4');
    if (p.pop >= 0)
      for (let i = 0; i < 9; i++) {
        const a = (Math.PI * (i + 0.5)) / 9,
          r = 8 + p.pop * 2.8;
        box(
          cx - Math.cos(a) * r * 1.3,
          foot - 6 - Math.sin(a) * r * 0.9 + p.pop * p.pop * 0.12,
          2,
          2,
          ['#e6b06a', '#ffe0a8', '#c98f4e'][i % 3],
        );
      }
  };
  /* Mop: somebody he greets every morning. She is a cactus. Come close and she lifts her hat, and a click makes her bloom */
  const mop = p => {
    const { w, h, box } = p,
      up = Math.round(4 * p.up),
      s = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.4)) : 0,
      hop = p.pop >= 0 ? Math.round(Math.sin((p.pop / 11) * Math.PI) * 4) : 0,
      cx = 33,
      foot = 33;
    /* arms and body: a pillar with round ends, ink first */
    const pillar = (x, y, wide, high, lean) => {
      for (const ink of [1, 0])
        for (let j = -ink; j < high + ink; j++) {
          const end = Math.min(j + ink, high - 1 - j + ink),
            cut = j < high / 2 ? (end < 1 ? 2 : end < 2 ? 1 : 0) : 0,
            at = x + (j < high / 2 ? lean : 0);
          if (ink) box(at + cut - 1, y + j, wide - cut * 2 + 2, 1, INK);
          else {
            box(at + cut, y + j, wide - cut * 2, 1, '#4f9a5c');
            box(at + cut, y + j, 2, 1, '#86c878');
            box(at + wide - cut - 2, y + j, 2, 1, '#2f6e48');
            if (wide > 8 && j > 1) box(at + (wide >> 1), y + j, 1, 1, '#3c8450');
          }
        }
    };
    const wave = p.up > 0.6 ? (p.f >> 2) % 2 : 0;
    pillar(cx - 19 + s, foot - 15, 6, 11, 0);
    box(cx - 18, foot - 8, 12, 6, INK);
    box(cx - 17, foot - 7, 11, 4, '#4f9a5c');
    box(cx - 17, foot - 4, 11, 1, '#2f6e48');
    box(cx - 18 + s, foot - 9, 4, 4, '#4f9a5c');
    pillar(cx + 13 + s, foot - 20 - (up ? 2 : 0) - wave, 6, 13 + (up ? 2 : 0) + wave, 0);
    box(cx + 6, foot - 11, 13, 6, INK);
    box(cx + 6, foot - 10, 12, 4, '#4f9a5c');
    box(cx + 6, foot - 7, 12, 1, '#2f6e48');
    box(cx + 14 + s, foot - 12, 4, 4, '#4f9a5c');
    pillar(cx - 8, foot - 21, 16, 23, s);
    for (const [x, y] of [
      [-6, -13],
      [4, -18],
      [-5, -5],
      [5, -6],
      [2, -11],
      [-17, -11],
      [15, -14],
    ])
      box(cx + x + (y < -11 ? s : 0), foot + y, 1, 2, '#fff6d8');
    /* a face, if you like: two holes a woodpecker made. They only show when nobody but you looks */
    if (p.up > 0.3)
      for (const e of [-5, 3])
        if (p.f % 50 > 2) {
          box(cx + e + s, foot - 15, 3, 3, INK);
          box(cx + e + s + (p.look > 0 ? 2 : p.look < 0 ? 0 : 1), foot - 15, 1, 1, '#fff');
        } else box(cx + e + s, foot - 14, 3, 1, INK);
    /* flowers, for a moment */
    if (p.pop >= 0)
      for (const [x, y] of [
        [-17, -17],
        [15, -22],
        [-10, -13],
        [8, -16],
      ]) {
        box(cx + x - 1, foot + y, 5, 3, INK);
        box(cx + x, foot + y - 1, 3, 5, INK);
        box(cx + x, foot + y, 3, 3, '#f47aa8');
        box(cx + x + 1, foot + y + 1, 1, 1, '#ffe48a');
      }
    /* her hat */
    const y = foot - 22 - up - hop,
      x = cx + s * 2;
    box(x - 14, y, 28, 4, INK);
    box(x - 13, y + 1, 26, 2, '#f0d08a');
    box(x - 13, y + 2, 26, 1, '#c89a50');
    box(x - 8, y - 6, 16, 7, INK);
    box(x - 7, y - 7, 14, 1, INK);
    box(x - 7, y - 6, 14, 6, '#f0d08a');
    box(x - 7, y - 6, 3, 6, '#fff0c0');
    box(x + 5, y - 6, 2, 6, '#c89a50');
    box(x - 7, y - 2, 14, 3, '#d8563c');
    box(x + 3, y - 4, 4, 4, '#f47aa8');
    box(x + 4, y - 3, 1, 1, '#ffe48a');
    /* the pot */
    box(cx - 14, foot, 28, 5, INK);
    box(cx - 13, foot + 1, 26, 3, '#d8703c');
    box(cx - 13, foot + 1, 26, 1, '#f4a05c');
    box(cx + 9, foot + 1, 4, 3, '#a84a28');
    for (let j = 0; j < h - foot - 5; j++) {
      const a = 11 - (j >> 2);
      box(cx - a - 1, foot + 5 + j, a * 2 + 2, 1, INK);
      if (j < h - foot - 6) {
        box(cx - a, foot + 5 + j, a * 2, 1, j === 3 || j === 4 ? '#f8e4bc' : '#c8602f');
        box(cx + a - 3, foot + 5 + j, 3, 1, j === 3 || j === 4 ? '#c8a878' : '#98401f');
      }
    }
    sparks(p, ['#f47aa8', '#ffe48a', '#ffffff'], cx, foot - 14);
  };
  /* Lump: a box was left open for a moment, and now it is taken. A click, and the staff looks out as well */
  const lump = p => {
    const { h, box } = p,
      up = Math.round(15 * p.up),
      push = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.4)) : 0,
      cx = 33,
      rim = 22;
    /* the back of the box, and its flaps */
    box(9, rim - 3, 48, 6, INK);
    box(10, rim - 2, 46, 5, '#7a5230');
    if (up) {
      const y = rim - up + 2;
      /* two ears, a head that is wider than high, and eyes that are not impressed */
      for (const s of [-1, 1])
        for (let j = 0; j < 7; j++) {
          const a = Math.max(1, j),
            x = cx + s * 11;
          box(x - (s < 0 ? 2 : a - 2) - 1, y - 6 + j, a + 2, 1, INK);
          box(x - (s < 0 ? 2 : a - 2), y - 6 + j, a, 1, j > 2 && j < 6 ? '#f0a0a0' : '#f0c987');
        }
      for (let j = 0; j < rim - y + 2; j++) {
        const a = Math.min(18, 13 + j * 1.6) | 0;
        box(cx - a - 1, y + j, a * 2 + 2, 1, INK);
        if (!j) continue;
        box(cx - a, y + j, a * 2, 1, '#f0c987');
        box(cx + a - 4, y + j, 4, 1, '#d39a58');
      }
      for (const x of [-4, 0, 4]) box(cx + x - 1, y + 1, 2, 3, '#d39a58');
      for (const s of [-1, 1]) {
        const e = cx + s * 8 - 3;
        box(e, y + 6, 6, 1, INK);
        if (p.f % 46 > 3) {
          box(e, y + 7, 6, 2, '#8fd05a');
          box(e + 2 + p.look, y + 7, 2, 2, INK);
          box(e, y + 9, 6, 1, INK);
        }
      }
      if (up > 9) {
        box(cx - 1, y + 9, 3, 1, '#f08a9a');
        box(cx - 3, y + 11, 7, 1, INK);
      }
    }
    /* three of them, one after the other */
    if (p.pop >= 0)
      [12, 33, 53].forEach((x, i) => {
        const t = p.pop - i,
          high = Math.round(12 * Math.sin((Math.min(9, Math.max(0, t)) / 9) * Math.PI)),
          y = rim + 3 - high;
        if (high < 2) return;
        for (const s of [-1, 1]) {
          box(x + s * 4 - 2, y - 2, 5, 5, INK);
          box(x + s * 4 - 1, y - 1, 3, 3, '#f0a0b0');
        }
        box(x - 4, y + 1, 9, high + 2, INK);
        box(x - 3, y + 1, 7, high + 2, '#a9a3b8');
        box(x - 2, y + 3, 1, 2, INK);
        box(x + 2, y + 3, 1, 2, INK);
        box(x, y + 5, 1, 1, '#f08a9a');
      });
    /* the front of the box */
    const x = 7 + push;
    box(x, rim + 2, 52, h - rim - 2, INK);
    box(x + 1, rim + 3, 50, h - rim - 4, '#c8935a');
    box(x + 1, rim + 3, 50, 1, '#e8bd88');
    box(x + 1, h - 3, 50, 2, '#9c6a3c');
    box(x + 44, rim + 4, 7, h - rim - 5, '#b07c48');
    for (const [a, b] of [
      [x - 6, 10],
      [x + 48, 10],
    ]) {
      box(a, rim + 1, b, 5, INK);
      box(a + 1, rim + 2, b - 2, 3, '#dca870');
    }
    box(x + 22, rim + 3, 7, h - rim - 4, '#e8d2a4');
    for (let i = 0; i < 3; i++) box(x + 8 + i * 4, h - 9, 1, 4, '#7a5230');
    if (p.pop >= 0)
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * (i + 0.5)) / 8,
          r = 9 + p.pop * 2.6;
        box(
          cx - Math.cos(a) * r * 1.4,
          rim - Math.sin(a) * r * 0.8 + p.pop * p.pop * 0.12,
          2,
          2,
          ['#c8935a', '#f0c987', '#ffd45e'][i % 3],
        );
      }
  };
  /* Noodle: a duvet with somebody under it. The ears come up first, and they turn towards you. A click is an alarm clock */
  const noodle = p => {
    const { w, h, box } = p,
      up = 4 + Math.round(9 * p.up),
      tw = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.4) * 2) : 0,
      jump = p.pop >= 0 ? Math.round(Math.sin((p.pop / 11) * Math.PI) * 3) : 0,
      cx = 33,
      line = 27,
      top = line - up - jump;
    /* the ears are never quite under it */
    for (const s of [-1, 1]) {
      const tall = 13,
        foot = top + 4,
        lean = 0.45 + (p.up > 0.6 ? 0 : 0.25);
      const at = j => cx + s * (6 + j * lean) + (j / tall) * (tw + (p.up > 0.6 ? p.look : 0)),
        half = j => [4, 5, 5, 5, 5, 4, 4, 3, 3, 2, 1, 1, 0][j] ?? 0;
      for (let j = 0; j < tall; j++) box(at(j) - half(j) - 1, foot - j - 1, half(j) * 2 + 3, 3, INK);
      for (let j = 0; j < tall; j++) {
        box(at(j) - half(j), foot - j, half(j) * 2 + 1, 1, '#f0bf7c');
        if (half(j) > 1 && j < tall - 2) box(at(j) - half(j) + 1, foot - j, half(j) * 2 - 1, 1, j < 4 ? '#fff4e2' : '#f2a493');
        box(at(j) + half(j), foot - j, 1, 1, '#c98548');
      }
    }
    const round = [6, 8, 10, 11, 11, 12, 12, 12, 13, 15, 14, 12, 10];
    if (up || jump) {
      for (let j = 0; j < 13 && top + j < line + 4; j++) box(cx - round[j] - 1, top + j - (j ? 0 : 1), round[j] * 2 + 2, j ? 1 : 2, INK);
      for (let j = 1; j < 13 && top + j < line + 4; j++) {
        box(cx - round[j], top + j, round[j] * 2, 1, j > 8 ? '#fff4e2' : '#f0bf7c');
        box(cx + round[j] - 2, top + j, 2, 1, j > 8 ? '#e0cdb2' : '#c98548');
      }
      box(cx - 5, top + 1, 7, 1, '#ffe2ae');
      box(cx - 4, top + 8, 8, 5, '#fff4e2');
      const wide = p.pop >= 0;
      for (const s of [-1, 1]) {
        const e = cx + s * 7 - 2;
        if (wide) {
          box(e, top + 4, 4, 5, INK);
          box(e + 1, top + 5, 1, 1, '#fff');
        } else if (p.f % 46 < 4) box(e, top + 7, 4, 1, INK);
        else {
          box(e, top + 5, 4, 1, INK);
          box(e, top + 6, 4, 2, '#fff');
          box(e + 1 + (p.look > 0 ? 1 : p.look < 0 ? -1 : 0), top + 6, 2, 2, INK);
        }
      }
      box(cx - 1, top + 9, 3, 2, INK);
      /* and his neck, as far down as the duvet */
      if (top + 13 < line + 2) {
        box(cx - 10, top + 13, 20, line + 2 - top - 13, INK);
        box(cx - 9, top + 13, 18, line + 2 - top - 13, '#f0bf7c');
        box(cx - 5, top + 13, 10, line + 2 - top - 13, '#fff4e2');
        for (const s of [-1, 1]) box(cx + s * 11 - 3, top + 13, 6, 1, INK);
      }
    }
    /* the duvet, with a hump where the rest of him is */
    const SQ = ['#5b8cff', '#ff9fb6', '#ffd45e', '#6fd0b8', '#a07cf4', '#ff9a5c'];
    const hump = x => line - Math.round(3 * Math.sin((x / (w - 1)) * Math.PI) + (x > 40 ? 3 * Math.sin(((x - 40) / 25) * Math.PI) : 0));
    for (let x = 1; x < w - 1; x++) box(x, hump(x) - 1, 1, h - hump(x) + 1, INK);
    for (let x = 2; x < w - 2; x++)
      for (let y = hump(x); y < h - 1; y++) {
        const c = SQ[(Math.floor(x / 11) + Math.floor((y - 20) / 8) * 2) % 6];
        box(x, y, 1, 1, y === hump(x) ? '#ffffff' : c);
        if (y > hump(x) && (x % 11 === 0 || (y - 20) % 8 === 0)) box(x, y, 1, 1, '#17131c40');
      }
    if (p.up < 0.3 && p.pop < 0) {
      const z = (p.f >> 3) % 3;
      box(52, 8 - z, 6, 1, '#cfc4f0');
      box(55, 9 - z, 2, 1, '#cfc4f0');
      box(53, 10 - z, 2, 1, '#cfc4f0');
      box(52, 11 - z, 6, 1, '#cfc4f0');
    }
    if (p.pop >= 0)
      for (const s of [-1, 1])
        for (let i = 0; i < 3; i++) box(cx + s * (22 + i * 3 + p.pop * 0.7), 10 + i * 6 - (i === 0 ? p.pop * 0.4 : 0), 4, 2, ['#ffd45e', '#ff7a5c', '#ffd45e'][i]);
  };
  const draw = { cobble, rollo, bruno, gus, moby, brick, nimbo, nook, dunk, mop, lump, noodle };
  return { draw };
})();
/* press: what a click does. still: no movement for people who asked for none. who: whose page this is */
const surprise = (press, still, who = 'cobble') => {
  const w = 66,
    h = 42,
    b = document.createElement('button'),
    c = document.createElement('canvas'),
    t = document.createElement('span'),
    g = c.getContext('2d');
  b.type = 'button';
  b.className = `surprise ${who}`;
  c.width = w;
  c.height = h;
  t.textContent = 'Surprise me';
  b.append(c, t);
  const box = (x, y, a, d, col) => {
    g.fillStyle = col;
    g.fillRect(Math.round(x), Math.round(y), a, d);
  };
  let look = 0,
    k = 0,
    aim = 0,
    wig = 0,
    pop = -1,
    f = 0,
    on = false;
  const steams = who === 'bruno' && !still; // his bath steams all the time
  const draw = () => {
    g.clearRect(0, 0, w, h);
    SURPRISES.draw[who]({ w, h, box, up: k, wig, pop, f, look });
  };
  const step = () => {
    f++;
    k += Math.sign(aim - k) * Math.min(0.25, Math.abs(aim - k));
    if (wig > 0) wig--;
    if (pop >= 0 && ++pop > 11) pop = -1;
    look = aim ? [0, 1, 1, 0, -1, -1][(f >> 3) % 6] : 0;
    draw();
    if (aim || k || wig > 0 || pop >= 0) setTimeout(step, 50);
    else on = false;
  };
  const go = () => {
    if (still) {
      k = aim;
      draw();
    } else if (!on) {
      on = true;
      step();
    }
  };
  b.onpointerenter = b.onfocus = () => {
    aim = 1;
    go();
  };
  b.onpointerleave = b.onblur = () => {
    aim = 0;
    go();
  };
  b.onclick = () => {
    pop = still ? -1 : 0;
    go();
    press();
  };
  if (!still)
    setInterval(() => {
      if (!document.hidden && !aim && !on) {
        wig = 10;
        go();
      }
    }, 7000); // it cannot sit still
  if (steams)
    setInterval(() => {
      if (!document.hidden && !on) {
        f++;
        draw();
      }
    }, 110);
  draw();
  return b;
};
