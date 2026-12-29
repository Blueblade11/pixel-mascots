/* How two of them get along, and why. The rules, without a page: who becomes friends, who falls out, and what they remember.

   A number for each pair, from rivals to friends (`save.bonds`), and beside it what it comes from (`save.ties`):
     { l: [[kind, who, day]] the last things that happened, the newest at the end,
       up: day, got: n   what brought them closer that day already,
       down: day         the last day one of them minded something,
       f: { by, day, tries, last } they have fallen out: who did it ('' for no one in particular), since when, how often he
          has said sorry, and on which day last }

   One evening makes nobody a friend. A pair gets only so much closer in a day, everybody has room for a few real friends,
   and only two pairs at a time don't talk to each other. It all ends well, by itself after a while. */
export const BOND = 12,
  FRIENDS = 5,
  RIVALS = -5,
  BEST = 10, // from here on they can be best friends
  KEEPS = 3, // nice things a pair remembers, and as many of the others
  ROOM = 3, // real friends one of them has
  SMALL = 2, // as far as small things go
  DAILY = [2, 1], // how much closer in a day: until they are friends, and after
  FEUDS = 2, // pairs that have fallen out, at the same time
  COOLS = 7, // days until they have had enough of it
  FORGETS = 10, // and until it is over whatever happens
  RESTS = 5, // days after they made up in which these two don't fall out again
  TRIES = 3; // times somebody has to say sorry
export const pair = (a, b) => [a, b].sort().join('|');
/* those who already had something to settle before they met you */
export const BORN = {
  'brick|nimbo': -6,
  'brick|nook': 4,
  'nimbo|nook': 2,
  'dunk|gus': -3,
  'mop|nook': 4,
  'bruno|lump': 3,
  'nook|noodle': 5,
};
/* what they remember of each other */
export const KINDS_OF_MEMORY = ['play', 'cosy', 'share', 'music', 'help', 'trick', 'rob', 'stage', 'sorry', 'over'];
const DAY = 864e5,
  isDay = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d),
  isId = x => typeof x === 'string' && /^[a-z][\w-]{0,40}$/i.test(x),
  clamp = (n, a, b) => Math.max(a, Math.min(b, n)),
  whole = (n, most) => (Number.isFinite(n) ? clamp(Math.floor(n), 0, most) : 0),
  since = (day, today) => Math.round((Date.parse(today) - Date.parse(day)) / DAY),
  plain = raw => (raw && typeof raw === 'object' ? raw : {});

export const bondOf = (save, k) => save.bonds[k] ?? BORN[k] ?? 0;
export const tieOf = (save, k) => save.ties?.[k];
export const feudOf = (save, k) =>
  bondOf(save, k) <= RIVALS ? tieOf(save, k)?.f || { by: '', day: '', tries: 0, last: '' } : null;
const has = (k, id) => k.split('|').includes(id),
  all = save => [...new Set([...Object.keys(save.bonds), ...Object.keys(BORN)])];
/* the friends of one of them, the closest first */
export const friendsOf = (save, id) =>
  all(save)
    .filter(k => has(k, id) && bondOf(save, k) >= FRIENDS)
    .sort((a, b) => bondOf(save, b) - bondOf(save, a) || (a < b ? -1 : 1))
    .map(k => k.split('|').find(x => x !== id));
/* its best friend, or '': the closest one, for both of them */
export const bestOf = (save, id) => {
  const [q] = friendsOf(save, id);
  return q && bondOf(save, pair(id, q)) >= BEST && friendsOf(save, q)[0] === id ? q : '';
};
/* only those who live here count: whoever moved out keeps nobody from falling out */
export const feuds = (save, here) =>
  all(save).filter(k => bondOf(save, k) <= RIVALS && (!here || k.split('|').every(id => here.includes(id))));

/* ---- what is saved ---- */
export const cleanBonds = raw => {
  const out = {};
  for (const [k, n] of Object.entries(plain(raw)).slice(0, 1000)) {
    const [a, b] = k.split('|');
    if (b && isId(a) && isId(b) && a !== b && pair(a, b) === k && Number.isFinite(n) && n)
      out[k] = clamp(Math.round(n), -BOND, BOND);
  }
  return out;
};
export const cleanTies = raw => {
  const out = {};
  for (const [k, x] of Object.entries(plain(raw)).slice(0, 1000)) {
    const [a, b] = k.split('|'),
      t = plain(x),
      f = t.f && plain(t.f);
    if (!isId(a) || !isId(b) || a === b || pair(a, b) !== k) continue;
    const y = {
      l: kept(
        (Array.isArray(t.l) ? t.l : [])
          .filter(m => Array.isArray(m) && KINDS_OF_MEMORY.includes(m[0]) && [a, b].includes(m[1]) && isDay(m[2]))
          .map(m => m.slice(0, 3)),
      ),
    };
    if (isDay(t.up)) Object.assign(y, { up: t.up, got: whole(t.got, 9) });
    if (isDay(t.down)) y.down = t.down;
    if (f && isDay(f.day))
      y.f = {
        by: [a, b].includes(f.by) ? f.by : '',
        day: f.day,
        tries: whole(f.tries, TRIES),
        last: isDay(f.last) ? f.last : '',
      };
    out[k] = y;
  }
  return out;
};
/* From before they remembered anything, when after one day nearly all of them were friends: everybody keeps the closest ones */
export function sortOut(bonds) {
  const n = {},
    out = {};
  for (const [k, v] of Object.entries(bonds).sort((a, b) => b[1] - a[1])) {
    const l = k.split('|');
    out[k] = v;
    if (v < FRIENDS) continue;
    out[k] = l.some(id => (n[id] || 0) >= ROOM) ? FRIENDS - 1 : FRIENDS;
    if (out[k] === FRIENDS) for (const id of l) n[id] = (n[id] || 0) + 1;
  }
  return out;
}

