/* The knight and the dragon. Everybody hides behind Gus, who wants to fight it, but the dragon thinks he is a dog, and a lance is
   a very good stick. The dragon himself is drawn in dragon.js. The same shape as the scenes in pranks.js. */
import { clamp } from './rules.js';
import { ease, hill, row } from './util.js';
import { everyone, teller } from './plays.js';
import { is } from './court.js';
import { Dragon, LOG, Lance, log } from './dragon.js';

const APART = 107, // from one to the other when the lance is just in his mouth
  AHEAD = 230; // how much room they need in front of the knight
/* a point of the knight's own drawing on the page. He is drawn looking to the left, with his feet at 38, 56 */
const on = (p, x, y) => [p.x - p.dir * (x - 38) * p.cell, p.y + (y - 56) * p.cell];
const GRIP = [16, 53]; // where he picks it up, see `picks` in his art.js
const wideEnough = p => {
  const { together, unit } = p.world,
    s = together.stage(p, AHEAD * 1.3 * unit);
  return s.x1 - s.x0 > AHEAD * unit;
};

const dragon = {
  lead: p => is('gus')(p) && (!p.world || wideEnough(p)),
  several: true,
  whole: true,
  mood: 2,
  longest: 110000,
  play: async (s, l) => {
    const gus = s.pet,
      u = s.u,
      { world } = s;
    s.star = gus;
    const place = world.together.stage(gus, AHEAD * 1.3 * u);
    if (gus.key !== place.key) await s.jump(place, clamp(gus.x, place.x0 + gus.half, place.x1 - gus.half));
    const tell = teller(s, l),
      others = everyone(s, l).slice(1),
      { x0, x1 } = s.ground,
      d = gus.x > (x0 + x1) / 2 ? -1 : 1, // which side he comes from
      side = d > 0 ? x1 : x0,
      off = side + d * 110 * u, // out of sight
      quiet = q => q.loop(q.pick('quiet')),
      gusTo = id => s.play(id),
      /* how much the crowd behind him takes */
      wide = others.reduce((n, q) => n + q.half * 2, 0),
      free = Math.max(0, x1 - x0 - AHEAD * u - gus.half),
      crowd = Math.min(wide, free),
      /* on a wide screen they all go nearer to where he comes from, or he would be on his way for ages */
      home = side - d * clamp(AHEAD * u + Math.max(0, free - crowd) * 0.6, 0, AHEAD * 1.4 * u);

    /* the ground shakes, but not so that anybody falls over: they all have a part in this */
    const rumble = force => s.shake(2 + 6 * force);

    /* it is heard before it is seen */
    for (const force of [0.35, 0.6, 0.9]) {
      rumble(force);
      if (force > 0.5) for (const q of others) tell(q, x => ((x.dir = d), x.loop(x.pick('scared'))));
      await s.wait(560);
    }
    await s.walk(home, 'run');
    gus.dir = d;
    s.set('stare');
    const line = [...others].sort((a, b) => (b.x - a.x) * d),
      spots = row(line, home - d * (gus.half + (line[0]?.half || 0)) * 0.95, -d, Math.max(1, crowd - gus.half));
    for (const [q, x] of spots)
      tell(q, async p => {
        if (p.key !== s.pet.key) await p.jump(s.ground, clamp(x, ...p.range()));
        else await p.walk(clamp(x, ...p.range()), 'run');
        p.dir = d;
        p.loop(p.pick('scared'));
      });
    s.says(gus, 'A dragon! Stand behind me!', 1900);
    await gusTo('enguard');
    s.set('guard');

    /* he comes in like something terrible, takes a deep breath, and this is all that comes out */
    const it = new Dragon(s, off, -d, [gus, ...others]),
      pole = new Lance(s, [gus]),
      near = home + d * APART * u;
    s.risks.push(() => (it.gone = true));
    s.eyes = () => it.x;
    pole.prop.el.style.zIndex = 6;
    it.eyes = 'wide';
    await s._(it.run(near + d * 26 * u, { slide: 34, heavy: true }));
    it.eye = gus;
    s.sound('drumroll', { loud: 0.5 });
    await s._(it.to({ wing: 1, nod: 0.35, hy: -4, hx: 5 }, 620));
    await s.wait(420);
    it.to({ wing: 0.2, nod: -0.05, hy: 3, hx: -5 }, 120);
    s.sound('yip', { x: it.x });
    s.says(it.top, 'Woof!', 1100);
    it.eyes = 'look';
    await s.wait(500);
    it.pants = true;
    it.joy = 1;
    await s._(it.to({ wing: 0, nod: 0, hy: 0, hx: 0 }, 300));
    const pant = setInterval(() => s.open && it.pants && !it.hold && s.sound('pant', { x: it.x, loud: 0.5 }), 1500);
    s.risks.push(() => clearInterval(pant));
    await s.wait(700);

    /* the knight charges, and he can't believe his luck: a stick! */
    it.to({ bow: 1, wing: 0.3 }, 220);
    s.set('charge');
    await s.carry(340, () => {});
    it.pants = false;
    const back = home,
      meet = it.x - d * APART * u;
    const from = gus.x;
    await s.carry(Math.max(260, (Math.abs(meet - from) / u / 95) * 1000), t => (gus.x = from + (meet - from) * t));
    s.sound('snap', { x: it.x });
    pole.dir = d;
    /* he has it by the wrong end, so he throws it up and catches it */
    let [mx, my] = on(gus, 12.5, 33.4);
    pole.show(mx, my, 0);
    const lost = gusTo('robbed');
    pole.dir = -d;
    pole.show(mx + d * 18 * u, my, Math.PI);
    it.eye = pole;
    it.to({ bow: 0, nod: 0.25, hy: -3 }, 220);
    await s.wait(60);
    const up = it.head(29, 38);
    await s._(pole.fly(up[0], up[1] - 3 * u, 560, { high: 46, a: Math.PI * 2 }));
    const take = what => {
      pole.hide();
      it.hold = what;
      it.eye = gus;
      s.sound('snap', { x: it.x });
    };
    take('lance');
    it.eyes = 'happy';
    it.flaps = 0.5;
    await s._(it.to({ nod: 0, hy: 0 }, 160));
    await s.wait(600);
    it.flaps = 0;
    it.eyes = 'look';
    await s._(lost);
    s.set(gus.pick('quiet'));

    /* he puts it down in front of him, and looks at him, and at it, and at him */
    const at = on({ x: back, y: gus.y, dir: d, cell: gus.cell }, ...GRIP);
    const drop = async (looks = 1) => {
      await s._(it.to({ hx: -7, hy: 19 }, 320));
      it.hold = '';
      const [x, y] = it.mouth;
      pole.a = 0;
      pole.dir = -d;
      pole.show(x, y, 0);
      it.eye = pole;
      await s._(pole.fly(...at, 330, { high: 9, a: Math.PI }));
      pole.dir = d;
      pole.show(...at, 0);
      s.sound('clink', { x });
      await s._(it.to({ hx: 0, hy: 0 }, 240));
      it.pants = true;
      for (const e of [gus, pole, gus].slice(0, looks)) {
        it.eye = e;
        await s.wait(330);
      }
    };
    const pick = async () => {
      await s.walk(back);
      gus.dir = d;
      const has = gusTo('picks');
      await s.wait(690);
      pole.hide();
      await s._(has);
      it.eye = gus;
    };
    /* away with it. Where it is when he lets go of it is what `hurls` says */
    const hurl = async (x, ms, high) => {
      const has = gusTo('hurls');
      it.to({ sit: 0, bow: 0.8 }, 240);
      it.joy = 1;
      const x3 = it.x; // he makes room for it
      s.carry(420, t => (it.x = x3 + d * 34 * u * ease(t)));
      await s.wait(860);
      pole.dir = d;
      pole.show(...on(gus, 10, 28), 0.5);
      it.eye = pole;
      it.pants = false;
      const lands = s._(pole.fly(x, gus.y - 3 * u, ms, { high, a: -Math.PI * 4 }));
      await s.wait(180);
      return s.all([lands, has]);
    };
    s.set(gus.pick('quiet'));
    /* the first two steps back to where he stood, so that there is room to put it down */
    const step = s.walk(back);
    await s._(it.run(near, { speed: 60 }));
    it.dir = -d;
    await step;
    gus.dir = d;
    await s._(it.sit(200));
    await drop(3);
    for (const q of others) tell(q, x => ((x.dir = d), quiet(x)));
    await pick();
    s.says(gus, 'Shoo!', 1100);
    const spot = clamp(near + d * 150 * u, ...[x0 + 30 * u, x1 - 30 * u]);
    const flown = hurl(spot, 1100, 126);
    await flown;
    s.sound('clink', { x: spot });
    pole.a = 0;
    pole.show(spot, gus.y - 3 * u, 0);
    gus.dir = d;
    s.set(gus.pick('quiet'));
    /* where he has to stand for it to be right under his mouth */
    const over = spot - d * 72 * u,
      fetch = async () => {
        await s._(it.to({ hx: -7, hy: 34, bow: 0.4 }, 240));
        take('lance');
        await s._(it.to({ hx: 0, hy: 0, bow: 0 }, 220));
      };
    await s._(it.run(over, { slide: 14 }));
    it.eye = pole;
    await fetch();
    it.flaps = 0.4;
    await s._(it.run(near, { slide: 20 }));
    it.flaps = 0;
    it.eye = gus;
    await s._(it.sit());
    await drop();
    await pick();

    /* the oldest trick there is */
    const trick = gusTo('feints');
    it.to({ sit: 0, bow: 0.8 }, 240);
    await s.wait(1320);
    it.pants = false;
    const search = it.run(clamp(near + d * 95 * u, x0 + 60 * u, x1 - 60 * u), { slide: 16 });
    await s._(trick);
    s.set('sniggers');
    for (const [i, q] of others.entries())
      tell(q, async x => (await x.wait(i * 140), await x.act('tickle', { rate: 1.2 }), quiet(x)), 3500);
    await s._(search);
    it.joy = 0;
    it.eyes = 'look';
    const looks = async (x, y, ms) => {
      const [a, b] = it.head(49, 15);
      it.eye = { x: a + x * 90 * u, y: b + y * 60 * u };
      await s.wait(ms);
    };
    await looks(d, 0.6, 420);
    await s._(it.to({ hy: 30, hx: -6 }, 300));
    s.sound('pant', { x: it.x });
    await s.wait(520);
    await s._(it.to({ hy: 0, hx: 0 }, 260));
    await looks(d, -1, 380);
    it.dir = -d;
    s.says(it.top, '?', 1000);
    it.eye = gus;
    await s._(it.sit(240));
    await s.wait(700);
    await gusTo('enguard');
    s.set('guard');
    it.joy = 1;
    it.eyes = 'happy';
    await s.wait(420);
    it.eyes = 'look';
    await s._(it.run(near, { slide: 16 }));
    it.eye = gus;

    /* this time it goes where nobody finds it again */
    await s.wait(300);
    await hurl(side + d * 60 * u, 1000, 130);
    pole.hide();
    gus.dir = d;
    s.set('proud');
    await s._(it.run(off, { speed: 230 }));
    s.sound('cricket', { loud: 0.6 });
    await s.wait(1100);

    /* and he comes back with something better */
    for (const force of [0.4, 0.7]) {
      rumble(force);
      await s.wait(420);
    }
    s.set('stare');
    it.hold = 'log';
    it.joy = 1;
    const far = near + d * 22 * u;
    await s._(it.run(far, { slide: 26, heavy: true }));
    it.eye = gus;
    await s.wait(380);
    await s._(it.to({ hy: 12, hx: -4, bow: 0.5 }, 260));
    it.hold = '';
    const wood = s.prop(log(), 0, 0, 'pxm-back'),
      [wx, wy] = it.head(34, 40);
    wood.el.style.transformOrigin = '50% 50%';
    const lay = (x, y) => {
      wood.at(x, y);
      if (d > 0) wood.el.style.transform += ' scaleX(1)';
      else wood.el.style.transform += ' scaleX(-1)';
      wood.el.style.clipPath = '';
    };
    await s.carry(240, t => lay(wx, wy + 8 * u + (gus.y - wy - 8 * u) * t * t));
    rumble(0.8);
    s.sound('knock', { x: wx });
    gus.dir = d;
    await s.carry(200, t => lay(wx, gus.y - 5 * u * hill(t)));
    lay(wx, gus.y);
    await s._(it.to({ hy: 0, hx: 0, bow: 0 }, 220));
    await s._(it.sit());
    it.pants = true;
    await s.wait(600);
    s.says(gus, 'That is not my lance.', 1800);
    it.pants = false;
    it.joy = 0;
    it.to({ hy: 7, ear: -0.3 }, 400);
    await s.wait(1200);
    it.to({ hy: 0, ear: 0.6 }, 160);
    it.eyes = 'wide';
    s.sound('pop', { x: it.x });
    s.says(it.top, '!', 800);
    await s.wait(500);
    it.eyes = 'look';
    it.P.ear = 0;
    await s._(it.run(off, { speed: 240 }));
    await s.wait(500);
    it.hold = 'lance';
    it.joy = 1;
    await s._(it.run(near, { slide: 20 }));
    it.eye = gus;
    await s._(it.sit());
    await drop();
    await pick();

    /* a knight has to admit it */
    s.set('guard');
    s.says(gus, 'Good boy.', 1700);
    await s.wait(700);
    it.pants = false;
    it.eyes = 'happy';
    it.joy = 0.5;
    await s._(it.to({ hy: 13, hx: -6 }, 420));
    s.sound('drumroll', { loud: 0.5 });
    const dubbed = gusTo('dubs');
    for (const ms of [1080, 1370]) {
      await s.wait(ms);
      const [x, y] = it.head(22, 18);
      for (const [i, j] of [
        [-1, -0.4],
        [-0.3, -1],
        [0.8, -0.6],
      ])
        s.bit(x, y, { color: '#fff0a0', size: 2 * u, ms: 420, to: [[i * 13 * u, j * 13 * u, 0]] });
    }
    await s._(dubbed);
    const put = gusTo('sheathes').then(() => s.set(gus.pick('quiet')));
    s.sound('fanfare', { loud: 0.7 });
    s.burst(it.x - d * 20 * u, s.ground.y - 80 * u, ['#f2b632', '#ffe48a', '#d62f3f', '#8563d6'], 18, 34 * u, 2 * u);
    it.joy = 1;
    it.flaps = 0.9;
    for (const q of others) tell(q, async x => (await x.act('party', { rate: 1.2 }), quiet(x)), 3200);
    /* he jumps for joy, twice */
    for (let i = 0; i < 2; i++) {
      s.sound('hop', { x: it.x });
      await s.carry(360, t => (it.y = s.ground.y - 15 * u * hill(t)));
      s.sound('thump', { x: it.x, loud: 0.6 });
      it.dust(2);
    }
    it.y = s.ground.y;
    it.flaps = 0;
    /* and there is only one way to say thank you */
    it.eyes = 'look';
    await s._(it.to({ sit: 0, hy: 0, hx: 0 }, 160));
    await s._(put);
    const x2 = it.x;
    await s.carry(260, t => (it.x = x2 - d * 14 * u * ease(t)));
    await s._(it.to({ hy: 8, hx: -7, bow: 0.7 }, 200));
    it.prop.el.style.zIndex = 6; // his tongue is in front of him
    it.eyes = 'happy';
    it.tongue = 'lick';
    it.lap = -0.6;
    const wet = gusTo('licked');
    await s.carry(520, t => ((it.lap = -0.6 + 1.5 * ease(t)), (it.P.hy = 8 - 6 * ease(t)), (it.P.bow = 0.7 * (1 - ease(t)))));
    it.tongue = '';
    it.pants = true;
    await s._(it.to({ hy: 0, hx: 0 }, 220));
    it.prop.el.style.zIndex = '';
    wet.then(() => s.set(gus.pick('quiet')));
    await s.wait(900);

    /* off he goes, and he doesn't forget his stick */
    it.pants = false;
    it.eyes = 'look';
    s.says(it.top, 'Woof!', 1000);
    s.sound('woof', { x: it.x });
    await s.wait(700);
    await s._(it.run(far, { speed: 60 }));
    it.dir = -d;
    await s._(it.to({ hy: 12, hx: -4, bow: 0.5 }, 260));
    it.hold = 'log';
    wood.away(0);
    s.sound('snap', { x: it.x });
    await s._(it.to({ hy: 0, hx: 0, bow: 0 }, 260));
    const away = it.run(off + (d * LOG * u) / 2, { speed: 170, heavy: true });
    await s.wait(500);
    for (const q of [gus, ...others]) tell(q, async x => (await x.act('hello', { rate: 1.2 }), quiet(x)), 3000);
    await s._(away);
    it.leave();
    for (const q of [gus, ...others]) world.count(q, 'dragon');
    await s.wait(500);
  },
};

export const DRAGON = { dragon };
