import { hatch } from '../lib.mjs';
import { OTTER_ARMS, compose, flakeField, footprints, kitchen, kitchenDoor, merge, otter, place, rat } from './characters.mjs';

// Mr Badger, 3: bang, bang, bang! In through the front door bursts the Otter, big and wet and
// snowy, shaking the snow off his fur (shake, shake, shake!), and he throws an arm round the Rat in a
// big happy hug: "Ratty! There you are!" The Rat throws up his paws with joy.
const DT = 'translate(38 266) scale(1.2)';
const OT = 'translate(192 272) scale(1.6)';
const RT = 'translate(284 274) scale(1.3)';

const hugArms = [
  OTTER_ARMS.hug[0],
  [
    [15, -58, 8],
    [32, -60, 7.4],
    [46, -48, 7],
  ],
];
const ratArms = [
  [
    [-14, -55, 6.5],
    [-24, -64, 6],
    [-26, -82, 5.5],
  ],
  [
    [14, -55, 6.5],
    [27, -64, 6],
    [31, -82, 5.5],
  ],
];
const joy = 'M-36 -96l-6 -8M-24 -104l-2 -10M28 -102l2 -10M40 -96l6 -8';

export default compose({
  title: 'The Otter arrives',
  seed: 9503,
  fine: [hatch(20, 292, 380, 294, 6, 6, 168, 53)],
  parts: [
    kitchen({ fy: 264, hams: [130, 330], plates: [], gaps: [[0, 376]] }),
    place(kitchenDoor(), DT),
    flakeField(10, 132, 66, 250, 9, 23, 1.4, 2.4),
    footprints([
      [90, 284, 0.9],
      [118, 290, 1],
    ]),
    place(otter({ mood: 'smile', arms: hugArms, snowy: true }), OT),
    place(merge(rat({ mood: 'smile', arms: ratArms }), { fine: [joy] }), RT),
  ],
});
