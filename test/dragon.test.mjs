/* The dragon walks like a dog: a foot that is on the ground stays where it is while he moves over it, and one that is in the air
   goes the way he goes. His picture looks to the left, so that way is the smaller x. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GAITS, footOf, roundOf } from '../player/dragon.js';

const FEET = [
  [true, false],
  [true, true],
  [false, false],
  [false, true],
];

for (const gait of Object.keys(GAITS)) {
  test(`${gait}: feet on the ground don't slide, feet in the air go forward`, () => {
    const N = 400;
    for (const foot of FEET) {
      let ground = 0,
        forward = 0;
      for (let i = 0; i < N; i++) {
        const [a, up] = footOf({ gait, step: i / N }, ...foot),
          [b, next] = footOf({ gait, step: (i + 1) / N }, ...foot);
        if (!up && !next) {
          ground++;
          assert.ok(Math.abs(b - a - roundOf(gait) / N) < 1e-6, `slides at ${i / N}`);
        } else if (up && next) forward += b - a;
      }
      assert.ok(ground > N * (GAITS[gait].on - 0.02));
      assert.ok(forward < -GAITS[gait].reach, 'a lifted foot goes to where he is going');
    }
  });
}

test('a walk has four beats and three feet on the ground or two', () => {
  for (let i = 0; i < 64; i++) {
    const down = FEET.filter(foot => !footOf({ gait: 'walk', step: i / 64 }, ...foot)[1]).length;
    assert.ok(down >= 2 && down <= 3, `${down} at ${i / 64}`);
  }
});
