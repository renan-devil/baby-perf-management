import { PAL, hatch } from '../lib.mjs';
import { SPOUT, at, compose, cup, dog, donkey, farmer, place, splash, table, teapot } from './characters.mjs';

// The Donkey and the Little Dog, 2: CRASH! The donkey jumps up onto the farmer's lap: the farmer
// tips over backwards, the table goes over, the teapot flies with a splash of tea, and
// the little dog jumps.
const floor = 'M0 262L400 262';
// the farmer tips over backwards (as if about the back foot of his stool, which has shot away)
const FT = 'translate(190 262) rotate(-62) scale(1.15) translate(32 0)';
// one arm flung up, the other hand reaching for the floor
const ARMS = [
  [[-21, -100, 10], [-36, -96, 9], [-50, -90, 9], [-60, -86, 9]],
  [[21, -100, 10], [38, -108, 9], [52, -118, 9], [62, -130, 9]],
];
// the donkey lands on his lap, his front end up in the air
const DT = 'translate(198 206) rotate(-34) scale(1.1) translate(40 45)';
// the table tips over to the right, the teapot and the cup fly
const TT = 'translate(322 262) rotate(22 16 0)';
const PT = 'translate(352 128) rotate(-24) scale(1.1)';
const CT = 'translate(384 176) rotate(-130)';
const GT = 'translate(36 262) scale(1.33)';

export default compose({
  title: 'Crash!',
  seed: 5211,
  washes: [{ c: PAL.terracotta, o: 0.3, d: 'M0 262L400 262L400 300L0 300Z' }],
  lines: [floor],
  fine: [hatch(0, 278, 400, 278, 12, 7, 165, 8), 'M46 132q14 -26 46 -30M56 146q8 -16 26 -22'],
  parts: [
    place(farmer({ arms: ARMS, legs: 'sit', mood: 'wow', tilt: 0 }), FT),
    place(donkey({ mood: 'bray' }), DT),
    place(table(), TT),
    place(teapot(), PT),
    place(splash(), `translate(${at(...SPOUT, PT).join(' ')}) rotate(-118)`),
    place(cup(), CT),
    place(dog({ mood: 'startled' }), GT),
  ],
});
