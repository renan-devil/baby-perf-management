import { PAL, zed } from '../lib.mjs';
import { drops } from '../brave-little-tailor/characters.mjs';
import { CRACK, atticWindow, compose, dot, moss, pea, place } from './characters.mjs';

// Five Peas from a Pod, 3: the last little pea flies up to the attic window and drops into a crack
// in the old wooden sill, where there is a little moss and a little earth. The rain patters down,
// but the pea is snug and cosy, tucked in, and falls asleep.
const W = 'translate(150 246) scale(4.2)';
// the little pea, tucked into the crack (window coordinates)
const R = 4.8;
const [px, py] = [CRACK[0], CRACK[1] - 4.4];
// the house wall around the window: a few old bricks
const bricks = 'M350 96L396 96L396 114L350 114ZM344 132L384 132L384 150L344 150ZM364 114L364 132M352 168L396 168L396 186L352 186Z';
// rain: falling drops and slanting streaks, and a splash on the sill
const rain = drops([
  [120, 46, 1.7], [262, 34, 1.7], [20, 60, 1.6], [378, 60, 1.6], [196, 120, 1.5],
]);
const streaks = 'M20 200l-5 14M384 180l-5 14M168 16l-6 18M214 64l-6 18M70 24l-6 18M378 112l-6 18M290 90l-6 18M112 96l-6 18M380 18l-6 18M30 150l-6 18M150 150l-5 14';
const splash = 'M96 224q-4 -6 -8 -8M102 222q0 -7 2 -10M108 224q4 -6 8 -7';
// a sleepy "z z" above the pea
const zz = `${zed(250, 150, 12)}${zed(270, 126, 9)}`;

export default compose({
  title: 'Snug in the crack',
  seed: 573,
  washes: [
    { c: PAL.grey, o: 0.28, d: 'M8 0L392 0C400 80 396 200 384 250C300 262 100 262 16 250C4 180 0 80 8 0Z M-40 0L-40 196L336 196L336 0Z', rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.45, d: bricks },
  ],
  fine: [bricks, streaks, splash, zz],
  parts: [
    place(atticWindow({ hole: dot(px, py, R) }), W),
    place(pea({ r: R, mood: 'sleep', cut: 4.2 }), `${W} translate(${px} ${py})`),
    place(moss(), W),
    rain,
  ],
});
