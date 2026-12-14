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
const BARK = { c: PAL.slate, o: 0.6 };
const trunks = merge(
  trunk(300, 20, 76, G, { gaps: [[148, G]], lean: -5, ...BARK }),
  trunk(338, 26, 70, G, { gaps: [[148, G - 76]], lean: 4, ...BARK }),
  trunk(372, 18, 74, G, { lean: -3, ...BARK }),
  trunk(394, 14, 70, G, { lean: 2, ...BARK }),
);
const canopy =
  'M256 74C240 60 248 36 270 36C272 16 300 8 316 20C328 4 358 4 368 18C382 8 398 14 398 30L398 84C384 92 366 84 352 90C338 82 322 92 306 84C290 92 268 90 256 74Z';
const shade = `M262 ${G}C268 230 258 170 266 120C262 100 270 84 276 78L398 78L398 ${G}Z`;
// long stripes of shadow across the forest floor, and little patches of sunlight
const stripes = `M276 ${G - 4}L300 ${G - 4}L250 ${G + 10}L232 ${G + 10}ZM318 ${G - 4}L344 ${G - 4}L300 ${G + 12}L276 ${G + 12}ZM360 ${G - 4}L384 ${G - 4}L352 ${G + 12}L330 ${G + 12}Z`;
const sunPatches = [dot(318, 230, 4), dot(356, 200, 3.5), dot(382, 250, 4.5), dot(320, 112, 3), dot(360, 130, 3)].join('');

export default compose({
  title: 'The Giraffe and the Zebra walk into the forest',
  seed: 8102,
  washes: [
    { c: PAL.ochre, o: 0.32, d: `${ground}L394 290L8 290Z` },
    { c: PAL.ochre, o: 0.85, d: sun },
    { c: PAL.slate, o: 0.48, d: shade },
    { c: PAL.green, o: 0.4, d: shade },
    { c: PAL.slate, o: 0.45, d: stripes },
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
    'M290 50q10 6 22 2M336 38q8 8 20 4M366 58q8 4 16 0M270 64q8 4 14 0',
    'M296 200q4 6 0 12M336 120q-4 6 0 12M370 180q3 6 0 10M392 120q-3 6 0 10',
  ],
  parts: [trunks, place(giraffe({ step: 1 }), GT), place(zebra({ step: 1 }), ZT)],
});
