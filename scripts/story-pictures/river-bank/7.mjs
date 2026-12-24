import { PAL, hatch, tufts } from '../lib.mjs';
import { RAT_ARMS, compose, moleSit, otterHead, oval, picnicBasket, place, ratSit, rings, ripples } from './characters.mjs';

// The River Bank, 7: a picnic on the sunny bank. The Rat has spread out a white cloth with a red
// border, the basket stands open, and the Mole holds up a sandwich ("Oh my! Oh my!"). Bloop! A
// broad, glistening head pops up out of the water: the Otter. "A feast, and nobody told me!"
const MT = 'translate(108 220) scale(1.4)';
const RT = 'translate(298 214) scale(1.3)';
const KT = 'translate(206 190) scale(0.8)';
const OT = 'translate(330 282) scale(1.35)';

// the white cloth, seen in perspective, with its red border and a few checks
const cloth = 'M130 174L282 174L304 226L106 226Z';
const border = 'M138 180L276 180L294 220L116 220Z';
const checks = 'M168 180L160 220M206 180L206 220M244 180L252 220M128 200L286 200';
// things on the cloth: two plates with sandwiches, the ginger beer and some gherkins
const plates = oval(156, 212, 18, 6) + oval(258, 212, 18, 6);
const sandwiches = 'M146 210L164 204L168 210L150 214ZM248 210L264 204L268 210L252 214Z';
const gherkins = oval(226, 216, 6, 2.4) + oval(236, 220, 5, 2.2);
// the Mole holds up a sandwich in one paw, the other in his lap
const moleArms = [
  [
    [-14, -40, 6],
    [-18, -30, 5.5],
    [-8, -24, 5],
  ],
  [
    [14, -40, 6],
    [26, -46, 5.5],
    [30, -60, 5],
  ],
];
const sandwich = 'M140 128L160 120L166 130L146 136Z';

// the bank and the river below it
const bankEdge = 'M0 244C60 240 140 248 220 244C260 242 290 240 300 242M364 244C380 244 392 242 400 240';
const bankFill = 'M0 120C100 116 300 122 400 118L400 240C300 244 140 248 0 244Z';
const water = 'M0 244C140 248 300 242 400 240L400 300L0 300Z';

export default compose({
  title: 'A picnic on the bank, and the Otter',
  seed: 9307,
  washes: [
    { c: PAL.green, o: 0.4, d: bankFill + cloth, rule: 'evenodd' },
    { c: PAL.sky, o: 0.6, d: water },
    { c: PAL.red, o: 0.6, d: `${cloth}${border}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.35, d: plates },
    { c: PAL.ochre, o: 0.7, d: sandwiches + sandwich },
    { c: PAL.green, o: 0.8, d: gherkins + 'M140 128L160 120L162 123L142 131Z' },
  ],
  lines: [bankEdge, cloth, 'M0 120C100 116 300 122 400 118'],
  fine: [
    border,
    checks,
    plates,
    sandwiches,
    sandwich,
    gherkins,
    rings(330, 284, 70),
    ripples([
      [30, 270, 30],
      [140, 284, 28],
      [220, 264, 24],
    ]),
    // bloop! drops thrown up as he pops out
    'M286 240l-6 -8M296 232l-2 -9M366 232l2 -9M376 240l6 -8',
    tufts(
      [
        [20, 122],
        [80, 150],
        [360, 150],
        [40, 236],
        [370, 230],
      ],
      10,
      23,
    ),
    hatch(20, 160, 100, 162, 3, 6, 168, 71),
  ],
  parts: [
    place(picnicBasket({ open: true }), KT),
    place(moleSit({ mood: 'smile', arms: moleArms }), MT),
    place(ratSit({ mood: 'happy', look: 1, arms: RAT_ARMS.down }), RT),
    place(otterHead({ look: -1 }), OT),
  ],
});
