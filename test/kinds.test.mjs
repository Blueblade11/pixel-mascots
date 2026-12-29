/* Every mascot's page has the same kinds of animations, and about as many of each as the others. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { KINDS, byKind, pieces } from '../site/kinds.mjs';

for (const pack of packs) {
  test(`${pack.name} has every kind of animation`, () => {
    const has = byKind(pack),
      of = name => has.find(x => x.name === name)?.ids.length || 0;
    assert.deepEqual(
      has.map(x => x.name),
      KINDS.map(x => x.name),
      'the kinds in site/kinds.mjs, no other ones',
    );
    for (const { name, least, most } of KINDS) {
      const n = of(name);
      assert.ok(n >= least && n <= most, `${name}: ${n}, should be ${least} to ${most}`);
    }
  });
  test(`${pack.name}: every animation is there once`, () => {
    const all = [...byKind(pack).flatMap(x => x.ids), ...pieces(pack)];
    assert.deepEqual(all.sort(), Object.keys(pack.anims).sort());
  });
  test(`${pack.name}: every animation in the list shows the mascot`, () => {
    /* a prop with the name of an animation is drawn instead of it, and then the mascot is gone while it plays */
    for (const id of byKind(pack).flatMap(x => x.ids)) {
      const seen = [0, 20, 40].map(f => pack.draw(id, Math.min(f, pack.total(id) - 1), {}).filter(Boolean).length);
      assert.ok(Math.max(...seen) > 30, `${id} is empty`);
    }
  });
}
