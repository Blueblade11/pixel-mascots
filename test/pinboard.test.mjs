/* The pinboard's list comes from another repository, so the page takes only what it can draw */
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.location = new URL('https://dumiflex.github.io/pixel-mascots/board.html?board=/mine/');
const { KINDS, both, list } = await import('../site/board-list.mjs');
const answer = body => (globalThis.fetch = async () => Response.json(body));
const pip = o => ({
  id: 'pip',
  name: 'Pip',
  by: 'me',
  about: 'x',
  kind: 'robot',
  issue: 3,
  stamp: 'a b',
  picture: { w: 32, h: 30, frames: 2, ms: [500, 10], feet: [16, 29] },
  ...o,
});

test('a mascot on the board has its photo and its file', async () => {
  answer({ mascots: [pip()] });
  const [x] = await list();
  assert.equal(x.src, 'https://dumiflex.github.io/pixel-mascots-board/mascots/pip.png?a%20b');
  assert.deepEqual([x.name, x.kind, x.issue, x.picture.ms], ['Pip', 'robot', 3, [500, 40]]);
});
test('one that is not right is left out, and the others stay', async () => {
  const { picture } = pip();
  answer({
    mascots: [
      null,
      pip({ id: '../x' }),
      pip({ id: '<b>' }),
      pip({ picture: null }),
      pip({ picture: { ...picture, w: 9000 } }),
      pip({ picture: { ...picture, frames: 0 } }),
      pip({ picture: { ...picture, feet: 'x' } }),
      pip({ kind: 'toString', name: { a: 1 }, by: 5, picture: { ...picture, ms: null } }),
    ],
  });
  const l = await list();
  assert.equal(l.length, 1);
  assert.deepEqual([l[0].kind, l[0].name, l[0].by, l[0].picture.ms], ['else', 'pip', '', [150, 150]]);
  assert.ok(Object.hasOwn(KINDS, l[0].kind));
  answer({ mascots: 'none' });
  assert.deepEqual(await list(), []);
});

test('clothes hang beside the mascots, with the piece itself and who it is for', async () => {
  const hat = o => ({
    ...pip({ id: 'hat', name: 'Hat' }),
    parts: ['neck', 'head', 'x'],
    on: 'gus',
    piece: { w: 30, h: 20 },
    ...o,
  });
  answer({ mascots: [pip()], clothes: [hat(), hat({ parts: [] }), hat({ piece: null }), hat({ piece: { w: 900, h: 2 } }), hat({ for: ['gus', '<b>', 3] })] }); // prettier-ignore
  const l = await both();
  assert.deepEqual([l.mascots.length, l.clothes.length], [1, 2]);
  const [x, y] = l.clothes;
  assert.deepEqual([x.key, x.parts, x.for, x.kind], ['clothes/hat', ['head', 'neck'], null, undefined]);
  assert.equal(x.piece.src, 'https://dumiflex.github.io/pixel-mascots-board/clothes/hat-piece.png?a%20b');
  assert.deepEqual(y.for, ['gus']);
  /* a board from before there were clothes */
  answer({ mascots: [pip()] });
  assert.deepEqual((await both()).clothes, []);
});
