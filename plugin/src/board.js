/* The page about friends, as plain data: the board itself is drawn in player/board.js */
import { PHOTO, STRING, boardName, boardOf, knotOf, whyOf } from '../../player/board.js';
import { coloured, dayOf } from '../../player/rules.js';
import { language, say as t } from './words.js';

const ORDER = ['rivals', 'best', 'friends'];
export const here = s => s.settings.pets.filter(id => s.pack(id));
/* everybody who means something to somebody, with the reason: [{ id, name, tie, word, ink, why: [lines] }] */
export const notesOf = (s, who) =>
  here(s)
    .filter(id => id !== who)
    .map(id => ({ id, tie: knotOf(s.save, who, id) }))
    .filter(x => x.tie)
    .sort((a, b) => ORDER.indexOf(a.tie) - ORDER.indexOf(b.tie))
    .map(({ id, tie }) => ({
      id,
      tie,
      name: s.nameOf(id),
      word: t(`tie_${tie}`),
      ink: STRING[tie][0],
      why: whyOf(s.save, who, id, { t, name: x => s.nameOf(x), today: dayOf(new Date()), lang: language() }),
    }));
/* for the panels that get everything as data: the board as the name of a picture, to which whoever is chosen is added */
export function boardMenu(s) {
  const ids = here(s);
  if (ids.length < 2) return null;
  const board = boardOf(s.save, ids);
  return {
    title: t('board'),
    help: t('boardHelp'),
    size: [board.w, board.h],
    photo: [PHOTO.w, PHOTO.h],
    photos: board.photos,
    name: `board ${boardName(board, Object.fromEntries(ids.map(id => [id, [s.wears(s.pack(id)), coloured(s.pack(id), s.save.pets[id], s.settings) || '', s.nameOf(id)]])))}`,
    who: ids.map(id => ({ id, name: s.nameOf(id), notes: notesOf(s, id), alone: t('boardAlone', { name: s.nameOf(id) }) })),
  };
}
