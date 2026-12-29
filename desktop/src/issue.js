/* What is in the newspaper of a month, The Monthly Pixel: which months have one, which picture goes on its front page, and what is
   told of the rest. A busy month has dozens of easter eggs, so only a few make it in and the others are counted. */
import { dice } from './pictures/grid.js';

const SHORT = 5, // lines on the second page
  LONG = 11, // when there are no other pictures on it
  STORIES = 3,
  LOOKS = 3; // new clothes that are shown
const monthOf = day => day.slice(0, 7);
/* the last day of a month like 2026-12 */
export const lastOf = month => {
  const [y, m] = month.split('-').map(Number);
  return `${month}-${new Date(y, m, 0).getDate()}`;
};
/* Every month with a picture you kept has one, from its last day on */
export const monthsOf = (moments, dayKey, now) =>
  [...new Set(moments.filter(m => !m.waits).map(m => monthOf(dayKey(m.at))))].filter(x => dayKey(now) >= lastOf(x)).sort();

/* How good a picture is for the front page: something happened, there was more than one of them, or it was the first time */
const worth = m =>
  ({ egg: 3, together: 2, season: 1, everyday: 0 })[m.kind] +
  Math.min(5, m.who.length) * 0.6 +
  (m.first ? 2 : 0) +
  (m.said ? 0.3 : 0) +
  (m.clothes || Number.isFinite(m.pic) ? 1 : 0); // you have done something with it
export const best = moments => [...moments].sort((a, b) => worth(b) - worth(a) || b.at - a.at);
/* n more of them, each of something else, and with somebody else in front as long as there is */
function others(l, lead, n) {
  const out = [lead];
  for (const good of [m => out.every(x => x.of !== m.of && x.by !== m.by), m => out.every(x => x.of !== m.of || x.by !== m.by)])
    for (const m of l) if (out.length <= n && !out.includes(m) && good(m)) out.push(m);
  return out.slice(1);
}
/* n of the lines: one of each kind in turn, from all over the month, and then in the order they happened */
function few(lines, n, any) {
  const kinds = ['egg', 'heart', 'star', 'time'].map(k => lines.filter(l => l[0] === k)).filter(l => l.length),
    out = [];
  while (out.length < n && kinds.some(l => l.length))
    for (const l of kinds) if (l.length && out.length < n) out.push(...l.splice(Math.floor(any() * l.length), 1));
  return out.sort((a, b) => (a[1] < b[1] ? -1 : 1));
}

/* month: like 2026-12   book: { moments, days }
   Gives { nr, lead, best, stories, short: [[icon, day, text]], rest, wear: [[who, which]], looks, stars: [[who, pictures]], sums, any } */
export function issueOf({ month, book, dayKey, now }) {
  const kept = book.moments.filter(m => !m.waits && monthOf(dayKey(m.at)) === month),
    l = best(kept),
    lead = l.find(m => m.id === book.days[`${month}-01`]?.lead) || l[0];
  if (!lead) return null;
  const any = dice([...month].reduce((n, c) => n * 31 + c.charCodeAt(0), 7)), // the same paper every time you open it
    days = Object.entries(book.days)
      .filter(([k]) => monthOf(k) === month)
      .sort(([a], [b]) => (a < b ? -1 : 1)),
    stories = others(l, lead, STORIES),
    told = days.flatMap(([k, v]) => (v.lines || []).map(([icon, text]) => [icon, k, text])),
    room = stories.length ? SHORT : LONG,
    short = few(told, room, any),
    sum = k => days.reduce((n, [, v]) => n + (v[k] || 0), 0),
    fresh = days.flatMap(([, v]) => v.wear || []).reverse(),
    /* one of each first */
    wear = [...fresh.filter((x, i) => fresh.findIndex(y => y[0] === x[0]) === i), ...fresh].filter(
      (x, i, a) => a.indexOf(x) === i,
    ),
    often = new Map();
  for (const m of kept) for (const id of m.who) often.set(id, (often.get(id) || 0) + 1);
  const found = told.filter(x => x[0] === 'egg').length;
  return {
    nr: monthsOf(book.moments, dayKey, now).indexOf(month) + 1,
    lead,
    best: others(l, lead, 4),
    stories,
    short,
    rest: told.length - short.length,
    wear: wear.slice(0, LOOKS),
    looks: fresh.length,
    stars: [...often].sort((a, b) => b[1] - a[1]).slice(0, 3),
    sums: {
      together: sum('together'),
      minutes: sum('minutes'),
      /* before they were counted there were only the ones you kept or saw for the first time */
      eggs: Math.max(sum('eggs'), found, kept.filter(m => m.kind === 'egg').length),
      found,
      scenes: sum('scenes'),
      levels: told.filter(x => x[0] === 'star').length,
      pictures: kept.length,
    },
    any,
  };
}
