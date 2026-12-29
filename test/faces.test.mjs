/* A face is a handful of pixels. Turned with the body by a few degrees they would fall differently in every picture, and the
   eyes would flicker. So a face goes where the turn takes it, and keeps its drawing */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';

/* how many differently shaped whites of an eye there are in the whole animation */
const shapes = (pack, id, WHITE = '#ffffff') => {
  const all = new Set();
  for (let f = 0; f < pack.total(id); f++) {
    const px = pack.draw(id, f, { outfit: 'plain', shadow: false }),
      seen = new Set();
    px.forEach((c, i) => {
      if (c !== WHITE || seen.has(i)) return;
      const todo = [i],
        eye = [];
      seen.add(i);
      while (todo.length) {
        const j = todo.pop();
        eye.push(j);
        for (const k of [j - 1, j + 1, j - pack.W, j + pack.W])
          if (px[k] === WHITE && !seen.has(k)) {
            seen.add(k);
            todo.push(k);
          }
      }
      if (eye.length < 4 || eye.length > 70) return;
      const x = Math.min(...eye.map(j => j % pack.W)),
        y = Math.min(...eye.map(j => Math.floor(j / pack.W)));
      all.add(
        eye
          .map(j => `${(j % pack.W) - x},${Math.floor(j / pack.W) - y}`)
          .sort()
          .join(' '),
      );
    });
  }
  return all.size;
};

test('eyes keep their shape however the body is turned', () => {
  /* looking ahead and to the side, blinking and being partly behind something make a few shapes, no more. Turned along with
     the body it was twice as many or worse */
  const most = {
    nook: { run: 5, flee: 4, roll: 64 },
    brick: { shaken: 4, drag: 3 },
    moby: { flee: 1, drag: 3 },
    dunk: { fall: 1, flee: 2, slip: 3, faint: 3 },
    mop: { fall: 2, shaken: 2, run: 2, flee: 3, jump: 4, leap: 4 },
    lump: { flee: 4, scared: 4 },
  };
  for (const [name, l] of Object.entries(most))
    for (const [id, n] of Object.entries(l)) {
      const found = shapes(
        packs.find(p => p.id === name),
        id,
      );
      assert.ok(found > 0 && found <= n, `${name} has ${found} shapes of eyes in ${id}, ${n} at most`);
    }
});

/* Lump's eyes are crosses while they fly, so there it is the nose: one shape for each quarter turn */
test("Lump's nose keeps its shape when they are bowled over", () => {
  const found = shapes(
    packs.find(p => p.id === 'lump'),
    'ko',
    '#f2a0ac',
  );
  assert.ok(found > 0 && found <= 4, `${found} shapes`);
});
test('Lump grows only as far as the hat still fits in the picture', () => {
  const lump = packs.find(p => p.id === 'lump');
  for (const hat of ['witch', 'party', 'chef', 'cheesehat'])
    for (const id of ['longcat', 'liquid', 'cucumber'])
      for (let f = 0; f < lump.total(id); f += 3) {
        const px = lump.draw(id, f, { steady: true, outfit: hat });
        assert.ok(!px.slice(0, lump.W).some(Boolean), `${hat} is cut off in ${id}, frame ${f}`);
      }
});
