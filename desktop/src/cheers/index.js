/* What they do when something happens on your stream. The notes come from the app (main/heard.js), main/cheers.js says which
   celebration belongs to them, and here they are played, one after the other */
import { ANY, SMALL as KINDS, chosen, queued } from '../../main/cheers.js';
import { unitOf } from '../../../player/util.js';
import { actOf } from './acts.js';
import { createGuests } from './guests.js';
import { SHOW } from './show.js';
import { SMALL } from './small.js';
import { Stage } from './stage.js';

const FRAME = 1000 / 30,
  ROWS = 200, // a big one never has more than this, or everybody in it would be tiny
  BREAK = 700; // ms between two of them
const wait = ms => new Promise(ok => setTimeout(ok, ms));

/* the words under the name */
export const lineOf = (say, { what, n = 1, more = 0, title = '' }, own = '') => {
  if (own && !more) return own.replaceAll('{n}', Math.round(n));
  if (what === 'follow') return more ? say('heardFollows', { n: more }) : say('heardFollow');
  if (what === 'points') return title;
  const one = n <= 1;
  return say(
    { sub: one ? 'heardSub' : 'heardSubs', gift: one ? 'heardGift' : 'heardGifts', bits: 'heardBits', tip: 'heardTip', raid: one ? 'heardRaid' : 'heardRaids' }[what], // prettier-ignore
    { n: Math.round(n) },
  );
};

/* one of the small ones, and none of the last few */
export function another(lately, dice = Math.random) {
  const l = KINDS.filter(k => !lately.includes(k)),
    k = l[Math.floor(dice() * l.length)];
  lately.push(k);
  while (lately.length > KINDS.length / 2) lately.shift();
  return k;
}

