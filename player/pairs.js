/* What only two of them do with each other, because of who they are. In the same shape as in friends.js, and only once they are
   friends, or really not. `two` says which, and gives them in that order, whoever of them has started it. */
import { clamp, one } from './rules.js';
import { ease, hill, lerp, now } from './util.js';
import { back, brief, carries, fetches, has, hearts, INK, pairUp, rnd, sulk, takesAway } from './friends.js';
import { face, hop, jet, pic, sketch, splash, stand, teller, until } from './plays.js';

const two = (a, b, play, o) => ({
  lead: p => [a, b].includes(p.pack.id),
  with: (q, p) => [a, b].includes(q.pack.id) && q.pack.id !== p.pack.id,
  only: 'friends',
  mood: 1,
  play: async (s, q) => {
    const [g] = s.invite(true, q);
    if (!g) return;
    const l = [s.pet, q];
    await play(
      s,
      l.find(p => p.pack.id === a),
      l.find(p => p.pack.id === b),
      teller(s, [g]),
      g,
    );
  },
  ...o,
});

const FOG = pic(46, 26, (x, y) => {
  const near = Math.min(
    ...[
      [23, 13, 12],
      [11, 17, 9],
      [35, 16, 10],
      [17, 9, 8],
      [30, 8, 7],
    ].map(([a, b, r]) => Math.hypot(x - a, y - b) - r),
  );
  return near > 0 ? null : near > -2 || y > 21 ? '#d9d8eaE0' : '#f3f1faF0';
});
/* drops from one place to another, in a bow */
const drops = (s, from, to, n = 10, high = 26) => {
  for (let i = 0; i < n; i++) {
    const a = [from[0] + rnd(-3, 3) * s.u, from[1]],
      b = [to[0] + rnd(-8, 8) * s.u - a[0], to[1] + rnd(-4, 4) * s.u - a[1]];
    s.bit(...a, {
      color: one(['#5bb8ff', '#8fd4ff', '#c8ecff']),
      size: 2 * s.u,
      delay: i * 60,
      ms: 620,
      to: Array.from({ length: 6 }, (_, k) => {
        const t = (k + 1) / 6;
        return [b[0] * t, b[1] * t - high * s.u * hill(t)];
      }),
    });
  }
};
/* rain from under a cloud, for as long as on() says so */
const rains = (s, from, on, low) =>
  s.every(45, () => {
    if (!on()) return;
    const x = from.x + rnd(-0.7, 0.7) * from.half,
      y = low(x);
    s.bit(x, from.y - 2 * s.u, {
      color: one(['#5bb8ff', '#8fd4ff', '#3f8fe0']),
      size: 2 * s.u,
      ms: 330,
      to: [[0, y - from.y, 1]],
      easing: 'ease-in',
    });
    if (Math.random() < 0.4)
      s.bit(x, y, { color: '#c8ecff', size: 1.6 * s.u, delay: 330, ms: 220, to: [[rnd(-6, 6) * s.u, -5 * s.u, 0]] });
  });
const flies = (x, to, y, ms = 900) => {
  const [a, b] = [x.x, x.y];
  face(x, to);
  x.air = true;
  x.on = '';
  x.loop(x.pack.moves.fly?.id || x.pick('leap'));
  return x.over(ms, t => {
    x.x = lerp(a, to, ease(t));
    x.y = lerp(b, y, ease(Math.min(1, t * 1.2)));
  });
};

const BRICKS = ['#c25a3c', '#d16a48', '#b54f35'],
  BW = 9,
  BH = 5,
  COLS = 3,
  ROWS = 6,
  WALL = 86;
