import { PAL, hatch, tufts } from '../lib.mjs';
import { M_LEGS, at, compose, handOf, mowgli, nightSky, oval, place, rock, wolf } from './characters.mjs';

// Mowgli's Brothers, 5: at the Council Rock under the full moon, Akela the old grey Lone Wolf lies on
// his rock and leads the Pack, while little Mowgli sits below and plays with pebbles.
const G = 264;
const ground = `M0 ${G}C90 ${G - 3} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const sky = 'M214 30C234 2 330 -6 380 10C410 24 406 120 380 140C340 160 280 150 250 126C222 106 200 60 214 30Z';

// Mowgli: one hand holds up a pebble to look at it, the other picks one from the little pile
const arms = [
  [[-12, -58, 8], [-24, -38, 7], [-30, -14, 6.5]],
  [[12, -58, 8], [24, -62, 7], [26, -76, 6.5]],
];
const MT = `translate(318 ${G}) scale(1.1)`;
const pebbles = [
  [272, G - 3, 5, 3.5],
  [284, G - 1, 4, 3],
  [262, G - 1, 4, 3],
  [278, G - 7, 3.5, 2.6],
  [352, G - 2, 4, 3],
];
const pebbleD = pebbles.map(([x, y, rx, ry]) => oval(x, y, rx, ry)).join('');
const [hx, hy] = at(...handOf(arms[1]), MT);
const held = oval(hx + 1, hy - 7, 4.5, 3.4);
const sparkle = `M${hx - 7} ${hy - 12}l-4 -4M${hx + 3} ${hy - 16}l1 -5M${hx + 10} ${hy - 9}l5 -1`;

export default compose({
  title: 'Akela on the Council Rock',
  seed: 45,
  washes: [
    { c: PAL.green, o: 0.36, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.6, d: `${pebbleD}${held}` },
  ],
  lines: [ground],
  fine: [pebbleD, held, tufts([[14, G], [262, G + 1], [390, G - 1]], 9, 7), hatch(20, 284, 380, 284, 12, 6, 160, 2), sparkle],
  parts: [
    nightSky(sky, [318, 66], 30, [[240, 40, 3], [372, 122, 3], [268, 112, 3], [392, 34, 3]]),
    place(rock(236, 82), `translate(14 ${G})`),
    place(wolf({ who: 'akela', pose: 'lie', mood: 'calm', look: 1 }), `translate(150 ${G - 78}) scale(0.92)`),
    place(mowgli({ legs: M_LEGS.sit, arms, mood: 'happy', look: 1.5, lookY: -1 }), MT),
  ],
});
