import { PAL, hatch, tufts } from '../lib.mjs';
import { at, compose, glow, lantern, moleSitWorried, nightSky, otterWorried, oval, place, ratSitWorried, ripples, stars } from './characters.mjs';

// The Piper at the Gates of Dawn, 2: a hot summer night. The Rat and the Mole sit on the Rat's front
// step, by his round door in the river bank, with the lantern beside them. Their friend the Otter has
// come along the bank, and he looks very worried: little Portly, his son, is lost.
const RT = 'translate(112 256) scale(1.4)';
const MT = 'translate(182 256) scale(1.45)';
// the Otter, turned so that his tail curls out behind him to our right and he talks to our left
const OT = 'translate(310 262) scale(-1.5 1.5)';

// the Otter holds out a paw to them as he talks (in his own units, mirrored: it reaches to our left)
const otterArms = [
  [
    [-15, -58, 8],
    [-24, -42, 7.4],
    [-25, -31, 7],
  ],
  [
    [15, -58, 8],
    [30, -50, 7.4],
    [42, -58, 7],
  ],
];
// the Rat and the Mole look up at him, paws in their laps
const ratArms = [
  [
    [-14, -55, 6.5],
    [-20, -42, 6],
    [-8, -32, 5.5],
  ],
  [
    [14, -55, 6.5],
    [20, -42, 6],
    [8, -32, 5.5],
  ],
];
const moleArms = [
  [
    [-14, -40, 6],
    [-18, -30, 5.5],
    [-8, -24, 5],
  ],
  [
    [14, -40, 6],
    [18, -30, 5.5],
    [8, -24, 5],
  ],
];

// the night sky over the far bank; the river; the near bank, with the Rat's round door in a grassy
// mound on the left and his flat stone doorstep
const farBank = 'M-10 96C60 90 140 94 220 92C300 90 360 96 410 92';
const sky = `M-10 -10L410 -10L410 92C360 96 300 90 220 92C140 94 60 90 -10 96Z`;
const nearBank = 'M-10 120C80 116 200 122 280 118C330 116 370 120 410 118';
const water = `${farBank}L410 120C370 120 330 116 280 118C200 122 80 116 -10 120Z`;
const near = `${nearBank}L410 310L-10 310Z`;
const mound = 'M-10 60C10 46 40 46 56 60C70 74 74 110 76 150C78 190 76 226 74 248';
const moundFill = `${mound}L-10 248Z`;
const door = oval(28, 166, 26, 32);
const step = 'M60 248L236 248L242 264L54 264Z';
// the lantern, standing on the step beside them
const LT = 'translate(228 210) scale(1.1)';
const [lx, ly] = at(0, 26, LT);

export default compose({
  title: 'The Otter is worried',
  seed: 9702,
  washes: [
    ...nightSky(sky),
    { c: PAL.slate, o: 0.55, d: water },
    { c: PAL.sky, o: 0.55, d: water },
    { c: PAL.green, o: 0.45, d: near },
    { c: PAL.slate, o: 0.2, d: near },
    { c: PAL.green, o: 0.45, d: moundFill },
    { c: PAL.slate, o: 0.3, d: moundFill },
    { c: PAL.ink, o: 0.8, d: door },
    { c: PAL.grey, o: 0.55, d: step },
    ...glow(lx, ly, 50, 0.4),
  ],
  lines: [farBank, nearBank, mound, door, step],
  fine: [
    ripples([
      [150, 108, 20],
      [300, 106, 22],
      [370, 110, 18],
    ]),
    'M12 90c4 8 2 14 8 20M50 76c-2 8 4 14 2 22',
    'M80 256l10 0M150 258l12 0',
    tufts(
      [
        [14, 48],
        [44, 50],
        [16, 290],
        [380, 290],
        [270, 296],
        [140, 290],
      ],
      11,
      21,
    ),
    hatch(240, 278, 400, 280, 5, 6, 168, 41),
  ],
  parts: [
    stars([
      [220, 30, 4],
      [290, 60, 3],
      [350, 24, 4],
      [390, 70, 3],
      [160, 56, 3],
      [110, 22, 3],
    ]),
    place(ratSitWorried({ look: 1, arms: ratArms }), RT),
    place(moleSitWorried({ look: 1, arms: moleArms }), MT),
    place(lantern(), LT),
    place(otterWorried({ look: 1, arms: otterArms }), OT),
  ],
});
