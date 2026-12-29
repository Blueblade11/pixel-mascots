/* What Dunk sounds like: a drake, who has a soft reedy voice and not a quack like his mother, and who would never raise it. Frames are
   those of the animation itself, see player/sound.js. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  /* It starts closed, opens, and closes again: "raeb". It rattles a little in the middle, and it never gets loud */
  const BILL = [[720, 260, 1], [1580, 380, 0.7], [2700, 600, 0.3]]; // prettier-ignore
  const say = (k, at, d, lo, hi = lo, { held, g = 1 } = {}) => {
    const env = held ? k.SWELL : [[0, 0.35], [0.25, 1], [0.7, 0.8], [1, 0]], // prettier-ignore
      f = [[0, lo], [0.35, hi], [0.7, hi * 0.98], [1, lo * 0.86]]; // prettier-ignore
    return [
      k.chip(at, d, f, { w: k.throat(hi, BILL, 0.35), vib: held ? [5, 0.25] : [0, 0], env, g: 1.1 * g }),
      k.chip(at, d, 2100, { w: 'noise', env, g: 0.08 * g }),
    ];
  };
  const talk = (k, l, loud = 0.55) => k.mix(l.map(([at, d, lo, hi, o]) => say(k, at, d, lo, hi, o)), { loud, echo: [0.08, 0.16] }); // prettier-ignore
  const bell = (k, at, f, d = 0.5, g = 1) => [
    k.chip(at, d, f, { w: k.TRI, env: k.FADE, g }),
    k.chip(at, d * 0.4, f * 3, { w: k.TRI, env: k.DOWN, g: 0.25 * g }),
  ];
  /* his things come out of the puddle, and go back in: under, and up again with it */
  const dips = { 11: 'splash', 20: 'bubbles', 27: 'drip' },
    back = { 24: 'drip', 14: 'splash' };
  const meal = { 6: 'peck', 22: 'peck', 38: 'peck', 58: 'rustle', 76: 'glad' };
  PIXEL_MASCOTS.dunk.sounds = {
    hello: 'raeb',
    calls: ['raeb', 'oh'], // his bill opens for these, so whenever you see that you hear it
    little: 'peep',
    /* when his bill is open for what comes out of it: [from, for how long, how far] in seconds */
    mouth: {
      hm: [[0, 0.1, 0.25], [0.13, 0.16, 0.3]],
      glad: [[0, 0.1, 0.4], [0.13, 0.1, 0.4], [0.26, 0.2, 0.5]],
      raeb: [[0, 0.24, 0.6]],
      oh: [[0, 0.2, 0.6]],
      sorry: [[0, 0.14, 0.3], [0.18, 0.26, 0.3]],
      chuckle: [[0, 0.07, 0.3], [0.1, 0.07, 0.3], [0.2, 0.1, 0.4]],
    }, // prettier-ignore
    tone: 62,
    sing: (k, n, d) => k.chip(0, d, [[0, k.note(n) * 0.95], [Math.min(0.5, 0.06 / d), k.note(n)], [1, k.note(n)]], { w: k.throat(k.note(n), BILL, 0.6), vib: [5, 0.18], env: k.sung(d) }), // prettier-ignore
    make: {
      raeb: k => talk(k, [[0, 0.24, 233, 294]], 0.65), // prettier-ignore
      /* "good day" */
      hallo: k => talk(k, [[0, 0.11, 247, 262], [0.14, 0.24, 294, 330]], 0.6), // prettier-ignore
      hm: k => talk(k, [[0, 0.1, 208, 220], [0.13, 0.16, 220, 247]], 0.45), // prettier-ignore
      glad: k => talk(k, [[0, 0.1, 262, 294], [0.13, 0.1, 294, 330], [0.26, 0.2, 330, 392]]), // prettier-ignore
      sorry: k => talk(k, [[0, 0.14, 262, 247], [0.18, 0.26, 233, 208]], 0.45), // prettier-ignore
      oh: k => talk(k, [[0, 0.2, 330, 523]], 0.6), // prettier-ignore
      ohdear: k => talk(k, [[0, 0.14, 392, 440], [0.18, 0.12, 330, 349], [0.36, 0.14, 392, 440], [0.54, 0.12, 330, 349]]), // prettier-ignore
      chuckle: k => talk(k, [[0, 0.07, 262, 277], [0.1, 0.07, 247, 262], [0.2, 0.1, 262, 294]], 0.45), // prettier-ignore
      yawn: k => talk(k, [[0, 0.95, 196, 311, { held: 1 }]], 0.5), // prettier-ignore
      /* he is only clearing his throat, twice */
      ahem: k => k.mix([[0, 0.12, 196], [0.24, 0.2, 220]].map(([t, d, f]) => [say(k, t, d, f, f * 1.06), k.chip(t, d * 0.7, 1500, { w: 'noise', env: k.SWELL, g: 0.35 })]), { loud: 0.55 }), // prettier-ignore
      tut: k => k.mix([0, 0.19].map(t => [k.chip(t, 0.03, [[0, 1500], [1, 2600]], { w: k.TRI, env: k.DOWN }), k.chip(t, 0.02, 5200, { w: 'noise', env: k.DOWN, g: 0.6 })]), { loud: 0.5 }), // prettier-ignore
      peck: k => k.mix([0, 0.1].map(t => [k.chip(t, 0.04, 1900, { w: 'noise', env: k.DOWN, g: 0.7 }), k.chip(t, 0.05, 330, { w: k.TRI, env: k.DOWN })]), { loud: 0.45 }), // prettier-ignore
      sneeze: k => k.mix([say(k, 0, 0.18, 247, 392), k.chip(0.24, 0.2, [[0, 7000], [1, 1800]], { w: 'noise', env: k.DOWN, g: 0.9 }), say(k, 0.24, 0.12, 440, 330)], { loud: 0.6 }), // prettier-ignore
      snap: k => k.mix([k.chip(0, 0.05, [[0, 3200], [1, 5200]], { w: 'metal', env: k.DOWN }), k.chip(0.07, 0.05, 6200, { w: 'metal', env: k.DOWN, g: 1.2 })], { loud: 0.5 }), // prettier-ignore
      /* thin porcelain, and a spoon that goes round in it */
      cup: k => k.mix([0, 0.12, 0.22].flatMap((t, i) => bell(k, t, [2093, 2349, 2217][i], 0.16, 0.8)), { loud: 0.4, echo: [0.05, 0.2] }), // prettier-ignore
      glass: k => k.mix(bell(k, 0, 1760, 0.9), { loud: 0.45, echo: [0.09, 0.3] }),
      peep: k => k.mix([[0, 1319, 1760], [0.1, 1480, 1976]].map(([t, a, b]) => k.chip(t, 0.07, [[0, a], [1, b]], { duty: 0.25, env: k.FADE })), { loud: 0.4 }), // prettier-ignore
      /* a key turning in brass, tooth by tooth */
      wound: k => k.mix(Array.from({ length: 9 }, (_, i) => k.chip(i * 0.085, 0.03, 1500 + (i % 3) * 260, { w: 'metal', env: k.DOWN, g: 0.8 })), { loud: 0.45 }), // prettier-ignore
      /* the kettle: it thinks about it first */
      kettle: k => k.mix([k.chip(0, 0.7, [[0, 900], [0.6, 1650], [1, 1700]], { duty: 0.5, vib: [11, 0.3], env: k.SWELL }), k.chip(0, 0.7, 4200, { w: 'noise', env: k.SWELL, g: 0.5 })], { loud: 0.45 }), // prettier-ignore
      stamp: k => k.mix([k.chip(0, 0.09, [[0, 190], [1, 70]], { w: k.TRI, env: k.DOWN, g: 1.6 }), k.chip(0, 0.04, 1700, { w: 'noise', env: k.DOWN, g: 0.6 })], { loud: 0.55 }), // prettier-ignore
      /* along the cob like a typewriter: seven keys, all but the last alike */
      kernels: k => k.mix(Array.from({ length: 7 }, (_, i) => [k.chip(i * 0.1, 0.03, 2400 + (i % 2) * 300, { w: 'noise', env: k.DOWN, g: 0.8 }), k.chip(i * 0.1, 0.03, 420 + (i % 3) * 40, { w: k.TRI, env: k.DOWN })]), { loud: 0.45 }), // prettier-ignore
      /* the end of the row, and the carriage goes back */
      row: k => k.mix([bell(k, 0, 1976, 0.35, 0.9), k.chip(0.1, 0.2, [[0, 700], [1, 2600]], { w: 'noise', env: k.SWELL, g: 0.4 })], { loud: 0.4 }), // prettier-ignore
      plop: k => k.mix([k.chip(0, 0.1, [[0, 260], [0.4, 180], [1, 620]], { w: k.TRI, env: k.DOWN, g: 1.4 }), k.chip(0.04, 0.09, 2600, { w: 'noise', env: k.DOWN, g: 0.4 })], { loud: 0.5 }), // prettier-ignore
      /* it takes a while until it has finished */
      wobble: k => k.mix(Array.from({ length: 5 }, (_, i) => k.chip(i * 0.13, 0.13, [[0, 190], [0.5, 300 - i * 18], [1, 190]], { w: k.TRI, env: k.SWELL, g: 1.4 - i * 0.25 })), { loud: 0.5 }), // prettier-ignore
    },
    cues: {
      preen: again([12, 24, 38], 'rustle'),
      yawn: { 8: 'yawn' },
      flap: again([14, 26], 'flap'),
      drip: { 8: 'rustle', 16: 'splat', 24: 'drip', 32: 'drip', 44: 'hm' },
      snail: { 26: 'raeb', 124: 'glad' },
      watch: { 14: 'snap', 22: 'tick', 28: 'tick', 34: 'tick', 40: 'oh' },
      dust: again([6, 16, 26, 36, 46], 'rustle'),
      sneeze: { 8: 'sneeze', 48: 'sorry' },
      bow: { 34: 'hallo' },
      stones: { 27: 'whoosh', 40: 'drip', 48: 'drip', 56: 'drip', 66: 'gulp', 80: 'hm' },
      puddle: { 32: 'hop', 50: 'splash', 64: 'splash', 78: 'splash', 88: 'oh' },
      wake: { 4: 'oh', 15: 'hop', 40: 'hm' },
      stretch: { 10: 'creak', 34: 'creak', 48: 'yawn' },
      call: { 5: 'raeb', 14: 'raeb', 34: 'peep', 42: 'peep', 50: 'peep' },
      thanks: { 15: 'hm', 24: 'peep', 29: 'hm', 38: 'peep', 43: 'hm', 52: 'peep' },
      wave: { 4: 'hallo' },
      cough: { 10: 'ahem' },
      ask: { 5: 'hm' },
      knock: again([8, 16, 24], 'knock'),
      card: { 20: 'hm', 44: 'rustle' },
      party: { 26: 'glass', 32: 'glad' },
      dance: { 2: 'waltz' },
      cheer: { 4: 'glad' },
      proud: { 10: 'glad', 58: 'chuckle' },
      count: { 18: 'hm', 35: 'hm', 53: 'hm', 100: 'glad' },
      sorry: { 8: 'sorry', 56: 'sorry' },
      dizzy: { 0: 'oh' },
      faint: { 23: 'oh', 27: 'thump', 60: 'hm' },
      rain: { 10: 'drip', 26: 'drip', 42: 'drip', 58: 'drip', 74: 'drip' },
      hearts: { 8: 'chuckle' },
      kiss: { 22: 'pop', 36: 'chuckle' },
      ruffle: { 4: 'oh', 14: 'rustle', 26: 'rustle', 40: 'rustle', 58: 'hm' },
      duck: { 14: 'whoosh', 18: 'thump', 42: 'hm' },
      drag: { 1: 'oh' },
      fall: { 0: 'oh' },
      land: { 2: 'thump', 26: 'hm' },
      shaken: again([0, 12], 'oh'),
      woozy: { 6: 'sorry', 54: 'hm' },
      jump: { 6: 'hop', 22: 'thump' },
      leap: { 10: 'hop', 20: 'oh' },
      dive: { 4: 'hop', 10: 'splat', 30: 'bubbles', 48: 'bubbles', 79: 'thump', 96: 'sorry' },
      fly: { 1: 'flap', 13: 'flap', 25: 'flap', 37: 'flap' },
      dine: { 5: 'peck', 22: 'peck', 38: 'peck' },
      tunes: { 0: 'musicbox' },
      run: { 20: 'sorry' }, // he is in people's way, he thinks
      flee: { 4: 'ohdear', 28: 'ohdear' },
      takeoff: { 9: 'flap', 16: 'flap' },
      touchdown: { 6: 'flap', 13: 'splash' },
      give: { 20: 'thump', 34: 'hallo' },
      take: { 15: 'hm' },
      coin: { 14: 'splash', 26: 'splash', 38: 'coin', 46: 'glad' },
      ...Object.fromEntries(['eat', 'eat-sandwich', 'eat-tart'].map(a => [a, meal])),
      'eat-peas': { 7: 'peck', 14: 'pop', 31: 'peck', 38: 'pop', 55: 'peck', 62: 'pop', 86: 'glad' },
      'eat-corn': { 8: 'kernels', 20: 'kernels', 32: 'row', 41: 'kernels', 53: 'kernels', 65: 'row', 82: 'rustle', 92: 'glad' },
      'eat-biscuit': { 8: 'snap', 25: 'drip', 37: 'peck', 48: 'hm', 64: 'snap', 81: 'drip', 91: 'oh', 95: 'plop', 104: 'peck', 120: 'chuckle' },
      'eat-jelly': { 9: 'wobble', 28: 'hallo', 50: 'wobble', 80: 'gulp', 87: 'gulp', 95: 'wobble', 112: 'chuckle' },
      drink: { 12: 'gulp', 36: 'gulp', 60: 'glad' },
      tummy: { 7: 'tummy', 26: 'sorry' },
      hungry: { 10: 'hm', 60: 'tummy' },
      beg: { 6: 'hm', 40: 'sorry' },
      table: { 14: 'glass', 50: 'sorry' },
      full: { 34: 'hm', 64: 'chuckle' },
      ball: { 24: 'knock', 40: 'knock', 54: 'glad' },
      grow: { 6: 'levelup', 20: 'squeak', 32: 'glad' },
      well: { 6: 'glad' },
      sing: again([2, 14, 26, 38], 'hm'),
      scared: { 1: 'ohdear' },
      ko: { 0: 'oh', 21: 'thump', 34: 'rustle' },
      getup: { 14: 'rustle', 38: 'hm' },
      hero: { 4: 'fanfare', 24: 'heroic' },
      slip: { 0: 'oh', 14: 'flap', 38: 'thump', 84: 'chuckle' },
      homage: { 12: 'hallo' },
      fiddle: { 0: 'part' },
      bows: { 10: 'hallo' },
      glove: { 12: 'rustle', 42: 'pop', 60: 'ahem' },
      spare: { 4: 'oh', 38: 'pop' },
      yours: { 30: 'pop', 46: 'glad' },
      tuts: { 8: 'tut', 22: 'tut' },
      after: { 14: 'hallo' },
      flake: { 13: 'twinkle', 42: 'hm', 68: 'sorry' },
      snowduck: { 6: 'snow', 22: 'snow', 38: 'snow', 62: 'glad' },
      skate: { 1: 'waltz', 2: 'ice', 32: 'ice' },
      off: { 6: 'wound', 28: 'yawn' },
      rabbit: { 24: 'hm', 30: 'raeb', 66: 'whoosh', 72: 'oh', 104: 'chuckle' },
      clockwork: { 14: 'wound', 24: 'musicbox', 56: 'peck', 104: 'clink', 110: 'powerdown', 128: 'chuckle' },
      cargo: {
        6: 'waves',
        42: 'oh',
        50: 'squeak',
        64: 'squeak',
        78: 'squeak',
        92: 'squeak',
        100: 'glad',
        112: 'squeak',
        146: 'thump',
      },
      hook: { 40: 'clink', 46: 'oh', 72: 'bell', 78: 'chuckle', 115: 'thump' },
      vault: { 22: 'hop', 44: 'clatter', 48: 'coin', 56: 'coin', 70: 'coin', 86: 'clatter', 97: 'gulp', 112: 'glad' },
      agent: { 12: 'spy', 72: 'slide', 82: 'pop', 114: 'hm' },
      decoy: { 28: 'hallo', 64: 'romance', 101: 'knock', 114: 'oh', 130: 'sorry' },
      detective: { 12: 'pop', 24: 'suspense', 110: 'oh', 136: 'chuckle' },
      fog: { 6: 'romance', 72: 'hm', 92: 'engine', 104: 'hm', 150: 'sorry' },
      shield: { 28: 'whoosh', 48: 'knock', 58: 'knock', 68: 'knock', 76: 'knock', 84: 'knock', 108: 'hallo' },
      lake: { 22: 'splash', 38: 'splash', 60: 'drip', 74: 'romance', 118: 'oh', 124: 'sorry' },
      band: { 16: 'evensong', 42: 'waves', 96: 'hm', 104: 'waves', 154: 'hallo' },
      raft: { 6: 'waves', 34: 'hm', 60: 'waves', 86: 'splash', 100: 'thump', 118: 'glad', 128: 'peep', 164: 'splash' },
      jekyll: { 12: 'glass', 28: 'gulp', 48: 'tummy', 56: 'boom', 64: 'organ', 79: 'fire', 124: 'boom', 136: 'oh', 154: 'sorry' },
      rolls: { 24: 'ragtime', 140: 'chuckle' },
      silly: { 14: 'shanty', 132: 'hm' },
      teaparty: { 6: 'pop', 14: 'musicbox', 36: 'splash', 76: 'cup', 86: 'gulp', 114: 'squeak', 118: 'oh', 146: 'chuckle' },
      coat: { 44: 'whoosh', 48: 'thump', 96: 'peep', 108: 'peep', 120: 'peep', 138: 'glad' },
      newton: { 33: 'thump', 47: 'oh', 62: 'bell', 101: 'pop', 115: 'peck', 122: 'peck' },
      season: { 24: 'suspense', 30: 'oh', 64: 'creak', 76: 'knock', 98: 'glad' },
      nessie: { 6: 'waves', 34: 'bubbles', 70: 'camera', 94: 'oh', 132: 'splash' },
      question: {
        22: 'ahem',
        42: 'raeb',
        56: 'raeb',
        70: 'raeb',
        84: 'raeb',
        98: 'crack',
        104: 'crack',
        108: 'peep',
        120: 'peep',
      },
      poppins: { 14: 'pop', 34: 'wind', 48: 'strings', 80: 'wind', 139: 'thump', 150: 'hm' },
      'steal-knife': { 14: 'clink', ...again([36, 50, 64, 78], 'scrape'), 110: 'peck', 122: 'glad' },
      'steal-door': { ...again([22, 30, 38], 'knock'), 62: 'hm', 86: 'creak', 100: 'hallo', ...again([110, 116, 122], 'rustle') },
      'steal-sword': { 22: 'hm', ...again([54, 64, 74, 84], 'squeak'), 92: 'twinkle', 118: 'hallo' },
      'steal-mirror': { 52: 'rustle', 64: 'twinkle', 80: 'glad', 102: 'hallo' },
      'steal-wire': { ...again([24, 40, 56], 'snap'), 68: 'glad' },
      icehole: {
        14: 'thump',
        20: 'ice',
        44: 'flap',
        60: 'flap',
        76: 'flap',
        98: 'crack',
        104: 'oh',
        122: 'crack',
        132: 'chuckle',
      },
      midnight: { 26: 'twinkle', 38: 'march', 104: 'crack', 118: 'crack', 128: 'peck' },
      announce: { 14: 'step', 36: 'whoosh', 54: 'whoosh', 72: 'strain', 92: 'squeak' },
      letter: { 8: 'page', 30: 'scribble', 54: 'scribble', 84: 'glad', 100: 'stamp' },
      boat: { 14: 'rustle', 30: 'rustle', 50: 'whoosh', 80: 'drip', 100: 'glad' },
      polish: { ...again([12, 20, 28, 36, 44], 'squeak'), 64: 'twinkle' },
      keyback: { 12: 'clink', 28: 'glad' },
      story: { 24: 'page', 60: 'oh', 72: 'page', 110: 'page' },
      tea: { 14: 'cup', 40: 'gulp', 52: 'glad', 78: 'gulp', 92: 'hm' },
      nod: { 0: 'hm' },
    },
    bag: { first: dips, last: back }, // out of his puddle, and back into it
    soft: {
      idle: { 30: 'hm' },
      sway: { 54: 'hm' },
      stare: { 8: 'hm', 60: 'hm' },
      guard: { 40: 'hm' },
      load: { 20: 'bubbles', 56: 'kettle', 74: 'glad' },
      pack: again([14, 30, 46, 62, 78, 94], 'thump'),
      think: { 12: 'bubbles', 32: 'hm', 60: 'bubbles' },
      pace: { 20: 'hm', 68: 'hm' },
      ponder: { 9: 'hm', 40: 'drip', 78: 'glad' },
      read: { 16: 'page', 48: 'page', 76: 'hm' },
      sort: { 10: 'slide', 24: 'rustle', 40: 'rustle', 66: 'slide' },
      mend: again([10, 34, 58], 'rustle'),
      work: { 2: 'scribble', 20: 'scribble', 38: 'scribble', 56: 'scribble', 80: 'drip' },
      rush: again([6, 22, 38], 'stamp'),
      scribe: { 14: 'scribble', 34: 'scribble', 62: 'glad' },
      crew: { 4: 'peep', 20: 'hm', 36: 'peep' },
      teach: { 2: 'hm', 14: 'hm', 26: 'hm', 38: 'peep', 50: 'hm', 62: 'hm', 74: 'hm', 86: 'glad' },
      sleep: { 11: 'snore', 59: 'snore', 100: 'hm' },
      pond: { 112: 'glad' },
      unpond: { 86: 'hm' },
      paddle: { 20: 'peep', 70: 'glad', 108: 'drip' },
      dabble: { 22: 'splash', 40: 'bubbles', 56: 'bubbles', 78: 'splash', 90: 'flap', 112: 'glad' },
      float: { 24: 'snore', 72: 'snore', 110: 'drip' },
      types: { 6: 'key', 14: 'key', 22: 'key', 34: 'key', 42: 'key', 50: 'key', 62: 'bell', 76: 'hm' },
      mind: { 20: 'hm' },
      sneak: { 11: 'step', 35: 'step' },
      glide: { 5: 'wind' },
      roof: { 62: 'hm' },
      peek: { 40: 'hm' },
      waits: { 30: 'hm' },
      tug: { 6: 'creak', 22: 'creak' },
    },
  };
}
