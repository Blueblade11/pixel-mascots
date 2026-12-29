/* The book of moments in Claude: the same book, camera and bird as everywhere (desktop/src). There is no page here, so each page
   of the book is drawn as one picture (desktop/src/flat) that the panel shows, and the hooks keep what is in it (shelf.js). It is
   a file of its own, because a mod may not load one over 1 MB. */
import { createAlbumKeep } from '../../desktop/main/folder.js';
import { cleanFlat, textOf } from '../../desktop/src/flat/film.js';
import { breaks } from '../../desktop/src/flat/breaks.js';
import { sheet } from '../../desktop/src/flat/sheet.js';
import { createStand } from '../../desktop/src/flat/stand.js';
import { inbox, outbox, unwrap, wrap } from './mail.js';

const PIECE = 80000; // characters in one post, of the 100000 it may have

/* store: the mascots   t: words   changed(): the panel shows something old   wake(): there is something to send */
export function createBook({ store, t, changed, wake }) {
  const run = Math.random().toString(36).slice(2, 8), // who asks: after a fault there is a new stage, and old answers are not for it
    out = outbox(PIECE, `${run}-`),
    came = inbox(),
    asked = new Map(); // what the hooks haven't answered yet
  let calls = 0,
    told = [], // the pieces of theirs that are here
    said = told, // and which of them they know about
    saidAt = 0;
  const send = (head, body) => {
    out.send(wrap({ run, ...head }, body));
    wake();
  };
  const call = (head, body) =>
    new Promise((ok, no) => {
      asked.set(++calls, [ok, no]);
      send({ re: calls, ...head }, body);
    });

  /* ---- the folder ---- */
  const lists = new Map(); // which version of a list was read last. The pictures of a moment are written once and never again
  const files = {
    async get(at) {
      const name = nameOf(at),
        [{ none, version }, text] = await call({ do: 'get', name });
      if (!ID.test(name)) lists.set(name, version);
      return none ? null : { json: async () => JSON.parse(text) };
    },
    async put(at, text) {
      const name = nameOf(at),
        [{ stale, version }] = await call({ do: 'put', name, version: ID.test(name) ? undefined : lists.get(name) }, text);
      if (stale) throw Object.assign(new Error('somebody else wrote it'), { stale });
      if (!ID.test(name)) lists.set(name, version);
    },
    del: at => call({ do: 'del', name: nameOf(at) }),
    names: async () => (await call({ do: 'names' }))[0].names,
  };
  let pages = 0,
    last = ''; // the picture that is there already
  const stand = createStand({
    store,
    t,
    changed,
    keep: createAlbumKeep(files, { film: cleanFlat, locks: null }),
    async save(bytes, name) {
      const [{ called }] = await call({ do: 'save', name }, textOf(bytes));
      return `Downloads/${called}`;
    },
    nobody: () => send({ page: null, nobody: true }),
    async show(x) {
      const n = ++pages;
      if (!x) {
        last = '';
        return send({ page: null });
      }
      const { picture, w, h, spots, name, note, says, turns } = x,
        { cw, ch } = stand.room,
        columns = Math.max(1, Math.min(255, Math.ceil(w / cw))),
        rows = Math.max(1, Math.min(255, Math.ceil(h / ch)));
      /* The panel counts in cells and puts a picture in the middle of them. So this one ends where a cell ends */
      const rest = breaks(r => setTimeout(r)),
        fine = picture.width / w,
        width = Math.max(picture.width, Math.round(columns * cw * fine)),
        height = Math.max(picture.height, Math.round(rows * ch * fine)),
        px = new Uint32Array(width * height);
      for (let y = 0; y < picture.height; y++) px.set(picture.px.subarray(y * picture.width, (y + 1) * picture.width), y * width);
      await rest();
      const text = textOf(await sheet({ width, height, px }, rest));
      if (n !== pages) return undefined;
      const same = text === last;
      last = text;
      const near = ({ x: a, y: b, w: wide, h: high, ...rest }) => ({
        ...rest,
        x: Math.round(a),
        y: Math.round(b),
        w: Math.round(wide),
        h: Math.round(high),
      });
      return send(
        {
          page: {
            columns,
            rows,
            w,
            h,
            spots: spots.map(near),
            name: name?.text,
            note: note && [note.day, note.text],
            says,
            turns,
          },
          same,
        },
        same ? '' : text,
      );
    },
  });

  stand.room.cw = 8; // how large a cell of the panel is
  stand.room.ch = 20;
  return {
    stand,
    ask(what, ...x) {
      if (what === 'open') last = '';
      stand.ask(what, ...x);
    },
    /* mail: { got: the pieces of ours that arrived, down: one of theirs } */
    hear({ got, down }, now) {
      if (got) out.got(got);
      if (!down) return;
      if (told.includes(down[0])) {
        if (now - saidAt > 1000) said = null; // they haven't heard that it is here
        return;
      }
      told = [...told, down[0]].slice(-8);
      wake();
      const text = came.take(down);
      if (text === null) return;
      const [head, body] = unwrap(text);
      if (head.run !== run) return;
      const [ok, no] = asked.get(head.re) || [];
      asked.delete(head.re);
      if (head.error) no?.(new Error(head.error));
      else ok?.([head, body]);
    },
    /* what goes with the next post, if anything does */
    next(now) {
      const piece = out.next(now),
        fresh = said !== told;
      if (!piece && !fresh) return null;
      said = told;
      saidAt = now;
      return { piece, got: told };
    },
  };
}
const ID = /^[0-9a-f]{12}$/,
  nameOf = at => at.replace(/^book\/|\.json$/g, '');
