/* The room of each mascot in the house on the website. The room itself is 134 pixels wide and stands in the middle; walls, floor
   and what is in EXTRA go on to both sides. */
import { INK, T, hash, mix, sheet, tones } from './brushes.js';
import {
  SIDE,
  W,
  WALL,
  barrel,
  beam,
  board,
  books,
  dim,
  frame,
  hole,
  lamp,
  lantern,
  night,
  pane,
  plant,
  portrait,
  rack,
  rug,
  shelves,
  under,
  view,
  walls,
  wide,
} from './furniture.js';
import { further, catHead } from './bays.js';

/* first the walls, then what stands to the left and right, and what is high up */
const shell = (p, id, o) => {
  wide(p, () => walls(p, o));
  EXTRA[id](p);
  further(p, id);
};

/* ---- Salty: a wizard's study with a fire that is part of the rock ---- */
function cobble(p) {
  shell(p, 'cobble', {
    tile: 18,
    wall: [
      '#4a3a4a',
      q => {
        for (let r = 0; r < 9; r++)
          for (let i = -1; i < W / 20; i++) {
            const x = i * 20 + (r % 2) * 10,
              y = r * 9,
              c = mix('#4f3f50', '#5d4a5a', hash(r * 9 + i));
            q.rect(x, y, 19, 8, c);
            q.rect(x, y, 19, 1, mix(c, '#d8b0b0', 0.22));
            q.rect(x, y + 7, 19, 1, mix(c, INK, 0.3));
            q.rect(x + 19, y, 1, 9, '#33273a');
            q.rect(x, y + 8, 20, 1, '#33273a');
            if (hash(r * 5 + i * 3) > 0.7) q.rect(x + 4 + hash(i) * 8, y + 3, 3, 1, mix(c, INK, 0.25));
          }
      },
    ],
    skirt: '#3c2f3e',
    floor: '#4b4450',
    stone: true,
  });
  beam(p, '#5b3a2a');
  /* it is always night where he looks out */
  night(p, 67, 27);
  shelves(p, 5, 18, 34, 59, '#6e4429', [
    (x, y, w) => {
      books(p, x + 1, y, w - 12, 11);
      p.part(t => t.ell(x + w - 6, y - 5, 4, 4, '#6fd0e8'));
      p.put(x + w - 8, y - 7, '#ffffff');
      p.block(x + w - 9, y - 2, 6, 2, '#c99b3e');
    },
    (x, y, w) => {
      for (const [i, c] of [
        [2, '#5fd06a'],
        [10, '#d85fc0'],
        [18, '#ffb23e'],
      ]) {
        p.part(t => {
          t.rect(x + i + 1, y - 9, 2, 3, '#cfe6ee');
          t.ell(x + i + 1.5, y - 4, 3, 3, c);
          t.rect(x + i, y - 5, 1, 2, '#ffffff');
        });
        p.rect(x + i + 1, y - 10, 2, 1, '#8a5a34');
      }
    },
    (x, y, w) => books(p, x + 1, y, w - 2, 31),
    (x, y) => {
      for (let i = 0; i < 4; i++)
        p.part(
          t => (
            t.rect(x + 2 + i * 6, y - 4, 4, 4, '#e8d6ac'),
            t.rect(x + 2 + i * 6, y - 4, 1, 4, '#fff6dc'),
            t.rect(x + 3 + i * 6, y - 3, 2, 2, '#b99a68')
          ),
        );
    },
  ]);
  /* the fireplace */
  under(p, 84, 81, 46);
  p.block(90, T + 6, 32, 36 - T, '#5d5564');
  for (let y = 37; y > T + 7; y -= 8) {
    p.rect(91, y, 30, 1, '#3f3946');
    p.rect(y % 16 === 5 ? 100 : 111, y - 7, 1, 7, '#3f3946');
  }
  p.block(86, 48, 40, 32, '#6b6272');
  for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) p.rect(86 + i * 9 + (r % 2) * 4, 49 + r * 8, 1, 7, '#474050');
  for (let r = 1; r < 4; r++) p.rect(86, 48 + r * 8, 40, 1, '#474050');
  p.part(t => {
    t.ell(106, 64, 13, 11, '#1a1014');
    t.rect(93, 64, 27, 16, '#1a1014');
  });
  p.glow(106, 78, 22, 22, '#ff6a20', 0.9);
  p.wood(96, 76, 20, 4, '#5a3420');
  p.block(83, 42, 46, 5, '#7c7284');
  for (const [x, h] of [
    [88, 9],
    [93, 6],
  ]) {
    p.part(t => (t.rect(x, 42 - h, 3, h, '#f4e8cc'), t.rect(x + 2, 42 - h, 1, h, '#cdb890')));
    p.rect(x + 1, 39 - h, 1, 2, '#ffd45e');
    p.glow(x + 1, 39 - h, 12, 12, '#ffb84a', 0.6);
  }
  p.part(t =>
    t.art(111, 32, ['.ww.', 'wwww', 'wkwk', 'wwww', '.ww.', 'gggg', 'gggg'], { w: '#e9e2d2', k: '#3a2f3a', g: '#8a3428' }),
  );
  p.part(t => t.art(119, 34, ['..e..', '.eee.', 'eedde', '.eee.', 'ggggg'], { e: '#b48cff', d: '#e6d3ff', g: '#c99b3e' }));
  p.glow(106, 82, 60, 34, '#ff8a3a', 0.5);
  dim(p, 0.42);
}

/* ---- Rollo: half jungle, half desk ---- */
function rollo(p) {
  shell(p, 'rollo', {
    tile: 30,
    wall: [
      '#2f7258',
      q => {
        for (let r = 0; r < 6; r++)
          for (let i = 0; i < W / 16 + 1; i++) {
            const x = i * 16 + (r % 2) * 8,
              y = r * 15 + 4;
            for (const [a, b] of [
              [0, 0],
              [1, -1],
              [2, -2],
              [3, -3],
              [1, 0],
              [2, -1],
            ])
              (q.put(x + a, y + b, '#3f8a68'), q.put(x - a, y + b, '#3f8a68'));
            q.rect(x, y - 1, 1, 5, '#276349');
          }
      },
    ],
    skirt: '#7a5236',
    floor: '#a3703f',
  });
  beam(p, '#7a5236');
  pane(p, 49, 14, 32, 30, '#e2d3ae', t => {
    view(t, ['#8fd2e6', '#b4e4e2', '#d6f0d8']);
    t.ell(7, 24, 9, 8, '#5fa85a');
    t.ell(20, 25, 11, 7, '#4b9150');
    t.ell(5, 8, 3, 1.5, '#ffffff');
  });
  /* the desk: his graph is on the screen */
  under(p, 86, 81, 44);
  p.wood(88, 62, 4, 19, '#8a5c38');
  p.wood(124, 62, 4, 19, '#8a5c38');
  p.wood(108, 62, 16, 13, '#96653f');
  p.rect(108, 68, 16, 1, '#5b3a24');
  p.rect(115, 65, 3, 1, '#ffd45e');
  p.rect(115, 71, 3, 1, '#ffd45e');
  p.wood(84, 58, 48, 4, '#b07a4a');
  p.block(105, 54, 8, 4, '#4b5160');
  p.block(92, 31, 35, 23, '#4b5160');
  p.rect(94, 33, 31, 18, '#16202b');
  const node = (x, y, w, h, c) => (p.rect(x, y, w, h, '#33424f'), p.rect(x, y, w, 2, c));
  p.line(
    [
      [103, 38],
      [107, 38],
      [108, 43],
      [111, 43],
    ],
    '#ffd45e',
  );
  p.line(
    [
      [103, 46],
      [107, 46],
      [108, 44],
      [111, 44],
    ],
    '#7fd858',
  );
  p.line(
    [
      [119, 41],
      [121, 41],
      [121, 47],
    ],
    '#ff8fc0',
  );
  node(96, 35, 7, 6, '#7fd858');
  node(96, 43, 7, 6, '#5fc8e8');
  node(111, 39, 8, 8, '#d79aff');
  node(118, 47, 6, 3, '#ff8fc0');
  p.glow(109, 42, 34, 26, '#7ff0c0', 0.25);
  p.part(t => (t.rect(87, 53, 4, 5, '#e85f5f'), t.rect(87, 53, 1, 5, '#ff9a8a'), t.put(91, 55, '#e85f5f')));
  /* a big green corner */
  plant(p, 14, 82, '#c4643c', '#4f9f4a', 34, 3);
  plant(p, 31, 84, '#d8b26a', '#7fb84a', 15, 9);
  board(p, 5, 30, 26, '#8a5c38');
  p.part(t => (t.rect(9, 24, 6, 6, '#e8e0cc'), t.rect(9, 24, 1, 6, '#ffffff'), t.rect(14, 24, 1, 6, '#b8ab90')));
  for (const [x, y] of [
    [9, 21],
    [11, 19],
    [13, 21],
    [12, 22],
    [10, 22],
  ])
    p.part(t => t.rect(x, y, 2, 2, '#63b552'));
  p.part(
    t => (
      t.ell(23, 26, 3.5, 3.5, '#e0567a'),
      t.line(
        [
          [20, 25],
          [26, 28],
        ],
        '#ff9db4',
      ),
      t.line(
        [
          [21, 28],
          [25, 23],
        ],
        '#ff9db4',
      )
    ),
  );
  /* the branch across the room, and what hangs from it */
  wide(p, () => {
    p.part(t => {
      for (let x = 0; x < W; x++) {
        const y = T + 9 + Math.round(1.5 * Math.sin(x / 13));
        t.rect(x, y, 1, 4, '#6e4a30');
        t.put(x, y, '#9a6d48');
        t.put(x, y + 3, '#4a3022');
      }
    });
    for (let i = 0; i < W / 12.5; i++) {
      const x = 4 + i * 12.5 + hash(i) * 5,
        long = i % 3 === 1 ? 15 + hash(i + 3) * 10 : 5 + hash(i + 8) * 5;
      for (let j = 0; j < long; j++) {
        const at = x + Math.sin(j / 4 + i) * 1.4;
        p.put(at, T + 13 + j, '#2f6a35');
        if (j % 3 === 1) p.part(t => t.rect(at + (j % 2 ? 1 : -3), T + 13 + j, 2, 2, j % 2 ? '#7cc45a' : '#5aa848'), '#1d4527');
      }
    }
  });
  p.glow(64, 26, 60, 60, '#f4ffc8', 0.3);
  dim(p, 0.38);
}

