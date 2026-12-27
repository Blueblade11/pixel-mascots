/* The desktop app on Linux: panels, what KDE says, the menu's files, and what can be clicked. Without a desktop. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { nameOf, read } from '../desktop/main/apps.js';
import { translate } from '../desktop/main/kwin.js';
import { pick } from '../desktop/main/newest.js';
import { workOf } from '../desktop/main/work.js';
import { boxesOf } from '../desktop/src/reach.js';

const big = { x0: 0, y0: 0, x1: 1920, y1: 1080 },
  side = { x0: 1920, y0: 280, x1: 3200, y1: 1080 },
  all = { w: 3200, h: 1080 },
  bar = (more = {}) => {
    const s = { l: 0, r: 0, t: 0, b: 0, x: [0, 0], ...more };
    return [s.l, s.r, s.t, s.b, 0, 1079, 0, 1079, ...s.x, ...s.x];
  };

test('a panel takes its strip from the screen it is on, and from no other', () => {
  const bottom = bar({ b: 40, x: [0, 1919] });
  assert.deepEqual(workOf(big, all, [bottom]), { ...big, y1: 1040 });
  assert.deepEqual(workOf(side, all, [bottom]), side);
  assert.deepEqual(workOf(side, all, [bar({ t: 310, x: [1920, 3199] })]), { ...side, y0: 310 });
  assert.deepEqual(workOf(big, all, [bar({ l: 60 }), bar({ r: 48 })]), { ...big, x0: 60 });
  assert.deepEqual(workOf(side, all, [bar({ r: 48 })]), { ...side, x1: 3152 });
});

const said = {
  first: 'A',
  screens: [
    { name: 'B', box: [1280, 0, 2560, 720], work: [1280, 0, 2560, 720] },
    { name: 'A', box: [0, 0, 1280, 720], work: [0, 0, 1280, 676] },
  ],
  windows: [
    { id: '{back}', app: 'Dolphin', box: [100, 100, 700, 500] },
    { id: '{front}', app: 'org.kde.kate', box: [300, 200, 900, 600], front: true, glass: true },
    { id: '{small}', app: 'x', box: [0, 0, 50, 50] },
    { id: '{none}', app: '', box: [0, 0, 500, 500] },
  ],
};
test('what KDE says is turned into the pixels our window counts in', () => {
  const ids = [],
    idOf = id => id && (ids.includes(id) || ids.push(id), ids.indexOf(id) + 1),
    d = translate(said, [{ x1: 1920 }, { x1: 3840 }], idOf);
  assert.equal(d.scale, 1.5);
  assert.deepEqual(d.screens[0], {
    id: '0,0,1920x1080',
    ...big,
    work: { ...big, y1: 1014 },
    main: true,
  });
  assert.deepEqual(
    d.windows.map(w => w.app),
    ['org.kde.kate', 'dolphin'],
  );
  assert.deepEqual([d.windows[0].x0, d.windows[0].y0], [450, 300]);
  assert.equal(d.front, d.windows[0].id);
  assert.ok(!d.windows[0].glass, 'the one in front is never only glass');
});

test('programs are called what the menu calls them', () => {
  assert.deepEqual(read('[Desktop Entry]\nName=Text Editor\nExec=x\n[Desktop Action new]\nName=New window\n'), {
    Name: 'Text Editor',
    Exec: 'x',
  });
  assert.equal(nameOf('org.example.nobodyHasThis'), 'NobodyHasThis');
});

test('a newer version comes as what you have, and only once it is there', () => {
  const file = name => ({ name, browser_download_url: `get/${name}` }),
    out = assets => [{ tag_name: 'desktop-v0.3.0', html_url: 'page', assets: assets.map(file) }];
  assert.equal(pick(out(['Pixel-Mascots-0.3.0-x86_64.AppImage']), 'appimage').file, 'get/Pixel-Mascots-0.3.0-x86_64.AppImage');
  assert.equal(pick(out(['Pixel-Mascots-0.3.0-amd64.deb']), 'deb').file, 'get/Pixel-Mascots-0.3.0-amd64.deb');
  assert.equal(pick(out(['Pixel-Mascots-Setup-0.3.0.exe']), 'deb'), null);
});

test('what can be clicked, with a little room, inside the page and each only once', () => {
  const r = (left, top, right, bottom) => ({ left, top, right, bottom }),
    page = { w: 800, h: 600 };
  assert.deepEqual(boxesOf([r(10.4, 20, 60, 70), r(10.4, 20, 60, 70)], page), [[7, 17, 56, 56]]);
  assert.deepEqual(boxesOf([r(-50, 560, 30, 640)], page), [[0, 557, 33, 43]]);
  assert.deepEqual(boxesOf([r(900, 10, 950, 60), r(5, 5, 5, 5)], page), []);
});
