/* The scenes behind easter eggs (player/staged.js), for everybody who has one */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { backgrounds, packs } from '../dist/pixel-mascots.mjs';
import { onAt } from '../player/staged.js';

const { STAGES } = backgrounds,
  INK = '#17131c',
  all = packs.flatMap(p => Object.entries(p.stages || {}).map(([id, s]) => ({ p, id, s, name: `${p.id}: ${id}` }))),
  dress = p => ({ ...p.dress(p.wear[0].id, p.colours[0]?.id), dir: p.faces, cycles: 1 }),
  there = ({ p, id, s }) => p.intro(id) + s.up[1] + 1;

test('every scene that is asked for is drawn, and belongs to an animation', () => {
  assert.ok(all.length);
  for (const { p, id, s, name } of all) {
    assert.ok(STAGES.includes(s.scene), `${name}: no scene called ${s.scene}`);
    assert.ok(p.anims[id], `${name}: no such animation`);
    assert.ok(s.up[0] < s.up[1] && s.up[1] < s.down[0] && s.down[0] < s.down[1], `${name}: up and down`);
    assert.ok(p.intro(id) + s.down[1] < p.total(id), `${name}: still there when the animation is over`);
  }
});

test('the scene comes, closes its frame on all sides and is gone again', () => {
  for (const x of all) {
    const { p, id, s, name } = x,
      count = f => p.draw(id, f, dress(p)).filter(Boolean).length,
      bare = f => p.draw(id, f, { ...dress(p), solo: 1 }).filter(Boolean).length;
    assert.equal(count(0), bare(0), `${name}: there from the start`);
    assert.equal(count(p.total(id) - 1), bare(p.total(id) - 1), `${name}: there at the end`);
    for (let f = there(x); f < p.intro(id) + s.down[0]; f += 7) {
      const d = p.draw(id, f, dress(p)),
        row = Math.min(p.H - 1, p.feet.y + 1),
        on = d.slice(row * p.W, (row + 1) * p.W),
        a = on.findIndex(Boolean),
        b = on.findLastIndex(Boolean);
      assert.ok(b - a > p.body.w, `${name} ${f}: too narrow`);
      assert.ok(
        on.slice(a, b + 1).every(c => c === INK),
        `${name} ${f}: its lower edge is open`,
      );
      for (let y = row; y > row - 40; y--) {
        assert.equal(d[y * p.W + a], INK, `${name} ${f}: open on the left`);
        assert.equal(d[y * p.W + b], INK, `${name} ${f}: open on the right`);
        assert.ok(
          d.slice(y * p.W + a, y * p.W + b).every(c => c?.length === 7),
          `${name} ${f}: one can see through it`,
        );
      }
    }
  }
});

test('called away in the middle of it, the scene sinks and does not vanish', () => {
  for (const x of all) {
    const { p, id, name } = x,
      from = p.draw(id, there(x), dress(p)),
      idle = p.states.idle[0],
      left = mix => p.draw(idle, 1, { ...dress(p), from, mix }).filter(Boolean).length;
    assert.ok(left(0.2) > left(0.6) && left(0.6) > left(1), name);
  }
});

test('whoever measures a drawing measures the mascot, and a terminal gets no scene', () => {
  for (const x of all) {
    const { p, id, name } = x,
      f = there(x),
      bare = p.draw(id, f, { ...dress(p), solo: 1 });
    assert.deepEqual([...p.draw(id, f, dress(p)).own], [...bare], name);
    p.loose = true;
    try {
      const d = p.draw(id, f, dress(p));
      assert.equal(d.stage, undefined, name);
      assert.ok(d.filter(Boolean).length < p.draw(id, f, { ...dress(p) }).length * 0.7, name);
    } finally {
      delete p.loose;
    }
  }
});

test('it walks to where the whole scene can be seen before it begins', async () => {
  const { Pet } = await import('../player/pet.js'),
    pack = { stages: { big: {} }, turn: 'flip', faces: 1 },
    start = async (x, id, ...others) => {
      const p = {
        pack,
        x,
        key: 'floor',
        spread: [140, 80],
        view: { x0: 0, x1: 1000 },
        range: () => [30, 970],
        walk: async at => (p.x = at),
        free: at => at,
        inwards() {},
        proscenium: Pet.prototype.proscenium,
      };
      p.world = { pets: [p, ...others.map(at => ({ bound: at, half: 40, on: 'floor' }))] };
      await Pet.prototype.stage.call(p, x, id);
      return p.x;
    };
  assert.equal(await start(500, 'big'), 500, 'enough room where it is');
  assert.equal(await start(950, 'big'), 860, 'away from the edge');
  const x = await start(950, 'big', 800);
  assert.ok(x >= 140 && x <= 860 && Math.abs(x - 800) >= 180, `${x}: beside whoever stands there, and still on the page`);
  assert.equal(await start(950, 'small', 800), 860, 'an easter egg without a scene as before');
  const full = await start(500, 'big', 200, 400, 600, 800);
  assert.ok(full >= 140 && full <= 860, `${full}: no room beside them, but all of it on the page`);
});

test('a scene that moves is there and, with four frames, back again', () => {
  const s = { moves: [10, 20, 40, 50] };
  assert.deepEqual(
    [0, 30, 60].map(f => onAt(s, f)),
    [0, 1, 0],
  );
  assert.deepEqual(
    [0, 30, 60].map(f => onAt({ moves: [10, 20] }, f)),
    [0, 1, 1],
  );
  assert.equal(onAt({}, 5), 1);
});