/* ---- Bruno: a bath house with all the time in the world ---- */
function bruno(p) {
  shell(p, 'bruno', {
    tile: 76,
    wall: [
      '#c08a58',
      q => {
        for (let x = 0; x < W; x += 12) {
          q.rect(x, 0, 11, WALL, mix('#bd8756', '#cc9a68', hash(x)));
          q.rect(x, 0, 1, WALL, '#dcb07c');
          q.rect(x + 11, 0, 1, WALL, '#8d5d38');
          for (let j = 0; j < 9; j++) q.rect(x + 2 + hash(x + j) * 6, hash(x + j * 3) * 76, 1, 3 + hash(j + x) * 6, '#a9764a');
        }
      },
    ],
    skirt: '#8a5736',
    floor: '#b8875a',
  });
  beam(p, '#7d4c30');
  /* the paper window, open on the mountain */
  frame(p, 44, 15, 56, 38, '#7d4c30', t => {
    view(t, ['#f6b98a', '#f8cfa0', '#fbe3bd']);
    t.ell(38, 12, 6, 6, '#fff6dc');
    t.poly(
      [
        [4, 34],
        [22, 9],
        [27, 9],
        [46, 34],
      ],
      '#7f7bb0',
    );
    t.poly(
      [
        [17, 16],
        [22, 9],
        [27, 9],
        [32, 16],
        [29, 14],
        [26, 18],
        [23, 14],
        [20, 17],
      ],
      '#fdf6f0',
    );
    for (let i = 0; i < 9; i++) t.ell(i * 7, 34, 6, 5 + hash(i) * 4, i % 2 ? '#5d8a62' : '#4b7a58');
  });
  for (const x of [46, 83]) {
    p.rect(x, 17, 15, 34, '#fdf0d6');
    for (let i = 0; i <= 3; i++) p.rect(x + i * 5 - (i === 3 ? 1 : 0), 17, 1, 34, '#9a6844');
    for (let j = 0; j <= 4; j++) p.rect(x, 17 + j * 8.4, 15, 1, '#9a6844');
  }
  p.glow(72, 34, 52, 44, '#ffd9a0', 0.4);
  /* paper lantern */
  p.rect(21, T + 5, 1, 7 - T, INK);
  p.part(t => {
    t.ell(21, 21, 8, 9, '#e8583c');
    t.ell(19, 19, 5, 6, '#ff8a5c');
    for (let j = 0; j < 5; j++) t.rect(13, 14 + j * 3.6, 17, 1, '#b83a2c');
    t.rect(18, 11, 7, 2, '#33242a');
    t.rect(18, 30, 7, 2, '#33242a');
  });
  p.rect(21, 33, 1, 4, '#ffd45e');
  p.glow(21, 22, 32, 32, '#ff9a5a', 0.55);
  /* towels on a rail, and the bird's own perch */
  p.wood(6, 46, 30, 2, '#6b3f28');
  for (const [x, c] of [
    [8, '#5f9fc4'],
    [18, '#f4ead8'],
    [27, '#e08a7a'],
  ]) {
    p.part(t => {
      const [a, b, d] = tones(c);
      t.rect(x, 46, 7, 17, b);
      t.rect(x, 46, 2, 17, d);
      t.rect(x + 6, 46, 1, 17, a);
      t.rect(x, 58, 7, 2, d);
    });
  }
  /* crate of yuzu, a stool with a bucket, bamboo */
  under(p, 8, 83, 28);
  p.wood(9, 69, 26, 14, '#a8713f', 5);
  for (let i = 0; i < 5; i++)
    p.part(t => (t.ell(12 + i * 5, 67 - (i % 2) * 2, 3, 3, '#f2b632'), t.put(11 + i * 5, 65 - (i % 2) * 2, '#fff0a8')));
  p.part(t => t.rect(19, 72, 6, 6, '#f7e6c4'));
  p.ell(21.5, 74.5, 2, 2, '#f2b632');
  for (let i = 0; i < 4; i++) {
    const x = 109 + i * 6,
      top = 14 + hash(i) * 14;
    p.part(t => {
      t.rect(x, top, 3, 68 - top, '#6fae58');
      t.rect(x, top, 1, 68 - top, '#a4d67a');
      for (let y = top + 6; y < 66; y += 10) t.rect(x, y, 3, 1, '#3f7a42');
    });
    for (let j = 0; j < 4; j++) {
      const y = top + 4 + j * 9,
        s = j % 2 ? 1 : -1;
      p.part(
        t =>
          t.poly(
            [
              [x + 1 + s * 2, y],
              [x + 1 + s * 7, y + 2],
              [x + 1 + s * 8, y + 5],
              [x + 1 + s * 3, y + 2],
            ],
            j % 2 ? '#8cc868' : '#5a9a4c',
          ),
        '#2a5230',
      );
    }
  }
  under(p, 106, 83, 27);
  p.block(107, 68, 25, 15, '#5a6f86');
  p.rect(107, 72, 25, 1, '#8fa8bd');
  p.ell(119, 77, 3, 3, '#8fa8bd');
  dim(p, 0.4);
}

/* ---- Dunk: the front parlour, and a shelf for what has to go back ---- */
function dunk(p) {
  shell(p, 'dunk', {
    tile: 16,
    wall: [
      '#4f7a6c',
      (q, k) => {
        for (let x = 0; x < W; x += 16) {
          q.rect(x, 0, 1, WALL, '#5f8c7c');
          q.rect(x + 8, 0, 1, WALL, '#456c60');
        }
        for (let r = 0; r < 5; r++)
          for (let i = 0; i < W / 16; i++)
            q.art(i * 16 + 2, r * 16 + (i % 2) * 8 + 3, ['..l..', '.lgl.', 'lgggl', '.lgl.', '..l..'], {
              l: '#6b9a88',
              g: '#5a8676',
            });
        if (k) return;
        /* panels along the foot of it */
        q.rect(0, 58, W, 17, '#e6dcc4');
        q.rect(0, 57, W, 1, INK);
        q.rect(0, 58, W, 1, '#fffaf0');
        q.rect(0, 60, W, 1, '#c4b698');
        for (let x = 3; x < W; x += 20) {
          q.rect(x, 63, 15, 10, '#cdbf9f');
          q.rect(x + 1, 64, 14, 9, '#f4ecd8');
          q.rect(x + 1, 64, 13, 8, '#e0d5ba');
        }
      },
    ],
    skirt: '#f0e8d4',
    floor: '#8a5f44',
  });
  beam(p, '#f0e8d4');
  /* the window, with his river in it */
  pane(p, 50, 14, 34, 34, '#f6eeda', t => {
    view(t, ['#9ab8dc', '#c4d2dc', '#f4e2c0', '#5b95b4', '#4a86ae']);
    t.ell(5, 18, 9, 4, '#7ba064');
    t.ell(24, 18, 9, 5, '#b89850');
    t.rect(0, 18, 30, 1, '#4f7a66');
    for (let i = 0; i < 9; i++) t.rect(hash(i) * 28, 20 + hash(i + 5) * 9, 4, 1, '#a8cbd8');
  });
  for (const [x, s] of [
    [45, 1],
    [79, -1],
  ])
    p.part(t => {
      for (let j = 0; j < 40; j++) {
        const w = 10 - Math.round(4 * Math.sin(Math.min(1, j / 26) * Math.PI * 0.5)) + (j > 27 ? 2 : 0),
          at = s > 0 ? x : x + 10 - w;
        t.rect(at, 12 + j, w, 1, '#7a2f45');
        for (let i = 1; i < w; i += 3) t.put(at + i, 12 + j, '#a34a60');
        t.put(at + w - 1, 12 + j, '#561f35');
        if (j === 26 || j === 27) t.rect(at, 12 + j, w, 1, '#e8c05a');
      }
    });
  p.wood(41, 9, 52, 3, '#c99b5a');
  /* what Gus took this week, with a label on each */
  under(p, 5, 83, 34);
  shelves(p, 6, 26, 32, 55, '#7a4a2e', [
    (x, y) => {
      p.part(t => {
        for (let j = 0; j < 8; j++) t.rect(x + 6 - Math.min(4, j * 0.8), y - 9 + j, 2 + Math.min(8, j * 1.6), 1, '#e8b83a');
        t.rect(x + 1, y - 1, 12, 1, '#c08c22');
      });
      p.part(t => {
        t.rect(x + 17, y - 5, 5, 5, '#4a86ae');
        t.rect(x + 17, y - 5, 1, 5, '#7cb4d0');
        t.rect(x + 22, y - 4, 2, 3, '#4a86ae');
      });
    },
    (x, y) => {
      p.part(t => {
        t.rect(x + 3, y - 10, 4, 8, '#5a7a4c');
        t.rect(x + 3, y - 4, 9, 4, '#5a7a4c');
        t.rect(x + 3, y - 10, 1, 9, '#86a86c');
        t.rect(x + 2, y - 1, 11, 1, '#33402c');
      });
      p.part(t => {
        for (let j = 0; j < 5; j++) t.rect(x + 19 - j / 2, y - 11 + j, 1 + j, 1, '#d6453d');
        t.rect(x + 17, y - 6, 5, 3, '#f2c9a4');
        t.rect(x + 17, y - 4, 5, 4, '#f4f0e8');
        t.rect(x + 16, y - 2, 7, 2, '#4a7ab0');
      });
    },
    (x, y) => {
      p.part(t => {
        t.ell(x + 7, y - 5, 5, 5, '#f4ecdc');
        t.ell(x + 7, y - 5, 3.6, 3.6, '#ffffff');
        t.rect(x + 3, y - 11, 3, 2, '#d0453c');
        t.rect(x + 9, y - 11, 3, 2, '#d0453c');
      });
      p.rect(x + 7, y - 8, 1, 4, INK);
      p.rect(x + 7, y - 5, 3, 1, INK);
      p.part(t => {
        t.rect(x + 16, y - 6, 8, 2, '#c8d0dc');
        t.rect(x + 18, y - 3, 6, 3, '#d8a04a');
        t.ell(x + 17, y - 4, 2, 2, '#c8d0dc');
      });
    },
  ]);
  for (const [x, y] of [
    [20, 40],
    [33, 40],
    [21, 57],
    [32, 57],
    [21, 75],
    [33, 75],
  ]) {
    p.rect(x - 2, y - 1, 4, 3, '#fff8e4');
    p.rect(x - 1, y, 2, 1, '#b8564a');
  }
  p.block(11, 17, 22, 8, '#fff8ea');
  /* an arrow that means: back to where it came from */
  p.art(15, 19, ['..r..........', '.rr..........', 'rrrrrrrrrrrrr', '.rr..........', '..r..........'], { r: '#b8564a' });
  /* the desk: a letter, a pen, tea and a green lamp */
  under(p, 90, 84, 44);
  p.wood(92, 66, 3, 18, '#6e4429');
  p.wood(129, 66, 3, 18, '#6e4429');
  p.wood(115, 66, 14, 13, '#8a5736');
  p.rect(119, 69, 6, 1, '#e8c05a');
  p.rect(116, 72, 12, 1, '#54301e');
  p.rect(119, 75, 6, 1, '#e8c05a');
  p.wood(89, 62, 46, 4, '#8a5736');
  p.part(t => {
    t.rect(96, 58, 6, 4, '#f8f2e4');
    t.rect(102, 59, 1, 2, '#f8f2e4');
    t.rect(94, 61, 10, 1, '#c8dce4');
  });
  p.rect(97, 58, 4, 1, '#a8683c');
  p.part(t => t.rect(106, 60, 10, 2, '#fff8e8'), '#8a7a64');
  p.rect(108, 60, 5, 1, '#8a9ab0');
  p.part(t => {
    t.rect(118, 59, 3, 3, '#34405c');
    for (let j = 0; j < 9; j++) t.rect(119 + j / 2, 58 - j, j > 2 ? 2 : 1, 1, '#ffffff');
  });
  p.part(t => {
    t.rect(127, 52, 1, 9, '#d8a83c');
    t.rect(124, 60, 7, 2, '#d8a83c');
    for (let j = 0; j < 5; j++) t.rect(123 - j * 0.5, 47 + j, 9 + j, 1, j < 1 ? '#7fd09c' : j < 4 ? '#3f9a66' : '#2c7a50');
  });
  p.rect(122, 52, 11, 1, '#fff2c0');
  p.glow(127, 56, 24, 18, '#ffe2a0', 0.5);
  /* great-grandfather, who had the hat first */
  portrait(p, 111, 32);
  rug(p, 67, 66, '#34506e', '#e8c878');
  dim(p, 0.4);
}

