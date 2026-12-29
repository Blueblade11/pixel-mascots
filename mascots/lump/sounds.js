/* What Lump sounds like: as few words as possible, a purr that works by itself, and three small voices that do the rest. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  /* a cat's mouth opens and closes while it says something: two tubes, one of them wider */
  const MAW = [
    [760, 240, 1],
    [1500, 360, 0.55],
    [2900, 500, 0.2],
  ];
  const meow = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.throat(420, MAW, 0.8), env: k.SWELL, ...o });
  const low = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.throat(150, MAW, 1), env: k.DOWN, ...o });
  const air = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: 'noise', env: k.SWELL, ...o });
  /* the staff: one squeak each, all at their own height */
  const peep = (k, at, n = 0, g = 0.5) =>
    k.chip(
      at,
      0.07,
      [
        [0, k.note(93 + n)],
        [0.5, k.note(98 + n)],
        [1, k.note(94 + n)],
      ],
      { duty: 0.5, env: k.DOWN, g },
    );
  const takes = { 4: 'peep', 9: 'rustle', 16: 'grunt' };
  PIXEL_MASCOTS.lump.sounds = {
    hello: 'meow',
    little: 'mew',
    tone: 64,
    sing: (k, n, d) => meow(k, 0, d, k.note(n), { w: k.throat(k.note(n), MAW), vib: [5, 0.18], env: k.sung(d) }),
    make: {
      /* said without opening the mouth much: it starts high and has given up by the end */
      meow: k =>
        k.mix([
          meow(k, 0, 0.42, [
            [0, 330],
            [0.22, 470],
            [0.55, 410],
            [1, 260],
          ]),
        ]),
      /* the short one, when that has to do */
      mrp: k =>
        k.mix(
          meow(
            k,
            0,
            0.17,
            [
              [0, 260],
              [0.6, 390],
              [1, 420],
            ],
            {},
          ),
          { loud: 0.65 },
        ),
      mew: k =>
        k.mix(
          k.chip(
            0,
            0.22,
            [
              [0, 720],
              [0.3, 1060],
              [1, 700],
            ],
            { w: k.throat(900, MAW), env: k.SWELL },
          ),
          { loud: 0.5 },
        ),
      purr: k =>
        k.mix(
          Array.from({ length: 16 }, (_, i) =>
            low(k, i * 0.055 + (i > 7 ? 0.09 : 0), 0.045, (i > 7 ? 74 : 86) + (i % 2) * 6, {
              g: 0.5 + 0.5 * Math.sin(((i % 8) / 7) * Math.PI),
            }),
          ).concat(air(k, 0, 0.45, 700, { g: 0.12 }), air(k, 0.55, 0.4, 520, { g: 0.12 })),
          { loud: 0.75 },
        ),
      hm: k =>
        k.mix(
          low(k, 0, 0.24, [
            [0, 175],
            [0.4, 165],
            [1, 131],
          ]),
          { loud: 0.6 },
        ),
      grunt: k =>
        k.mix(
          [
            low(k, 0, 0.13, [
              [0, 120],
              [1, 175],
            ]),
            air(k, 0.02, 0.1, 900, { g: 0.2 }),
          ],
          { loud: 0.65 },
        ),
      sigh: k =>
        k.mix(
          [
            air(k, 0, 0.75, [
              [0, 1500],
              [0.2, 1900],
              [1, 500],
            ]),
            low(
              k,
              0.08,
              0.6,
              [
                [0, 220],
                [1, 98],
              ],
              { g: 0.5 },
            ),
          ],
          { loud: 0.5 },
        ),
      yawn: k =>
        k.mix(
          [
            meow(k, 0, 0.95, [
              [0, 210],
              [0.4, 430],
              [0.7, 340],
              [1, 150],
            ]),
            air(k, 0.1, 0.8, 1400, { g: 0.15 }),
          ],
          { loud: 0.7 },
        ),
      hiss: k =>
        k.mix(
          air(
            k,
            0,
            0.5,
            [
              [0, 5200],
              [0.3, 8200],
              [1, 4200],
            ],
            {
              env: [
                [0, 0.2],
                [0.12, 1],
                [0.6, 0.7],
                [1, 0],
              ],
            },
          ),
          { loud: 0.45 },
        ),
      sneeze: k =>
        k.mix([
          meow(k, 0, 0.26, [
            [0, 300],
            [1, 620],
          ]),
          k.chip(
            0.3,
            0.2,
            [
              [0, 9000],
              [1, 1200],
            ],
            { w: 'noise', env: k.FADE, g: 1.1 },
          ),
          low(k, 0.3, 0.12, [
            [0, 330],
            [1, 120],
          ]),
        ]),
      munch: k =>
        k.mix(
          [0, 0.13, 0.25]
            .map((t, i) => k.chip(t, 0.06, 1200 + 450 * (i % 2), { w: 'noise', env: k.FADE }))
            .concat(low(k, 0, 0.08, 120)),
          { loud: 0.55 },
        ),
      lap: k =>
        k.mix(
          [0, 0.13, 0.26].map(t =>
            k.chip(
              t,
              0.05,
              [
                [0, 620],
                [1, 1250],
              ],
              { w: k.TRI, env: k.DOWN },
            ),
          ),
          { loud: 0.45 },
        ),
      yowl: k =>
        k.mix(
          [
            meow(k, 0, 0.62, [
              [0, 300],
              [0.3, 640],
              [0.75, 560],
              [1, 420],
            ]),
            meow(
              k,
              0.66,
              0.8,
              [
                [0, 420],
                [0.25, 720],
                [0.7, 480],
                [1, 240],
              ],
              { vib: [6, 0.5] },
            ),
          ],
          { loud: 0.75, echo: [0.17, 0.3] },
        ),
      peep: k => k.mix(peep(k, 0), { loud: 0.45 }),
      peeps: k => k.mix([peep(k, 0, 0), peep(k, 0.09, 3), peep(k, 0.17, -2)], { loud: 0.5 }),
      /* three of them at once, when they have to put their backs into it */
      heave: k =>
        k.mix(
          [
            [0, 0],
            [0.02, 4],
            [0.04, -3],
          ].map(([t, n]) =>
            k.chip(
              t,
              0.16,
              [
                [0, k.note(86 + n)],
                [1, k.note(91 + n)],
              ],
              { duty: 0.5, env: k.SWELL, g: 0.4 },
            ),
          ),
          { loud: 0.5 },
        ),
      eek: k =>
        k.mix(
          [0, 0.1, 0.2, 0.3].map((t, i) => peep(k, t, 5 - (i % 3) * 2, 0.6)),
          { loud: 0.6 },
        ),
      ting: k =>
        k.mix(
          [
            k.chip(0, 0.6, k.note(100), { w: k.TRI, env: k.FADE }),
            k.chip(0, 0.35, k.note(107), { w: k.TRI, env: k.FADE, g: 0.35 }),
            k.chip(0, 0.02, 7000, { w: 'metal', g: 0.4 }),
          ],
          { loud: 0.45, echo: [0.18, 0.3] },
        ),
      snooze: k =>
        k.mix(
          [
            low(
              k,
              0,
              0.6,
              [
                [0, 82],
                [0.6, 110],
                [1, 98],
              ],
              { env: k.SWELL },
            ),
            air(k, 0.72, 0.45, [
              [0, 1500],
              [1, 700],
            ]),
          ],
          { loud: 0.55 },
        ),
    },
    cues: {
      run: { 28: 'mrp', 40: 'peeps', 72: 'mrp', 84: 'peeps' },
      jump: { 1: 'heave', 6: 'hop', 16: 'thump' },
      flee: { 2: 'eek', 14: 'eek' },
      yawn: { 8: 'yawn', 40: 'peep' },
      wash: { 14: 'lap', 48: 'hm' },
      sneeze: { 6: 'sneeze', 30: 'eek', 46: 'hm' },
      cup: { 30: 'scrape', 42: 'scrape', 54: 'scrape', 58: 'eek', 72: 'hm' },
      yarn: { 14: 'mrp', 32: 'patter', 58: 'peep', 90: 'heave' },
      wand: { 56: 'whoosh', 74: 'sigh' },
      chess: { 40: 'knock', 60: 'hm', 91: 'whoosh', 94: 'clatter', 108: 'peeps' },
      tower: { 4: 'peep', 30: 'hop', 41: 'peeps', 84: 'hop', 108: 'hm' },
      triangle: { 0: 'part' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      well: { 20: 'purr' },
      load: { 4: 'peep', 30: 'whirr' },
      pump: { 6: 'whoosh', 30: 'whoosh' },
      call: { 9: 'bell', 17: 'bell', 25: 'bell', 46: 'peeps' },
      thanks: { 14: 'peeps', 26: 'munch', 44: 'munch', 62: 'munch', 80: 'mrp' },
      wave: { 14: 'meow' },
      ask: { 8: 'mrp', 52: 'mrp' },
      sign: { 4: 'peeps', 40: 'meow' },
      knock: { 12: 'knock', 20: 'knock', 28: 'knock', 44: 'meow' },
      party: { 4: 'tada', 50: 'peeps' },
      dance: { 2: 'heave', 26: 'heave', 50: 'heave', 74: 'heave' },
      proud: { 20: 'mrp', 30: 'ting', 44: 'purr' },
      blame: { 16: 'hm', 53: 'eek' },
      flop: { 20: 'thump', 26: 'eek', 44: 'sigh' },
      dizzy: { 4: 'whine', 28: 'peep' },
      sulk: { 12: 'grunt', 44: 'sigh' },
      rain: { 8: 'drip', 32: 'drip', 44: 'hm', 60: 'drip' },
      wake: { 8: 'mrp', 34: 'sigh' },
      stretch: { 12: 'yawn', 44: 'peeps' },
      hearts: { 4: 'purr' },
      butt: { 14: 'mrp', 22: 'purr' },
      enough: { 15: 'thump', 28: 'hm' },
      puffed: { 5: 'hiss', 48: 'grunt' },
      drag: { 6: 'meow', 30: 'peep' },
      shaken: { 2: 'eek', 14: 'meow' },
      fall: { 2: 'eek' },
      land: { 1: 'thump', 25: 'peeps' },
      woozy: { 4: 'whine', 58: 'hm' },
      leap: { 9: 'mrp', 11: 'thump' },
      give: { 16: 'hm', 22: 'knock' },
      take: { 14: 'grunt', 32: 'hm' },
      coin: { 10: 'grunt', 28: 'coin', 50: 'purr', 77: 'clink' },
      eat: { ...again([21, 35, 49], 'munch'), 62: 'lap' },
      'eat-shrimp': { ...again([21, 35, 49], 'munch'), 62: 'lap' },
      'eat-tin': { 9: 'pop', 26: 'meow', ...again([32, 44, 56, 68], 'lap'), 76: 'purr' },
      'eat-meatballs': { 14: 'peep', 20: 'hop', 33: 'munch', 40: 'hop', 53: 'munch', 60: 'hop', 72: 'pop', 89: 'munch', 100: 'purr' },
      'eat-cream': { 9: 'pop', 20: 'lap', 26: 'lap', 48: 'lap', 54: 'lap', 67: 'lap', 73: 'lap', 85: 'huh', 97: 'lap', 103: 'lap', 109: 'purr' },
      'eat-chicken': { 9: 'grunt', 22: 'pop', 39: 'munch', 55: 'munch', 80: 'knock', 94: 'peep', 104: 'patter' },
      'eat-cheese': { ...again([18, 29], 'munch'), 40: 'munch', 51: 'munch', 66: 'lap', 76: 'peep' },
      hungry: { 14: 'meow', 60: 'meow' },
      tummy: { 8: 'tummy', 28: 'eek' },
      menu: { 16: 'page', 48: 'mrp', 52: 'peep' },
      drool: { 20: 'hm', 56: 'drip', 74: 'peep' },
      full: { 10: 'purr', 60: 'mrp' },
      grow: { 12: 'grunt', 30: 'levelup', 52: 'heave' },
      ball: { 13: 'peep', 46: 'knock' },
      homage: { 18: 'peeps', 34: 'hm' },
      outranked: { 6: 'hm', 17: 'patter', 30: 'thump', 46: 'peeps', 76: 'peeps', 108: 'mrp', 180: 'snooze' },
      crownless: { 4: 'snooze' },
      recrowned: { 5: 'mrp', 9: 'peeps', 34: 'patter', 56: 'heave', 78: 'purr' },
      audit: { 9: 'coin', 41: 'coin', 56: 'coin', 71: 'coin', 86: 'coin', 101: 'coin', 112: 'huh', 146: 'meow', 169: 'coin', 188: 'purr', 220: 'snooze' },
      'bring-box': { 5: 'thump', 116: 'mrp' },
      unbox: { 4: 'thump', 88: 'mrp' },
      boost: { 8: 'heave' },
      bedded: { 11: 'snooze', 59: 'snooze' },
      thanked: { 5: 'peeps', 16: 'thump', 33: 'peep', 40: 'peep', 47: 'peep', 72: 'peeps', 112: 'heave' },
      snap: { 9: 'gulp', 14: 'munch' },
      dine: { 9: 'munch', 24: 'munch', 34: 'purr' },
      scared: { 2: 'eek', 26: 'eek' },
      ko: { 3: 'eek', 19: 'thump', 58: 'sigh' },
      getup: { 8: 'peeps', 26: 'heave', 44: 'hm' },
      cheer: { 2: 'heave', 14: 'peeps', 26: 'heave', 38: 'peeps' },
      hero: { 14: 'heroic', 60: 'hm' },
      slip: { 3: 'eek', 20: 'thump', 28: 'slide', 60: 'hm', 100: 'heave' },
      sled: { 2: 'whoosh', 20: 'peeps', 36: 'snow' },
      flake: { 20: 'hm', 40: 'drip', 56: 'hiss' },
      snowcat: { 12: 'wind', 52: 'snow', 72: 'peeps', 108: 'snow', 122: 'sneeze' },
      off: { 6: 'heave', 22: 'thump', 46: 'yawn' },
      fits: { 14: 'mrp', 34: 'purr', 74: 'purr' },
      boss: { 22: 'temple', 60: 'purr', 94: 'hm', 118: 'purr' },
      longcat: { 20: 'grunt', 24: 'creak', 60: 'creak', 90: 'meow', 124: 'whoosh', 146: 'boing' },
      cheshire: { 14: 'purr', 48: 'magic', 98: 'twinkle', 116: 'magic', 136: 'mrp' },
      schrod: { 10: 'peeps', 34: 'thump', 66: 'creak', 80: 'snooze', 126: 'creak', 132: 'meow', 180: 'heave' },
      plead: { 14: 'mew', 40: 'mew', 70: 'aww', 108: 'hm' },
      piper: { 14: 'whistle', 44: 'whistle', 74: 'whistle', 104: 'whistle', 128: 'peeps' },
      pea: { 24: 'heave', 56: 'grunt', 80: 'grunt', 112: 'pop', 124: 'sigh', 138: 'purr', 170: 'peeps' },
      blimp: { 8: 'strain', 34: 'mrp', 64: 'wind', 132: 'whoosh', 158: 'grunt' },
      belt: { 14: 'whirr', 64: 'munch', 98: 'munch', 132: 'munch', 176: 'hm', 200: 'peep' },
      vacuum: { 22: 'startup', 40: 'whirr', 70: 'thump', 80: 'whirr', 124: 'thump', 134: 'whirr', 172: 'powerdown' },
      strike: { 26: 'peeps', 52: 'boo', 90: 'aww', 134: 'sigh', 150: 'peeps', 180: 'heave' },
      dot: { 20: 'mrp', 45: 'thump', 83: 'thump', 118: 'huh', 141: 'thump', 150: 'peeps' },
      cucumber: { 12: 'step', 34: 'knock', 66: 'eek', 70: 'boing', 92: 'thump', 118: 'munch' },
      loaf: { 30: 'creak', 46: 'fire', 78: 'purr', 104: 'clang', 106: 'hop', 126: 'thump', 140: 'purr' },
      serenade: { 34: 'yowl', 64: 'yowl', 100: 'yowl', 128: 'clatter', 140: 'clatter', 152: 'hm', 184: 'peeps' },
      flap: { 32: 'creak', 54: 'grunt', 66: 'strain', 90: 'heave', 114: 'heave', 134: 'pop', 160: 'hm' },
      liquid: { 34: 'pop', 46: 'bubbles', 80: 'gulp', 110: 'purr', 136: 'bubbles', 184: 'hm' },
      maneki: { 24: 'temple', 40: 'coin', 64: 'coin', 90: 'coin', 114: 'coin', 146: 'purr' },
      lion: { 26: 'fanfare', 56: 'mew', 94: 'woof', 120: 'eek', 136: 'hm' },
      sawn: { 26: 'drumroll', 60: 'scrape', 74: 'scrape', 100: 'snooze', 128: 'snooze', 150: 'creak', 172: 'tada' },
      xray: { 6: 'whirr', 60: 'bleeps', 100: 'bleeps', 130: 'buzz', 150: 'hm' },
      dejavu: { 20: 'peep', 64: 'peep', 108: 'huh', 118: 'scratch', 146: 'peep' },
      sumo: { 34: 'gong', 78: 'grunt', 97: 'thump', 125: 'thump', 142: 'crowd', 172: 'sigh' },
      keyspam: { 26: 'heave', 44: 'keys', 60: 'keys', 80: 'keys', 100: 'keys', 120: 'keys', 132: 'hm', 158: 'bleeps' },
      'steal-ufo': { 10: 'ufo', 48: 'ufo', 60: 'strain', 84: 'strain', 110: 'powerdown', 136: 'thump', 164: 'ufo', 178: 'mrp' },
      'steal-rave': { 26: 'techno', 138: 'powerdown', 146: 'peeps' },
      'steal-mona': { 34: 'camera', 60: 'camera', 88: 'hm', 100: 'camera', 130: 'camera', 158: 'purr' },
      'steal-kong': {
        24: 'grunt',
        48: 'heave',
        70: 'meow',
        90: 'whirr',
        116: 'whirr',
        132: 'whoosh',
        142: 'thump',
        166: 'peeps',
      },
      'steal-wire': { 5: 'patter', 24: 'snap', 40: 'snap', 56: 'snap', 62: 'mrp', 74: 'patter' },
      fanfare: { 36: 'horn', 46: 'yawn', 62: 'sigh', 86: 'snooze', 119: 'horn', 124: 'eek', 154: 'hm', 170: 'peeps' },
      'carpet-up': { 2: 'heave', 10: 'magic', 26: 'mrp' },
      'wall-slide': { 0: 'splat', 14: 'whine', 44: 'slide', 90: 'slide' },
    },
    /* while a thing is taken out, and put away again: it was under the belly all along */
    bag: { first: takes, last: { 27: 'grunt', 11: 'rustle' } },
    /* what it does all day: softer, unless you asked to see it */
    soft: {
      tossed: { 2: 'huh' },
      idle: { 60: 'hm' },
      swap: { 14: 'peep', 40: 'heave', 58: 'peep' },
      tailwatch: { 24: 'hm', 66: 'mrp' },
      knead: { 4: 'purr' },
      scratch: { 6: 'peep', 38: 'purr', 60: 'purr' },
      sigh: { 18: 'sigh', 46: 'peep' },
      story: { 20: 'page', 54: 'page', 88: 'page' },
      fishbowl: { 14: 'bubbles', 48: 'bubbles', 72: 'hm' },
      portrait: { 24: 'scribble', 60: 'scribble', 96: 'scribble', 122: 'peep' },
      spa: { 14: 'purr', 62: 'purr' },
      drink: { 16: 'slurp', 44: 'slurp' },
      'triangle-wait': { 20: 'hm' },
      types: { 0: 'key', 10: 'key', 20: 'key', 34: 'key', 47: 'thump', 58: 'key', 70: 'key', 82: 'key' },
      think: { 14: 'hm', 60: 'purr' },
      ponder: { 26: 'hm' },
      meditate: { 6: 'temple' },
      read: { 8: 'page', 62: 'hm' },
      dig: { 24: 'grunt', 44: 'rustle', 70: 'rustle', 96: 'peep', 120: 'thump' },
      fix: { 6: 'knock', 18: 'knock', 30: 'knock', 60: 'mrp', 84: 'knock' },
      work: { 2: 'keys', 18: 'keys', 34: 'mrp', 50: 'keys', 66: 'keys', 82: 'hm' },
      rush: { 2: 'keys', 14: 'keys', 26: 'keys', 40: 'keys' },
      scribe: { 15: 'knock', 34: 'rustle' },
      teach: { 10: 'hm', 30: 'scribble', 60: 'peeps', 84: 'peeps' },
      crew: { 6: 'peep', 54: 'peep' },
      sleep: { 11: 'snooze', 36: 'peep', 59: 'snooze' },
      snore: { 11: 'snooze', 59: 'snooze' },
      sneak: { 20: 'peep' },
      float: { 1: 'bubbles', 25: 'bubbles' },
      roof: { 20: 'hm', 74: 'sigh' },
      cocoa: { 14: 'slurp', 62: 'purr' },
      carpet: { 6: 'wind' },
    },
  };
}
