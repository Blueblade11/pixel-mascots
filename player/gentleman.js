/* What somebody with manners does about somebody without any. Same shape as the scenes in pranks.js. The one who starts them has
   the drawings for it (bows, glove, spare, waits, tug, yours); the other one is whoever helps himself to other people's things
   (`steals` in the pack). */
import { clamp } from './rules.js';
import { ease, lerp } from './util.js';
import { aside, face, shout, until } from './pranks.js';
import { borrow, lend } from './hands.js';

const has = (p, state) => !!p.pack.states[state],
  taker = q => !!q.pack.steals && has(q, 'gobble');
/* in front of him on the ground, in drawn pixels from his feet, as he lays it down in his own drawings */
const GLOVE = 32,
  CRUMB = 32,
  BREAD = 46, // how far the other end of the slice is from him while he pulls (`tug`)
  PULL = 21; // the frame of `snatch` in which somebody has his feet in the ground
/* a slice of bread, and what is left of it */
const slice = (w, h = 5) => ({
  w,
  h,
  px: Array.from({ length: w * h }, (_, i) => {
    const x = i % w,
      y = (i / w) | 0;
    return x === 0 || y === 0 || x === w - 1 || y === h - 1
      ? '#17131f'
      : y === 1
        ? '#ffe0a8'
        : y === h - 2
          ? '#c98f4e'
          : '#e6b06a';
  }),
});
/* they are drawn facing left */
const turned = (pic, dir) =>
  dir < 0 ? pic : { ...pic, px: pic.px.map((_, i) => pic.px[i - (i % pic.w) + pic.w - 1 - (i % pic.w)]) };
/* he doesn't get it, and that's all he does */
const puzzled = (q, id) => (q.pack.anims[id] ? id : q.idle());
const says = async (s, p, text, ms = 2000) => {
  p.say(text, null, ms);
  s.voice(p);
  await s.wait(ms);
};
/* He goes up to the other one, on the side with more room, and they look at each other. Gives the side he stands on */
const meet = async (s, g, far) => {
  const p = s.pet,
    q = g.pet,
    u = p.cell,
    [a, b] = p.range(),
    room = far * u + p.half;
  /* he needs room for himself on one side at least */
  let side = Math.sign(p.x - q.x) || 1;
  if (side > 0 ? q.x + room > b : q.x - room < a) side = -side;
  const at = clamp(q.x, side > 0 ? a : a + room, side > 0 ? b - room : b);
  aside(s, Math.min(at, at + side * far * u) - q.half, Math.max(at, at + side * far * u) + p.half);
  const comes = g.do(async x => {
    if (x.key !== p.key) await x.jump(s.ground, at);
    if (Math.abs(x.x - at) > 2) await x.walk(at);
    x.dir = side;
    x.loop(x.idle());
  }, 15000);
  await s._(comes);
  await s.walk(clamp(q.x + side * far * u, a, b));
  p.dir = -side;
  s.set('idle');
  return side;
};
/* what somebody takes into its mouth and swallows. at: the frames of its own drawing it has to start from */
const gulps = (q, item) => q.act('gobble', { item });

