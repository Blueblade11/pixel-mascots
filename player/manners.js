/* Manners at court: what those in royal costumes do all day without anybody asking. They bow when the king comes their way,
   the castle lets nobody past without a question, and the jester walks behind the king and copies him. And whoever strokes
   the king long enough becomes a knight.
   Only for somebody who stands about anyway: nobody is called away from anything for it. */
import { clamp } from './rules.js';
import { now } from './util.js';
import { Scene } from './scene.js';
import { GOLD, Page, is, royal, tipTo } from './court.js';

const AGAIN = { bow: 75e3, halt: 200e3, mimic: 240e3, knight: 150e3 }; // this long until the same two do it again

const about = p => !p.held && !p.air && !p.gone && !p.side && !p.sink && !p.asleep && !p.roof && !p.parting,
  /* it has nothing to do */
  idle = p => about(p) && !p.busy && p.status === 'idle',
  /* it is on its way somewhere, only because it felt like it */
  strolls = p => about(p) && p.busy === 'act' && p.status === 'idle' && !p.scene && !p.part && p.way?.key === p.key,
  /* how much room is between the two */
  apart = (p, q) => Math.abs(p.x - q.x) - p.half - q.half,
  towards = (p, q) => (q.x - p.x) * Math.sign(p.way.x - p.x) > 0,
  turn = (p, q) => (p.dir = q.x < p.x ? -1 : 1),
  still = p => p.loop(p.pick('quiet'));

