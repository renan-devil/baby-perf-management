import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, dot, fox, place, prince, princess, sparkle } from './characters.mjs';

// The Golden Bird, 7: at midnight the princess walks out of her golden castle and gives the prince her
// hand, while the fox waits in the shadows.
const ground = 'M10 262C100 259 200 263 300 260C340 259 370 261 392 260';
// the golden castle: a wall with a big door, and a tall tower with battlements and a flag
const castle =
  'M282 262L282 150L292 150L292 140L304 140L304 150L316 150L316 140L328 140L328 150L334 150L334 92L342 92L342 82L352 82L352 92L362 92L362 82L372 82L372 92L380 92L380 262Z';
const door = 'M298 262L298 214C298 194 326 194 326 214L326 262Z';
const tower = 'M334 150L334 262M346 120C346 110 360 110 360 120L360 134L346 134Z';
const flag = 'M357 82L357 52M357 54C366 48 372 58 382 54C376 62 368 64 357 66';
const stones = 'M290 170l10 0M300 186l12 0M350 170l10 0M364 196l10 0M344 226l12 0M290 236l8 0';
// the night sky, a loose band of dark blue across the top, behind the castle
const night = 'M14 116C10 80 26 36 70 24C130 10 230 14 290 18C340 22 384 34 388 70C390 80 388 88 384 92L334 92L334 140L282 140L282 120C200 106 100 122 14 116Z';
const moon = 'M94 38C84 48 84 66 96 74C80 76 68 64 70 50C72 38 84 32 94 38Z';
const stars = [[160, 40], [236, 60], [40, 90], [270, 30]];
// the shadows where the fox waits
const shadow = 'M10 262C4 220 20 180 56 172C92 166 116 196 114 230C113 246 110 256 106 262Z';

export default compose({
  title: 'The princess leaves her golden castle at night and gives the prince her hand',
  seed: 4107,
  washes: [
    { c: PAL.slate, o: 0.45, d: night },
    { c: PAL.sky, o: 0.35, d: night },
    { c: PAL.ochre, o: 0.6, d: moon },
    { c: PAL.ochre, o: 0.8, d: castle },
    { c: PAL.slate, o: 0.6, d: door },
    { c: PAL.red, o: 0.8, d: 'M357 54C366 48 372 58 382 54C376 62 368 64 357 66Z' },
    { c: PAL.slate, o: 0.55, d: shadow },
    { c: PAL.green, o: 0.35, d: `${ground}L392 284C300 288 100 288 10 284Z` },
  ],
  whites: stars.map(([x, y]) => dot(x, y, 2)).join(''),
  lines: [ground, castle, door, flag, moon],
  fine: [tower, stones, ...stars.map(([x, y], i) => sparkle(x, y, 4 + (i % 2))), tufts([[130, 262], [250, 261]], 9, 4), hatch(20, 274, 380, 274, 12, 7, 168, 5), sparkle(260, 110, 4)],
  parts: [
    place(fox({ body: 'sit', mood: 'happy', head: [28, -86, 4] }), 'translate(58 262) scale(0.82)'),
    place(
      prince({
        mood: 'peep',
        tilt: 6,
        arms: [
          [[-15, -92, 8.5], [-20, -78, 8], [-22, -64, 7.5], [-22, -58, 7.5]],
          [[15, -92, 8.5], [26, -86, 8], [36, -82, 7.5], [44, -80, 7.5]],
        ],
      }),
      'translate(164 262) scale(1.05)',
    ),
    place(
      princess({
        mood: 'peepL',
        tilt: -6,
        sway: -4,
        arms: [
          [[-13, -94, 7.5], [-24, -86, 7], [-34, -82, 6.5], [-42, -80, 6.5]],
          [[13, -94, 7.5], [19, -80, 7], [21, -66, 6.5], [21, -60, 6.5]],
        ],
      }),
      'translate(252 262) scale(1.05)',
    ),
  ],
});
