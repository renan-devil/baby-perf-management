import { PAL, hatch, tufts } from '../lib.mjs';
import { cat, compose, fox, place } from './characters.mjs';

// The Fox and the Cat, 2: the Cat sits safe on a high branch of the tall tree, while down below
// the Fox spins round and round, not knowing which of his hundred tricks to use.
const ground = 'M0 271C80 267 180 273 280 269C330 267 370 270 400 268';
// the same tall tree as on the cover, now with a long branch for the Cat
const trunk = 'M318 270C322 220 316 140 323 74M352 270C346 220 352 140 347 74M310 271C326 265 344 265 360 271';
const roots = 'M318 262C312 266 306 268 300 270M352 262C358 266 366 268 372 270';
const bark = 'M330 236c3 6 3 12 0 18M338 190c-3 6 -3 12 0 16M334 100c2 4 2 8 0 12';
const crown =
  'M276 66C258 56 262 28 284 26C290 6 318 -4 336 8C352 -6 384 -4 394 14C410 18 410 50 400 58C404 76 388 88 372 82C360 94 336 94 326 84C310 92 286 86 276 66Z';
const branch = 'M320 132C290 134 240 138 196 142M320 146C290 147 240 149 196 150M196 142C186 143 178 145 170 148M196 150C186 150 178 149 170 148';
const twigs = 'M214 141C208 130 204 124 196 120M300 133C306 122 314 118 322 116M347 104C360 96 372 90 386 88';
const leaves = 'M196 120C188 112 192 104 200 104C202 112 200 116 196 120ZM322 116C324 106 334 104 338 110C332 114 328 116 322 116Z';
const farTree = 'M386 268C388 230 386 200 388 170M398 268C396 230 398 200 396 170';
// the Fox spinning: a round track at his feet, curved motion lines on each side, puffs of dust
const swirl =
  'M70 255C40 258 30 270 50 280C80 292 160 292 196 282C214 276 214 264 196 258M196 282l-9 -3M196 282l-6 7' +
  'M30 150C20 164 20 186 30 200M18 158C10 170 10 182 18 194M226 210C236 222 236 240 226 252M238 214C246 226 246 238 238 248';
const puffs = 'M34 262C28 262 26 254 32 252C34 246 42 246 44 252M206 262C212 262 216 254 210 251C208 246 200 246 198 252';
// three curly question-like marks over his head: which way? which trick?
const curl = (x, y, s) =>
  `M${x} ${y}c${0} ${-6 * s} ${10 * s} ${-7 * s} ${10 * s} ${-1 * s}c${0} ${4 * s} ${-5 * s} ${4 * s} ${-5 * s} ${9 * s}M${x + 5 * s} ${y + 13 * s}l0 0.5`;
const curls = curl(56, 96, 1.4) + curl(94, 76, 1.1) + curl(130, 92, 1.25);

export default compose({
  title: 'Which way shall I go?',
  seed: 62,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 267C80 263 180 269 280 265C330 263 370 266 400 264L400 300L0 300Z' },
    { c: PAL.green, o: 0.3, d: 'M372 270C370 190 380 150 392 140C404 150 404 200 404 270Z' },
    { c: PAL.green, o: 0.66, d: 'M278 64C262 54 266 30 286 30C292 10 318 2 336 12C352 0 382 2 392 18C406 22 404 50 396 58C400 74 386 84 372 78C360 90 338 90 328 80C312 88 288 82 278 64Z' },
    { c: PAL.green, o: 0.35, d: 'M300 66C316 54 350 52 376 60C388 68 380 80 366 80C346 82 312 80 300 66Z' },
    { c: PAL.ochre, o: 0.55, d: 'M320 268C324 220 318 140 325 72L345 72C350 140 344 220 350 268Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M388 268C390 230 388 200 390 172L396 172C396 200 396 230 398 268Z' },
    { c: PAL.terracotta, o: 0.45, d: 'M320 133C290 135 240 139 196 143C186 144 178 146 170 148C178 149 186 150 196 150C240 149 290 147 320 145Z' },
    { c: PAL.green, o: 0.75, d: leaves },
  ],
  lines: [ground, trunk, roots, crown, branch, twigs, farTree],
  fine: [
    bark,
    leaves,
    swirl,
    puffs,
    curls,
    hatch(330, 160, 342, 250, 6, 8, 110, 3),
    'M290 40c3 -5 8 -5 10 0M320 22c3 -5 8 -5 10 0M360 30c3 -5 8 -5 10 0M376 60c3 -5 8 -5 10 0',
    hatch(230, 284, 290, 286, 3, 6, 160, 6),
    tufts([[24, 270], [236, 270], [290, 270], [372, 269]], 9, 8),
  ],
  parts: [place(cat(), 'translate(244 142) scale(1.05)'), place(fox({ worried: true }), 'translate(120 268) rotate(5) scale(-1 1)')],
});
