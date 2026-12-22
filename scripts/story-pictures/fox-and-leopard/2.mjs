import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, fox, leopard, place, rabbit } from './characters.mjs';

// The Fox and the Leopard, 2: the clever Fox holds a long branch down into the hole and the baby
// rabbit comes up hanging on to its end, while his mother waits with her paws clasped and the Leopard,
// sitting at the back, scratches his head.
const G = 254;
const FOX = `translate(84 ${G}) scale(1.1)`;
const MUM = `translate(268 ${G}) scale(-0.92 0.92)`;
const LEOPARD = `translate(362 ${G}) scale(-0.72 0.72)`;
// the hole, in the ground between the Fox and the mother rabbit
const HX = 200;
const hole = `M${HX - 30} ${G + 4}C${HX - 30} ${G - 4} ${HX + 30} ${G - 4} ${HX + 30} ${G + 4}C${HX + 30} ${G + 12} ${HX - 30} ${G + 12} ${HX - 30} ${G + 4}Z`;
const mound = `M${HX - 44} ${G + 2}C${HX - 40} ${G - 8} ${HX - 30} ${G - 10} ${HX - 22} ${G - 6}M${HX + 22} ${G - 6}C${HX + 30} ${G - 10} ${HX + 40} ${G - 8} ${HX + 44} ${G + 2}`;
const ground = `M0 ${G}C40 ${G - 2} 100 ${G + 2} ${HX - 44} ${G + 2}M${HX + 44} ${G + 2}C280 ${G} 340 ${G + 2} 400 ${G}`;
// the long branch, from behind the Fox's paws down over the hole, with a few leaves
// (the Fox grips it at about (141, 210); the baby hangs on to its tip, just out of the hole)
const branch = 'M126 216C150 210 172 202 196 194M158 207l2 -9M180 201l-2 9';
const branchFill = 'M126 216C150 210 172 202 196 194L197 198C172 206 150 214 127 220Z';
const leaves = 'M160 198c-2 -8 2 -13 8 -14c1 7 -3 12 -8 14ZM178 210c4 -6 10 -6 13 -2c-4 5 -9 5 -13 2Z';
const BABY = `translate(${HX + 12} 236) scale(-0.6 0.6)`;
// the Leopard's question: a hand-drawn "?" above his head
const query = 'M336 70c0 -8 12 -10 14 -2c2 6 -6 8 -6 15M344 92l0 1';

export default compose({
  title: 'The Fox pulls the baby rabbit out of the hole',
  seed: 2963,
  washes: [
    { c: PAL.green, o: 0.36, d: `M0 ${G - 4}C80 ${G - 7} 170 ${G - 2} 260 ${G - 5}C320 ${G - 7} 370 ${G - 4} 400 ${G - 6}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.35, d: `M${HX - 44} ${G + 2}C${HX - 40} ${G - 8} ${HX - 30} ${G - 10} ${HX - 22} ${G - 6}L${HX + 22} ${G - 6}C${HX + 30} ${G - 10} ${HX + 40} ${G - 8} ${HX + 44} ${G + 2}Z` },
    { c: PAL.ink, o: 0.75, d: hole },
    { c: PAL.terracotta, o: 0.6, d: branchFill },
    { c: PAL.green, o: 0.8, d: leaves },
    { c: PAL.slate, o: 0.28, d: 'M20 260C20 254 80 252 120 253C150 254 160 257 156 261C150 266 110 266 80 266C40 266 20 264 20 260Z' },
  ],
  lines: [ground, hole, mound, branch],
  fine: [
    leaves,
    query,
    // hop! the baby comes up out of the hole
    `M${HX - 6} 254q-3 -7 0 -12M${HX + 12} 256l0 -12M${HX + 30} 254q3 -7 0 -12`,
    hatch(20, 286, 380, 288, 12, 6, 160, 6),
    tufts([[20, G], [140, G + 1], [300, G + 1], [392, G]], 9, 8),
  ],
  parts: [
    place(leopard('sit', 'puzzled'), LEOPARD),
    place(rabbit({ arms: 'clasp' }), MUM),
    place(fox('pull'), FOX),
    place(rabbit({ arms: 'up', mood: 'happy' }), BABY),
  ],
});
