/* Viewers who moved in: a little one for each, with the name over it. They come down on a parachute, walk about on whatever
   there is to stand on, and stay as long as the window is open. After a raid a whole airship full of them comes by; those
   have no names and go home after a while */
import { Little } from '../../../player/little.js';
import { SHIP, airship } from './ship.js';
import { parachute } from './show.js';
import { Stage, clamp, ease, lerp, luck, out, upTo } from './stage.js';

const HOMES = 24, // so many can live here, then the first one leaves
  RAIDERS = 22,
  VISIT = 50000, // ms
  FALL = 2300,
  SHIPPED = 8200,
  TOGETHER = 4000; // three who jump within this time, and all of them do
const wait = ms => new Promise(ok => setTimeout(ok, ms));

export function createGuests({ world, layer, letters }) {
  const all = new Set();
  let raf = 0,
    ship = null,
    count = 0,
    wild = [];
  const w = () => world(),
    unit = () => w().unit,
    now = () => performance.now();
  /* a small picture of its own that is moved about: drawn once */
  const picture = (wide, high, draw, cls = '') => {
    const s = new Stage(Math.ceil(wide), Math.ceil(high), letters),
      c = document.createElement('canvas');
    c.className = `cheer ${cls}`;
    c.width = s.w;
    c.height = s.h;
    const paint = t => {
      s.clear();
      draw(s, t);
      c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(s.px.buffer), s.w, s.h), 0, 0);
    };
    paint(0);
    layer.append(c);
    return { c, w: s.w, h: s.h, paint };
  };
  const put = (p, x, y, k) => {
    p.c.style.width = `${p.w * k}px`;
    p.c.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  };
  /* what there is to stand on, the longer the more likely */
  const spot = () => {
    const l = w()
      .surfaces()
      .filter(s => !s.hang && s.x1 - s.x0 > 30);
    let at = Math.random() * l.reduce((n, s) => n + s.x1 - s.x0, 0);
    const s = l.find(q => (at -= q.x1 - q.x0) < 0) || l[0];
    return s && { s, x: lerp(s.x0 + 14, s.x1 - 14, Math.random()) };
  };
  function add(pack, name, { x, from = -40 } = {}) {
    const at = spot();
    if (!at || !pack?.little) return null;
    const l = new Little(
      w(),
      { pack, key: at.s.key, x: at.x, player: null },
      { look: count++, x: at.x, sink: 0, surface: at.s.key },
    );
    const g = { l, name, born: now(), sway: Math.random() * 6, falls: true };
    l.canvas.classList.add('guest');
    all.add(g);
    const still = w().still,
      deep = Math.max(20, l.ground.y - from);
    if (name) {
      const s = new Stage(1, 1, letters),
        wide = s.wide(name);
      g.tag = picture(wide + 4, 16, q => q.text(name, q.w / 2, 3, { edge: '#1c1730', thick: 1 }), 'tag');
    }
    l.set('resting');
    if (still) g.falls = false;
    else {
      const k = Math.max(1, Math.round(l.cell / unit()) || 1);
      g.silk = picture(31 * k, 26 * k, q => parachute(q, 15 * k, 25 * k, count, k));
      l.lift = deep;
      const x1 = l.x,
        x0 = x === undefined ? x1 : x;
      l.over(FALL + deep * 0.6, q => {
        l.lift = deep * (1 - q);
        l.x = lerp(x0, x1, ease(q)) + Math.sin(q * 9 + g.sway) * 9 * (1 - q) * unit();
      }).then(() => {
        l.lift = 0;
        g.falls = false;
        g.landed = now();
        w().sounds.effect('pop', { x: l.x, loud: 0.3 });
        l.hop();
      });
    }
    live(g);
    const named = [...all].filter(q => q.name && !q.l.leaving);
    if (named.length > HOMES) bye(named[0]);
    run();
    return g;
  }
  /* a stroll now and then */
  async function live(g) {
    const { l } = g;
    while (l.alive) {
      await wait(2500 + Math.random() * 6000);
      if (!l.alive || l.leaving) return;
      if (!l.ground) {
        const at = spot();
        if (at) {
          l.surface = at.s.key;
          l.x = at.x;
        }
        continue;
      }
      if (g.falls || l.moves.length || w().still) continue;
      const { x0, x1 } = l.ground,
        far = (Math.random() - 0.5) * 260;
      if (Math.random() < 0.25) l.hop(12);
      else await Promise.race([l.walk(clamp(l.x + far, x0 + 10, Math.max(x0 + 10, x1 - 10))), wait(9000)]);
    }
  }
  /* also in the middle of a stroll: somebody waits for it */
  function does(l, what, again = true) {
    if (!l.alive || l.leaving) return;
    if (l.lift) return again && setTimeout(does, 450, l, what, false);
    if (what === 'jump') return l.hop(34);
    const was = l.state;
    l.set('happy');
    setTimeout(() => l.alive && l.state === 'happy' && l.set(l.moves.length ? was : 'resting'), what === 'dance' ? 3500 : 1600);
  }
  function bye(g) {
    if (g.gone) return;
    g.gone = now();
    g.l.leave().finally(() => all.delete(g));
    setTimeout(() => {
      if (g.l.alive) g.l.remove();
      all.delete(g);
      drop(g);
    }, 3000);
  }
  const drop = g => {
    g.tag?.c.remove();
    g.silk?.c.remove();
  };
  /* ---- every picture ---- */
  function frame() {
    raf = 0;
    const u = unit(),
      t = now(),
      up = new Map(); // names that would lie over each other are put above one another
    for (const g of [...all]) {
      const { l } = g,
        s = l.ground;
      if (!l.alive || !s) {
        if (g.tag) g.tag.c.hidden = true;
        if (!l.alive) {
          drop(g);
          all.delete(g);
        }
        continue;
      }
      const y = s.y - l.lift,
        high = l.pack.feet.y * l.cell;
      if (g.silk) {
        const ago = g.landed ? (t - g.landed) / 700 : 0;
        put(g.silk, l.x - (g.silk.w * u) / 2 + ago * 26 * u, y - high * 0.8 - g.silk.h * u + ago * 30 * u, u);
        g.silk.c.style.opacity = 1 - ago;
        if (ago >= 1) {
          g.silk.c.remove();
          g.silk = null;
        }
      }
      if (g.tag) {
        g.tag.c.hidden = false;
        g.tag.c.style.opacity = g.gone ? Math.max(0, 1 - (t - g.gone) / 600) : 1;
        const half = (g.tag.w * u) / 2,
          x = clamp(l.x, half, Math.max(half, innerWidth - half)),
          row = `${Math.round(s.y)}`,
          l1 = up.get(row) || up.set(row, []).get(row);
        let n = 0;
        if (!g.falls) while (n < 3 && l1.some(q => q.n === n && Math.abs(q.x - x) < q.half + half - 2 * u)) n++;
        l1.push({ x, half, n });
        g.high = lerp(g.high ?? n, n, 0.15);
        put(g.tag, x - half, y - high - (g.falls ? -4 : 15 + g.high * 11) * u - (g.falls ? -high : 0), u);
      }
      if (g.until && t > g.until && !g.gone) bye(g);
    }
    if (ship) flies(t);
    if (all.size || ship) run();
  }
  const run = () => (raf ||= requestAnimationFrame(frame));

  /* ---- a raid ---- */
  function flies(t) {
    const q = (t - ship.at) / SHIPPED;
    if (q >= 1) {
      ship.p.c.remove();
      ship.done();
      ship = null;
      return;
    }
    const wide = ship.p.w * ship.k,
      mid = (innerWidth - wide) / 2,
      x =
        q < 0.25
          ? lerp(-wide, mid, out(q / 0.25))
          : q < 0.72
            ? mid + (q - 0.25) * 60
            : lerp(mid + 28, innerWidth + 10, upTo(0.72, 1, q) ** 2);
    put(ship.p, x, ship.y + (Math.sin(t / 620) * 3 + Math.sin(t / 270)) * ship.k, ship.k);
    if (Math.floor(t / 60) !== ship.f) ship.p.paint((ship.f = Math.floor(t / 60)) * 0.06);
    ship.x = x + wide / 2;
  }
  function raid(packs, name, n) {
    if (ship || !packs.length) return Promise.resolve();
    const u = unit(),
      tint = Math.floor(Math.random() * 6),
      many = clamp(Math.round(n / 2), 5, RAIDERS),
      floor = Math.max(...w().surfaces().map(s => s.y)); // prettier-ignore
    if (w().still) {
      for (let i = 0; i < many; i++) lands(add(packs[i % packs.length], ''));
      return Promise.resolve();
    }
    /* as large as there is room for, in the same pixels as everybody else */
    const size = clamp(Math.min((floor * 0.62) / u / SHIP.h, (innerWidth * 0.8) / u / SHIP.w), 0.35, 1.25);
    return new Promise(done => {
      ship = {
        k: u,
        y: Math.max(2, innerHeight * 0.03),
        at: now(),
        done,
        p: picture(
          SHIP.w * size,
          SHIP.h * size + 4,
          (s, t) => airship(s, t, name, SHIP.w * 0.51 * size, SHIP.mid * size, size, { kids: packs, tint }),
          'ship',
        ),
      };
      w().sounds.effect('engine', { x: innerWidth / 2, loud: 0.5 });
      run();
      for (let i = 0; i < many; i++)
        setTimeout(
          () => {
            if (!w() || w().gone || !ship) return;
            const g = add(packs[i % packs.length], '', {
              x: ship.x + (luck(i) - 0.5) * 100 * size * u,
              from: ship.y + SHIP.h * size * u,
            });
            lands(g);
          },
          SHIPPED * 0.24 + (i * SHIPPED * 0.44) / many,
        );
    });
  }
  const lands = g => g && (g.until = now() + VISIT + Math.random() * 8000);

  return {
    /* a viewer comes to live here, or is glad to be back */
    welcome(pack, name) {
      const g = name && [...all].find(q => q.name === name && !q.gone);
      if (g) {
        g.l.hop(30);
        all.delete(g);
        all.add(g); // now the last one who would have to go
        return g;
      }
      return add(pack, name || ' ');
    },
    raid,
    /* a little one that runs after p for a while; whoever asks moves it */
    tail(pack, look, p) {
      return new Little(w(), { pack, key: p.key, x: p.x, player: null }, { look, x: p.x, sink: 0, surface: p.key });
    },
    /* somebody wrote !jump in the chat */
    told(name, what) {
      const t = now(),
        mine = [...all].filter(g => g.name === name && !g.falls && !g.gone);
      if (!mine.length) return;
      wild = [...wild.filter(q => t - q.t < TOGETHER && q.name !== name), { t, name }];
      const join = wild.length >= 3 ? [...all].filter(g => !g.falls && !g.gone) : mine;
      if (wild.length >= 3) wild = [];
      for (const { l } of join) does(l, what);
    },
    get names() {
      return [...all].filter(g => g.name && !g.gone).map(g => g.name.trim());
    },
    get size() {
      return all.size;
    },
    /* they all go home: it was switched off */
    clear() {
      for (const g of [...all]) bye(g);
    },
  };
}
