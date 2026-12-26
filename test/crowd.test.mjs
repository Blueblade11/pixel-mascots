/* What those do who only watch: player/crowd.js */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { clearOf, makeRoom, Onlooker } from '../player/crowd.js';

const at = x => ({ x, half: 20 }),
  page = () => [20, 980];

test('whoever stands clear of a scene stays where it is', () => {
  const near = at(400),
    far = at(900),
    to = makeRoom([near, far], [350, 600], page);
  assert.equal(to.has(far), false);
  assert.equal(to.get(near), 326);
});
test('they go to their own side, and not onto somebody who stands there', () => {
  const l = [at(440), at(560), at(320)],
    to = makeRoom(l, [350, 650], page);
  assert.ok(to.get(l[0]) < 350 && to.get(l[1]) > 650);
  assert.ok(Math.abs(to.get(l[0]) - 320) > 40, 'beside the one who is there already');
});
test('nobody finds a spot where there is none', () => {
  assert.equal(makeRoom([at(100)], [30, 960], page), null);
  assert.equal(clearOf(at(0), 300, 1, [[320, 400]], [0, 500]), undefined);
});
test('nobody climbs over a neighbour for being a few pixels in the way', () => {
  /* the one who plays takes up 480 to 520, and the next free spot is at `free` */
  const out = (x, free) => {
    const world = { unit: 1, pets: [], together: { inMiddle: () => free } },
      scene = { world, open: true },
      actor = { x: 500, half: 20, key: 'a', busy: 'group', part: scene, cell: 1, pack: { body: {} } },
      p = { ...at(x), key: 'a', world, pack: {}, range: page };
    scene.pet = actor;
    world.pets.push(actor, p);
    return new Onlooker(p, scene, { eyes: () => 500 }).out;
  };
  assert.equal(out(465, 300), undefined, 'only just in the way');
  assert.equal(out(490, 300), 300, 'right in the middle of it');
  assert.equal(out(465, 450), 450, 'a small step costs nothing');
  assert.equal(out(465, undefined), undefined);
});
test('everybody has a way of watching, and what they do meanwhile is short and can be drawn', () => {
  const seen = new Set();
  for (const p of packs) {
    const { wakes, nosy, shy, own } = p.onlooker;
    assert.ok(wakes > 0 && wakes <= 2 && nosy >= 0 && nosy <= 1 && shy >= 0 && shy <= 1, p.id);
    for (const id of own) {
      assert.ok(p.anims[id], `${p.id}: ${id}`);
      assert.ok(!p.quakes?.[id], `${p.id}: ${id} shakes the ground`);
      assert.ok(p.total(id) / p.fps(id) <= 10, `${p.id}: ${id} takes too long`);
    }
    seen.add([wakes, nosy, shy].join());
  }
  assert.equal(seen.size, packs.length, 'no two of them alike');
});
