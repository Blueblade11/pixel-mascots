/* Dunk, a mallard. His bill is his mouth: flat, wide, and a little turned up at the end. */
const { path, oval, group, solid, only, NONE, mix } = require('./kit');
const { face, posed, look } = require('./moods');
const GREEN = ['#125c47', '#1f9268', '#52c795'],
  RING = ['#c9cfe0', '#ffffff'],
  COAT = ['#5f3022', '#8f4c36'];
const bill = ['#c9821a', '#ffbe3c', '#ffe29a'],
  FELT = ['#1d1a2b', '#3a3650', '#6b6690'];
const m = (module.exports = {
  ink: '#17131f',
  blush: '#ff8fa8',
  cheek: [2, 4],
  heat: 0.75,
  skins: st => (st.heat ? GREEN.map(c => mix(c, '#ff3b30', st.heat)) : GREEN),
  hand: ['#aab0c4', '#e6e9f2'],
  eyes: [
    [56, 38, 13],
    [90, 43, 16],
  ],
  mouth: [34, 70, 1],
  bubble: [22, 92],
  nose: [12, 62, 12],
  brain: [80, 26],
  spray: [46, 26],
  wig: [
    [118, 62, 15],
    [122, 40, 16],
    [110, 18, 16],
    [90, 6, 15],
    [38, 22, 13],
    [52, 8, 14],
  ],
  head(st) {
    const c = this.skins(st),
      [ring, coat] = this.clothes || [RING, COAT];
    return (
      solid(
        'M46 126 C46 114 50 106 56 100 L118 100 C126 106 130 116 131 126Z',
        coat[1],
        path('M108 96 C112 108 114 118 112 130 L140 130 L140 96Z', coat[0], NONE),
      ) +
      solid(
        'M54 92 C74 100 98 100 118 90 C122 96 122 102 120 107 C98 116 72 116 52 107 C50 102 51 96 54 92Z',
        ring[1],
        path('M106 84 C112 96 110 106 106 116 L130 116 L130 84Z', ring[0], NONE),
      ) +
      solid(
        'M54 96 C54 88 48 82 42 72 C30 50 38 26 60 15 C88 2 118 16 122 44 C125 64 118 80 119 94 C98 104 74 104 54 96Z',
        c[1],
        path('M118 14 C134 50 110 84 108 108 L140 108 L140 14Z', c[0], NONE) +
          path('M50 34 C54 24 64 18 76 16', 'none', { s: c[2], w: 6 }),
      )
    );
  },
  say(st) {
    const k = { pog: 1, wail: 0.85, grin: 0.72, open: 0.55, grit: 0.42, o: 0.3 }[st.mouth],
      o = {};
    if (k) {
      const wide = `translate(0 60) scale(1 ${k}) translate(0 -57)`,
        inside = 'M64 44 C42 48 26 46 12 38 C20 62 18 84 16 100 C42 98 64 88 74 68Z';
      const within =
        st.mouth === 'grit'
          ? path('M8 34 L70 50 L74 72 L14 104Z', '#fff', NONE) +
            path('M26 30 V110 M38 30 V110 M50 30 V110 M6 70 H72', 'none', { s: '#6a5f7d', w: 4 })
          : path('M64 74 C48 66 32 74 23 92 C36 98 56 90 66 80Z', '#ff6f86', NONE);
      return group(
        wide,
        solid(inside, '#6d1024', within) +
          solid(
            'M72 66 C54 76 34 88 14 92 C4 96 6 106 18 110 C40 114 56 108 66 98 C74 90 79 80 80 68Z',
            bill[1],
            path('M14 116 C42 112 66 98 82 68 L94 112Z', bill[0], NONE),
          ) +
          solid(
            'M68 32 C52 32 34 28 20 20 C10 14 -2 18 0 28 C4 42 24 52 44 55 C56 57 66 57 72 56Z',
            bill[1],
            path('M-4 32 C20 46 44 50 74 51 L74 66 L-4 66Z', bill[0], NONE) +
              path('M12 23 C28 32 44 37 62 38', 'none', { s: bill[2], w: 4 }),
          ),
      );
    }
    const turn = { frown: -12, wobble: -9, small: -3, smile: 6, smirk: 7 }[st.mouth] || 0;
    const line =
      {
        smile: 'M10 72 C40 80 66 78 80 60',
        smirk: 'M10 72 C40 80 68 76 84 56',
        frown: 'M10 72 C40 66 64 70 76 86',
        wobble: 'M10 72 C24 64 34 80 46 72 C56 64 64 76 74 74',
        doubt: 'M10 74 C32 64 50 80 76 66',
      }[st.mouth] || 'M10 72 C40 75 60 74 74 72';
    return group(
      `rotate(${turn} 74 62)`,
      solid(
        'M72 45 C54 45 40 56 24 58 C10 58 -2 58 -3 67 C-4 77 6 84 22 85 C42 90 62 90 76 84 C82 70 80 56 72 45Z',
        bill[1],
        path(`${line} L84 100 H-6Z`, bill[0], NONE) + path('M14 64 C32 63 46 54 62 52', 'none', { s: bill[2], w: 4 }),
      ) + only(path(line, 'none', o) + oval(46, 60, 3, 2.2, '#8a5210', NONE)),
    );
  },
  own: {
    /* a hat is there to be lifted */
    goodday: () =>
      posed(face(m, { eyes: { kind: 'closed' }, mouth: 'smile', blush: true }), -4) +
      group(
        'translate(80 -8) rotate(14)',
        solid(
          'M-24 0 L-27 -50 C-12 -58 14 -58 28 -50 L24 0Z',
          FELT[1],
          path('M8 -62 L34 -62 L30 4 L10 4Z', FELT[0], NONE) +
            path('M-18 -44 L-16 -20', 'none', { s: FELT[2], w: 5 }) +
            path('M-30 -14 L30 -14 L28 2 L-28 2Z', '#d8434f', NONE),
        ) + solid('M-44 0 C-20 -8 20 -8 44 0 C46 8 40 12 30 12 C12 8 -12 8 -30 12 C-40 12 -46 8 -44 0Z', FELT[1]),
      ) +
      solid(
        'M132 104 C152 78 150 40 130 2 C122 -14 102 -8 108 8 C112 24 112 44 104 66 C108 90 118 102 132 104Z',
        '#e6e9f2',
        path('M130 110 C146 66 142 30 118 -8 L160 -8 L160 110Z', '#aab0c4', NONE),
      ),
    /* what the site in the request was after */
    devil() {
      const black = {
          ...m,
          skins: () => ['#26223a', '#4a4562', '#7d769c'],
          clothes: [
            ['#c4561c', '#ff8b2b'],
            ['#1f1c2b', '#3b3750'],
          ],
        },
        horn = (d, n, c) => solid(d, c[1], path(n, c[0], NONE));
      return (
        /* one behind his head, one on the side of it */
        horn('M58 26 C44 10 42 -8 54 -24 C58 -8 70 2 82 12Z', 'M64 -10 L92 14 L62 30Z', ['#6d1a26', '#a5382a']) +
        posed(
          face(black, {
            eyes: [look(-0.4, 0.2, { size: 0.75, lid: 0.4, tilt: -20 }), look(-0.6, 0.2, { size: 0.75, lid: 0.36, tilt: -20 })],
            mouth: 'smirk',
          }),
          -2,
        ) +
        horn(
          'M98 26 C112 24 120 2 114 -28 C138 -10 146 26 126 44 C114 50 98 42 98 26Z',
          'M112 -30 L156 -30 L150 60 L104 56 C126 40 132 14 112 -30Z',
          ['#d8343f', '#ff9a35'],
        )
      );
    },
  },
});
