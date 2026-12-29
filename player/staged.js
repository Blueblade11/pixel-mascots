/* The scene behind an easter egg: a framed picture that comes up out of the floor like a stage set, and goes down there again.
   One way for everybody. A pack names them, for the animations that have one:

     stages: { cub: { scene: 'savanna', up: [2, 18], down: [126, 142] } }

   scene   one of player/backgrounds/stages.js
   up      the frames in which it comes up, and down those in which it goes
   sides   [left, right], how far the picture goes to each side of its feet, in drawn pixels. Without it, as far as there is room
   high    how far it goes up from its feet
   moves   [from, to]: the frames in which something in it goes its way, like the sun that rises. Not every scene has that.
           With two more, [from, to, from, to], it goes back again, like the ground below somebody who flies

   The drawing itself has everything that stands in front of it and nothing of the scene: `draw` puts the two together, and gives
   the drawing alone when it is asked for { solo: 1 }. The book does that, because there the scene fills the whole picture.

   In a terminal a scene would hide what is written behind it, so there a host sets `pack.loose`. Nobody gets a scene then, and a
   drawing is told so with `o.plain`: it can put something simple of its own there instead, like a bit of water. */
import { stageOf } from './backgrounds/index.js';

const INK = '#17131c',
  UNDER = 1, // the frame closes so many rows below their feet
  hex = n => n.toString(16).padStart(2, '0'),
  ramp = (f, [a, b]) => Math.max(0, Math.min(1, (f - a) / (b - a))),
  ease = t => t * t * (3 - 2 * t);

/* how far up it is at a frame, 0 to 1, and how far on what moves in it. f counts from when it begins, with the prop out */
export const upAt = (s, f) => ease(ramp(f, s.up)) * (1 - ease(ramp(f, s.down)));
export const onAt = (s, f) => {
  if (!s.moves) return 1;
  const [a, b, c, d] = s.moves,
    there = ease(ramp(f, [a, b])) * (d ? 1 - ease(ramp(f, [c, d])) : 1);
  return Math.round(there * 24) / 24;
};

/* the page shows it the other way round, so words in it are written backwards */
const turned = (pack, o) => pack.turn !== 'dir' && !!(o.flip ?? o.dir > 0);
/* what is behind somebody in an animation, from its first frame to its last, for a picture that is filled by it */
export const sceneOf = (pack, id, f, o = {}) => {
  const s = pack.stages?.[id];
  return s ? { scene: s.scene, on: onAt(s, f - pack.intro(id)), flip: turned(pack, o) } : null;
};

const boxOf = (pack, s) => {
  const { W, H, feet } = pack,
    [left, right] = s.sides || [W, W],
    bottom = Math.min(H - 1, feet.y + UNDER);
  return {
    x0: Math.max(1, Math.round(feet.x - left)),
    x1: Math.min(W - 2, Math.round(feet.x + right)),
    y0: Math.max(1, Math.round(feet.y - (s.high || H))),
    y1: bottom,
  };
};
/* the picture in its frame, a colour for each pixel of it. Drawn once and then kept, the last few of them */
const kept = new Map(),
  KEEP = 26;
function framed(pack, s, on, flip) {
  const key = [pack.id, s.scene, s.sides, s.high, on, flip].join();
  let p = kept.get(key);
  if (p) return p;
  const { x0, x1, y0, y1 } = boxOf(pack, s),
    w = x1 - x0 + 1,
    h = y1 - y0 + 1,
    pic = stageOf(s.scene, w, h, { feet: pack.feet.y - y0, middle: pack.feet.x - x0, on, flip }),
    px = new Array(w * h);
  for (let y = 0, i = 0; y < h; y++)
    for (let x = 0; x < w; x++, i++) {
      const q = i * 4,
        d = pic.data;
      px[i] = !x || !y || x === w - 1 || y === h - 1 ? INK : `#${hex(d[q])}${hex(d[q + 1])}${hex(d[q + 2])}`;
    }
  kept.set(key, (p = { x0, y0, y1, w, h, px }));
  if (kept.size > KEEP) kept.delete(kept.keys().next().value);
  return p;
}
/* what lets something through, over what is behind it */
const over = (c, below) => {
  const a = parseInt(c.slice(7, 9), 16) / 255,
    at = (s, i) => parseInt(s.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map(i => hex(Math.round(at(c, i) * a + at(below, i) * (1 - a)))).join('');
};
/* puts it behind a drawing. k: how far up it is */
function behind(d, pack, s, k, on, flip) {
  const { x0, y0, y1, w, h, px } = framed(pack, s, on, flip),
    { W } = pack,
    down = Math.round(h * (1 - k));
  for (let y = y0 + down; y <= y1; y++)
    for (let x = 0; x < w; x++) {
      const i = y * W + x0 + x,
        c = px[(y - y0 - down) * w + x],
        own = d[i];
      d[i] = !own ? c : own.length > 7 ? over(own, c) : own;
    }
  /* the frame is in front at its sides and under it, and what is outside of it there is out of sight */
  for (let y = y0 + down; y < d.length / W; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (y > y1 || x < x0 || x >= x0 + w) d[i] = null;
      else if (y === y1 || x === x0 || x === x0 + w - 1) d[i] = INK;
    }
}

/* a pack whose drawings have their scene behind them */
export function staged(pack) {
  const { draw, stages } = pack;
  if (!stages || pack.staged) return pack;
  pack.staged = true;
  pack.draw = (id, f, o = {}) => {
    const s = stages[id],
      was = o.from?.stage,
      d = draw(id, f, pack.loose && s ? { ...o, plain: 1 } : o);
    if (o.solo || pack.loose) return d;
    /* called away in the middle of it: the scene goes down behind whatever comes next */
    if (was && o.mix < 1 && was.id !== id && !s) {
      const k = was.k * (1 - o.mix);
      if (k > 0) behind(d, pack, stages[was.id], Math.min(k, 0.999), was.on, was.flip);
    }
    if (!s) return d;
    const g = f - pack.intro(id),
      k = upAt(s, g),
      on = onAt(s, g),
      flip = turned(pack, o);
    if (k > 0) {
      d.own = d.slice();
      behind(d, pack, s, k, on, flip);
      d.stage = { id, k, on, flip };
    }
    return d;
  };
  return pack;
}
