/* The book of moments in OpenCode: the same book, camera and bird as everywhere (desktop/src/flat/stand.js), kept in a folder beside
   OpenCode's own files. This half runs where the mascots do, in node, so it writes the files itself. */
import fs from 'node:fs';
import path from 'node:path';
import { homedir } from 'node:os';
import { journal } from '../../desktop/main/journal.js';
import { cleanFlat } from '../../desktop/src/flat/film.js';
import { createStand } from '../../desktop/src/flat/stand.js';

/* never over something that is there already, and only a picture */
export function put(bytes, name, dir = path.join(homedir(), 'Downloads')) {
  const clean = name.replace(/[^\p{L}\p{N} ._-]+/gu, '').replace(/^[. ]+/, ''),
    end = path.extname(clean);
  if (!/^\.(png|gif)$/.test(end)) throw new Error('not a picture');
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 1; i < 100; i++) {
    const called = i > 1 ? `${clean.slice(0, -end.length)} (${i})${end}` : clean;
    try {
      fs.writeFileSync(path.join(dir, called), bytes, { flag: 'wx' });
      return `${path.basename(dir)}/${called}`;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
    }
  }
  throw new Error('there are too many of that name');
}

/* dir: where it is kept   downloads: where a saved picture goes   the others as in stand.js */
export function createBook({ dir, downloads, ...more }) {
  let book = null; // opened when somebody asks for it; when that fails there are no pictures
  const open = () => (book ||= journal(dir, Date.now(), cleanFlat));
  return createStand({
    ...more,
    keep: {
      book: async () => open().all(),
      async film(id) {
        const f = open().film(id);
        if (!f) throw new Error('not here');
        return f;
      },
      store: async m => open().add(m),
      say(_, what, ...x) {
        try {
          open()[what](...x);
        } catch (e) {
          console.error('Pixel Mascots:', e);
        }
      },
    },
    save: async (bytes, name) => put(bytes, name, downloads),
  });
}
