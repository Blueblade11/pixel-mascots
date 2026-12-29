/* How every big act goes: something closes in front of the stream, opens to a place, and closes again */
import { clamp } from './stage.js';
import { room } from './title.js';

export const LONG = 6.6,
  LEAVES = 5.3; // when it starts to go
/* the cover comes, opens to the place, comes again and is gone. What is played there gets its own time, from 0 on */
export const framed = (cover, scene, play) =>
  Object.assign(
    (s, t, a) => {
      const there = t > 0.65 && t < LEAVES + 0.65;
      if (there) {
        s.place(scene, t);
        play(s, t - 0.9, a, layout(s, a));
      }
      if (t < 1.3) cover(s, t / 0.65, t);
      else if (t > LEAVES) cover(s, (t - LEAVES) / 0.65, t);
    },
    { scene },
  );
/* where the name, the line and the one who acts are, so that none is in front of another */
export const layout = (s, { name, line }) => {
  const { w, h, ground } = s,
    low = h < 130, // a strip: they stand beside the name instead of below it
    free = low ? h - 4 : ground - 50,
    k = room(s, name, w * (low ? 0.64 : 0.88), Math.max(10, (free - (line ? 24 : 0)) * (low ? 0.75 : 0.62)), 5),
    all = k * 10 + (line ? 24 : 0),
    y = Math.round(low ? Math.max(3 + k, (free - all) * 0.5) : clamp((free - all) * 0.5, 4 + k, h * 0.2));
  return {
    k,
    y,
    low,
    under: y + k * 10 + Math.min(4, k) + 5,
    mid: w * (low ? 0.62 : 0.5),
    at: low ? Math.max(36, w * 0.13) : w / 2,
    w,
    h,
    ground,
  };
};
/* so many seconds between two letters that the last one is there in time */
export const each = (l, all, most = 0.16) => Math.min(most, all / Math.max(1, l));
