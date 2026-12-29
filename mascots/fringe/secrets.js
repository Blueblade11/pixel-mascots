/* Fringe's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const smooth = t => t * t * (3 - 2 * t);
/* once the drawing is at that frame */
const until = async (s, f) => { while (s.pet.player.f < f) await s.wait(30); };

const SCENES = {
  /* pin the tail on the donkey. There is no donkey, and the tail is his little one's idea */
  tail: async s => {
    const p = s.pet, u = s.u; s.say('Pin the tail on it, they said.', 2600); await s.play('lost'); const d = p.x < s.w / 2 ? 1 : -1, [a, b] = p.range(), to = Math.max(a, Math.min(b, p.free(p.x + d * 90 * u))), k = s.little({ look: 1, x: p.x - d * 30 * u }); k.dir = d; await k.rise(); k.set('done'); await s.wait(500);
    await s.walk(to); await s.play('bonk'); s.sound('knock'); s.say('There. A perfect fit.', 2600); await s.play('proud'); p.dir = -d; s.say('What did I pin it on?', 2400); k.set('happy'); s.react('laugh'); await s.play('lost'); s.say('Ah. That is where I left it.', 2600); await s.play('sway'); await k.duck();
  },
  wall: async s => { const p = s.pet; p.dir = p.x < s.w / 2 ? -1 : 1; await s.play('dizzy'); s.say('Who put that there?', 3000); await s.play('bonk'); s.say('Still there.', 2600); await s.play('greet'); },
  space: async s => { s.say('Very dark up there. As usual.', 3600); await s.play('dizzy'); await s.play('shake'); s.say('Somebody should put a lamp up.', 3200); await s.play('lamp'); },
};
/* The one time he takes to the air: a gust gets under the wool, and he sees how high he is */
const MISHAP = async s => {
  const p = s.pet, u = s.u; await s.play('sneeze'); s.set('leap'); s.sound('wind'); await s.soar('fall', { up: 80, along: 40, ms: 1500 }); s.say('I can see my house from here!', 1700); await s.wait(1100);
  await s.descend(null, { fast: 160 }); s.sound('thump'); s.shake(3); s.burst(p.x, p.y, ['#a09ab0', '#7d788f'], 12, 34, 2 * u); await s.play('land'); s.say('It was a very nice house.', 3200); await s.play('ruffle');
};
