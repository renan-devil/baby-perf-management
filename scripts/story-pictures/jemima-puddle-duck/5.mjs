import { PAL, hatch, rays, transformPath, tufts } from '../lib.mjs';
import { DUCKLING_SHAPE, compose, duckling, jemima, place } from './characters.mjs';

// The Tale of Jemima Puddle-Duck, 5: back home on the farm pond, Jemima stands on the bank with her
// bill in the air, proudly watching her four fluffy yellow ducklings swim out in a row.
const bank = 'M0 254C40 250 90 252 130 256';

// The pond, with reeds at its far end
const pond = 'M156 244C164 208 240 194 316 194C362 194 400 200 410 204M156 244C166 270 210 286 266 290C322 294 380 290 410 286';
const reeds = 'M372 198C370 168 372 138 368 108M384 200C384 174 388 148 392 124M360 196C356 178 350 162 342 150';
const reedHeads = 'M366 108C364 98 366 90 370 86C374 90 374 100 370 110ZM390 124C388 114 392 106 396 102C398 108 396 118 392 126Z';

// Four ducklings in a row, each with its ripples (waterline at y)
const DUCKS = [
  [206, 238, 1.6],
  [258, 254, 1.6],
  [308, 238, 1.6],
  [352, 262, 1.6],
];
const T = ([x, y, s]) => `translate(${x} ${y}) scale(${s})`;
const ripples = DUCKS.map(([x, y]) => `M${x - 24} ${y + 3}C${x - 10} ${y + 7} ${x + 12} ${y + 7} ${x + 26} ${y + 3}M${x - 30} ${y + 10}C${x - 20} ${y + 12} ${x - 8} ${y + 12} ${x} ${y + 11}`).join('');
const holes = DUCKS.map((d) => transformPath(DUCKLING_SHAPE, T(d))).join('');

export default compose({
  title: 'Jemima proudly watches her four ducklings swim',
  seed: 95,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 250C40 246 90 248 130 252L150 300L0 300Z' },
    { c: PAL.green, o: 0.3, d: 'M156 220C200 192 330 186 400 192L400 202C340 194 230 196 160 230Z' },
    { c: PAL.sky, o: 0.6, rule: 'evenodd', d: `M156 244C164 208 240 194 316 194C362 194 400 200 410 204L410 286C380 290 322 294 266 290C210 286 166 270 156 244Z${holes}` },
    { c: PAL.slate, o: 0.15, d: 'M200 280C240 288 320 290 400 282L400 288C320 294 240 292 200 284Z' },
    { c: PAL.green, o: 0.7, d: 'M372 198C368 170 370 140 368 112L371 112C374 140 374 170 376 198ZM384 200C384 174 388 148 392 128L394 128C391 150 388 176 387 200ZM360 196C356 178 350 162 342 150C350 158 358 172 363 194Z' },
    { c: PAL.terracotta, o: 0.6, d: reedHeads },
    { c: PAL.ochre, o: 0.55, d: 'M326 40C326 28 346 28 346 40C346 52 326 52 326 40Z' },
  ],
  lines: [bank, pond],
  fine: [
    reeds,
    reedHeads,
    ripples,
    rays(336, 40, 15, 24, 10, 3),
    'M326 40C326 28 346 28 346 40C346 52 326 52 326 40Z',
    'M236 214l14 0M300 208l20 0M196 266l10 0',
    hatch(10, 272, 120, 276, 5, 7, 165, 4),
    tufts([[20, 253], [120, 255], [166, 222], [400, 200]], 9, 6),
  ],
  parts: [
    place(jemima({ pose: 'stand', mood: 'proud', tilt: -14 }), 'translate(84 197) scale(1.45)'),
    ...DUCKS.map((d) => place(duckling(), T(d))),
  ],
});
