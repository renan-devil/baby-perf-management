import { PAL, hatch, tufts } from '../lib.mjs';
import { baloo, compose, mowgli, nightSky, place, rock } from './characters.mjs';

// Mowgli's Brothers, 6: big sleepy Baloo stands up on his hind legs at the Council Rock, one paw raised,
// and speaks for the man's cub; little Mowgli stands beside him and looks up.
const G = 266;
const ground = `M0 ${G}C90 ${G - 3} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const sky = 'M262 22C290 0 370 0 392 18C408 40 402 92 380 104C350 116 304 110 286 92C262 74 246 40 262 22Z';

const arms = [
  [[-12, -58, 8], [-18, -46, 7], [-20, -34, 6.5]],
  [[12, -58, 8], [22, -50, 7], [26, -38, 6.5]],
];

export default compose({
  title: 'Baloo speaks for the man\u2019s cub',
  seed: 46,
  washes: [{ c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` }],
  lines: [ground],
  fine: [tufts([[30, G], [250, G + 1], [384, G - 1]], 9, 8), hatch(20, 284, 380, 284, 12, 6, 160, 6)],
  parts: [
    nightSky(sky, [340, 50], 18, [[276, 36, 3], [384, 84, 3], [306, 92, 3]]),
    place(rock(90, 40), `translate(286 ${G})`),
    place(baloo(), `translate(140 ${G})`),
    place(mowgli({ arms, mood: 'happy', look: -1.5, lookY: -1.2 }), `translate(262 ${G}) scale(1.1)`),
  ],
});
