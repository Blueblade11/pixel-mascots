/* The pinboard in the journal: a photo of everybody who is here, and a string from pin to pin where two of them are friends, or
   don't talk to each other. boardOf says what hangs there and why, and drawBoard draws it, the same picture in every place. */
import { FRIENDS, SORE, TRIES, bestOf, bondOf, feudOf, pair, tieOf } from './ties.js';
import { tidy } from './tidy.js';

/* everything in drawn pixels. A photo with its white edge, and from one to the next */
export const PHOTO = { w: 58, h: 62, x: 66, y: 74, gap: 5, across: 3 };
export const STRING = {
  best: ['#ffd45e', '#e0a52e'],
  friends: ['#7fd46a', '#4fa342'],
  rivals: ['#f0506a', '#c02f4d'],
};
const PIC = { x: 3, y: 4, w: 52, h: 44 },
  LINE = '#241c30',
  CORK = ['#c9965b', '#c08c52', '#d3a269', '#b7834b'];
/* how two of them get along, in one word: 'best', 'friends', 'rivals', or '' */
export const knotOf = (save, a, b) => {
  const k = pair(a, b);
  if (feudOf(save, k)) return 'rivals';
  if (bestOf(save, a) === b) return 'best';
  return bondOf(save, k) >= FRIENDS ? 'friends' : '';
};
/* Why, in words, the newest first. t: the words, name: what somebody is called, lang and today for the day */
const dayIn = (day, today, lang) => {
  const n = Math.round((Date.parse(day) - Date.parse(today)) / 864e5),
    d = new Date(`${day}T12:00`),
    word =
      n > -2 && n < 1
        ? new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(n, 'day')
        : n > -7 && n < 1
          ? d.toLocaleDateString(lang, { weekday: 'long' })
          : d.toLocaleDateString(lang, { day: 'numeric', month: 'long' });
  return word[0].toLocaleUpperCase(lang) + word.slice(1);
};
export function whyOf(save, a, b, { t, name, today, lang = 'en', most = 2 }) {
  const k = pair(a, b),
    tie = tieOf(save, k),
    f = feudOf(save, k),
    region = lang === 'en' ? 'en-GB' : lang,
    /* what was not so nice says why they don't talk to each other, and the rest why they do */
    lines = (tie?.l || [])
      .filter(m => SORE.includes(m[0]) === !!f)
      .reverse()
      .slice(0, most)
      .map(([kind, who, day]) => {
        const v = { who: name(who), other: name(who === a ? b : a) };
        return `${t(`did_${kind}`, v)} ${dayIn(day, today, region)}.`;
      });
  if (!lines.length && knotOf(save, a, b)) lines.push(t('did_born'));
  if (f?.by)
    lines.push(f.tries ? t('sorryOf', { name: name(f.by), n: f.tries, all: TRIES }) : t('sorryNone', { name: name(f.by) }));
  return lines;
}
/* Everybody hangs where the strings are short, so they cross each other as little as they can. The same every time */
const spot = (i, n) => {
  const row = Math.floor(i / PHOTO.across),
    left = n - row * PHOTO.across, // the last row stands in the middle
    off = left < PHOTO.across ? ((PHOTO.across - left) * PHOTO.x) / 2 : 0;
  return [
    PHOTO.gap + off + (i % PHOTO.across) * PHOTO.x + [0, 1, -1, 2][(i * 7) % 4],
    PHOTO.gap + 3 + row * PHOTO.y + [0, 3, 1, -2, 2][(i * 3) % 5],
  ];
};
function hang(ids, strings) {
  const l = [...ids],
    at = (id, w) => spot(w.indexOf(id), w.length),
    cost = w =>
      strings.reduce((n, s) => {
        const [a, b] = [at(s.a, w), at(s.b, w)];
        return n + Math.hypot(a[0] - b[0], (a[1] - b[1]) * 1.5) ** 1.5;
      }, 0);
  for (let better = true, round = 0; better && round < 12; round++) {
    better = false;
    for (let i = 0; i < l.length; i++)
      for (let j = i + 1; j < l.length; j++) {
        const was = cost(l);
        [l[i], l[j]] = [l[j], l[i]];
        if (cost(l) < was - 0.01) better = true;
        else [l[i], l[j]] = [l[j], l[i]];
      }
  }
  return l;
}
/* { w, h, photos: [{ id, x, y }], strings: [{ a, b, tie }] } */
export function boardOf(save, ids) {
  const strings = [];
  ids.forEach((a, i) =>
    ids.slice(i + 1).forEach(b => {
      const tie = knotOf(save, a, b);
      if (tie) strings.push({ a, b, tie });
    }),
  );
  return { ...sizeOf(ids.length), photos: photosOf(hang(ids, strings)), strings };
}
const sizeOf = n => ({
  w: 2 * PHOTO.gap + PHOTO.across * PHOTO.x - (PHOTO.x - PHOTO.w),
  h: 2 * PHOTO.gap + 5 + Math.ceil(n / PHOTO.across) * PHOTO.y - (PHOTO.y - PHOTO.h),
});
const photosOf = l => l.map((id, i) => ({ id, x: spot(i, l.length)[0], y: spot(i, l.length)[1] }));
/* The whole board as a word, for places that ask for their pictures by name. cards: { id: [wear, colour, what it is called] }.
   Whose strings are the ones to look at comes last, so it can be put behind it later */
