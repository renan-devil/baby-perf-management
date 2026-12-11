import { PAL, hatch, tufts } from '../lib.mjs';
import { at, axe, compose, dorothy, drop, f, oilCan, place, tinman, toto } from './characters.mjs';

// The Wonderful Wizard of Oz, 5: in the forest stands the Tin Woodman, rusted stiff, his axe still
// raised over his shoulder, his eyes wide. Dorothy stands on tiptoe and oils his elbow with the
// oil-can, drip, drip ("squeak, squeak!"), while Toto sits and watches.
const ground = 'M0 280C120 276 280 276 400 280';

// ---- two big trees, one at each side, with leafy tops ----
const trunkL = 'M10 280C18 220 16 120 10 40M44 280C36 220 36 140 44 60';
const trunkR = 'M370 280C376 220 376 150 368 90M400 280C396 220 396 160 404 110';
const trunkFill = 'M10 280C18 220 16 120 10 40L44 60C36 140 36 220 44 280ZM370 280C376 220 376 150 368 90L404 110C396 160 396 220 400 280Z';
const leavesL = 'M-20 70C-30 40 -10 10 20 14C30 -10 70 -6 76 20C100 24 104 58 82 72C76 96 40 100 26 86C4 100 -20 92 -20 70Z';
const leavesR = 'M352 110C342 90 358 66 380 70C390 50 420 52 424 74C432 92 426 116 408 122C396 136 370 134 362 124C348 126 344 116 352 110Z';
const bark = 'M24 140q4 8 0 16M30 210q-4 8 0 14M382 170q4 8 0 16M388 236q-3 8 0 14';

// ---- the Tin Woodman, stiff, holding his axe up over his right shoulder ----
const TT = 'translate(256 280) scale(1.28)';
const tinArms = [
  [[-18, -95, 8], [4, -100, 7.5], [26, -118, 7.5]],
  [[18, -95, 8], [36, -104, 7.5], [36, -124, 7.5]],
];
// his neck, where Dorothy oils him
const elbow = at(-10, -106, TT);

// ---- Dorothy, on tiptoe, reaching the oil-can up to his elbow ----
const DT = 'translate(140 280) scale(1.5)';
const spout = [f((elbow[0] - 140) / 1.5), f((elbow[1] - 280) / 1.5)];
// the can is held in her raised hand, its spout tip at the elbow
const canT = `${DT} translate(${spout[0]} ${spout[1]}) rotate(40) scale(-0.9 0.9)`;
const hand = at(30, 19, `translate(${spout[0]} ${spout[1]}) rotate(40) scale(-0.9 0.9)`);

// squeaks: little zigzag marks round his joints
const squeaks = 'M226 112l-4 -4l-2 4l-4 -4M222 98l-4 -3l-1 4l-4 -3M318 140l4 -3l2 4l4 -3';

export default compose({
  title: 'Dorothy oils the Tin Woodman',
  seed: 805,
  washes: [
    { c: PAL.green, o: 0.45, d: 'M0 278C120 274 280 274 400 278L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.55, d: trunkFill },
    { c: PAL.slate, o: 0.3, d: trunkFill },
    { c: PAL.green, o: 0.7, d: leavesL + leavesR },
  ],
  lines: [ground, trunkL, trunkR, leavesL, leavesR],
  fine: [bark, squeaks, tufts([[70, 280], [206, 278], [336, 280]], 9, 6), hatch(60, 292, 340, 292, 9, 5, 170, 3)],
  parts: [
    place(axe(64), `${TT} translate(32 -112) rotate(22)`),
    place(tinman({ mood: 'stuck', look: -1, rust: true, arms: tinArms }), TT),
    place(oilCan(), canT),
    place({ fine: [drop(0, 0, 1), drop(2, 12, 0.8)], washes: [{ c: PAL.ochre, o: 0.9, d: drop(0, 0, 1) + drop(2, 12, 0.8) }] }, `translate(${elbow[0] - 4} ${elbow[1] + 10})`),
    place(
      dorothy({
        mood: 'happy',
        look: 1,
        up: 1,
        legs: [
          [[-6, -26, 5.2], [-6, -14, 4.8], [-6, -6, 4.6]],
          [[6, -26, 5.2], [6, -14, 4.8], [6, -6, 4.6]],
        ],
        arms: [
          [[-11, -75, 5], [-16, -64, 4.6], [-17, -53, 4.4]],
          [[11, -75, 5], [f((hand[0] + 11) / 2 + 4), f((hand[1] - 75) / 2 + 4), 4.6], [hand[0], hand[1], 4.4]],
        ],
      }),
      `${DT} translate(0 -4)`,
    ),
    place(toto({ mood: 'happy' }), 'translate(70 282) scale(1.3)'),
  ],
});
