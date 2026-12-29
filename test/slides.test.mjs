/* The album in a terminal: one picture after the other, from the shutter to the file */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const { createStage, createSlides, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs');

test('a picture is taken, looked at, saved and thrown away, and is still there after a restart', async () => {
  const at = mkdtempSync(join(tmpdir(), 'slides-')),
    dir = join(at, 'terminal-book'),
    downloads = join(at, 'Downloads'),
    pets = ['gus', 'bruno'],
    stage = createStage({
      packs,
      key: 'x',
      kept: { save: { met: pets }, settings: { pets, photos: false, surprises: 'never' } },
      letters: { w: 8, h: 16, most: 30 },
      density: 1,
      still: () => false,
      places: [{ id: 'floor', floor: true, elements: () => [] }],
      defaults: { sound: false },
      onOpen() {},
      onPanel() {},
    }),
    open = () => createSlides({ store: stage.store, t: (k, v) => (v ? `${k} ${v.file}` : k), dir, downloads }),
    until = async (what, name) => {
      for (let i = 0; i < 1500; i++) {
        stage.beat({ width: 1000, height: 500 });
        const v = await what();
        if (v) return v;
        await new Promise(r => setTimeout(r, 8));
      }
      return assert.fail(name);
    },
    done = async (promise, name) => {
      let end = false,
        gives;
      promise.then(v => ((end = true), (gives = v)));
      await until(() => end, name);
      return gives;
    };
  try {
    await until(() => stage.store.world, 'nobody came');
    const s = open();
    assert.deepEqual([s.list, s.news], [[], 0]);
    let i = 0;
    await until(() => ++i > 90, 'the camera needs something to remember');
    const id = await done(s.take(), 'no picture');
    assert.ok(id);
    assert.equal(s.list.length, 1);
    assert.ok(s.list[0].name);
    assert.equal(s.picture(id), null, 'on its way');
    const q = await until(() => s.picture(id), 'no print'),
      one = q.print(1),
      two = q.print(2),
      small = q.scene(60, 40);
    assert.deepEqual([one.w, one.h, two.w, two.h], [q.w, q.h, 2 * q.w, 2 * q.h]);
    assert.deepEqual([small.w, small.h, small.px.length], [60, 40, 2400]);
    assert.equal(q.print(2), two, 'drawn once');
    const mark = s.mark;
    await done(s.save(id, false), 'not saved');
    await done(s.save(id, true), 'no film');
    assert.ok(s.mark > mark && s.about === id && /^savedAs .*gif$/.test(s.says), s.says);
    assert.deepEqual(
      readdirSync(downloads)
        .map(f => f.split('.').pop())
        .sort(),
      ['gif', 'png'],
    );
    s.stop();
    const again = open();
    await until(() => again.list.length, 'forgotten');
    assert.equal(again.list[0].id, id);
    again.settle(id, false);
    assert.deepEqual(again.list, []);
    again.stop();
    assert.ok(existsSync(dir));
  } finally {
    rmSync(at, { recursive: true, force: true });
  }
});
