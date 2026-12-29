/* Lump, a fat cat on a cushion. A head that is wider than high, and no neck anywhere. */
const { path, oval, group, solid, only, NONE, mix } = require('./kit');
const { face, look } = require('./moods');
const FUR = ['#cf9350', '#f3cd8d', '#ffe9bd'],
  STRIPE = '#c98444',
  PINK = '#f59aa6',
  RED = ['#8f1f38', '#c92f4c', '#f06a7c'],
  GOLD = ['#c98a1c', '#ffd04a', '#fff0a8'];
const GREY = ['#8a84a0', '#b9b4c8'];
/* one of the three who do the work, as far as it looks out from behind something */
const mouse = (x, y, s = 1, turn = 0) =>
  group(
    `translate(${x} ${y}) rotate(${turn}) scale(${s})`,
    [-13, 13]
      .map(a => oval(a, -13, 10, 10, GREY[1], { w: 5 / s, k: s }) + only(oval(a, -12, 5.5, 5.5, '#f5a9b8', NONE)))
      .join('') +
      solid(
        'M-17 6 C-17 -12 17 -12 17 6 C17 18 8 22 0 22 C-8 22 -17 18 -17 6Z',
        GREY[1],
        path('M14 -12 C16 10 4 16 -16 16 V28 H24 V-12Z', GREY[0], NONE),
        { w: 5 / s, k: s },
      ) +
      only(oval(-6, 2, 2.6, 3.6, '#17131f', NONE) + oval(6, 2, 2.6, 3.6, '#17131f', NONE) + oval(0, 10, 3.4, 2.6, '#f0788e', NONE)),
  );
const crown = () =>
  solid(
    'M-28 8 L-34 -26 L-15 -10 L0 -34 L15 -10 L34 -26 L28 8 C12 13 -12 13 -28 8Z',
    GOLD[1],
    path('M12 -40 H44 V20 H16Z', GOLD[0], NONE) + path('M-32 0 C-12 6 12 6 32 0', 'none', { s: GOLD[2], w: 4.5 }),
  ) +
  only(oval(0, -8, 5, 5.6, '#e2435a', NONE) + oval(-19, -4, 3.4, 3.8, '#4f9de0', NONE) + oval(19, -4, 3.4, 3.8, '#4f9de0', NONE));
/* the cushion under the chin, a tassel at each end */
const cushion = y =>
  [-1, 1]
    .map(s => group(`translate(${64 + s * 66} ${y + 6}) scale(${s} 1)`, path('M-4 -4 L10 -9 L15 12 L-1 10Z', GOLD[1], {})))
    .join('') +
  solid(
    `M6 ${y - 8} C40 ${y - 14} 88 ${y - 14} 122 ${y - 8} C134 ${y - 5} 134 ${y + 17} 122 ${y + 20} C88 ${y + 25} 40 ${y + 25} 6 ${y + 20} C-6 ${y + 17} -6 ${y - 5} 6 ${y - 8}Z`,
    RED[1],
    path(`M-8 ${y + 14} C40 ${y + 20} 100 ${y + 18} 138 ${y + 2} V${y + 40} H-8Z`, RED[0], NONE) +
      path(`M8 ${y + 1} C20 ${y - 1} 30 ${y - 2} 42 ${y - 3}`, 'none', { s: RED[2], w: 5 }),
  );
const ears = c =>
  [-1, 1]
    .map(s =>
      group(
        `translate(64 0) scale(${s} 1)`,
        solid('M18 32 C27 18 37 8 50 3 C57 14 60 32 59 52Z', c[1], path('M31 34 C36 25 42 18 48 15 C52 24 53 34 52 46Z', PINK, NONE)),
      ),
    )
    .join('');
