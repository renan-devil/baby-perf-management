import { PAL, hatch, rays } from '../lib.mjs';
import { christmasTree, compose, marie, nutcracker, place, present } from './characters.mjs';

// The Nutcracker, 1 (cover): Marie, in her nightdress, hugs the little wooden Nutcracker in front of
// the glittering Christmas tree.
const floor = 'M0 262C90 259 190 263 280 260C330 259 370 261 400 260';

export default compose({
  title: 'Marie hugs the Nutcracker in front of the Christmas tree',
  seed: 8101,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.2, d: 'M0 278C120 274 260 280 400 276L400 300L0 300Z' },
  ],
  lines: [floor],
  fine: [
    hatch(10, 284, 380, 286, 12, 7, 165, 4),
    rays(36, 44, 4, 9, 8, 3),
    rays(212, 34, 3, 8, 8, 5),
    rays(372, 64, 3, 8, 8, 7),
    'M346 28l0 8M342 32l8 0M232 96l0 6M229 99l6 0',
  ],
  parts: [
    place(christmasTree(), 'translate(106 262)'),
    place(present(36, 26, PAL.red, PAL.ochre), 'translate(46 266)'),
    place(present(28, 20, PAL.sky, PAL.red), 'translate(176 266)'),
    place(present(22, 32, PAL.green, PAL.rose), 'translate(150 266)'),
    place(nutcracker({ mood: 'happy' }), 'translate(299 243) scale(0.78)'),
    place(
      marie({
        mood: 'shut',
        tilt: 8,
        white: false,
        folds: false,
        arms: [
          [[-13, -60, 7], [-15, -42, 6.5], [2, -27, 6]],
          [[13, -60, 7], [21, -44, 6.5], [15, -25, 6]],
        ],
      }),
      'translate(286 262) scale(2.35)',
    ),
  ],
});
