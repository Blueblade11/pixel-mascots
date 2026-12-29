/* Clothes people made for the mascots that are there already: a hat, something for the neck, three colours, or a costume of them.

   They come as a .mascot too, a zip with a `clothes.json` in it, so every place that takes a mascot somebody made takes them:
   the shelf (shelf.js) keeps the file, and addons.js puts what is in it on everybody it is for. Everything about the file is
   written down in starter/CLOTHES.md.

     look(raw)       checks what is in a clothes.json: { clothes, problems }
     brings(clothes) the same as something a plugin brings, for store.extend()
     partsOf(clothes) what it has: 'head', 'neck', 'colour'
     wornAs(clothes) { kind, id } under which it hangs in the wardrobe */
import { types } from './format.js';

export const CLOTHES = 'clothes.json';
export const SIZES = { head: [44, 32], neck: [44, 32] };
/* How wide a head is, in pixels, so somebody a piece was never drawn for gets the one of whoever is closest.
   One that isn't here is asked how wide its body is */
export const HEADS = {
  gus: 11,

  noodle: 12,
  rollo: 13,
  dunk: 13,
  bruno: 18,
  mop: 18,
  moby: 21,
  nook: 23,
  lump: 23,
  cobble: 25,
  nimbo: 25,
  brick: 27,
};

const { bad, tip, text, whole, colour, id, list, some, map, object } = types,
  INK = '#17131f',
  KEYS = { check: (k, at, c) => ([...k].length === 1 && !'. '.includes(k) ? k : bad(c, at, 'should be one letter')) };
/* the drawing for one mascot: rows of letters, and which spot sits on it */
const one = object(
  {
    rows: [list(text(SIZES.head[0]), SIZES.head[1], 1), 'The picture: a letter is a pixel, a dot is nothing', true],
    pin: [
      some(2, whole(-20, 60), 'two whole numbers like [8, 11]'),
      'The pixel that sits on top of the head, or at the throat',
      true,
    ],
  },
  'a drawing',
);
/* spaces at the ends of a row mean something, so rows are looked at as they are */
one.fields.rows[0] = {
  ...one.fields.rows[0],
  check: (v, at, c) => {
    if (!Array.isArray(v) || !v.length || v.length > SIZES.head[1])
      return bad(c, at, `should be a list of 1 to ${SIZES.head[1]} rows`);
    const n = v.findIndex(r => typeof r !== 'string' || [...r].length > SIZES.head[0]);
    return n < 0 ? v : bad(c, `${at}[${n}]`, `should be a text of at most ${SIZES.head[0]} letters`);
  },
};
const part = object(
  {
    colours: [map(colour, 64, KEYS), 'A colour for each letter', true],
    fits: [map(one, 40), 'The drawing for each mascot', true],
  },
  'a piece',
);
export const FIELDS = object(
  {
    format: [whole(1, 99), 'The version of this format: 1', true],
    id: [id, 'A name no other clothes have. What people wear is kept under it, so don’t change it later', true],
    name: [text(30), 'What it is called', true],
    about: [text(120), 'One line about it'],
    by: [text(60), 'Who made it'],
    for: [list(id, 40, 1), 'Only for these mascots. Without it: for everybody, those who come later as well'],
    head: [part, 'What is on the head'],
    neck: [part, 'What is round the neck'],
    tones: [some(3, colour, 'three colours, from dark to light'), 'The colours of the body'],
  },
  'clothes',
);
const LONGEST = 24;

export const partsOf = c => [...['head', 'neck'].filter(on => c[on]), ...(c.tones ? ['colour'] : [])];
export const addonOf = x => `made-${x}`;
export const wornAs = c => ({ kind: c.head || c.neck ? 'wear' : 'colours', id: `${addonOf(c.id)}:it` });

