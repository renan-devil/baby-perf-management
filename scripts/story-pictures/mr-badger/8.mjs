import { PAL, hatch, rays, transformPath } from '../lib.mjs';
import { BADGER_PEEP_HOLE, badgerPeep, bareTree, brambles, compose, dot, footprints, merge, mole, moleScarf, oval, place, rat } from './characters.mjs';

// Mr Badger, 8: at last, a little light ahead! Badger pushes aside the brambles, and out climb the
// friends, at the very edge of the Wild Wood, into the bright winter sunshine (blink, blink!). The
// Mole screws up his eyes; the Rat shades his with a paw. Behind them, Badger peeps out of the hole
// and waves goodbye: "Come and see me again, any time."
const PT = 'translate(104 330) scale(0.95)';
const MT = 'translate(236 288) scale(1.35)';
const RT = 'translate(318 286) scale(1.3)';

// the snowy bank at the edge of the wood, with the hole in it
const bank = 'M-10 168C50 146 128 152 170 188C190 206 196 246 194 270';
const ground = 'M194 270C260 268 330 272 410 268';
const hole = 'M54 268C50 236 72 198 110 198C148 198 168 236 164 268Z';
const peep = transformPath(BADGER_PEEP_HOLE, PT);
// the Rat shades his eyes with his right paw; the Mole rubs his
const ratArms = [
  [
    [-14, -55, 6.5],
    [-20, -43, 6],
    [-21, -33, 5.5],
  ],
  [
    [14, -55, 6.5],
    [28, -72, 6],
    [10, -88, 5.5],
  ],
];
const blink = 'M-20 -64l-6 -4M-22 -54l-7 0M20 -64l6 -4M22 -54l7 0';

export default compose({
  title: 'Out into the sunshine',
  seed: 9508,
  washes: [
    { c: PAL.sky, o: 0.35, d: `M-10 -10L410 -10L410 268C330 272 260 268 194 270C196 246 190 206 170 188C128 152 50 146 -10 168Z` },
    { c: PAL.ochre, o: 0.85, d: dot(340, 58, 22) },
    { c: PAL.ochre, o: 0.25, d: oval(340, 58, 70, 64) },
    { c: PAL.sky, o: 0.25, d: `${bank}L194 310L-10 310Z` },
    { c: PAL.sky, o: 0.22, d: `${ground}L410 310L194 310Z` },
    { c: PAL.ink, o: 0.8, d: hole + peep, rule: 'evenodd' },
    { c: PAL.slate, o: 0.4, d: hole + peep, rule: 'evenodd' },
  ],
  lines: [bank, hole],
  fine: [dot(340, 58, 22), rays(340, 58, 30, 46, 12, 8), hatch(200, 294, 390, 296, 4, 6, 168, 58), 'M196 280q8 -2 14 0'],
  whites: 'M-10 170C50 148 128 154 170 190C130 166 50 160 -10 180Z',
  parts: [
    place(bareTree({ h: 170, w: 18, lean: -8, seed: 3, fill: [{ c: PAL.ink, o: 0.5 }, { c: PAL.slate, o: 0.6 }] }), 'translate(36 166)'),
    place(bareTree({ h: 140, w: 15, lean: 10, seed: 6, fill: [{ c: PAL.ink, o: 0.5 }, { c: PAL.slate, o: 0.6 }] }), 'translate(148 172)'),
    place(brambles({ size: 0.7, seed: 2, side: -1 }), 'translate(40 200)'),
    place(brambles({ size: 0.6, seed: 5, side: 1 }), 'translate(150 196)'),
    place(brambles({ size: 0.55, seed: 8, side: -1 }), 'translate(18 278)'),
    footprints([
      [176, 284, 0.8],
      [196, 292, 0.9],
    ]),
    place(badgerPeep(), PT),
    place(merge(mole({ mood: 'smile' }), moleScarf(), { fine: ['M-18 -60l-5 -3M18 -60l5 -3M-16 -68l-3 -5M16 -68l3 -5'] }), MT),
    place(merge(rat({ mood: 'smile', arms: ratArms }), { fine: [blink] }), RT),
  ],
});
