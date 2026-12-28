/* What Dunk does when you ask him for it: the special moves. The format is described in ../README.md. */
PIXEL_MASCOTS.dunk.acts = [
  { id: 'fiddle', name: 'Play the violin', play: async s => { const p = s.pet, l = s.invite(); for (const g of l) g.do(async x => { x.dir = x.x < p.x ? 1 : -1; x.loop(x.pick('listen')); await x.wait(7000); await x.act('party'); }, 14000); s.set('fiddle'); await s.wait(7600); await s.play('bow'); } },
  { id: 'devil', name: 'Be the devil for once', play: 'jekyll' },
  { id: 'dive', name: 'Dive in', play: 'dive' },
  { id: 'parade', name: 'Walk the red carpet', play: SCENES.parade },
  { id: 'tea', name: 'Have tea', play: 'tea' },
  /* with one of the others; on his own he does something else */
  { id: 'glove', name: 'Throw down the glove', play: async s => { await s.prank('glove') || await s.play('spare'); } },
  { id: 'halves', name: 'Share his bread', play: async s => { await s.prank('halves') || await s.play('thanks'); } },
  { id: 'returns', name: 'Bring back what Gus took', play: async s => { await s.prank('returns') || await s.play('keyback'); } },
];
