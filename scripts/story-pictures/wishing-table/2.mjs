import { PAL, hatch } from '../lib.mjs';
import { compose, eldest, goat, place, tailor } from './characters.mjs';

// 2: in the stable, the naughty goat bleats with a sad face ("I didn't find a single leaf!"), and the
// old tailor frowns and wags his finger at his eldest son, who hangs his head.
const floor = 'M0 262C90 259 200 264 300 261C340 260 370 262 400 261';
// the stable: two posts and a beam, a little hay rack on the wall
const stable = 'M20 262L22 70M34 262L35 70M10 70L390 66M10 82L390 78M372 262L370 66M384 262L384 66';
const rack = 'M150 112L250 110M152 140L248 138M160 112L162 140M180 112L181 140M200 111L201 139M220 111L220 139M240 110L240 138';

export default compose({
  title: 'The goat tells a fib',
  seed: 402,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M0 258C90 255 200 260 300 257C340 256 370 258 400 257L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.55, d: 'M20 262L22 70L35 70L34 262ZM10 70L390 66L390 78L10 82ZM372 262L370 66L384 66L384 262Z' },
    { c: PAL.terracotta, o: 0.35, d: 'M10 70L390 66L390 78L10 82Z' },
    { c: PAL.ochre, o: 0.4, d: 'M150 112L250 110L248 138L152 140Z' },
  ],
  lines: [floor, stable],
  fine: [
    rack,
    hatch(10, 280, 390, 282, 16, 9, 160, 4),
    hatch(40, 266, 140, 266, 8, 8, 200, 6),
    hatch(160, 112, 240, 110, 6, 9, 250, 8),
    // "meh-eh-eh!" from the goat's open mouth
    'M150 120q5 -5 0 -10M158 124q8 -9 0 -18M166 128q11 -13 0 -26',
  ],
  parts: [
    place(goat({ mood: 'bleat', head: 0 }), 'translate(78 262)'),
    place(
      tailor({
        mood: 'cross',
        look: 1.5,
        tilt: 4,
        arms: [
          [[-18, -106, 10], [-30, -90, 9], [-20, -74, 9]],
          [[18, -106, 10], [34, -112, 9], [48, -122, 9]],
        ],
      }),
      'translate(222 262) scale(1.05)',
    ),
    place(eldest({ mood: 'sad', look: -1.5, tilt: -8 }), 'translate(330 262) scale(1.02)'),
  ],
});
