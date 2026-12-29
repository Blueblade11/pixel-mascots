/* What Fringe does when you ask him for it: the special moves. The format is described in ../README.md. */
PIXEL_MASCOTS.fringe.acts = [
  { id: 'flute', name: 'Play the pan pipes', play: async s => { const p = s.pet, l = s.invite(); for (const g of l) g.do(async x => { x.dir = x.x < p.x ? 1 : -1; x.loop(x.pick('listen')); await x.wait(7000); await x.act('party'); }, 14000); s.set('flute'); await s.wait(7600); await s.play('proud'); } },
  { id: 'carpet', name: 'Get the carpet out', play: 'carpet' },
  { id: 'quiff', name: 'Sing the king\'s songs', play: 'quiff' },
  { id: 'spit', name: 'Spit', play: 'spit' },
  { id: 'clip', name: 'Show us your eyes', play: 'clip' },
  /* it is all the same to him which way he goes. The end of it he feels with his tail */
  { id: 'back', name: 'Walk backwards', play: async s => { const p = s.pet, [a, b] = p.range(), d = p.x < (a + b) / 2 ? 1 : -1, x0 = p.x, x1 = p.x + d * Math.min(110 * s.u, (d > 0 ? b : a) * d - p.x * d); p.dir = -d; s.set('back'); await s.carry(Math.max(900, Math.abs(x1 - x0) / (.7 * p.cell * 16) * 1000), t => { p.x = x0 + (x1 - x0) * t; }); await s.play('skid'); s.say('Nobody noticed.', 2200); await s.play('well'); } },
  /* with the others; on his own he does something else */
  { id: 'lead', name: 'Lead the way', play: async s => { await s.prank('lead') || await s.play('bump'); } },
  { id: 'mistaken', name: 'Say hello to somebody', play: async s => { await s.prank('mistaken') || await s.play('lamp'); } },
  { id: 'buff', name: 'Play blind man\'s buff', play: async s => { await s.prank('buff') || await s.play('who'); } },
  { id: 'stray', name: 'Aim at nobody', play: async s => { await s.prank('stray') || await s.play('spat'); } },
];
