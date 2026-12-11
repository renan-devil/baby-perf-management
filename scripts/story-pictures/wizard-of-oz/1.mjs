import { PAL, hatch, tufts } from '../lib.mjs';
import { basket, brickRoad, compose, dorothy, dot, merge, oval, place, toto } from './characters.mjs';

// The Wonderful Wizard of Oz, 1 (cover): Dorothy, in her blue checked dress and silver shoes, walks
// along the yellow brick road with her basket, and her little black dog Toto trots ahead. The road
// winds away over green hills towards a tiny green glow: the Emerald City.

// ---- the yellow brick road: across the front, then winding up and away ----
const road = brickRoad({ p: [[-30, 284], [250, 292], [318, 210], [300, 120]], w: [26, 5], rows: 18, cols: 4, holes: [[93, 282, 16, 7], [158, 279, 16, 7]] });

// ---- green hills on either side of the far road, and the Emerald City far away ----
const hillL = 'M196 150C226 126 262 118 294 124';
const hillR = 'M310 122C334 110 370 106 404 112';
const hillFill = `${hillL}C290 136 260 150 196 150Z${hillR}L404 150C374 152 336 146 316 136C312 132 310 128 310 122Z`;
const city = 'M286 114L286 100L290 92L294 100L294 114ZM296 114L296 86L300 76L304 86L304 114ZM306 114L306 98L310 90L314 98L314 114Z';
const trees = [
  [236, 132, 10],
  [372, 116, 11],
];
const treeD = trees.map(([x, y, r]) => oval(x, y - r, r * 0.9, r)).join('');
const trunks = trees.map(([x, y]) => `M${x} ${y - 2}L${x} ${y + 6}`).join('');
const flowers = [
  [30, 236],
  [52, 252],
  [14, 250],
  [372, 214],
  [350, 232],
  [386, 196],
];

// ---- Dorothy, walking right, her basket on her arm ----
const D = merge(
  dorothy({
    mood: 'happy',
    look: 1,
    legs: [
      [[-5, -26, 5.2], [-9, -14, 4.8], [-13, -4, 4.6]],
      [[5, -26, 5.2], [9, -15, 4.8], [14, -6, 4.6]],
    ],
    arms: [
      [[-11, -75, 5], [-16, -64, 4.6], [-19, -54, 4.4]],
      [[11, -75, 5], [18, -67, 4.6], [24, -60, 4.4]],
    ],
  }),
  place(basket(), 'translate(-19 -31) scale(0.95)'),
);

export default compose({
  title: 'Dorothy on the yellow brick road',
  seed: 801,
  washes: [
    { c: PAL.green, o: 0.55, d: hillFill },
    { c: PAL.green, o: 0.55, d: treeD },
    { c: PAL.green, o: 0.95, d: city },
    { c: PAL.red, o: 0.7, d: flowers.map(([x, y]) => dot(x, y, 3.2)).join('') },
  ],
  lines: [hillL, hillR],
  fine: [city, treeD, trunks, tufts([[24, 262], [212, 252], [352, 272], [384, 270], [356, 180]], 8, 4), flowers.map(([x, y]) => `M${x} ${y + 3}l0 8`).join(''), hatch(10, 296, 120, 296, 5, 5, 170, 3)],
  glints: [dot(300, 84, 1.2), dot(310, 96, 1)].map((d) => `<path d="${d}"/>`).join(''),
  once: 'M276 80l-6 -4M300 66l0 -7M324 80l6 -4',
  parts: [road, place(D, 'translate(124 288) scale(1.85)'), place(toto({ mood: 'happy' }), 'translate(368 270) scale(-1.5 1.5)')],
});
