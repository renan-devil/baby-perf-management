import { PAL, tufts } from '../lib.mjs';
import { CH_ARMS, CH_LEGS, bird, child, compose, peachTree, place, starFlower } from './characters.mjs';

// The Selfish Giant, 1 (cover): the children play in the Giant's big green garden, full of
// star-like flowers, under a peach tree in pink blossom; two little birds sing in its branches.
const grass = 'M0 238C80 226 160 232 220 236C290 240 350 230 400 234L400 300L0 300Z';
const stars = [
  [30, 256, 6], [60, 292, 7], [236, 262, 5.5], [262, 290, 6.5], [352, 256, 6], [382, 288, 7], [206, 292, 5], [18, 280, 5],
];

export default compose({
  title: 'The Selfish Giant',
  seed: 501,
  washes: [{ c: PAL.green, o: 0.55, d: grass }],
  fine: [tufts([[44, 240], [340, 238], [228, 274], [12, 296], [394, 262]], 9, 7)],
  parts: [
    place(peachTree({ bloom: 'pink' }), 'translate(214 262) scale(1.02)'),
    place(bird({ c: PAL.sky, sing: true }), 'translate(130 74) scale(1.1)'),
    place(bird({ c: PAL.ochre, sing: true }), 'translate(306 86) scale(-1.1 1.1)'),
    ...stars.map(([x, y, r]) => place(starFlower(r), `translate(${x} ${y})`)),
    place(
      child({
        kind: 'girl',
        mood: 'laugh',
        arms: [
          [[-10, -52, 6.5], [-18, -62, 6], [-24, -74, 6]],
          [[10, -52, 6.5], [18, -46, 6], [27, -44, 6]],
        ],
        legs: [
          [[-7, -20, 6], [-9, -4, 5.5]],
          [[7, -20, 6], [14, -10, 5.5], [12, 0, 5.5]],
        ],
      }),
      'translate(78 284) scale(1.1)',
    ),
    place(
      child({
        kind: 'bob',
        mood: 'happy',
        tilt: 6,
        arms: [
          [[-10, -52, 6.5], [-18, -46, 6], [-27, -44, 6]],
          [[10, -52, 6.5], [18, -62, 6], [24, -74, 6]],
        ],
      }),
      'translate(137 286) scale(1.1)',
    ),
    place(child({ kind: 'boy', mood: 'laugh', tilt: -8, arms: CH_ARMS.up, legs: CH_LEGS.run }), 'translate(318 282) scale(1.1)'),
  ],
});
