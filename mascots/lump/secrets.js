/* Lump's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, smooth = t => t * t * (3 - 2 * t);
const SOLE = 44; // from the middle of a picture down to whoever stands in it

const SCENES = {
  /* a red dot crosses the page, and the staff has to run after it, with everything */
  dot: async s => {
    const p = s.pet, u = s.u, on = s.ground; if (s.still) { await s.play('dot'); return; }
    const x0 = p.x, side = s.side(170 * u), far = s.inside(x0 + side * 150 * u, 60 * u), y = on.y - 2 * u, stops = [[0, x0 + side * 34 * u], [.18, x0 + side * 34 * u], [.42, far], [.55, far], [.8, x0 - side * 20 * u], [1, x0 + side * 26 * u]];
    p.dir = side; s.set('stare');
    const where = t => { const i = Math.max(1, stops.findIndex(q => q[0] >= t)), [a, b] = stops[i - 1], [c, e] = stops[i]; return lerp(b, e, smooth((t - a) / (c - a))); };
    const dot = s.actor('red-dot', 7600, t => ({ x: where(t), y: y - 5 * u * Math.abs(Math.sin(t * 40)) })); await s.wait(1300);
    await s.walk(far, 'run'); p.dir = -side; await s.wait(250); await s.walk(x0, 'run'); p.dir = side; s.set('stare'); await s._(dot); await s.play('dot');
  },
  /* word gets round among the mice as well */
  piper: async s => {
    const p = s.pet, u = s.u, on = s.ground; await s.play('piper'); if (s.still) return;
    const side = s.side(200 * u), to = s.inside(p.x + side * 170 * u, 60 * u), T = Math.abs(to - p.x) / u / 32 * 1000 + 1500, from = side > 0 ? p.view.x0 - 10 * u : p.view.x1 + 10 * u;
    const crowd = [0, 1, 2, 3, 4, 5, 6].map(i => { let x = from - side * i * 15 * u; return s.actor('mouse', T + 1800, t => { const want = p.x - side * (46 + i * 13) * u; x += Math.max(-1.6 * u, Math.min(1.6 * u, want - x)); return { x: t > .82 ? x - side * (t - .82) * 5 * (p.view.x1 - p.view.x0) : x, y: on.y - SOLE * u, flip: t > .82 ? side < 0 : side > 0 }; }, { look: i, start: i * 5 }); });
    await s.wait(700); await s.walk(to); s.say('No vacancies.', 2600); s.set('stare'); await s.all(crowd);
  },
  /* somebody is missing from the payroll. Catch them */
  fourth: async s => {
    const p = s.pet, u = s.u, on = s.ground, v = p.view; p.dir = p.x > (v.x0 + v.x1) / 2 ? -1 : 1; s.set('stare'); s.say('Were there not four of them?', 3200); await s.wait(1200); if (s.still) { s.found(); await s.play('thanks'); return; }
    let got = null; const L = v.x0 - 20 * u, R = v.x1 + 20 * u;
    for (let n = 0; n < 3 && !got; n++) { const dir = n % 2 ? -1 : 1, stop = .3 + rnd(.35), y = on.y - SOLE * u; await s.actor('holiday', 5200, t => { const k = t < stop ? t : t < stop + .14 ? stop : t - .14; return { x: lerp(dir > 0 ? L : R, dir > 0 ? R : L, k / .86), y, flip: dir > 0, o: { rest: t >= stop && t < stop + .14 } }; }, { onclick: at => { got = at; return true; } }); if (!got) await s.wait(500); }
    if (!got) { await s.play('blame'); return; }
    s.found(); s.burst(got.x, on.y - 8 * u, ['#ffd166', '#ffffff', '#f0657c'], 16, 60, 5); s.sound('peeps'); s.say('Your holiday is noted.', 3200); await s.play('thanks');
  },
  wall: async s => { s.say('Fine. I live here now.', 3000); await s.play('knead', { cycles: 2 }); await s.play('sigh'); },
  space: async s => { s.say('They float too. Nobody had to carry anything.', 4000); await s.play('blimp'); },
};
/* When the cushion takes to the air and that goes wrong, see `mishap` in ../README.md */
const MISHAP = async s => {
  const p = s.pet, u = s.u, room = 44 * u, [l, r] = [p.view.x0 + room, p.view.x1 - room]; if (p.x < l || p.x > r) await s.walk(Math.max(l, Math.min(r, p.x)));
  await s.play('carpet-up'); await s.soar('carpet', { up: 70, along: 40, ms: 2400 });
  const { side, hold } = await s.glass('carpet', { speed: 60, clear: 0, big: 'wall-slide' });
  s.quake(.4); const on = await s.cling('wall-slide', hold, (f, n) => (f > 118 ? true : f < 40 ? 0 : (f < 88 ? .12 : .4) * n));
  if (!on) { const x0 = p.x, [a, b] = p.range(), x1 = Math.max(a, Math.min(b, x0 - side * 20 * u)), y0 = p.y; s.set('fall'); await s.carry(260, t => { p.x = x0 + (x1 - x0) * smooth(t); p.y = y0 - 5 * u * 4 * t * (1 - t); }); s.quake(Math.min(1, .3 + await s.descend('fall') / 200)); }
  await s.play('land'); await s.play('sigh');
};
