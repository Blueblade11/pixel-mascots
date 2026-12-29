/* What Noodle does when you ask him for it: the special moves. The format is described in ../README.md. */
PIXEL_MASCOTS.noodle.acts = [
  { id: 'harp', name: 'Play the harp', play: async s => { const p = s.pet, l = s.invite(); for (const g of l) g.do(async x => { x.dir = x.x < p.x ? 1 : -1; x.loop(x.pick('listen')); await x.wait(7000); await x.act('party'); }, 14000); s.set('harp'); await s.wait(7800); await s.play('dance'); } },
  { id: 'wire', name: 'Catch a wire', play: 'wire' },
  { id: 'dig', name: 'Dig a hole', play: 'dig' },
  { id: 'unfinished', name: 'Show us your tail', play: 'unfinished' },
  { id: 'castle', name: 'Build a castle', play: 'castle' },
  { id: 'drop', name: 'Take a nap', play: async s => { await s.play('drop'); s.set('sleep'); await s.wait(5200); await s.play('wake'); s.say('That was a good one.', 2200); await s.play('stretch'); } },
  /* with the others; on his own he does something else */
  { id: 'wiring', name: 'Connect everybody', play: async s => { await s.prank('wiring') || await s.play('mend'); } },
  { id: 'pillow', name: 'Share the pillow', play: async s => { await s.prank('pillow') || await s.play('plump'); } },
  { id: 'overhear', name: 'Listen to somebody', play: async s => { await s.prank('overhear') || await s.play('listen'); } },
];
