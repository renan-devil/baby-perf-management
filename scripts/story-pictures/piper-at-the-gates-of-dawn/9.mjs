import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, dot, heart, otter, place, portly, ripples } from './characters.mjs';

// The Piper at the Gates of Dawn, 9: on the river bank by the ford, little Portly sees his father and
// runs to him as fast as his little legs can go (squeak!). The Otter jumps up, catches him in his arms
// and hugs him, and hugs him, and hugs him. The Otter is the one from Mr Badger; Portly is his son.
const OT = 'translate(166 282) scale(2)';
// Portly turned so that his tail curls out to our right
const PT = 'translate(256 282) scale(-1.7 1.7)';

// the Otter's arm round Portly's back, his paw on Portly's far side; his other arm down
const hugArms = [
  [
    [-15, -58, 8],
    [-24, -42, 7.4],
    [-25, -31, 7],
  ],
  [
    [15, -58, 8],
    [22, -38, 7.4],
    [32, -27, 7],
    [54, -24, 6.6],
  ],
];
// Portly's arm round his father's tummy, the other one waving (squeak!)
// (in his own, mirrored units)
const portlyArms = [
  [
    [13, -34, 6.4],
    [24, -30, 6],
    [34, -26, 5.6],
  ],
  [
    [-13, -34, 6.4],
    [-22, -42, 6],
    [-26, -54, 5.6],
  ],
];

// the morning sky and sun, the river behind, the bank with reeds
const water = 'M-10 150C100 146 300 152 410 146L410 196C300 200 100 194 -10 198Z';
const bank = 'M-10 198C100 194 300 200 410 196';
// its line stops behind the Otter
const bankLine = 'M-10 198C40 196 80 196 114 197M296 198C330 198 370 197 410 196';
const sun = dot(340, 56, 22);
const hearts = heart(96, 110, 1.1) + heart(226, 92, 1.3) + heart(290, 130, 0.9);

export default compose({
  title: 'Portly and his father',
  seed: 9709,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M-10 -10L410 -10L410 146C300 152 100 146 -10 150Z' },
    { c: PAL.ochre, o: 0.75, d: sun },
    { c: PAL.sky, o: 0.6, d: water },
    { c: PAL.green, o: 0.55, d: `${bank}L410 310L-10 310Z` },
    { c: PAL.red, o: 0.6, d: hearts },
    { c: PAL.rose, o: 0.5, d: hearts },
  ],
  lines: ['M-10 150C30 149 60 148 90 148M310 150C340 149 380 147 410 146', bankLine, sun],
  fine: [
    hearts,
    'M318 34l-6 -8M340 26l0 -10M362 34l6 -8M368 56l10 0M312 56l-10 0',
    ripples([
      [30, 174, 26],
      [110, 182, 22],
      [320, 172, 24],
      [370, 186, 20],
    ]),
    // reeds at the water's edge
    'M24 198q2 -26 -4 -48M34 198q0 -30 8 -52M44 200q-2 -20 -10 -36M360 198q2 -26 -4 -46M370 198q0 -30 8 -50M380 200q-2 -20 -10 -34',
    tufts(
      [
        [40, 250],
        [120, 296],
        [330, 292],
        [376, 240],
      ],
      11,
      91,
    ),
    hatch(20, 292, 380, 296, 7, 6, 168, 97),
  ],
  parts: [place(otter({ mood: 'smile', arms: hugArms }), OT), place(portly({ mood: 'smile', arms: portlyArms }), PT)],
});