/* n bricks of the wall stand, the others lie in a heap beside it. wet: how much of it the rain has taken, 0 to 1 */
const wall = (n, wet = 0) => {
  const W = WALL,
    H = ROWS * BH,
    out = pic(W, H, () => null),
    left = 34,
    put = (x, y, i) => {
      for (let a = 0; a < BW; a++)
        for (let b = 0; b < BH; b++) {
          const X = Math.round(x) + a,
            Y = y + b;
          if (X < 0 || X >= W || Y < 0 || Y >= H) continue;
          out.px[Y * W + X] = a === BW - 1 || b === BH - 1 ? '#3a2320' : b ? BRICKS[i % 3] : '#e58a66';
        }
    };
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / COLS);
    put(left + (i % COLS) * BW + (r % 2 ? 4 : 0), H - (r + 1) * BH, i * 2 + r);
  }
  const heap = [
    [0, 0],
    [10, 0],
    [20, 0],
    [4, 1],
    [14, 1],
    [9, 2],
  ];
  for (let i = 0; i < Math.ceil((COLS * ROWS - n) / 3); i++) put(heap[i][0], H - (heap[i][1] + 1) * BH, i);
  if (!wet) return out;
  /* it was never fired: it runs down, and becomes wider */
  const low = pic(W, H, (x, y) => {
    const drop = Math.round(H * wet * (0.88 + 0.12 * Math.sin(x * 0.55) * (1 - wet))),
      c = y >= drop ? out.px[(y - drop) * W + x] : null,
      from = Math.abs(x - left - 15) / (8 + 24 * wet);
    if (from < 1 && H - 1 - y < (1 - from * from) * 6 * wet)
      return from > 0.86 || y === H - 1 ? '#8a3d29' : (x + y) % 7 ? '#c0603f' : '#d97f5c';
    return c;
  });
  return low;
};

/* it hangs in the wind, and it points */
const ARROW = sketch(
  { k: INK, y: '#ffd45e', o: '#d9a441' },
  '..kk.............kkk....',
  '.kyykk...........kyykk..',
  'kyyyykkkkkkkkkkkkkyyyykk',
  'kyyyyyyyyyyyyyyyyyyyyyyk',
  'kooookkkkkkkkkkkkkooookk',
  '.kookk...........kookk..',
  '..kk.............kkk....',
);

/* The alarm clock of the sleeping contest, and the board that counts its rounds */
const CLOCK = sketch(
  { k: INK, r: '#e2495b', p: '#ff8f97', y: '#ffc83d', w: '#fff8e8', g: '#d9cdb8' },
  '.kkk.....kkk.',
  'kyyykkkkkyyyk',
  'kyykrrrrrkyyk',
  '.kkrpwwwrrkk.',
  '..krwwkwwrk..',
  '.krwwwkwwwrk.',
  '.krwwwkkkwrk.',
  '.krwwwwwwwrk.',
  '..krwwwwwrk..',
  '..kkrgggrkk..',
  '.kykkrrrkkyk.',
  '.kk..kkk..kk.',
);
const ZED = sketch({ z: '#cfc0ff' }, 'zzzz', '..z.', '.z..', 'zzzz');
const DIGITS = [
  [7, 5, 5, 5, 7],
  [2, 6, 2, 2, 7],
  [7, 1, 7, 4, 7],
  [7, 1, 7, 1, 7],
  [5, 5, 7, 1, 1],
  [7, 4, 7, 1, 7],
  [7, 4, 7, 5, 7],
  [7, 1, 1, 2, 2],
  [7, 5, 7, 5, 7],
  [7, 5, 7, 1, 7],
];
/* fold: how far the last card has turned over, 0 to 1 */
const rounds = (n, fold = 1) =>
  pic(25, 46, (x, y) => {
    if (y > 14) return x === 11 || x === 13 ? INK : x === 12 ? '#a06a3a' : null;
    if (!x || x === 24 || !y || y === 14) return INK;
    if (x === 1 || x === 23 || y === 1 || y === 13) return '#c08a4e';
    const i = Math.floor((x - 2) / 7),
      a = (x - 2) % 7,
      b = y - 2;
    if (i > 2 || a === 6 || (i === 2 && fold < 1 && Math.abs(b - 5) > 5 * Math.abs(1 - 2 * fold))) return '#3a2c48';
    const row = DIGITS[+String(n)[i]][Math.floor((b - 0.5) / 2)],
      on = a > 0 && a < 5 && b > 0 && b < 11 && row !== undefined && (row >> (2 - Math.floor(((a - 1) * 3) / 4))) & 1;
    return on ? '#2a1a22' : b === 5 ? '#d9cdb8' : '#fff8e8';
  });

