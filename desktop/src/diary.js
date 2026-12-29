/* What happens on a day, for its page in the book: an easter egg nobody had seen before, a first taste, a new level, and how long
   you worked together. */
import { levelOf } from '../../player/rules.js';
import { goings } from './moments.js';
import { low } from './dates.js';

const two = n => String(n).padStart(2, '0');
export const dayKey = t => {
  const d = new Date(t);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
};
const EVERY = 5; // minutes until what is counted is written down
export const MOST = 5; // lines a day, the time you worked not counted
/* 1 h 40, 25 min */
export const spelled = (m, t) => (m < 60 ? t('minutes', { n: m }) : t('book_hours', { h: Math.floor(m / 60), m: two(m % 60) }));

/* what is in the save now, and wasn't before. was: id → { eggs, level, foods } */
export const known = save =>
  Object.fromEntries(
    Object.entries(save.pets || {}).map(([id, p]) => [
      id,
      {
        eggs: [...(p.secrets || [])],
        level: levelOf(p.xp || 0),
        wear: Object.keys(p.bought || {}).filter(k => k.startsWith('wear:')),
        foods: Object.keys(p.n || {}).filter(k => k.startsWith('feed:') && p.n[k] > 0),
      },
    ]),
  );
export function news(was, now, { pack, nameOf, t }) {
  const out = [];
  for (const [id, q] of Object.entries(now)) {
    const old = was[id],
      p = pack(id);
    if (!old || !p) continue; // it has only just moved in
    const name = nameOf(id);
    for (const e of q.eggs) {
      const s = !old.eggs.includes(e) && p.secrets.find(x => x.id === e);
      if (s) out.push(['egg', t('book_found', { name, egg: s.name })]);
    }
    if (q.level > old.level) out.push(['star', t('book_level', { name, n: q.level })]);
    for (const f of q.foods) {
      const x = !old.foods.includes(f) && p.foods.find(y => `feed:${y.id}` === f);
      if (x) out.push(['heart', t('book_tried', { name, food: low(x.name) })]);
    }
  }
  return out;
}

/* the clothes that are new: [who, which] */
export const dressed = (was, now) =>
  Object.entries(now).flatMap(([id, q]) =>
    was[id] ? q.wear.filter(k => !was[id].wear.includes(k)).map(k => [id, k.slice(5)]) : [],
  );

/* write(day, { lines } or { minutes }) keeps it */
export function createDiary({ store, t, days, write, now = Date.now }) {
  let was = known(store.save),
    timer = 0,
    sum = { secs: 0, eggs: 0, scenes: 0 },
    day = '';
  const seen = new WeakSet();
  /* what was counted since the last time goes to the day it was on */
  const keep = () => {
    const minutes = Math.floor(sum.secs / 60),
      had = days()[day] || {},
      more = {
        ...(minutes && { together: (had.together || 0) + minutes }),
        ...(sum.eggs && { eggs: (had.eggs || 0) + sum.eggs }),
        ...(sum.scenes && { scenes: (had.scenes || 0) + sum.scenes }),
      };
    sum = { secs: sum.secs - minutes * 60, eggs: 0, scenes: 0 };
    if (Object.keys(more).length) write(day, more);
  };
  const look = () => {
    timer = 0;
    const is = known(store.save),
      l = news(was, is, { pack: id => store.pack(id), nameOf: id => store.nameOf(id), t });
    const wear = dressed(was, is);
    was = is;
    if (wear.length) {
      const k = dayKey(now());
      write(k, { wear: [...(days()[k]?.wear || []), ...wear] });
    }
    if (!l.length) return;
    const day = dayKey(now()),
      before = days()[day]?.lines || [],
      fresh = l.filter(([, x]) => !before.some(([, y]) => y === x));
    /* an easter egg is worth more than another level */
    const all = [...before, ...fresh],
      few = all.length > MOST ? [...all.filter(x => x[0] === 'egg'), ...all.filter(x => x[0] !== 'egg')].slice(0, MOST) : all;
    if (fresh.length) write(day, { lines: all.filter(x => few.includes(x)) });
  };
  const away = store.subscribe(() => {
    timer ||= setTimeout(look, 500);
  });
  return {
    look,
    /* once a second. idle: seconds since you last did anything, world: the one they are in */
    tick(idle, world) {
      if (!world?.pets.length || idle >= 60) return;
      const today = dayKey(now());
      if (today !== day) {
        if (day) keep();
        day = today;
      }
      sum.secs++;
      for (const { run, kind } of goings(world)) {
        if (seen.has(run)) continue;
        seen.add(run);
        sum[kind === 'egg' ? 'eggs' : 'scenes']++;
      }
      if (sum.secs >= EVERY * 60) keep();
    },
    keep,
    stop() {
      away();
      clearTimeout(timer);
    },
    /* so many minutes of focus are over */
    worked(minutes) {
      const day = dayKey(now());
      write(day, { minutes: (days()[day]?.minutes || 0) + minutes });
    },
  };
}
