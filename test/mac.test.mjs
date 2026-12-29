/* The desktop app on a Mac: the Dock, windows and full screen, and who counts as music. Without a Mac. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { deskOf, screensOf } from '../desktop/main/mac-desk.js';
import { pick } from '../desktop/main/newest.js';
import { filling, survey } from '../desktop/main/places.js';
import { heard } from '../desktop/main/plays.js';
import { World } from '../player/world.js';

const box = (x, y, width, height) => ({ x, y, width, height }),
  one = (more = {}) => ({ bounds: box(0, 0, 1920, 1080), work: box(0, 24, 1920, 972), main: true, full: false, ...more }),
  dock = { x: 310, y: 1002, w: 1300, h: 78 },
  files = { 1: '/Applications/Safari.app', 2: '/Applications/Chess.app', 9: '/Applications/Pixel Mascots.app' },
  win = (id, pid, x0, y0, x1, y1, more = {}) => ({ id, pid, layer: 0, alpha: 1, x0, y0, x1, y1, ...more }),
  look = (list, screens) => deskOf(list, { own: [90], me: 9, screens, fileOf: p => files[p] });

test('there is floor on the Dock and on either side of it', () => {
  const [m] = screensOf([one()], dock);
  assert.deepEqual(m.bar, { x0: 310, x1: 1610, round: 30 });
  const { floors } = survey({ windows: [], screens: [m] });
  assert.deepEqual(
    floors.map(f => [f.x0, f.x1, f.y, f.shut]),
    [
      [0, 280, 1080, [false, true]],
      [310, 1610, 996, undefined],
      [1640, 1920, 1080, [true, false]],
    ],
  );
});
test('a wide Dock leaves no floor beside it that is too short to stand on', () => {
  const [m] = screensOf([one()], { ...dock, x: 60, w: 1800 });
  assert.equal(survey({ windows: [], screens: [m] }).floors.length, 1);
});
test('a Dock that hides, or stands at the side, leaves the whole lower end', () => {
  for (const [work, d] of [
    [box(0, 24, 1920, 1052), { ...dock, y: 1080 }],
    [box(80, 24, 1840, 1056), { x: 0, y: 200, w: 78, h: 700 }],
  ]) {
    const [m] = screensOf([one({ work })], d),
      { floors } = survey({ windows: [], screens: [m] });
    assert.equal(m.bar, undefined);
    assert.deepEqual([floors.length, floors[0].x0, floors[0].y], [1, work.x, 1080]);
  }
});
test('the Dock is only on the screen it is on', () => {
  const l = screensOf([one(), one({ bounds: box(1920, -200, 1280, 720), work: box(1920, -176, 1280, 696), main: false })], dock);
  assert.deepEqual(
    l.map(m => [m.id, !!m.bar]),
    [
      ['0,0,1920x1080', true],
      ['1920,-200,1280x720', false],
    ],
  );
});

test('only windows count, and none of ours', () => {
  const s = screensOf([one()], dock),
    d = look(
      [
        win(5, 1, 0, 0, 1920, 24, { layer: 24 }),
        win(90, 9, 0, 0, 1920, 1080, { layer: 23 }),
        win(6, 1, 100, 100, 900, 700),
        win(7, 1, 100, 100, 900, 700, { alpha: 0 }),
        win(8, 1, 100, 100, 180, 130),
      ],
      s,
    );
  assert.deepEqual(
    d.windows.map(w => [w.id, w.app]),
    [[6, 'safari.app']],
  );
  assert.equal(d.menu, false);
  assert.equal(look([win(5, 1, 0, 0, 200, 300, { layer: 101 })], s).menu, true);
  assert.equal(look([win(5, 9, 0, 0, 200, 300, { layer: 101 })], s).menu, false, 'our own menu is no reason to wait');
});
test('full screen is the whole screen, also with a camera in it', () => {
  const s = screensOf([one({ full: true })], dock),
    { windows } = look([win(4, 1, 0, 0, 1920, 32), win(6, 1, 0, 32, 1920, 1080)], s);
  assert.equal(filling(windows, s[0])?.id, 6);
});
test('two programs side by side in full screen fill it too', () => {
  const s = screensOf([one({ full: true })], dock),
    { windows } = look([win(6, 1, 0, 0, 955, 1080), win(7, 2, 965, 0, 1920, 1080)], s);
  assert.equal(filling(windows, s[0])?.id, 6);
});
test('a game over everything fills it, a large window under a menu bar that hides doesn’t', () => {
  const s = screensOf([one()], dock),
    all = [win(6, 2, 0, 0, 1920, 1080)];
  assert.ok(filling(look(all, s).windows, s[0]));
  const hides = screensOf([one({ work: box(0, 0, 1920, 1080) })], dock);
  assert.equal(filling(look(all, hides).windows, hides[0]), null);
});

test('they dance to music, not to a call or a message', () => {
  assert.equal(heard(['com.apple.Music']), 'music');
  assert.equal(heard(['us.zoom.xos', 'com.spotify.client']), 'music');
  assert.equal(heard(['com.apple.WebKit.GPU']), 'video');
  assert.equal(heard(['com.google.Chrome.helper']), 'video');
  assert.equal(heard(['us.zoom.xos', 'com.hnc.Discord', 'com.apple.systemsoundserverd']), false);
  assert.equal(heard(['io.github.dumiflex.pixel-mascots']), false, 'nor to themselves');
  assert.equal(heard([]), false);
});

test('a newer version comes for the same kind of Mac', () => {
  const name = 'Pixel-Mascots-0.4.0-mac-arm64.dmg',
    l = [{ tag_name: 'desktop-v0.4.0', html_url: 'page', assets: [{ name, browser_download_url: `get/${name}` }] }];
  assert.equal(pick(l, 'mac-arm64').file, `get/${name}`);
  assert.equal(pick(l, 'mac-x64'), null);
});

test('beside the Dock the screen goes on to its end', () => {
  const bottom = x =>
    World.prototype.bottom.call(
      { screens: () => [{ x0: 0, x1: 1920, y1: 1080, work: { y1: 996 }, bar: { x0: 280, x1: 1640 } }] },
      x,
    );
  assert.deepEqual([100, 900, 1700].map(bottom), [1080, 996, 1080]);
});
