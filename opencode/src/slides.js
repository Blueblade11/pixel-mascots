/* The book of moments in a terminal: there is no room for a book, so it is one picture after the other. The same camera, bird and
   folder as everywhere (book.js); terminal-panel.js puts it on the screen.

   createSlides({ store, t, dir, downloads })
     list                [{ id, name, at, news, waits }], the newest first   news: how many you haven't seen
     mark                changes with everything there is to draw anew
     picture(id)         { w, h, print(k), scene(w, h) }, or null while it is on its way. print: the paper with the picture on it, k times
                         as large. scene: only what is on the picture, cut to that size around who is on it, for a terminal in blocks
     seen(id), settle(id, yes)
     save(id, moving)    puts it into Downloads   take(): the last seconds
     says                how that went */
import { show } from '../../desktop/src/pictures/show.js';
import { createBook } from './book.js';
import { talk } from './page.js';

const KEPT = 6; // prints at hand
export function createSlides({ store, t, dir, downloads }) {
  talk.on = false;
  const book = createBook({ store, t, dir, downloads, show() {}, nobody() {}, changed: () => me.mark++ }),
    { single } = book.album,
    prints = new Map();
  book.refresh();
  const sheet = c => ({ w: c.width, h: c.height, px: c.px });
  const cached = (it, key, make) => (it.key === key ? it.sheet : ((it.key = key), (it.sheet = make())));
  const printed = ({ laid, cut, box }) => {
    const { w, h, hole } = laid.print,
      big = {},
      small = {};
    return {
      w,
      h,
      print: k => cached(big, k, () => sheet(show(laid, cut, k)[0])),
      scene: (wide, high) =>
        cached(small, `${wide} ${high}`, () => {
          const all = sheet(show(laid, cut, 1)[0]),
            [tw, th] = [Math.min(wide, hole.w), Math.min(high, hole.h)],
            mid = (box[0] + box[2]) / 2 + laid.dx, // their feet are near its lower edge
            x0 = hole.x + Math.round(Math.max(0, Math.min(hole.w - tw, mid - tw / 2))),
            y0 = hole.y + hole.h - th,
            px = new Uint32Array(tw * th);
          for (let y = 0; y < th; y++) px.set(all.px.subarray((y0 + y) * w + x0, (y0 + y) * w + x0 + tw), y * tw);
          return { w: tw, h: th, px };
        }),
    };
  };
  const word = (says, id = '') => Object.assign(me, { says, about: id, mark: me.mark + 1 });
  let busy = false;
  /* one thing at a time, and it says so before it begins */
  const does = async (id, run) => {
    if (busy) return undefined;
    busy = true;
    word(t('makes'), id);
    try {
      await new Promise(r => setTimeout(r, 40));
      return await run();
    } catch {
      word(t('savedNot'), id);
      return undefined;
    } finally {
      busy = false;
    }
  };
  const me = {
    mark: 0,
    says: '',
    about: '', // which picture that is about
    get list() {
      return single.all
        .reverse()
        .map(({ id, name, at, fresh, diary, waits }) => ({ id, name, at, news: !!(fresh || diary), waits: !!waits }));
    },
    get news() {
      return single.all.filter(m => m.fresh || m.diary).length;
    },
    picture(id) {
      if (!prints.has(id)) {
        prints.set(id, null);
        if (prints.size > KEPT) prints.delete(prints.keys().next().value);
        single.print(id).then(
          p => {
            if (prints.has(id)) prints.set(id, p ? printed(p) : false);
            me.mark++;
          },
          () => {
            prints.set(id, false);
            me.mark++;
          },
        );
      }
      return prints.get(id);
    },
    seen(id) {
      single.seen(id);
      me.mark++;
    },
    settle(id, yes) {
      single.settle(id, yes);
      word(yes ? t('keptIn') : '', id);
    },
    save: (id, moving) =>
      does(id, async () => {
        const file = await single.save(id, moving);
        word(file ? t('savedAs', { file }) : t('savedNot'), id);
      }),
    /* gives which one it is */
    take: () =>
      does('', async () => {
        const m = await single.take();
        word(m ? t('keptIn') : t('keepNobody'), m?.id);
        return m?.id;
      }),
    refresh: () => book.refresh(),
    stop: () => book.stop(),
  };
  return me;
}
