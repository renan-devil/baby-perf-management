import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, leaves, mowgli, nightSky, place, wolf } from './characters.mjs';

// Mowgli's Brothers, 3: a little brown baby, just old enough to walk, holds on to a low branch and
// laughs up at Father Wolf, who has stopped in the middle of his spring.
const G = 262;
const ground = `M0 ${G}C90 ${G - 2} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const sky = 'M150 22C200 2 300 4 340 20C370 34 372 70 344 84C300 98 220 96 170 84C130 74 120 36 150 22Z';

// the tree on the left and its low branch, reaching over to the baby's hands
const trunk = 'M14 262C20 210 18 150 26 60M58 262C50 214 52 170 56 130C60 110 62 90 60 60';
const branch = 'M56 144C66 146 78 150 90 156C96 158 97 165 90 165C80 165 68 162 58 162';
const twigs = 'M74 149C78 139 84 133 92 129';
const bark = 'M30 220c3 6 3 12 0 18M44 180c-3 6-3 12 0 16M36 110c2 4 2 8 0 12';

// the baby (feet at 0,0), both arms up holding the branch
const arms = [
  [[-11, -45, 7], [-20, -54, 6.5], [-28, -66, 6]],
  [[11, -45, 7], [22, -56, 6.5], [28, -72, 6]],
];
const legs = [
  [[-6, -18, 9.5], [-8, -9, 8.5], [-9, -3, 8]],
  [[6, -18, 9.5], [9, -9, 8.5], [10, -3, 8]],
];
const BT = `translate(132 ${G}) scale(1.45)`;

export default compose({
  title: 'The baby laughs up at Father Wolf',
  seed: 43,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.55, d: 'M16 262C22 210 20 150 28 60L58 60C60 90 58 110 54 130C50 170 48 214 56 262Z' },
    { c: PAL.terracotta, o: 0.4, d: `${branch}Z` },
    { c: PAL.ochre, o: 0.5, d: `${branch}Z` },
    { c: PAL.green, o: 0.6, d: 'M-4 70C-10 40 10 10 40 14C70 0 110 20 100 50C96 70 60 76 40 72C20 82 0 84 -4 70Z' },
  ],
  lines: [ground, trunk, branch],
  fine: [twigs, bark, tufts([[90, G], [230, G + 1], [380, G - 1]], 9, 4), hatch(20, 282, 380, 282, 12, 6, 160, 3), 'M10 60C30 52 50 60 62 56M20 40c4 -4 8 -4 10 0M60 30c4 -4 8 -4 10 0'],
  parts: [
    nightSky(sky, [318, 46], 16, [[180, 36, 3], [240, 22, 3], [262, 70, 3]]),
    place(leaves([-110, -75, -45], 24), `translate(92 130)`),
    place(leaves([-160, -120, -60, -20], 38), `translate(380 ${G})`),
    place(leaves([-170, -140, -110, -30], 30), `translate(16 ${G})`),
    place(mowgli({ baby: true, arms, legs, mood: 'laugh', tilt: 12 }), BT),
    place(wolf({ who: 'father', pose: 'crouch', mood: 'wow', head: 'rotate(14)', tail: 'down' }), `translate(312 ${G}) scale(-0.92 0.92)`),
  ],
});
