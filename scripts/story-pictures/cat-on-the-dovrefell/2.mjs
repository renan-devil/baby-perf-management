import { PAL } from '../lib.mjs';
import { compose, girl, halvor, house, oval, place, whiteBear } from './characters.mjs';

// The Cat on the Dovrefell, 2: Halvor stands in his doorway with his arms full of bundles, while his
// little girl carries a basket out into the snow and the big white bear waits politely.
const HOUSE = 'translate(96 262)';
const shadows = `${oval(228, 266, 28, 4)}${oval(338, 266, 74, 6)}`;

export default compose({
  title: 'Halvor leaves his house',
  seed: 1224,
  washes: [
    { c: PAL.sky, o: 0.18, d: 'M0 258C100 254 300 256 400 254L400 300L0 300Z' },
    { c: PAL.sky, o: 0.35, d: shadows },
  ],
  fine: ['M120 284c10 -3 20 -3 30 0M240 288c10 -3 20 -3 30 0M350 282c10 -3 20 -3 30 0', 'M14 284c10 -3 20 -3 30 0'],
  parts: [
    place(house({ open: true, frameTo: -50, smoke: false }), HOUSE),
    place(halvor({ arms: 'carry', mood: 'worried' }), 'translate(69 262) scale(0.7)'),
    place(girl({ legs: undefined }), 'translate(218 264) scale(0.8)'),
    place(whiteBear(), 'translate(338 262) scale(0.58)'),
  ],
});
