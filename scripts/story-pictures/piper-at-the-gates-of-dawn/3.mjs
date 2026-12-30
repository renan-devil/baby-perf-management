import { PAL, hatch } from '../lib.mjs';
import { RAT_ARMS, at, boat, compose, dot, glow, lantern, merge, mole, nightSky, oar, oval, place, rat, rings, ripples, stars } from './characters.mjs';

// The Piper at the Gates of Dawn, 3: by moonlight, the Rat rows the little blue boat up the river
// (splish, splosh), and the Mole, at the back, holds up the lantern and peers at the dark banks,
// looking for little Portly. The round silver moon shines on the water.
const BT = 'translate(190 248) scale(1.45)';
const RT = `${BT} translate(-26 -9) scale(0.92)`;
const MT = `${BT} translate(54 -11) scale(0.86)`;

// the Rat's oars, from his paws down into the water
const handL = at(...RAT_ARMS.row[0][2].slice(0, 2), RT);
const handR = at(...RAT_ARMS.row[1][2].slice(0, 2), RT);
const oars = [oar(...handL, handL[0] - 100, 262), oar(...handR, handR[0] + 36, 274)];

// the Mole holds the lantern up high in his right paw, his left on the side of the boat
const moleArms = [
  [
    [-14, -40, 6],
    [-19, -31, 5.5],
    [-14, -24, 5],
  ],
  [
    [14, -40, 6],
    [26, -52, 5.5],
    [30, -68, 5],
  ],
];
const moley = merge(mole({ mood: 'happy', look: 1, arms: moleArms, upper: true }), place(lantern(), 'translate(30 -68) scale(0.9)'));
const [lx, ly] = at(24, -50, MT);
const pool = oval(lx, ly, 52, 46);

// the moon, the far bank, dark, with reeds, and the water
const moon = dot(334, 40, 22);
const farBank = 'M-10 84C40 74 90 76 130 82C180 88 230 86 280 80C330 74 370 78 410 86';
const bankFill = `${farBank}L410 100C300 96 150 104 -10 98Z`;
// the moon's path on the water: little silver streaks
const shine = [
  [334, 112, 18],
  [338, 132, 22],
  [342, 152, 26],
  [344, 172, 28],
  [352, 194, 30],
  [362, 222, 34],
  [356, 254, 30],
  [366, 284, 36],
]
  .map(([x, y, w]) => oval(x, y, w / 2, 1.8))
  .join('');
const reeds = 'M20 84q2 -16 -2 -30M28 84q0 -18 6 -32M36 86q-2 -12 -8 -22M376 84q2 -16 -2 -28M386 84q0 -20 6 -30M394 86q-2 -12 -8 -20';

export default compose({
  title: 'Searching the river by moonlight',
  seed: 9703,
  washes: [
    // the night over everything, with the moon and the lantern's pool of light left unpainted
    ...nightSky(`M-10 -10L410 -10L410 310L-10 310Z${moon}${pool}`).map((w) => ({ ...w, rule: 'evenodd' })),
    { c: PAL.ochre, o: 0.25, d: moon },
    { c: PAL.ink, o: 0.55, d: bankFill },
    { c: PAL.green, o: 0.4, d: bankFill },
    ...glow(lx, ly, 56, 0.6),
  ],
  whites: shine,
  lines: [farBank, moon],
  fine: [
    reeds,
    ripples([
      [30, 270, 28],
      [120, 290, 24],
      [360, 296, 24],
      [380, 214, 20],
    ]),
    rings(handL[0] - 100, 262, 22),
    rings(handR[0] + 36, 274, 18),
    hatch(60, 112, 260, 110, 6, 6, 172, 31),
  ],
  parts: [
    stars([
      [40, 26, 4],
      [110, 52, 3],
      [170, 18, 4],
      [236, 46, 3],
      [270, 16, 3],
      [70, 64, 2.6],
      [392, 22, 3],
    ]),
    ...oars.slice(0, 1),
    place(rat({ mood: 'happy', look: -1, arms: RAT_ARMS.row, upper: true }), RT),
    place(moley, MT),
    ...oars.slice(1),
    place(boat(), BT),
  ],
});