/* ---- Gus: everything in here belongs to somebody else ---- */
function gus(p) {
  shell(p, 'gus', {
    tile: 14,
    wall: [
      '#7fa9b8',
      q => {
        for (let x = 0; x < W; x += 14) {
          q.rect(x, 0, 7, WALL, '#8db7c4');
          q.rect(x, 0, 1, WALL, '#a6cbd4');
        }
        for (let r = 0; r < 6; r++)
          for (let i = 0; i < W / 14; i++)
            q.art(i * 14 + 2, r * 14 + (i % 2) * 7 + 4, ['.w.', 'www', '.y.'], { w: '#dceef0', y: '#e8a24a' });
      },
    ],
    skirt: '#f0e6d2',
    floor: '#8d6a4c',
  });
  beam(p, '#e9dcc2');
  pane(p, 50, 14, 34, 32, '#f6eeda', t => {
    view(t, ['#a8dcee', '#c6ecf2', '#e2f6ee']);
    t.ell(8, 26, 10, 8, '#7fbf6a');
    t.ell(24, 27, 11, 8, '#68ab5c');
    for (let i = 0; i < 6; i++) (t.rect(2 + i * 5, 20, 2, 9, '#e8dcc0'), t.rect(0, 23, 30, 1, '#e8dcc0'));
  });
  for (const [x, s] of [
    [46, 1],
    [78, -1],
  ])
    p.part(t => {
      for (let j = 0; j < 38; j++) {
        const w = 10 - Math.round(3 * Math.sin((j / 38) * Math.PI));
        const at = s > 0 ? x : x + 10 - w;
        t.rect(at, 12 + j, w, 1, '#d8655a');
        for (let i = 1; i < w; i += 3) t.put(at + i, 12 + j, '#ef8a78');
        t.put(at + w - 1, 12 + j, '#a8423f');
      }
    });
  p.wood(42, 9, 50, 3, '#c99b5a');
  /* a poster that is about him, and he is proud of it */
  p.part(t => t.rect(12, 14, 25, 33, '#efdcae'));
  p.rect(12, 14, 25, 1, '#fff2cc');
  p.rect(36, 14, 1, 33, '#c4a870');
  p.art(
    13,
    17,
    [
      'w.w.www.ww..www.www.ww.',
      'w.w.w.w.w.w..w..w...w.w',
      'w.w.www.w.w..w..ww..w.w',
      'www.w.w.w.w..w..w...w.w',
      'w.w.w.w.w.w..w..www.ww.',
    ],
    { w: '#7a4a30' },
  );
  p.rect(17, 24, 15, 14, '#c9e0de');
  p.part(
    t =>
      t.art(
        19,
        26,
        [
          '..www......',
          '.wwkw......',
          'oowww......',
          '..www......',
          '..www...w..',
          '..wwwwwwww.',
          '..wwwwwwww.',
          '...wwwwww..',
          '....o.o....',
        ],
        { w: '#ffffff', k: '#17131c', o: '#ff9d3c' },
      ),
    '#5a7a80',
  );
  p.rect(16, 41, 17, 1, '#7a4a30');
  p.rect(18, 43, 13, 1, '#a98a5c');
  p.rect(24, 15, 1, 1, '#d6453d');
  /* the heap: a sign, a cone, a bell, a boot, a gnome */
  under(p, 90, 82, 40);
  p.wood(120, 38, 3, 44, '#a87b4c');
  p.part(t => {
    t.poly(
      [
        [121, 24],
        [131, 34],
        [121, 44],
        [111, 34],
      ],
      '#ffcc3a',
    );
    t.poly(
      [
        [121, 27],
        [128, 34],
        [121, 41],
        [114, 34],
      ],
      '#ffdc6a',
    );
  });
  p.part(t => t.art(117, 30, ['.kk....', 'kkk....', '.kk..k.', '.kkkkk.', '..kkk..', '..k.k..'], { k: '#2b2233' }), '#ffdc6a');
  p.part(t => {
    for (let j = 0; j < 20; j++)
      t.rect(98 - j * 0.3, 60 + j, 3 + j * 0.6, 1, (j > 5 && j < 9) || (j > 13 && j < 17) ? '#ffffff' : '#f0702c');
    t.rect(90, 80, 19, 2, '#d85a1c');
  });
  p.part(t => {
    for (let j = 0; j < 9; j++) t.rect(113 - Math.min(5, j * 0.8), 66 + j, 2 + Math.min(10, j * 1.6), 1, '#e8b83a');
    t.rect(107, 75, 14, 2, '#c08c22');
    t.rect(110, 68, 1, 6, '#fff0a8');
    t.rect(113, 64, 2, 2, '#c08c22');
    t.rect(113, 77, 2, 2, '#7a5214');
  });
  p.part(t =>
    t.art(
      121,
      68,
      [
        '.rr...',
        '.rrr..',
        'rrrrr.',
        'fffff.',
        'fkfkf.',
        'wwwww.',
        'wwwww.',
        '.www..',
        'bbbbb.',
        'bbbbb.',
        'bbbbb.',
        'nn.nn.',
        'nn.nn.',
      ],
      { r: '#d6453d', f: '#f4c4a0', k: '#17131c', w: '#ffffff', b: '#3f6fb0', n: '#6b4228' },
    ),
  );
  /* his nest is a suitcase */
  under(p, 5, 84, 38);
  p.block(6, 67, 35, 16, '#9a5c3c');
  p.rect(12, 67, 3, 16, '#6a3c28');
  p.rect(32, 67, 3, 16, '#6a3c28');
  p.rect(12, 74, 3, 2, '#ffd45e');
  p.rect(32, 74, 3, 2, '#ffd45e');
  p.part(t => t.rect(19, 71, 8, 6, '#e9d8b0'));
  p.rect(20, 73, 6, 1, '#d6453d');
  p.part(t => {
    t.ell(23, 66, 19, 6, '#b8923f');
    for (let i = 0; i < 46; i++) {
      const x = 5 + hash(i) * 34,
        y = 66 - hash(i + 40) * 5.5 * Math.sin((Math.min(33, x - 4) / 35) * Math.PI);
      t.line(
        [
          [x, y],
          [x + 4 + hash(i + 9) * 3, y - 2 + hash(i + 2) * 4],
        ],
        ['#e2c069', '#f2da92', '#cfa550'][i % 3],
      );
    }
  });
  p.block(6, 67, 35, 3, '#b8714c');
  p.glow(67, 34, 60, 50, '#e8fbff', 0.32);
  dim(p, 0.34);
}

/* ---- Moby: below deck ---- */
function moby(p) {
  shell(p, 'moby', {
    tile: 40,
    wall: [
      '#2f5f8c',
      q => {
        for (let y = 0; y < WALL; y += 20)
          for (let x = 0; x < W; x += 45) {
            q.rect(x, y, 44, 19, mix('#2d5b88', '#356a99', hash(x + y)));
            q.rect(x, y, 44, 1, '#5a90ba');
            q.rect(x, y, 1, 19, '#477ca8');
            q.rect(x, y + 19, 45, 1, '#1d3f63');
            q.rect(x + 44, y, 1, 20, '#1d3f63');
            for (const [a, b] of [
              [3, 3],
              [40, 3],
              [3, 15],
              [40, 15],
            ])
              (q.rect(x + a, y + b, 2, 2, '#1f4469'), q.put(x + a, y + b, '#7fb0d2'));
          }
      },
    ],
    skirt: '#8a6a3c',
    floor: '#7a5a42',
  });
  /* pipes along the ceiling */
  wide(p, () => {
    for (const [y, c] of [
      [3, '#b87a3a'],
      [10, '#4d7f8a'],
    ]) {
      const [a, b, d, e] = tones(c);
      p.rect(0, T + y - 1, W, 1, INK);
      p.rect(0, T + y, W, 5, b);
      p.rect(0, T + y + 1, W, 1, e);
      p.rect(0, T + y, W, 1, d);
      p.rect(0, T + y + 4, W, 1, a);
      p.rect(0, T + y + 5, W, 1, INK);
      for (let x = 20 + y * 2; x < W; x += 48) p.block(x, T + y - 1, 4, 7, c);
    }
  });
  hole(p, 38, 34, 14);
  hole(p, 74, 34, 14);
  /* the wheel */
  p.wood(107, 54, 6, 28, '#6b4228');
  p.part(t => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      for (let q = 3; q < 19; q++)
        (t.put(110 + Math.cos(a) * q, 42 + Math.sin(a) * q, '#c08a4c'),
          t.put(111 + Math.cos(a) * q, 42 + Math.sin(a) * q, '#94622f'));
    }
    for (let a = 0; a < 6.3; a += 0.04)
      for (const [r, c] of [
        [11, '#dba868'],
        [12, '#b07a40'],
        [13, '#855328'],
      ])
        t.put(110 + Math.cos(a) * r, 42 + Math.sin(a) * r, c);
    t.ell(110.5, 42, 3, 3, '#e8c05a');
  });
  p.put(109, 41, '#fff6c8');
  /* a chest: what you lost is in it, or in him */
  under(p, 4, 84, 36);
  p.wood(5, 68, 34, 15, '#8a5230', 6);
  p.part(t => {
    t.rect(6, 60, 32, 7, '#33201a');
    t.ell(22, 60, 17, 7, '#9a6038');
    t.rect(5, 60, 34, 1, '#6b3d22');
    t.ell(20, 57, 10, 2, '#bd8050');
  });
  p.rect(6, 62, 32, 6, '#2a1a18');
  for (let i = 0; i < 15; i++) {
    const x = 8 + i * 2;
    p.part(t => t.rect(x, 65 - hash(i) * 4, 2, 2, i % 4 === 2 ? '#7fe0d0' : '#ffd45e'), '#8a5c14');
  }
  p.art(12, 58, ['..s', '.ss', 'sss', 'ss.'], { s: '#ff7f9a' });
  for (const x of [8, 33]) p.rect(x, 68, 3, 15, '#c99b3e');
  p.block(19, 68, 6, 6, '#e8c05a');
  p.rect(21, 70, 2, 3, INK);
  /* a tank for guests */
  board(p, 51, 62, 32, '#6b4228');
  p.part(
    t => (
      t.rect(58, 53, 16, 5, '#cfe8f0'),
      t.rect(60, 51, 10, 2, '#cfe8f0'),
      t.rect(74, 55, 4, 2, '#cfe8f0'),
      t.rect(78, 55, 2, 2, '#a8713f')
    ),
  );
  p.rect(61, 56, 10, 1, '#8a5230');
  p.rect(65, 51, 1, 5, '#5b3a24');
  p.poly(
    [
      [66, 52],
      [69, 55],
      [66, 55],
    ],
    '#fffbe6',
  );
  p.art(53, 56, ['.o.', 'ooo', 'ooo', 'ooo', 'ooo'], { o: '#e07a5a' });
  dim(p, 0.42);
  p.glow(56, 92, 60, 14, '#6fd8ff', 0.22);
}

