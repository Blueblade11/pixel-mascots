/* Dunk's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const smooth = t => t * t * (3 - 2 * t);
/* once the drawing is at that frame */
const until = async (s, f) => { while (s.pet.player.f < f) await s.wait(30); };
/* the big one, as it comes down the river: he himself in rubber, and it has brought its own water */
const GIANT = (f, o) => { const l = kit.frame('idle', 0, { ...o, outfit: 'rubber', colour: 'mallard', shadow: false }), W = PIXEL_MASCOTS.dunk.W; l.fill(null, W * 70); kit.waves(l, 49, f, 0, -8, 82); return l; };

const SCENES = {
  /* every day at eleven, from the lift to the fountain, on a red carpet */
  parade: async s => {
    const p = s.pet, u = s.u, on = s.ground, [a, b] = p.range(), d = p.x - a < b - p.x ? 1 : -1, x0 = d > 0 ? a : b, end = p.free(x0 + d * Math.min(b - a, 230 * u)), far = Math.max(60 * u, Math.min(b - a, d * (end - x0))), rug = s.box(0, 0, 1, 1, 'background:#c2283c;border-top:' + u + 'px solid #ffc94d;box-sizing:border-box').el;
    const lay = (from, to) => { Object.assign(rug.style, { left: Math.min(from, to) + 'px', top: on.y + 'px', width: Math.abs(to - from) + 'px', height: 3 * u + 'px' }); };
    lay(x0, x0); await s.walk(x0); p.dir = d; s.set('quiet'); const to = x0 + d * far, kids = [];
    const l = s.invite(); for (const g of l) g.do(async x => { await x.wait(900); x.dir = x.x < p.x ? 1 : -1; x.loop(x.idle()); }, 20000);
    await s.carry(900, t => lay(x0 - d * p.half, x0 + (to + d * p.half - x0 + d * p.half) * smooth(t) - d * p.half));
    const drum = s.music('royal', { loud: .6 }); for (let i = 0; i < 4; i++) { const k = s.little({ look: i, x: x0 }); k.dir = d; k.rise(); kids.push(k); }
    p.loop('walk'); const ms = far / (26 * u) * 1000; kids.forEach(k => k.set('walking'));
    await s.carry(ms, t => { p.x = x0 + d * far * t; kids.forEach((k, i) => { k.x = Math.max(on.x0 + 6 * u, Math.min(on.x1 - 6 * u, p.x - d * (p.half + (6 + i * 15) * u))); k.dir = d; }); });
    kids.forEach(k => k.set('happy')); s.react('laugh'); await s.play('bow'); drum.stop(); p.dir = -d; s.set('cheer'); await s.wait(2600); s.set('wave'); s.say('Same time tomorrow.', 3000); await s.all(kids.map(k => k.duck())); await s.carry(700, t => { lay(x0 + (to - x0 + d * p.half) * smooth(t), to + d * p.half); }); rug.style.width = 0;
  },
  /* it was in the harbour one morning, and nobody knew who had ordered it */
  giant: async s => {
    const p = s.pet, u = s.u, from = p.x < s.w / 2 ? 1 : -1, T = 11000, W = 60 * 3.4 * u; s.set('stare'); s.sound('horn', { loud: .7 }); await s.wait(700); p.dir = from; s.set('scared');
    const big = s.actor('giant', T, t => ({ x: from > 0 ? s.w + W - (s.w + 2 * W) * t : -W + (s.w + 2 * W) * t, y: s.ground.y - 117 * u + 3 * u * Math.sin(t * 26), turn: .03 * Math.sin(t * 26 + 1), flip: from < 0 }), { behind: true }, 3.4);
    s.react('scared'); await s.wait(1900); s.set('quiet'); await s.wait(1800); s.say('Good heavens.', 2600); await s.wait(1300); await s.play('bow'); p.dir = -p.dir; s.set('wave'); await big; await s.play('proud'); s.say('Lovely chap. Hardly said a word.', 3600);
  },
  wall: async s => { const p = s.pet; p.dir = p.x < s.w / 2 ? -1 : 1; await s.play('dizzy'); s.say('Somebody said duck. I said: yes?', 4000); await s.play('dust'); await s.play('bow'); },
  space: async s => { s.say('One does feel rather small up there.', 4000); await s.play('dizzy'); await s.play('dust'); s.say('I waved. Nobody was in.', 3000); await s.play('tea'); },
  /* he waits until it has struck, and everybody else gets a nut as well */
  midnight: async s => { const show = s.play('midnight'); await until(s, 18); for (let i = 0; i < 3; i++) { s.sound('bell', { loud: .55 }); await s.wait(260); } await show; },
};
/* When he takes to the air and it goes wrong: there is a pond down there, or so it looks. See `mishap` in ../README.md */
const MISHAP = async s => {
  const p = s.pet, u = s.u; await s.play('takeoff'); await s.soar('fly', { up: 90, along: 60, ms: 1800 }); s.set('glide'); await s.wait(500); s.say('Oh, a pond!', 1500); await s.wait(900);
  s.set('fall'); await s.descend(null, { fast: 150 }); s.sound('splash'); s.shake(3); s.burst(p.x, p.y, ['#4f8fe0', '#a9d8ff', '#ffffff'], 16, 40, 2 * u); await s.play('dive'); s.say('It was three centimetres deep.', 3500); await s.play('drip');
};
