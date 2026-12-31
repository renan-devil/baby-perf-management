import { PAL } from '../lib.mjs';
import { KING_ARMS, KING_HAND, at, compose, feather, king, place } from './characters.mjs';

// The Three Feathers, 1 (cover): on the castle steps, the old King blows three white feathers into
// the wind, fffff! One flies away to the east (left), one to the west (right), and the third floats
// straight down beside the steps.
const KING = 'translate(196 246) scale(1.3)';
const [hx, hy] = at(KING_HAND.blow[0], KING_HAND.blow[1], KING);

// the castle: the corner of a stone tower with battlements on the left, and three wide steps
const tower = 'M0 246L0 108L12 108L12 96L30 96L30 108L48 108L48 96L66 96L66 108L78 108L78 246';
const towerFill = 'M0 246L0 108L12 108L12 96L30 96L30 108L48 108L48 96L66 96L66 108L78 108L78 246Z';
const window = 'M30 170L30 150C30 138 48 138 48 150L48 170Z';
const stones = 'M0 130l16 0M60 140l18 0M0 200l22 0M56 214l22 0M20 230l0 16M40 120l0 14';
const steps = 'M96 246L330 246M80 266L346 266M64 286L362 286M96 246L80 266M330 246L346 266M80 266L64 286M346 266L362 286';

// where the feathers go: up and away to the left, up and away to the right, and gently down
const F_EAST = [100, 52];
const F_WEST = [346, 50];
const F_DOWN = [362, 220];
const trails = [
  `M${hx - 8} ${hy - 12}C${hx - 40} ${hy - 70} 170 30 ${F_EAST[0] + 26} ${F_EAST[1] + 4}`,
  `M${hx + 8} ${hy - 8}C${hx + 30} ${hy - 50} 300 40 ${F_WEST[0] - 26} ${F_WEST[1] + 4}`,
  `M${hx + 12} ${hy + 2}C${hx + 60} ${hy + 6} 316 130 346 146C374 162 340 176 ${F_DOWN[0] - 4} ${F_DOWN[1] - 30}`,
];

export default compose({
  title: 'The old King blows three white feathers into the wind',
  seed: 3101,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M120 40C130 14 190 8 220 22C250 6 310 12 316 40C340 50 330 80 300 84C260 92 160 92 130 80C104 74 108 50 120 40Z' },
    { c: PAL.grey, o: 0.6, d: towerFill },
    { c: PAL.slate, o: 0.7, d: window },
    { c: PAL.grey, o: 0.5, d: 'M96 246L330 246L346 266L362 286L64 286L80 266Z' },
    { c: PAL.green, o: 0.45, d: 'M78 240C86 242 92 244 96 246L64 286L78 288ZM400 238C370 236 340 240 330 246L362 286L400 290Z' },
  ],
  lines: [tower, window, steps],
  fine: [stones, 'M380 250q-2 -8 0 -12M368 252q-3 -8 -6 -10M392 256q2 -6 0 -10'],
  // fffff! puffs of wind from the King, and the dotted paths of the three feathers
  once: `<path d="${trails.join('')}" stroke-dasharray="2 7"/><path d="M208 104q6 -3 12 -1M209 111q7 0 12 3"/>`,
  parts: [
    place(king({ mood: 'whistle', arms: KING_ARMS.blow }), KING),
    place(feather(), `translate(${F_EAST[0]} ${F_EAST[1]}) rotate(-70) scale(1.45)`),
    place(feather(), `translate(${F_WEST[0]} ${F_WEST[1]}) rotate(64) scale(1.45)`),
    place(feather(), `translate(${F_DOWN[0]} ${F_DOWN[1]}) rotate(18) scale(1.45)`),
    // a breath of wind round each feather
    { fine: ['M126 40q10 -6 20 -2M122 70q12 4 22 0M322 34q-10 -6 -20 -2M326 70q-12 4 -22 0'] },
  ],
});