export const PAIRS = {
  /* He is hot, and Moby pours. Everybody else sees only fog */
  sauna: two('cobble', 'moby', async (s, c, m, tell, g) => {
    const u = s.u;
    await pairUp(s, g, 34, { room: 14 });
    const mid = (c.x + m.x) / 2,
      wide = Math.abs(c.x - m.x) + c.half + m.half,
      fog = [];
    tell(c, x => (face(x, m.x), x.loop('glow')));
    s.sound('fire', { x: c.x, loud: 0.6 });
    await s.wait(900);
    for (let round = 0; round < 3; round++) {
      const spout = tell(m, x => (face(x, c.x), x.play('spout', { rate: 1.7 })));
      await s.wait(800);
      const hat = [c.x, c.y - c.high * 0.8];
      drops(s, [m.x, m.y - m.high], hat, 12);
      await s.wait(600);
      s.sound('splash', { x: c.x, loud: 0.5 });
      s.sound('groan', { x: c.x, loud: 0.2, pitch: 2 });
      /* it hisses, and there it comes, out of the water on his hat */
      for (let i = 0; i < 4; i++) {
        const k = round * 4 + i,
          e = s.prop(FOG, ...hat, 'pxm-front'),
          to = [mid + ((((k * 5) % 12) + 0.5) / 12 - 0.5) * (wide + 40 * u), s.ground.y - [0, 14, 30, 6][k % 4] * u + 4 * u];
        const f = { e, to, k };
        fog.push(f);
        s.wait(i * 170).then(() =>
          s.carry(1300, t => e.at(lerp(hat[0], to[0], ease(t)), lerp(hat[1], to[1], ease(t)), 0, 0, 0.15 + 1.15 * ease(t))),
        );
        e.at(...hat, 0, 0, 0.15);
      }
      await s._(spout);
      tell(m, x => x.loop(x.idle()));
    }
    /* nobody can see them, but they can be heard */
    s.tick(t => {
      if (fog.over) return false;
      for (const { e, to, k } of fog) if (now() > fog.from) e.at(to[0] + Math.sin(t / 900 + k) * 4 * u, to[1], 0, 0, 1.3);
      return true;
    });
    fog.from = now() + 900;
    await s.wait(700);
    s.says(m, 'Aaah.', 1700);
    await s.wait(1300);
    s.says(c, 'Aaah.', 1700);
    s.best?.([c, m]);
    await s.wait(1100);
    s.react('notice');
    await s.wait(2600);
    /* it lifts */
    fog.over = true;
    s.sound('whoosh', { x: mid, loud: 0.4 });
    s.carry(1900, t => {
      for (const { e, to, k } of fog) {
        e.at(to[0] + (to[0] - mid) * 0.4 * t, to[1] - (30 + (k % 4) * 9) * u * t * t, 0, 0, 1.3);
        e.el.style.opacity = 1 - ease(Math.max(0, t * 1.3 - 0.3));
      }
    });
    await s.wait(1500);
    tell(c, x => brief(x, 'thanks', 2400));
    await tell(m, x => brief(x, 'done', 2400));
    s.world.count(c, 'sauna');
  }),
  /* The only quiet hour of the day. Nobody dares to move */
  siesta: two('bruno', 'gus', async (s, b, q, tell, g) => {
    const u = s.u;
    s.star = q; // on his back
    await pairUp(s, g, 14, { room: 20 });
    tell(b, x => (face(x, q.x), x.loop('bathnap')));
    await s.wait(700);
    await tell(q, x => (face(x, b.x), brief(x, 'thinking', 1500)));
    /* for once he doesn't say what he was going to say */
    await tell(q, x => x.play('yawn', { rate: 1.3 }));
    const seat = [b.x - b.dir * 9 * u, b.y - 21 * u];
    let up = true;
    const nap = tell(
      q,
      async x => {
        await hop(x, ...seat, 26 * u);
        s.sound('thump', { x: b.x, loud: 0.3 });
        x.dir = b.dir;
        x.loop('sleep', { shadow: false });
        await x.every(() => {
          [x.x, x.y] = seat;
          return !up;
        });
        await x.play('stretch', { rate: 1.4, shadow: false });
        await hop(x, clamp(b.x - b.dir * (b.half + x.half + 8 * u), ...x.range(s.ground)), s.ground.y, 16 * u, 520);
        x.land(s.ground, x.x);
        face(x, b.x);
        await brief(x, 'tap', 2000);
      },
      30000,
    );
    await s.wait(1600);
    const box = s.music('musicbox', { loop: true, loud: 0.35 });
    s.best?.([b, q]);
    /* the others go on tiptoe */
    const m = s.guests.find(x => x !== g && x.here && s.crowd.has(x.pet) && !x.pet.roof && x.pet.key === s.pet.key);
    if (m) {
      s.kept = null;
      m.do(async x => {
        const side = Math.sign(b.x - x.x) || 1;
        s.says(x, 'Shh.', 1500, { loud: 0.3 });
        await x.wait(900);
        await x.walk(
          clamp(b.x - side * (b.half + x.half + (side === b.dir ? 2 * q.half + 24 * u : 30 * u)), ...x.range()),
          'sneak',
        );
        face(x, b.x);
        s.says(x, 'He is asleep. Finally.', 2300, { loud: 0.3 });
        x.loop(x.pick('quiet'));
      }, 14000);
    }
    await s.wait(m ? 8500 : 6000);
    box.stop();
    up = false;
    await nap;
    await tell(b, x => x.act('waking', { rate: 1.2 }));
  }),
  /* Who sleeps longer. This is round 214, and even the alarm clock gives up */
  contest: two('lump', 'noodle', async (s, l, n, tell, g) => {
    const u = s.u;
    await pairUp(s, g, 42, { room: 12 });
    const at = (l.x + Math.sign(n.x - l.x) * l.half + n.x - Math.sign(n.x - l.x) * n.half) / 2,
      board = stand(s, rounds(214), at, 'pxm-back'),
      clock = stand(s, CLOCK, at, 'pxm-front');
    tell(l, x => face(x, at));
    tell(n, x => face(x, at));
    s.sound('pop', { x: at });
    clock.up();
    await board.up();
    await s.wait(700);
    s.says(l, 'Ready?', 1300);
    await s.wait(1500);
    s.says(n, 'Goodnight.', 1200);
    await s.wait(900);
    let over = false;
    const sleeps = x =>
      tell(
        x,
        async q => {
          q.loop('sleep');
          await until(q, () => over, 40000);
        },
        42000,
      );
    sleeps(n);
    await s.wait(250);
    sleeps(l);
    s.sound('bell', { x: at, loud: 0.4 });
    await s.wait(2600);
    /* it rings, louder each time, and hops about. Nobody hears it */
    for (const [ms, high, loud] of [
      [900, 3, 0.35],
      [1300, 7, 0.55],
      [1700, 13, 0.75],
    ]) {
      s.sound('buzz', { x: at, loud });
      s.sound('bell', { x: at, loud, pitch: 1.6 });
      await s.carry(ms, t => {
        const k = (t * ms) / 130;
        clock.at(
          at + Math.sin(k * 5) * u,
          s.ground.y - high * u * Math.abs(Math.sin(k)) * hill(t),
          0,
          Math.sin(k * 3) * 0.16 * hill(t),
        );
      });
      clock.at(at, s.ground.y);
      await s.wait(900);
    }
    /* so it lies down as well */
    s.sound('powerdown', { x: at, loud: 0.4 });
    await s.carry(700, t => clock.at(at, s.ground.y + 1 * u * t, 0, -1.45 * ease(t)));
    s.sound('snooze', { x: at, loud: 0.3, pitch: 1.6 });
    s.best?.([l, n], board);
    for (let i = 0; i < 4; i++) {
      const z = s.prop(ZED, at, s.ground.y - 12 * u, 'pxm-front');
      s.carry(1700, t => {
        z.at(at + (3 * Math.sin(t * 5) + 3 * t) * u, s.ground.y - (12 + 15 * t) * u);
        z.el.style.opacity = 1 - ease(Math.max(0, t * 2 - 1));
      }).then(() => z.away(0));
      await s.wait(1050);
    }
    /* nobody has lost: next round */
    s.sound('snap', { x: at, loud: 0.6 });
    await s.carry(420, t => board.show(rounds(t < 0.5 ? 214 : 215, t).px));
    s.react('laugh');
    await s.wait(2200);
    over = true;
    s.world.count(l, 'contest');
    tell(l, x => x.act('waking', { rate: 1.3 }));
    await tell(n, x => x.act('waking', { rate: 1.3 }));
    s.says(n, 'Who won?', 1500);
    await s.wait(1700);
    s.says(l, 'The clock.', 1700);
    await s.wait(1300);
    clock.away();
    await board.down();
  }),
  /* Moby spouts it up, and Nimbo rains it down again */
  cycle: two('nimbo', 'moby', async (s, n, m, tell, g) => {
    const u = s.u;
    await pairUp(s, g, 10, { room: 10 });
    const water = jet(s, m);
    let level = 0,
      up = false,
      over = false,
      pours = false;
    tell(m, x => (face(x, n.x), water.blow()));
    const ride = tell(
      n,
      async x => {
        await flies(x, m.x, m.y - m.high - 26 * u);
        up = true;
        x.loop('hover', { shadow: false });
        await x.every(() => {
          x.x += (water.middle() - x.x) * 0.2;
          x.y += (Math.min(water.top(), m.y - m.high - 14 * u) + 3 * u - x.y) * 0.16;
          return over;
        });
        const side = x.x < (s.ground.x0 + s.ground.x1) / 2 ? 1 : -1;
        await flies(x, clamp(m.x + side * (m.half + x.half + 8 * u), ...x.range(s.ground)), s.ground.y, 800);
        x.land(s.ground, x.x);
        face(x, m.x);
      },
      32000,
    );
    rains(
      s,
      n,
      () => pours,
      () => m.y - m.high * 0.85,
    );
    await s._(until(s.pet, () => up || !g.here, 4000));
    if (!up) return water.away();
    for (let i = 0; i < 3; i++) {
      s.sound('splash', { x: m.x, loud: 0.5 });
      const from = level;
      await s.carry(1000, t => (water.level = level = lerp(from, 0.95, ease(t))));
      await s.wait(500);
      if (i === 1) s.best?.([n, m]);
      pours = true;
      tell(n, x => x.pack.anims.pour && (x.air = true));
      n.loop('pour', { shadow: false });
      await s.carry(1500, t => (water.level = level = lerp(0.95, 0.15, ease(t))));
      pours = false;
      n.loop('hover', { shadow: false });
      await s.wait(250);
      if (i === 0) s.says(m, 'Again!', 1500);
    }
    await s.carry(300, t => (water.level = level * (1 - t)));
    water.away();
    over = true;
    tell(m, x => x.loop(x.idle()));
    await ride;
    splash(s, m.x, m.y - m.high, 12);
    tell(n, x => brief(x, 'tap', 2200));
    await tell(m, x => brief(x, 'tickle', 2200));
  }),
  /* He mends the wall, and nobody has asked him to. There is soup for it */
  repairs: two('brick', 'nook', async (s, b, h, tell, g) => {
    await pairUp(s, g, 26);
    tell(h, x => (face(x, b.x), x.loop('idle')));
    await tell(b, x => (face(x, h.x), x.play('knock', { rate: 1.5 })));
    s.says(b, 'Load-bearing?', 2200);
    tell(b, x => x.loop(x.idle()));
    await s.wait(1700);
    s.says(h, 'Always was.', 2000);
    await s.wait(1500);
    const works = tell(b, x => x.play('hammer', { rate: 2 }), 12000);
    s.wait(2300).then(() => s.best?.([b, h]));
    await works;
    await tell(b, x => brief(x, 'done', 2000));
    if (!has(h, 'give') || !h.pack.foods.some(f => f.id === 'soup')) return;
    /* out of the window with it */
    const picture = h.pack.thing('soup'),
      eats = b.pack.foods.find(f => f.id === 'soup');
    let bowl;
    await tell(h, async x => {
      face(x, b.x);
      const it = carries(s, x, picture, x.dir);
      bowl = await it.down();
      x.loop(x.idle());
    });
    await tell(
      b,
      async x => {
        const at = bowl.where(),
          d = Math.sign(at - x.x) || 1;
        await x.walk(at - d * x.apart('soup', eats.eat), 'calm');
        x.dir = d;
        bowl.away(0);
        const got = await x.grab('soup', eats.eat);
        await x.play(eats.eat, { item: 'soup', dir: d, skip: got || eats.skip, rate: 1.6 });
      },
      16000,
    );
    s.says(b, 'Load-bearing soup.', 2300);
    hearts(s, h, 4);
    tell(b, x => x.loop(x.idle()));
    await tell(h, x => brief(x, 'tap', 2400));
  }),
  /* A house with a light on: that has to be a hotel. He sleeps against the wall, and is very pleased with the service */
  hotel: two('mop', 'nook', async (s, m, h, tell, g) => {
    await pairUp(s, g, 12, { room: 12 });
    tell(h, x => (face(x, m.x), x.loop('idle')));
    await tell(m, x => (face(x, h.x), x.play('who', { rate: 1.3 })));
    s.says(m, 'A room, please.', 2000);
    tell(m, x => x.loop(x.idle()));
    await s.wait(700);
    s.react('notice');
    await s.wait(1500);
    s.says(h, 'I am the room.', 2200);
    await s.wait(2400);
    s.says(m, 'Is there breakfast?', 2000);
    await tell(h, x => brief(x, 'tap', 2200));
    /* the light is on for him until he sleeps */
    tell(h, x => (face(x, m.x), x.loop('evening')), 30000);
    tell(m, x => (face(x, h.x), x.loop('loaf')), 30000);
    const box = s.music('musicbox', { loop: true, loud: 0.35 });
    await s.wait(3200);
    s.best?.([m, h]);
    await s.wait(1800);
    if (h.pack.anims.evening) h.loop('evening', { lit: false });
    await s.wait(4600);
    box.stop();
    await tell(h, x => x.play('bell', { rate: 1.3 }));
    await tell(m, x => x.act('waking', { rate: 1.2 }));
    s.says(m, 'Lovely hotel.', 1900);
    await s.wait(2100);
    s.says(m, 'The lamp was very kind.', 2300);
    hearts(s, h, 4);
    await tell(h, x => brief(x, 'tap', 2400));
  }),
  /* A house needs one, and he turns with the wind anyway */
  weathercock: two('rollo', 'nook', async (s, r, h, tell, g) => {
    const u = s.u;
    s.star = r; // on the roof, in front of the chimney
    await pairUp(s, g, 20, { room: 20 });
    tell(h, x => (face(x, r.x), x.loop('idle')));
    const d = Math.sign(h.x - r.x) || 1;
    const roof = () => h.y - back(h);
    let on = false,
      off = false,
      it;
    const sits = tell(
      r,
      async x => {
        it = await fetches(s, x, ARROW, -d);
        await x.walk(h.x - d * (h.half + x.half + 6 * u), 'carry');
        const [a, b] = [x.x, x.y];
        x.air = true;
        x.on = '';
        x.dir = d;
        x.loopLeap();
        s.sound('hop', { x: x.x });
        await x.over(620, t => {
          x.x = lerp(a, h.x, t);
          x.y = lerp(b, roof(), t) - 26 * u * hill(t);
        });
        s.sound('thump', { x: h.x, loud: 0.4 });
        x.loop(x.pack.moves.carry.id, { item: x.item, rate: 0.01, had: true, steady: true, shadow: false });
        on = true;
        await x.every(() => {
          x.x = h.x;
          x.y = roof();
          return off;
        });
        x.dir = -d;
        const to = clamp(h.x - d * (h.half + x.half + 12 * u), ...x.range(s.ground));
        x.loopLeap();
        await x.over(560, t => {
          x.x = lerp(h.x, to, t);
          x.y = lerp(roof(), s.ground.y, t * t) - 14 * u * hill(t);
        });
        x.land(s.ground, to);
        await takesAway(s, x, it, -d);
      },
      40000,
    );
    const t0 = now();
    while (!on && g.here && now() - t0 < 20000) await s.wait(100);
    if (!on) return;
    const gust = k => {
      s.sound('wind', { x: h.x, loud: 0.5 });
      for (let i = 0; i < 9; i++)
        s.bit(h.x - k * rnd(40, 90) * u, roof() - rnd(-20, 40) * u, {
          color: one(['#ffffffb0', '#dfe8ffb0']),
          size: 1.5 * u,
          delay: i * 45,
          ms: 700,
          to: [[k * rnd(90, 160) * u, rnd(-5, 5) * u, 0]],
        });
    };
    await s.wait(500);
    s.best?.([r, h]);
    for (const k of [-d, d, -d]) {
      gust(k);
      await s.wait(380);
      r.dir = k;
      s.sound('squeak', { x: r.x, loud: 0.4 });
      await s.wait(900);
    }
    /* and now it can't make up its mind */
    gust(d);
    for (let i = 0; i < 9; i++) {
      r.dir = -r.dir;
      await s.wait(80 + i * 22);
    }
    s.says(r, 'It will rain.', 2100);
    await s.wait(2500);
    /* one drop, and it knows where to go */
    const [x, y] = [r.x + r.dir * 5 * u, r.y - r.high],
      from = Math.max(s.screen.y0, y - 130 * u);
    s.bit(x, from, { color: '#5bb8ff', size: 3 * u, ms: 620, to: [[0, y - from, 1]], easing: 'ease-in' });
    await s.wait(620);
    s.sound('drip', { x });
    splash(s, x, y, 7, 14);
    await s.wait(500);
    s.says(r, 'See?', 1500);
    await s.wait(1300);
    off = true;
    await sits;
    await tell(h, x => (face(x, r.x), brief(x, 'tap', 2200)));
  }),
  /* He thanks whoever does the work. Lump takes it personally, and is put down for it */
  staff: two('dunk', 'lump', async (s, d, l, tell, g) => {
    await pairUp(s, g, 52, { room: 8 });
    tell(l, x => (face(x, d.x), x.loop('idle')));
    await tell(d, x => (face(x, l.x), x.play('cough', { rate: 1.3 })));
    s.says(d, 'Thank you, all three.', 2300);
    await tell(d, x => x.play('bow', { rate: 1.2 }));
    tell(d, x => x.loop(x.idle()));
    s.says(l, 'You are welcome.', 1900);
    await tell(l, x => brief(x, 'moment', 1700));
    s.says(d, 'I meant the staff.', 2000);
    await tell(l, x => x.play('stare', { rate: 1.5 }));
    /* nobody has ever thanked them before. They put down what they are carrying */
    const bows = tell(l, x => x.play('thanked'), 12000);
    await s.wait(2100);
    s.best?.([d, l]);
    await s.wait(1700);
    tell(d, async x => {
      await x.play('bow', { rate: 1.4 });
      x.loop(x.idle());
    });
    await s.wait(900);
    s.says(l, s.pickOne('staff', ['And who is holding me?', 'Hello? Down here.', 'This comes off your cheese.']), 2300);
    await bows;
    tell(l, x => x.loop('idle'));
    s.says(d, 'After you, gentlemen.', 2000);
    await tell(d, x => brief(x, 'thanks', 2200));
    await tell(l, x => x.play('sigh', { rate: 1.2 }));
  }),
  /* The best bed is somebody else. Mop can't see who is on him and takes it for the weather, and the staff has the cushion to itself */
  bed: two('mop', 'lump', async (s, m, l, tell, g) => {
    const u = s.u;
    s.star = l; // on Mop's back
    await pairUp(s, g, 20, { room: 20 });
    const d = Math.sign(m.x - l.x) || 1;
    tell(m, x => ((x.dir = d), x.loop('loaf')));
    await tell(l, x => (face(x, m.x), brief(x, 'stare', 2000)));
    s.says(l, 'That one. Up.', 1900);
    await tell(l, x => x.play('boost'));
    const crew = l.pack.kit.offduty,
      at = l.x,
      wear = l.dress,
      seat = [m.x - d * 4 * u, m.y - 12 * u];
    const look = (t, f) => {
      const c = crew(t, f, wear);
      return d * (l.pack.faces || 1) > 0 ? c : pic(c.w, c.h, (x, y) => c.px[y * c.w + c.w - 1 - x]);
    };
    let up = true,
      t = 0;
    const cushion = s.prop(look(0, 0), at, l.y + u, '', { of: l, behind: true }),
      began = now(),
      shows = () => cushion.show(look(t, ((now() - began) / 1000) * l.pack.fps('bedded')).px);
    const throws = async (x, to, y, high) => {
      const [a, b] = [x.x, x.y];
      x.air = true;
      x.on = '';
      x.loop('tossed', { shadow: false });
      s.sound('boing', { x: a, loud: 0.4 });
      await x.over(720, k => {
        x.x = lerp(a, to, k);
        x.y = lerp(b, y, k) - high * hill(k);
      });
    };
    const nap = tell(
      l,
      async x => {
        x.y -= 10 * u; // in the air Lump is drawn without the cushion, so that much lower
        await throws(x, ...seat, 34 * u);
        s.sound('thump', { x: m.x, loud: 0.3 });
        x.loop('bedded', { shadow: false });
        await x.every(() => {
          [x.x, x.y] = seat;
          return !up;
        });
        await throws(x, at, s.ground.y - 10 * u, 24 * u);
        cushion.away(0);
        x.land(s.ground, at);
        x.loop('idle');
      },
      40000,
    );
    /* they put the cushion down, look at it for a moment, and climb on */
    await s.carry(3600, k => {
      t = k;
      shows();
    });
    s.every(90, () => t === 1 && shows());
    s.says(m, 'Humid today.', 2300);
    const box = s.music('musicbox', { loop: true, loud: 0.35 });
    await s.wait(2400);
    s.best?.([m, l]);
    await s.wait(1500);
    s.says(
      m,
      s.pickOne('bed', ['Is that thunder, or is it purring?', 'A low cloud. Very low.', 'It has claws today, the weather.']),
      2600,
    );
    await s.wait(4200);
    box.stop();
    s.sound('peeps', { x: at });
    await s.carry(2200, k => {
      t = 1 - k;
      shows();
    });
    /* he gets up, and that is how you get out of this bed */
    up = false;
    const wakes = tell(m, async x => {
      await x.play('wake', { rate: 1.3 });
      x.loop(x.idle());
    });
    await nap;
    s.says(m, 'Ah. It has cleared up.', 2200);
    await wakes;
    s.says(l, 'Adequate.', 1600);
    await tell(l, x => brief(x, 'proud', 1900));
  }),
  /* One of them builds it, and the other one has something against it */
  fence: two(
    'brick',
    'nimbo',
    async (s, b, n, tell, g) => {
      const u = s.u;
      await pairUp(s, g, 92, { room: 4 });
      const d = Math.sign(n.x - b.x) || 1,
        turned = l => (d > 0 ? l : pic(l.w, l.h, (x, y) => l.px[y * l.w + l.w - 1 - x])),
        full = COLS * ROWS,
        heap = pic(29, 15, (x, y) => wall(0).px[(y + ROWS * BH - 15) * WALL + x]);
      let site;
      tell(n, x => (face(x, b.x), x.loop(x.pick('quiet'))));
      const near = b.x;
      await tell(
        b,
        async x => {
          const it = await fetches(s, x, heap, -d);
          await x.walk(near, 'carry');
          const pile = await it.down();
          s.sound('clatter', { x: x.x });
          const at = pile.where() + d * (WALL / 2 - 14.5) * u; // the heap is at the left end of the whole picture
          site = s.prop(turned(wall(0)), at, s.ground.y, '', { of: x });
          pile.away(0);
        },
        20000,
      );
      const last = { n: 0 };
      await tell(
        b,
        async x => {
          x.dir = d;
          for (let i = 1; i <= full; i++) {
            const y = x.y;
            x.loop(x.pick('quiet'));
            await x.over(i < 7 ? 260 : 170, t => (x.y = y - 4 * u * hill(t)));
            x.y = y;
            site.show(turned(wall((last.n = i))).px);
            s.sound('clink', { x: site.where(), loud: 0.4, pitch: 0.9 + i * 0.02 });
          }
        },
        20000,
      );
      s.says(b, 'Finally. Peace.', 1900);
      await tell(b, x => brief(x, 'done', 2000));
      /* somebody looks over it */
      const over = site.where() + d * (49 - WALL / 2) * u;
      let pours = false,
        wet = 0,
        on = 'wall';
      await tell(n, x => flies(x, over, s.ground.y - (ROWS * BH + 24) * u), 5000);
      n.loop('hover', { shadow: false });
      await s.wait(900);
      rains(
        s,
        n,
        () => pours,
        () => (on === 'wall' ? s.ground.y - ROWS * BH * u * (1 - wet) : b.y - b.high * 0.85),
      );
      n.loop('pour', { shadow: false });
      s.sound('splash', { x: over, loud: 0.5 });
      pours = true;
      tell(b, x => x.loop(x.pick('scared')));
      await s.wait(700);
      s.best?.([b, n], site);
      let drawn = 0;
      await s.carry(2600, t => {
        wet = t;
        if (t - drawn < 0.06 && t < 1) return;
        drawn = t;
        site.show(turned(wall(full, Math.max(0.01, t))).px);
      });
      /* and since he is there anyway */
      on = 'him';
      await tell(n, x => {
        const from = x.x;
        return x.over(900, t => (x.x = lerp(from, b.x, ease(t))));
      });
      await tell(b, x => x.act(has(x, 'wet') ? 'wet' : 'failed', { rate: 1.6 }), 8000);
      pours = false;
      await tell(n, async x => {
        await flies(x, clamp(b.x + d * (b.half + 60 * u), ...x.range(s.ground)), s.ground.y);
        x.land(s.ground, x.x);
        face(x, b.x);
        x.loop(x.idle());
      });
      s.says(b, 'That was a wall.', 2000);
      await s.wait(1700);
      s.says(n, 'Now it is a puddle.', 2100);
      await s.wait(1500);
      s.react('laugh');
      tell(n, x => brief(x, 'tickle', 2000));
      await tell(b, x => ((x.dir = -d), sulk(x)));
    },
    { only: 'rivals', mood: 0, longest: 90000 },
  ),
};
