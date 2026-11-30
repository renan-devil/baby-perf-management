import { PAL, rays, transformPath } from '../lib.mjs';
import { compose, mariner, oval, place, whale } from './characters.mjs';

// How the Whale Got His Throat, 3: inside the Whale's warm, dark tummy the Mariner stumps and jumps and
// prances and dances, and the Whale leaps right out of the sea with the hiccups. Hic! Hic!
const W = 'translate(206 150) rotate(22) scale(0.8)';
const TUMMY = oval(14, 6, 40, 38); // a peep into his tummy, in the whale's own coordinates
const sea = 'M0 238C30 232 60 242 90 236C130 228 170 244 210 236C250 228 290 244 330 236C356 231 380 238 400 234';
// the splash he made jumping out, and the drops falling back
const splash =
  'M326 236C322 224 316 216 306 212M340 234C340 222 344 214 350 208M354 236C360 226 370 220 382 220M316 238C308 230 298 228 288 228';
const drops = 'M300 202c-3 3 -2 7 2 6M364 200c3 3 2 7 -2 6M386 208c2 3 0 6 -3 5M282 216c-3 2 -3 6 1 6';

export default compose({
  title: 'The Whale with the hiccups',
  seed: 143,
  washes: [
    { c: PAL.sky, o: 0.55, d: `${sea}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.3, d: 'M0 268C80 262 160 272 240 266C300 262 360 270 400 266L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.3, d: transformPath(TUMMY, W) },
    { c: PAL.sky, o: 0.45, d: 'M292 236C298 222 312 210 326 206C336 202 352 202 366 210C378 216 388 224 392 236Z' },
  ],
  lines: [sea, rays(58, 104, 8, 20, 9, 3), rays(40, 152, 6, 14, 7, 5, 20), rays(86, 58, 5, 12, 7, 7, 10)],
  fine: [
    splash,
    drops,
    // hic! hic! bursts by his mouth
    'M30 262q12 -6 24 0M120 276q14 -7 28 0M330 270q12 -6 24 0M90 250q10 -5 20 0',
  ],
  once:
    `<path stroke-dasharray="1 7" d="${transformPath(TUMMY, W)}"/>`,
  parts: [
    place(whale({ mouth: 'closed', eye: 'squeeze', grooves: false, cut: TUMMY }), W),
    place(place(mariner({ pose: 'dance' }), 'translate(14 38) scale(0.47)'), W),
  ],
});