/* ---- Brick: he is still building it ---- */
function brick(p) {
  shell(p, 'brick', {
    tile: 78,
    wall: [
      '#e2c69a',
      (q, k) => {
        for (let i = 0; i < W / 2; i++)
          q.rect(hash(i) * W, hash(i + 100) * WALL, 3 + hash(i + 7) * 8, 1, i % 2 ? '#d6b684' : '#eed6ae');
        /* the plaster only got this far */
        const c = ['#b4553a', '#c4633f', '#a84a34', '#cf7450'];
        for (let r = k ? 14 : Math.floor(T / 6); r < 14; r++)
          // all the rows at once
          for (let i = -1; i < W / 11; i++) {
            const x = i * 11 + (r % 2) * 5,
              y = r * 6,
              edge = W / 2 - 58 - r * 3.4 + hash(r) * 7;
            if (x > edge && x < W / 2 + 34 + r * 1.8 + hash(r + 9) * 5) continue;
            const one = c[Math.floor(hash(r * 7 + i * 3) * 4)];
            q.rect(x - 1, y - 1, 12, 7, '#8f7a68');
            q.rect(x, y, 10, 5, one);
            q.rect(x, y, 10, 1, mix(one, '#ffd9b0', 0.35));
            q.rect(x, y + 4, 10, 1, mix(one, INK, 0.3));
          }
      },
    ],
    skirt: '#9a6a48',
    floor: '#a8896a',
    stone: true,
  });
  beam(p, '#8a5a3a');
  /* the plan */
  p.part(t => t.rect(46, 15, 36, 25, '#2f63a0'));
  for (let i = 1; i < 6; i++) p.rect(46 + i * 6, 15, 1, 25, '#3f74b2');
  for (let j = 1; j < 4; j++) p.rect(46, 15 + j * 6, 36, 1, '#3f74b2');
  p.line(
    [
      [51, 36],
      [51, 25],
      [59, 19],
      [67, 25],
      [67, 36],
      [51, 36],
    ],
    '#e6f2ff',
  );
  p.line(
    [
      [57, 36],
      [57, 30],
      [61, 30],
      [61, 36],
    ],
    '#e6f2ff',
  );
  p.line(
    [
      [71, 22],
      [78, 22],
    ],
    '#e6f2ff',
  );
  p.line(
    [
      [71, 26],
      [76, 26],
    ],
    '#a8cbee',
  );
  p.line(
    [
      [71, 30],
      [78, 30],
    ],
    '#a8cbee',
  );
  for (const [x, y] of [
    [47, 16],
    [80, 16],
  ])
    p.rect(x, y, 1, 1, '#ff8a5a');
  /* the oven */
  under(p, 86, 82, 44);
  p.part(t => {
    t.ell(108, 62, 20, 23, '#b85c3e');
    t.rect(88, 62, 41, 20, '#b85c3e');
  });
  for (let y = 40; y < 82; y += 5)
    for (let x = 86; x < 130; x++) {
      const inside = ((x - 108) / 20) ** 2 + (Math.min(0, y - 62) / 23) ** 2 < 0.96;
      if (inside) {
        p.put(x, y, '#7c3828');
        p.put(x, y + 1, '#d88058');
        if ((x + ((y / 5) % 2) * 5) % 10 === 0) p.rect(x, y, 1, 5, '#7c3828');
      }
    }
  p.block(103, T + 6, 11, 34 - T, '#9a4a34');
  for (let y = 36; y > T + 7; y -= 4) {
    p.rect(104, y, 9, 1, '#7c3828');
    p.rect(y % 8 ? 107 : 110, y - 3, 1, 3, '#7c3828');
  }
  p.part(t => {
    t.ell(108, 68, 11, 10, '#22100f');
    t.rect(97, 68, 23, 13, '#22100f');
  }, '#6a6070');
  p.glow(108, 80, 17, 20, '#ff7a2a', 1);
  p.block(94, 80, 29, 3, '#6a6070');
  p.glow(108, 84, 54, 34, '#ffa050', 0.42);
  /* pots, and bricks for later */
  board(p, 48, 56, 32, '#8a5a3a');
  for (const [x, c, s] of [
    [53, '#c4643c', 4],
    [63, '#e0a45a', 3],
    [73, '#7f9a90', 4],
  ])
    p.part(t => {
      const [a, b, d] = tones(c);
      t.ell(x, 51, s, 4, b);
      t.rect(x - s + 1, 49, 1, 4, d);
      t.rect(x + s - 1, 50, 1, 3, a);
      t.rect(x - 2, 45, 5, 2, b);
      t.rect(x - 2, 45, 5, 1, d);
      t.rect(x - s + 1, 52, s * 2 - 1, 1, d);
    });
  under(p, 5, 84, 32);
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 4 - (r > 2 ? r - 2 : 0); i++)
      p.block(6 + i * 8 + (r % 2) * 3 - (r % 2 ? 1 : 0), 79 - r * 5, 7, 4, ['#c4633f', '#b4553a', '#d57a55'][(r + i) % 3]);
  p.part(
    t => (
      t.poly(
        [
          [28, 57],
          [36, 60],
          [29, 62],
        ],
        '#b8c2cc',
      ),
      t.rect(24, 58, 4, 2, '#8a5a3a')
    ),
  );
  lamp(p, 64, 5, '#4d6a72');
  dim(p, 0.36);
}

/* ---- Nimbo: where the cloud really is ---- */
function nimbo(p) {
  shell(p, 'nimbo', {
    tile: 28,
    wall: [
      '#574f96',
      q => {
        /* wallpaper in stripes of two tones, with small stars between the clouds */
        for (let x = 0; x < W; x += 13) {
          q.rect(x, 0, 6, 90, '#5c549d');
          q.rect(x, 0, 1, 90, '#4f478c');
        }
        for (let r = 0; r < 6; r++)
          for (let i = 0; i < W / 26; i++) {
            q.art(i * 26 + (r % 2) * 13 + 16, 7 + r * 14, ['.s.', 'sls', '.s.'], { s: '#7a70bc', l: '#b4aae4' });
            const x = i * 26 + (r % 2) * 13,
              y = 5 + r * 14;
            q.art(x, y, ['...ww....', '.wwwwww..', 'wwwwwwwww', '.ddddddd.'], { w: '#665ea8', d: '#4c4486' });
          }
      },
    ],
    skirt: '#3f3a72',
    floor: '#6a5f8a',
    stone: true,
  });
  beam(p, '#3f3a72');
  pane(p, 48, 15, 38, 33, '#d8d4f0', t => {
    view(t, ['#5a4a94', '#a8608c', '#e8886a', '#fbc27c']);
    t.ell(22, 21, 6, 6, '#fff0b8');
    for (let i = 0; i < 8; i++) {
      const h = 5 + hash(i + 2) * 9;
      t.rect(i * 5, t.h - h, 5, h, '#3f3266');
      for (let j = 0; j < h - 2; j += 3)
        if (hash(i * 5 + j) > 0.4) t.rect(i * 5 + 1 + (j % 2) * 2, t.h - h + 1 + j, 1, 1, '#ffd98a');
    }
    t.ell(8, 7, 5, 2, '#d69ab0');
    t.ell(12, 6, 4, 2, '#e8b0bc');
  });
  p.glow(67, 34, 48, 44, '#ffb088', 0.34);
  /* racks */
  under(p, 4, 82, 36);
  rack(p, 5, 1);
  rack(p, 23, 40);
  for (const [a, c] of [
    [0, '#ff8fb0'],
    [3, '#5bc8ff'],
    [6, '#ffd45e'],
  ])
    p.line(
      [
        [12 + a, 26],
        [12 + a, 18 - a / 3],
        [30 + a / 2, 15 + a / 2],
        [32 - a / 3, 26],
      ],
      c,
    );
  /* the old machine */
  under(p, 90, 81, 40);
  p.wood(93, 64, 4, 18, '#7a5f8a');
  p.wood(124, 64, 4, 18, '#7a5f8a');
  p.wood(89, 60, 42, 4, '#9a7cab');
  p.block(96, 34, 30, 26, '#d8cfb8');
  p.block(99, 37, 24, 17, '#8f866f');
  p.rect(100, 38, 22, 15, '#132a4a');
  p.art(104, 41, ['.w....w.', '.w....w.', '........', 'w......w', '.wwwwww.'], { w: '#9fe8ff' });
  p.rect(118, 56, 4, 2, '#6fe06a');
  p.rect(99, 56, 9, 2, '#a89d84');
  for (let j = 0; j < 15; j += 2) p.rect(100, 38 + j, 22, 1, '#ffffff14');
  p.glow(111, 46, 34, 30, '#6fc0ff', 0.36);
  /* umbrellas for guests: it does rain in here */
  under(p, 46, 83, 12);
  for (const [x, c, l] of [
    [48, '#e8586a', -2],
    [51, '#5fc0a0', 0],
    [55, '#f2b84a', 2],
  ]) {
    p.part(t => {
      for (let j = 0; j < 17; j++)
        t.rect(x + (l * (16 - j)) / 8 - (j < 12 ? 1 : 0), 57 + j, j < 12 ? 3 : 1, 1, j % 5 ? c : tones(c)[2]);
    });
    p.line(
      [
        [x + l * 2, 56],
        [x + l * 2, 53],
        [x + l * 2 + 2, 53],
      ],
      '#8a5a3a',
    );
  }
  p.part(
    t => (
      t.rect(45, 70, 13, 13, '#b8784a'),
      t.rect(45, 70, 2, 13, '#dca06a'),
      t.rect(56, 70, 2, 13, '#7a4a2c'),
      t.rect(45, 73, 13, 1, '#7a4a2c')
    ),
  );
  dim(p, 0.42);
}

