import { PAL, transformPath, tufts } from '../lib.mjs';
import { compose, dot, giraffe, leopard, place, zebra } from './characters.mjs';

// How the Leopard Got His Spots, 5: the Leopard, spotted all over now, lies along a branch where the
// sunlight and the leaves make spotty shadows, smiling to himself. Below, the blotchy Giraffe looks
// the other way and the striped Zebra sniffs the ground, right under his dangling tail: where is he?
const G = 274;
const BR = 150; // the top of the branch
const LT = `translate(172 ${BR}) scale(0.74)`;
const GT = `translate(306 ${G}) scale(0.76)`;
const ZT = `translate(196 ${G}) scale(-0.68 0.68)`;
const ground = `M10 ${G}C90 ${G - 3} 170 ${G + 2} 250 ${G - 2}C310 ${G - 4} 360 ${G} 392 ${G - 2}`;
const trunk = `M52 ${G}C58 220 54 160 60 76M90 ${G}C84 224 88 180 86 ${BR + 14}`;
const trunkFill = `M52 ${G}C58 220 54 160 60 76L92 76L86 ${BR + 14}C88 180 84 224 90 ${G}Z`;
// the branch's top edge is left out where the Leopard lies on it
const branch = `M86 ${BR + 14}C130 ${BR + 12} 200 ${BR + 10} 262 ${BR + 4}C266 ${BR + 2} 266 ${BR - 2} 262 ${BR - 2}L246 ${BR - 1.5}M116 ${BR - 2.5}C104 ${BR - 3} 94 ${BR - 3.5} 88 ${BR - 4}`;
const branchFill = `M86 ${BR + 14}C130 ${BR + 12} 200 ${BR + 10} 262 ${BR + 4}C266 ${BR + 2} 266 ${BR - 2} 262 ${BR - 2}C200 ${BR - 1} 130 ${BR - 2} 88 ${BR - 4}Z`;
const canopy = transformPath(
  'M20 84C2 66 16 36 44 40C52 16 88 8 108 24C124 6 162 8 172 28C192 14 228 20 232 44C254 40 272 56 262 76C252 90 228 90 214 86C196 96 170 92 156 86C138 96 110 94 96 88C76 98 44 98 20 84Z',
  'translate(0 -6) scale(1 0.9)',
);
// leaf shadows and little patches of sunlight, dappled over the branch and the Leopard
const dapple = [
  dot(120, 134, 7), dot(150, 120, 6), dot(190, 128, 8), dot(224, 118, 6), dot(246, 138, 6), dot(104, 158, 6), dot(212, 154, 5), dot(164, 146, 5),
].join('');
const light = [dot(136, 110, 3.5), dot(206, 108, 3), dot(178, 156, 3), dot(240, 130, 3)].join('');

export default compose({
  title: 'The spotted Leopard hides on the branch',
  seed: 8105,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${ground}L392 290L10 290Z` },
    { c: PAL.slate, o: 0.55, d: trunkFill },
    { c: PAL.terracotta, o: 0.3, d: trunkFill },
    { c: PAL.slate, o: 0.5, d: branchFill },
    { c: PAL.terracotta, o: 0.3, d: branchFill },
    { c: PAL.green, o: 0.75, d: canopy },
    { c: PAL.slate, o: 0.3, d: canopy },
  ],
  after: [{ c: PAL.slate, o: 0.32, d: dapple }],
  whites: light,
  lines: [ground, trunk, branch, canopy],
  fine: [
    tufts([[30, G - 1], [120, G], [250, G - 1], [380, G - 2]], 10, 8),
    'M66 200q4 6 0 12M74 110q-3 6 0 10M140 157l8 0M200 155l10 -1',
    'M60 58q10 6 22 2M120 46q8 8 20 4M186 50q8 4 16 0M220 70q6 4 12 0',
  ],
  parts: [
    place(giraffe({ coat: 'blotchy', neck: -6 }), GT),
    place(zebra({ coat: 'striped', headTurn: 46 }), ZT),
    place(leopard({ spots: 'all', mood: 'happy', tail: 'hang' }), LT),
  ],
});
