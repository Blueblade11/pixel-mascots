/* The open book of moments in the panel: a page of it comes from the server as one picture (book.js there), and over every place in it
   that can be pressed lies a button nobody sees. What you write goes into a field of the app under it.

   createAlbum({ shelf, ask, onChange, fields, soon })
     fields    { note, name }: two editors of the app   soon(s, fn): does something in so many seconds
     open(what, room), leave(), hear(answer), render(pieces) */
import { say as t } from '../../plugin/src/words.js';
import { AT_ONCE, nameOf } from './shelf.js';

const GAP = 12,
  BAR = 32,
  FIELD = 56,
  LINE = 34; // one for a name

export function createAlbum({ shelf, ask, onChange, fields, soon }) {
  let book = null, // { page, room, pressed, typed: [day, text] } while it is open
    note = { day: '', text: '' }, // what the field held when it was last the same as the book
    name = '';
  const to = (...a) => ask('book', ...a);
  const roomFor = (w, h) => ({ w: Math.max(200, w), h: Math.max(160, h - BAR - FIELD - 2 * GAP) });
  /* what was typed goes over before anything else is done */
  const noteDown = draw => {
    if (!book?.typed) return;
    const [day, text] = book.typed;
    book.typed = null;
    note = { day, text };
    to('write', day, text, draw);
  };
  const named = () => {
    const text = fields.name.Text().trim();
    if (book?.page?.name === undefined || !text || text === name) return;
    name = text;
    to('rename', text);
  };
  const done = () => (noteDown(), named());
  fields.note.Changed.Connect(text => {
    if (!book?.page?.note || text === note.text) return;
    const typed = (book.typed = [note.day, text]);
    soon(1.2, () => book?.typed === typed && noteDown(true));
  });
  fields.note.FocusChanged.Connect(on => !on && noteDown(true));
  fields.name.FocusChanged.Connect(on => !on && named());

  const leave = () => {
    if (!book) return;
    done();
    book = null;
    to('close');
    onChange();
  };
  const me = {
    get open() {
      return !!book;
    },
    leave,
    /* what: 'open', or 'keep' for the last seconds   w, h: how much room there is for all of it */
    show(what, w, h) {
      const room = roomFor(w, h);
      book = { room: `${room.w} ${room.h}` };
      to('room', room);
      to(what);
      onChange();
    },
    /* the server began anew, and nothing is open there */
    lost: () => (book = null),
    /* a page came. Null: it was closed from in there */
    hear(page) {
      if (!book) return;
      if (!page) {
        if (book.page) book = null;
        return;
      }
      Object.assign(book, { page, pressed: null });
      if (page.note && (page.note[0] !== note.day || (!book.typed && page.note[1] !== note.text && !fields.note.Focused()))) {
        note = { day: page.note[0], text: page.note[1] };
        book.typed = null;
        fields.note.SetText(note.text);
      }
      if (page.name !== undefined && page.name !== name && !fields.name.Focused()) fields.name.SetText((name = page.name));
    },
    /* ui: what the app draws with   press, dim: pieces of the panel   w, h: the room there is */
    render({ ui, press, dim, w, h }) {
      const { page } = book,
        room = roomFor(w, h);
      if (book.room !== `${room.w} ${room.h}`) {
        book.room = `${room.w} ${room.h}`;
        to('room', room);
      }
      const spot = s =>
        ui.box({
          key: `spot ${s.n} ${s.label}`,
          role: 'button',
          label: s.label || ' ',
          pin: { left: Math.round(s.x), top: Math.round(s.y) },
          w: Math.round(s.w),
          h: Math.round(s.h),
          radius: 4,
          cursor: 'pointer',
          hover: '#6ea0ff2e',
          press: '#6ea0ff5c',
          ...(book.pressed === s.n ? { fill: '#6ea0ff2e' } : {}), // until the next page is there
          onPress() {
            done();
            book.pressed = s.n;
            to('press', s.n);
            onChange();
          },
        });
      /* the words on the page are a picture, so a click on them goes to the field below */
      const lines = () => {
        const [left, top, w, h] = page.lines,
          label = page.note ? t('book_note') : t('book_name_edit');
        return ui.box({
          key: 'lines',
          ...{ role: 'button', label, pin: { left, top }, w, h, cursor: 'text' },
          onPress: () => (page.note ? fields.note : fields.name).Focus(),
        });
      };
      const leaf = () =>
        ui.box({ key: 'page', w: page.w, h: page.h, shrink: false }, [
          ...shelf.show('page', page.picture, [page.w, page.h]).map(([image, [a, b], opacity]) =>
            ui.image({
              key: nameOf(image, opacity),
              ...AT_ONCE,
              image,
              label: t('book'),
              w: a,
              h: b,
              fit: 'fill',
              opacity,
              pin: { left: (page.w - a) / 2, top: (page.h - b) / 2 },
            }),
          ),
          ...(page.lines ? [lines()] : []),
          ...page.spots.map(spot),
        ]);
      const step = (key, sign, label, by) =>
        press(key, sign, () => (done(), to('step', by)), { w: 32, px: 0, label, help: label });
      const field = page?.note
        ? ui.field({
            key: 'note',
            editor: fields.note,
            placeholder: t('book_note'),
            label: t('book_note'),
            w: 'full',
            h: FIELD,
            multiline: true,
            onSubmit: () => noteDown(true),
          })
        : page?.name !== undefined &&
          ui.field({
            key: 'name',
            editor: fields.name,
            placeholder: t('book_name_edit'),
            label: t('book_name_edit'),
            w: 'full',
            h: LINE,
            onSubmit: named,
          });
      return ui.col({ key: 'book', w: 'full', grow: 1, minH: 0, pad: 16, gap: GAP }, [
        ui.col({ key: 'leaf', w: 'full', grow: 1, minH: 0, align: 'center', justify: 'center' }, [
          page?.nobody ? dim(t('keepNobody')) : page ? leaf() : dim('One moment'),
        ]),
        ui.row({ key: 'bar', w: 'full', h: BAR, gap: 8, align: 'center', shrink: false }, [
          press('book-close', t('book_close'), leave),
          ...(page?.turns?.[0] ? [step('book-back', '‹', t('book_back'), -1)] : []),
          ...(page?.turns?.[1] ? [step('book-on', '›', t('book_on'), 1)] : []),
          ui.col({ grow: 1, minW: 0 }, [dim(page?.says || ' ', { maxLines: 2 })]),
        ]),
        ...(field ? [field] : []),
      ]);
    },
  };
  return me;
}
