/* What the player needs to know about Mop the llama. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const own = PIXEL_MASCOTS.mop, { kit, COLOURS: WOOLS, FLOOR: GROUND, OX: LEFT, OY: TOP, FPS: RATE, A: ANIM } = own;
const WARM = ['beanie', 'chullo', 'scarf', 'pompoms', 'santa', 'tree', 'snowman'], LOOKS = own.SLOTS, KIDS = ['rust', 'cream', 'grey', 'choc', 'pink'];
Object.assign(own, {
  about: 'Our take on Llama and Ollama: a llama who sees nothing, and knows the way', basedOn: { what: 'Llama and Ollama', owner: 'Meta or Ollama' }, feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { seat: 5, w: 40, h: 40, over: 6, reach: 27, back: 21 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => kit.frame(id, f, o), intro: kit.introOf, outro: kit.outroOf, undo: true, stands: id => ANIM[id]?.at && 38 - ANIM[id].at[0], fps: id => ANIM[id]?.fps || RATE,
  wish: { act: 'flute', pic: 'pipes-10' }, // what only he wishes for
  gaze: { speed: 3, patience: 10 }, // he turns to where he hears the pointer, see player/gaze.js
  peeks: .2, // how far his feet stay behind the edge of the page when he looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'sway', 'stare', 'lamp'], quiet: ['quiet', 'roof'], bedtime: ['off'], peek: ['peek'], over: ['over'], moment: ['jump', 'drink', 'shake', 'yawn', 'sneeze', 'bump', 'moth', 'spit', 'flute', 'lost', 'paint', 'stars'], snowy: ['flakes', 'snowllama', 'icicle'],
    thinking: ['think', 'pace', 'ponder'], writing: ['work', 'rush', 'scribe'], tool: ['read', 'dig', 'mend'], subagents: ['pace', 'rush', 'mend'], calling: ['ring'], thanks: ['proud'], compacting: ['load', 'pack'],
    waiting: ['wave', 'ask', 'knock', 'ring', 'lift'], done: ['party', 'dance', 'proud'], failed: ['saw', 'sorry', 'dizzy', 'faint', 'rain'], asleep: ['sleep', 'loaf'], waking: ['wake', 'stretch'], tap: ['hearts', 'nuzzle'], tickle: ['ruffle', 'hum'],
    hungry: ['hungry', 'tummy', 'plate', 'beg'], full: ['full'], kick: ['shake'], growing: ['grow'], hello: ['greet', 'wave'], coin: ['coin'], meet: ['greet', 'who'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['flute'], listen: ['tunes'], nod: ['nod'], mind: ['mind'], types: ['types'], well: ['well'], ready: ['flute-wait'], scared: ['scared'], slip: ['slip'], sing: ['sing'], dine: ['dine'], homage: ['homage'], faint: ['ko'], revive: ['getup'], unmoved: ['barrier'], block: ['barrier'], snubbed: ['spat'], leap: ['leap'], party: ['cheer'], hero: ['hero'],
  },
  glide: [18, 50],
  pace: { id: 'pace', speed: ANIM.pace.speed },
  moves: Object.fromEntries([['walk'], ['run'], ['flee', { hidden: true }], ['carry'], ['sneak'], ['pronk', { level: 2 }], ['skate', { wear: WARM, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  mishap: { odds: .05, level: 2, play: MISHAP },
  cuts: { play: 'steal-wire', bites: [24, 40, 56], at: [27, 21], word: 'MUNCH', tell: 'hum', eats: true },
  pranks: { lead: 5, mistaken: 5, buff: 4, stray: 3, block: 2 }, // what he starts with the others, see player/blind.js
  insulated: true,
  foods: [{ id: 'hay', name: 'Hay', eat: 'eat-hay' }, { id: 'apple', name: 'Apple', eat: 'eat' }, { id: 'carrot', name: 'Carrot', eat: 'eat-carrot' }, { id: 'cactus', name: 'Cactus', eat: 'eat-cactus' }, { id: 'popcorn', name: 'Popcorn', eat: 'eat-popcorn', rarity: 'common' }, { id: 'bunch', name: 'Bunch of flowers', eat: 'eat-bunch' }, { id: 'floss', name: 'Candy floss', eat: 'eat-floss', rarity: 'uncommon' }],
  things: [
    { id: 'comb', name: 'Comb', use: 'comb', quick: true }, { id: 'clip', name: 'Hair clip', use: 'clip', quick: true }, { id: 'specs', name: 'Glasses', use: 'specs', quick: true }, { id: 'torch', name: 'Torch', use: 'torch', quick: true }, { id: 'tome', name: 'Thick book', use: 'story', quick: true, says: true }, { id: 'dart', name: 'Dart', use: 'darts', quick: true },
    { id: 'pipes', name: 'Pan pipes', use: 'flute', quick: true }, { id: 'ball', name: 'Ball', use: 'ball', quick: true }, { id: 'map', name: 'Old map', use: 'read', quick: true }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' }, { id: 'egg', name: 'An egg', gives: 'friend' },
  ],
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  stages: { abbey: { scene: 'crossing', up: [2, 18], down: [150, 166] }, selfie: { scene: 'citadel', up: [2, 18], down: [142, 158] }, noon: { scene: 'western', up: [2, 16], down: [166, 182] }, circle: { scene: 'savanna', up: [2, 16], down: [166, 182], moves: [40, 84] } }, // the scenes behind his easter eggs (player/staged.js)
  copies: { 'cobble:saber': 'steal-saber', 'nimbo:captcha': 'steal-captcha', 'nook:matrix': 'steal-matrix', 'rollo:juggle': 'steal-juggle' }, // whose easter egg he has a version of his own of, after he has watched it
  spot: { kind: 'coats', sits: ['confide', 'confide', 'loaf'], leads: ['confide'], unpacks: { in: 'furnish', out: 'unfurnish' }, lips: kit.lipsAt, name: 'A coat stand on a rug', moved: ['Hold on to him!', 'Is it windy in here?', 'He gets sick in cars.'] },
  costume: 'super', // what he wears among the heroes
  wear: [
    { id: 'plain', name: 'Just wool' }, { id: 'bell', name: 'Bell', rarity: 'common' }, { id: 'bandana', name: 'Bandana', rarity: 'common' }, { id: 'tie', name: 'Tie', rarity: 'common' }, { id: 'scarf', name: 'Scarf', rarity: 'common', season: 'winter' }, { id: 'pompoms', name: 'Pompoms', rarity: 'uncommon' },
    { id: 'cap', name: 'Cap', rarity: 'common' }, { id: 'tophat', name: 'Top hat', rarity: 'common' }, { id: 'shades', name: 'Sunglasses, to be safe', rarity: 'common' }, { id: 'bow', name: 'Bow', rarity: 'common' }, { id: 'lampshade', name: 'Lampshade', rarity: 'uncommon' }, { id: 'cone', name: 'Traffic cone', rarity: 'uncommon' }, { id: 'curlers', name: 'Curlers', rarity: 'uncommon' }, { id: 'headlamp', name: 'Headlamp', rarity: 'uncommon' }, { id: 'chullo', name: 'Hat from the Andes', rarity: 'uncommon' }, { id: 'crown', name: 'Crown', rarity: 'rare' },
    { id: 'beanie', name: 'Woolly hat', rarity: 'common', season: 'winter' }, { id: 'santa', name: 'Santa hat', rarity: 'uncommon', season: 'christmas', auto: false }, { id: 'party', name: 'Party hat', rarity: 'common', season: 'newyear' }, { id: 'hearts', name: 'Heart glasses', rarity: 'uncommon', season: 'valentine' }, { id: 'wreath', name: 'Flowers', rarity: 'uncommon', season: 'spring' }, { id: 'nest', name: 'A bird who lives there now', rarity: 'rare', season: 'spring' },
    { id: 'bunny', name: 'More ears', rarity: 'uncommon', season: 'easter' }, { id: 'straw', name: 'Straw hat', rarity: 'uncommon', season: 'summer' }, { id: 'acorn', name: 'Acorn cap', rarity: 'uncommon', season: 'autumn' }, { id: 'witch', name: 'Witch hat', rarity: 'uncommon', season: 'halloween' },
    { id: 'disco', name: 'Mirror ball', rarity: 'epic', season: 'newyear' }, { id: 'cupid', name: 'Cupid', rarity: 'epic', season: 'valentine' }, { id: 'bee', name: 'Bee', rarity: 'epic', season: 'spring' }, { id: 'egg', name: 'Easter egg', rarity: 'epic', season: 'easter' }, { id: 'icecream', name: 'Ice cream', rarity: 'epic', season: 'summer' }, { id: 'toadstool', name: 'Toadstool', rarity: 'epic', season: 'autumn' }, { id: 'ghost', name: 'Ghost, holes in the wrong place', rarity: 'epic', season: 'halloween' }, { id: 'tree', name: 'Christmas tree', rarity: 'legendary', season: 'christmas' }, { id: 'snowman', name: 'Snowman', rarity: 'epic', season: 'winter' },
    { id: 'rug', name: 'Rug from the old palace', rarity: 'epic' }, { id: 'shorn', name: 'Fresh from the barber', rarity: 'epic' }, { id: 'sheep', name: 'In disguise', rarity: 'epic' }, { id: 'pinata', name: 'Piñata', rarity: 'legendary' }, { id: 'astro', name: 'Astronaut', rarity: 'legendary' }, { id: 'super', name: 'If looks could grill', rarity: 'legendary' },
    { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
    { id: 'court', name: 'Hat with legs', rarity: 'legendary', reward: 'tip' },
  ],
  colours: [{ id: 'rust', name: 'Rust' }, { id: 'cream', name: 'Cream', rarity: 'common' }, { id: 'choc', name: 'Milk and chocolate', rarity: 'common' }, { id: 'grey', name: 'Grey', rarity: 'common' }, { id: 'coal', name: 'Coal', rarity: 'uncommon' }, { id: 'blossom', name: 'Blossom', rarity: 'rare' }, { id: 'gold', name: 'Gold', rarity: 'epic' }].map(c => ({ swatch: WOOLS[c.id][0][2], ...c })),
  hands: { items: kit.ITEMS, rect: kit.rect, at: [-1, -4] }, // what he can carry, how a thing is drawn, and where his grip is from the spot his things are drawn at
  games: { hand: 'rock', glad: 'proud', bite: [26, 10, 4] }, // when he plays with you, see ../README.md. A hoof is always a rock
  mouth: [23, 22], swim: { id: 'walk', deep: 14, say: 'Is it raining?' },
  watches: { notice: ['lost', 'Is something on?'], warn: ['bump', 'Behind you! Or in front!'], ouch: ['wave', 'What was that?'], blame: ['spat', 'That was the lamp.'], gotcha: ['well', 'I saw that coming.'], laugh: ['cheer'] }, // what he does while others are on stage
  onlooker: { wakes: 1.6, nosy: 0.7, shy: 0.1, own: ['moth', 'lost', 'yawn'] }, // while others are on stage: he comes to see, and looks at something else
  crowd: { cousin: 'laugh', emperor: 'scared', player: 'dance', drama: 'laugh', cowbell: 'dance', quiff: 'dance', luck: 'scared', coyote: 'laugh', barber: 'laugh', carpet: 'laugh' }, // how the others take his easter eggs
  shake: { bits: dress => { const c = WOOLS[dress?.colour] || WOOLS.rust; return [c[0][2], c[0][3], '#fff2c4']; }, after: 'shake' },
  slots: LOOKS,
  dress: (outfit, colour) => ({ outfit, colour }),
  secrets: [
    { id: 'cousin', name: 'A relative of somebody', hint: 'Some families have one like this, and nobody can follow a word' }, { id: 'emperor', name: 'He used to be somebody', hint: 'He was important once, until he drank from the wrong bottle' }, { id: 'player', name: 'The best player of 1997', hint: 'It really was good at one thing, and it was not kind to him' }, { id: 'credits', name: 'Those responsible', hint: 'They have been replaced at great expense' },
    { id: 'drama', name: 'Such a drama', hint: 'Every group chat has one of these' }, { id: 'two', name: 'Which way?', hint: 'A doctor who talked to animals knew one with two heads' }, { id: 'justice', name: 'Blind, as it should be', hint: 'She stands on the courthouse, and she can\'t see either' }, { id: 'swing', name: 'Three goes', hint: 'There is a party, and something colourful hangs over it' },
    { id: 'abbey', name: 'Across the road', hint: 'Four of them, a zebra crossing, and a street in London' }, { id: 'selfie', name: 'They came for the ruins', hint: 'A famous old city in the mountains. Somebody is in the way' }, { id: 'carpet', name: 'It still flies', hint: 'It is somewhere under his fringe, rolled up' }, { id: 'mop', name: 'Somebody had to', hint: 'Has the floor always been so clean?' },
    { id: 'rapunzel', name: 'Let it down', hint: 'There is a tower without stairs' }, { id: 'barber', name: 'Only the ends, please', hint: 'It would take somebody small, and very quick' }, { id: 'coyote', name: 'Nobody told him', hint: 'You only fall once you look down' }, { id: 'luck', name: 'A nice quiet walk', hint: 'He has never had an accident, he says' },
    { id: 'cowbell', name: 'More of it', hint: 'There is a fever, and only one thing helps' }, { id: 'quiff', name: 'He has left the building', hint: 'That fringe goes the other way, too' }, { id: 'thread', name: 'One loose end', hint: 'It should have been left alone' }, { id: 'noon', name: 'High noon', hint: 'This town is not big enough for him and a cactus' },
    { id: 'circle', name: 'The circle of wool', hint: 'Somebody was born, and everybody has to see it' }, { id: 'chess', name: 'Without looking', hint: 'Grandmasters do it with a blindfold' }, { id: 'optician', name: 'The first line, please', hint: 'He has an appointment about his eyes' }, { id: 'tail', name: 'Pin it on', hint: 'A game for birthdays, and he is good at the first half', play: SCENES.tail },
    { id: 'wall', name: 'Who put that there?', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'It was dark up there', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space },
    { id: 'flake', name: 'One landed on him', hint: 'He needs something warm to wear, and a moment', wear: WARM }, { id: 'slalom', name: 'Every single gate', hint: 'Dress him for the snow, and keep out of the way', wear: WARM }, { id: 'pole', name: 'They told him not to', hint: 'Something warm to wear, a lamp post, and hard frost', wear: WARM },
    /* the thank-you for a tip: only with the costume that comes with it, and it is never counted as missing */
    { id: 'guard', name: 'On duty', hint: 'They are not allowed to laugh', wear: ['court'], reward: 'tip' },
  ],
  achievements: [
    { id: 'combs-5', name: 'It is in there somewhere', how: 'Give him a comb 5 times', when: { count: 'item:comb', of: 5 } }, { id: 'cactus-10', name: 'It tickles', how: 'Feed him 10 cactuses', when: { count: 'feed:cactus', of: 10 } }, { id: 'clips-5', name: 'So that is what it looks like', how: 'Give him a hair clip 5 times', when: { count: 'item:clip', of: 5 } }, { id: 'pipes-10', name: 'From the high mountains', how: 'Have him play the pan pipes 10 times', when: { count: 'anim:flute', of: 10 } },
    { id: 'thrown', name: 'What was that?', how: 'Throw him into the wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'blind', name: 'With his eyes shut', how: 'See him play chess, judge and swing a stick', when: { secretsOf: ['chess', 'justice', 'swing'] } }, { id: 'hats', name: 'He says they all look the same', how: 'Try on every hat', when: { each: LOOKS.head.map(c => 'wear:' + c) } }, { id: 'wools', name: 'The whole herd', how: 'Try on all of his colours', when: { each: Object.keys(WOOLS).map(c => 'colour:' + c) } },
  ],
  post: ['Here. I think it is a letter. Or a cat.', 'This was in front of my nose. It is yours, probably.'],    // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['It smells like a sad ending.', 'Chapter one: paper. Chapter two: more paper.', 'I read it twice. It was a menu.', 'Very moving. I may have held it upside down.', 'It is about a llama. They all are.', 'A good book. A little dry.'],
  /* the little llamas */
  little: {
    names: KIDS, w: 28, h: 26, feet: { x: 14, y: 25 }, gap: 22, scale: 1, speed: 24, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir } = {}) => ({ ...kit.picture(28, 26, l => { const air = state === 'jumping', glad = state === 'happy' || state === 'done'; kit.cria(l, 1, 0 - (state === 'happy' ? Math.round(3 * Math.abs(Math.sin(f / 3))) : 0), f, { kind: i % 5, walk: state === 'walking' || air, open: glad && f % 12 < 7, up: glad ? 2 : 0, wag: glad }); if (state === 'working') kit.task(l, i, -9, 0, f); }), flip: dir > 0 }),
  },
});
