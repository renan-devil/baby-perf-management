import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, cup, dog, donkeyHead, lapFarmer, place, stool, table, teapot } from './characters.mjs';

// The Donkey and the Little Dog, 1: the big grey donkey peeps out of his stable door at the little
// white dog, who sits on the farmer's lap and has her ears stroked.
const ground = 'M0 258L400 258';
// the stable: a slanting roof edge, the doorway and its post, the lower half of the stable door shut
const roof = 'M-10 30L152 18';
const wall = 'M10 258L10 28';
const doorway = 'M24 258L24 52C24 42 30 38 40 38L118 38';
const postTop = 'M124 26L124 100M134 25L134 102';
const postLow = 'M124 192L124 258M134 192L134 258';
const halfDoor = 'M24 204L120 204L120 258';
const planks = 'M48 204L48 258M72 204L72 258M96 204L96 258M28 252L116 210';
const DH = 'translate(30 295) scale(1.45)';
// the farmer on his stool, with the dog on his knee
const FT = 'translate(272 262) scale(1.4)';
// one hand resting on his knee, the other stroking the dog's back
const ARMS = [
  [[-21, -100, 10], [-32, -86, 9], [-38, -70, 9], [-34, -58, 9]],
  [[21, -100, 10], [30, -90, 9], [24, -78, 9], [10, -74, 9]],
];
const GT = `${FT} translate(-4 -24) scale(-0.95 0.95)`;
const TT = 'translate(366 262) scale(0.85)';

export default compose({
  title: 'The Donkey and the Little Dog',
  seed: 5207,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 256L400 256L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.4, d: 'M-10 30L152 18L152 258L134 258L134 25L124 26L124 258L120 258L120 38L40 38C30 38 24 42 24 52L24 258L-10 258Z' },
    { c: PAL.slate, o: 0.28, d: 'M24 204L24 52C24 42 30 38 40 38L124 38L124 204Z' },
    { c: PAL.terracotta, o: 0.55, d: 'M24 204L120 204L120 258L24 258ZM124 26L134 25L134 102L124 100ZM124 192L134 192L134 258L124 258Z' },
  ],
  lines: [ground, roof, wall, doorway, postTop, postLow, halfDoor],
  fine: [
    planks,
    hatch(0, 274, 400, 274, 12, 7, 165, 4),
    tufts([[160, 258], [222, 258], [396, 258]], 9, 5),
    'M17 70l0 30M17 140l0 40',
    // "Hmm?": a little question mark by his ears
    'M176 52C175 43 188 42 188 50C188 56 181 57 181 64',
  ],
  once: '<path d="M181 71l0.4 0.4"/>',
  parts: [
    place(donkeyHead(), DH),
    place(stool(), FT),
    place(lapFarmer({ arms: ARMS, mood: 'laugh', tilt: -8 }), FT),
    place(dog({ mood: 'happy' }), GT),
    place(table(), TT),
    place(teapot(), `${TT} translate(-10 -62)`),
    place(cup(), `${TT} translate(22 -62)`),
  ],
});
