/* The book of moments, the camera and the bird for a place without a page: Claude's drawings and OpenCode. Each page of the book is
   drawn as one picture (book.js) that the host shows; how it gets there, and where the book is kept, is up to the host.

   createStand({ store, t, keep, save, show, nobody, changed })
     store    the mascots   t: words
     keep     { book(), film(id), store(moment), say(what, ...) }: the folder, see main/folder.js. The pictures of a moment are one text
              in there, `film` (film.js)
     save(bytes, name)   puts a picture where you find it again, and gives what to call that place
     show(page)          there is another page to see, see book.js; null: it is closed   nobody(): there is nothing to keep
     changed()           what `menu` says is something else now */
import { createAlbum } from '../album.js';
import { createDiary } from '../diary.js';
import { Moments } from '../moments.js';
import { Photographer } from '../photographer.js';
import { createFlat } from './book.js';
import { pack, unpack } from './film.js';
import { later } from './later.js';

export function createStand({ store, t, keep, save, show, nobody, changed = () => {} }) {
  let here = false; // there is a folder, so they can keep pictures
  const room = { w: 700, h: 560 }; // how large a page may be, and whatever else the host says about it
  const desktop = {
    ...keep,
    book: () =>
      keep.book().then(
        b => {
          here = true;
          changed();
          return b;
        },
        () => null,
      ),
    async store({ cuts, ms, still, poses, dark, on, ...plain }) {
      const rest = () => new Promise(r => setTimeout(r));
      return here && keep.store({ ...plain, film: await pack({ cuts, ms, still, poses, dark, on }, rest) });
    },
    film: async id => unpack((await keep.film(id)).film),
    save(bytes, called) {
      const end = bytes[0] === 0x47 ? '.gif' : '.png';
      return save(bytes, called.endsWith(end) ? called : called + end);
    },
  };
  const moments = new Moments(() => store.world);
  const album = createAlbum({
    React: null,
    store,
    desktop,
    moments,
    shares: false,
    stills: true,
    copies: false, // nobody lets a plugin put a picture on the clipboard
    later,
    cached: 3,
    t,
    room: () => ({ w: room.w, h: room.h }),
    changed,
  });
  const flat = createFlat({ album, words: t, show });
  const photographer = new Photographer({
    world: () => (here ? store.world : null),
    list: () => moments.list,
    on: () => store.settings.photos,
    hush: () => album.open,
    known: (id, egg) => !!store.save.pets?.[id]?.secrets?.includes(egg),
    pictured: on => album.pictured(on),
    /* there is no question here, only the number on the book */
    taken: x => album.shoot(x).catch(e => (console.error(e), null)),
    asking: () => false,
    missed: () => 0,
  });
  moments.start();
  photographer.start();
  const diary = createDiary({ store, t, days: () => album.days, write: album.writeDay });

  const refresh = () => album.refresh().catch(() => {});
  /* what the panel asks for */
  const does = {
    open(size) {
      Object.assign(room, size);
      refresh();
      album.show();
    },
    room(size) {
      Object.assign(room, size);
      album.fit();
    },
    close: () => album.close(),
    press: n => flat.press(n),
    step: by => flat.step(by),
    rename: text => flat.rename(text),
    write(day, text, draw) {
      flat.write(day, text);
      if (draw) flat.draw();
    },
    keep: () => album.keep() || nobody(),
  };
  return {
    room,
    /* nothing while there is no place for pictures */
    get menu() {
      return here ? { news: album.news } : undefined;
    },
    ask: (what, ...x) => Object.hasOwn(does, what) && does[what](...x),
    refresh,
    stop() {
      moments.stop();
      photographer.stop?.();
      diary?.stop?.();
    },
    album,
    photographer,
    moments,
    diary,
  };
}
