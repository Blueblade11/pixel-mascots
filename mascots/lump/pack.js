/* What the player needs to know about Lump the cat and the three mice. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const own = PIXEL_MASCOTS.lump, { kit, COLOURS: FURS, OX: LEFT, OY: TOP, FLOOR: GROUND, FPS: RATE, A: ANIM } = own;
const { lerp } = kit, SNOWY = ['winter', 'scarf', 'santa', 'sleigh'], LOOKS = own.SLOTS;
/* pictures of their own, for the secrets: one of the staff, one who is on holiday, and the dot */
const middle = fn => { const l = kit.layer(); fn(l); return l; };
const SOLO = {
  mouse: (f, o = {}) => middle(l => kit.mouse(l, 38, GROUND, f + (o.start || 0), { ramp: FURS[['cream', 'ginger', 'night', 'smoke'][(o.look || 0) % 4]][3], bare: 1 })),
  holiday: (f, o = {}) => middle(l => kit.holiday(l, 38, GROUND, f, o.rest)),
  'red-dot': () => middle(l => kit.dot(l)),
};
/* one of the four sizes and prices of a look */
const look = (id, name, rarity, more) => ({ id, name, rarity, ...more });
Object.assign(own, {
  about: 'A cat who has never walked a step, and the three mice who see to that', feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { seat: 8, back: 30, w: 42, h: 35, over: 14, reach: 34 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => (SOLO[id] ? SOLO[id](f, o) : kit.frame(id, f, o)), intro: kit.introOf, outro: kit.outroOf, undo: true, stands: id => ANIM[id]?.at && 38 - ANIM[id].at[0], fps: id => ANIM[id]?.fps || RATE,
  wish: { act: 'cheese', pic: 'cheese-10' }, // what only Lump wishes for: that somebody pays the staff
  gaze: { speed: 2.8, patience: 12 }, // how Lump looks at the pointer, see player/gaze.js: slowly, and it isn't worth much time
  peeks: .3, // how far they stay behind the edge of the page when a mouse looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'swap', 'stare', 'tailwatch'], quiet: ['quiet', 'roof'], bedtime: ['off'], peek: ['peek'], over: ['over'], moment: ['yawn', 'wash', 'sneeze', 'knead', 'scratch', 'sigh', 'cup', 'jump', 'wand', 'yarn', 'chess', 'spa', 'portrait', 'tower', 'fishbowl', 'story'], snowy: ['cocoa'],
    thinking: ['think', 'ponder', 'meditate'], writing: ['work', 'rush', 'scribe'], tool: ['read', 'dig', 'fix'], subagents: ['scribe', 'read', 'work'], calling: ['wave'], thanks: ['proud'], compacting: ['load', 'pump'],
    waiting: ['wave', 'ask', 'sign', 'knock'], done: ['party', 'dance', 'proud'], failed: ['blame', 'flop', 'dizzy', 'sulk', 'rain'], asleep: ['sleep', 'snore'], waking: ['wake', 'stretch'], tap: ['hearts', 'butt'], tickle: ['enough', 'puffed'],
    hungry: ['hungry', 'tummy', 'menu', 'drool'], full: ['full'], kick: ['stretch'], growing: ['grow'], hello: ['wave'], coin: ['coin'], meet: ['butt', 'wave', 'hearts'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['triangle'], listen: ['tunes'], nod: ['nod'], mind: ['mind'], types: ['types'], well: ['well'], ready: ['triangle-wait'], scared: ['scared'], slip: ['slip'], unmoved: ['stare'], sing: ['sing'], dine: ['dine'], homage: ['homage'], faint: ['ko'], revive: ['getup'], leap: ['leap'], party: ['cheer'], hero: ['hero'],
  },
  glide: [40, 70],
  mishap: { odds: .05, level: 2, play: MISHAP },
  moves: Object.fromEntries([['walk'], ['run'], ['flee', { hidden: true }], ['carry'], ['sneak', { holds: true }], ['crew', { level: 2 }], ['float', { hidden: true }], ['sled', { wear: SNOWY, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  cuts: { play: 'steal-wire', bites: [24, 40, 56], at: [41, 5], word: 'NIBBLE', tell: 'proud' }, heavy: .8, pranks: { lapcat: 5, tower: 3, ride: 2 },                          // what Lump starts with the others: whatever can be done lying down
  foods: [{ id: 'fish', name: 'Fish', eat: 'eat' }, { id: 'shrimp', name: 'Shrimp', eat: 'eat-shrimp' }, { id: 'tin', name: 'The good tin', eat: 'eat-tin', rarity: 'common' }, { id: 'cheese', name: 'Cheese', eat: 'eat-cheese' }, { id: 'meatballs', name: 'Meatballs', eat: 'eat-meatballs' }, { id: 'cream', name: 'Strawberry cream', eat: 'eat-cream' }, { id: 'chicken', name: 'Roast chicken', eat: 'eat-chicken', rarity: 'uncommon' }].map(f => ({ ...f, skip: true })),
  things: [
    { id: 'saucer', name: 'Saucer of milk', use: 'drink', quick: true }, { id: 'yarn', name: 'Ball of wool', use: 'yarn', quick: true }, { id: 'box', name: 'Cardboard box', use: 'fits', quick: true }, { id: 'bowl', name: 'Fish channel', use: 'fishbowl', quick: true }, { id: 'ball', name: 'Ball', use: 'ball', quick: true },
    { id: 'bell', name: 'Bell for the staff', use: 'call', quick: true, says: true }, { id: 'book', name: 'Book', use: 'story', quick: true }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' }, { id: 'basket', name: 'Basket', gives: 'friend' },
  ],
  /* for player/kings.js: his crown, and the mice without him. at: where each of them is, from the middle of the picture */
  crown: () => kit.crop(l => kit.crown(l, 38, 40)),
  crew: (at, { f, runs, dir, arms, low, shut, gx }, look) => kit.picture(52, 18, l => at.forEach(({ x, i }) => kit.crew(l, x, 0, runs ? { ...kit.legs(f + i * 2, 6, 1.8, 2), side: -dir } : { arms: arms ? 'up' : 0, sq: low ? 1.5 : 0, happy: 0, up: arms && !low && (f + i * 5) % 14 < 5, shut, gx }, look))),
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  costume: 'hero', // what Lump wears among the heroes
  wear: [
    { id: 'plain', name: 'Just the cat' }, look('bell', 'Little bell', 'common'), look('bowtie', 'Bow tie', 'common'), look('bandana', 'Bandana', 'common'), look('bow', 'Bow', 'common'), look('party', 'Party hat', 'common'), look('straw', 'Straw hat', 'common'), look('nightcap', 'Nightcap', 'common'),
    look('winter', 'Woolly hats', 'common', { season: 'winter' }), look('scarf', 'Scarf', 'common', { season: 'winter' }), look('eggshell', 'Eggshell', 'common', { season: 'easter' }), look('acorn', 'Acorn cap', 'common', { season: 'autumn' }), look('sprout', 'Sprout', 'common', { season: 'spring' }), look('shades', 'Sunglasses', 'common', { season: 'summer' }),
    look('cheesehat', 'Cheese hat', 'uncommon'), look('chef', 'Chef', 'uncommon'), look('cowboy', 'Cowboy hat', 'uncommon'), look('lei', 'Garland of flowers', 'uncommon'), look('ruff', 'Ruff', 'uncommon'), look('medal', 'Medal for lying down', 'uncommon'), look('santa', 'Santa hats', 'uncommon', { season: 'christmas' }), look('witch', 'Witch hat', 'uncommon', { season: 'halloween' }), look('glitter', 'Glitter for midnight', 'uncommon', { season: 'newyear' }), look('hearts', 'Hearts', 'uncommon', { season: 'valentine' }),
    look('tophat', 'Top hats', 'uncommon'), look('flowers', 'Flowers', 'rare'), look('pirate', 'Pirates', 'rare'), look('crown', 'Crown', 'rare'), look('goldchain', 'Gold chain', 'rare'),
    look('maneki', 'Lucky cat', 'epic', { season: 'newyear' }), look('cupcake', 'Cupcake', 'epic', { season: 'valentine' }), look('chick', 'The last to hatch', 'epic', { season: 'easter' }), look('bee', 'Bumblebee', 'epic', { season: 'spring' }), look('flamingo', 'Pool party', 'epic', { season: 'summer' }), look('mushroom', 'Toadstool', 'epic', { season: 'autumn' }), look('pumpkin', 'Pumpkin', 'epic', { season: 'halloween' }), look('sleigh', 'Santa, delivered', 'epic', { season: 'christmas' }),
    look('sushi', 'Salmon on rice', 'epic'), look('bread', 'Loaf', 'epic'), look('pharaoh', 'As in the old days', 'legendary'), look('hero', 'Weapon Zzz', 'legendary'), look('postie', 'Post, lying down', 'legendary', { reward: 'shared' }), look('king', 'His Majesty', 'legendary'), look('court', 'Lord of the change', 'legendary', { reward: 'tip' }),
  ],
  colours: [{ id: 'cream', name: 'Cream' }, { id: 'ginger', name: 'Ginger', rarity: 'common' }, { id: 'smoke', name: 'Smoke', rarity: 'common' }, { id: 'night', name: 'Night', rarity: 'uncommon' }, { id: 'seal', name: 'Dipped in cocoa', rarity: 'uncommon' }, { id: 'mint', name: 'Mint', rarity: 'rare' }, { id: 'gold', name: 'Gold', rarity: 'epic' }].map(c => ({ swatch: FURS[c.id][0][1], ...c })),
  spot: { kind: 'box', sits: ['idle', 'stare', 'wash', 'yawn'], leads: ['knead'], unpacks: { in: 'bring-box', out: 'unbox' }, staff: kit.STAFF, name: 'A box, one size too small', moved: ['It fits.', 'Mind the staff.', 'This side up.'] }, // what stays on the page, player/spot.js
  hands: { items: kit.ITEMS, rect: kit.rect, at: [0, -5], hook: [4, 1] }, // what the paw can carry, how a thing is drawn, and where the grip is from the spot things are drawn at
  games: { hand: 'stays', glad: 'proud', sad: 'sulk', eats: 'snap', bite: [9, 23, 5] }, // when Lump plays with you, see mascots/README.md
  mouth: [25, 18],
  swim: { id: 'float', deep: 6 },                                                                    // when the page is under water (player/water.js): rowed, of course
  watches: { notice: ['stare'], warn: ['ask', 'Hm.'], ouch: ['blame'], blame: ['blame', '$.'], gotcha: ['sigh', 'Fine.'], laugh: ['well'] }, // what Lump does while others are on stage
  onlooker: { wakes: 1.3, nosy: 0.3, shy: 0.1, own: ['wash', 'yawn', 'swap', 'knead'] }, // while others are on stage: they can come over here if it is important
  stages: { serenade: { scene: 'backyard', up: [0, 16], down: [180, 198] }, blimp: { scene: 'north', up: [2, 16], down: [158, 174], moves: [34, 70, 132, 160] } }, // the scenes behind his easter eggs, player/staged.js
  crowd: { serenade: 'scared', boss: 'scared', vacuum: 'scared', liquid: 'laugh', cucumber: 'laugh', flap: 'laugh', dejavu: 'laugh', strike: 'dance', piper: 'dance' }, // how the others take the easter eggs
  shake: { out: ['yarn', 'ball', 'bell', 'book', 'box'], after: 'puffed', bits: ({ colour }) => FURS[colour || 'cream'][0].slice(1) }, // held and shaken: everything that ever got lost under that belly
  slots: LOOKS,
  dress: (outfit, colour) => ({ outfit, colour }),
  copies: { 'rollo:ufo': 'steal-ufo', 'brick:rave': 'steal-rave', 'bruno:mona': 'steal-mona', 'gus:kong': 'steal-kong' }, // whose easter egg Lump has a version of, after watching it
  secrets: [
    { id: 'boss', name: 'An offer', hint: 'You come here, on this day, and ask for a favour' }, { id: 'longcat', name: 'How long is this cat', hint: 'There seems to be more of it' }, { id: 'cheshire', name: 'All mad here', hint: 'The smile stays a little longer than the cat' }, { id: 'schrod', name: 'Do not open', hint: 'Physics would like to put something into a box' },
    { id: 'plead', name: 'Those eyes', hint: 'Nobody has ever said no to them' }, { id: 'piper', name: 'The tune they follow', hint: 'Lump has found a flute', play: SCENES.piper }, { id: 'pea', name: 'Of royal blood', hint: 'There is something under the mattresses' }, { id: 'blimp', name: 'Lighter than expected', hint: 'A very deep breath' },
    { id: 'belt', name: 'Always one more plate', hint: 'Dinner comes past by itself' }, { id: 'vacuum', name: 'The staff has been replaced', hint: 'It is round, it hums, and it needs no cheese' }, { id: 'strike', name: 'More cheese', hint: 'The three have put something in writing' }, { id: 'dot', name: 'So close', hint: 'It is red and nobody has ever caught it', play: SCENES.dot },
    { id: 'cucumber', name: 'Behind you', hint: 'It is only a vegetable' }, { id: 'loaf', name: 'Freshly baked', hint: 'Paws in, and three minutes on medium' }, { id: 'serenade', name: 'Song for the moon', hint: 'The neighbours have an opinion about it, and shoes' }, { id: 'flap', name: 'It used to fit', hint: 'There is a small door for this' },
    { id: 'liquid', name: 'Takes the shape of the glass', hint: 'Science has a paper on this' }, { id: 'maneki', name: 'Raise a paw for luck', hint: 'It brings customers. Leave a coin' }, { id: 'lion', name: 'Before every film', hint: 'It was supposed to be a roar' }, { id: 'sawn', name: 'And for my next trick', hint: 'A magician needed a volunteer who does not run' },
    { id: 'xray', name: 'Anything in your pockets', hint: 'The belt goes through the machine, and so does the cat' }, { id: 'dejavu', name: 'The same mouse twice', hint: 'Something has been changed' }, { id: 'sumo', name: 'Undefeated', hint: 'The ring is small, and that helps' }, { id: 'keyspam', name: 'jjjjjjjjkl;', hint: 'Your keyboard was warm' },
    { id: 'fourth', name: 'There were four of them', hint: 'Somebody took a holiday. Catch them', play: SCENES.fourth, byHand: true },
    { id: 'wall', name: 'Lies on that as well', hint: 'Throw Lump at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'Nobody had to carry', hint: 'Throw Lump straight up, out of sight', on: 'space', play: SCENES.space },
    { id: 'flake', name: 'An outrage', hint: 'Something warm to wear, and something cold on the nose', wear: SNOWY }, { id: 'snowcat', name: 'Under all that snow', hint: 'Dress Lump for a whole day in the snow', wear: SNOWY },
    { id: 'fanfare', name: 'Announced twice', hint: 'The staff has practised. The king has not', wear: ['king'] },
    /* the thank-you for a tip: only with the costume that comes with it, and it is never counted as missing */
    { id: 'audit', name: 'One is missing', hint: 'He counts it every evening. So does somebody else', wear: ['court'], reward: 'tip' },
  ],
  achievements: [
    { id: 'cheese-10', name: 'Fair wages', how: 'Give Lump 10 pieces of cheese', when: { count: 'feed:cheese', of: 10 } }, { id: 'bell-10', name: 'You rang', how: 'Ring for the staff 10 times', when: { count: 'item:bell', of: 10 } }, { id: 'boxes-5', name: 'If it fits', how: 'Give Lump 5 boxes', when: { count: 'item:box', of: 5 } }, { id: 'kittens-5', name: 'Next generation', how: 'Open 5 baskets', when: { count: 'item:basket', of: 5 } },
    { id: 'thrown', name: 'Did not have to walk', how: 'Throw Lump into a wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'internet', name: 'Famous on the internet', how: 'See five things cats are known for', when: { secretsOf: ['longcat', 'loaf', 'cucumber', 'liquid', 'keyspam'] } }, { id: 'coats', name: 'Every coat', how: 'Try on all of the colours', when: { each: ['cream', 'ginger', 'smoke', 'night', 'seal', 'mint', 'gold'].map(c => 'colour:' + c) } },
    { id: 'hats', name: 'Hats for four', how: 'Try on every hat', when: { each: LOOKS.head.map(c => 'wear:' + c) } },
  ],
  post: ['There is a parcel. Somebody should get it.'],    // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['Have somebody do it.', 'I could walk. I choose not to.', 'That is under me somewhere.', 'We are a team. They carry, I am carried.', 'It works on my cushion.', 'Wake me when it compiles.', 'I approve. Carry on. No, really: carry on.'],
  /* the kittens. One mouse each will have to do */
  little: {
    names: kit.KITTENS, w: 40, h: 28, feet: { x: 20, y: 27 }, gap: 27, scale: 1, speed: 22, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir } = {}) => ({ ...kit.picture(40, 28, l => { const up = state === 'happy' || state === 'done', go = state === 'walking' || state === 'jumping'; kit.kitten(l, 0, state === 'happy' ? -Math.round(2 * Math.abs(Math.sin(f / 24 * Math.PI * 2))) : 0, f, { kind: i, walk: go, happy: up, up: state === 'done', nap: state === 'resting' && f % 48 > 44, open: state === 'happy' && f % 12 < 6 }); if (state === 'working') kit.task(l, i, -11, 0, f); }), flip: dir > 0 }),
  },
});