const drawn = ({ rows, pin }, key) => {
  const l = rows.map(r => [...r]),
    w = Math.max(...l.map(r => r.length));
  return { w, h: l.length, px: l.flatMap(r => Array.from({ length: w }, (_, i) => key[r[i]] || null)), pin };
};
const light = c => [0.3, 0.59, 0.11].reduce((n, k, i) => n + k * parseInt(c.slice(1 + i * 2, 3 + i * 2), 16), 0);
/* drawn with a line round it. Every mascot puts its own round what it wears, so that would be two */
export const lined = ({ w, h, px }) => {
  const free = (x, y) => x < 0 || y < 0 || x >= w || y >= h || !px[y * w + x],
    rim = px.filter((c, i) => {
      const x = i % w,
        y = Math.floor(i / w);
      return c && (free(x - 1, y) || free(x + 1, y) || free(x, y - 1) || free(x, y + 1));
    });
  return rim.length > 0 && px.filter(Boolean).length > rim.length && rim.filter(c => light(c) < 50).length > rim.length * 0.85;
};
/* with a line of its own, for a mascot somebody made: that one wears a picture as it is */
const outlined = ({ w, h, px, pin }) => {
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? px[y * w + x] : null),
    W = w + 2,
    out = Array.from({ length: W * (h + 2) }, (_, i) => {
      const x = (i % W) - 1,
        y = Math.floor(i / W) - 1;
      return at(x, y) || ((at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)) && INK) || null;
    });
  return { w: W, h: h + 2, px: out, pin: [pin[0] + 1, pin[1] + 1] };
};

export function look(raw) {
  const c = { problems: [] },
    x = FIELDS.check(raw, '', c);
  if (!x) return { clothes: null, problems: c.problems };
  if (x.format > 1) bad(c, 'format', `is ${x.format}, and this version only knows 1. A newer one of the mascots can open it`);
  if (x.id?.length > LONGEST) bad(c, 'id', `has ${x.id.length} letters, ${LONGEST} is the most`);
  if (!partsOf(x).length && !['head', 'neck', 'tones'].some(k => k in (raw || {})))
    bad(c, '', 'holds nothing to wear. It needs `head`, `neck` or `tones`');
  for (const on of ['head', 'neck']) {
    const p = x[on];
    if (!p?.fits || !p.colours) continue;
    const l = Object.entries(p.fits).filter(([, d]) => d.rows && d.pin);
    if (!Object.keys(p.fits).length) bad(c, `${on}.fits`, 'is empty: draw it for one mascot at least');
    let twice = 0;
    for (const [who, d] of l) {
      const none = [...new Set(d.rows.join(''))].find(k => k !== '.' && k !== ' ' && !p.colours[k]),
        pic = drawn(d, p.colours);
      if (none) bad(c, `${on}.colours`, `has no colour for "${none}"`);
      else if (!pic.px.some(Boolean)) bad(c, `${on}.fits.${who}`, 'is empty: nothing is drawn there');
      else if (lined(pic)) twice++;
    }
    if (twice) tip(c, on, 'has a dark line round it. The mascots draw their own, so leave it out or it is there twice');
  }
  return { clothes: c.problems.some(p => p.level === 'error') ? null : x, problems: c.problems };
}

/* whose drawing somebody wears: his own, or that of whoever has the closest head */
const wide = pack => HEADS[pack.id] || pack.body?.w || 20;
export const closestTo = (pack, fits) =>
  Object.hasOwn(fits, pack.id)
    ? pack.id
    : Object.keys(fits).sort((a, b) => Math.abs((HEADS[a] || 20) - wide(pack)) - Math.abs((HEADS[b] || 20) - wide(pack)))[0];

export function brings(c) {
  const piece = on => {
    const all = Object.fromEntries(Object.entries(c[on].fits).map(([who, d]) => [who, drawn(d, c[on].colours)]));
    /* the pictures of a piece, by who they are for */
    return pack => {
      const p = all[closestTo(pack, all)],
        { pin, ...pic } = pack.custom ? outlined(p) : p;
      return { pic, pin };
    };
  };
  const goods = { id: 'it', name: c.name, ...(c.for && { for: c.for }) },
    on = ['head', 'neck'].filter(k => c[k]);
  return {
    id: addonOf(c.id),
    name: c.by || c.name,
    made: { id: c.id, by: c.by || '', about: c.about || '' },
    outfits: on.length
      ? [
          {
            ...goods,
            on: on.length > 1 || c.tones ? 'full' : on[0],
            ...Object.fromEntries(on.map(k => [k, piece(k)])),
            tones: c.tones,
          },
        ]
      : [],
    colours: on.length ? [] : [{ ...goods, tones: c.tones }],
  };
}