export const GENTLE = {
  /* a matter of honour. It would be, with anybody else */
  glove: {
    lead: p => !!p.pack.pranks?.glove,
    with: taker,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const pic = p.pack.thing('glove', p.player.dress),
        side = await meet(s, g, GLOVE + 26);
      await s.play('bows');
      await says(s, p, 'Sir, this cannot go on.', 1900);
      await s.play('glove');
      s.set('waits');
      const glove = s.prop(turned(pic, p.dir), p.x - side * GLOVE * p.cell, p.y, '', { of: [p, q], cell: p.cell });
      g.do(async x => {
        x.dir = side;
        x.loop(puzzled(x, 'think'));
        await x.wait(1500);
      });
      await s.wait(1700);
      /* it smells of soap */
      const item = lend(q.pack, 'glove', pic);
      let gone = false;
      const eats = g.do(async x => {
        const x0 = x.x,
          x1 = clamp(glove.el ? p.x - side * (GLOVE + 20) * p.cell : x0, ...x.range());
        x.loop(x.pick('snatch'), { item: lend(x.pack, 'nothing'), stay: [8, 9] });
        await x.over(320, t => {
          x.x = lerp(x0, x1, ease(t));
        });
        glove.away(0);
        gone = true;
        s.sound('snap', { x: x.x });
        await gulps(x, item);
        x.loop(x.idle());
      }, 12000);
      await s._(until(p, () => gone, 6000));
      await s._(eats);
      await s.wait(500);
      s.react('laugh');
      /* he knows him by now */
      await s.play('spare');
      await says(s, p, 'I brought a second one.', 1900);
      const honk = g.do(async x => {
        x.dir = side;
        await shout(x);
        x.loop(x.idle());
      });
      await s.wait(600);
      s.set('waits');
      await s._(honk);
      await says(s, p, 'I shall take that as an apology.', 2300);
      await s.play('bows');
      await s._(g.do(x => x.act(has(x, 'snubbed') ? 'snubbed' : 'failed')));
      s.world.count(p, 'gloves');
    },
  },
  /* one slice, two bills */
  halves: {
    lead: p => !!p.pack.pranks?.halves,
    with: taker,
    mood: 1,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const none = lend(q.pack, 'nothing'),
        id = q.pick('snatch'),
        front = q.front(id, PULL),
        side = await meet(s, g, BREAD - 3 + front / p.cell);
      await says(s, p, 'Would you care for some bread?', 1900);
      /* he takes that for a yes, and for all of it */
      let pulls = true;
      s.set('tug');
      const x0 = q.x;
      const his = g.do(async x => {
        x.dir = side;
        x.loop(id, { item: none, stay: [PULL, PULL + 2] });
        await x.each(() => !pulls);
      }, 14000);
      const home = p.x,
        t0 = performance.now();
      s.tick(() => {
        if (!pulls) return false;
        const t = (performance.now() - t0) / 1000,
          d = (3 * Math.sin(t * 5) + 2 * Math.sin(t * 8.3)) * p.cell;
        p.x = home + d;
        q.x = x0 + d;
        return true;
      });
      for (let i = 0; i < 5; i++) {
        s.sound('creak', { x: p.x, loud: 0.45 });
        await s.wait(620);
      }
      pulls = false;
      s.sound('crack', { x: p.x });
      s.burst(p.x - side * (BREAD - 7) * p.cell, p.y - 22 * p.cell, ['#e6b06a', '#ffe0a8'], 9, 22 * s.u, 2 * s.u);
      await s._(his);
      const half = lend(q.pack, 'half a slice', slice(8));
      const eats = g.do(async x => {
        await x.over(260, t => {
          x.x = lerp(x0, clamp(x0 - side * 7 * s.u, ...x.range()), ease(t));
        });
        await gulps(x, half);
        face(x, p);
        x.loop(puzzled(x, 'stare'));
      }, 12000);
      s.set('yours', { stay: [0, 1] });
      await s._(eats);
      await s.wait(900);
      /* he looks at the other half. And one can't eat like that */
      await says(s, p, 'Please, have mine as well.', 1800);
      await s.play('yours');
      s.set('quiet');
      const rest = s.prop(slice(6, 4), p.x - side * CRUMB * p.cell, p.y, '', { of: [p, q], cell: p.cell });
      await s._(
        g.do(async x => {
          x.loop(puzzled(x, 'stare'));
          await x.wait(1700);
          s.says(x, 'Why?', 1500);
          await x.wait(1700);
          const a = x.x;
          x.loop(id, { item: none, stay: [8, 9] });
          await x.over(300, t => {
            x.x = lerp(a, clamp(p.x - side * (CRUMB + front / p.cell - 4) * p.cell, ...x.range()), ease(t));
          });
          rest.away(0);
          await gulps(x, lend(x.pack, 'half a slice', slice(6, 4)));
        }, 14000),
      );
      s.react('laugh');
      await s.all([s.play('bows'), g.do(x => x.act('tap'))]);
      s.world.count(p, 'halves');
    },
  },
  /* he has time. The other one has a conscience, somewhere */
  returns: {
    lead: p => !!p.pack.pranks?.returns,
    with: q => taker(q) && !!q.pack.hands,
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const u = p.cell,
        carry = q.pack.moves.carry,
        near = (q.half + p.half) * 1.2 + 9 * u, // with what he has in front of him between them
        [a, b] = p.range(),
        d = q.x - p.x >= 0 ? 1 : -1, // away from him, as far as there is room behind his back
        spot = clamp(q.x + d * 50 * u, Math.min(b, a + near), Math.max(a, b - near)),
        side = p.x < spot ? (spot - near >= a ? -1 : 1) : spot + near <= b ? 1 : -1,
        /* the others stand far enough behind him for somebody to stop there, too, if there is that much room */
        back = b - a > near + 10 * p.half ? q.half + 2.4 * p.half + 8 * u : q.half,
        ends = [spot - side * back, spot + side * (near + p.half)].sort((x, y) => x - y),
        crowd = aside(s, ...ends);
      /* whose is it? Somebody's who is here, or yours */
      const owner = crowd.find(o => o.pet.pack.things?.length && o.pet.pack.thing),
        from = owner ? owner.pet : p,
        what = owner ? from.pack.things.find(t => !t.gives)?.id || from.pack.things[0].id : 'key',
        his = borrow(q.pack, from.pack, what, from.player.dress),
        mine = borrow(p.pack, from.pack, what, from.player.dress);
      if (!his || !mine) return;
      /* he is on his way with it, and very pleased with himself */
      let out = true;
      const goes = g.do(async x => {
        if (x.key !== p.key) await x.jump(s.ground, x.x);
        x.item = his;
        await x.stride(spot, carry);
        x.dir = -side;
        x.loop(carry.id, { item: his, stay: [0, 1] });
        out = false;
      }, 14000);
      await s._(until(p, () => !out, 12000));
      await s._(goes);
      await s.walk(clamp(q.x + side * near, a, b));
      p.dir = -side;
      g.do(async x => {
        x.dir = side;
        x.loop(carry.id, { item: his, stay: [0, 1] });
        await x.each(() => false);
      }, 1);
      await s.play('cough');
      s.set('waits');
      await s.wait(2600);
      s.says(p, 'I have time.', 1900);
      await s.wait(3200);
      const g2 = s.invite(true, q)[0];
      if (!g2) return;
      const gives = g2.do(async x => {
        x.dir = side;
        x.loop(carry.id, { item: his, stay: [0, 1] });
        await x.wait(500);
        x.dir = -side;
        await x.wait(1300);
        x.dir = side;
        await x.wait(1100);
        x.item = null;
        await x.act('give', { item: his });
        x.loop(x.idle());
      }, 12000);
      await s._(gives);
      await s.play('take', { item: mine });
      p.item = mine;
      s.set(p.pack.moves.carry.id, { item: mine, stay: [0, 1] });
      await says(s, p, 'Thank you, Gus.'.replace('Gus', q.pack.name), 1700);
      g2.do(x => x.act(has(x, 'snubbed') ? 'snubbed' : 'failed'));
      /* and back to where it belongs */
      const o = owner?.here ? owner.pet : null,
        goal = o ? o.x + Math.sign(p.x - o.x || 1) * (o.half + p.half) * 1.1 : lerp(a, b, 0.5);
      if (o && o.key !== p.key) await s._(owner.do(x => x.jump(s.ground, x.x)));
      await s._(p.stride(clamp(goal, a, b), p.pack.moves.carry));
      if (o) face(p, o);
      p.item = null;
      await s.play('give', { item: mine });
      if (o) await s._(owner.do(async x => (face(x, p), await x.act('thanks'))));
      else await says(s, p, 'I believe this is yours.', 2200);
      if (o) s.world.together.bond(p, o, 1);
      await s.play('bow');
      s.world.count(p, 'returned');
    },
  },
};
