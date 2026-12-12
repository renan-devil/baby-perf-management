import { PAL, hatch, tufts } from '../lib.mjs';
import { limb } from '../stone-soup/characters.mjs';
import { RAT_ARMS, at, boat, compose, mole, oar, place, rat } from './characters.mjs';

// Mr Toad and the Open Road, 2: the Rat rows his little blue boat along the river, splish, splosh,
// and the Mole, at the back, trails a paw in the cool water. Willows lean over the bank.
const BT = 'translate(236 214) scale(1.22)';
const RT = `${BT} translate(-26 -9) scale(0.92)`;
const MT = `${BT} translate(54 -11) scale(0.86)`;

// the Rat's oars, from his paws down into the water
const handL = at(...RAT_ARMS.row[0][2].slice(0, 2), RT);
const handR = at(...RAT_ARMS.row[1][2].slice(0, 2), RT);
const oars = [oar(...handL, handL[0] - 96, 222), oar(...handR, handR[0] + 40, 230)];

// the Mole's paw, reaching over the side into the water
const moleArms = [
  [
    [-14, -40, 6],
    [-19, -31, 5.5],
    [-12, -24, 5],
  ],
  [
    [14, -40, 6],
    [32, -32, 5.5],
    [44, -2, 5],
  ],
];
const paw = at(44, -2, MT);

// the willow on the bank, its long green strands hanging down towards the water
const trunk = 'M30 190C38 150 32 110 48 70M58 190C54 152 58 116 70 80';
const trunkFill = 'M30 190C38 150 32 110 48 70L70 80C58 116 54 152 58 190Z';
const crown = 'M10 80C4 54 26 30 54 34C68 16 104 20 112 42C130 46 134 68 120 80C110 92 88 94 76 88C56 98 26 98 10 80Z';
const strandList = [
  [12, 82, 60, 2],
  [24, 90, 84, 4],
  [40, 92, 64, 3],
  [82, 90, 96, 4],
  [96, 88, 76, 5],
  [108, 84, 100, 5],
  [122, 76, 70, 6],
  [130, 62, 56, 7],
].map(([x, y, l, b]) => limb([[x, y, 7], [x + b * 0.6, y + l * 0.45, 5], [x + b, y + l * 0.8, 3.4], [x + b * 0.9, y + l, 2]]));
const strands = strandList.join('');
const bank = 'M0 190C30 186 60 188 96 194C120 198 136 198 150 196';
const bankFill = 'M0 190C30 186 60 188 96 194C120 198 136 198 150 196L150 200L0 200Z';
const water = 'M0 196C100 192 300 194 400 192L400 300L0 300Z';
const ripples =
  'M60 252c8 -3 16 -3 24 0M140 280c8 -3 16 -3 24 0M300 274c8 -3 16 -3 24 0M352 246c8 -3 16 -3 24 0M226 290c6 -2 12 -2 18 0';
// little rings where the paw and the oars dip in
const rings = (x, y, s = 1) => `M${x - 12 * s} ${y + 2}c6 4 18 4 24 0M${x - 18 * s} ${y + 6}c10 6 26 6 36 0`;
// splish, splosh: drops flying from the oar blades
const drops = `M${handL[0] - 102} 212l-3 -6M${handL[0] - 94} 208l0 -7M${handL[0] - 86} 212l3 -6`;

export default compose({
  title: 'Down the river in the little blue boat',
  seed: 9102,
  washes: [
    { c: PAL.sky, o: 0.5, d: water },
    { c: PAL.green, o: 0.55, d: bankFill },
    { c: PAL.terracotta, o: 0.55, d: trunkFill },
    { c: PAL.slate, o: 0.25, d: trunkFill },
    { c: PAL.green, o: 0.6, d: crown },
    { c: PAL.green, o: 0.55, d: strandList.map((d) => `${d}Z`).join('') },
  ],
  lines: [trunk, crown, bank],
  fine: [
    strands,
    ripples,
    rings(paw[0] + 2, paw[1] + 2, 0.9),
    rings(handL[0] - 96, 222, 0.8),
    rings(handR[0] + 40, 230, 0.7),
    drops,
    'M40 140q4 8 0 16M50 166q-3 6 0 12',
    tufts([[120, 196], [142, 196]], 10, 4),
    hatch(20, 296, 380, 296, 9, 6, 172, 12),
  ],
  parts: [
    ...oars.slice(0, 1),
    place(rat({ mood: 'happy', look: 1, arms: RAT_ARMS.row, upper: true }), RT),
    place(mole({ mood: 'smile', arms: moleArms, upper: true }), MT),
    ...oars.slice(1),
    place(boat(), BT),
  ],
});
