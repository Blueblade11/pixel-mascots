/* Where the mascots can stand in the terminal. OpenCode doesn't say where its things are, but what it draws is a tree of
   boxes that know their place, and something of ours stands in it (terminal.js). Everything here is in cells. */

const solid = b => {
  const c = b.backgroundColor?.toInts?.();
  return !!c && c[3] > 250;
};
/* opaque surface colour in ABGR ints, as a picture backdrop expects; null when there is none of its own (#14) */
export const surface = b => {
  const c = b?.backgroundColor?.toInts?.();
  if (!c || c.length < 3 || (c[3] ?? 255) <= 250) return null;
  const [r, g, blue, a = 255] = c;
  return (((a << 24) | (blue << 16) | (g << 8) | r) >>> 0);
};
/* the first box in it that has a colour of its own: a message of yours, or what a tool shows */
const card = (b, deep = 3) => {
  if (b.visible === false) return null;
  if (solid(b)) return b;
  if (deep) for (const c of b.getChildren?.() || []) return card(c, deep - 1);
  return null;
};

/* the part of the screen they live on: everything under the tabs. null when it cannot be found, for then they
   paint nowhere: at the wrong place they would paint over what OpenCode draws there (#137). free: so many rows at
   the bottom of the screen are left out, so no picture lies on the lowest row (#184) */
export function pageOf(host, w, h, free = 0) {
  const low = h - free;
  for (let b = host.parent; b; b = b.parent)
    if (b.x === 0 && b.width === w && b.height >= h - 3) {
      const y = Math.max(0, b.y);
      return { x: 0, y, w, h: Math.min(b.y + b.height, low) - y };
    }
  /* nothing full-width matched. The screen's own box can be laid out at another size than the renderer says — a
     resize OpenCode did not hear of, or a column off over ConPTY — and with the sidebar open no inner box is
     full-width either. So take the top of the chain: when it still holds the host and is close to the screen, the
     page is what lies under its first rows, the tabs, as the match above would have given. Elsewhere, nowhere. */
  let root = host.parent;
  if (!root) return null;
  for (let b = root.parent; b; b = b.parent) root = b;
  if (root.x !== 0 || root.y !== 0 || Math.abs(root.width - w) > 3 || Math.abs(root.height - h) > 4) return null;
  const [hx, hy, hw] = [host.x, host.y, host.width || 1];
  if (!Number.isFinite(hx + hy + hw) || hx < root.x || hy < root.y || hx + hw > root.width || hy >= root.y + root.height)
    return null;
  /* the tabs are the first rows of the screen: the page starts under the highest box that begins below a box at the
     very top. None found, nothing lies above them and the page starts at the top */
  let top = 0;
  for (let b = host.parent; b; b = b.parent) if (b.y > 0 && b.y <= 6 && b.parent.y === 0 && (!top || b.y < top)) top = b.y;
  const rest = Math.min(root.height - top, low - top);
  return rest > 0 ? { x: 0, y: top, w, h: rest } : null;
}
/* The list of messages that belongs to the message box our host stands on: { list, cards } */
export function messagesOf(host) {
  const find = (b, deep) => {
    if (b === host || b.visible === false) return null;
    const l = b.getChildren?.() || [];
    if (l.some(c => /^msg_/.test(c.id))) return b;
    for (const c of deep ? l : []) {
      const it = find(c, deep - 1);
      if (it) return it;
    }
    return null;
  };
  for (let b = host.parent, n = 0; b && n < 8; b = b.parent, n++) {
    const inner = find(b, 4);
    if (!inner) continue;
    /* what scrolls is the box around the long one */
    let list = inner;
    while (list.parent && list.parent !== b && list.parent.height !== list.height && list.overflow !== 'hidden')
      list = list.parent;
    return {
      list,
      cards: inner
        .getChildren()
        .map(c => /^msg_/.test(c.id) && card(c))
        .filter(Boolean),
    };
  }
  return { list: null, cards: [] };
}
/* the sidebar around something in it */
export function sidebarOf(host) {
  for (let b = host.parent, n = 0; b && n < 8; b = b.parent, n++) if (solid(b) && b.height > 8) return b;
  return null;
}

