/* The mascots in OpenCode's terminal. The whole player runs here, in the terminal's own process, and is drawn as real pictures (pixels.js), or in
   blocks where the terminal can't show any (blocks.js).

   The whole screen under the tabs is their page. A plugin can put something next to the message box and into the sidebar (a
   slot), and from there it finds out where the box, the messages and the sidebar are (ground.js). They are drawn where that
   something stands in the row of things, so lists and windows that open lie over them. */
import { BoxRenderable } from '@opentui/core';
import { Plugin } from '@opencode/plugin/tui';
import { createSheet } from './blocks.js';
import { FREE } from './cut.js';
import { folder } from './folder.js';
import {
  bandKey,
  bandOf,
  blockGrain,
  createGround,
  depths,
  dragTop,
  mergeClean,
  messagesOf,
  pageOf,
  sidebarOf,
  surface,
  under,
  underKey,
  visualSig,
} from './ground.js';
import { density, unitOf } from '../../player/util.js';
import { player as load } from './load.js';
import { createSignals } from './signals.js';
import { NOTES, hearNews, ownEntry } from './news.js';
import { openPage } from './open.js';
import { painter } from './paint.js';
import { createPixels } from './pixels.js';
import { say } from '../../plugin/src/words.js';
import { createCare } from './terminal-care.js';
import { createPanel } from './terminal-panel.js';

const BEAT = 20, // ms from one look at them to the next
  REST = 120, // and once nothing has moved for a while:
  AWAY = 500, // and while they are switched off
  CALM = 600,
  LOOKS = 1800000, // from one look whether there is a newer version to the next
  LOOK = 120, // what is behind them is looked at so often, also while they stand still
  FIND = 300, // and from one look for messages to the next
  LITTLE = 28, // rows a window has to have for more than tiny ones
  EDGE = 5, // cells at the edges of the window nobody stands on
  LEAST = 60, // drawn pixels nobody can stand on less than
  ROOM = 6, // how many rows of the list have to be over a message, for somebody on it
  HEAD = 54, // drawn pixels above the ground that belong to them; a snail with a parcel is taller and stays away
  FINE = /kitty|ghostty|foot/i; // these draw all eight parts of a cell themselves, whatever the font