/* ---- Nook: a house in a house, and very tidy ---- */
function nook(p) {
  shell(p, 'nook', {
    tile: 13,
    wall: [
      '#c9c0aa',
      q => {
        for (let x = 4; x < W; x += 11) {
          q.rect(x, 0, 1, 52, '#b3a88f');
          q.rect(x + 1, 0, 1, 52, '#ddd5c0');
        }
        for (let r = 0; r < 4; r++)
          for (let i = 0; i < W / 11; i++)
            q.art(i * 11 + 7, r * 13 + 6 + (i % 2) * 6, ['.r.', 'rrr', 'w.w', 'www'], { r: '#b0a084', w: '#d9d0ba' });
        q.rect(0, 52, W, 30, '#6d7f7a');
        q.rect(0, 52, W, 2, '#93a69c');
        q.rect(0, 54, W, 1, '#4b5b58');
        for (let x = 2; x < W; x += 22) {
          q.rect(x, 58, 18, 14, '#64756f');
          q.rect(x, 58, 18, 1, '#4b5b58');
          q.rect(x, 71, 18, 1, '#8b9d94');
        }
      },
    ],
    skirt: '#8b9d94',
    floor: '#9a7a5a',
  });
  beam(p, '#6d5a48');
  /* family */
  const kin = [
    [47, 13, '#d9785a', '#f2e2be'],
    [63, 13, '#5f8fb0', '#e8d0a8'],
    [79, 13, '#6f9a5c', '#f0dcc0'],
    [55, 30, '#8a6aa0', '#dfe6d0'],
    [71, 30, '#d0a040', '#f4e6d8'],
  ];
  for (const [x, y, roof, wall] of kin)
    frame(p, x, y, 14, 14, '#a8804e', t => {
      t.rect(0, 0, 10, 10, '#a9cbd0');
      t.rect(0, 8, 10, 2, '#7fae72');
      t.poly(
        [
          [1, 4],
          [5, 1],
          [8, 4],
        ],
        roof,
      );
      t.rect(2, 4, 6, 5, wall);
      t.rect(4, 6, 2, 3, '#5b4030');
    });
  /* grandfather clock */
  under(p, 9, 82, 20);
  p.wood(12, 24, 14, 58, '#7a4a2e');
  p.wood(9, 20, 20, 5, '#8f5a38');
  p.wood(9, 76, 20, 6, '#8f5a38');
  p.part(t => t.ell(18.5, 33, 5.5, 5.5, '#f8efd8'));
  p.line(
    [
      [18, 33],
      [18, 30],
    ],
    INK,
  );
  p.line(
    [
      [18, 33],
      [21, 34],
    ],
    INK,
  );
  p.rect(15, 43, 8, 28, '#2a1a18');
  p.rect(15, 43, 1, 28, '#6a5148');
  /* armchair */
  under(p, 32, 84, 28);
  p.part(t => {
    const [a, b, c] = tones('#b85a4a');
    t.rect(36, 56, 20, 24, b);
    t.ell(46, 57, 10, 5, b);
    t.rect(37, 54, 3, 18, c);
    t.rect(53, 57, 3, 22, a);
  });
  p.part(
    t => (
      t.rect(32, 68, 6, 14, '#c86a56'),
      t.rect(32, 68, 6, 2, '#e08a70'),
      t.rect(54, 68, 6, 14, '#a84f42'),
      t.rect(54, 68, 6, 2, '#d07a64')
    ),
  );
  p.part(t => (t.rect(38, 71, 16, 5, '#d67a64'), t.rect(38, 71, 16, 1, '#f0a088'), t.rect(38, 76, 16, 6, '#94443a')));
  p.part(t =>
    t.art(42, 63, ['yyyyyyy', 'yowowoy', 'ywowowy', 'yowowoy', 'yyyyyyy'], { y: '#e8c05a', o: '#c9902f', w: '#fff0c0' }),
  );
  /* the terminal on its table, and a floor lamp */
  under(p, 88, 82, 28);
  p.wood(90, 66, 3, 16, '#8a5c38');
  p.wood(110, 66, 3, 16, '#8a5c38');
  p.wood(87, 62, 29, 4, '#a87148');
  p.block(90, 41, 23, 21, '#53565e');
  p.rect(92, 43, 19, 14, '#0d1a14');
  for (const [y, w, c] of [
    [45, 9, '#6fe08a'],
    [47, 13, '#4aa868'],
    [49, 6, '#6fe08a'],
    [51, 11, '#4aa868'],
    [53, 4, '#6fe08a'],
  ])
    p.rect(94, y, w, 1, c);
  p.rect(99, 53, 2, 1, '#d8ffe0');
  p.rect(108, 59, 2, 1, '#6fe08a');
  p.glow(101, 50, 28, 24, '#6fe08a', 0.32);
  p.rect(125, 38, 2, 42, '#3a3038');
  p.rect(125, 38, 1, 42, '#7a6a68');
  p.block(120, 80, 12, 3, '#4a3f46');
  p.part(t => {
    for (let j = 0; j < 12; j++) {
      const half = 4 + j * 0.45;
      t.rect(126 - half, 26 + j, half * 2, 1, '#f6dca0');
      t.rect(126 - half, 26 + j, 2, 1, '#fff6d8');
      t.rect(126 + half - 2, 26 + j, 2, 1, '#cfa765');
    }
  });
  p.glow(126, 40, 46, 46, '#ffd68a', 0.55);
  rug(p, 72, 56, '#5a7a86', '#e8d6a8');
  dim(p, 0.36);
}

/* ---- Mop: a hut full of wool, where the computer keeps everything warm ---- */
/* where its fans turn, see live.js */
export const FANS = [
  [121, 63],
  [121, 72],
];
/* a band as they weave it: steps and diamonds */
const BAND = ['r..r..r.', 'rr.r.rr.', '.y.w.y..', 'y.www.y.', '.y.w.y..', 'rr.r.rr.', 'r..r..r.'];
function mop(p) {
  shell(p, 'mop', {
    tile: 24,
    wall: [
      '#e2bd92',
      (q, k) => {
        for (let i = 0; i < W * 0.8; i++) {
          const x = hash(i * 3 + 1) * W,
            y = hash(i * 7 + 5) * WALL;
          q.rect(x, y, 2 + hash(i) * 4, 1, i % 3 ? '#d6ae82' : '#eecda6');
        }
        if (k) return;
        q.rect(0, 53, W, 27, '#b8623e');
        q.rect(0, 53, W, 1, '#d8845a');
        q.rect(0, 41, W, 11, '#f0dcb8');
        q.rect(0, 41, W, 1, '#a04a34');
        q.rect(0, 51, W, 1, '#a04a34');
        for (let x = 0; x < W; x += 8) q.art(x, 43, BAND, { r: '#b84a3a', y: '#d8983a', w: '#4a7a8c' });
        for (let i = 0; i < W * 0.4; i++)
          q.rect(hash(i * 5 + 2) * W, 55 + hash(i * 9) * 20, 2 + hash(i + 3) * 4, 1, i % 2 ? '#a85634' : '#c8724c');
      },
    ],
    skirt: '#7a4630',
    floor: '#b08258',
  });
  beam(p, '#6a4630');
  /* the loom, with a blanket half done. The pattern goes wrong further up */
  under(p, 4, 83, 36);
  p.wood(6, 20, 4, 63, '#8f5f3c');
  p.wood(33, 20, 4, 63, '#8f5f3c');
  p.part(t => {
    t.rect(10, 28, 23, 44, '#e8d8b8');
    for (let x = 11; x < 33; x += 2) t.rect(x, 28, 1, 22, '#a8906c');
    for (let y = 50; y < 72; y++)
      for (let x = 10; x < 33; x++) {
        const off = y < 57 ? Math.floor((57 - y) / 2) * 2 : 0,
          k = (Math.abs(((x + off) % 12) - 6) + (y % 8 < 4 ? y % 4 : 3 - (y % 4))) % 6;
        t.put(x, y, y % 8 === 0 ? '#8a3a2c' : k < 2 ? '#e0a040' : k < 4 ? '#c8583c' : '#4a7a8c');
      }
  });
  p.wood(3, 23, 37, 5, '#a87148');
  p.wood(3, 72, 37, 5, '#a87148');
  p.wood(12, 47, 19, 2, '#d8b078');
  /* a window onto the mountains */
  pane(p, 53, 12, 30, 25, '#8f5f3c', t => {
    view(t, ['#7cbbe6', '#a0d0ec', '#c4e2ee', '#d8e8d8']);
    for (let x = 0; x < t.w; x++) {
      const y = 6 + Math.abs(x - 9) * 0.9,
        z = 8 + Math.abs(x - 21) * 0.8,
        top = Math.min(y, z);
      t.rect(x, top, 1, t.h - top, '#7d86a8');
      t.rect(x, top, 1, Math.max(1, 5 - Math.abs((y < z ? x - 9 : x - 21) * 0.6)), '#ffffff');
      t.rect(x, 17 + Math.sin(x / 5), 1, 6, '#96a04a');
    }
  });
  /* a portrait, upside down, and the mirror with its face to the wall. Nobody has told him */
  frame(p, 41, 14, 10, 13, '#c89a4c', t => {
    t.rect(0, 0, t.w, t.h, '#8fb8b0');
    t.rect(1, 0, 4, 3, '#d8743c');
    t.rect(2, 3, 2, 3, '#d8743c');
    t.rect(1, 5, 4, 3, '#b8522c');
    t.rect(1, 5, 3, 1, '#fff0dc');
    t.put(1, 8, '#d8743c');
    t.put(4, 8, '#d8743c');
  });
  p.line(
    [
      [87, 16],
      [92, 11],
      [97, 16],
    ],
    '#6a5040',
  );
  p.part(
    t => (
      t.ell(92, 22, 6, 7, '#a87a50'),
      t.ell(92, 22, 4.4, 5.4, '#8a6040'),
      t.rect(88, 22, 9, 1, '#a87a50'),
      t.rect(92, 17, 1, 11, '#a87a50')
    ),
  );
  /* a bed of straw with a blanket */
  under(p, 42, 84, 38);
  p.part(t => {
    for (let y = 72; y < 84; y++)
      for (let x = 42; x < 79; x++) {
        if (y < 74 + (hash(x * 3) > 0.5 ? 1 : 0) - (x < 48 ? 2 : 0)) continue;
        const k = hash(Math.floor((x + y * 2) / 3) * 5 + y);
        t.put(x, y, k > 0.7 ? '#f0d078' : k > 0.3 ? '#dcb458' : '#b88a3c');
      }
  });
  p.part(t => {
    for (let y = 71; y < 83; y++)
      for (let x = 55; x < 74; x++)
        t.put(x, y, x < 57 ? '#e8785a' : x % 5 === 0 ? '#e8b84a' : y > 80 ? '#983a30' : y % 4 === 3 ? '#4a7a8c' : '#c04e3c');
    for (let x = 55; x < 74; x += 2) t.put(x, 83, '#f0dcb8');
  });
  p.part(t => (t.ell(48, 71, 6, 3.4, '#f6ead2'), t.ell(47, 70, 4, 1.6, '#ffffff')));
  /* the shelf with everything that is no use against a fringe */
  board(p, 84, 37, 46, '#8f5f3c');
  p.part(t => {
    t.rect(87, 30, 7, 7, '#8fc0c8');
    t.rect(87, 30, 1, 7, '#d8f0f0');
  });
  for (const [x, c, h] of [
    [88, '#e0584a', 6],
    [90, '#f0c050', 8],
    [92, '#4a9a6a', 5],
  ])
    p.rect(x, 30 - h, 1, h, c);
  p.part(t => {
    /* a hair dryer */
    t.rect(99, 28, 9, 5, '#d86a9a');
    t.rect(99, 28, 9, 1, '#ffa8c8');
    t.rect(97, 29, 2, 3, '#5a4a58');
    t.rect(104, 33, 3, 4, '#a84a78');
  });
  p.part(t => {
    /* and glasses, on a stand */
    t.rect(118, 33, 2, 4, '#a87148');
    t.rect(116, 36, 6, 1, '#a87148');
  });
  p.part(t => (t.ell(115, 31, 3, 2.6, '#c8ecf4'), t.ell(122, 31, 3, 2.6, '#c8ecf4'), t.rect(117, 30, 3, 1, '#3a3440')));
  p.put(114, 30, '#ffffff');
  p.put(121, 30, '#ffffff');
  /* the computer: it answers from down there, not from far away */
  under(p, 81, 84, 32);
  p.wood(83, 65, 3, 19, '#8a5c38');
  p.wood(107, 65, 3, 19, '#8a5c38');
  p.wood(80, 62, 32, 4, '#b8804e');
  p.block(94, 59, 6, 3, '#4a4650');
  p.block(86, 43, 22, 16, '#5a5560');
  p.rect(88, 45, 18, 12, '#2a1820');
  for (const [y, w, c] of [
    [47, 11, '#ffb070'],
    [49, 7, '#e07a4a'],
    [51, 13, '#ffb070'],
    [53, 9, '#e07a4a'],
  ])
    p.rect(90, y, w, 1, c);
  p.glow(97, 51, 24, 20, '#ff9a5a', 0.3);
  under(p, 112, 84, 20);
  p.block(113, 53, 17, 31, '#3c3a48');
  p.rect(115, 56, 13, 21, '#1a1a26');
  for (const [x, y] of FANS) {
    p.ell(x, y, 4, 4, '#4a5a70');
    p.ell(x, y, 3, 3, '#22283a');
    p.put(x, y, '#c8f4ff');
  }
  p.rect(115, 79, 8, 1, '#1a1a26');
  p.glow(121, 67, 20, 24, '#5ac8ff', 0.4);
  /* socks dry on it */
  for (const [x, c] of [
    [114, '#e8c04a'],
    [119, '#5a9ab0'],
    [124, '#d8604a'],
  ])
    p.part(t => {
      t.rect(x, 51, 3, 6, c);
      t.rect(x, 56, 4, 2, c);
      t.rect(x, 52, 3, 1, '#f8ecd4');
    });
  rug(p, 68, 54, '#a83e34', '#f0c868');
  dim(p, 0.36);
}

