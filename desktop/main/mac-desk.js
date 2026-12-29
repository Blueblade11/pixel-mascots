/* What a Mac says about its desktop, turned into what places.js works with. Without a Mac, tested in test/mac.test.mjs. */
const NORMAL = 0, // the layer of ordinary windows. The Dock, the menu bar and everything that floats is higher
  MENU = 101, // of a menu that is open
  HIDES = 10, // px: a Dock that hides leaves less than this
  ROUND = 30; // px its round corners take on either side of what it calls its place

/* displays: { bounds, work, main, full }, dock: where the Dock is, whether it can be seen or not. It lies in the middle and
   doesn't reach the sides, so there is a floor to its left, one on top of it, and one to its right: `bar` */
export function screensOf(displays, dock) {
  return displays
    .map(({ bounds: b, work: w, main, full }) => {
      const m = { x0: b.x, y0: b.y, x1: b.x + b.width, y1: b.y + b.height },
        work = { x0: w.x, y0: w.y, x1: w.x + w.width, y1: w.y + w.height },
        low = m.y1 - work.y1;
      if (low > 0 && low < HIDES) work.y1 = m.y1;
      const there = work.y1 < m.y1 && dock?.w > 0 && dock.x >= m.x0 - 1 && dock.x + dock.w <= m.x1 + 1 && dock.y > m.y0;
      return {
        id: `${m.x0},${m.y0},${b.width}x${b.height}`,
        ...m,
        work,
        main,
        full,
        ...(there && dock.y < m.y1 && { bar: { x0: dock.x, x1: dock.x + dock.w, round: ROUND } }),
      };
    })
    .sort((p, q) => p.x0 - q.x0 || p.y0 - q.y0);
}

/* list: the windows from the top one down: { id, pid, layer, alpha, x0, y0, x1, y1 }
   own: the numbers of ours, me: our program   screens: from above   fileOf: where a program lies
   Gives the ones somebody could stand on or behind, and whether a menu of another program is open */
export function deskOf(list, { own = [], me, screens, fileOf }) {
  const windows = [];
  for (const { id, pid, layer, alpha, ...r } of list) {
    if (layer !== NORMAL || !(alpha > 0.05) || own.includes(id) || pid === me) continue;
    if (r.x1 - r.x0 < 120 || r.y1 - r.y0 < 60) continue;
    const file = fileOf(pid) || '',
      w = { id, pid, app: file.split('/').at(-1).toLowerCase(), file, ...r, maximised: false, glass: false };
    const m = screens.find(s => r.x0 < s.x1 && r.x1 > s.x0 && r.y0 < s.y1 && r.y1 > s.y0);
    /* In full screen the room beside the camera stays empty, but the screen belongs to it all the same. Without full screen a
       window that covers everything is only a large one, as long as the menu bar hides: otherwise it lies over that, as a game does */
    if (m?.full) {
      if (r.x1 - r.x0 >= (m.x1 - m.x0) / 3 && r.y1 - r.y0 >= (m.y1 - m.y0) / 2 && !windows.some(v => v.fills === m.id))
        Object.assign(w, { x0: m.x0, y0: m.y0, x1: m.x1, y1: m.y1, fills: m.id });
    } else if (m && m.work.y0 === m.y0 && r.y0 <= m.y0) w.maximised = true;
    windows.push(w);
  }
  return { windows, menu: list.some(w => w.layer === MENU && w.pid !== me) };
}