/* where what comes after our host begins. There is a row between them, and nobody stands on air */
export function under(host) {
  let own = host;
  while (own.parent && own.parent.height === 0) own = own.parent;
  const l = own.parent?.getChildren?.() || [];
  const next = l.slice(l.indexOf(own) + 1).find(b => b.visible !== false && b.height > 0);
  return next ? next.y : host.y;
}

/* What the player asks its places for: elements that say where they are. rect() gives { x, y, w, h } in cells, or null while
   there is nothing. size: how many pixels a cell has, edge: so many cells at the edges of the page nobody stands on, or a
   tail would end there */
export function createGround({ size, page, edge = 0 }) {
  const kept = new WeakMap();
  const element = rect => ({
    get pad() {
      const r = rect(),
        p = page();
      return r && [r.x - p.x, p.x + p.w - r.x - r.w].map(free => Math.max(0, edge - free) * size()[0]);
    },
    get isConnected() {
      return !!rect();
    },
    contains: () => false,
    getBoundingClientRect() {
      const [cw, ch] = size(),
        r = rect(),
        p = page(),
        [left, top] = [(r.x - p.x) * cw, (r.y - p.y) * ch];
      return { left, top, right: left + r.w * cw, bottom: top + r.h * ch, width: r.w * cw, height: r.h * ch };
    },
  });
  return {
    element,
    /* always the same one for the same box, so they know it again when it moved */
    of(b) {
      if (!kept.has(b))
        kept.set(
          b,
          element(() => (b.isDestroyed ? null : { x: b.x, y: b.y, w: b.width, h: b.height })),
        );
      return kept.get(b);
    },
  };
}

/* How deep the ground is, in cells, from left to right: { x, y, w } each. That is the message box, the last lines of the
   sidebar, and beside a box that isn't as wide as the screen the bottom of it. least: nobody fits on less */
export function depths(page, box, foot, least) {
  const end = foot ? foot.x : page.x + page.w,
    low = page.y + page.h,
    [a, b] = [box.x - page.x < least ? page.x : box.x, end - box.x - box.w < least ? end : box.x + box.w];
  return [
    { x: page.x, y: low, w: a - page.x },
    { x: a, y: box.y, w: b - a },
    { x: b, y: low, w: end - b },
    ...(foot ? [{ x: end, y: Math.min(foot.y, low), w: page.x + page.w - end }] : []),
  ].filter(q => q.w > 0);
}

/* The drawn pixels in a cell, across and down, for each size in blocks: tiny is smaller than small, large larger (#4).
   Everything else — small, and any size unitOf does not know — keeps small's grain. */
export const blockGrain = size => (size === 'large' ? [1, 2] : size === 'tiny' ? [3, 6] : [2, 4]);

/* The strip of the page where they belong, in rows from its top (and a column for the sidebar). Their ground is the top
   of the message box: nothing is painted over the box, the status bar or the footer, and only so much above the ground as
   one of them is tall, so a tall snail with its parcel does not cover the newest messages. null when there is no box to
   stand on, so they neither paint nor fall anywhere (#137). head: how many drawn pixels tall one of them is.
   They stand with their feet on the ground row, the band's last one, so the rows above it — rows − 1 of them — hold the
   whole head: one row more than head/ch, or the top is cut and, dragged up, a mascot vanishes (#5) */
export function bandOf(page, place, [cw, ch] = [2, 4], head = 54, wall = 0) {
  if (!page || !place || place.w <= 10) return null;
  const ground = place.y - page.y,
    bottom = Math.max(1, page.h - 1),
    low = Math.min(bottom, Math.max(0, ground + 1)),
    rows = Math.ceil(head / ch) + 1;
  return {
    top: Math.max(0, low - rows),
    low,
    bottom,
    wall: wall > page.x ? (wall - page.x) * cw : 0,
  };
}