/* ---- Noodle: a den under the dunes, where everything is a bed. Also the desk ---- */
/* the boxes on the wall and what joins them: [x, y, w, h, colour of the top], [from, to] */
const cushion = (p, x, y, w, h, c) =>
  p.part(t => {
    const [a, b, d] = tones(c);
    t.ell(x, y - h / 2, w / 2, h / 2, b);
    t.rect(x - w * 0.34, y - h * 0.62, w * 0.68, h * 0.4, b);
    t.rect(x - w * 0.3, y - h + 1, w * 0.5, 1, d);
    t.rect(x - w * 0.26, y - 1, w * 0.6, 1, a);
    t.put(x, y - h / 2, a);
    for (const m of [-1, 1]) t.rect(x + m * (w / 2) - (m > 0 ? 0 : 1), y - h / 2 - 1, 1, 2, '#ffd86a');
  });
export const NOODLES = [
  ['#ff8fb0', [[57, 19], [61, 19], [63, 27], [67, 27]]], // prettier-ignore
  ['#ffd45e', [[57, 34], [61, 34], [63, 30], [67, 30]]], // prettier-ignore
  ['#6cc4f4', [[82, 28], [86, 28], [87, 21], [91, 21]]], // prettier-ignore
];
function noodle(p) {
  shell(p, 'noodle', {
    tile: 20,
    wall: [
      '#c98f74',
      (q, k) => {
        /* sand that has been pressed for a long time: it lies in bands */
        for (let r = 0; r < 4; r++)
          for (let x = 0; x < W; x++) {
            const y = r * 20 + 9 + Math.round(Math.sin(x / 17 + r * 2) * 2 + Math.sin(x / 7) * 0.8);
            q.rect(x, y, 1, 3, '#d8a184');
            q.put(x, y + 3, '#a9715f');
          }
        for (let i = 0; i < W * 0.7; i++)
          q.rect(hash(i * 3 + 2) * W, hash(i * 7 + 4) * WALL, 1 + hash(i) * 3, 1, i % 3 ? '#b87f69' : '#e4b496');
        if (k) return;
        q.rect(0, 64, W, 16, '#a56c60');
        for (let x = 0; x < W; x++) q.rect(x, 62 + Math.round(Math.sin(x / 11) * 1.5), 1, 3, '#b67a68');
      },
    ],
    skirt: '#8c564e',
    floor: '#b57a62',
  });
  beam(p, '#7a4a48');
  /* small lights on a cord. It was the shortest way to the socket */
  for (let x = -30; x < 164; x++) p.put(x, 11 + Math.round(Math.abs(Math.sin((x + 30) / 14)) * 5), '#4a2c3c');
  for (let i = 0; i < 14; i++) {
    const x = -23 + i * 14,
      y = 12 + Math.round(Math.abs(Math.sin((x + 30) / 14)) * 5);
    p.rect(x - 1, y, 2, 3, ['#ffd86a', '#ff9ab8', '#8fd8ff', '#b8f0a0'][i % 4]);
    p.glow(x, y + 2, 9, 9, '#ffd890', 0.4);
  }
  night(p, 25, 31);
  /* a plan on the wall: boxes, and noodles between them. It works. He doesn't know why either */
  p.wood(42, 9, 74, 38, '#8a5a40');
  p.rect(44, 11, 70, 34, '#343045');
  for (let y = 13; y < 45; y += 4) for (let x = 46; x < 114; x += 4) p.put(x, y, '#454059');
  for (const [x, y, w, h, c] of [
    [46, 14, 11, 9, '#b85a8a'],
    [46, 29, 11, 9, '#c8963c'],
    [68, 23, 14, 12, '#5a6ac0'],
    [92, 15, 18, 19, '#4a9a78'],
  ]) {
    p.part(t => (t.rect(x, y, w, h, '#5c5872'), t.rect(x, y, w, 3, c)), '#1c1828');
    if (w < 18) for (let j = y + 5; j < y + h - 1; j += 2) p.rect(x + 2, j, w - 5, 1, '#827e9c');
  }
  /* what comes out of it is a picture of him, asleep */
  p.rect(94, 20, 14, 12, '#2a3a6a');
  p.art(
    95,
    23,
    ['..f....f....', '.fpf..fpf...', '.ffffffff...', '.ffffffffff.', '.fkkffkkffff', '.wwwwwwfffff', '..wwwwffffff'],
    {
      f: '#f0bf7c',
      p: '#f0a090',
      k: INK,
      w: '#fff4e0',
    },
  );
  for (const [c, l] of NOODLES) {
    p.line(
      l.map(([x, y]) => [x, y + 1]),
      '#1c1828',
    );
    p.line(l, c);
    for (const [x, y] of [l[0], l[3]]) p.rect(x - 1, y - 1, 2, 2, c);
  }
  p.block(66, 38, 18, 5, '#e0705a');
  p.rect(70, 40, 10, 1, '#fff0d8');
  /* the bed: everything soft there is, in a heap, and a duvet over it */
  under(p, 28, 86, 78);
  for (const [x, y, w, h, c] of [
    [41, 76, 24, 14, '#2f8f98'],
    [62, 71, 26, 15, '#e0705a'],
    [84, 74, 26, 15, '#6f9a5c'],
    [52, 81, 24, 13, '#e8b84a'],
    [94, 82, 22, 13, '#c86a94'],
    [36, 86, 20, 11, '#8a6ad0'],
  ])
    cushion(p, x, y, w, h, c);
  p.part(t => {
    const cols = ['#8264cf', '#64b5f6', '#8264cf', '#ff7a7a', '#ffd24a'];
    for (let x = 44; x < 99; x++) {
      const u = (x - 44) / 55,
        top = 77 - Math.sin(u * Math.PI) * 6 + Math.sin(x / 5) * 0.8;
      for (let y = Math.round(top); y < 87 + Math.round(Math.sin(x / 4) * 0.8); y++) {
        const i = Math.floor((x - 44) / 11),
          j = Math.max(0, Math.floor((y - top) / 7)),
          c = cols[(i * 2 + j * 3) % 5];
        t.put(
          x,
          y,
          (x - 44) % 11 === 0 || Math.floor(y - top) % 7 === 6
            ? mix(c, '#2a1c58', 0.4)
            : y < top + 1
              ? mix(c, '#ffffff', 0.45)
              : c,
        );
      }
    }
  });
  /* the computer keeps his feet warm, so it is allowed to stay */
  under(p, 108, 84, 26);
  p.block(110, 66, 22, 18, '#8a5a40');
  p.rect(112, 74, 18, 1, '#5c3a34');
  p.block(111, 47, 20, 16, '#e4d8c8');
  p.rect(113, 49, 16, 11, '#1c1830');
  p.block(118, 63, 6, 3, '#c4b4a4');
  p.glow(121, 55, 26, 22, '#a8c8ff', 0.35);
  /* a bowl of noodles on top of it all */
  p.part(t => (t.rect(114, 41, 14, 2, '#e0483c'), t.rect(115, 43, 12, 2, '#e0483c'), t.rect(117, 45, 8, 1, '#a82c34')));
  p.rect(115, 42, 12, 1, '#fff0d8');
  p.part(t => (t.rect(115, 39, 12, 2, '#ffdf9a'), t.line([[125, 39], [130, 33]], '#a8703c'))); // prettier-ignore
  for (let x = 116; x < 126; x += 2) p.put(x, 39, '#e8b45e');
  /* the number that is up now. His is 407 */
  p.block(3, 52, 18, 11, '#3c3a48');
  p.rect(5, 54, 14, 7, '#1c1018');
  p.art(8, 55, ['.r.rrr', 'rr...r', '.r.rrr', '.r.r..', 'rrrrrr'], { r: '#ff5a4a' });
  p.glow(12, 58, 16, 12, '#ff6a5a', 0.3);
  p.wood(-1, 63, 26, 3, '#8a5a40');
  rug(p, 68, 62, '#4a4690', '#ffd890');
  dim(p, 0.4);
}

