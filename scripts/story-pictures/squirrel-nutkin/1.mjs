import { PAL, hatch, transformPath } from '../lib.mjs';
import { S_HULL_SAIL, compose, place, raft, squirrel } from './characters.mjs';

// The Tale of Squirrel Nutkin, 1 (cover): the little red squirrels sail across the lake to the owl's
// island on rafts of twigs, holding up their bushy tails like sails. Nutkin is the big one in front.
const NUT = 'translate(170 246) scale(1.2)';
const COUSIN1 = 'translate(300 176) scale(0.6)';
const COUSIN2 = 'translate(64 196) scale(0.55)';

// the squirrels keep the lake's wash off them (the lake is cut around each one)
const hulls = [NUT, COUSIN1, COUSIN2].map((t) => transformPath(S_HULL_SAIL, t)).join('');

// the lake seen from above, with the owl's island and its old oak on the far side
const lake = 'M0 90C80 86 160 90 240 88C300 87 350 90 400 90L400 262C380 282 340 292 280 294C200 298 120 296 60 292C28 290 8 280 0 266Z';
const shore = 'M0 90C60 86 120 90 180 88C220 87 250 90 270 90';
const island = 'M272 92C286 76 314 68 344 70C364 72 382 80 396 92';
const islandTrunk = 'M326 72C327 62 326 54 328 46M336 71C335 62 336 54 334 46';
const islandCrown = 'M308 48C298 40 304 24 318 24C322 14 342 12 348 22C362 20 368 36 358 46C352 54 320 56 308 48Z';
const ripples =
  'M20 234c8 -3 16 -3 24 0M96 268c8 -3 16 -3 24 0M250 268c8 -3 16 -3 24 0M300 226c8 -3 16 -3 24 0M352 252c8 -3 16 -3 24 0M30 276c8 -3 16 -3 24 0M210 112c6 -2 12 -2 18 0M120 104c6 -2 12 -2 18 0M30 124c6 -2 12 -2 18 0M370 130c6 -2 12 -2 18 0';
const wake = 'M110 252c-10 2-18 0-26 -4M114 260c-12 4-24 4-36 0M250 190c-6 1-12 0-16 -3M36 206c-6 1-10 0-14 -3';
const wind = 'M16 32C40 26 64 28 84 36M24 50C44 46 60 48 74 54M112 24C128 20 142 22 152 26';

export default compose({
  title: 'Sailing to Owl Island',
  seed: 61,
  washes: [
    { c: PAL.sky, o: 0.45, d: lake + hulls, rule: 'evenodd' },
    { c: PAL.sky, o: 0.28, d: 'M0 200C100 196 300 198 400 202L400 262C380 282 340 292 280 294C200 298 120 296 60 292C28 290 8 280 0 266Z' + hulls, rule: 'evenodd' },
    { c: PAL.green, o: 0.5, d: `${island}Z` },
    { c: PAL.green, o: 0.65, d: islandCrown },
    { c: PAL.ochre, o: 0.55, d: 'M326 72C327 62 326 54 328 46L334 46C336 54 335 62 336 71Z' },
    { c: PAL.green, o: 0.3, d: 'M0 90C60 86 120 90 180 88C220 87 250 90 270 90L270 80C200 74 80 76 0 80Z' },
  ],
  lines: [shore, island, islandTrunk, islandCrown],
  fine: [ripples, wake, wind, hatch(298, 36, 346, 44, 5, 7, 120, 4)],
  parts: [
    place(raft(), `${COUSIN2} translate(0 2)`),
    place(squirrel({ mood: 'happy', arms: 'sail', tail: 'sail', tint: 0.62, seed: 8 }), COUSIN2),
    place(raft(), `${COUSIN1} translate(0 2)`),
    place(squirrel({ mood: 'happy', arms: 'sail', tail: 'sail', tint: 0.62, seed: 9 }), COUSIN1),
    place(raft(), `${NUT} translate(0 2)`),
    place(squirrel({ mood: 'happy', arms: 'sail', tail: 'sail', seed: 5 }), NUT),
  ],
});
