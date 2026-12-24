import { PAL, hatch, tufts } from '../lib.mjs';
import { at, boat, compose, drip, moleSoaked, oar, place, ratSwim, rings, ripples } from './characters.mjs';

// The River Bank, 9: the Rat, swimming strongly and laughing (ha, ha, ha!), tows the dripping Mole
// back to the bank with an oar tucked under his arm. The Mole is a soggy, squashy, dripping lump of
// misery (drip, drip, drip). The little blue boat floats upside down behind them.
const RT = 'translate(300 266) scale(1.6)';
const MT = 'translate(166 252) scale(1.8)';
const BT = 'translate(76 132) rotate(180) scale(0.42)';

// the Rat reaches forward with the oar; the Mole hangs on to it with one paw
const ratArms = [
  [
    [-14, -55, 6.5],
    [-28, -54, 6],
    [-40, -52, 5.5],
  ],
];
const rPaw = at(-40, -52, RT);
const moleArms = [
  [
    [14, -44, 6],
    [26, -50, 5.5],
    [34, -48, 5],
  ],
];
const mPaw = at(34, -48, MT);
const theOar = oar(rPaw[0] + 4, rPaw[1] + 2, mPaw[0] - 40, mPaw[1] + 4);

// the near bank on the left, where they are heading; the far bank behind
const bank = 'M0 196C30 192 56 198 70 214C82 230 90 262 96 300';
const bankFill = 'M0 196C30 192 56 198 70 214C82 230 90 262 96 300L0 300Z';
const farBank = 'M0 100C100 96 300 104 400 98';
const water = 'M0 100C100 96 300 104 400 98L400 300L96 300C90 262 82 230 70 214C56 198 30 192 0 196Z';
// their wake: long ripples streaming back behind the Rat
const wake = 'M330 196c14 2 30 6 50 14M326 206c16 6 30 14 44 26M300 210c10 8 20 18 28 30';

export default compose({
  title: 'The Rat tows the Mole to the bank',
  seed: 9309,
  washes: [
    { c: PAL.sky, o: 0.55, d: water },
    { c: PAL.green, o: 0.5, d: bankFill },
    { c: PAL.green, o: 0.4, d: 'M0 100C100 96 300 104 400 98L400 80C300 84 100 78 0 82Z' },
    { c: PAL.sky, o: 0.8, d: drip(126, 150) + drip(212, 160) + drip(146, 124) },
  ],
  lines: [bank, farBank],
  fine: [
    wake,
    drip(126, 150),
    drip(212, 160),
    drip(146, 124),
    rings(at(0, -44, MT)[0], at(0, -44, MT)[1] + 2, 64),
    rings(at(0, -44, RT)[0], at(0, -44, RT)[1] + 2, 60),
    ripples([
      [140, 270, 30],
      [250, 286, 28],
      [360, 270, 26],
      [200, 120, 24],
      [300, 120, 30],
    ]),
    tufts(
      [
        [20, 196],
        [50, 200],
      ],
      11,
      27,
    ),
    hatch(10, 250, 60, 252, 2, 6, 168, 81),
  ],
  parts: [
    place(boat(), BT),
    theOar,
    place(moleSoaked({ look: 1, arms: moleArms }), MT),
    place(ratSwim({ laugh: true, arms: ratArms }), RT),
  ],
});
