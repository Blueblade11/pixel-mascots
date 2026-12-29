/* The backgrounds, drawn: a place of their own for each mascot, their rooms, trips, and the meadow.

     backdrop(scene, look)        the picture without what moves in it; kept, so asking again costs nothing
     moving(scene, f, look)       what moves, on an empty picture of the same size. f counts up, SPEED times a second
     cut(scene, w, h, look)       both in one picture of that size, for something to keep; look.feet and look.f too

     stageOf(scene, w, h, look)   a scene behind an easter egg, of that size: look.feet, look.middle: the column they stand on

   look: { width, season, dark }. A picture is HIGH pixels high and at least WIDE wide, and whoever is in it stands in the
   middle with their feet on row FEET. One pixel of it is one pixel of a mascot. */
import { FEET, HIGH, Picture, WIDE, sheet } from './brushes.js';
import { cave } from './cave.js';
import { dunes } from './dunes.js';
import { live, SPEED } from './live.js';
import { meadow } from './meadow.js';
import { pasture } from './pasture.js';
import * as places from './places.js';
import { river } from './river.js';
import { rooms } from './rooms.js';
import { seafloor } from './sea.js';
import { sill } from './sill.js';
import { site } from './site.js';
import { throneRoom } from './throne.js';
import * as first from './stages.js';
import * as second from './scenery.js';
import * as third from './outings.js';
import * as trips from './trips.js';
export { FEET, HIGH, SPEED, WIDE };
export { NAMES, OWN, REWARDS, TRIPS, backsOf, nameOf } from './list.js';

const DRAW = { meadow, cave, river, dunes, seafloor, sill, site, pasture, throne: throneRoom };
for (const id of ['rainforest', 'spring', 'pond', 'harbour', 'clouds', 'street']) DRAW[id] = places[id];
for (const id of ['beach', 'city', 'desert', 'woods', 'cabin', 'moon']) DRAW[id] = trips[id];
for (const id in rooms) DRAW['room:' + id] = rooms[id];
export const SCENES = Object.keys(DRAW);

/* how much is added on each side, in steps, so dragging a panel wider doesn't draw it anew for every pixel */
const extra = width => Math.max(0, Math.ceil((width - WIDE) / 2 / 8) * 8);
const KEEP = 12,
  kept = new Map();
export function backdrop(scene, { width = WIDE, season = 'summer', dark = false, up = 0, down = 0 } = {}) {
  if (!DRAW[scene]) scene = 'meadow';
  const more = extra(width),
    key = [scene, more, up, down, scene === 'meadow' && season, scene === 'meadow' && dark].join();
  let p = kept.get(key);
  if (p) kept.delete(key);
  else p = DRAW[scene](more, { season, dark, up, down });
  kept.set(key, p);
  if (kept.size > KEEP) kept.delete(kept.keys().next().value);
  return p;
}
export function moving(scene, f, look = {}) {
  const below = backdrop(scene, look),
    p = sheet(extra(look.width || WIDE), look.up, look.down);
  live[DRAW[scene] ? scene : 'meadow'](p, f, below, look);
  return p;
}
/* feet: the row they stand on in it. There may be as much sky above them, and as much ground below, as you like */
export function cut(scene, w, h, { f = 0, feet = h - (HIGH - FEET), ...look } = {}) {
  const o = { ...look, width: Math.max(w, WIDE), up: Math.max(0, feet - FEET), down: Math.max(0, h - feet - (HIGH - FEET)) },
    p = new Picture(w, h),
    a = backdrop(scene, o),
    b = moving(scene, f, o),
    left = Math.floor((a.w - w) / 2),
    top = o.up + FEET - feet;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = ((y + top) * a.w + x + left) * 4,
        q = (y * w + x) * 4,
        t = b.data[i + 3] / 255;
      for (let k = 0; k < 3; k++) p.data[q + k] = a.data[i + k] + (b.data[i + k] - a.data[i + k]) * t;
      p.data[q + 3] = 255;
    }
  return p;
}
/* What some easter eggs are played in front of (player/staged.js). They are no backgrounds one can pick, so they have no name.
   middle: the column of the picture whoever it is stands on; on: how far what moves in it has got, 0 to 1;
   flip: it will be shown the other way round, so words have to be written backwards */
const stages = { ...first, ...second, ...third };
export const STAGES = Object.keys(stages);
export function stageOf(scene, w, h, { feet = h - (HIGH - FEET), middle = w >> 1, on = 1, flip = false } = {}) {
  const half = Math.max(middle, w - middle) + 1,
    a = stages[scene](extra(half * 2), { up: Math.max(0, feet - FEET), down: Math.max(0, h - feet - (HIGH - FEET)), on, flip }),
    p = new Picture(w, h),
    left = (a.w >> 1) - middle,
    top = Math.max(0, feet - FEET) + FEET - feet;
  for (let y = 0; y < h; y++)
    p.data.set(a.data.subarray(((y + top) * a.w + left) * 4, ((y + top) * a.w + left + w) * 4), y * w * 4);
  return p;
}