export default Plugin.define({
  id: 'pixel-mascots',
  setup(ctx) {
    const player = load(),
      { renderer } = ctx,
      sheet = createSheet(player),
      pixels = createPixels(ctx),
      [stored, store] = ctx.storage.store('mascots', {
        initial: { save: null, settings: null, greeted: false, large: false, size: '', blocks: 'auto', quick: true },
      }),
      copy = v => (v ? JSON.parse(JSON.stringify(v)) : undefined);
    let hosts = [], // what stands next to the message box, the newest last
      saved = null,
      keptAt = 0,
      focused = true,
      last = '',
      page = null, // the part of the screen they live on: x, y, w, h in cells
      place = null, // where the message box is: x, y, w in cells
      side = null, // what stands in the sidebar
      list = { list: null, cards: [] }, // the messages
      foundAt = 0,
      movedAt = 0,
      paintedAt = 0,
      seen = '',
      paintedBand = null, // the band of the sheet as it was built, so what is drawn agrees with it (#3)
      paintedTop = null, // the row the drawing reaches: the band's, or higher while somebody holds a mascot (#7)
      pieces = [], // the pictures over it
      timer = null,
      hidden = false, // no message box on this page, so they are kept out of sight
      gone = false;

    /* 'pictures', or blocks: 'fine' ones for eight pixels in a cell, 'plain' ones for four quarters */
    const look = () => {
      if (stored.blocks === 'fine' || stored.blocks === 'plain') return stored.blocks;
      if (pixels.ready) return 'pictures';
      return FINE.test(`${renderer.capabilities?.terminal?.name} ${process.env.TERM} ${process.env.TERM_PROGRAM}`)
        ? 'fine'
        : 'plain';
    };
    /* tiny, small or large, as it was picked. It once was only whether they are large. Tiny stays tiny in blocks too, now
       that they have a grain of their own (#4) */
    const size = () => stored.size || (stored.large ? 'large' : 'small');
    /* how large a drawn pixel is on the screen, in a picture. In a low window small ones are tiny, or they would fill it */
    const scale = () =>
      Math.max(
        1,
        Math.round(pixels.cell()[1] / (size() === 'large' ? 2.5 : size() === 'tiny' || renderer.height < LITTLE ? 7.5 : 5)),
      );
    /* drawn pixels in a cell, across and down, and how high the world is. In blocks tiny is smaller than small: three across
       and six down, where small has two and four and large one and two (#4) */
    const grain = () => (look() === 'pictures' ? pixels.cell().map(x => x / scale()) : blockGrain(size())),
      letters = () => ({ w: grain()[0], h: grain()[1], most: 30 });
    /* and in how many steps it moves on, so that they glide: one for each pixel of the screen, or for two or three of them */
    const steps = () => (look() === 'pictures' ? [5, 4, 3, 2, 1].find(n => scale() % n === 0) : 1);
    const ground = createGround({ size: grain, page: () => page, edge: EDGE }),
      box = ground.element(() => place && { ...place, h: 3 }),
      /* the sidebar is as high as the screen: they stand on what is at its lower end */
      low = () => {
        const b = bar();
        return b && page && { x: b.x, y: Math.min(under(side), page.y + page.h), w: b.width, h: 1 };
      },
      foot = ground.element(low),
      deep = () => (page && place ? depths(page, place, low(), Math.ceil(LEAST / grain()[0])) : []),
      floors = [0, 1, 2, 3].map(i => ground.element(() => deep()[i] && { ...deep()[i], h: 1 })),
      bar = () => (side && !side.isDestroyed ? sidebarOf(side) : null),
      /* those you can see */
      messages = () => {
        const { list: l, cards } = list;
        return l && !l.isDestroyed
          ? cards.filter(b => !b.isDestroyed && b.y >= l.y + ROOM && b.y < l.y + l.height - 1).map(ground.of)
          : [];
      };
    /* a page in the browser. The address is said as well, because there may be none here */
    const visit = url => {
      openPage(url);
      ctx.ui.toast.show({ title: 'Pixel mascots', message: `Opened in your browser: ${url}`, variant: 'info' });
    };
    for (const p of player.packs) p.loose = true; // a scene behind somebody would hide the messages
    /* the screens of the player: one rect per depth region, from the band's top down to what lies there (#3) */
    const screens = () => {
      const [w, h] = grain(),
        band = paintedBand; // the ground they stand on is the band the sheet was built for, not what lies there now (#3)
      return band
        ? deep().map(q => ({
            x0: (q.x - page.x) * w,
            y0: band.top * h,
            x1: (q.x - page.x + q.w) * w,
            y1: Math.min(band.bottom, Math.max(0, q.y - page.y + 1)) * h,
          }))
        : [];
    };
    const stage = player.createStage({
      packs: player.packs,
      key: 'opencode-pixel-mascots',
      kept: { save: copy(stored.save), settings: copy(stored.settings) },
      letters: letters(),
      density: 1,
      still: () => false,
      clouds: false,
      screens,
      places: [
        { id: 'box', elements: () => (place ? [box] : []) },
        { id: 'sidebar', fresh: true, elements: () => (bar() ? [foot] : []), shut: () => [true, false] },
        { id: 'chat', fresh: true, high: true, elements: messages },
        { id: 'ceiling', fresh: true, hang: true },
        /* whoever falls lands there: the bottom of the screen is behind the message box */
        { id: 'floor', elements: () => floors.slice(0, deep().length) },
      ],
      defaults: { sound: false, size: 'small', places: ['box', 'sidebar', 'chat', 'ceiling'] },
      onKeep(kind, v) {
        saved = { ...saved, [kind]: JSON.parse(v) };
      },
      onOpen() {},
      onPanel(id, tab) {
        panel.show(tab || 'care', id);
        return true;
      },
    });
    /* the book of moments, once they are there */
    let slides = null;
    const panel = createPanel({
      ctx,
      player,
      stage,
      pixels,
      look,
      own: () => ({ size: size(), blocks: stored.blocks || 'auto', quick: stored.quick !== false }),
      setOwn: change => store(d => void Object.assign(d, change)),
      update: () => update(),
      notes: () => visit(NOTES),
      open: url => visit(url),
      slides: () => slides,
    });

    const care = createCare({
      ctx,
      player,
      stage,
      shown: () => stored.quick !== false,
      hide: () => store(d => void (d.quick = false)),
      open: id => panel.show('care', id),
    });

    /* ---- a newer version, which OpenCode finds by itself and can install from here ---- */
    let news = null, // what is still to be told: at first nobody is there to hear it
      newsTimer = null,
      installed = '';
    const where = () => ctx.location ?? ctx.data.location.default(),
      toast = (message, variant) => ctx.ui.toast.show({ title: 'Pixel mascots', message, variant });
    const lookNews = async () => {
      clearTimeout(newsTimer);
      try {
        const x = ownEntry((await ctx.client.plugin.list({ location: where() })).data);
        /* what was installed meanwhile runs after the next start, so here nothing is new anymore */
        if (x) news = installed ? { ...x, version: installed, outdated: false } : x;
      } catch {
        /* an older OpenCode, or it is just going */
      }
      if (!gone) newsTimer = setTimeout(lookNews, LOOKS);
    };
    newsTimer = setTimeout(lookNews, 15000);
    const update = async () => {
      if (panel.updating) return;
      panel.updating = true;
      panel.told = '';
      try {
        const location = where(),
          x = ownEntry((await ctx.client.plugin.list({ location })).data);
        if (x?.outdated) await ctx.client.plugin.update({ location, targets: [x.target] });
        installed = x?.version || 'done';
        panel.told = 'The new version is installed. Start OpenCode again to see it.';
        toast(panel.told, 'success');
        await lookNews();
      } catch (e) {
        panel.told = `The update did not work: ${e?.message || e}`;
        toast(panel.told, 'error');
      }
      panel.updating = false;
    };

    /* ---- what OpenCode is doing ---- */
    const { session } = ctx.data;
    const current = () => {
      const r = ctx.ui.router.current();
      return r.type === 'session' ? r.sessionID : null;
    };
    const signals = createSignals({
      current,
      parentOf: id => session.get(id)?.parentID || null,
      waiting: () => {
        const here = current();
        return (here ? session.family(here) : []).filter(
          id => session.permission.list(id)?.length || session.form.list(id)?.length,
        );
      },
      onMoment: kind => stage.moment(kind),
    });
    const ends = [ctx.data.listen(({ details }) => signals.hear(details.type, details.data))];
    const on = (name, fn) => {
      renderer.on(name, fn);
      ends.push(() => renderer.off(name, fn));
    };
    on('focus', () => (focused = true));
    on('blur', () => (focused = false));
    /* that a key was pressed. Which one isn't looked at */
    const key = k => {
      if (k.eventType !== 'release' && !panel.open) stage.typing();
    };
    renderer.keyInput.on('keypress', key);
    ends.push(() => renderer.keyInput.off('keypress', key));

    /* the colour the mascots sit on: prefer the nearest real background the terminal painted (surface/parent),
       then the theme base. Throw-safe so a missing theme object never breaks the beat (#13). */
    const behind = () => {
      try {
        // nearest opaque surface behind our hosts (like terminal-panel.js ground()), then theme base.
        for (const host of [...hosts].reverse()) {
          for (let up = host?.parent; up; up = up.parent) {
            const v = surface(up);
            if (v !== null) return v;
          }
        }
        const theme = typeof ctx.theme?.surface === 'function' ? ctx.theme.surface('dialog') : ctx.theme;
        return surface({ backgroundColor: theme?.background?.base }) ?? surface({ backgroundColor: ctx.theme?.background?.base });
      } catch {}
      return 0xff000000;
    };
    /* A cell past the sidebar wall sits on the sidebar's own opaque panel, not the log's near-black `behind()`
       (#14). A cell in the log above the composer boundary sits on the log/theme background, not the composer's
       dark surface — the composer is the nearest opaque ancestor but is visually below that row (#18). The bar()
       x-range guard stays first so sidebar columns are unchanged. Throw-safe like behind(). */
    const behindAt = (col, row) => {
      try {
        const b = bar();
        if (b && col >= b.x && col < b.x + b.width) return surface(b) ?? behind();
        if (Number.isFinite(row)) {
          const sources = [place?.y, (page && paintedBand) ? page.y + paintedBand.low - 1 : undefined].filter(Number.isFinite);
          const top = sources.length ? Math.max(...sources) : undefined;
          if (Number.isFinite(top) && row < top) return (surface({ backgroundColor: ctx.theme?.background?.base }) ?? behind());
        }
      } catch {}
      return behind();
    };
    /* theme identity for invalidation: a theme switch changes the default bg (and the palette behind the band)
       but nothing in the old geometry/visual key moves on picture-covered cells (#10 skips them), so include the
       theme mode + base bg (and the sidebar surface) so the sheet and glyph-fg cache re-bake on theme change (#13, #14).
       Sample behindAt on a sidebar column and past it at a row above any composer boundary, so themeKey covers every
       colour behindAt can return: sidebar surface, log/theme base, and the opaque host surface behind() (#15, #18). */
    const themeKey = () => {
      try {
        const high = -1e9; // above any finite composer boundary, so behindAt's `row < top` branch is exercised
        return `${ctx.themeMode ?? ''}:${behind()}:${behindAt(bar()?.x ?? Infinity, high)}:${behindAt(Infinity, high)}`;
      } catch {
        return String(ctx.themeMode ?? '');
      }
    };
    /* How high above the message box their band has to reach: the tallest one here, whether family or visiting, so
       friends are not clipped out before somebody is dragged (#17). HEAD keeps the old minimum for an empty house,
       and unitOf knows no 'tiny' — it would fall through to huge — so tiny keeps small's unit (#4). */
    const headroom = () => {
      let high = HEAD * (size() === 'tiny' ? 1 : unitOf(size()));
      const scale = density(); // their heights are in CSS pixels, the band is in drawn pixels
      for (const p of stage.store?.world?.pets || []) {
        const crest = p.pack?.moves?.fly ? p.crest : 0;
        if (Number.isFinite(p.high)) high = Math.max(high, p.high * scale);
        if (Number.isFinite(crest)) high = Math.max(high, crest * scale);
      }
      return high + grain()[1]; // one row of room, for the strict height check in reach()
    };
    /* the strip of the page that is theirs, from the top of the message box up to the tallest of them */
    const strip = () => bandOf(page, place, grain(), headroom(), bar()?.x || 0);
    /* a cheap sampled fingerprint of what OpenCode has drawn behind the band (#8).
       Prefer the validated post-composite snapshot (pixels.clean). Never sample the renderAfter hook
       buffer (node-local/pre-composite, #13) — if no clean snapshot exists, return '' so the key
       degrades to geometry/theme only rather than fingerprinting a dark buffer. */
    const sample = (band, top) => {
      try {
        const wall = band.wall ? page.x + band.wall / grain()[0] : 0;
        const buf = pixels.clean;
        if (buf) return visualSig(buf, page, band, top, wall);
        return '';
      } catch {
        return '';
      }
    };

    const unwrap = target => {
      let src = target;
      if (src && typeof src.withBuffers === 'function') {
        let inner = null;
        try {
          src.withBuffers(b => {
            inner = b;
          });
        } catch {}
        if (inner) src = inner;
      }
      return src && src.width ? src : null;
    };
    let hostBufs = []; // renderAfter node-local buffers from both hosts, so neither can be baked (#13, #14)
    /* Capture the last completed (post-composite) frame between beats (#13). The renderAfter hook's
       buffer is node-local/pre-composite (dark/cleared) and must not be baked as the sprite backdrop.
       A rejected/absent snapshot leaves pixels.clean unset so pixels.under() falls back to region base. */
    const captureFrame = (band, top) => {
      try {
        const full = unwrap(renderer.currentRenderBuffer);
        const hookBufs = hostBufs;
        hostBufs = [];
        const clean = mergeClean(full, hookBufs, {
          width: renderer.width,
          height: renderer.height,
          band,
          pageY: page?.y || 0,
        });
        if (clean) pixels.clean = clean;
        else pixels.clean = null;
      } catch {
        hostBufs = [];
        pixels.clean = null;
      }
    };

    /* ---- on the screen. from: what lies in the sidebar is drawn later, from the band's wall on ---- */
    const draw = (buf, from = 0) => {
      const { x, y } = page,
        pictures = look() === 'pictures',
        band = paintedBand; // the band of the sheet as it was built, not of what lies there now, so its edges do not flicker (#3)
      if (!band) return;
      try {
        // Keep refs to the renderAfter node-local buffers so captureFrame() can reject them (#13, #14).
        const own = unwrap(buf);
        if (own) hostBufs.push(own);
      } catch {}
      const [cw, ch] = grain().map(v => v * steps()),
        wall = band.wall ? x + band.wall / grain()[0] : 0,
        low = from ? band.bottom : band.low,
        top = paintedTop ?? band.top, // the sheet was built to reach this row: the band's, or the held mascot's (#7)
        [cell, text] = painter(buf, x, y, from ? wall : 0, { top, low });
      if (pictures) {
        pixels.show(
          buf,
          pieces.filter(q => (from ? q.x >= wall : !wall || q.x < wall)),
          x,
          y,
        );
        if (!covered()) sheet.words(text);
      } else
        sheet.show(cell, text, (cx, cy) => behindAt(x + cx, y + cy), look() === 'fine', {
          top: top * ch,
          low: low * ch,
          from: from ? band.wall : 0,
          to: from ? page.w * cw : band.wall || page.w * cw,
        });
    };
    /* ---- next to the message box ---- */
    const host = (id, find) => () => {
      const box = new BoxRenderable(renderer, {
        id: `pixel-mascots-${id}`,
        position: 'absolute',
        left: 0,
        top: 0,
        width: id === 'top' ? '100%' : 1,
        height: 1,
        renderAfter(buf) {
          if (box !== hosts.at(-1)) return;
          place = find(box);
          if (!place) {
            /* no message box on this page: forget the old one, so nobody stands on it (#137) */
            page = null;
            return;
          }
          page = pageOf(box, renderer.width, renderer.height, look() === 'pictures' ? FREE : 0);
          /* no screen found: they paint nowhere, rather than over the tabs and the messages (#137) */
          if (page) draw(buf);
        },
      });
      box.grips = [];
      hosts.push(box);
      if (id !== 'top') return box;
      /* takes no room itself; OpenCode leaves out what has no height, but not what lies in it */
      const flat = new BoxRenderable(renderer, { width: '100%', height: 0 });
      flat.add(box);
      return flat;
    };
    ends.push(
      ctx.ui.slot({ prepend: 'session.composer.top', render: host('top', b => ({ x: b.x, y: b.y, w: b.width, h: b.height })) }),
      ctx.ui.slot({
        prepend: 'prompt.footer',
        render: input => {
          if (input.sessionID) return null;
          return host('home', b => {
            /* the row under the box is part of the same thing as the box itself */
            let up = b.parent;
            while (up && up.y >= b.y - 1) up = up.parent;
            return up && { x: up.x, y: up.y, w: up.width, h: up.height };
          })();
        },
      }),
      ctx.ui.slot({
        prepend: 'sidebar.footer',
        render() {
          const box = (side = new BoxRenderable(renderer, {
            id: 'pixel-mascots-sidebar',
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: 1,
            renderAfter(buf) {
              if (box === side && page && place && bar()) draw(buf, bar().x);
            },
          }));
          box.grips = [];
          const flat = new BoxRenderable(renderer, { width: '100%', height: 0 });
          flat.add(box);
          return flat;
        },
      }),
      ctx.ui.slot({ append: 'sidebar.content', render: () => care.render() }),
    );

    /* ---- the pointer: something clear lies over each mascot and moves along ---- */
    let held = null;
    const point = (type, e, button = 0) =>
      strip() && stage.point(type, (e.x - page.x + 0.5) * grain()[0], (e.y - page.y + 0.5) * grain()[1], button);
    const grip = box => {
      const g = new BoxRenderable(renderer, {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1,
        height: 1,
        onMouse(e) {
          if (e.type === 'scroll') return;
          if (e.type === 'down') {
            held = g;
            point('down', e, e.button);
          } else if (e.type === 'up' || e.type === 'drag-end') {
            if (held) point('up', e, e.button);
            held = null;
          } else if (e.type === 'out') held || stage.point('out');
          else if (e.type !== 'drop') point('move', e);
          e.preventDefault();
          e.stopPropagation();
        },
      });
      box.add(g);
      box.grips.push(g);
      return g;
    };
    const lay = (box, from = 0) => {
      const l = player.hits().filter(q => (q.x + q.w) / grain()[0] > from),
        [w, h] = grain();
      /* moving them makes OpenCode draw everything again, even to where they are */
      const now = `${l.map(q => [q.x, q.y, q.w, q.h, q.dots].map(v => (v > 0 ? Math.round(v) : v)))} ${page.x} ${page.y} ${box.x} ${box.y} ${[w, h]} ${look()}`;
      if (box.laid === now) return;
      box.laid = now;
      l.forEach((q, i) => {
        const g = box.grips[i] || grip(box),
          written = q.dots && look() !== 'pictures',
          [x, y] = written ? sheet.dots({ x: q.x + 4, y: q.y + 4, size: q.w - 8 }) : [Math.floor(q.x / w), Math.floor(q.y / h)];
        g.visible = true;
        g.left = page.x - box.x + x;
        g.top = page.y - box.y + y;
        g.width = written ? 5 : Math.max(1, Math.ceil((q.x + q.w) / w) - x);
        g.height = written ? 1 : Math.max(1, Math.ceil((q.y + q.h) / h) - y);
      });
      box.grips.slice(l.length).forEach(g => (g.visible = false));
    };

    /* A window of OpenCode's own darkens everything behind it, but not a picture, which leaves a hole. So they wait */
    const covered = () => ctx.keymap.mode.current() === 'modal';
    const cut = visual => {
      const back = pixels.under(
        page.x,
        page.y,
        page.w,
        page.h,
        behindAt,
        /* what lies under them: the messages scrolled, the sidebar moved, a window opened over all of it, and what
           was drawn behind the band — a highlight that changed recuts from fresh glyph-fg decisions (#6, #8) */
        underKey({ page, place, scrollTop: list.list?.scrollTop, covered: covered(), side: bar(), visual, theme: themeKey() }),
      );
      const band = paintedBand; // the band of the sheet being cut, as it was built (#3)
      if (!band) return [];
      const top = paintedTop ?? band.top, // the rows the sheet was built to reach (#7)
        [, ch] = grain().map(v => v * steps()),
        painted = sheet.painted,
        wall = band.wall ? page.x + band.wall / grain()[0] : 0,
        part = (low, side) =>
          pixels
            .cut(
              { ...painted, rows: [Math.max(painted.rows[0], top * ch), Math.min(painted.rows[1], low * ch)] },
              scale() / steps(),
              0,
              back,
              wall,
            )
            .filter(q => (side ? !wall || q.x >= wall : !wall || q.x < wall));
      return wall ? [...part(band.low, false), ...part(band.bottom, true)] : part(band.low, false);
    };
    const beat = () => {
      const t0 = performance.now();
      hosts = hosts.filter(b => !b.isDestroyed);
      const box = hosts.at(-1);
      let moves = false;
      if (!box) place = null;
      if (side?.isDestroyed) side = null;
      if (box && !place) box.requestRender();
      if (box && t0 - foundAt > FIND) {
        foundAt = t0;
        list = messagesOf(box);
      }
      const msgs = list; // the messages, before the scene below takes the name
      let band = box ? strip() : null;
      // Sample the last completed composed frame (post-composite) before building this beat (#13).
      if (band) captureFrame(band, band.top);
      else {
        hostBufs = [];
        pixels.clean = null;
      }
      if (!band) {
        /* no message box host on this page: they paint and fall nowhere, rather than off a stale floor (#137) */
        paintedBand = null;
        paintedTop = null;
        if (page || place || pieces.length || seen || last) {
          page = null;
          place = null;
          pieces = [];
          seen = last = '';
          moves = true;
        }
        if (!hidden) {
          hidden = true;
          stage.hide();
        }
      } else {
        if (hidden) {
          hidden = false;
          stage.show();
        }
        /* the band of this beat goes in before the stage looks, so the ground it finds, the scene and the clip are one band (#3) */
        paintedBand = band;
        stage.state(signals.read());
        const cells = grain();
        stage.letters(letters());
        stage.density(steps());
        const before = stage.store?.world?.pets?.length || 0;
        const list = stage.beat({ width: Math.floor(page.w * cells[0]), height: Math.floor(page.h * cells[1]), focused });
        /* somebody moved in during this beat: they were measured against the band from before they arrived.
           Forget the surfaces and rebuild the band for the whole house, so a tall friend lands inside it (#17) */
        const world = stage.store?.world;
        if (world && world.pets.length !== before) {
          world.measured = 0;
          band = strip();
          paintedBand = band;
        }
        /* a mascot under the pointer may be above the band: the drawing reaches its top, and no further, so it
           renders whole instead of being clipped away (#7, #9). Airborne self-motion (jump/leap/flap/fall/throw) too; grounded pets stay
           band, so the newest messages stay uncovered (#137) */
        paintedTop = dragTop(
          band,
          cells[1],
          (stage.store?.world?.pets || []).filter(p => p.held || p.air).map(p => p.canvas.getBoundingClientRect().top),
        );
        /* pictures are baked against what lies behind them, so a change there — a hover that only lightens a box or a
           row, no geometry moved — has to rebuild and recut too, or the stale pieces are stamped over the new
           highlight (#8). Blocks read the live screen as they draw, so they need no signature */
        const pictures = look() === 'pictures',
          visual = pictures && !covered() ? sample(band, paintedTop) : '';
        /* everything that moves the band or the scene, in one key: a piece left out leaves the sheet built
           against geometry that moved on, and the draws flicker (#6) */
        const now = bandKey({
          sign: player.sign(list, steps()),
          page,
          place,
          look: look(),
          covered: covered(),
          cells,
          band: { ...band, top: paintedTop }, // the drawn extent, the band's or the held mascot's (#7), in the key
          scrollTop: msgs.list?.scrollTop,
          side: bar(),
          visual,
          theme: themeKey(), // a theme/default-bg change re-bakes immediately even where picture cells hide it (#10, #13)
        });
        if (now !== seen) {
          seen = now;
          paintedAt = t0;
          sheet.clear(page.w, page.h, cells, steps());
          sheet.scene(list, look() === 'pictures');
          pieces = look() === 'pictures' && !covered() ? cut(visual) : [];
          const looks = `${sheet.sum()} ${page.y} ${place.x} ${place.y} ${look()} ${band.top} ${band.low} ${band.bottom} ${band.wall} ${pieces.map(q => [q.x, q.y, q.key])}`;
          moves = looks !== last;
          last = looks;
        }
        lay(box);
        if (side) lay(side, bar()?.x || 0);
        if (moves || (pictures && pieces.length)) box.requestRender();
        if (!stored.greeted && stage.store && !stored.settings?.pets?.length) {
          /* new here: the panel asks who moves in. Only once, and after that there is /mascots */
          store(d => (d.greeted = true));
          panel.show('care');
        }
      }
      if (!slides && stage.store?.world)
        slides = player.createSlides({ store: stage.store, t: say, dir: folder(undefined, undefined, 'terminal-book') });
      if (news && stage.store?.world) {
        hearNews(stage.store, news);
        news = null;
      }
      moves = panel.beat() || moves;
      care.beat();
      if (saved && t0 - keptAt > 1000) keep();
      if (moves) movedAt = t0;
      /* a picture of theirs lasts longer than a beat, so one without a change is no rest yet. And OpenCode gets its share */
      const took = performance.now() - t0;
      if (!gone)
        timer = setTimeout(
          turn,
          Math.max(5, took, (t0 - movedAt < CALM ? BEAT : stage.store?.settings.on === false ? AWAY : REST) - took),
        );
    };
    const turn = () => {
      try {
        beat();
      } catch (e) {
        /* they must never take OpenCode down with them */
        gone = true;
        ctx.ui.toast.show({ title: 'Pixel mascots', message: `They stopped: ${e?.message || e}`, variant: 'warning' });
      }
    };
    const keep = () => {
      const now = saved;
      saved = null;
      keptAt = performance.now();
      return store(d => void Object.assign(d, now));
    };
    timer = setTimeout(turn, BEAT);

    ctx.keymap.layer(() => ({
      mode: 'global',
      commands: [
        {
          id: 'pixel-mascots.panel',
          title: 'Pixel mascots',
          description: 'Feed them, dress them up, and their settings',
          group: 'Pixel mascots',
          palette: true,
          slash: { name: 'mascots' },
          run: () => panel.show(),
        },
        {
          id: 'pixel-mascots.feed',
          title: 'Feed the mascots',
          description: 'Everybody who is here gets a snack',
          group: 'Pixel mascots',
          palette: true,
          slash: { name: 'feed' },
          run() {
            if (!care.feed())
              ctx.ui.toast.show({
                title: 'Pixel mascots',
                message:
                  stage.store?.settings.on === false
                    ? 'All of them are away. /mascots brings them back.'
                    : 'No snacks left. Finished answers earn more.',
                variant: 'info',
              });
          },
        },
      ],
    }));
    return () => {
      gone = true;
      clearTimeout(timer);
      clearTimeout(newsTimer);
      if (saved) keep();
      for (const end of ends) end?.();
      for (const b of hosts) b.isDestroyed || b.destroy();
      slides?.stop();
      stage.stop();
      pixels.stop();
    };
  },
});
