import { PAL, hatch, tufts } from '../lib.mjs';
import { L_ARMS, L_LEGS, at, bowl, bumps, compose, dot, lad, northWind, place } from './characters.mjs';

// The Lad who went to the North Wind, 1 (cover): on a windy hill the Lad clutches his red cap and
// holds out his empty bowl, while the North Wind's puffing face in the sky blows the flour away in a
// white swirl. The characters are drawn in characters.mjs and placed here.
const L = 'translate(236 252) scale(1.25)';
const W = 'translate(88 84) scale(0.95)';
const [hx, hy] = at(40, -84, L); // the Lad's outstretched hand
const B = `translate(${hx + 6} ${hy - 2}) rotate(28) scale(1.2)`;

// the flour, blown up and away from the bowl in a trail of white puffs that swirls off into the sky
const puffAt = [[304, 142, 6], [316, 126, 8], [332, 108, 11], [350, 88, 13], [366, 64, 13], [370, 38, 10], [352, 24, 8], [334, 28, 6]];
const puffs = puffAt.map(([x, y, r], i) => bumps(x, y, r, r * 0.85, 7, 0.28, 20 + i)).join('');
const specks = [
  [326, 142], [342, 126], [384, 86], [384, 60], [344, 66], [328, 90], [362, 116], [388, 36], [330, 52], [314, 108], [376, 130],
].map(([x, y]) => `<path d="${dot(x, y, 1.6)}"/>`).join('');

// the wind: long streaming lines from the North Wind's lips, sweeping over the Lad's head to the bowl
const windLines =
  'M120 96C170 70 230 56 276 68C306 78 314 104 306 134M124 108C156 100 180 100 196 104M114 86C146 56 198 38 248 40C288 42 318 54 332 74M128 118C146 120 160 124 170 130M196 120l12 0';

export default compose({
  title: 'The Lad who went to the North Wind',
  seed: 71,
  washes: [
    { c: PAL.green, o: 0.42, d: 'M0 262C60 256 120 248 180 246C240 244 300 250 340 256C370 260 390 262 400 262L400 300L0 300Z' },
    { c: PAL.sky, o: 0.45, d: 'M300 150C280 120 290 60 320 30C340 10 380 8 394 30C404 60 398 110 380 140C364 166 316 172 300 150Z' },
  ],
  whites: puffs,
  lines: ['M0 262C60 256 120 248 180 246C240 244 300 250 340 256C370 260 390 262 400 262'],
  fine: [
    puffs,
    windLines,
    hatch(20, 274, 170, 272, 12, 6, 160, 3),
    hatch(270, 274, 390, 276, 9, 6, 160, 4),
    tufts([[30, 260], [120, 250], [176, 247], [306, 252], [380, 262]], 10, 5),
  ],
  glints: specks,
  parts: [
    place(northWind(), W),
    place(lad({ mood: 'oh', tilt: -6, arms: L_ARMS.capBowl, legs: L_LEGS.brace }), L),
    place(bowl(), B),
  ],
});