export function createCheers({ store, layer, canvas, letters, say, rules }) {
  const world = () => store.world,
    guests = createGuests({ world, layer, letters }),
    waiting = [];
  let busy = null, // the note that is being celebrated
    last = '',
    tint = Math.floor(Math.random() * 6);
  const lately = []; // these small ones don't come again at once
  const here = () => store.settings.pets.map(id => store.pet(id)).filter(p => p && p.pack && !p.dead);
  /* another one each time */
  const lead = l => {
    const free = l.filter(p => !p.held && !p.gone),
      pick = free.filter(p => p.pack.id !== last),
      p = (pick.length ? pick : free.length ? free : l)[Math.floor(Math.random() * (pick.length || free.length || l.length))];
    last = p?.pack.id || '';
    return p;
  };
  const who = p => ({ pack: p.pack, dress: p.player.dress });
  /* it does this for so long, whatever it was doing */
  const keep = (p, what, ms) =>
    p.go(async () => {
      p.loop(p.pack.anims[what] ? what : p.pick(what));
      await p.wait(ms);
    });
  const heard = (l, at) => {
    const t = l.map(([s, name]) => setTimeout(() => world()?.sounds.effect(name, { x: at(), loud: 0.7 }), s * 1000));
    return () => t.forEach(clearTimeout);
  };

  /* draws until it is over. unit: how many px of the window one pixel is */
  async function play({ draw, long, scene, sounds = [] }, unit, facts, each) {
    const w = Math.ceil(innerWidth / unit),
      h = Math.ceil(innerHeight / unit),
      s = new Stage(w, h, letters);
    if (scene) s.place(scene, 0); // drawn before it starts, so that nothing stops on the way
    const c = canvas.getContext('2d'),
      hush = heard(sounds, () => (facts().x ?? w / 2) * unit),
      image = new ImageData(new Uint8ClampedArray(s.px.buffer), w, h);
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = `${w * unit}px`;
    canvas.style.height = `${h * unit}px`;
    canvas.hidden = false;
    const t0 = performance.now();
    let before = -FRAME;
    await new Promise(ok => {
      const step = () => {
        const ms = performance.now() - t0;
        if (ms >= long * 1000 || !busy) return ok();
        if (ms - before >= FRAME - 4) {
          before = ms;
          try {
            s.clear();
            draw(s, ms / 1000, facts());
            each?.(ms / 1000);
            c.putImageData(image, 0, 0);
          } catch (e) {
            console.error('pixel mascots:', e);
            return ok();
          }
        }
        requestAnimationFrame(step);
      };
      step();
    });
    hush();
    canvas.hidden = true;
    c.clearRect(0, 0, w, h);
  }

  /* ---- the small ones ---- */
  async function small(kind, name, line) {
    const k = SMALL[kind],
      l = here(),
      p = lead(l),
      u = world().unit,
      ms = k.long * 1000;
    if (!p) return;
    const food = p.pack.foods?.[Math.floor(Math.random() * p.pack.foods.length)],
      treat = kind === 'treat' && food && p.pack.thing(food.id, p.player.dress),
      colours = (tint = (tint + 1 + Math.floor(Math.random() * 4)) % 6),
      facts = () => ({ name, line, tint: colours, x: p.x / u, y: p.y / u, high: p.high / u, treat });
    let tail = null;
    if (k.all) for (const q of l) keep(q, k.all, ms - 200);
    else if (k.walks) tail = follow(p, ms);
    else if (k.eats)
      p.go(async () => {
        p.loop(p.idle());
        await p.wait(k.eats * 1000);
        if (food) await p.play(food.eat);
        await p.act('full');
      });
    else keep(p, k.one, ms - 200);
    await play(k, u, facts, tail?.step);
    tail?.end();
  }
  /* it walks a round, and three little ones run after it */
  function follow(p, ms) {
    const { x0, x1 } = p.ground || { x0: 0, x1: innerWidth },
      a = Math.max(x0 + p.half, p.x - 190),
      b = Math.min(x1 - p.half, p.x + 190),
      home = p.x,
      first = b - p.x > p.x - a ? b : a;
    let on = true;
    p.go(async () => {
      while (on) for (const x of [first, first === a ? b : a, home]) if (on) await p.walk(x, 'calm');
    });
    const path = [],
      kids = p.pack.little ? [0, 1, 2].map(i => guests.tail(p.pack, i, p)) : [];
    return {
      step() {
        path.unshift(p.x);
        path.length = Math.min(path.length, 200);
        kids.forEach((l, i) => {
          if (!l?.alive) return;
          /* so far behind it on the way it came */
          let far = p.half + (i * 0.9 + 0.7) * l.pack.w * l.cell * 0.7,
            j = 0;
          while (j < path.length - 1 && far > 0) far -= Math.abs(path[j + 1] - path[j++]);
          const x = path[j],
            moves = Math.abs(x - l.x) > 0.2;
          if (moves) l.dir = x > l.x ? 1 : -1;
          l.x = x;
          const state = moves ? 'walking' : 'resting';
          if (l.state !== state) l.set(state);
        });
      },
      end() {
        on = false;
        kids.forEach(l => l?.alive && l.leave());
        if (ms && p.busy === 'act') keep(p, 'hello', 1200);
      },
    };
  }

  /* ---- the big ones ---- */
  /* large pixels, so that it looks the same in every window and is quick to draw */
  const coarse = () => {
    const u = unitOf('small');
    return u * Math.max(1, Math.ceil(innerHeight / u / ROWS));
  };
  async function act(name, line) {
    const l = here(),
      p = lead(l);
    if (!p) return;
    const one = who(p),
      a = actOf(p.pack.id);
    /* it is up there now, so nobody stands down here */
    p.go(async () => {
      p.loop(p.idle());
      await p.wait(a.long * 1000);
    });
    p.root.classList.add('elsewhere');
    await play(a, coarse(), () => ({ who: one, name, line })).finally(() => p.root.classList.remove('elsewhere'));
    for (const q of here()) keep(q, 'party', 1800);
  }
  async function show(name, line) {
    const l = here(),
      cast = l.map(who);
    if (!cast.length) return;
    await play(
      SHOW,
      coarse(),
      () => ({ name, line, cast }),
      t => layer.classList.toggle('behind', t > 1.05 && t < SHOW.long - 1.2),
    ).finally(() => layer.classList.remove('behind'));
    for (const q of here()) keep(q, 'party', 1800);
  }
  const littles = () => {
    const l = here().map(p => p.pack);
    return l.filter(p => p.little);
  };
  async function move(note, name, line) {
    const packs = littles();
    if (!packs.length) return small('cheer', name, line);
    if (note.what === 'raid') {
      const flown = guests.raid(packs, name, note.n);
      if (world().still) return small('cheer', name, line);
      await wait(2200);
      for (const q of here()) keep(q, 'hello', 2400);
      await wait(2600);
      return Promise.all([flown, small('cheer', name, line)]);
    }
    guests.welcome(packs[Math.floor(Math.random() * packs.length)], rules().cheers.names ? note.who : '');
    await wait(world().still ? 0 : 2600);
    return small('cheer', name, line);
  }

  async function next() {
    if (busy || !waiting.length || !world()) return;
    const note = (busy = waiting.shift()),
      { cheers } = rules(),
      wanted = note.play || chosen(cheers, note),
      kind = wanted === ANY ? another(lately) : wanted;
    try {
      if (kind && here().length) {
        const name = (cheers.names && note.who) || say('heardNobody'),
          line = lineOf(say, note, cheers.says?.[note.what]);
        /* whoever doesn't want things to move gets the name, and nothing that flies about */
        if (world().still) await (kind === 'move' ? move(note, name, line) : small('cheer', name, line));
        else if (kind === 'act') await act(name, line);
        else if (kind === 'show') await show(name, line);
        else if (kind === 'move') await move(note, name, line);
        else await small(kind, name, line);
        await wait(BREAK);
      }
    } catch (e) {
      console.error('pixel mascots:', e);
    }
    busy = null;
    next();
  }
  return {
    hear(note) {
      const { cheers } = rules();
      if (note.what === 'chat') return cheers.on && cheers.chat && cheers.names && guests.told(note.who, note.title);
      if (!cheers.on && !note.test) return;
      if (!note.play && !chosen(cheers, note)) return;
      queued(waiting, { ...note });
      next();
    },
    /* the settings changed */
    turn() {
      if (rules().cheers.on) return;
      waiting.length = 0;
      guests.clear();
    },
    guests,
    waiting,
    get busy() {
      return busy;
    },
  };
}
