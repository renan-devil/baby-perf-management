import { PAL, tufts } from '../lib.mjs';
import { compose, fox, place, prince } from './characters.mjs';

// The Golden Bird, 4: the prince sits on the fox's long bushy tail, and they whizz over the hills, so
// fast that his hair streams in the wind. Whoosh!
const hills = 'M0 232C50 210 100 206 150 222C200 238 240 226 280 210C320 196 370 200 400 214';
const near = 'M0 270C70 256 140 254 210 266C270 276 330 262 400 258';
const FOX = 'translate(272 206) scale(1.45)';
const tail = [[-28, -42, 15], [-50, -47, 25], [-76, -50, 29], [-100, -48, 25], [-120, -44, 9]];
// whoosh: speed lines behind them, and the wind in the prince's hair
const speed = 'M60 140L18 140M70 162L30 164M62 118L30 116M120 196L76 198M150 210L110 214';
const wind = 'M150 56q-10 -4 -20 -2M148 66q-12 -2 -22 2M152 46q-8 -6 -18 -6';

export default compose({
  title: 'The prince rides on the fox’s tail over the hills',
  seed: 4104,
  washes: [
    { c: PAL.green, o: 0.32, d: `${hills}L400 300L0 300Z` },
    { c: PAL.green, o: 0.4, d: `${near}L400 300L0 300Z` },
  ],
  lines: [hills, near],
  fine: [speed, wind, tufts([[30, 264], [200, 265], [360, 260]], 9, 3), 'M90 226l6 -3M330 216l6 -2'],
  parts: [
    place(
      fox({
        mood: 'happy',
        tail,
        head: [48, -62, 8],
        legs: [
          [[-18, -34, 10], [-34, -24, 7.5], [-52, -20, 7]],
          [[-10, -32, 9], [-24, -18, 7], [-40, -10, 7]],
          [[14, -34, 9], [30, -28, 7.5], [46, -26, 7]],
          [[24, -36, 9], [40, -34, 7.5], [56, -32, 7]],
        ],
      }),
      FOX,
    ),
    place(
      prince({
        mood: 'shut',
        tilt: -6,
        legs: [
          [[-9, -54, 11], [-16, -36, 10], [-18, -10, 9]],
          [[9, -54, 11], [16, -36, 10], [18, -10, 9]],
        ],
        arms: [
          [[-15, -92, 8.5], [-28, -100, 8], [-36, -114, 7.5], [-40, -126, 7.5]],
          [[15, -92, 8.5], [22, -76, 8], [24, -60, 7.5], [24, -54, 7.5]],
        ],
      }),
      'translate(170 160) scale(0.85)',
    ),
  ],
});