/* One key for everything that moves the band or the scene: beat() builds the sheet anew when it changes, and
   draw() and cut() read the band it was built for. What is left out of it leaves the sheet built against
   geometry that moved on — the box's own width and height, as they change when it is hovered or dragged, and
   what the messages and the sidebar have scrolled to — and the draws disagree with it and flicker (#6). The
   band itself speaks for the sidebar's column and the box's place; these are the rest. visual: what is drawn
   behind the band, as visualSig() reads it — a hover that only changes a highlight moves nothing else, and
   left out it leaves the stale pieces stamped over the new highlight (#8). */
export function bandKey({ sign, page, place, look, covered, cells, band, scrollTop, side, visual = '', theme = '' }) {
  return `${sign} ${Object.values(page)} ${place.x} ${place.y} ${place.w} ${place.h} ${look} ${covered} ${cells} ${band.top} ${band.low} ${band.bottom} ${band.wall} ${scrollTop} ${side?.y} ${side?.scrollTop} ${visual} ${theme}`;
}

/* the key pixels.under() keeps its glyph-fg decisions by (#8): what lies under the mascots — the messages scrolled,
   the sidebar moved, a window opened over all of it — and the visual signature of the band, so a recut after a
   highlight changed does not reuse what the old colours had there */
export function underKey({ page, place, scrollTop, covered, side, visual = '', theme = '' }) {
  return `${page.w} ${page.y} ${place.y} ${scrollTop} ${covered} ${side?.y} ${side?.scrollTop} ${visual} ${theme}`;
}

/* from here on a character on the screen is not a letter but a piece of a picture (pixels.js) — ours, not something
   OpenCode drew, so its colours and letters are left out of the signature */
const PICTURE = 0x40000000,
  STRIDE = 8; // columns between two sampled cells: a fixed set of spots, not the whole band (#8)

/* A cheap fingerprint of what is drawn behind the band — the colours and letters OpenCode has in the buffer there —
   for the invalidation key (#8). A hover that changes only a highlight (composer, message row, a mascot's grip) moves
   nothing the geometry key sees, so without this the sheet stays built against the old colours and its baked pieces
   are stamped over the new highlight. Every row of the painted band is read, since a highlight may be one row high,
   but only every STRIDE-th column and the last of each region. Our own picture cells are ignored entirely (#10):
   OpenCode's, but its letter is ours: that cell contributes its colour only. buf: OpenCode's render buffer
   ({ width, char, bg, fg }); page, band, top and wall in cells, wall the sidebar's first column (0 when none).
   '' when there is nothing to read */
export function visualSig(buf, page, band, top, wall = 0) {
  if (!buf || !buf.width || !page || !band) return '';
  const width = buf.width,
    cells = Math.min(buf.char?.length ?? 0, (buf.bg?.length ?? 0) >> 2),
    end = page.x + page.w,
    first = Math.max(0, top);
  let sum = 2166136261;
  const mix = v => (sum = Math.imul(sum ^ (v >>> 0), 16777619));
  const columns = (x0, x1) => {
    const out = [];
    for (let x = x0; x < x1; x += STRIDE) out.push(x);
    if (x1 > x0 && out[out.length - 1] !== x1 - 1) out.push(x1 - 1);
    return out;
  };
  const part = (x0, x1, y1) => {
    x0 = Math.max(page.x, x0);
    x1 = Math.max(x0, Math.min(end, x1));
    if (x1 <= x0) return;
    const cols = columns(x0, x1);
    for (let y = first; y < y1; y++) {
      const row = (page.y + y) * width;
      if (row < 0 || row >= cells) continue;
      for (const x of cols) {
        const n = row + x;
        if (n < 0 || n >= cells) continue;
        const c = buf.char?.[n] ?? 0,
          picture = c >= PICTURE;
        /* own picture cells are ignored entirely: their char, fg AND bg must not
           feed back into the signature, or mascot coverage/animation flips it (#10) */
        if (picture) continue;
        mix(c);
        for (let k = 0; k < 4; k++) {
          mix(buf.bg?.[n * 4 + k] ?? 0);
          mix(buf.fg?.[n * 4 + k] ?? 0);
        }
      }
    }
  };
  /* the main band from the page's left to the sidebar's wall (or its end), and the sidebar's taller rows past the wall */
  part(page.x, wall > 0 ? wall : end, band.low);
  if (wall > 0) part(wall, end, band.bottom);
  return (sum >>> 0).toString(36);
}

