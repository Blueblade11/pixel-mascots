/* What the player needs to know about Dunk the mallard. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const own = PIXEL_MASCOTS.dunk, { kit, COLOURS: DRAKES, FLOOR: GROUND, OX: LEFT, OY: TOP, FPS: RATE, A: ANIM } = own;
const SNOWY = ['beanie', 'scarf', 'santa', 'nutcracker'], LOOKS = own.SLOTS, SOLO = { giant: GIANT }, KIDS = ['yellow', 'brown', 'gold', 'grey', 'pink'];
Object.assign(own, {
  wish: { act: 'tea', pic: 'tea-10' }, // what only he wishes for
  about: 'A mallard with manners. He brings back what Gus took', feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { seat: 5, w: 38, h: 33, over: 6, reach: 24 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => (SOLO[id] ? SOLO[id](f, o) : kit.frame(id, f, o)), intro: kit.introOf, outro: kit.outroOf, undo: true, stands: id => ANIM[id]?.at && 38 - ANIM[id].at[0], fps: id => ANIM[id]?.fps || RATE,
  gaze: { speed: 6, patience: 16 }, // how he looks at the pointer, see player/gaze.js
  peeks: .22, // how far his feet stay behind the edge of the page when he looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'sway', 'stare', 'guard'], quiet: ['quiet', 'roof'], bedtime: ['off'], peek: ['peek'], over: ['over'], moment: ['jump', 'drink', 'preen', 'yawn', 'flap', 'drip', 'snail', 'watch', 'dust', 'sneeze', 'bow', 'puddle', 'stones', 'boat', 'tea', 'fiddle'],
    thinking: ['think', 'ponder', 'pace'], writing: ['work', 'rush', 'scribe'], tool: ['read', 'sort', 'mend'], subagents: ['sort', 'pace', 'rush'], calling: ['wave'], thanks: ['bow'], compacting: ['pack', 'load'],
    waiting: ['wave', 'cough', 'ask', 'knock', 'card'], done: ['party', 'dance', 'proud'], failed: ['count', 'sorry', 'dizzy', 'faint', 'rain'], asleep: ['sleep', 'float'], waking: ['wake', 'stretch'], tap: ['hearts', 'kiss', 'preen'], tickle: ['ruffle', 'duck'],
    hungry: ['hungry', 'tummy', 'table', 'beg'], full: ['full'], kick: ['flap'], growing: ['grow'], hello: ['bow', 'wave'], coin: ['coin'], meet: ['bow', 'wave', 'after'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['fiddle'], listen: ['tunes'], nod: ['nod'], mind: ['mind'], types: ['types'], well: ['well'], ready: ['fiddle-wait'], scared: ['scared'], slip: ['slip'], sing: ['sing'], dine: ['dine'], homage: ['homage'], faint: ['ko'], revive: ['getup'], unmoved: ['count'], snubbed: ['tuts'], leap: ['leap'], party: ['cheer'], hero: ['hero'], takeoff: ['takeoff'], touchdown: ['touchdown'],
  },
  glide: [44, 60],
  pace: { id: 'pace', speed: ANIM.pace.speed },
  moves: Object.fromEntries([['walk'], ['run'], ['flee', { hidden: true }], ['carry'], ['sneak'], ['fly', { level: 2 }], ['glide', { hidden: true }], ['skate', { wear: SNOWY, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  mishap: { odds: .05, level: 2, play: MISHAP },
  cuts: { play: 'steal-wire', bites: [24, 40, 56], at: [28, 13], word: 'SNIP', tell: 'tuts' },
  pranks: { glove: 5, halves: 5, returns: 5 }, loves: ['rain'], // what he starts with the others, see player/gentleman.js
  foods: [{ id: 'bread', name: 'Bread', eat: 'eat' }, { id: 'peas', name: 'Peas', eat: 'eat-peas' }, { id: 'sandwich', name: 'Cucumber sandwich', eat: 'eat-sandwich' }, { id: 'tart', name: 'Cherry tart', eat: 'eat-tart', rarity: 'common' }, { id: 'corn', name: 'Corn on the cob', eat: 'eat-corn' }, { id: 'biscuits', name: 'Tea and two biscuits', eat: 'eat-biscuit', rarity: 'common' }, { id: 'jelly', name: 'Raspberry jelly', eat: 'eat-jelly', rarity: 'uncommon' }],
  things: [
    { id: 'key', name: 'Your key', use: 'keyback', quick: true }, { id: 'shoe', name: 'Somebody\'s shoe', use: 'polish', quick: true }, { id: 'letter', name: 'His post', use: 'letter', quick: true, says: true }, { id: 'tome', name: 'Long novel', use: 'story', quick: true }, { id: 'stone', name: 'Flat stone', use: 'stones', quick: true },
    { id: 'boat', name: 'Paper boat', use: 'boat', quick: true }, { id: 'ball', name: 'Croquet ball', use: 'ball', quick: true }, { id: 'cup', name: 'Cup of tea', use: 'tea', quick: true }, { id: 'brush', name: 'Brush', use: 'dust', quick: true }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' }, { id: 'egg', name: 'An egg', gives: 'friend' },
  ],
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  copies: { 'gus:knife': 'steal-knife', 'gus:door': 'steal-door', 'cobble:sword': 'steal-sword', 'gus:mirror': 'steal-mirror' }, // whose easter egg he has a version of his own of, after he has watched it
  spot: { kind: 'pond', sits: ['paddle', 'dabble', 'float'], leads: ['puddle', 'dabble'], unpacks: { in: 'pond', out: 'unpond' }, name: 'A pond with reeds', moved: ['Mind the reeds, please.', 'It is spilling, if I may say so.', 'No running near the edge!'] },
  costume: 'hero', // what he wears among the heroes
  wear: [
    { id: 'plain', name: 'Just feathers' }, { id: 'bowtie', name: 'Bow tie', rarity: 'common' }, { id: 'cravat', name: 'Cravat', rarity: 'common' }, { id: 'pearls', name: 'Pearls', rarity: 'uncommon' }, { id: 'medal', name: 'Medal', rarity: 'uncommon' }, { id: 'scarf', name: 'Scarf', rarity: 'common', season: 'winter' },
    { id: 'tophat', name: 'Top hat', rarity: 'common' }, { id: 'bowler', name: 'Bowler hat', rarity: 'common' }, { id: 'party', name: 'Party hat', rarity: 'common' }, { id: 'cap', name: 'Cap', rarity: 'common' }, { id: 'deer', name: 'Deerstalker', rarity: 'uncommon' }, { id: 'boater', name: 'Straw boater', rarity: 'uncommon' }, { id: 'monocle', name: 'Monocle', rarity: 'uncommon' }, { id: 'crown', name: 'Crown', rarity: 'rare' },
    { id: 'beanie', name: 'Woolly hat', rarity: 'common', season: 'winter' }, { id: 'santa', name: 'Santa hat', rarity: 'uncommon', season: 'christmas', auto: false }, { id: 'sparkler', name: 'Sparkler', rarity: 'uncommon', season: 'newyear' }, { id: 'rose', name: 'A rose, held with care', rarity: 'uncommon', season: 'valentine' }, { id: 'lily', name: 'Water lily', rarity: 'uncommon', season: 'spring' }, { id: 'frog', name: 'A frog who likes it there', rarity: 'rare', season: 'spring' },
    { id: 'cosy', name: 'Egg cosy', rarity: 'uncommon', season: 'easter' }, { id: 'knots', name: 'Knotted handkerchief', rarity: 'uncommon', season: 'summer' }, { id: 'leaf', name: 'A leaf that fell on him', rarity: 'common', season: 'autumn' }, { id: 'bat', name: 'A bat, asleep', rarity: 'uncommon', season: 'halloween' },
    { id: 'bubbly', name: 'Bottle of bubbly', rarity: 'epic', season: 'newyear' }, { id: 'jack', name: 'Jack of hearts', rarity: 'epic', season: 'valentine' }, { id: 'pond', name: 'A whole pond', rarity: 'epic', season: 'spring' }, { id: 'carrot', name: 'Carrot', rarity: 'epic', season: 'easter' }, { id: 'bather', name: 'Bathing suit of 1900', rarity: 'epic', season: 'summer' }, { id: 'scarecrow', name: 'Scarecrow', rarity: 'epic', season: 'autumn' }, { id: 'phantom', name: 'Phantom', rarity: 'epic', season: 'halloween' }, { id: 'nutcracker', name: 'Nutcracker', rarity: 'legendary', season: 'christmas' },
    { id: 'tux', name: 'Dinner jacket', rarity: 'epic' }, { id: 'squire', name: 'Tweed', rarity: 'epic' }, { id: 'ace', name: 'Flying ace', rarity: 'epic' }, { id: 'rubber', name: 'Rubber duck', rarity: 'epic' }, { id: 'swan', name: 'Swan, one day', rarity: 'legendary' }, { id: 'hero', name: 'The Duck Wonder', rarity: 'legendary' }, { id: 'devil', name: 'Real devil', rarity: 'legendary' },
    { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
    { id: 'court', name: 'Quack of arms', rarity: 'legendary', reward: 'tip' },
  ],
  colours: [{ id: 'mallard', name: 'Mallard' }, { id: 'hen', name: 'Brown, like his mother', rarity: 'common' }, { id: 'white', name: 'White', rarity: 'common' }, { id: 'teal', name: 'Teal', rarity: 'uncommon' }, { id: 'tufted', name: 'Tufted', rarity: 'uncommon' }, { id: 'mandarin', name: 'Mandarin', rarity: 'rare' }, { id: 'gold', name: 'Gold', rarity: 'epic' }].map(c => ({ swatch: DRAKES[c.id][0][1], ...c })),
  hands: { items: kit.ITEMS, rect: kit.rect, at: [-1, -5] }, // what he can carry, how a thing is drawn, and where his grip is from the spot his things are drawn at
  mouth: [22, 24], swim: { id: 'float', deep: 8, say: 'At last, a proper pond.' },
  watches: { notice: ['guard', 'Oh?'], warn: ['cough', 'Pardon me! Behind you!'], ouch: ['sorry', 'Are you hurt?'], blame: ['tuts', 'Gus. Really.'], gotcha: ['well', 'Well played.'], laugh: ['ruffle'] }, // what he does while others are on stage
  onlooker: { wakes: 0.5, nosy: 0.35, shy: 0.5, own: ['preen', 'watch', 'dust'] }, // while others are on stage: he doesn't stare, that isn't done
  stages: { nessie: { scene: 'loch', up: [0, 14], down: [142, 158] }, band: { scene: 'icesea', up: [2, 18], down: [168, 186] }, raft: { scene: 'icesea', up: [0, 14], down: [158, 174] }, poppins: { scene: 'chimneys', up: [2, 18], down: [150, 166] }, fog: { scene: 'airfield', up: [2, 18], down: [158, 174], moves: [90, 152] } }, // the scenes behind his easter eggs, player/staged.js
  games: { hand: 'copies', glad: 'bow', sad: 'well', bite: [21, 12, 7] }, // when he plays with you: after you, always
  crowd: { jekyll: 'scared', season: 'scared', band: 'dance', rolls: 'laugh', silly: 'laugh', giant: 'scared', poppins: 'laugh', nessie: 'scared', vault: 'laugh' }, // how the others take his easter eggs
  recalls: { odds: .4, lines: ['Ah yes. Wings.', 'I beg your pardon!', 'No harm done.', 'That was on purpose, was it?'] }, // thrown, he sometimes remembers what the wings are for
  shake: { bits: dress => { const c = DRAKES[dress?.colour] || DRAKES.mallard; return [c[0][1], c[2][1], c[1][1]]; }, after: 'ruffle' },
  slots: LOOKS,
  dress: (outfit, colour) => ({ outfit, colour }),
  secrets: [
    { id: 'rabbit', name: 'Duck, or rabbit', hint: 'An old picture has two answers' }, { id: 'clockwork', name: 'Made in 1739', hint: 'Somebody in France built one that could eat' }, { id: 'cargo', name: 'Lost at sea', hint: 'A ship lost a box in 1992, and they are still arriving' }, { id: 'hook', name: 'Number seven', hint: 'There is a game like this at the fair' },
    { id: 'vault', name: 'A dip before breakfast', hint: 'Some people keep it in the bank. He swims in it' }, { id: 'agent', name: 'The name is Dunk', hint: 'Shaken, and he would rather not have been' }, { id: 'decoy', name: 'She does not say much', hint: 'He has met somebody. She is a bit wooden' }, { id: 'detective', name: 'The case of the wet feet', hint: 'Somebody has been here, and left tracks' },
    { id: 'fog', name: 'The last plane', hint: 'There is fog, and somebody has to stay' }, { id: 'shield', name: 'Manners', hint: 'He never goes out without his umbrella' }, { id: 'lake', name: 'He went for a swim', hint: 'It is a hot day in Derbyshire' }, { id: 'band', name: 'One more song', hint: 'The water is rising, and he plays on' },
    { id: 'raft', name: 'There was room for two', hint: 'It is only a door, but it floats' }, { id: 'jekyll', name: 'The other Dunk', hint: 'Even a gentleman has another side. He keeps it in a bottle' }, { id: 'rolls', name: 'The dance of the rolls', hint: 'Two forks, two rolls, and time until dinner' }, { id: 'silly', name: 'A perfectly normal walk', hint: 'There is a ministry for this' },
    { id: 'teaparty', name: 'No room, no room', hint: 'It is always six o\'clock there' }, { id: 'coat', name: 'After you', hint: 'There is a puddle in the way of somebody small' }, { id: 'newton', name: 'Things fall down', hint: 'He sits under a tree and thinks of nothing' }, { id: 'season', name: 'A mistake on the sign', hint: 'It is the season for something. But for what?' },
    { id: 'nessie', name: 'The most famous photograph', hint: 'Something has been seen in the loch' }, { id: 'question', name: 'That is the question', hint: 'He has an egg, a collar and a great deal to say' }, { id: 'poppins', name: 'The wind has turned', hint: 'When it does, he takes his umbrella and goes' },
    { id: 'parade', name: 'Every day at eleven', hint: 'It starts at the lift and ends at the fountain', play: SCENES.parade }, { id: 'giant', name: 'Good heavens', hint: 'Something large and yellow is in the harbour', play: SCENES.giant },
    { id: 'wall', name: 'Somebody said duck', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'Higher than ducks go', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space },
    { id: 'flake', name: 'One of a kind', hint: 'He needs something warm to wear, and a moment', wear: SNOWY }, { id: 'snowduck', name: 'The same, in white', hint: 'Dress him for the snow, and he has company soon', wear: SNOWY },
    { id: 'icehole', name: 'It was a puddle yesterday', hint: 'He needs something warm to wear, and he should have looked first', wear: SNOWY }, { id: 'midnight', name: 'When the clock strikes twelve', hint: 'Dress him warmly, and wait until the toys wake up', wear: SNOWY, play: SCENES.midnight },
    /* the thank-you for a tip: only with the costume that comes with it, and it is never counted as missing */
    { id: 'announce', name: 'Hear ye, but quietly', hint: 'It is a very long trumpet', wear: ['court'], reward: 'tip' },
  ],
  achievements: [
    { id: 'keys-5', name: 'Lost and found', how: 'Let him bring back your key 5 times', when: { count: 'item:key', of: 5 } }, { id: 'peas-10', name: 'Better than bread', how: 'Give him 10 helpings of peas', when: { count: 'feed:peas', of: 10 } }, { id: 'letters-5', name: 'Yours sincerely', how: 'Give him his post 5 times', when: { count: 'item:letter', of: 5 } }, { id: 'tea-10', name: 'Tea at four', how: 'Have tea with him 10 times', when: { count: 'anim:tea', of: 10 } },
    { id: 'thrown', name: 'I beg your pardon', how: 'Throw him into the wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'ships', name: 'A life at sea', how: 'See him with the band, on the door and among the lost ones', when: { secretsOf: ['band', 'raft', 'cargo'] } }, { id: 'hats', name: 'He takes it off to nobody', how: 'Try on every hat', when: { each: LOOKS.head.map(c => 'wear:' + c) } }, { id: 'feathers', name: 'Every duck on the pond', how: 'Try on all of his colours', when: { each: Object.keys(DRAKES).map(c => 'colour:' + c) } },
  ],
  post: ['This came for you. I have not opened it.', 'I signed for it. I hope that was all right.'],    // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['Dear sir, your goose is in my pond again.', 'My aunt writes. She has been to a lake.', 'They thank me for the shoe. It was no trouble.', 'With the kindest regards, and one feather.', 'An invitation! It says to bring no bread.', 'It is from Gus. It says honk.'],
  /* the ducklings */
  little: {
    names: KIDS, w: 28, h: 22, feet: { x: 14, y: 21 }, gap: 22, scale: 1, speed: 24, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir } = {}) => ({ ...kit.picture(28, 22, l => { const air = state === 'jumping', glad = state === 'happy' || state === 'done'; kit.duckling(l, 1, 0 - (state === 'happy' ? Math.round(2 * Math.abs(Math.sin(f / 3))) : 0), f, { kind: i % 5, walk: state === 'walking' || air, open: glad && f % 12 < 7, up: glad ? 2 : 0 }); if (state === 'working') kit.task(l, i, -8, 0, f); }), flip: dir > 0 }),
  },
});
