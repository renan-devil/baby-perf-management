import { PAL, hatch } from '../lib.mjs';
import { bagheera, compose, leaves, mowgli, place } from './characters.mjs';

// Mowgli's Brothers, 7: Mowgli, a bit bigger now, rides on Bagheera's sleek black back along a high
// branch, high up in the trees.
const trunk = 'M8 -4C14 80 12 200 4 304M46 -4C40 70 40 150 48 196C52 240 54 270 58 304';
const branch = 'M44 200C120 196 240 196 330 194C360 193 386 192 404 190M48 236C130 232 240 230 330 226C362 224 386 222 404 220';
const branchFill = 'M44 200C120 196 240 196 330 194C360 193 386 192 404 190L404 220C386 222 362 224 330 226C240 230 130 232 48 236Z';
const bark = 'M90 212c8 2 16 2 22 0M180 214c10 2 18 1 24 -1M270 210c8 2 14 2 20 0M24 60c3 6 3 12 0 18M30 150c-3 6-3 12 0 16M20 250c2 4 2 8 0 12';
const twig = 'M300 228C306 244 316 252 330 256M150 233C146 246 138 254 128 258';

// Mowgli sits astride Bagheera's back, one hand on his shoulders, the other arm waving
const arms = [
  [[-12, -58, 8], [-22, -48, 7], [-26, -34, 6.5]],
  [[12, -58, 8], [24, -70, 7], [30, -86, 6.5]],
];
// only his near leg shows: the thigh along Bagheera's side, the foot hanging down
const legs = [[[2, -28, 10], [16, -24, 9], [17, -8, 8]]];
const PT = 'translate(196 200)';

export default compose({
  title: 'Mowgli rides on Bagheera\u2019s back',
  seed: 47,
  washes: [
    { c: PAL.ochre, o: 0.55, d: 'M8 -4C14 80 12 200 4 304L58 304C54 270 52 240 48 196C40 150 40 70 46 -4Z' },
    { c: PAL.terracotta, o: 0.35, d: branchFill },
    { c: PAL.ochre, o: 0.5, d: branchFill },
    { c: PAL.green, o: 0.5, d: 'M-10 -10L180 -10C190 20 170 50 130 52C100 70 50 70 20 60C0 64 -10 50 -10 40Z' },
    { c: PAL.green, o: 0.45, d: 'M300 -10L410 -10L410 90C380 100 340 90 320 70C296 60 286 20 300 -10Z' },
    { c: PAL.sky, o: 0.2, d: 'M190 20C230 4 290 6 300 30C304 60 270 70 240 66C206 70 180 50 190 20Z' },
  ],
  lines: [trunk, branch],
  fine: [bark, twig, hatch(60, 222, 390, 210, 10, 6, 80, 3), 'M70 30c4 -4 8 -4 10 0M120 20c4 -4 8 -4 10 0M340 40c4 -4 8 -4 10 0M380 60c4 -4 8 -4 10 0'],
  parts: [
    place(leaves([20, 50, 80, 110], 30), 'translate(330 256)'),
    place(leaves([60, 100, 130, 160], 28), 'translate(128 258)'),
    place(leaves([80, 110, 140, 170], 34), 'translate(300 4)'),
    place(bagheera({ rider: true, look: -1.5 }), PT),
    place(mowgli({ arms, legs, mood: 'joy' }), 'translate(186 162) scale(1.3)'),
  ],
});
