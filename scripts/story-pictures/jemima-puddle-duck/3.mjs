import { PAL, hatch } from '../lib.mjs';
import { compose, egg, feather, fox, jemima, place } from './characters.mjs';

// The Tale of Jemima Puddle-Duck, 3: inside the tumbledown shed, full of feathers, Jemima sits on
// her nest in a beam of light from a hole in the roof, while the gentleman with sandy whiskers,
// perched on an upturned crate, counts her eggs and licks his lips.

// The plank walls and the sloping roof beam, with a broken board where the light comes in
const roof = 'M0 40L120 22M172 16L400 0';
const planks = [34, 222, 380].map((x) => `M${x} ${x < 200 ? 36 - x * 0.12 : 24 - x * 0.06}L${x + (x % 3) - 1} 252`).join('');
const brokenBoard = 'M120 22L132 44L146 30L158 48L172 16';
const nails = 'M44 60l2 0M232 50l2 0M370 44l2 0';

// The light from the hole in the roof, falling on the nest (left as bare paper in the wall wash)
const beam = 'M128 40L160 34C190 110 230 190 252 262L52 262C80 190 108 110 128 40Z';

// The nest of straw under Jemima, and the eggs peeping out in front
const nest = 'M60 246C56 232 76 224 122 224C170 224 192 232 188 246C184 258 150 262 122 262C92 262 64 258 60 246Z';
const straw = 'M64 244l12 -6M78 254l14 -4M96 258l10 -8M140 258l12 -6M160 254l14 -8M176 246l10 -6M70 236l-8 -4M182 236l8 -5M120 260l4 -8';
const EGGS = [
  [92, 240, 1, -20],
  [110, 244, 1, 8],
  [130, 244, 1, -6],
  [149, 241, 1, 18],
  [166, 237, 0.9, 30],
];
const eggs = EGGS.map(([x, y, s, a]) => egg(x, y, s, a)).join('');

// The upturned crate the gentleman perches on
const crate = 'M284 214L338 214L340 252L282 252ZM284 214L290 208L344 208L338 214M344 208L346 246L340 252';
const crateBoards = 'M288 228L338 228M289 240L339 240M342 222l2 0';

// Feathers drifting everywhere
const FEATHERS = [
  [40, 90, -20],
  [96, 70, 30],
  [210, 60, -10],
  [320, 60, 20],
  [370, 120, -30],
  [26, 190, 10],
  [214, 150, 40],
  [24, 262, 0],
  [214, 262, -10],
  [376, 270, 15],
  [262, 276, 5],
  [40, 282, -8],
];
const feathers = FEATHERS.map(([x, y, a]) => feather(x, y, a, 1.2)).join('');

export default compose({
  title: 'The gentleman counts Jemima’s eggs in the shed full of feathers',
  seed: 93,
  washes: [
    { c: PAL.ochre, o: 0.42, rule: 'evenodd', d: 'M0 40L120 22L172 16L400 0L400 252L0 252Z' + beam },
    { c: PAL.terracotta, o: 0.22, rule: 'evenodd', d: 'M0 40L30 36L30 252L0 252ZM368 2L400 0L400 252L368 252Z' },
    { c: PAL.grey, o: 0.3, d: 'M0 252L400 252L400 290C300 296 100 296 0 290Z' },
    { c: PAL.ochre, o: 0.75, d: nest },
    { c: PAL.terracotta, o: 0.4, d: 'M284 214L338 214L340 252L282 252ZM284 214L290 208L344 208L338 214ZM344 208L346 246L340 252L338 214Z' },
    { c: PAL.grey, o: 0.25, d: feathers },
    { c: PAL.sky, o: 0.35, d: 'M134 40L146 30L158 48L164 26L132 32Z' },
  ],
  whites: eggs,
  lines: [roof, planks, brokenBoard, nest, crate],
  fine: [nails, straw, eggs, crateBoards, feathers, hatch(10, 272, 390, 274, 10, 6, 165, 4)],
  parts: [
    place(jemima({ pose: 'sit', mood: 'happy', tilt: 6 }), 'translate(118 206) scale(1.2)'),
    place(fox({ arms: 'count', mood: 'lick', head: 'rotate(-14)' }), 'translate(300 212) scale(1.12)'),
  ],
});
