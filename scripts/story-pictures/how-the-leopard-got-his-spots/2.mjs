import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, dot, giraffe, merge, place, trunk, zebra } from './characters.mjs';

// How the Leopard Got His Spots, 2: the tall Giraffe and the Zebra, still plain sandy-yellow, walk
// away from the bright yellow plain (left, under the hot sun) into a big dark forest of tree trunks,
// stripes of shadow and little patches of sunlight (right).
const G = 274;
const GT = `translate(128 ${G}) scale(0.8)`;
const ZT = `translate(262 ${G}) scale(0.84)`;
const ground = `M8 ${G}C90 ${G - 3} 170 ${G + 2} 250 ${G - 2}C310 ${G - 4} 360 ${G} 394 ${G - 2}`;
const sun = dot(46, 52, 16);
// the forest: trunks (the zebra walks in front of the first ones), a dark canopy and shadow
const trunks = merge(
  trunk(296, 16, 40, G, { gaps: [[146, G]], lean: -4 }),
  trunk(330, 22, 30, G, { gaps: [[146, G - 70]], lean: 3 }),
  trunk(366, 14, 36, G, { lean: -3 }),
  trunk(388, 18, 28, G, { lean: 2 }),
);
const canopy = 'M262 66C250 40 276 18 304 26C318 8 352 8 364 22C382 12 400 24 396 44L396 70C380 80 350 74 334 80C316 72 290 82 262 66Z';
const shade = `M270 ${G}C272 210 268 130 276 70L396 64L396 ${G}Z`;
const sunPatches = [dot(312, 250, 4), dot(352, 214, 3.5), dot(378, 258, 4.5), dot(344, 128, 3)].join('');

export default compose({
  title: 'The Giraffe and the Zebra walk into the forest',
  seed: 8102,
  washes: [
    { c: PAL.ochre, o: 0.32, d: `${ground}L394 290L8 290Z` },
    { c: PAL.ochre, o: 0.85, d: sun },
    { c: PAL.slate, o: 0.42, d: shade },
    { c: PAL.green, o: 0.45, d: shade },
    { c: PAL.green, o: 0.75, d: canopy },
    { c: PAL.slate, o: 0.35, d: canopy },
  ],
  after: [{ c: PAL.ochre, o: 0.55, d: sunPatches }],
  whites: sunPatches,
  lines: [ground, canopy],
  fine: [
    sun,
    rays(46, 52, 21, 33, 10, 6),
    tufts([[30, G - 1], [80, G - 1], [200, G], [236, G - 1]], 10, 4),
    hatch(20, 286, 250, 286, 7, 6, 165, 3),
    hatch(282, 100, 286, 250, 9, 10, 100, 7),
    'M300 52q10 6 22 2M340 40q8 8 20 4M370 56q8 4 16 0',
  ],
  parts: [trunks, place(giraffe({ step: 1 }), GT), place(zebra({ step: 1 }), ZT)],
});
