import { PAL, tufts } from '../lib.mjs';
import { RB_PLAIT, WIN_SILL, at, bez, compose, fir, flower, place, plait, rapunzelBust, tower, tree } from './characters.mjs';

// Rapunzel, 1 (cover): at the top of a tall stone tower in the forest, Rapunzel leans on her window
// sill and lets her long golden plait fall all the way down to the ground, where it curls in the grass.
const H = 176;
const TT = 'translate(190 266) scale(1.0)';
const [sx, sy] = at(...WIN_SILL(H), TT);
const BT = `translate(${sx} ${sy}) scale(1.0)`;
const [px, py] = at(...RB_PLAIT, BT);

const fall = [
  ...bez([px, py], [px + 4, py + 8], [px + 5, sy - 2], [px + 4, sy + 8], 4),
  ...bez([px + 4, sy + 8], [px + 2, sy + 60], [px + 8, 200], [px + 4, 250], 12).slice(1),
  ...bez([px + 4, 250], [px + 2, 264], [px + 22, 270], [px + 42, 264], 5).slice(1),
  ...bez([px + 42, 264], [px + 58, 260], [px + 66, 270], [px + 52, 275], 4).slice(1),
];

const ground = 'M20 264C100 260 260 260 380 264';

export default compose({
  title: 'Rapunzel',
  seed: 8101,
  washes: [
    { c: PAL.sky, o: 0.35, d: 'M30 160C30 70 110 14 200 14C292 14 372 70 372 160C372 210 366 240 362 264L38 264C34 240 30 210 30 160Z' },
    { c: PAL.green, o: 0.5, d: 'M14 264C110 256 290 256 388 264C392 278 384 292 366 296C260 302 130 302 34 296C16 290 10 276 14 264Z' },
  ],
  lines: [ground],
  fine: [tufts([[40, 280], [92, 288], [130, 274], [272, 286], [316, 276], [356, 288]], 9, 5), 'M296 70q5 -5 10 0q5 -5 10 0M318 92q4 -4 8 0q4 -4 8 0'],
  parts: [
    place(fir(0.9), 'translate(62 268)'),
    place(tree(0.8), 'translate(106 268)'),
    place(fir(0.7), 'translate(300 268)'),
    place(tree(1), 'translate(342 268)'),
    place(tower({ h: H, win: 'open', seed: 11, clear: [4, 26] }), TT),
    place(rapunzelBust({ mood: 'happy' }), BT),
    plait(fall, 8),
    flower(84, 286, 3.4, PAL.rose),
    flower(250, 290, 3.4, PAL.red),
    flower(318, 290, 3.4, PAL.ochre),
  ],
});
