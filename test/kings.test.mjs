/* King Bruno meets somebody who has a crown as well, and staff. The crown and the three mice leave his picture for that and
   are things of their own (player/kings.js), so nothing may be there twice, or not at all */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { KINGS, pretender } from '../player/kings.js';

const lump = packs.find(p => p.id === 'lump'),
  worn = (id, f) => lump.draw(id, f, { outfit: 'king', shadow: false }).filter(Boolean).length,
  p = (pack, suit) => ({ pack, suits: ids => ids.includes(suit) });

test('the pretender is who wears the king and has somebody to carry him', () => {
  assert.ok(pretender(p(lump, 'king')));
  assert.ok(!pretender(p(lump, 'court')));
  assert.ok(
    !pretender(
      p(
        packs.find(q => q.id === 'bruno'),
        'king',
      ),
    ),
  );
  assert.ok(KINGS.kings.lead(p(lump, 'king')) && !KINGS.kings.lead(p(lump, 'plain')));
});

test('the crown is gone from his head while the others have it, and the mice while they fetch it', () => {
  const last = lump.total('outranked') - 1,
    end = lump.total('recrowned') - 1;
  assert.ok(worn('outranked', 60) > worn('outranked', last) + 150);
  assert.ok(worn('recrowned', end) > worn('crownless', 0) + 300);
  /* and he goes from one into the next without a jump */
  const same = (a, f, b, g) => {
    const [x, y] = [lump.draw(a, f, { outfit: 'king', shadow: false }), lump.draw(b, g, { outfit: 'king', shadow: false })];
    return x.filter((c, i) => c !== y[i]).length;
  };
  assert.ok(same('crownless', lump.total('crownless') - 1, 'crownless', 0) < 60);
});

test('the crown and the crew are whole pictures, whichever way they go', () => {
  const whole = ({ px, w, h }, what) => {
    assert.ok(px.some(Boolean), `${what}: nothing there`);
    for (let y = 0; y < h; y++) assert.ok(!px[y * w] && !px[y * w + w - 1], `${what}: cut at the side`);
    for (let x = 0; x < w; x++) assert.ok(!px[x], `${what}: cut at the top`);
  };
  for (const dir of [1, -1])
    for (const wide of [9, 13])
      for (const state of [{}, { runs: true }, { arms: true }, { arms: true, low: true }])
        for (let f = 0; f < 14; f++)
          whole(
            lump.crew(
              [-1, 0, 1].map(i => ({ x: i * wide * -dir, i })),
              { f, dir, ...state },
              { outfit: 'king' },
            ),
            JSON.stringify({ dir, wide, ...state, f }),
          );
});
