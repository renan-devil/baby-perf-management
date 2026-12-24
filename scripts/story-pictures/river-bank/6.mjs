import { PAL, hatch, tufts } from '../lib.mjs';
import { at, boat, compose, moleSit, picnicBasket, place, rat, ripples } from './characters.mjs';

// The River Bank, 6: "Wait a minute!" The Rat comes back down the bank carrying a big, fat wicker
// picnic basket (coldchickencoldtonguecoldham…), leaning over with the weight of it, and the Mole,
// sitting in the boat, goes round-eyed with wonder.
const BT = 'translate(122 246) scale(1.28)';
const MT = `${BT} translate(6 -8) scale(0.98)`;
const RT = 'translate(338 242) rotate(7) scale(1.3)';

// the Rat holds the basket out at his side by its handle
const ratArms = [
  [
    [-14, -55, 6.5],
    [-26, -52, 6],
    [-36, -56, 5.5],
  ],
  [
    [14, -55, 6.5],
    [25, -45, 6],
    [17, -35, 5.5],
  ],
];
const paw = at(-36, -56, RT);
const KT = `translate(${paw[0] - 2} ${paw[1] + 1}) rotate(-6) scale(1.1) translate(0 66)`;
// puff, puff: effort marks over his head
const effort = 'M362 98q6 -4 6 -12M344 92q0 -8 -2 -12M374 112q8 -2 10 -8';

// the Mole holds on to the side of the boat
const moleArms = [
  [
    [-14, -40, 6],
    [-22, -32, 5.5],
    [-26, -24, 5],
  ],
  [
    [14, -40, 6],
    [22, -32, 5.5],
    [26, -24, 5],
  ],
];

// the bank on the right, and the water on the left
const bank = 'M236 244C250 238 270 238 290 240C330 242 370 238 400 240';
const bankFill = 'M222 300C228 270 232 252 236 244C250 238 270 238 290 240C330 242 370 238 400 240L400 300Z';
const water = 'M0 230C60 228 150 232 240 230L222 300L0 300Z';

export default compose({
  title: 'The Rat brings a big picnic basket',
  seed: 9306,
  washes: [
    { c: PAL.sky, o: 0.6, d: water },
    { c: PAL.green, o: 0.55, d: bankFill },
  ],
  lines: [bank, 'M222 300C228 270 232 252 236 244', 'M0 230C6 230 12 230 16 230'],
  fine: [
    effort,
    ripples([
      [20, 270, 26],
      [130, 286, 26],
      [190, 296, 20],
    ]),
    tufts(
      [
        [250, 240],
        [380, 240],
        [350, 282],
      ],
      11,
      19,
    ),
    hatch(250, 274, 390, 276, 4, 6, 168, 61),
  ],
  parts: [
    place(moleSit({ mood: 'happy', look: 1, arms: moleArms, feet: false, wow: true }), MT),
    place(boat(), BT),
    place(rat({ mood: 'happy', look: -1, arms: ratArms, tail: false }), RT),
    place(picnicBasket(), KT),
  ],
});
