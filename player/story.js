/* A story in small parts, over a week or so. Each part comes at the end of an easter egg somebody played by himself, never more
   than one on a day, and there is no hurry: whatever day the next one comes, it goes on where it was. What happens in them is in
   storytelling.js, and the pictures are in story-art.js.

   The torn map: five pieces turn up, the fifth makes it whole, and another day they dig where the X is. */
export const STORY = 'map',
  PARTS = 5, // pieces, and after them comes the end
  /* easter eggs that have to be found first, so they are no strangers by then */
  FRIENDS = 5,
  /* so many easter eggs of a day are let go by for somebody who hasn't found a piece yet */
  PATIENCE = 3,
  COINS = 20, // in the chest
  AWARD = 'story-map';

const isId = x => typeof x === 'string' && x.length > 0 && x.length < 60,
  isDay = d => /^\d{4}-\d\d-\d\d$/.test(d),
  part = p => ({ by: p.by, day: p.day, ...(isId(p.egg) && { egg: p.egg }) }),
  ok = p => !!p && isId(p.by) && isDay(p.day);

/* What is saved: { id, parts: [{ by: who found it, day, egg: after which easter egg }], end: the same for the last day,
   seen: how much of it you have looked at in the book, where there is one } */
export function cleanStory(raw) {
  const s = raw && typeof raw === 'object' ? raw : {},
    out = { id: STORY, parts: [] };
  if (s.id !== STORY || !Array.isArray(s.parts)) return out;
  for (const p of s.parts.slice(0, PARTS)) {
    if (!ok(p)) break;
    out.parts.push(part(p));
  }
  if (out.parts.length === PARTS && ok(s.end)) out.end = part(s.end);
  const seen = Math.min(far(out), Math.floor(s.seen));
  if (seen > 0) out.seen = seen;
  return out;
}
/* how many parts have been told, with the end */
export const far = s => s.parts.length + (s.end ? 1 : 0);
/* two windows: the one that knows more of it is further on, and of two the same length the one that was first */
export function mergeStory(a, b) {
  const last = s => (s.end || s.parts.at(-1))?.day || '',
    more = far(a) !== far(b) ? (far(a) > far(b) ? a : b) : last(b) < last(a) ? b : a,
    seen = Math.max(a.seen || 0, b.seen || 0);
  return seen ? { ...more, seen } : more;
}
/* The part that comes next, 1 to PARTS + 1 for the end, or 0 when there is none today. found: how many easter eggs they know */
export function nextPart(s, today, found) {
  if (s.end) return 0;
  const n = s.parts.length;
  if (!n) return found >= FRIENDS ? 1 : 0;
  return s.parts[n - 1].day < today ? n + 1 : 0;
}
export function tell(s, { by, egg, day }) {
  const p = part({ by, egg, day });
  if (s.parts.length < PARTS) s.parts.push(p);
  else s.end ||= p;
}
/* has somebody else to be waited for? passed: how many were let go by today */
export const waitsFor = (s, id, others, passed) =>
  s.parts.length < PARTS &&
  passed < PATIENCE &&
  s.parts.some(p => p.by === id) &&
  others.some(o => !s.parts.some(p => p.by === o));
