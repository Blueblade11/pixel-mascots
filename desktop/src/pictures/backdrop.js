/* What is behind the mascots in a picture: one of the backgrounds of the panel, as high and as wide as the picture needs it */
import { backgrounds } from '../../../player/index.js';
import { make } from './grid.js';
import { SHEET } from './cut.js';

export const SEASONS = ['winter', 'spring', 'summer', 'autumn'];
export const seasonAt = d => SEASONS[Math.floor(((d.getMonth() + 1) % 12) / 3)];
const darkAt = d => d.getHours() < 6 || d.getHours() > 20;

/* the meadow looks like the day it was */
export const lookAt = (scene, d) => ({ scene, season: seasonAt(d), dark: darkAt(d) });
/* w, h: its size   feet: the row they stand on   ms: how much time went by, for what moves in it
   stage: the scene of an easter egg, which is there instead (player/staged.js): { scene, x, flip }   on: how far the sun in it
   has got, 0 to 1   aside: the column their sheet begins at, when it isn't in the middle */
export function backdrop({ w, h, feet, ms = 0, scene, season, dark, stage, on = 1, aside = Math.round((w - SHEET.w) / 2) }) {
  const [c, x] = make(w, h);
  if (stage) {
    /* whoever looks the other way was turned round with all that is behind them */
    const at = Math.max(0, Math.min(w - 1, aside + stage.x)),
      p = backgrounds.stageOf(stage.scene, w, h, { feet, middle: stage.flip ? w - 1 - at : at, on, flip: stage.flip }),
      [one, y] = make(w, h);
    y.putImageData(new ImageData(p.data, w, h), 0, 0);
    if (stage.flip) x.setTransform(-1, 0, 0, 1, w, 0);
    x.drawImage(one, 0, 0);
    x.setTransform(1, 0, 0, 1, 0, 0);
    return c;
  }
  const p = backgrounds.cut(scene, w, h, { feet, season, dark, f: Math.floor((ms / 1000) * backgrounds.SPEED) });
  x.putImageData(new ImageData(p.data, w, h), 0, 0);
  return c;
}
