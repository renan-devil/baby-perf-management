import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, cottage, G_ARMS, mirror, place, roseBush, sister } from './characters.mjs';

// Snow-White and Rose-Red, 1 (cover): the two sisters stand hand in hand in front of their little
// cottage at the edge of the forest, between the white rose bush (our left) and the red rose bush.
const SNOW = 'translate(164 284) scale(1.28)';
const ROSE = 'translate(236 284) scale(1.28)';
const holdR = [[9, -72, 6], [18, -61, 5.5], [28, -52, 5]];

// the meadow, and a little path from the cottage door down to the girls
const meadow = 'M0 146C80 140 150 146 200 144C260 142 330 146 400 142L400 300L0 300Z';
const path = 'M190 144L210 144C222 190 250 250 262 296L138 296C150 250 178 190 190 144Z';
// two far trees at the edge of the forest, each side of the cottage
const treeL = 'M70 146C56 140 52 120 62 108C58 92 72 80 84 86C96 78 112 90 108 104C118 114 112 136 98 142C90 148 78 150 70 146Z';
const treeR = 'M300 144C290 136 290 118 300 110C298 96 312 86 324 92C336 86 348 98 344 110C352 120 346 138 334 142C324 148 310 148 300 144Z';

export default compose({
  title: 'Snow-White and Rose-Red',
  seed: 411,
  washes: [
    { c: PAL.green, o: 0.32, d: meadow },
    { c: PAL.ochre, o: 0.35, d: path },
    { c: PAL.green, o: 0.6, d: treeL + treeR },
  ],
  lines: ['M0 146C80 140 150 146 178 145M222 144C260 142 330 146 400 142', treeL, treeR],
  fine: [
    'M84 146L84 156M322 144L322 156',
    'M76 112c4 -4 10 -4 14 0M314 112c4 -4 10 -4 14 0',
    'M262 52q5 -5 10 0q5 -5 10 0M290 40q4 -4 8 0q4 -4 8 0',
    tufts([[20, 200], [140, 196], [268, 204], [384, 196], [24, 290], [376, 292]], 9, 5),
    hatch(130, 296, 270, 296, 6, 5, 160, 3),
  ],
  parts: [
    place(cottage(), 'translate(200 144) scale(0.88)'),
    place(roseBush({ kind: 'white', bloom: 8, seed: 5 }), 'translate(66 286) scale(1.3)'),
    place(roseBush({ kind: 'red', bloom: 8, seed: 8 }), 'translate(334 286) scale(-1.3 1.3)'),
    place(sister({ who: 'snow', mood: 'happy', tilt: 4, arms: [G_ARMS.down[0], holdR] }), SNOW),
    place(sister({ who: 'rose', mood: 'laugh', tilt: -4, arms: [mirror(holdR), G_ARMS.down[1]] }), ROSE),
  ],
});
