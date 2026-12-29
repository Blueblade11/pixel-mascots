/* What Mop sounds like: llamas hum, with their mouths shut, and so does he: low, soft and a little questioning. He only opens
   his mouth when he can suddenly see. Frames are those of the animation itself, see player/sound.js. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  /* through the nose: nearly all of it is the lowest note */
  const NOSE = [[270, 150, 1], [980, 260, 0.22], [2250, 400, 0.08]]; // prettier-ignore
  const OPEN = [[760, 240, 1], [1250, 300, 0.75], [2600, 500, 0.25]]; // prettier-ignore
  const mm = (k, at, d, lo, hi = lo, end = hi) =>
    k.chip(at, d, [[0, lo], [0.45, hi], [1, end]], { w: k.throat(hi, NOSE, 0.25), vib: d > 0.3 ? [5.5, 0.3] : [0, 0], env: [[0, 0.2], [0.2, 1], [0.75, 0.8], [1, 0]], g: 1.2 }); // prettier-ignore
  const ah = (k, at, d, lo, hi, end = lo) => [
    k.chip(at, d, [[0, lo], [0.3, hi], [1, end]], { w: k.throat(hi, OPEN, 0.45), env: [[0, 0.4], [0.15, 1], [0.7, 0.8], [1, 0]] }), // prettier-ignore
    k.chip(at, d, 2300, { w: 'noise', env: k.FADE, g: 0.07 }),
  ];
  const hums = (k, l, loud = 0.6) => k.mix(l.map(([at, d, ...f]) => mm(k, at, d, ...f)), { loud, echo: [0.09, 0.14] });
  const air = (k, at, d, a, b, g = 1) => k.chip(at, d, [[0, a], [1, b]], { w: 'noise', env: k.SWELL, g });
  /* his things come out from under his wool, and go back there */
  const wool = { 5: 'rustle', 11: 'rustle' };
  const meal = { 8: 'munch', 16: 'chew', 36: 'munch', 44: 'chew', 64: 'munch', 72: 'chew', 90: 'glad' };
  PIXEL_MASCOTS.mop.sounds = {
    hello: 'hello',
    calls: ['oh', 'alarm'], // his mouth opens for these, so whenever you see that you hear it
    little: 'meep',
    /* when his mouth is open for what comes out of it: [from, for how long, how far] in seconds */
    mouth: {
      oh: [[0, 0.26, 0.7]],
      alarm: [[0, 0.12, 0.8], [0.17, 0.12, 0.8], [0.34, 0.12, 0.8], [0.51, 0.16, 0.8]],
      yawn: [[0, 0.95, 0.9]],
      thankyou: [[0, 0.9, 0.6]],
    }, // prettier-ignore
    tone: 53,
    sing: (k, n, d) => k.chip(0, d, [[0, k.note(n) * 0.97], [Math.min(0.4, 0.07 / d), k.note(n)], [1, k.note(n)]], { w: k.throat(k.note(n), NOSE, 0.4), vib: [4.8, 0.22], env: k.sung(d) }), // prettier-ignore
    make: {
      /* "mm-hm?", to whoever that is */
      hello: k => hums(k, [[0, 0.13, 175, 185], [0.17, 0.3, 208, 262, 294]], 0.7), // prettier-ignore
      hm: k => hums(k, [[0, 0.28, 165, 185, 175]], 0.5), // prettier-ignore
      what: k => hums(k, [[0, 0.34, 175, 208, 311]], 0.55), // prettier-ignore
      glad: k => hums(k, [[0, 0.12, 196, 220], [0.15, 0.12, 220, 262], [0.3, 0.3, 262, 330, 294]], 0.6), // prettier-ignore
      sorry: k => hums(k, [[0, 0.24, 233, 220, 185], [0.3, 0.42, 185, 175, 131]], 0.5), // prettier-ignore
      chuckle: k => hums(k, [[0, 0.07, 196], [0.1, 0.07, 185], [0.2, 0.07, 196], [0.3, 0.12, 175, 165]], 0.5), // prettier-ignore
      /* that means stop */
      grumble: k => k.mix([mm(k, 0, 1.3, 110, 131, 147), k.chip(0, 1.3, [[0, 55], [1, 73]], { w: k.TRI, vib: [9, 0.6], env: k.SWELL, g: 0.7 })], { loud: 0.6 }), // prettier-ignore
      tune: k => hums(k, [[0, 0.3, 175], [0.34, 0.14, 208], [0.5, 0.3, 233], [0.84, 0.5, 208, 208, 175]], 0.5), // prettier-ignore
      oh: k => k.mix(ah(k, 0, 0.26, 220, 370, 262), { loud: 0.65, echo: [0.08, 0.15] }), // prettier-ignore
      /* what llamas shout when something is there that shouldn't be. It has been there all along */
      alarm: k => k.mix([0, 0.17, 0.34, 0.51].map((t, i) => ah(k, t, i > 2 ? 0.16 : 0.12, 392 + i * 14, 587 + i * 10, 440)), { loud: 0.65, echo: [0.08, 0.2] }), // prettier-ignore
      yawn: k => k.mix(ah(k, 0, 0.95, 165, 277, 117), { loud: 0.5, echo: [0.1, 0.15] }), // prettier-ignore
      puff: k => k.mix([air(k, 0, 0.26, 900, 3400), air(k, 0.1, 0.2, 5200, 2600, 0.4)], { loud: 0.45 }), // prettier-ignore
      sneeze: k => k.mix([ah(k, 0, 0.2, 220, 330), k.chip(0.27, 0.24, [[0, 6200], [1, 1300]], { w: 'noise', env: k.DOWN, g: 1.1 }), ah(k, 0.27, 0.16, 494, 311)], { loud: 0.65 }), // prettier-ignore
      spit: k => k.mix([k.chip(0, 0.05, [[0, 2600], [1, 900]], { w: 'noise', env: k.DOWN, g: 1.1 }), k.chip(0.02, 0.12, [[0, 720], [1, 190]], { w: k.TRI, env: k.DOWN })], { loud: 0.55 }), // prettier-ignore
      chew: k => k.mix([0, 0.19].map((t, i) => [k.chip(t, 0.07, 1300 - i * 260, { w: 'noise', env: k.SWELL, g: 0.7 }), k.chip(t, 0.06, 150, { w: k.TRI, env: k.DOWN, g: 0.6 })]), { loud: 0.35 }), // prettier-ignore
      munch: k => k.mix([k.chip(0, 0.05, 3000, { w: 'noise', env: k.DOWN, g: 1 }), k.chip(0.06, 0.07, 1700, { w: 'noise', env: k.DOWN, g: 0.7 }), k.chip(0, 0.07, 210, { w: k.TRI, env: k.DOWN })], { loud: 0.45 }), // prettier-ignore
      /* a very small one, on a very small note */
      meep: k => k.mix([k.chip(0, 0.13, [[0, 494], [0.5, 622], [1, 587]], { w: k.throat(622, NOSE, 0.3), env: k.FADE, g: 1.2 }), k.chip(0, 0.13, [[0, 988], [0.5, 1245], [1, 1175]], { w: k.TRI, env: k.FADE, g: 0.35 })], { loud: 0.45 }), // prettier-ignore
      plate: k => k.mix([[0, 1320], [0, 2090], [0.02, 3310]].map(([t, f], i) => k.chip(t, 0.5 - i * 0.12, f, { w: k.TRI, env: k.FADE, g: 1 - i * 0.3 })), { loud: 0.45 }), // prettier-ignore
      cowbell: k => k.mix([k.chip(0, 0.16, 562, { duty: 0.5, env: k.DOWN }), k.chip(0, 0.13, 845, { duty: 0.5, env: k.DOWN, g: 0.8 }), k.chip(0, 0.02, 5200, { w: 'noise', env: k.DOWN, g: 0.4 })], { loud: 0.5 }), // prettier-ignore
      /* thank you very much */
      thankyou: k => k.mix([[0, 0.12, 165, 196], [0.15, 0.1, 196, 185], [0.3, 0.6, 220, 247, 131]].map(([t, d, ...f]) => ah(k, t, d, ...f)), { loud: 0.6, echo: [0.13, 0.35] }), // prettier-ignore
      /* words, probably */
      jabber: k => k.mix([0, 0.13, 0.24, 0.4, 0.5, 0.63, 0.8].map((t, i) => ah(k, t, 0.09, [330, 415, 294, 466, 370, 311, 440][i], [415, 330, 392, 370, 494, 392, 294][i])), { loud: 0.55 }), // prettier-ignore
      burp: k => k.mix([k.chip(0, 0.34, [[0, 98], [0.4, 131], [1, 73]], { w: k.throat(110, OPEN, 0.5), vib: [11, 0.35], env: k.SWELL }), k.chip(0, 0.3, 900, { w: 'noise', env: k.SWELL, g: 0.2 })], { loud: 0.55 }), // prettier-ignore
      unravel: k => k.mix(Array.from({ length: 11 }, (_, i) => k.chip(i * 0.055, 0.035, 700 + i * 70, { w: k.TRI, env: k.DOWN, g: 0.7 })), { loud: 0.45 }), // prettier-ignore
    },
    cues: {
      shake: { 8: 'rustle', 16: 'rustle', 24: 'rustle', 45: 'puff' },
      yawn: { 10: 'yawn' },
      sneeze: { 14: 'sneeze', 30: 'oh', 72: 'hm' },
      bump: { 34: 'knock', 49: 'sorry', 60: 'hm' },
      moth: { 13: 'puff', 52: 'hm', 101: 'rustle' },
      spit: { 6: 'hm', 22: 'spit', 38: 'splat', 50: 'chew' },
      flute: { 0: 'part' },
      lost: { 20: 'what', 41: 'hello', 57: 'glad' },
      comb: { 14: 'rustle', 24: 'rustle', 34: 'rustle', 44: 'rustle', 62: 'what', 96: 'gulp' },
      clip: { 26: 'snap', 45: 'alarm', 102: 'snap', 106: 'hm' },
      torch: { 24: 'snap', 40: 'what', 98: 'what', 105: 'snap' },
      darts: { 32: 'whoosh', 52: 'oh', 62: 'glad' },
      specs: { 18: 'rustle', 32: 'glad', 70: 'glad', 104: 'rustle' },
      tunes: { 0: 'bossa' },
      well: { 6: 'hm' },
      call: { 5: 'hello', 18: 'hello', 36: 'meep', 44: 'meep', 52: 'meep' },
      thanks: { 26: 'whoosh', 42: 'rustle', 52: 'meep', 60: 'meep' },
      wave: { 4: 'hello' },
      ask: { 8: 'what', 56: 'what' },
      knock: again([8, 18, 28], 'knock'),
      ring: { 0: 'bell', 14: 'bell', 28: 'bell', 46: 'what' },
      lift: { 16: 'puff', 26: 'hello' },
      party: { 6: 'hop', 20: 'thump', 36: 'thump', 52: 'thump', 60: 'glad' },
      dance: { 2: 'groove' },
      cheer: { 4: 'glad' },
      proud: { 8: 'glad', 48: 'what' },
      saw: { 4: 'whoosh', 20: 'alarm', 60: 'hm' },
      sorry: { 14: 'sorry', 52: 'sorry' },
      dizzy: { 0: 'what' },
      faint: { 10: 'creak', 19: 'thump', 62: 'what', 84: 'hm' },
      rain: { 10: 'drip', 24: 'drip', 38: 'drip', 52: 'drip', 66: 'sorry', 83: 'rustle' },
      wake: { 4: 'hop', 15: 'thump', 24: 'hm' },
      stretch: { 16: 'creak', 44: 'creak', 50: 'yawn' },
      hearts: { 6: 'glad' },
      nuzzle: { 12: 'rustle', 24: 'hm' },
      ruffle: { 2: 'rustle', 12: 'rustle', 47: 'puff', 58: 'what' },
      hum: { 6: 'grumble', 53: 'spit' },
      drag: { 10: 'what' },
      fall: { 0: 'alarm' },
      land: { 1: 'thump', 30: 'hm' },
      shaken: again([0, 12], 'rustle'),
      woozy: { 6: 'sorry', 54: 'hm' },
      run: { 2: 'alarm' },
      flee: { 2: 'alarm' },
      jump: { 6: 'hop', 15: 'oh', 24: 'thump', 42: 'hm' },
      leap: { 8: 'hm', 20: 'oh' },
      pronk: { 4: 'boing', 20: 'thump' },
      skid: { 0: 'slide', 22: 'hm', 42: 'hm' },
      give: { 16: 'thump', 30: 'hello' },
      take: { 15: 'rustle', 34: 'what' },
      coin: { 8: 'rustle', 30: 'coin', 38: 'what', 58: 'glad' },
      ...Object.fromEntries(['eat', 'eat-hay', 'eat-carrot', 'eat-popcorn'].map(a => [a, meal])),
      'eat-cactus': { ...meal, 12: 'what' },
      'eat-bunch': { 12: 'sniff', 20: 'sniff', 36: 'glad', 61: 'munch', 78: 'chew', 90: 'chew', 102: 'chew', 114: 'munch', 126: 'glad' },
      'eat-floss': { 8: 'munch', 16: 'chew', 34: 'munch', 42: 'chew', 60: 'munch', 68: 'chew', 88: 'snap', 106: 'chew', 116: 'munch', 134: 'gulp', 138: 'glad' },
      drink: { 12: 'slurp', 28: 'slurp', 44: 'slurp', 68: 'drip', 77: 'rustle' },
      tummy: { 8: 'tummy', 42: 'hello' },
      hungry: { 8: 'sniff', 26: 'sniff', 44: 'sniff', 68: 'sorry' },
      plate: { 10: 'plate', 26: 'plate', 42: 'plate', 64: 'sorry' },
      beg: { 6: 'what', 44: 'chew' },
      full: { 20: 'tummy', 34: 'burp', 52: 'glad' },
      ball: { 22: 'knock', 46: 'knock', 64: 'what', 70: 'glad' },
      grow: { 6: 'levelup', 20: 'rustle', 40: 'glad' },
      sing: again([2, 34], 'tune'),
      scared: { 1: 'alarm' },
      ko: { 0: 'oh', 11: 'thump' },
      getup: { 20: 'thump', 34: 'hm' },
      hero: { 4: 'fanfare', 24: 'heroic' },
      slip: { 0: 'oh', 4: 'slide', 17: 'thump', 58: 'hm' },
      homage: { 12: 'hello' },
      dine: { 6: 'munch', 22: 'chew', 38: 'munch', 54: 'chew' },
      greet: { 8: 'hello', 38: 'hello' },
      who: { 10: 'sniff', 26: 'sniff', 44: 'what', 60: 'glad' },
      spat: { 6: 'hm', 20: 'spit', 40: 'what' },
      bonk: { 2: 'knock', 14: 'what' },
      flakes: { 10: 'snow', 60: 'snow', 118: 'what', 128: 'rustle' },
      snowllama: { 12: 'snow', 34: 'snow', 56: 'snow', 78: 'snow', 110: 'glad' },
      skate: { 1: 'waltz', 2: 'ice', 32: 'ice' },
      icicle: { 14: 'puff', 32: 'puff', 50: 'puff', 60: 'ice', 78: 'crack', 86: 'chew' },
      off: { 18: 'tick', 27: 'yawn' },
      cousin: { 12: 'squeak', 58: 'jabber', 90: 'jabber', 128: 'whoosh' },
      emperor: { 7: 'clink', 22: 'gulp', 45: 'boom', 58: 'royal', 92: 'glad', 148: 'boom', 164: 'what' },
      player: { 14: 'tick', 26: 'disco', 98: 'alarm', 140: 'powerdown' },
      credits: { 14: 'savanna', 74: 'meep', 94: 'meep', 120: 'sorry' },
      drama: { 14: 'opera', 62: 'oh', 93: 'thump', 116: 'splat', 152: 'glad' },
      two: { 36: 'what', 58: 'hello', 64: 'hello', 78: 'creak', 96: 'creak', 128: 'hm', 140: 'hm' },
      justice: { 20: 'opera', 116: 'clink', 134: 'clink', 150: 'hm' },
      swing: { 37: 'whoosh', 65: 'whoosh', 93: 'crack', 98: 'glad', 130: 'thump', 142: 'thump', 160: 'chew' },
      abbey: { 14: 'riff', 78: 'camera', 100: 'riff' },
      selfie: { 20: 'island', 78: 'camera', 100: 'chew' },
      carpet: { 6: 'rustle', 14: 'whoosh', 40: 'magic', 60: 'desert', 98: 'oh', 160: 'thump' },
      mop: { 22: 'splash', 40: 'squeak', 58: 'squeak', 76: 'squeak', 94: 'squeak', 106: 'twinkle', 122: 'rustle', 146: 'what' },
      rapunzel: { 26: 'hello', 36: 'rustle', 62: 'creak', 84: 'creak', 106: 'creak', 134: 'meep', 142: 'glad' },
      barber: { ...again([28, 36, 44, 52, 60], 'snap'), 72: 'meep', 98: 'alarm', 133: 'whoosh', 150: 'hm' },
      coyote: { 18: 'west', 68: 'chew', 94: 'twang', 104: 'oh', 118: 'whistle', 127: 'thump', 150: 'hm' },
      luck: { 14: 'tiptoe', 45: 'boom', 83: 'clatter', 109: 'thump', 126: 'glad' },
      cowbell: { ...again([22, 38, 54, 70], 'cowbell'), 60: 'meep', 86: 'funk', ...again([88, 104, 120, 136], 'cowbell') },
      quiff: { 16: 'rustle', 24: 'pop', 40: 'surfrock', 118: 'thankyou', 158: 'rustle' },
      thread: { 24: 'meep', 36: 'unravel', 56: 'unravel', 76: 'unravel', 98: 'what', 132: 'unravel', 168: 'hm' },
      noon: { 14: 'west', 86: 'hm', 103: 'spit', 118: 'whoosh', 128: 'glad', 150: 'hello' },
      circle: { 12: 'savanna', 84: 'meep', 100: 'hm' },
      chess: { 44: 'knock', 72: 'what', 112: 'knock', 126: 'clatter', 134: 'glad' },
      optician: { 24: 'what', 64: 'what', 110: 'what', 134: 'bell', 142: 'glad' },
      flake: { 4: 'snow', 46: 'twinkle', 60: 'what', 94: 'puff', 106: 'sorry' },
      slalom: { 18: 'snowtune', 46: 'knock', 70: 'knock', 94: 'knock', 118: 'knock', 146: 'glad' },
      pole: { 30: 'ice', 50: 'what', 78: 'creak', 106: 'creak', 132: 'pop', 152: 'sorry' },
      guard: { 4: 'march', 62: 'meep', 94: 'hop', 122: 'puff', 134: 'chuckle' },
      'steal-saber': { 22: 'saber', 40: 'clang', 58: 'saber', 72: 'clang', 90: 'saber', 104: 'clang', 120: 'glad' },
      'steal-captcha': { ...again([26, 36, 46, 56, 66, 76, 86, 96, 106], 'key'), 114: 'tada', 128: 'glad' },
      'steal-matrix': { 34: 'whoosh', 46: 'munch', 60: 'chew', 74: 'whoosh', 112: 'what' },
      'steal-juggle': { 18: 'whoosh', 34: 'whoosh', 50: 'whoosh', 72: 'what', 92: 'knock', 102: 'knock', 112: 'splat', 122: 'hm' },
      'steal-wire': { ...again([24, 40, 56], 'munch'), 68: 'chew' },
    },
    bag: { first: wool, last: { 11: 'rustle', 5: 'rustle' } }, // out from under his wool, and back there
    soft: {
      idle: { 4: 'chew', 28: 'chew', 91: 'puff' },
      sway: { 50: 'hm' },
      stare: { 42: 'hm' },
      lamp: { 12: 'hm', 40: 'hm', 76: 'what', 102: 'hm' },
      story: { 6: 'sniff', 30: 'sniff', 54: 'page', 96: 'glad' },
      paint: { 6: 'scribble', 24: 'scribble', 44: 'scribble', 64: 'scribble', 110: 'glad' },
      stars: { 12: 'cricket', 58: 'oh' },
      nod: { 8: 'tune' },
      mind: { 100: 'chew' },
      types: { 2: 'key', 10: 'key', 18: 'key', 26: 'key', 34: 'key', 48: 'hm' },
      load: { 2: 'engine', 40: 'whirr', 74: 'glad' },
      pack: again([15, 49, 83], 'rustle'),
      think: { 8: 'hm', 40: 'chew', 64: 'hm' },
      pace: { 20: 'hm', 68: 'hm' },
      ponder: { 10: 'what', 68: 'hm', 80: 'glad' },
      read: { 6: 'sniff', 34: 'sniff', 60: 'sniff', 84: 'what' },
      furnish: { 12: 'rustle', 50: 'hm', 136: 'glad' },
      unfurnish: { 14: 'rustle', 100: 'hm' },
      confide: { 8: 'hm', 20: 'hm', 34: 'hm', 77: 'hm', 100: 'glad' },
      dig: { 9: 'rustle', 30: 'thump', 53: 'rustle', 74: 'thump', 97: 'rustle', 118: 'glad' },
      mend: { 11: 'knock', 27: 'knock', 43: 'knock', 59: 'knock', 75: 'knock', 84: 'what' },
      work: again([0, 8, 16, 24, 32, 40, 48, 56, 64, 72], 'key'),
      rush: again([0, 12, 24, 36], 'keys'),
      scribe: { 6: 'scribble', 36: 'scribble', 66: 'scribble', 96: 'hm' },
      crew: { 6: 'hm', 20: 'meep', 36: 'meep' },
      teach: { 8: 'meep', 28: 'meep', 48: 'meep', 74: 'glad' },
      sleep: { 11: 'snore', 60: 'snore', 110: 'snore' },
      loaf: { 11: 'snore', 60: 'snore', 154: 'chew' },
      sneak: { 0: 'step', 12: 'step', 24: 'step', 36: 'step' },
      back: { 30: 'what' },
      roof: { 10: 'chew', 74: 'hm', 116: 'chew' },
      peek: { 24: 'chew', 74: 'hm' },
      barrier: { 20: 'chew', 60: 'hm' },
    },
  };
}
