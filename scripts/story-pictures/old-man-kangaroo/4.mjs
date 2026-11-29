import { PAL, hatch } from '../lib.mjs';
import { compose, dingo, newKangaroo, place } from './characters.mjs';

// The Sing-Song of Old Man Kangaroo, 4: Kangaroo has hopped so much that his back legs have grown
// long and strong. At the Wollgong River there is no bridge and no boat, so he leans on his tail
// and jumps: BOING! Right over the river, his big new tail streaming out behind him. Dingo, small
// on the near bank, can only stare.

const KT = 'translate(238 150) rotate(22) scale(0.92)';
const roo = place(newKangaroo({ pose: 'leap', headT: 'translate(14 -98) rotate(-20)' }), KT);
const DT = 'translate(86 280) scale(0.78)';
const dog = place(dingo({ pose: 'stand', headTurn: -16 }), DT);

// the Wollgong River running across the picture, between the near bank and the far bank
const farBank = 'M8 182C90 176 170 184 250 180C320 176 360 182 392 180';
const nearBank = 'M8 214C70 210 120 220 180 228C250 236 320 226 392 230';
const riverWash = 'M8 182C90 176 170 184 250 180C320 176 360 182 392 180L392 230C320 226 250 236 180 228C120 220 70 210 8 214Z';
const ripples = 'M40 198q10 -5 20 0M120 206q12 -6 24 0M210 196q10 -5 20 0M290 212q12 -6 24 0M340 198q10 -5 20 0M180 216q8 -4 16 0M250 222q8 -4 16 0';
const farWash = 'M8 182C90 176 170 184 250 180C320 176 360 182 392 180L392 164C320 160 230 168 150 164C90 160 40 166 8 164Z';
const nearWash = 'M8 214C70 210 120 220 180 228C250 236 320 226 392 230L392 290C320 294 230 286 150 292C90 296 40 288 8 290Z';
const reeds = 'M354 180l-3 -16M358 180l1 -20M362 180l4 -15M20 214l-3 -14M24 214l2 -16';
// the arc of his jump, from the near bank to the far bank, passing under him
const arc = 'M34 214C100 116 300 112 380 176';

export default compose({
  title: 'Kangaroo jumps over the Wollgong River',
  seed: 94,
  washes: [
    { c: PAL.terracotta, o: 0.3, d: farWash },
    { c: PAL.sky, o: 0.7, d: riverWash },
    { c: PAL.terracotta, o: 0.35, d: nearWash },
  ],
  lines: [farBank, nearBank],
  fine: [ripples, reeds, hatch(200, 266, 380, 262, 8, 8, 172, 5, 0.5)],
  once: `<path d="${arc}" stroke-dasharray="3 7"/>`,
  parts: [dog, roo],
});