const m = (module.exports = {
  ink: '#17131f',
  blush: '#f58a7c',
  cheek: [0, 2],
  heat: 0.6,
  iris: '#7cc443',
  skins: st => (st.heat ? FUR.map(c => mix(c, '#ff2f22', st.heat)) : FUR),
  hand: ['#d9c7ae', '#fffaf0'],
  arm: FUR, // the paw is white, what it hangs on is not
  eyes: [
    [37, 60, 14],
    [91, 60, 14],
  ],
  mouth: [64, 95, 0.72],
  bubble: [46, 90],
  nose: [64, 79, 11],
  brain: [64, 26],
  wig: [
    [0, 84, 14],
    [-3, 64, 15],
    [6, 42, 15],
    [128, 84, 14],
    [131, 64, 15],
    [122, 42, 15],
  ],
  head(st) {
    const c = m.skins(st),
      dark = st.heat ? mix(STRIPE, '#8a1010', 0.5) : STRIPE;
    return (
      ears(c) +
      solid(
        'M64 22 C98 20 118 34 124 58 C134 70 136 92 126 104 C114 118 92 121 64 121 C36 121 14 118 2 104 C-8 92 -6 70 4 58 C10 34 30 20 64 22Z',
        c[1],
        path('M118 26 C130 76 112 108 6 108 V130 H144 V26Z', c[0], NONE) +
          path('M64 18 V38 M46 20 L48 33 M82 20 L80 33', 'none', { s: dark, w: 8 }) +
          path('M-6 74 L12 77 M-6 91 L11 89 M134 74 L116 77 M134 91 L117 89', 'none', { s: dark, w: 6 }) +
          oval(64, 97, 27, 19, mix(c[2], '#fffaf0', 0.55), NONE) +
          path('M18 46 C24 38 30 34 38 31', 'none', { s: c[2], w: 5 }),
      ) +
      only(path('M56 75 C60 73 68 73 72 75 C72 80 67 84 64 84 C61 84 56 80 56 75Z', '#f0788e', { w: 4 }))
    );
  },
  own: {
    /* everything is tucked in, and it is the colour of bread */
    loaf: () =>
      solid(
        'M96 122 C140 126 156 104 148 84 C142 70 126 76 131 87 C135 98 120 104 96 102Z',
        FUR[1],
        path('M90 118 C130 120 148 106 150 80 L170 140 H90Z', FUR[0], NONE),
      ) +
      group('translate(18 2) scale(.72)', ears(FUR)) +
      solid(
        'M10 122 C-4 108 0 62 12 44 C24 24 104 24 116 44 C128 62 132 108 118 122 C100 130 28 130 10 122Z',
        FUR[1],
        path('M112 26 C124 84 100 112 4 112 V140 H140 V26Z', FUR[0], NONE) +
          path('M64 24 V44 M45 27 L47 42 M83 27 L81 42', 'none', { s: STRIPE, w: 8 }) +
          path('M-2 74 L12 77 M-2 91 L12 91 M130 74 L116 77 M130 91 L116 91', 'none', { s: STRIPE, w: 6 }) +
          path('M18 56 C22 48 28 43 36 40', 'none', { s: FUR[2], w: 5 }),
      ) +
      only(
        path('M58 80 C61 79 67 79 70 80 C70 84 67 87 64 87 C61 87 58 84 58 80Z', '#f0788e', { w: 4 }) +
          path('M26 68 C32 77 42 77 48 68 M80 68 C86 77 96 77 102 68', 'none', { w: 6 }) +
          path('M52 91 C56 98 62 97 64 91 C66 97 72 98 76 91', 'none', { w: 5 }) +
          oval(28, 85, 7, 4, m.blush, NONE) +
          oval(100, 85, 7, 4, m.blush, NONE),
      ),
    /* carried, crowned, and still not pleased */
    majesty: () =>
      mouse(20, 150, 1.05) +
      mouse(64, 153, 1.05) +
      mouse(108, 150, 1.05) +
      cushion(110) +
      group(
        'translate(64 107) scale(.9) translate(-64 -118)',
        face(m, { eyes: [look(-0.1, 0.4, { lid: 0.52, tilt: -6 }), look(-0.1, 0.4, { lid: 0.52, tilt: -6 })], mouth: 'frown', loud: 0.8 }),
      ) +
      group('translate(64 22) scale(.86)', crown()),
  },
});
