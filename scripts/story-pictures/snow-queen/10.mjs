import { PAL, rays } from '../lib.mjs';
import { compose, dot, gerda, kai, leaf, place, rose } from './characters.mjs';

// The Snow Queen, 10: spring is back. Home again, high under the roofs, Gerda and Kai sit close
// together under the roses, in full bloom now, warm in the sun, holding hands.
const K = 'translate(160 340) scale(2.3)';
const G = 'translate(242 340) scale(2.3)';

// the sun in the corner
const sun = dot(366, 34, 20);

// the rose box in front of them, and the garland of roses arching overhead
const box = 'M0 262L400 262M0 270L400 270';
const boxFill = 'M0 262L400 262L400 300L0 300Z';
const stems = 'M14 262C4 200 10 130 46 86C80 46 130 30 180 32C220 34 250 44 280 60M386 262C396 210 392 150 370 110';
const roses = [
  [20, 220, 12], [14, 170, 13], [30, 124, 12], [56, 88, 13], [92, 60, 12], [134, 42, 13], [178, 36, 12], [222, 42, 12.5], [262, 56, 12],
  [380, 220, 12], [388, 170, 12.5], [376, 126, 11], [44, 250, 10], [360, 250, 10], [112, 64, 8], [200, 52, 8], [70, 110, 8],
];
const leaves = [
  [34, 200, 20], [8, 150, 230], [46, 140, 10], [70, 70, 260], [110, 40, 290], [156, 28, 300], [198, 24, 330], [244, 34, 340],
  [286, 60, 10], [372, 196, 200], [398, 150, 280], [358, 140, 160], [30, 240, 220], [372, 240, -30],
];

export default compose({
  title: 'Spring is back: Gerda and Kai sit together under the roses',
  seed: 9110,
  washes: [
    { c: PAL.ochre, o: 0.25, d: 'M260 0L400 0L400 140C360 120 320 80 300 40C290 20 280 8 260 0Z' },
    { c: PAL.ochre, o: 0.8, d: sun },
    { c: PAL.ochre, o: 0.6, d: boxFill },
    { c: PAL.terracotta, o: 0.5, d: boxFill },
  ],
  lines: [box],
  fine: [stems, sun, rays(366, 34, 26, 40, 12, 4), 'M20 284l60 0M110 290l70 0M230 284l60 0M320 292l60 0'],
  parts: [
    ...leaves.map(([x, y, a]) => leaf(x, y, a, 15)),
    ...roses.map(([x, y, r], i) => rose(x, y, r, i % 3 === 1 ? PAL.red : PAL.rose)),
    place(
      kai({
        mood: 'shut',
        tilt: 8,
        upper: true,
        arms: [
          [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
          [[13, -60, 7], [18, -50, 6.5], [20, -42, 6]],
        ],
      }),
      K,
    ),
    place(
      gerda({
        mood: 'shut',
        tilt: -8,
        upper: true,
        arms: [
          [[-13, -60, 7], [-18, -50, 6.5], [-16, -42, 6]],
          [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
        ],
      }),
      G,
    ),
  ],
});
