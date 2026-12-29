/* A small cloud that floats just above the edge and rains a little. He blows it himself, one puff after the other, out of what he
   is made of. The others jump up and bounce on it. */
import { arc, ease, hash, lerp, picture, ramp } from './draw.js';
import { puff } from '../backgrounds/brushes.js';

const LOW = -8, // its flat underside
  AT = [14, -14], // his mouth, from his feet,
  LOOP = 24,
  MS = 6600;
const PUFFS = [[-9, -16, 8.5], [4, -17, 8.5], [0, -11, 8], [-12, -11, 7], [12, -11, 7], [-21, -18, 8], [17, -18, 8.5], [-24, -11, 6], [24, -11, 6], [-31, -14, 6], [29, -14, 7]]; // prettier-ignore
const DROPS = [-22, -14, -8, -1, 5, 11, 17, 24];
/* sinks: how far somebody has pushed it down, in pixels; big: how big each of its puffs is by now */
const body = (p, sinks, big = () => 1) => {
  const l = PUFFS.map(([x, y, r], i) => {
    const k = big(i);
    return [x * (1 + sinks * 0.012), y + (1 - k) * 4 + sinks * 0.6, r * k];
  }).filter(q => q[2] > 0.8);
  if (l.length) p.part(t => puff(t, l, ['#ffffff', '#f2f4ff', '#ccd4f4', '#a3addc'], LOW + sinks, -0.35));
};
const rain = (p, f, low) => {
  DROPS.forEach((x, i) => {
    if (low && i % 2) return;
    const k = (f / LOOP + hash(i * 3)) % 1,
      y = LOW + 1 + 9 * k * k;
    if (y < -2) {
      p.rect(x, y, 1, 3, '#6cc4ec');
      p.put(x, y + 3, '#3f86c0');
    } else {
      p.put(x - 1 - (k > 0.96 ? 1 : 0), 0, '#8edaf4');
      p.put(x + 1 + (k > 0.96 ? 1 : 0), 0, '#8edaf4');
    }
  });
};
const breathes = f => (Math.sin((f / LOOP) * Math.PI * 2) > 0.3 ? 1 : 0);

/* when he blows, and for how long, in parts of the time it takes (cloud in his drawings) */
export const BLOWS = [0.1, 0.27, 0.44, 0.61],
  BLOW = 0.1;
const AIR = 0.09,
  leaves = i => BLOWS[Math.floor(i / 3)] + (i % 3) * 0.028;
const coming = ({ t, f, at }) => {
  const [x0, y0] = at || [-50, -20];
  return {
    far: null,
    near: picture(p => {
      if (t > 0.86) rain(p, f, t < 0.93);
      body(p, 0, i => {
        const k = ramp(t, leaves(i) + AIR, leaves(i) + AIR + 0.09);
        return k <= 0 ? 0 : 0.45 + 0.55 * ease(k) + 0.12 * arc(k);
      });
      PUFFS.forEach(([x, y, r], i) => {
        const k = (t - leaves(i)) / AIR;
        if (k > 0 && k < 1)
          p.part(
            q =>
            puff(q, [[lerp(x0, x, ease(k)), lerp(y0, y + 2, k) - 5 * arc(k), lerp(1.4, r * 0.45, k)]], ['#ffffff', '#f2f4ff', '#ccd4f4', '#a3addc'], 99, -0.35), // prettier-ignore
          );
      });
    }),
  };
};

export const CLOUD = {
  ends: [38, 37],
  wall: 22,
  hop: 26,
  floats: true,
  bounces: 24, // px, the first time
  seats: [
    { x: 0, up: 15, shared: -17 },
    { x: 25, up: 19 },
  ],
  hit: [-38, -27, 37, LOW + 1],
  sound: 'whoosh',
  ms: { in: MS, out: 4600 },
  cues: {
    in: [...BLOWS.map(a => [a * MS, 'whoosh']), [0.87 * MS, 'drip'], [0.94 * MS, 'drip']],
    out: [[300, 'drip'], ...BLOWS.map(a => [(1 - a - BLOW) * 4600, 'whoosh']).reverse()],
  },
  loop: LOOP,
  calls: (p, k) => ({ id: p.pack.spot.unpacks[k], cycles: 1 }),
  with: (p, far) => ({ at: [far - Math.sign(far) * AT[0], AT[1]] }),
  pic: s => {
    if (s.k) return coming(s);
    return {
      far: null,
      near: picture(p => {
        rain(p, s.f, s.low);
        body(p, s.sinks || breathes(s.f));
      }),
    };
  },
};
