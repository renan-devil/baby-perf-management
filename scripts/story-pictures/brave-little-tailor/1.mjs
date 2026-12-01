import { PAL } from '../lib.mjs';
import { breadAndJam, buzz, compose, fly, merge, place, plate, tailor } from './characters.mjs';

// The Brave Little Tailor, 1 (cover): the little tailor sits cross-legged on his work table, a
// jacket in his lap, and swings a cloth at the flies buzzing round his bread and jam.
const T = 'translate(118 254) scale(1.75)';
const table = 'M14 212L392 212L392 230L14 230Z';
const tableLegs = 'M40 230L40 296M366 230L366 296';
// the cloth he swats with, swinging from his raised hand (in his frame)
const cloth = 'M44 -116C54 -124 66 -122 76 -112C70 -104 72 -94 66 -88C60 -96 52 -96 46 -104Z';
const checks = 'M52 -118L60 -98M62 -120L68 -94M46 -110L72 -114M48 -102L70 -104';
const swish = 'M82 -124q10 6 12 18M90 -132q14 10 16 26';
// a jacket in his lap, needle and thread still in it
const jacket = 'M-30 -44C-20 -50 20 -50 30 -44L34 -30C10 -24 -10 -24 -34 -30Z';
const thread = 'M24 -38C34 -36 40 -24 30 -16C24 -10 14 -12 12 -18';
const flies = [
  [258, 146, -1],
  [300, 118, 1],
  [346, 158, 1],
  [240, 92, -1],
  [356, 200, 1],
];

export default compose({
  title: 'The little tailor and the flies',
  seed: 4101,
  washes: [
    { c: PAL.ochre, o: 0.16, d: 'M0 0L400 0L400 212L0 212Z' },
    { c: PAL.terracotta, o: 0.7, d: table },
    { c: PAL.grey, o: 0.35, d: table },
    { c: PAL.terracotta, o: 0.45, d: 'M36 230L44 230L44 296L36 296ZM362 230L370 230L370 296L362 296Z' },
  ],
  lines: [table, tableLegs],
  fine: ['M80 220q30 -3 60 0M240 222q30 3 70 0'],
  once: `<path d="${flies.map(([x, y, s]) => buzz(x, y, 34 * s, 1)).join('')}" stroke-dasharray="0.1 5" stroke-width="2"/>`,
  parts: [
    place(plate(), 'translate(300 209) scale(1.2)'),
    place(breadAndJam(), 'translate(300 197) scale(1.35)'),
    place(
      merge(
        tailor({
          mood: 'fierce',
          tilt: 6,
          belt: false,
          legs: [
            { pts: [[8, -46, 11], [26, -40, 10.5], [16, -31, 9.5], [-6, -29, 9]], dir: -1 },
            { pts: [[-8, -46, 11], [-26, -40, 10.5], [-16, -31, 9.5], [6, -29, 9]], dir: 1 },
          ],
          arms: [
            [[-16, -84, 8], [-24, -66, 7.5], [-16, -50, 7]],
            [[16, -84, 8], [30, -98, 7.5], [44, -112, 7]],
          ],
        }),
        {
          lines: [jacket, cloth],
          fine: [checks, swish, thread],
          washes: [
            { c: PAL.green, o: 0.75, d: jacket },
            { c: PAL.red, o: 0.7, d: cloth },
          ],
          once: ['M-14 -38l2 0M-4 -38l2 0M6 -38l2 0'],
        },
      ),
      T,
    ),
    ...flies.map(([x, y]) => fly(x, y, 2.6)),
  ],
});
