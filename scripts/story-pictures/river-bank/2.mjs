import { PAL, hatch, tufts } from '../lib.mjs';
import { RABBIT_ARMS, compose, dot, flowers, mole, oval, place, rabbit } from './characters.mjs';

// The River Bank, 2: "This is better than whitewashing!" The Mole skips happily across the meadow,
// laughing, his paws in the air. At the gap in the hedge an old rabbit in spectacles holds up his
// paw ("Stop! Sixpence, please!"), but the Mole only laughs and trots past.
const MT = 'translate(156 226) rotate(9) scale(1.7)';
const RT = 'translate(296 246) scale(1.16)';

// the Mole's paws up in the air with joy
const moleArms = [
  [
    [-14, -40, 6],
    [-24, -48, 5.5],
    [-30, -60, 5],
  ],
  [
    [14, -40, 6],
    [24, -48, 5.5],
    [30, -60, 5],
  ],
];

// the hedge, with the gap the rabbit keeps
const hedgeL =
  'M206 244C200 226 198 196 208 176C204 156 222 140 240 148C250 132 270 136 272 152C282 158 282 178 276 196C280 214 278 232 272 244';
const hedgeR = 'M350 244C344 226 342 204 350 186C348 168 362 158 376 164C386 152 398 156 400 160L400 244';
const ground = 'M0 244C100 240 300 246 400 242';
const leaves = 'M222 170q6 -4 10 0M252 160q6 -4 10 0M236 200q6 -4 10 0M262 222q6 -4 10 0M362 190q6 -4 10 0M378 216q6 -4 10 0M220 228q6 -4 10 0';
// a bounce trail and a soft shadow on the grass under him
const trail = 'M22 236C34 196 58 194 70 232M74 232C88 196 112 196 124 222';
const shadow = oval(170, 250, 34, 5);

const meadow = flowers([
  [30, 280, PAL.red, 1.4],
  [96, 266, PAL.rose, 1.2],
  [196, 288, PAL.ochre, 1.4],
  [260, 270, PAL.rose, 1.2],
  [370, 284, PAL.red, 1.4],
  [340, 262, PAL.ochre, 1],
]);

export default compose({
  title: 'Past the rabbit at the gap in the hedge',
  seed: 9302,
  washes: [
    { c: PAL.green, o: 0.45, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.8, d: `${hedgeL}Z${hedgeR}Z` },
    { c: PAL.slate, o: 0.25, d: `${hedgeL}Z${hedgeR}Z` },
    { c: PAL.ink, o: 0.12, d: shadow },
    { c: PAL.ochre, o: 0.7, d: dot(60, 56, 16) },
  ],
  lines: [hedgeL, hedgeR, ground],
  fine: [
    leaves,
    trail,
    // birds singing
    'M112 70q6 -6 12 0q6 -6 12 0M150 50q5 -5 10 0q5 -5 10 0',
    tufts(
      [
        [16, 244],
        [116, 244],
        [300, 246],
        [230, 296],
        [70, 296],
      ],
      10,
      9,
    ),
    hatch(20, 276, 380, 278, 8, 6, 168, 21),
    ...meadow.fine,
  ],
  parts: [
    { washes: meadow.washes },
    place(rabbit({ arms: RABBIT_ARMS.stop, look: -1 }), RT),
    place(mole({ mood: 'smile', arms: moleArms }), MT),
  ],
});
