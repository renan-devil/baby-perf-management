import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { MOLE_ROW, at, boat, compose, dot, mole, oar, place, rat, rings, ripples, willow, zzz } from './characters.mjs';

// The Piper at the Gates of Dawn, 10: and they row slowly home along the sparkling river, in the
// bright morning sun. The Mole rows on, smiling; the Rat leans back in the boat with his eyes shut,
// and by the time they reach home he is fast asleep (z z z).
const BT = 'translate(196 250) scale(1.36)';
const MT = `${BT} translate(-18 -11) scale(0.86)`;
const RT = `${BT} translate(44 -17) rotate(24) scale(0.84)`;

// the Mole's oars, dipping gently into the water
const handL = at(-32, -32, MT);
const handR = at(32, -32, MT);
const oars = [oar(...handL, handL[0] - 92, 266), oar(...handR, handR[0] + 30, 274)];
// the Rat's arms hang loose at his sides
const ratArms = [
  [
    [-14, -55, 6.5],
    [-20, -44, 6],
    [-22, -34, 5.5],
  ],
  [
    [14, -55, 6.5],
    [20, -44, 6],
    [22, -34, 5.5],
  ],
];
const ratHead = at(0, -80, RT);

// the sunny sky, the far bank with a willow, the sparkling river
const farBank = 'M-10 112C80 106 200 112 300 108C340 106 380 110 410 108';
const water = `${farBank}L410 310L-10 310Z`;
const sun = dot(206, 48, 22);
// sparkles on the water
const sparkles = 'M40 200l0 10M35 205l10 0M360 186l0 8M356 190l8 0M120 160l0 8M116 164l8 0M250 140l0 8M246 144l8 0';

export default compose({
  title: 'Home along the sunny river',
  seed: 9710,
  washes: [
    { c: PAL.sky, o: 0.35, d: 'M-10 -10L410 -10L410 146C380 148 340 144 300 146C200 150 80 144 -10 150Z' },
    { c: PAL.ochre, o: 0.8, d: sun },
    { c: PAL.green, o: 0.55, d: `${farBank}L410 124C300 120 200 126 -10 126Z` },
    { c: PAL.sky, o: 0.55, d: water },
  ],
  lines: [farBank, sun],
  fine: [
    rays(206, 48, 30, 42, 12, 9),
    zzz(ratHead[0] + 30, ratHead[1] + 4, 12),
    sparkles,
    ripples([
      [20, 280, 26],
      [130, 296, 24],
      [330, 292, 24],
      [372, 230, 22],
      [70, 230, 20],
    ]),
    rings(handL[0] - 92, 266, 22),
    rings(handR[0] + 30, 274, 18),
    tufts(
      [
        [160, 110],
        [260, 110],
        [380, 108],
      ],
      9,
      101,
    ),
    hatch(150, 120, 390, 118, 6, 5, 168, 103),
  ],
  parts: [
    place(willow({ h: 120, side: -1, seed: 21, o: 0.55 }), 'translate(84 112) scale(0.75)'),
    ...oars.slice(0, 1),
    place(mole({ mood: 'smile', look: 1, arms: MOLE_ROW, upper: true }), MT),
    place(rat({ mood: 'smile', arms: ratArms, upper: true }), RT),
    ...oars.slice(1),
    place(boat(), BT),
  ],
});
