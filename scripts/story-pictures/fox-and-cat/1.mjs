import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { cat, compose, fox, place } from './characters.mjs';

// The Fox and the Cat, 1 (cover): at the edge of the wood, the Fox puffs out his chest and boasts
// of his hundred tricks to the little striped Cat, who sits calmly at the foot of a tall tree.
const ground = 'M0 271C80 267 180 273 280 269C330 267 370 270 400 268';
// the tall tree on the right, its crown reaching off the top
const trunk = 'M318 270C322 220 316 140 323 74M352 270C346 220 352 140 347 74M310 271C326 265 344 265 360 271';
const roots = 'M318 262C312 266 306 268 300 270M352 262C358 266 366 268 372 270';
const bark = 'M330 236c3 6 3 12 0 18M338 160c-3 6 -3 12 0 16M334 100c2 4 2 8 0 12';
const branch = 'M323 120C306 112 292 100 284 86M347 104C360 96 372 90 386 88';
const crown =
  'M276 66C258 56 262 28 284 26C290 6 318 -4 336 8C352 -6 384 -4 394 14C410 18 410 50 400 58C404 76 388 88 372 82C360 94 336 94 326 84C310 92 286 86 276 66Z';
// a second, smaller tree further back: the edge of the wood
const farTree = 'M386 268C388 230 386 200 388 170M398 268C396 230 398 200 396 170';
// morning sun
const sun = 'M44 50C44 38 54 30 64 30C75 30 84 39 84 50C84 61 75 70 64 70C53 70 44 61 44 50Z';
// the Fox's boasting: little bursts in front of his raised nose
const boast = 'M232 140l10 -6M236 152l12 0M232 164l10 6';

export default compose({
  title: 'The Fox and the Cat',
  seed: 61,
  washes: [
    { c: PAL.ochre, o: 0.65, d: 'M42 52C40 38 56 28 66 30C80 32 86 44 84 54C82 66 68 72 58 70C48 68 43 60 42 52Z' },
    { c: PAL.green, o: 0.38, d: 'M0 267C80 263 180 269 280 265C330 263 370 266 400 264L400 300L0 300Z' },
    { c: PAL.green, o: 0.3, d: 'M372 270C370 190 380 150 392 140C404 150 404 200 404 270Z' },
    { c: PAL.green, o: 0.66, d: 'M278 64C262 54 266 30 286 30C292 10 318 2 336 12C352 0 382 2 392 18C406 22 404 50 396 58C400 74 386 84 372 78C360 90 338 90 328 80C312 88 288 82 278 64Z' },
    { c: PAL.green, o: 0.35, d: 'M300 66C316 54 350 52 376 60C388 68 380 80 366 80C346 82 312 80 300 66Z' },
    { c: PAL.ochre, o: 0.55, d: 'M320 268C324 220 318 140 325 72L345 72C350 140 344 220 350 268Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M388 268C390 230 388 200 390 172L396 172C396 200 396 230 398 268Z' },
  ],
  lines: [ground, trunk, roots, branch, crown, farTree, sun],
  fine: [
    bark,
    boast,
    rays(64, 50, 28, 40, 11, 4),
    hatch(330, 110, 342, 250, 8, 8, 110, 3),
    'M290 40c3 -5 8 -5 10 0M320 22c3 -5 8 -5 10 0M360 30c3 -5 8 -5 10 0M376 60c3 -5 8 -5 10 0',
    hatch(20, 284, 290, 286, 12, 6, 160, 6),
    tufts([[24, 270], [100, 271], [236, 270], [372, 269]], 9, 8),
  ],
  parts: [place(fox(), 'translate(140 270) scale(1.12)'), place(cat(), 'translate(274 270) scale(1.15)')],
});
