/* A small picture of a celebration for the settings, with somebody of yours in it */
import { actOf } from './acts.js';
import { letters } from './letters.js';
import { SHIP, airship } from './ship.js';
import { SHOW, parachute } from './show.js';
import { SMALL } from './small.js';
import { Stage } from './stage.js';

const W = 144,
  H = 90,
  WHEN = {
    hello: 1.6,
    balloon: 1.3,
    ride: 1.8,
    treat: 0.7,
    cheer: 1.4,
    rocket: 1.35,
    plane: 3,
    bubbles: 2.6,
    gift: 2.2,
    disco: 2,
    flowers: 2.6,
  },
  NAME = 'Mira';
let write = null;
const made = new Map();
export function thumb(play, raid, one, line) {
  const any = play === 'any'; // many colours stand for all of them
  if (any) play = 'disco';
  const key = [any, play, raid, one.pack.id, JSON.stringify(one.dress)].join();
  if (made.has(key)) return made.get(key);
  write ||= letters("'Pixel Mascots', system-ui, sans-serif");
  const big = play === 'act' || play === 'show' ? 2 : 1,
    s = new Stage(W * big, H * big, write);
  s.fill('#33244f');
  s.rect(0, H - 9, W, 9, '#4b3569');
  if (play === 'act') {
    const a = actOf(one.pack.id);
    a.draw(s, 4.4, { who: one, name: NAME, line: '' });
  } else if (play === 'show') SHOW.draw(s, 5, { name: NAME, line: '', cast: [one] });
  else if (play === 'move' && raid) airship(s, 0, NAME, W / 2 + 4, SHIP.mid * 0.52 + 4, 0.52);
  else if (play === 'move') {
    if (one.pack.little) s.kid(one.pack, 0, 'happy', 0, W / 2, H - 6, { s: Math.round(2 * (one.pack.little.scale ?? 1) + 0.4) });
    parachute(s, W / 2, H - 34, 0, 2);
  } else {
    const { body } = one.pack;
    s.pet(one, SMALL[play].all || SMALL[play].one || 'idle', 0.6, W / 2, H - 5);
    SMALL[play].draw(s, WHEN[play], {
      name: NAME,
      line,
      x: W / 2,
      y: H - 5,
      high: body.h,
      treat: one.pack.thing(one.pack.foods?.[0]?.id, one.dress),
    });
  }
  if (any) s.text('?', W - 15, 6, { k: 3, c: '#ffd257', edge: '#1c1730' });
  const c = document.createElement('canvas');
  c.width = s.w;
  c.height = s.h;
  c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(s.px.buffer), s.w, s.h), 0, 0);
  made.set(key, c);
  return c;
}