export const boardName = (board, cards) =>
  [
    board.photos.map(p => p.id).join(','),
    board.strings.map(s => [s.a, s.b, s.tie].join('~')).join(','),
    board.photos.map(p => cards[p.id].map(encodeURIComponent).join('/')).join(','),
    '',
  ].join(';');
const listed = text => text.split(',').filter(Boolean);
/* dotsOf(text): the letters for the names, { wide, dots: [[x, y]] } */
export function drawNamed(packs, name, dotsOf) {
  const [ids, strings, cards, chosen] = name.split(';'),
    l = listed(ids),
    of = Object.fromEntries(listed(cards).map((c, i) => [l[i], c.split('/').map(decodeURIComponent)]));
  return drawBoard(
    packs,
    {
      ...sizeOf(l.length),
      photos: photosOf(l),
      strings: listed(strings)
        .map(s => s.split('~'))
        .map(([a, b, tie]) => ({ a, b, tie })),
    },
    pack => pack.dress(of[pack.id][0], of[pack.id][1] || undefined),
    chosen,
    id => dotsOf(of[id][2]),
  );
}

/* the middle of somebody, as large as a photo. A tall hat rather than the feet */
const portrait = (pack, dress) => {
  const px = tidy(pack, pack.draw(pack.states.idle[0], 0, dress)),
    { W, H, feet, body } = pack;
  let top = H,
    l = W,
    r = 0;
  for (let i = 0; i < px.length; i++) {
    if (!px[i]) continue;
    const x = i % W;
    top = Math.min(top, Math.floor(i / W));
    l = Math.min(l, x);
    r = Math.max(r, x);
  }
  const k = Math.max(1, Math.ceil(Math.max(body.w, body.h) / 54)), // somebody's own may be a giant
    wide = r - l + 1,
    x0 = Math.round((wide <= PIC.w * k * 1.25 ? (l + r + 1) / 2 : feet.x) - (PIC.w * k) / 2),
    y0 = Math.min(feet.y + 4 * k - PIC.h * k, Math.max(0, top - 3 * k));
  return (x, y) => {
    const X = x0 + x * k,
      Y = y0 + y * k;
    return X >= 0 && X < W && Y >= 0 && Y < H ? px[Y * W + X] : null;
  };
};
/* dressOf(pack): what somebody wears on the photo. chosen: whose strings are the ones to look at. wordOf(id): its name in dots,
   where nothing else can write it there */
