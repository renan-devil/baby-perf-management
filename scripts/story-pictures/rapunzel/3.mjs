import { PAL, tufts } from '../lib.mjs';
import { compose, fir, place, tower, tree } from './characters.mjs';

// Rapunzel, 3: deep in the forest stands a tall stone tower with no door and no stairs, only one
// little window at the very top.
const ground = 'M16 266C120 262 280 262 384 266';
// far-off forest behind the tower: a soft row of treetops (wash only)
const farTrees = 'M30 222C40 196 56 190 66 204C76 184 96 182 104 200C116 186 132 190 138 204L262 204C270 188 290 184 300 200C310 186 330 186 336 202C346 192 364 196 370 214L372 266L30 266Z';

export default compose({
  title: 'The tower in the forest',
  seed: 8103,
  washes: [
    { c: PAL.sky, o: 0.35, d: 'M30 160C30 70 110 14 200 14C292 14 372 70 372 160C372 210 366 240 362 266L38 266C34 240 30 210 30 160Z' },
    { c: PAL.green, o: 0.3, d: farTrees },
    { c: PAL.green, o: 0.5, d: 'M14 266C110 258 290 258 388 266C392 280 384 292 366 296C260 302 130 302 34 296C16 290 10 280 14 266Z' },
  ],
  lines: [ground],
  fine: [tufts([[48, 282], [150, 286], [252, 284], [300, 276], [352, 288]], 9, 3), 'M84 80q5 -5 10 0q5 -5 10 0M104 98q4 -4 8 0q4 -4 8 0'],
  parts: [
    place(fir(1.15), 'translate(52 270)'),
    place(fir(0.85), 'translate(96 272)'),
    place(tree(0.95), 'translate(140 270)'),
    place(tower({ h: 182, win: 'empty', seed: 7 }), 'translate(212 268) scale(1.02)'),
    place(tree(1.05), 'translate(290 270)'),
    place(fir(1.2), 'translate(348 272)'),
  ],
});