/* The top row the drawing reaches (#7, #9). The band's own top, or - while somebody holds a mascot, or it is
   airborne on its own (jump/leap/flap/fall/throw) - the row it reaches, whichever is higher, so it renders
   whole above the band instead of being clipped away. tops: the drawn tops of the mascots, in pixels of the
   page; ch: drawn pixels in a row. None above the band leaves the band alone: grounded pets stay inside it,
   and the newest messages stay uncovered (#137). A top above the page is the page's edge, row 0. */
export function dragTop(band, ch, tops = []) {
  if (!tops.length) return band.top;
  return Math.min(band.top, ...tops.map(y => Math.max(0, Math.floor(y / ch))));
}

/* the drawn tops of every mascot, so a grounded one standing above the band is painted too (#25) */
export function petTops(pets, px = p => p.canvas.getBoundingClientRect().top) {
  return (pets || []).map(px);
}

/* The clean background snapshot pixels.under() bakes transparent sprite pixels from (#11/#13).
   The composed screen buffer carries the real terminal theme background and sidebar/log cells.
   A snapshot is only usable when it is the full post-composite frame (not the renderAfter hook's
   node-local/pre-composite buffer): full renderer width, arrays covering the painted band, and not
   the same buffer/object as the host hook buffer. When rejected, return null so pixels.under()
   falls back to the theme base instead of baking a dark/cleared rect. */
export function mergeClean(full, host, opts = {}) {
  const copy = (primary, fallback) => {
    const data = primary && primary.length ? primary : fallback;
    return data && data.slice ? data.slice() : data;
  };
  const sameBuf = (a, b) =>
    !!(a && b && (a === b || (a.bg && b.bg && a.bg === b.bg) || (a.char && b.char && a.char === b.char)));
  /* both the main and the sidebar host render their own node-local buffers; reject a snapshot
     that is either of them, not just the last (#13, #14) */
  const hooks = Array.isArray(host) ? host : [host];
  const isHook = src => hooks.some(h => sameBuf(src, h));
  const one = Array.isArray(host) ? host.at(-1) : host;
  const take = (src, fallback, width, height, band, pageY) => {
    if (!src || !src.width) return null;
    if (width && src.width !== width) return null;
    const needRow = Math.max(0, (pageY || 0) + (band?.bottom ?? band?.low ?? 0) + 1);
    const need = needRow * src.width;
    const char = src.char?.length ?? 0;
    const bg = src.bg?.length ?? 0;
    if (need > 0 && (char < need || bg < need * 4)) return null;
    if (!need && height && (char < src.width * height || bg < src.width * height * 4)) return null;
    const same = fallback && fallback.width === src.width ? fallback : null;
    return {
      width: src.width,
      char: copy(src.char, same?.char),
      bg: copy(src.bg, same?.bg),
      fg: copy(src.fg, same?.fg),
    };
  };

  const width = opts.width || 0;
  const height = opts.height || 0;
  const band = opts.band || null;
  const pageY = opts.pageY || 0;
  const strict = !!(width || height || band);

  if (strict) {
    // Post-composite capture (#13, #14): only accept a full-screen frame that is none of the hook buffers.
    if (isHook(full)) return null;
    const snap = take(full, null, width, height, band, pageY);
    if (snap) return snap;
    // host is/are the renderAfter node-local buffers; never bake them as a "clean" backdrop.
    return null;
  }

  // Legacy/test merge: prefer full buffer, fall back to same-width host.
  if (full && full.width) {
    const same = one && one.width === full.width ? one : null;
    return {
      width: full.width,
      char: copy(full.char, same?.char),
      bg: copy(full.bg, same?.bg),
      fg: copy(full.fg, same?.fg),
    };
  }
  if (one && one.width) {
    return {
      width: one.width,
      char: one.char?.slice?.() ?? one.char,
      bg: one.bg?.slice?.() ?? one.bg,
      fg: one.fg?.slice?.() ?? one.fg,
    };
  }
  return null;
}