/* ---- what stands to the left and right of it all ---- */
/* ---- Lump: a palace, as far as Lump is concerned ---- */
function lump(p) {
  shell(p, 'lump', {
    tile: 24,
    wall: [
      '#7a2f42',
      q => {
        for (let x = 0; x < W; x += 16) {
          q.rect(x, 0, 8, 90, '#823548');
          q.rect(x, 0, 1, 90, '#6a2638');
        }
        /* small gold fish, wherever you look */
        for (let r = 0; r < 4; r++)
          for (let i = 0; i < W / 16; i++)
            q.art(i * 16 + 2, 4 + r * 24 + (i % 2) * 12, ['.gg.g', 'gggg.', '.gg.g'], { g: '#b98a4a' });
      },
    ],
    skirt: '#5a2a30',
    floor: '#8a5a44',
  });
  beam(p, '#5a2f2c');
  rug(p, 67, 74, '#3f5f86', '#e8c05a');
  /* the owner of all this */
  frame(p, 47, 13, 40, 34, '#d8a540', t => {
    view(t, ['#46624e', '#3f5a48', '#385040']);
    t.poly(
      [
        [0, 0],
        [9, 0],
        [4, 14],
        [0, 20],
      ],
      '#a83248',
    );
    t.rect(5, 23, 26, 6, '#b8344c');
    t.rect(5, 23, 26, 1, '#e8707c');
    t.part(q => (q.ell(20, 18, 11, 6, '#ecc27e'), q.rect(14, 21, 14, 3, '#d9a55e')), '#3a2430');
    catHead(t, 8, 12);
    t.part(q => q.art(9, 8, ['y.y.y.y', 'yyryryy', 'yyyyyyy'], { y: '#ffd45e', r: '#e2495b' }), '#3a2430');
  });
  p.rect(60, 48, 14, 3, INK);
  p.rect(61, 49, 12, 1, '#e8c05a');
  /* the scratching post. As good as new, it has never been used */
  under(p, 4, 84, 30);
  p.wood(4, 78, 30, 5, '#8a5a3a');
  p.block(13, 34, 10, 44, '#d8b888');
  for (let y = 36; y < 78; y += 2) p.rect(14, y, 8, 1, '#b8945f');
  p.part(t => (t.rect(5, 29, 27, 5, '#6a8fb0'), t.rect(5, 29, 27, 1, '#a8c8dc')));
  p.line(
    [
      [30, 34],
      [31, 42],
    ],
    '#f0e8d8',
  );
  p.part(t => (t.rect(28, 42, 7, 5, '#fff6dc'), t.rect(29, 44, 4, 1, '#d6453d')));
  /* a goldfish on a small table: company */
  under(p, 36, 84, 18);
  p.wood(43, 70, 4, 13, '#7a4a32');
  p.wood(37, 67, 17, 3, '#9a6242');
  p.part(t => {
    t.ell(45, 59, 7.5, 7, '#8fd0e6');
    t.rect(40, 51, 11, 2, '#d8f2fa');
  });
  p.rect(39, 56, 13, 1, '#d8f2fa');
  p.rect(41, 64, 9, 2, '#e0c08a');
  p.put(40, 60, '#ffffff');
  /* where the staff lives */
  p.part(t => {
    t.ell(66, 75, 5, 5, '#ffcf74');
    t.rect(61, 76, 11, 4, '#ffcf74');
  });
  p.rect(61, 80, 11, 1, '#5a2a30');
  p.part(t => t.rect(73, 72, 4, 8, '#8a5a3a'));
  p.put(74, 76, '#ffe27a');
  p.glow(66, 79, 18, 14, '#ffb85a', 0.5);
  /* the armchair. This one has been used */
  under(p, 88, 84, 40);
  p.part(t => {
    const [a, b, c] = tones('#c89a3e');
    t.rect(94, 48, 28, 32, b);
    t.ell(108, 49, 14, 6, b);
    t.rect(95, 47, 3, 22, c);
    t.rect(119, 49, 3, 26, a);
    for (const [x, y] of [
      [102, 52],
      [108, 55],
      [114, 52],
    ])
      t.put(x, y, a);
  });
  p.part(
    t => (
      t.rect(88, 64, 8, 18, '#d8ac50'),
      t.rect(88, 64, 8, 2, '#f4d080'),
      t.rect(120, 64, 8, 18, '#a87c30'),
      t.rect(120, 64, 8, 2, '#d8ac50')
    ),
  );
  p.part(t => (t.rect(96, 69, 24, 6, '#e0b458'), t.rect(96, 69, 24, 1, '#fbe0a0'), t.rect(96, 75, 24, 6, '#94702c')));
  /* claws, and what comes out of it */
  for (const x of [89, 91, 93]) p.rect(x, 67, 1, 11 - (x % 4), '#fff3dc');
  p.part(t => (t.ell(90, 82, 3, 2, '#fff3dc'), t.ell(86, 83, 2, 1.4, '#ffffff')), '#8f7a50');
  lamp(p, 108, 5, '#8a3a4c', '#ffd08a');
  dim(p, 0.4);
}

