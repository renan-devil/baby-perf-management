import { PAL, hatch, tufts } from '../lib.mjs';
import { at, boat, compose, mole, oar, place, rat, ripples } from './characters.mjs';

// The River Bank, 5: "Lean on that! Now then, step lively!" The Rat stands in his little blue
// boat, holding out his paw, and the Mole takes it and steps carefully down off the bank into the
// boat (wobble, wobble), for the very first time in his life.
const BT = 'translate(258 236) scale(1.22)';
const RT = `${BT} translate(-4 -8)`;
const MT = 'translate(132 212) rotate(14) scale(1.5)';

// the Mole's paw reaching out to the Rat's
const moleArms = [
  [
    [-14, -40, 6],
    [-22, -34, 5.5],
    [-26, -24, 5],
  ],
  [
    [14, -40, 6],
    [26, -44, 5.5],
    [38, -48, 5],
  ],
];
const mPaw = at(38, -48, MT);
// the Rat's left paw goes to meet it (in his own units), the right on his hip
const RT_INV = (x, y) => {
  // RT is translate, then scale(1.22), then translate(-4 -8): undo it
  return [(x - 258) / 1.22 + 4, (y - 236) / 1.22 + 8];
};
const [px, py] = RT_INV(mPaw[0] + 7, mPaw[1] - 2);
const ratArms = [
  [
    [-14, -55, 6.5],
    [(px - 14) / 2 - 4, (py - 55) / 2 - 2, 6],
    [px, py, 5.5],
  ],
  [
    [14, -55, 6.5],
    [25, -45, 6],
    [17, -35, 5.5],
  ],
];

// the bank, with the Mole's grassy edge, and the water
const bank = 'M0 196C40 194 90 198 140 206C156 210 166 222 170 240';
const bankFill = 'M0 196C40 194 90 198 140 206C156 210 166 222 170 240L170 300L0 300Z';
// the water comes two thirds up the boat's side (its line stops at the hull)
const water = 'M164 222C250 218 330 224 400 220L400 300L164 300Z';
const waterTop = 'M366 221C380 220 390 220 400 220';
// wobble, wobble: little curved marks at the ends of the boat
const wobble = 'M386 188q6 6 2 14M376 182q8 8 4 20M150 226c4 -2 6 -2 8 0';
// the oars, shipped along the boat
const oars = oar(214, 208, 350, 202);

export default compose({
  title: 'The Mole steps into the boat',
  seed: 9305,
  washes: [
    { c: PAL.sky, o: 0.6, d: water },
    { c: PAL.green, o: 0.55, d: bankFill },
    { c: PAL.terracotta, o: 0.4, d: 'M140 206C156 210 166 222 170 240L170 300L120 300C130 260 136 230 140 206Z' },
  ],
  lines: [bank, waterTop],
  fine: [
    wobble,
    ripples([
      [196, 264, 24],
      [330, 276, 28],
      [240, 290, 20],
      [372, 250, 20],
    ]),
    tufts(
      [
        [20, 196],
        [70, 196],
        [110, 200],
      ],
      11,
      17,
    ),
    hatch(14, 270, 120, 272, 4, 6, 168, 51),
    'M60 240l10 0M30 256l12 2M90 262l8 0',
  ],
  parts: [
    place(mole({ mood: 'happy', look: 1, arms: moleArms }), MT),
    place(rat({ mood: 'happy', look: -1, arms: ratArms, upper: true }), RT),
    oars,
    place(boat(), BT),
  ],
});
