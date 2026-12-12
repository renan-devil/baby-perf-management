import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { HORSE_IN_SHAFTS, TOAD_ARMS, caravan, compose, dot, horse, place, toad } from './characters.mjs';

// Mr Toad and the Open Road, 1 (cover): Mr Toad, in his checked coat, waves happily from the steps
// of his bright yellow caravan, and the old grey horse stands ready in the shafts. The characters
// are drawn once in characters.mjs and placed with the same transforms style in every picture.
const CT = 'translate(153 258)';
const HT = `${CT} translate(${HORSE_IN_SHAFTS} 0)`;
// Toad stands on the little step at the back of the caravan
const TT = `${CT} translate(-98 -14)`;
const step = 'M-132 -1L-132 -14L-66 -14L-66 -1';
const stepFill = `${step}Z`;

const ground = 'M0 260C80 257 180 263 260 259C320 257 360 261 400 258';
const sun = dot(352, 46, 18);

export default compose({
  title: 'Mr Toad and the Open Road',
  seed: 9101,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    {
      c: PAL.ochre,
      o: 0.35,
      d: 'M0 268C120 264 260 270 400 266L400 280C260 284 120 278 0 282Z',
    },
    { c: PAL.ochre, o: 0.7, d: sun },
  ],
  lines: [ground],
  fine: [
    sun,
    rays(352, 46, 24, 34, 11, 4),
    hatch(30, 290, 370, 292, 11, 6, 165, 9),
    tufts(
      [
        [20, 258],
        [196, 259],
        [262, 257],
        [384, 256],
      ],
      9,
      5,
    ),
    'M60 120c4 -3 8 -3 10 1M54 108c3 -4 8 -5 11 -2',
  ],
  parts: [
    place(
      {
        lines: [step],
        fine: ['M-126 -8l10 0M-86 -8l12 0'],
        washes: [
          { c: PAL.terracotta, o: 0.6, d: stepFill },
          { c: PAL.ochre, o: 0.35, d: stepFill },
        ],
      },
      CT,
    ),
    place(caravan({ steps: false }), CT),
    place(horse(), HT),
    place(toad({ mood: 'proud', look: -1, arms: TOAD_ARMS.waveL }), TT),
  ],
});
