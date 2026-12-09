import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { J_ARMS, J_LEGS, M_HAND, broom, compose, jack, mother, place } from './characters.mjs';

// Lazy Jack, 1 (cover): Lazy Jack lies in the sun on the grass by the cottage door, hands behind his
// head, eyes shut and smiling, while his mother stands in the doorway, cross, shaking her broom at
// him. Jack and his mother are drawn in characters.mjs and placed here.
const M = 'translate(160 268) scale(1.2)';
const J = 'translate(388 246) rotate(-90) scale(1.34)';
// the broom, held near the middle of its handle, pointing up and out
const B = `${M} translate(${M_HAND[0]} ${M_HAND[1]}) rotate(-140) translate(0 -30)`;

// the cottage: a white-washed wall, a thatched roof and an open doorway with the door swung open
const wall = 'M0 84L122 90L122 266M0 266L122 266';
const thatch = 'M0 40C50 40 110 50 158 66C150 76 146 88 140 96C136 90 134 98 132 94C126 98 120 92 112 94C106 88 100 94 92 90C84 94 80 86 70 90C62 84 56 90 46 86C40 90 30 84 20 86C14 82 8 86 0 84Z';
const doorway = 'M26 266L26 124C26 108 38 100 62 100C86 100 98 108 98 124L98 266';
const door = 'M26 124L8 132L8 270L26 266';
export default compose({
  title: 'Lazy Jack',
  seed: 61,
  washes: [
    { c: PAL.green, o: 0.34, d: 'M0 266C60 266 120 266 150 264C240 258 320 258 400 260L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.22, d: 'M0 84L122 90L122 266L0 266Z' },
    { c: PAL.ochre, o: 0.85, d: thatch },
    { c: PAL.terracotta, o: 0.35, d: thatch },
    { c: PAL.slate, o: 0.5, d: 'M26 266L26 124C26 108 38 100 62 100C86 100 98 108 98 124L98 266Z' },
    { c: PAL.terracotta, o: 0.8, d: `${door}Z` },
    { c: PAL.ochre, o: 0.55, d: 'M336 58m-28 0a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z' },
  ],
  lines: [wall, thatch, doorway, door, 'M122 266L130 266'],
  fine: [
    'M14 52l6 30M34 50l4 32M56 52l3 34M80 56l2 32M104 60l0 30M128 64l-2 28M140 72l-3 16',
    'M12 170l2 60M18 166l1 70',
    'M104 140l12 0M2 230l14 0M104 220l12 0',
    rays(336, 58, 35, 52, 12, 5, 8),
    hatch(10, 282, 390, 284, 12, 7, 165, 4),
    tufts([[118, 268], [236, 286], [300, 282], [388, 266], [126, 268]], 9, 5),
    // the broom swishing
    'M268 50c6 6 6 14 2 20M280 38c8 8 9 18 4 26M240 14c4 -6 10 -8 16 -6',
  ],
  parts: [
    place(broom(), B),
    place(mother({ mood: 'cross', tilt: 6 }), M),
    place(jack({ mood: 'lazy', arms: J_ARMS.pillow, legs: J_LEGS.knee, toes: [1, 1] }), J),
  ],
});
