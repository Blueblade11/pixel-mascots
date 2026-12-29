/* Noodle's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const smooth = t => t * t * (3 - 2 * t);

const SCENES = {
  /* half an hour ago there were no walls. He heard it, he just didn't believe it */
  wall: async s => { const p = s.pet; p.dir = p.x < s.w / 2 ? -1 : 1; await s.play('dizzy'); s.say('The wall is louder than it looks.', 3000); await s.play('listen'); s.say('There is somebody typing behind it.', 2800); await s.play('greet'); },
  space: async s => { s.say('Nobody can hear you up there. Not even me.', 3600); await s.play('dizzy'); await s.play('shake'); s.say('I have never slept so well.', 3000); await s.play('yawn'); },
};
/* The one time he takes to the air: the wind gets under both ears, and with ears like that, that is enough */
const MISHAP = async s => {
  const p = s.pet, u = s.u; s.sound('wind'); await s.play('ears'); s.set('leap'); s.say('Oh. Not again.', 1500); await s.soar('glide', { up: 86, along: 70, ms: 2600 }); s.say('Big ears. No brakes.', 1900);
  const x0 = p.x, y0 = p.y; await s.carry(2100, t => { p.x = x0 + 9 * u * Math.sin(t * 9); p.y = y0 + 5 * u * Math.sin(t * 12) * smooth(Math.min(1, t * 3)); });
  s.sound('sneeze'); s.set('fall'); await s.descend(null, { fast: 190 }); s.sound('thump'); s.burst(p.x, p.y, ['#f3cf86', '#ffe9b8', '#d9a85a'], 12, 34, 2 * u); await s.play('land'); s.say('I fold them up now.', 2600); await s.play('gaveup');
};
