/* The page that draws clothes: a size for every head from one drawing, and what it writes is what it reads. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lookAtClothes, packs } from '../dist/pixel-mascots.mjs';
import { FIELDS, HEADS } from '../player/clothes.js';
import { FOR, IDEAS } from '../site/dress-ideas.mjs';
import { DEEP, FRAME, empty, picture, read, troubles, written } from '../site/dress-work.mjs';
import { bounds } from '../site/workshop-sheet.mjs';

const who = packs.map(p => p.id),
  rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)),
  drawing = d => {
    const p = empty(d.on),
      { pin } = FRAME[d.on];
    d.rows.forEach((r, y) =>
      [...r].forEach((k, x) => {
        if (d.colours[k]) p.data.set([...rgb(d.colours[k]), 255], ((y + pin[1] - d.pin[1]) * p.w + x + pin[0] - d.pin[0]) * 4);
      }),
    );
    return p;
  },
  it = (d, more = {}) => ({
    id: 'x',
    name: d.name,
    by: '',
    about: '',
    left: [],
    [d.on]: { own: { [FOR]: drawing(d) } },
    ...more,
  }),
  wide = p => {
    const [l, , r] = bounds(p);
    return r - l + 1;
  };

test('everybody has a head and a depth here', () => {
  for (const id of who) assert.ok(HEADS[id] && id in DEEP, id);
});
test('whatever the page begins with fits everybody, and opens without a word', () => {
  for (const d of IDEAS) {
    const file = written(it(d), who),
      { clothes, problems } = lookAtClothes(file);
    assert.deepEqual(problems, [], d.name);
    assert.deepEqual(Object.keys(clothes[d.on].fits), who);
    assert.deepEqual(troubles(it(d), who), [], d.name);
  }
});
test('a hat is larger on a larger head, and one drawn by hand stays', () => {
  const d = IDEAS.find(x => x.on === 'head'),
    x = it(d),
    size = id => wide(picture(x[d.on], d.on, id));
  assert.ok(size('gus') < size('bruno') && size('bruno') < size('moby') && size('moby') < size('brick'));
  x[d.on].own.gus = drawing(d);
  assert.equal(size('gus'), size('moby'));
});
test('what is written is read again, and not for whoever is left out', () => {
  const d = IDEAS.find(x => x.on === 'head'),
    file = written(it(d, { left: ['rollo'], by: 'Mira', tones: ['#1c5a4a', '#2f9a7a', '#8fe0c0'] }), who),
    back = read(lookAtClothes(file).clothes, who);
  assert.deepEqual(back.left, ['rollo']);
  assert.ok(!file.for.includes('rollo') && !file.head.fits.rollo);
  assert.deepEqual(written(back, who), file);
});
test('the page about the file has every field', () => {
  const s = readFileSync(new URL('../starter/CLOTHES.md', import.meta.url), 'utf8');
  for (const k of Object.keys(FIELDS.fields)) assert.ok(s.includes(`| \`${k}\``), k);
  for (const [id, w] of Object.entries(HEADS)) assert.ok(s.includes(`\`${id}\``) && s.includes(String(w)), id);
  const { problems } = lookAtClothes(JSON.parse(s.match(/```json\n([^]*?)```/)[1]));
  assert.deepEqual(problems, []);
});