export class Manners {
  constructor(world) {
    this.world = world;
    this.next = new Map(); // when they may do it again
  }
  /* is it time for that once more? Then it counts as done */
  may(what, ...who) {
    const key = [what, ...who.map(p => p.id)].join();
    if (now() < (this.next.get(key) || 0)) return false;
    this.next.set(key, now() + AGAIN[what]);
    return true;
  }
  step() {
    const w = this.world,
      dressed = w.pets.filter(p => p.pack.wear.some(x => x.id === 'court') && royal(p));
    for (const p of w.pets) p.first = dressed.length > 1 && is('bruno')(p); // nobody stands in front of a king
    if (!dressed.length || w.still || w.calm() || w.together.hush?.open || w.pets.some(p => p.busy === 'group')) return;
    const king = dressed.find(is('bruno')),
      guard = dressed.find(is('brick')),
      jester = dressed.find(is('rollo')),
      u = w.unit;
    for (const p of w.pets) {
      if (!strolls(p)) continue;
      const near = q => q && q !== p && idle(q) && q.key === p.key && !w.together.show(q);
      if (p === king) {
        for (const q of dressed)
          if (near(q) && towards(p, q) && apart(p, q) < 54 * u && this.may('bow', q)) this.bow(q, king);
        const far = Math.abs(p.way.x - p.x);
        if (near(jester) && !towards(p, jester) && apart(p, jester) < 90 * u && far > 45 * u && this.may('mimic', jester))
          this.mimic(jester, king);
      } else if (
        near(guard) &&
        towards(p, guard) &&
        apart(p, guard) < 20 * u &&
        Math.abs(p.way.x - p.x) > Math.abs(guard.x - p.x) &&
        this.may('halt', p)
      )
        this.halt(guard, p);
    }
  }
  bow(q, king) {
    q.go(async () => {
      turn(q, king);
      await q.act('homage');
      /* and looks after him */
      turn(q, king);
      still(q);
      await q.wait(700);
    });
  }
  /* the gate is shut until the castle knows who it is. It always knows who it is */
  halt(guard, p) {
    const to = p.way.x;
    guard.go(async () => {
      turn(guard, p);
      guard.say('Halt! Who goes there?', null, 1700);
      await guard.play('stomp', { cycles: 1, rate: 1.3 });
      still(guard);
      await guard.wait(1700);
      guard.say('Oh, it is you. You may pass.', null, 2200);
      await guard.act('homage');
      still(guard);
      await guard.wait(1500);
    });
    p.go(async () => {
      turn(p, guard);
      still(p);
      await p.wait(1900);
      p.say('Me!', null, 1300);
      await p.act('hello');
      still(p);
      await p.wait(900);
      await p.walk(to);
    });
  }
  /* right behind him, step for step. When he turns round there is nothing to see */
  mimic(jester, king) {
    const u = this.world.unit,
      run = king.run,
      here = () => king.run === run && king.way && !king.air && king.key === jester.key,
      /* he may be running, and then the jester has to as well */
      pace = (p, id) => {
        const m = Object.values(p.pack.moves).find(x => x.id === id) || p.pack.moves.walk;
        return { m, v: m.speed * p.cell * p.pack.fps(m.id) * (m.rate || 1) };
      };
    jester.go(async () => {
      const { m, v } = pace(jester),
        k = clamp((pace(king, king.player.id).v / v) * 1.2, 0.8, 3),
        gap = king.half + jester.half + 17 * u;
      jester.dir = king.dir;
      jester.loop(m.id, { rate: (m.rate || 1) * k });
      await jester.each(n => {
        const left = clamp(king.x - king.dir * gap, ...jester.range()) - jester.x;
        if (left * king.dir > 0) jester.x += Math.sign(left) * Math.min(Math.abs(left), m.speed * jester.cell * Math.min(n, 4));
        return !here() && (Math.abs(left) < 2 || king.key !== jester.key || king.busy === 'group');
      });
      still(jester);
      await jester.wait(350);
      if (!idle(king) || king.key !== jester.key || apart(king, jester) > 55 * u) return;
      const d = Math.sign(king.x - jester.x) || 1;
      jester.dir = d;
      king.go(async () => {
        king.dir = d;
        still(king);
        await king.wait(1150);
        king.dir = -d;
        king.say('Hm.', null, 1500);
        still(king);
        await king.wait(2500);
        king.dir = d;
        still(king);
        await king.wait(2200);
      });
      /* a tongue behind his back, and then the best bow there ever was */
      jester.play('tap-blep').catch(() => {});
      await jester.wait(1150);
      await jester.act('homage');
      still(jester);
      await jester.wait(500);
      await jester.play('tickle-giggle', { rate: 1.1 });
    });
  }
  /* Stroked for long enough, the king sends his bird for the sword: one tap to the left of your pointer, one to the right */
  dub(king) {
    if (this.world.still || !is('bruno')(king) || !about(king) || !this.may('knight', king)) return false;
    king.hush();
    king.go(async () => {
      const s = (king.scene = new Scene(king)),
        w = this.world,
        u = s.u,
        d = -king.dir,
        /* the pointer, or the air in front of him for a finger that is gone again */
        you = () => {
          const at = w.pointer && !w.pointer.touch && w.look ? w.look : { x: king.x - d * 26 * u, y: king.y - 34 * u };
          return [clamp(at.x, 30 * u, s.w - 30 * u), clamp(at.y, 34 * u, s.h - 8 * u)];
        },
        near = d > 0 ? 17 : -5,
        away = d > 0 ? -5 : 17,
        back = [king.x + d * 14 * u, king.y - 14 * u];
      s.set(king.pick('quiet'));
      const bird = new Page(s, king);
      bird.dir = -d;
      s.sound('flap', { loud: 0.5 });
      await bird.fly(king.x + d * 16 * u, king.y - 58 * u, 420);
      bird.layer(true);
      await bird.fly(...back, 420);
      bird.a = 84;
      s.sound('saber', { loud: 0.35 });
      await s.wait(160);
      await bird.fly(king.x + d * 12 * u, king.y - 62 * u, 560, { a: 84 });
      bird.layer(false);
      s.sound('drumroll', { loud: 0.5 });
      const over = (side, up, a) => {
        const [x, y] = you();
        return tipTo(d, u, x + side, y + 8 - up * u, a);
      };
      await bird.fly(...over(near, 14, -36), 760, { a: -36, high: 8 });
      const tap = async side => {
        await bird.fly(...over(side, 0, -36), 200, { a: -36 });
        const [x, y] = you();
        s.sound('clink', { loud: 0.7, x });
        for (const [i, j] of [
          [-1, -0.4],
          [-0.3, -1],
          [0.8, -0.6],
        ])
          s.bit(x + side, y + 6, { color: '#fff0a0', size: 2 * u, ms: 420, to: [[i * 13 * u, j * 13 * u, 0]] });
        await s.wait(420);
        await bird.fly(...over(side, 14, -30), 240, { a: -30 });
      };
      await tap(near);
      await bird.fly(...over(away, 14, -30), 420, { a: -30, high: 14 });
      await tap(away);
      s.sound('fanfare', { loud: 0.7 });
      s.burst(...you(), [GOLD[1], GOLD[2], '#ffffff'], 18, 30 * u, 2 * u);
      king.say('Arise! From now on you are a knight.', null, 3600);
      await bird.fly(king.x + d * 12 * u, king.y - 62 * u, 620, { a: 84, high: 8 });
      bird.layer(true);
      await bird.fly(...back, 480, { a: 84 });
      bird.a = undefined;
      await bird.fly(king.x + d * 16 * u, king.y - 56 * u, 380);
      bird.layer(false);
      await bird.fly(king.x + d * 9 * u, king.y - 34 * u, 380);
      bird.home();
      await s._(king.act('homage'));
      s.close();
      king.scene = null;
      await king.back();
    }, 'moment');
    return true;
  }
}
