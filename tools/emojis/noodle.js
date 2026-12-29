/* Noodle, a fennec. Mostly ears, and they say as much as his face does. */
const { path, oval, group, solid, only, tube, NONE, mix, mouth, letterZ, spark } = require('./kit');
const { face, posed, look } = require('./moods');
const FUR = ['#c98548', '#f0bf7c', '#ffe2ae'],
  PALE = ['#e0cdb2', '#fff4e2'],
  PINK = ['#d9786c', '#f2a493'];
const warm = (st, l) => (st.heat ? l.map(c => mix(c, '#ff3b30', st.heat)) : l);
/* one ear, from where it grows. down: how far it hangs, in degrees */
const ear = (st, side, down = 0, lift = 0) => {
  const c = m.skins(st),
    p = warm(st, PINK),
    w = warm(st, PALE);
  return group(
    `translate(${64 + side * 27} ${50 - lift}) rotate(${side * (20 + down)}) scale(${side} 1)`,
    solid(
      'M-21 12 C-27 -20 -20 -52 -2 -68 C16 -52 28 -22 21 14Z',
      c[1],
      path('M12 20 C22 -10 14 -44 -2 -68 L34 -60 V20Z', c[0], NONE) +
        path('M-11 14 C-17 -14 -12 -38 -2 -51 C9 -38 16 -14 11 14Z', p[1], NONE) +
        path('M4 14 C10 -10 6 -34 -2 -51 C11 -40 18 -14 13 14Z', p[0], NONE) +
        path('M-13 14 C-15 0 -13 -12 -10 -20 C-7 -10 -3 -2 2 8 L2 16Z', w[1], NONE),
    ),
  );
};
/* what the ears do goes with the face */
const hang = st => {
  if (st.ears) return st.ears;
  const k = [st.eyes].flat().filter(Boolean)[0] || {};
  if (['wet'].includes(k.kind) || ['frown', 'wobble', 'wail'].includes(st.mouth)) return [48, 48];
  if (k.kind === 'closed') return [38, 38];
  if ((k.tilt || 0) < -10) return [30, 30];
  if (st.mouth === 'doubt') return [0, 40];
  if ((k.size ?? 1) < 0.6) return [-10, -10];
  return [0, 0];
};
const m = (module.exports = {
  ink: '#17131f',
  blush: '#ff9f9a',
  cheek: [0, 2],
  heat: 0.5,
  skins: st => warm(st, FUR),
  hand: ['#e0cdb2', '#fff4e2'],
  eyes: [
    [40, 72, 13],
    [88, 72, 13],
  ],
  mouth: [64, 105, 0.62],
  bubble: [60, 98],
  nose: [64, 90, 9],
  brain: [64, 34],
  spray: [40, 44],
  wig: [
    [10, 66, 14],
    [118, 66, 14],
    [120, 44, 15],
    [8, 44, 15],
    [40, 26, 14],
    [88, 26, 14],
  ],
  say: st =>
    mouth(
      m,
      st.mouth,
      m.mouth[0],
      m.mouth[1] + (['pog', 'wail', 'grin', 'open'].includes(st.mouth) ? 2 : 0),
      m.mouth[2] * Math.min(1.1, st.loud || 1),
      st.askew || 0,
    ),
  head(st) {
    const c = m.skins(st),
      w = warm(st, PALE),
      [a, b] = hang(st);
    return (
      (st.bare ? ear(st, -1, 56, -8) + ear(st, 1, 56, -8) : ear(st, -1, a) + ear(st, 1, b)) +
      solid(
        'M64 34 C92 34 112 50 114 72 C124 78 126 86 122 94 C112 92 108 96 100 104 C90 116 78 122 64 122 C50 122 38 116 28 104 C20 96 16 92 6 94 C2 86 4 78 14 72 C16 50 36 34 64 34Z',
        c[1],
        path('M84 30 C104 52 104 84 78 126 L130 126 V30Z', c[0], NONE) +
          path('M-4 98 C18 78 34 88 48 88 C54 80 74 80 80 88 C94 88 110 78 132 98 V130 H-4Z', w[1], NONE) +
          path('M132 98 C116 84 104 86 98 90 C98 104 88 118 74 126 H132Z', w[0], NONE) +
          path('M46 42 C52 38 60 37 66 38', 'none', { s: c[2], w: 6 }),
        { s: m.ink },
      ) +
      only(path('M55 86 C57 80 71 80 73 86 C71 93 67 95 64 95 C61 95 57 93 55 86Z', '#2b2028', NONE) + oval(61, 86, 2.6, 1.8, '#8a7480', NONE)) // prettier-ignore
    );
  },
  own: {
    /* no part of him is up, and it isn't going to change today */
    nap: () =>
      path(
        'M-14 112 C-20 74 20 60 44 70 C84 60 140 74 144 112 C146 128 130 134 112 134 H14 C-4 134 -12 126 -14 112Z',
        '#5b8cff',
        {},
      ) +
      only(
        path('M8 74 V132 M44 72 V132 M80 68 V132 M114 76 V132', 'none', { s: '#3f62c9', w: 4 }) +
          path('M-12 102 H142', 'none', { s: '#3f62c9', w: 4 }) +
          [[10, 88, '#ffd45e'], [46, 116, '#ff8fb0'], [82, 86, '#9be8dc'], [118, 114, '#ffd45e']].map(([x, y, f]) => oval(x + 16, y, 7, 7, f, NONE)).join(''), // prettier-ignore
      ) +
      posed(face(m, { eyes: { kind: 'closed' }, mouth: 'small', ears: [52, 62] }), -8, 0.86, 0.8, -8, -18) +
      letterZ(122, 34, 1.1, 8) +
      letterZ(142, 8, 0.8, 14),
    /* it was an important one */
    wire: () => {
      const d = 'M-22 44 C-26 84 -4 124 44 112 M84 112 C124 128 156 96 142 58';
      return (
        posed(face(m, { eyes: look(0.8, 0.5, { lid: 0.28 }), brows: [[5, 8], [5, 8]] }), 0) + // prettier-ignore
        tube(d, '#8b62e0', 9) +
        only(path('M-19 50 C-20 82 0 114 42 108 M88 109 C122 120 148 94 138 62', 'none', { s: '#c9b2ff', w: 3 })) +
        solid(
          'M44 102 C52 96 76 96 84 102 V118 C76 126 52 126 44 118Z',
          '#ffffff',
          path('M57 94 V130 M71 94 V130', 'none', { s: '#b9aecb', w: 3.5 }),
          { s: m.ink },
        ) + // prettier-ignore
        oval(-22, 40, 10, 10, '#e08a3c', {}) +
        oval(142, 52, 10, 10, '#3fa7a0', {}) +
        spark(18, 132, 1) +
        spark(112, 134, 0.8)
      );
    },
  },
});
