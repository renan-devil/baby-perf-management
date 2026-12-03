import { PAL, tufts } from '../lib.mjs';
import { DW_ARMS, SW_ARMS, bird, compose, dot, dwarf, owl, place, snowWhite } from './characters.mjs';

// Snow White, 9: Snow White sleeps in a case of clear glass on the flowery hill near the cottage,
// as rosy as ever; the dwarfs sit beside her, and an owl and a little dove keep watch.
const hill = 'M0 262C80 214 160 200 220 200C290 200 350 220 400 246L400 300L0 300Z';
const hillLine = 'M0 262C40 238 80 222 124 212M334 216C356 226 378 236 400 246';
// the glass case: front, lid and a little gold rim along the bottom
const front = 'M128 152L316 152L316 222L128 222Z';
const lid = 'M128 152L146 136L330 136L316 152';
const side = 'M316 152L330 136L330 206L316 222';
const rim = 'M126 218L318 218L318 226L126 226Z';
const shine = 'M136 160L150 160L136 190L130 190ZM300 180L310 180L300 204L294 204Z';
const flowers = [
  [30, 262, PAL.rose], [60, 250, PAL.ochre], [96, 238, PAL.sky], [62, 284, PAL.red], [118, 270, PAL.rose],
  [170, 240, PAL.ochre], [210, 250, PAL.rose], [250, 244, PAL.sky], [280, 262, PAL.red], [318, 248, PAL.ochre],
  [378, 262, PAL.rose], [360, 286, PAL.sky], [200, 282, PAL.ochre], [150, 292, PAL.sky], [250, 290, PAL.rose],
];
const petals = (x, y) => [0, 1, 2, 3, 4].map((i) => dot(x + Math.cos(i * 1.256) * 3.2, y + Math.sin(i * 1.256) * 3.2, 2.4)).join('');

export default compose({
  title: 'Snow White sleeps in a glass case on the hill, watched by the dwarfs, an owl and a dove',
  seed: 7309,
  washes: [
    { c: PAL.green, o: 0.45, d: hill },
    { c: PAL.sky, o: 0.22, d: front + `${side}Z` + `${lid}Z` },
    ...flowers.map(([x, y, c]) => ({ c, o: 0.9, d: petals(x, y) })),
  ],
  after: [{ c: PAL.ochre, o: 0.9, d: rim }],
  whites: shine,
  lines: [hillLine, front, lid, side, rim],
  fine: [
    flowers.map(([x, y]) => `M${x} ${y + 3}l0 8`).join(''),
    tufts([[20, 272], [120, 250], [340, 252], [300, 286]], 9, 6),
    'M40 70q4 -4 8 0q4 -4 8 0M360 60q3 -3 6 0q3 -3 6 0',
  ],
  parts: [
    place(snowWhite({ mood: 'sleep', arms: SW_ARMS.folded }), 'translate(298 191) rotate(-90) scale(1.4)'),
    place(owl(), 'translate(150 114) scale(0.9)'),
    place(bird({ c: 'white' }), 'translate(310 122) scale(-1.1 1.1)'),
    place(dwarf({ n: 1, mood: 'calm', legs: 'sit', arms: DW_ARMS.lap }), 'translate(56 286) scale(1.2)'),
    place(dwarf({ n: 4, mood: 'calm', legs: 'sit', arms: DW_ARMS.lap }), 'translate(356 288) scale(1.2)'),
  ],
});