export function drawBoard(packs, board, dressOf, chosen = '', wordOf = null) {
  const { w, h } = board,
    px = new Array(w * h),
    dot = (x, y, c) => {
      x = Math.round(x);
      y = Math.round(y);
      if (c && x >= 0 && x < w && y >= 0 && y < h) px[y * w + x] = c;
    },
    box = (x, y, a, b, c) => {
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) dot(x + i, y + j, c);
    };
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const n = (((x >> 1) * 73856093) ^ (y * 19349663)) >>> 0;
      px[y * w + x] = CORK[n % 23 === 0 ? 1 : n % 31 === 0 ? 2 : n % 47 === 0 ? 3 : 0];
    }
  for (const { id, x, y } of board.photos) {
    const pack = packs.find(p => p.id === id),
      at = pack && portrait(pack, dressOf(pack));
    box(x + 1, y + 2, PHOTO.w, PHOTO.h, '#96683a');
    box(x, y, PHOTO.w, PHOTO.h, id === chosen ? '#fff0b8' : '#fffdf5');
    box(x, y + PHOTO.h - 1, PHOTO.w, 1, '#d8d2c4');
    for (let j = 0; j < PIC.h; j++)
      for (let i = 0; i < PIC.w; i++)
        dot(x + PIC.x + i, y + PIC.y + j, at?.(i, j) || (j > PIC.h - 7 ? '#8391bd' : j > PIC.h - 8 ? '#93a1cb' : '#a7b4da'));
    const word = wordOf?.(id),
      x0 = word && x + Math.max(3, Math.round((PHOTO.w + 1 - word.wide) / 2));
    for (const [i, j] of word?.dots || []) if (x0 + i < x + PHOTO.w - 2) dot(x0 + i, y + PHOTO.h - 4 + j, LINE);
  }
  /* on top of a photo, or at its lower edge when the other one hangs further down, so no string goes over a face */
  const pins = new Map(),
    photo = id => board.photos.find(q => q.id === id),
    pin = (id, to = id) => {
      const [p, q] = [photo(id), photo(to)],
        at = [p.x + PHOTO.w / 2, q.y - p.y > PHOTO.h / 2 ? p.y + PHOTO.h : p.y + 1];
      pins.set(at.join(), at);
      return at;
    };
  for (const { id } of board.photos) pin(id);
  const ours = s => !chosen || s.a === chosen || s.b === chosen;
  /* those of the others hang behind, thin */
  for (const s of [...board.strings].sort((a, b) => ours(a) - ours(b))) {
    const [a, b] = [pin(s.a, s.b), pin(s.b, s.a)],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.ceil(long * 3),
      [light, dark] = STRING[s.tie],
      path = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      let x = a[0] + (b[0] - a[0]) * t,
        y = a[1] + (b[1] - a[1]) * t;
      if (s.tie === 'rivals') {
        /* it is stretched, and it has teeth */
        const teeth = Math.round(long / 9) * 2,
          v = t * teeth,
          z = i && i < n ? (Math.floor(v) % 2 ? 1 - (v % 1) : v % 1) * 7 - 3.5 : 0;
        x += (-(b[1] - a[1]) / long) * z;
        y += ((b[0] - a[0]) / long) * z;
      } else y += 4 * t * (1 - t) * Math.min(11, 4 + long / 14);
      path.push([x, y]);
    }
    if (!ours(s)) {
      for (const [x, y] of path) dot(x, y, dark);
      continue;
    }
    for (const [x, y] of path) for (const [i, j] of [[-1, 0], [2, 0], [0, -1], [0, 2], [1, 2], [1, -1], [-1, 1], [2, 1]]) dot(x + i, y + j, LINE); // prettier-ignore
    for (const [x, y] of path) for (const [i, j] of [[0, 1], [1, 1]]) dot(x + i, y + j, dark); // prettier-ignore
    for (const [x, y] of path) for (const i of [0, 1]) dot(x + i, y, light);
  }
  for (const [x, y] of pins.values())
    for (let j = -3; j < 4; j++)
      for (let i = -3; i < 4; i++) {
        const r = Math.hypot(i, j);
        if (r < 3.2) dot(x + i, y + j, r > 2.3 ? LINE : i < 0 && j < 0 && r > 1 ? '#ffb3bd' : '#e23b52');
      }
  return { w, h, px };
}
