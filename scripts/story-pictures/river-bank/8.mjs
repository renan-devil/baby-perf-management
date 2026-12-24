import { PAL } from '../lib.mjs';
import { at, boat, compose, dot, limb, merge, mole, moleWow, oar, oval, place, ripples } from './characters.mjs';

// The River Bank, 8: "I want to row now!" The Mole grabs the oars, swings them hard and misses the
// water completely: his legs fly up over his head, and SPLASH! he goes head first into the river.
// The little blue boat tips over, the oars fly, and all we see of the Rat, who fell backwards off
// his seat, is his legs waving in the air (oops!).
const BT = 'translate(166 220) rotate(20) scale(1.2)';

// the Rat upside down in the bottom of the boat: his two legs and feet kicking in the air and
// his long tail (the Toad story's Rat, turned over)
const legPts = [
  [-9, -20, 8],
  [-10, -10, 7],
  [-10, -4, 6.5],
];
const legs = [limb(legPts), limb(legPts.map(([x, y, w]) => [-x, y, w]))];
const feet = oval(-13, -1.6, 7, 2.8) + oval(13, -1.6, 7, 2.8);
const tail = limb([
  [-8, -22, 4.2],
  [-22, -16, 3.6],
  [-28, -6, 2.8],
  [-22, 2, 2.2],
]);
const ratLegs = {
  lines: [...legs, tail],
  fine: [feet],
  washes: [
    { c: PAL.grey, o: 0.85, d: legs.map((d) => `${d}Z`).join('') + `${tail}Z` },
    { c: PAL.terracotta, o: 0.32, d: legs.map((d) => `${d}Z`).join('') + `${tail}Z` },
    { c: PAL.rose, o: 0.55, d: feet },
  ],
};
const LT = `${BT} translate(-22 -58) rotate(170) scale(1.4)`;
// kicking marks by his feet
const kick = (() => {
  const a = at(-13, -4, LT);
  const b = at(13, -4, LT);
  return `M${a[0] - 14} ${a[1] - 4}q-4 6 0 12M${a[0] - 20} ${a[1] - 6}q-5 8 0 16M${b[0] + 14} ${b[1] - 8}q4 6 0 12M${b[0] + 20} ${b[1] - 10}q5 8 0 16`;
})();

// the Mole, head first into the water, his legs up over his head, his paws out in front
const MT = 'translate(300 90) rotate(160) scale(1.35)';
const diveArms = [
  [
    [-14, -40, 6],
    [-16, -54, 5.5],
    [-10, -68, 5],
  ],
  [
    [14, -40, 6],
    [16, -54, 5.5],
    [10, -68, 5],
  ],
];
const head = at(0, -51, MT);

// the water, and the great splash where he goes in
const waterTop = 'M0 214C30 212 50 214 66 214M262 210C320 208 360 212 400 208';
const water = 'M0 214C120 210 280 212 400 208L400 300L0 300Z';
const splash = `M${head[0] - 44} 208C${head[0] - 40} 186 ${head[0] - 36} 176 ${head[0] - 30} 170C${head[0] - 28} 184 ${head[0] - 22} 190 ${head[0] - 18} 192C${head[0] - 16} 176 ${head[0] - 10} 166 ${head[0] - 4} 160C${head[0]} 172 ${head[0] + 6} 186 ${head[0] + 12} 190C${head[0] + 18} 176 ${head[0] + 26} 168 ${head[0] + 34} 166C${head[0] + 34} 182 ${head[0] + 38} 196 ${head[0] + 46} 208`;
const drops = [
  [-56, 170],
  [-44, 148],
  [-20, 136],
  [36, 146],
  [50, 168],
].map(([dx, y]) => dot(head[0] + dx, y, 3));
// the two oars flying up into the air
const oars = [oar(120, 120, 70, 60), oar(214, 96, 262, 40)];
const whoosh = 'M54 92l-8 -4M50 104l-10 0M268 72l8 -4M272 84l10 -2';

export default compose({
  title: 'Splash! The Mole falls in the river',
  seed: 9308,
  washes: [
    { c: PAL.sky, o: 0.6, d: water },
    { c: PAL.sky, o: 0.75, d: `${splash}Z` + drops.join('') },
  ],
  lines: [waterTop, splash],
  fine: [
    ...drops,
    kick,
    whoosh,
    ripples([
      [30, 250, 30],
      [130, 276, 30],
      [250, 262, 26],
      [340, 250, 30],
      [360, 284, 24],
    ]),
    `M${head[0] - 70} 220c20 8 120 8 140 0`,
  ],
  parts: [
    ...oars,
    place(merge(mole({ mood: 'happy', arms: diveArms }), moleWow()), MT),
    place(ratLegs, LT),
    place(boat(), BT),
  ],
});