/* ---- what happens ---- */
const entry = (save, k) => ((save.ties ||= {})[k] ||= { l: [] });
const set = (save, k, n) => {
  /* nothing saved means how they were born, so those two never stop at zero */
  const is = clamp(n, -BOND, BOND) || (k in BORN ? 1 : 0);
  if (is) save.bonds[k] = is;
  else delete save.bonds[k];
};
/* what they hold against each other */
export const SORE = ['trick', 'rob', 'stage'];
const kept = l => {
  const sore = m => SORE.includes(m[0]),
    [nice, bad] = [l.filter(m => !sore(m)).slice(-KEEPS), l.filter(sore).slice(-KEEPS)];
  return l.filter(m => nice.includes(m) || bad.includes(m));
};
/* They remember it. Of the same kind of thing only the last one, so an ordinary week doesn't push out what mattered */
export function remember(save, k, kind, who, today) {
  const t = entry(save, k);
  t.l = kept([...t.l.filter(m => m[0] !== kind || m[1] !== who), [kind, who, today]]);
}
/* Something nice (n more than 0) or not so nice happened. who: whose idea it was.
   What comes of it: 'friends' or 'best' when they are that from now on, 'feud' when it was too much, or ''.
   temper: whether this is the kind of thing somebody can fall out over, and how the dice fell. small: nothing to remember, and it
   makes nobody more than somebody you get on with. sorry: whoever it was can say sorry for it */
export function happen(save, k, n, { kind, who, today, here, temper = false, small = false, sorry = false }) {
  if (!n) return '';
  const was = bondOf(save, k),
    ids = k.split('|');
  if (was <= RIVALS) return ''; // nothing small makes this better, or worse
  if (small && was >= SMALL) return '';
  const t = entry(save, k),
    pals = ids.map(id => friendsOf(save, id).length);
  if (kind) remember(save, k, kind, who, today);
  if (n < 0) {
    if (temper && canFallOut(save, k, today, here, sorry ? FEUDS : FEUDS - 1)) {
      fallOut(save, k, who, today);
      return 'feud';
    }
    if (t.down === today) return '';
    t.down = today;
    set(save, k, Math.max(RIVALS + 1, was - 1));
    return '';
  }
  const got = t.up === today ? t.got || 0 : 0,
    most = DAILY[was >= FRIENDS ? 1 : 0];
  let is = Math.min(was + clamp(most - got, 0, n), BOND);
  /* nobody has a hundred friends */
  if (is >= FRIENDS && was < FRIENDS && pals.some(m => m >= ROOM)) is = Math.max(was, FRIENDS - 1);
  if (was < FRIENDS) is = Math.min(is, FRIENDS); // first friends, and then the rest
  Object.assign(t, { up: today, got: got + is - was });
  const before = bestOf(save, ids[0]) === ids[1];
  set(save, k, is);
  if (is >= FRIENDS && was < FRIENDS) return 'friends';
  return !before && bestOf(save, ids[0]) === ids[1] ? 'best' : '';
}
/* Not friends, not one pair too many (the last place is for whoever can say sorry for it), one a day, and not right after they made up */
const canFallOut = (save, k, today, here, most) => {
  const l = feuds(save, here),
    made = tieOf(save, k)?.l.find(m => m[0] === 'sorry' || m[0] === 'over');
  return (
    bondOf(save, k) < FRIENDS &&
    l.length < most &&
    !l.some(x => tieOf(save, x)?.f?.day === today && tieOf(save, x).f.by) &&
    !(made && since(made[2], today) < RESTS)
  );
};
export function fallOut(save, k, by, today) {
  set(save, k, RIVALS - 1);
  entry(save, k).f = { by, day: today, tries: 0, last: '' };
}
/* Is it time to say sorry again? Once a day, and not on the day it happened. Gives which try it would be, or 0 */
export function tryAt(save, a, b, today) {
  const f = feudOf(save, pair(a, b));
  return f && f.by === a && f.day !== today && f.last !== today && f.tries < TRIES ? f.tries + 1 : 0;
}
/* He has said it. true: forgiven */
export function tried(save, a, b, today) {
  const f = tieOf(save, pair(a, b))?.f;
  if (!f) return false;
  f.last = today;
  if (++f.tries < TRIES) return false;
  makeUp(save, pair(a, b), 'sorry', a, today);
  return true;
}
/* Whether they have had enough of not talking to each other */
export const cooled = (save, k, today) => {
  const f = feudOf(save, k);
  return !!f && isDay(f.day) && since(f.day, today) >= COOLS;
};
export function makeUp(save, k, kind, who, today) {
  delete entry(save, k).f;
  set(save, k, 1);
  remember(save, k, kind, who, today);
}
/* Once a day: what was never going to be settled is forgotten. Those who came here with something to settle begin to count now.
   A clock that was wrong doesn't hold anybody to it */
export function newDay(save, today) {
  let any = false;
  for (const k of feuds(save)) {
    const f = tieOf(save, k)?.f;
    if (!f) entry(save, k).f = { by: '', day: today, tries: 0, last: '' };
    else if (since(f.day, today) >= FORGETS) makeUp(save, k, 'over', k.split('|')[0], today);
    else if (f.day > today) f.day = today;
    else continue;
    any = true;
  }
  return any;
}
