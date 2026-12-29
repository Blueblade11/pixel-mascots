/* When a mascot has its birthday: counted from the day it moved in, `since` in its save. After a month there is a cupcake, and
   every year the whole party (party.js). `feted` says how far that has come: 0 nothing yet, 1 the cupcake, 2 the first year, 3 the
   second … What was missed waits, and of several only the latest is held.
   What it gets is a cake to wear, with a candle for every year. It follows from `feted` alone, so it can't be bought or lost. */
import { hat } from './cake-hat.js';
import { sewn } from './sewing.js';

export const HAT_NAME = 'Birthday cake';
const HAT = 'birthday:cake',
  MOST = 3; // candles there is room for on a hat
export const HATS = Array.from({ length: MOST }, (_, i) => HAT + (i + 1));
export const isDay = d => typeof d === 'string' && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d);

const parts = d => d.split('-').map(Number);
/* the same day n months later, or the last one of a month that is too short for it: who moved in on 29 February has it on the 28th */
const later = (day, n) => {
  const [y, m, d] = parts(day),
    all = y * 12 + m - 1 + n,
    [year, month] = [Math.floor(all / 12), all % 12],
    last = new Date(year, month + 1, 0).getDate();
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(Math.min(d, last)).padStart(2, '0')}`;
};
/* how far it is on this day, in the numbers of `feted`. A clock that was set back makes it nothing */
export function reached(since, today) {
  if (!isDay(since) || today < later(since, 1)) return 0;
  let years = Math.max(0, parts(today)[0] - parts(since)[0]);
  if (years && today < later(since, 12 * years)) years--;
  return 1 + years;
}
/* what there is to celebrate now: { step, years }, years 0 for the cupcake. Null when there is nothing */
export function due(own, today) {
  const step = reached(own.since, today);
  return step > (own.feted || 0) ? { step, years: step - 1 } : null;
}
export const yearsOf = own => Math.max(0, (own.feted || 0) - 1);
/* the cake hat it has by now, or '' */
export const hatOf = own => (yearsOf(own) ? HATS[Math.min(MOST, yearsOf(own)) - 1] : '');

/* The cakes to wear, one for each number of candles. Twice does no harm */
export function hats(pack) {
  if (!pack.tailor?.head) return;
  const l = ((pack.slots ||= {}).head ||= []);
  HATS.forEach((id, i) => {
    if (pack.wear.some(x => x.id === id)) return;
    const pic = hat(pack, i + 1),
      cut = sewn(pic, pic.pin);
    if (pic.front) cut.front = sewn(pic.front, pic.front.pin);
    pack.tailor.head(id, cut);
    l.push(id);
    pack.wear.push({ id, name: HAT_NAME, reward: 'birthday', rarity: 'legendary', auto: false });
  });
}

/* What an older save remembers of the day it moved in: the first medal, or the start of the days in a row */
export function firstDay(own, dayOf) {
  const l = Object.values(own.medals || {})
    .map(m => m.at)
    .filter(isDay);
  if (isDay(own.day) && own.days > 0) {
    const [y, m, d] = parts(own.day);
    l.push(dayOf(new Date(y, m - 1, d - own.days + 1)));
  }
  return l.sort()[0] || '';
}
/* its one hat, and none of the smaller ones: it grew */
export function tidyHat(own) {
  const mine = hatOf(own);
  for (const id of HATS) delete own.bought[`wear:${id}`];
  if (mine) own.bought[`wear:${mine}`] = 0;
  if (own.wear)
    own.wear = own.wear
      .split('+')
      .map(x => (HATS.includes(x) ? mine : x))
      .filter(Boolean)
      .join('+');
}
/* two copies of the same mascot: the earlier day it moved in, and as far as either of them has come */
export function mergeDays(x, y) {
  const l = [x.since, y.since].filter(isDay).sort();
  return { since: l[0] || '', feted: Math.max(x.feted || 0, y.feted || 0) };
}
