import { PAL } from '../lib.mjs';
import { at, clayPot, compose, ironPot, oval, place, rings, ripples } from './characters.mjs';

// The Two Pots, 2: "Come close to me!" The big Iron Pot bobs nearer, calling out kindly, while the
// little Clay Pot looks back over her shoulder and paddles away as fast as she can, with splashes
// and speed marks behind her.
const IRON = 'translate(118 222) rotate(9) scale(0.95)';
const CLAY = 'translate(304 230) rotate(10) scale(1.35)';
const [lx, ly] = at(-52, -3, CLAY);
const [rx, ry] = at(52, -3, CLAY);

const farBank = 'M0 126C70 120 130 128 200 122C270 116 340 124 400 118';

// a little splash of drops flying up from (x, y), thrown back to the left
const splash = (x, y, s = 1) =>
  `M${x - 4 * s} ${y - 2 * s}c-4 -6 -10 -10 -16 -10M${x - 2 * s} ${y - 6 * s}c-2 -8 -6 -14 -12 -18M${x + 2 * s} ${y - 6 * s}c0 -6 -2 -12 -4 -16`;
// a worried little drop of sweat by her head
const [sx, sy] = at(-30, -50, CLAY);
const sweat = `M${sx} ${sy}c-3 5 -5 8 -5 11c0 4 6 4 6 0c0 -3 -1 -6 -1 -11Z`;
const drops = (x, y) => [oval(x - 30, y - 14, 2.6, 3.4), oval(x - 26, y - 28, 2.2, 3), oval(x - 14, y - 34, 2, 2.8)].join('');

export default compose({
  title: 'The Iron Pot bobs nearer and the Clay Pot paddles away',
  seed: 4412,
  washes: [
    { c: PAL.green, o: 0.5, d: `${farBank}L400 102C340 108 270 100 200 106C130 112 70 104 0 108Z` },
    { c: PAL.sky, o: 0.42, d: `${farBank}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.3, d: 'M0 256C100 248 300 254 400 246L400 276C300 282 100 276 0 284Z' },
    { c: PAL.slate, o: 0.25, d: oval(118, 226, 84, 9) + oval(304, 234, 64, 7) },
    { c: PAL.sky, o: 0.2, d: 'M290 58C300 38 340 36 350 52C370 48 380 62 368 72C340 78 302 76 290 58Z' },
    { c: PAL.sky, o: 0.7, d: drops(lx, ly) + sweat },
  ],
  lines: [farBank, 'M254 166l-32 0M248 180l-40 0'],
  fine: [
    'M290 58C300 38 340 36 350 52C370 48 380 62 368 72',
    ripples([
      [20, 136, 26], [100, 128, 20], [250, 132, 24], [350, 126, 22], [30, 176, 24], [360, 172, 26], [190, 150, 22],
      [30, 268, 26], [150, 282, 28], [260, 272, 24], [370, 276, 22], [210, 196, 20],
    ]),
    // the Iron Pot's bow wave and the bobbing marks over him
    rings(214, 232, 22),
    // his wake behind him
    'M14 206c6 -3 12 -3 18 0M8 222c8 -3 16 -3 24 0M16 238c6 -3 12 -3 18 0',
    // speed marks behind the Clay Pot, and her splashes
    splash(lx, ly, 1.3), sweat,
    // the stroke of her paddling arm
    `M${lx + 6} ${ly - 22}c-8 0 -16 4 -20 12M${lx + 12} ${ly - 30}c-12 -2 -24 4 -30 14`,
    rings(lx - 4, ly + 6, 20), rings(rx + 4, ry + 6, 18),
    drops(lx, ly),
    'M380 218c-6 -4 -14 -4 -20 0M384 236c-8 -4 -18 -4 -26 0',
  ],
  parts: [place(ironPot({ mood: 'call', look: 1 }), IRON), place(clayPot({ mood: 'oh', look: -1, paddle: true }), CLAY)],
});
