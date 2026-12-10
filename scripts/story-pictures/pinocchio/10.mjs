import { PAL, hatch } from '../lib.mjs';
import { compose, geppetto, heart, pinocchio, place } from './characters.mjs';

// Pinocchio, 10: one morning Pinocchio wakes up a real boy, rosy-cheeked, with an ordinary little
// nose, in his same red cap and jacket. He throws an arm round Geppetto and waves for joy, and
// the old man hugs him close, laughing. On a chair beside them slumps the old wooden puppet,
// limp and still.
const floor = 'M0 276C120 272 280 272 400 276';

// the chair on the left
const chairBack = 'M38 224L36 148M102 224L104 148M36 150C56 144 84 144 104 150M37 168C56 163 84 163 103 168';
const chairSeat = 'M30 224L110 224L110 232L30 232Z';
const chairLegs = 'M36 232L34 276M104 232L106 276M46 232L46 266M94 232L94 266';

const hearts = [heart(300, 74, 8), heart(326, 52, 5.5), heart(278, 46, 4.5)].join('');

export default compose({
  title: 'A real boy',
  seed: 710,
  washes: [
    { c: PAL.ochre, o: 0.28, d: 'M0 274C120 270 280 270 400 274L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.6, d: `${chairSeat}M34 148L40 148L40 224L34 224ZM100 148L106 148L106 224L100 224Z` },
  ],
  after: [{ c: PAL.red, o: 0.75, d: hearts }],
  lines: [floor, chairBack, chairSeat, chairLegs],
  fine: [hearts, hatch(150, 288, 380, 288, 9, 6, 170, 5)],
  parts: [
    // the old wooden puppet, slumped on the chair, its head lolling
    place(
      pinocchio({
        mood: 'sleep',
        tilt: 26,
        arms: [
          [[-11, -63, 5.2], [-15, -50, 4.2], [-14, -37, 4.2]],
          [[11, -63, 5.2], [16, -50, 4.2], [18, -36, 4.2]],
        ],
        legs: [
          [[-6, -33, 5], [-10, -18, 4.4], [-12, -4, 4.4]],
          [[6, -33, 5], [8, -18, 4.4], [6, -4, 4.4]],
        ],
      }),
      'translate(70 252) rotate(10) scale(0.8)',
    ),
    place(
      geppetto({
        mood: 'laugh',
        look: -1,
        tilt: -6,
        arms: [
          [[-17, -94, 9], [-30, -84, 8], [-40, -68, 7.5], [-43, -62, 7.5]],
          [[17, -94, 9], [30, -104, 8], [36, -118, 7.5], [37, -124, 7.5]],
        ],
      }),
      'translate(262 276) scale(1.3)',
    ),
    place(
      pinocchio({
        mood: 'laugh',
        real: true,
        look: 1,
        up: 1,
        tilt: 8,
        arms: [
          [[-11, -63, 5.2], [-22, -68, 4.2], [-27, -82, 4.2]],
          [[11, -63, 5.2], [24, -58, 4.2], [38, -54, 4.2]],
        ],
      }),
      'translate(190 276) scale(1.22)',
    ),
  ],
});
