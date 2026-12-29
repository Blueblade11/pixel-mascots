/* What happens when one of them never walks. SEDAN are scenes like the ones in pranks.js, for whoever has `lapcat` in its `pranks`;
   FOLLOWERS are turns an easter egg of Lump's can take, like the ones in twists.js. */
import { clamp, one } from './rules.js';
import { hill } from './util.js';
import { hop, until } from './plays.js';

const face = (p, q) => {
    p.dir = q.x < p.x ? -1 : 1;
  },
  /* where somebody lies who lies on top of this one */
  top = p => (p.pack.body.back ?? (p.pack.body.h - (p.pack.body.over || 0)) * 0.94) * p.cell,
  /* nobody can lie on those: there is a neck in the way */
  NECKS = ['gus', 'dunk', 'fringe'],
  has = (p, state) => !!p.pack.states[state],
  says = (s, p, text, ms = 2200) => {
    p.say(text, null, ms);
    s.voice(p);
  };
const JOKES = [
  'I have to go to work.',
  'My leg has gone to sleep.',
  'I needed to be somewhere at three.',
  'It is purring. I can’t.',
  'Nobody move. Nobody breathe.',
];

export const SEDAN = {
  /* Somebody warm stands there. From then on nobody may move, as everybody knows who ever had one on their lap */
  lapcat: {
    lead: p => !!p.pack.pranks?.lapcat,
    with: q => !NECKS.includes(q.pack.id),
    mood: 3,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      await s.gather([g], 12);
      face(p, q);
      await s._(p.act('thinking', { rate: 1.4 }));
      let here = false,
        off = false,
        tried = 0;
      const lap = g.do(async x => {
        face(x, p);
        x.loop(x.idle());
        await x.every(() => here || off);
        if (off) return;
        await x.act('scared', { rate: 1.6 });
        x.loop(x.pick('quiet'));
        await x.wait(2600);
        says(s, x, one(JOKES), 2600);
        await x.wait(2800);
        /* very slowly now, one step to the side */
        const x0 = x.x,
          d = x.x > (s.ground.x0 + s.ground.x1) / 2 ? -1 : 1;
        for (let i = 0; i < 2; i++) {
          await x.over(700, t => (x.x = x0 + d * 5 * s.u * (i ? 1 - t : t)));
          tried++;
          await x.wait(i ? 500 : 900);
        }
        x.loop(x.pick('quiet'));
        await x.every(() => off);
        await x.act('waking', { rate: 1.2 });
        await x.act('tap');
      }, 40000);
      await s.wait(400);
      await s._(hop(p, q.x, () => q.y - top(q), 30 * s.u, 760));
      if (!g.here) {
        p.land(s.ground, p.x);
        return;
      }
      here = true;
      s.sound('thump', { x: p.x });
      s.shake(2);
      /* on top, and along with whatever is underneath */
      s.tick(() => {
        if (off) return false;
        p.x = q.x;
        p.y = q.y - top(q);
        return true;
      });
      p.loop('knead', { shadow: false });
      await s.wait(1500);
      p.loop(p.pick('asleep'), { shadow: false });
      s.sound('purr', { by: p, x: p.x, loud: 0.7 });
      await s._(until(p, () => tried > 0 || !g.here, 12000));
      if (g.here) {
        /* one eye opens. That is enough */
        p.loop('stare', { shadow: false });
        s.sound('hm', { by: p, x: p.x });
        await s._(until(p, () => tried > 1 || !g.here, 4000));
        p.loop(p.pick('asleep'), { shadow: false });
        await s.wait(2600);
        await s._(p.act('waking', { shadow: false }));
        says(s, p, 'You may go now.');
      }
      off = true;
      const side = q.x - s.ground.x0 > s.ground.x1 - q.x ? -1 : 1;
      await s._(hop(p, clamp(q.x + side * (p.half + q.half + 10 * s.u), ...p.range()), s.ground.y, 18 * s.u, 560));
      p.land(s.ground, p.x);
      await s._(lap);
      s.world.together.bond(p, q, 2);
      face(p, q);
      await s._(p.act('tap'));
    },
  },
};

export const FOLLOWERS = {
  /* a song like that is not to be sung alone, says somebody. Nobody else says so */
  duet: {
    for: ['lump:serenade'],
    nice: true,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        side = Math.sign(q.x - p.x) || 1;
      let sings = false,
        over = false;
      const second = g.do(async x => {
        await x.walk(clamp(p.x + side * (p.half + x.half + 10 * s.u), ...x.range()), 'run');
        face(x, p);
        await x.every(() => sings || over);
        x.loop(x.pick(has(x, 'sing') ? 'sing' : 'music'));
        for (let i = 0; i < 5 && !over; i++) {
          s.voice(x);
          s.bit(x.x + x.dir * 8 * s.u, x.y - x.high * 0.8, {
            text: '♪',
            color: one(['#ffd45e', '#ff9ec4', '#a6e2ff']),
            size: 9 * s.u,
            ms: 1100,
            to: [[x.dir * -12 * s.u, -26 * s.u, 0]],
          });
          await x.wait(900);
        }
        await x.every(() => over);
        await x.act('party', { rate: 1.2 });
      }, 26000);
      s.play(id).then(() => (over = true));
      await s._(until(p, () => p.player.f >= 40 || over, 8000));
      sings = true;
      await s._(until(p, () => over, 20000));
      await s._(second);
      s.react('laugh');
      face(p, q);
      says(s, p, 'You were flat.');
      await s._(p.act('tap'));
    },
  },
  /* the whistle works on everybody, not only on mice */
  procession: {
    for: ['lump:piper'],
    by: q => !!q.pack.moves.walk,
    nice: true,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet;
      let done = false;
      const behind = g.do(async x => {
        await x.wait(1500);
        x.loop(x.pick('quiet'));
        await x.wait(900);
        /* one small hop after the other, wherever the whistle goes */
        while (!done) {
          const to = clamp(p.x + (Math.sign(x.x - p.x) || 1) * (p.half + x.half + 26 * s.u), ...x.range());
          if (Math.abs(to - x.x) > 12 * s.u) await x.walk(to);
          else {
            face(x, p);
            const y = x.y;
            await x.over(300, t => (x.y = y - 5 * s.u * hill(t)));
            x.y = y;
            await x.wait(420);
          }
        }
        x.loop(x.idle());
        await x.wait(500);
        await x.act('scared', { rate: 1.3 });
        says(s, x, 'How did I get here?');
        await x.act('thinking', { rate: 1.3 });
      }, 40000);
      await (typeof id === 'function' ? id(s) : s.play(id));
      done = true;
      await s._(behind);
      face(p, q);
      await s._(p.act('tap'));
    },
  },
};