const EXTRA = {
  lump(p) {
    /* boxes: whatever came in them is somewhere else */
    under(p, -28, 85, 28);
    p.block(-26, 64, 24, 20, '#c89a68');
    p.rect(-16, 65, 4, 18, '#e8c898');
    p.block(-22, 50, 17, 13, '#d8aa78');
    p.rect(-15, 51, 3, 11, '#f0d4a8');
    p.part(t => (t.rect(-27, 48, 6, 2, '#b88858'), t.rect(-6, 48, 6, 2, '#e0b888')));
    /* the bell for the staff */
    p.rect(142, T + 5, 2, 50 - T, '#e8c05a');
    for (let y = T + 6; y < 54; y += 4) p.rect(142, y, 2, 1, '#a87c30');
    p.part(t => (t.ell(142.5, 57, 3, 3, '#b8344c'), t.rect(140, 59, 6, 6, '#d8606a')));
    under(p, 146, 85, 18);
    p.part(t => {
      const [a, b, d] = tones('#4f7a98');
      for (let j = 0; j < 26; j++) {
        const half = 3 + 5 * Math.sin((j / 26) * 3) + (j < 3 ? 1 : 0);
        t.rect(155 - half, 58 + j, half * 2, 1, b);
        t.rect(155 - half, 58 + j, 2, 1, d);
        t.rect(155 + half - 2, 58 + j, 2, 1, a);
      }
    });
    p.line(
      [
        [153, 62],
        [156, 68],
        [154, 73],
        [158, 80],
      ],
      '#e8c05a',
    );
  },
  cobble(p) {
    /* a cauldron */
    under(p, -27, 88, 26);
    p.part(t => {
      for (const x of [-22, -7]) t.rect(x, 84, 2, 5, '#2b2834');
      for (let j = 0; j < 15; j++) {
        const h = 11.5 * Math.sqrt(1 - ((j - 6) / 10) ** 2);
        for (let i = -h; i <= h; i++) t.put(-14 + i, 71 + j, i < -h * 0.5 ? '#6a6678' : i < h * 0.3 ? '#494554' : '#33303e');
      }
      t.rect(-26, 69, 25, 2, '#6a6678');
      t.ell(-14, 69, 10, 2, '#5fe06a');
      t.rect(-20, 68, 6, 1, '#c8ffb0');
    });
    p.glow(-14, 66, 22, 18, '#6aff7a', 0.45);
    /* a barrel of scrolls */
    p.part(t => {
      for (const [x, y, l] of [
        [142, 58, -1],
        [147, 54, 0],
        [152, 59, 1],
      ])
        for (let j = 0; j < 16; j++) t.rect(x - (l * j) / 8, y + j, 4, 1, j < 1 ? '#c4a870' : j === 7 ? '#d6453d' : '#f0e2bc');
    });
    barrel(p, 149, 86, 22, 19, '#7a4a30');
  },
  rollo(p) {
    plant(p, 149, 86, '#5f9fc4', '#3f9a5a', 38, 6);
    frame(p, 139, 20, 18, 22, '#8a5c38', t => {
      t.rect(0, 0, 14, 18, '#f4e8c8');
      t.rect(7, 8, 1, 10, '#4f9f4a');
      t.rect(4, 12, 3, 2, '#7fc45a');
      for (const [x, y] of [
        [7, 3],
        [4, 6],
        [10, 6],
        [7, 9],
      ])
        t.ell(x, y, 2, 2, '#e86ab0');
      t.ell(7, 6, 1.4, 1.4, '#ffd45e');
    });
    /* a small guitar */
    under(p, -22, 85, 14);
    p.part(t => {
      t.rect(-16, 40, 3, 26, '#6b4228');
      t.rect(-17, 36, 5, 5, '#4a2c1c');
      t.ell(-15, 66, 5, 5, '#d8883c');
      t.ell(-15, 76, 7, 8, '#d8883c');
      t.ell(-17, 74, 3, 6, '#f0b05c');
      t.ell(-15, 71, 2, 2, '#33241c');
      t.rect(-17, 79, 5, 1, '#6b4228');
      t.rect(-15, 40, 1, 39, '#fff0cf');
    });
  },
  bruno(p) {
    plant(p, -14, 88, '#5a6f86', '#5a9a4c', 26, 3);
    lantern(p, 148, 12);
    under(p, 139, 86, 20);
    p.wood(139, 74, 20, 3, '#8a5736');
    p.wood(141, 77, 3, 9, '#8a5736');
    p.wood(154, 77, 3, 9, '#8a5736');
    p.part(t => {
      t.rect(143, 70, 12, 4, '#f4ead8');
      t.rect(143, 66, 12, 4, '#7fb4d0');
      t.rect(143, 66, 12, 1, '#b4dcec');
      t.rect(143, 70, 12, 1, '#ffffff');
    });
  },
  gus(p) {
    /* a traffic light, who knows from where */
    under(p, -23, 86, 18);
    p.block(-20, 83, 12, 3, '#4a4e5c');
    p.block(-15, 52, 2, 31, '#6a7080');
    p.block(-20, 24, 12, 29, '#3c4250');
    for (const [y, c, on] of [
      [29, '#ff5a4a', 0],
      [38, '#ffc93c', 0],
      [47, '#5fe07a', 1],
    ]) {
      p.ell(-14.5, y, 3.4, 3.4, on ? c : mix(c, '#20242e', 0.62));
      if (on) p.rect(-16, y - 2, 2, 1, '#e0ffd8');
    }
    p.glow(-14, 47, 16, 16, '#5fe07a', 0.4);
    /* and a flamingo from a front garden */
    under(p, 142, 86, 14);
    p.part(t => {
      t.rect(148, 68, 1, 18, '#c8743c');
      t.rect(152, 68, 1, 18, '#c8743c');
      t.ell(151, 62, 8, 6, '#f07aa8');
      t.ell(153, 60, 5, 3, '#ffa8c8');
      t.line(
        [
          [144, 61],
          [142, 54],
          [146, 48],
          [144, 42],
        ],
        '#f07aa8',
      );
      t.line(
        [
          [145, 61],
          [143, 54],
          [147, 48],
          [145, 42],
        ],
        '#ffa8c8',
      );
      t.rect(141, 40, 5, 4, '#f07aa8');
      t.rect(138, 42, 3, 2, '#fff0e0');
      t.rect(137, 43, 2, 3, '#33242a');
    });
    p.put(143, 41, INK);
  },
  moby(p) {
    barrel(p, -15, 86, 22, 27, '#a06c42');
    p.part(t => {
      for (let i = 0; i < 3; i++)
        t.art(-22 + i * 5, 52 + (i % 2) * 2, ['.b.', 'bwb', 'bwb', 'bwb', '.b.', 'b.b'], { b: '#8ab4d0', w: '#dcecf4' });
    });
    /* a chart with a cross on it */
    p.part(t => t.rect(136, 24, 24, 22, '#ecd8a4'));
    p.rect(136, 24, 24, 1, '#fff2cc');
    p.ell(143, 32, 4, 3, '#a8b870');
    p.ell(153, 39, 4, 3, '#a8b870');
    for (let i = 0; i < 6; i++) p.put(144 + i * 1.6, 34 + i * 0.8 + (i % 2), '#8a5a34');
    p.rect(152, 38, 1, 3, '#d6453d');
    p.rect(151, 39, 3, 1, '#d6453d');
    barrel(p, 149, 86, 18, 15, '#8a5a38');
    p.block(145, 58, 9, 11, '#c99b3e');
    p.rect(147, 60, 5, 7, '#fff0a8');
    p.rect(149, 55, 1, 3, INK);
    p.glow(149, 63, 26, 24, '#ffc860', 0.55);
  },
  brick(p) {
    /* sacks of mortar */
    under(p, 135, 87, 28);
    for (const [x, y, w] of [
      [136, 77, 25],
      [138, 68, 21],
    ])
      p.part(t => {
        t.rect(x, y, w, 9, '#d8ccb4');
        t.rect(x + 1, y, w - 2, 2, '#f4ecd8');
        t.rect(x, y + 7, w, 2, '#a89c88');
        t.rect(x + w / 2 - 3, y + 3, 6, 3, '#d0603c');
      });
    /* a ladder and a spade against the wall */
    under(p, -26, 86, 24);
    p.part(t => {
      for (const x of [-24, -13]) t.rect(x, 26, 2, 60, '#d8a464');
      for (let y = 32; y < 84; y += 9) t.rect(-22, y, 9, 2, '#b87c44');
    });
    p.part(t => {
      t.rect(-4, 38, 2, 34, '#a8713f');
      t.rect(-6, 35, 6, 3, '#6b4228');
      t.rect(-7, 71, 8, 10, '#a4b0bc');
      t.rect(-6, 81, 6, 3, '#a4b0bc');
      t.rect(-7, 71, 2, 10, '#e0e8f0');
    });
  },
  nimbo(p) {
    under(p, -25, 82, 36);
    rack(p, -13, 71);
    under(p, 137, 85, 24);
    /* a cloud in a jar on a stand */
    p.block(140, 70, 18, 14, '#4a5070');
    p.rect(142, 74, 14, 1, '#2c3048');
    p.rect(142, 78, 14, 1, '#2c3048');
    p.rect(144, 81, 2, 1, '#5df08a');
    p.part(t => {
      t.rect(142, 50, 14, 19, '#8f9ad8');
      t.rect(142, 50, 2, 19, '#d8e0ff');
      t.rect(141, 47, 16, 3, '#d8cfb8');
    });
    p.ell(150, 59, 4, 3, '#ffffff');
    p.ell(147, 60, 2.4, 2, '#ffffff');
    p.rect(146, 62, 8, 1, '#c8d0f4');
    p.rect(150, 64, 1, 2, '#ffe27a');
    p.rect(149, 65, 1, 2, '#ffe27a');
    p.glow(149, 60, 20, 20, '#b8c8ff', 0.4);
  },
  mop(p) {
    /* a spinning wheel */
    under(p, -28, 85, 27);
    p.part(t => {
      for (let i = 0; i < 90; i++)
        for (const r of [10, 9])
          t.put(-17 + Math.cos((i / 90) * 6.283) * r, 61 + Math.sin((i / 90) * 6.283) * r, r > 9 ? '#c8905a' : '#8f5f3c');
      for (let k = 0; k < 4; k++)
        t.line(
          [
            [-17 + Math.cos((k * Math.PI) / 4) * 8, 61 + Math.sin((k * Math.PI) / 4) * 8],
            [-17 - Math.cos((k * Math.PI) / 4) * 8, 61 - Math.sin((k * Math.PI) / 4) * 8],
          ],
          '#a87148',
        );
      t.ell(-17, 61, 1.6, 1.6, '#e0b070');
    });
    p.wood(-27, 73, 25, 3, '#8f5f3c');
    p.wood(-25, 76, 3, 9, '#8f5f3c');
    p.wood(-7, 76, 3, 9, '#8f5f3c');
    p.wood(-5, 56, 2, 17, '#8f5f3c');
    p.part(t => (t.ell(-4, 54, 3.4, 4.4, '#f0b078'), t.ell(-5, 52, 1.8, 2, '#ffd4a4')));
    /* wool in a basket */
    under(p, 136, 86, 26);
    p.part(t => {
      for (const [x, y, c] of [
        [142, 69, '#d8743c'],
        [150, 66, '#4a8a9c'],
        [156, 70, '#e8c04a'],
        [148, 72, '#c04e3c'],
      ]) {
        const [a, b, d] = tones(c);
        t.ell(x, y, 5, 5, b);
        for (let i = -3; i < 4; i += 2)
          t.line(
            [
              [x + i - 1, y - 3],
              [x + i + 1, y + 3],
            ],
            i < 0 ? d : a,
          );
      }
    });
    p.part(t => {
      const [a, b, d] = tones('#c89a5a');
      for (let j = 0; j < 13; j++)
        for (let i = -12 + Math.floor(j / 5); i < 12 - Math.floor(j / 5); i++)
          t.put(149 + i, 73 + j, j < 2 ? d : (Math.floor(i / 3) + Math.floor(j / 2)) % 2 ? b : a);
    });
  },
  noodle(p) {
    /* a harp, bigger than he is */
    under(p, -27, 86, 25);
    p.part(t => {
      const [a, b, d] = tones('#d8a03c');
      for (let j = 0; j < 46; j++) t.rect(-25, 39 + j, 3, 1, j % 9 === 4 ? d : b);
      for (let i = 0; i < 20; i++) t.rect(-24 + i, 38 + Math.round(Math.sin(i / 4.2) * 3.4), 1, 4, i % 3 ? b : a);
      for (let j = 0; j < 40; j++) t.rect(-5 - j * 0.42, 42 + j, 4, 1, j % 2 ? b : a);
      t.rect(-27, 83, 15, 3, a);
      t.ell(-24, 37, 3, 3, d);
    });
    for (let i = 0; i < 7; i++) p.rect(-20 + i * 2, 43 + Math.round(Math.sin((i * 2 + 4) / 4.2) * 3.4), 1, 34 - i * 5, '#fff4d8');
    /* a cupboard for wires. They are sorted, by colour */
    under(p, 138, 86, 24);
    p.wood(139, 34, 22, 52, '#8a5a40');
    for (let r = 0; r < 4; r++) {
      const y = 37 + r * 12;
      p.rect(141, y, 18, 9, '#4a2c34');
      p.rect(141, y + 9, 18, 1, '#b8805a');
      for (let i = 0; i < 2; i++) {
        const c = ['#ff8fb0', '#6cc4f4', '#ffd45e', '#8fd08a', '#b89aff', '#ff9a5a', '#6cc4f4', '#ff8fb0'][r * 2 + i],
          x = 145.5 + i * 9;
        p.part(t => (t.ell(x, y + 5, 3.6, 3.4, c), t.ell(x, y + 5, 1.4, 1.4, '#4a2c34')));
        p.rect(x - 2, y + 2, 3, 1, mix(c, '#ffffff', 0.5));
      }
    }
  },
  nook(p) {
    /* coats, and an umbrella */
    under(p, -21, 85, 14);
    p.part(t => {
      t.rect(-15, 32, 2, 53, '#7a4a2e');
      t.rect(-20, 83, 12, 2, '#7a4a2e');
      t.rect(-21, 36, 14, 2, '#7a4a2e');
      t.rect(-22, 33, 2, 4, '#7a4a2e');
      t.rect(-8, 33, 2, 4, '#7a4a2e');
    });
    p.part(t => {
      for (let j = 0; j < 27; j++) t.rect(-24 - j * 0.12, 39 + j, 8 + j * 0.2, 1, j % 9 === 8 ? '#c8942c' : '#e8b84a');
      t.rect(-23, 39, 2, 26, '#ffd87c');
    });
    p.part(t => {
      t.ell(-8, 33, 5, 3, '#5a7a86');
      t.rect(-14, 34, 13, 2, '#486470');
    });
    shelves(p, 139, 30, 22, 53, '#7a4a2e', [
      (x, y, w) => books(p, x + 1, y, w - 1, 5),
      (x, y, w) => books(p, x + 1, y, w - 1, 19),
      (x, y, w) => books(p, x + 1, y, w - 1, 43),
      (x, y, w) => books(p, x + 1, y, w - 1, 71),
    ]);
  },
  dunk(p) {
    /* his bath, on lion's feet, and somebody small in it */
    under(p, -26, 86, 28);
    p.part(t => {
      t.rect(-9, 57, 2, 12, '#d8a83c');
      t.rect(-13, 56, 6, 2, '#f0cc70');
      t.rect(-10, 54, 4, 1, '#d8a83c');
    });
    p.part(t => t.art(-22, 63, ['.yy....', 'oyky...', '.yyy..y', '.yyyyyy', '..yyyyy'], { y: '#ffd45e', k: INK, o: '#f0862c' }));
    p.part(t => {
      const [a, b, d] = tones('#e8eef0');
      t.rect(-27, 68, 30, 2, '#ffffff');
      for (let j = 0; j < 12; j++) {
        const in_ = (j / 11) ** 2 * 5;
        t.rect(-26 + in_, 70 + j, 28 - in_ * 2, 1, b);
        t.rect(-26 + in_, 70 + j, 4, 1, d);
        t.rect(-2 - in_, 70 + j, 4, 1, mix(a, b, 0.4));
      }
      for (const x of [-21, -7]) t.rect(x, 82, 4, 4, '#d8a83c');
    });
    p.rect(-26, 68, 28, 1, '#8fd0ea');
    /* a violin, and what he plays from */
    under(p, 137, 86, 24);
    p.part(t => {
      t.rect(153, 58, 1, 24, '#4a4e5c');
      for (let j = 0; j < 5; j++)
        (t.rect(152 - j * 1.4, 81 + j, 2, 1, '#4a4e5c'), t.rect(153 + j * 1.4, 81 + j, 2, 1, '#4a4e5c'));
      t.rect(146, 46, 15, 12, '#6a7080');
    });
    p.rect(147, 45, 13, 11, '#fff8e8');
    p.rect(153, 45, 1, 11, '#c8b898');
    for (const y of [47, 50, 53]) {
      p.rect(148, y, 4, 1, '#8a94a4');
      p.rect(155, y, 4, 1, '#8a94a4');
    }
    for (const [x, y] of [
      [149, 48],
      [151, 51],
      [156, 48],
      [158, 54],
    ])
      p.rect(x, y, 1, 2, INK);
    p.part(t => {
      t.rect(141, 57, 2, 12, '#4a2c1c');
      t.rect(140, 55, 4, 3, '#7a4a2e');
      t.ell(141.5, 71, 4, 3.6, '#c8703a');
      t.rect(139, 73, 6, 3, '#a8562a');
      t.ell(141.5, 79, 5, 4.6, '#c8703a');
      t.rect(138, 70, 2, 3, '#e89a5c');
      t.rect(137, 78, 2, 3, '#e89a5c');
      t.rect(141, 58, 1, 21, '#fff0cf');
      t.rect(140, 79, 4, 2, '#4a2c1c');
    });
  },
};
const ROOMS = { cobble, rollo, bruno, gus, moby, brick, nimbo, nook, dunk, mop, lump, noodle };
export const rooms = Object.fromEntries(
  Object.entries(ROOMS).map(([id, draw]) => [
    id,
    (more, { up, down } = {}) => {
      const p = sheet(more, up, down);
      p.ox += SIDE;
      draw(p);
      p.ox -= SIDE;
      return p;
    },
  ]),
);
