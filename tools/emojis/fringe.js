/* Fringe, a llama. His wool hangs over his eyes; only what goes to his heart, or right through him, lifts it. */
const { path, oval, group, solid, only, tube, NONE, mix, eye, mouth, spark } = require('./kit');
const { face, posed, look } = require('./moods');
const WOOL = ['#a84e22', '#d8743c', '#f0a266'],
  FACE = ['#dcc3a0', '#fff0d8', '#ffffff'];
const warm = (st, l) => (st.heat ? l.map(c => mix(c, '#ff3b30', st.heat)) : l);
/* what makes him look at last */
const open = st => {
  const k = [st.eyes].flat().filter(Boolean);
  return k.some(e => ['heart', 'wet', 'squeeze'].includes(e.kind) || (e.size && e.size < 0.6));
};
const ear = (x, y, turn, c) =>
  group(
    `translate(${x} ${y}) rotate(${turn})`,
    solid(
      'M-13 22 C-20 -4 -12 -28 4 -36 C16 -24 18 0 12 22Z',
      c[1],
      path('M-5 20 C-9 0 -4 -16 4 -24 C9 -12 9 4 6 20Z', '#f4b8a0', NONE),
    ),
  );
const DOWN =
    'M22 44 C14 26 28 10 44 14 C52 0 76 -2 86 10 C104 4 122 20 116 40 C124 54 116 68 106 72 C102 80 92 80 88 73 C82 84 70 82 67 74 C60 84 48 82 46 73 C38 80 26 76 27 66 C18 62 16 52 22 44Z',
  UP =
    'M18 30 C6 14 18 -6 38 -2 C46 -18 72 -20 84 -8 C102 -16 124 2 118 20 C126 32 112 44 100 36 C92 44 80 42 74 34 C66 42 52 42 46 34 C38 44 20 42 18 30Z';
const fringe = (st, c) => {
  const up = open(st);
  return solid(
    up ? UP : DOWN,
    c[1],
    up
      ? path('M8 34 C40 22 90 30 128 20 V60 H0Z', c[0], NONE) +
          path('M34 8 C40 0 48 -2 54 0 M72 -4 C80 -4 88 0 92 6 M24 16 C22 10 26 6 30 4', 'none', { s: c[2], w: 6 })
      : path('M10 64 C30 52 40 70 58 62 C74 72 90 58 126 60 V100 H0Z', c[0], NONE) +
          path(
            'M36 26 C32 36 32 46 34 54 M58 18 C54 32 54 44 57 56 M82 18 C82 32 80 44 78 56 M102 28 C104 38 102 48 99 55',
            'none',
            { s: c[2], w: 6 },
          ) +
          path('M46 40 C44 54 45 64 46 72 M68 38 C66 54 66 66 67 73 M91 38 C92 52 90 64 88 72', 'none', { s: c[0], w: 4 }),
  );
};
const m = (module.exports = {
  ink: '#17131f',
  blush: '#ff9f8a',
  cheek: [0, 8],
  heat: 0.45,
  brows: false,
  skins: st => warm(st, WOOL),
  hand: WOOL.slice(0, 2),
  eyes: [
    [44, 52, 13],
    [84, 52, 15],
  ],
  mouth: [44, 96, 0.8],
  bubble: [12, 92],
  nose: [26, 80, 10],
  brain: [70, 12],
  spray: [30, 40],
  wig: [
    [16, 44, 15],
    [122, 44, 16],
    [120, 20, 16],
    [100, -2, 15],
    [18, 18, 14],
    [40, -2, 14],
  ],
  /* under the wool there is nothing to see of them */
  eye: (st, ...a) => (open(st) ? eye({ ...m, eye: null }, st, ...a) : ''),
  head(st) {
    const c = m.skins(st);
    return (
      ear(28, 20, -20, c) +
      ear(102, 16, 16, c) +
      solid(
        'M24 62 C20 32 42 16 68 16 C98 16 116 36 112 66 C110 86 112 104 120 124 H50 C40 116 26 92 24 62Z',
        c[1],
        path('M100 20 C108 60 88 92 98 130 L130 130 V20Z', c[0], NONE),
      ) +
      (st.mouth ? '' : m.say(st))
    );
  },
  say(st) {
    const c = m.skins(st),
      f = warm(st, FACE),
      loud = ['pog', 'grin', 'open', 'wail', 'grit'].includes(st.mouth);
    return (
      solid(
        `M14 84 C14 66 32 60 50 62 C70 62 80 74 78 90 C77 ${loud ? 116 : 106} 64 ${loud ? 124 : 112} 46 ${loud ? 124 : 112} C26 ${loud ? 124 : 112} 14 104 14 84Z`,
        f[1],
        path('M62 58 C70 84 58 112 34 128 L90 128 V58Z', f[0], NONE),
      ) +
      only(path('M34 76 C36 70 52 70 54 76 C52 82 47 84 44 84 C41 84 36 82 34 76Z', '#4a2c30', NONE)) +
      mouth(m, st.mouth || 'small', m.mouth[0], m.mouth[1] + (loud ? 4 : 0), m.mouth[2] * (st.loud || 1), st.askew || 0) +
      group(open(st) ? 'translate(0 -5)' : '', fringe(st, c)) +
      /* a look from between two locks */
      ([st.eyes].flat()[1]?.low
        ? group(
            'translate(38 52) scale(0.9 0.8)',
            eye({ ...m, eye: null }, st, 0, 0, 17, 1, { ...st.eyes[1], px: -0.6, lid: 0.3 }),
          )
        : '')
    );
  },
  own: {
    /* there was a post */
    bonk: () =>
      posed(face(m, { eyes: { kind: 'squeeze' }, mouth: 'wobble', loud: 0.9 }), 10, 0.94, 1.04, 6) +
      tube('M4 -14 V134', '#8a94ac', 20) +
      only(path('M-1 -10 V130', 'none', { s: '#c9d2e6', w: 5 })) +
      spark(-20, 46, 1.2) +
      spark(-24, 92, 0.9) +
      spark(30, 6, 1),
    spit: () =>
      posed(face(m, { eyes: look(0, 0), mouth: 'o', loud: 1.3 }), 5, 1.03, 0.98) +
      path('M4 96 C-10 88 -22 92 -30 100 C-22 108 -8 108 4 100Z', '#b9ecc8', {}) +
      oval(-44, 80, 7, 7, '#b9ecc8', {}) +
      oval(-40, 118, 6, 6, '#b9ecc8', {}),
  },
});
