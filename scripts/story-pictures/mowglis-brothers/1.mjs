import { PAL, hatch, tufts } from '../lib.mjs';
import { M_LEGS, caveArch, compose, mowgli, nightSky, place, wolf } from './characters.mjs';

// Mowgli's Brothers, 1 (cover): little Mowgli sits between Mother Wolf and Father Wolf at the mouth of
// their cave, under the moon.
const G = 262; // the ground line
const ground = `M0 ${G}C90 ${G - 3} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const sky = 'M296 -4L404 -4L404 150C392 110 370 76 336 50C320 36 304 26 296 -4Z';

// Mowgli sits with his hands on his knees
const arms = [
  [[-12, -58, 8], [-20, -44, 7], [-22, -30, 6.5]],
  [[12, -58, 8], [20, -44, 7], [22, -30, 6.5]],
];

export default compose({
  title: 'Mowgli and his wolf family',
  seed: 41,
  washes: [
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.25, d: `M60 ${G + 2}C140 ${G + 6} 260 ${G + 6} 340 ${G + 1}L340 ${G + 16}C260 ${G + 22} 140 ${G + 22} 60 ${G + 16}Z` },
  ],
  lines: [ground],
  fine: [
    tufts([[20, G], [150, G + 1], [250, G + 1], [384, G - 1]], 9, 5),
    hatch(20, 282, 380, 282, 12, 6, 160, 4),
  ],
  parts: [
    caveArch(),
    nightSky(sky, [368, 38], 17, [[330, 14, 3], [388, 92, 3]]),
    place(wolf({ who: 'mother', pose: 'sit', mood: 'smile', head: 'rotate(8)' }), `translate(92 ${G}) scale(0.9)`),
    place(wolf({ who: 'father', pose: 'sit', mood: 'calm', head: 'rotate(4)' }), `translate(306 ${G}) scale(-0.95 0.95)`),
    place(mowgli({ legs: M_LEGS.sit, arms, mood: "happy" }), `translate(200 ${G + 2}) scale(1.15)`),
  ],
});
