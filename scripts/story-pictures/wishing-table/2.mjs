import { PAL, hatch } from '../lib.mjs';
import { compose, eldest, goat, place, tailor } from './characters.mjs';

// 2: in the stable, the naughty goat bleats with a sad face ("I didn't find a single leaf!"), and the
// old tailor frowns and wags his finger at his eldest son, who hangs his head.
const floor = 'M0 268C90 265 200 270 300 267C340 266 370 268 400 267';
// the stable: two posts and a beam
const stable = 'M10 268L12 50M24 268L25 50M0 50L400 46M0 62L400 58M380 268L378 46M392 268L392 46';

export default compose({
  title: 'The goat tells a fib',
  seed: 402,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M0 264C90 261 200 266 300 263C340 262 370 264 400 263L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.55, d: 'M10 268L12 50L25 50L24 268ZM0 50L400 46L400 58L0 62ZM380 268L378 46L392 46L392 268Z' },
    { c: PAL.terracotta, o: 0.35, d: 'M0 50L400 46L400 58L0 62Z' },
  ],
  lines: [floor, stable],
  fine: [
    hatch(10, 284, 390, 286, 16, 9, 160, 4),
    hatch(40, 272, 150, 272, 8, 8, 200, 6),
    // "meh-eh-eh!" from the goat's open mouth
    'M184 136q6 -2 5 -9M190 128q10 -4 8 -16M196 120q14 -6 11 -23',
  ],
  parts: [
    place(goat({ mood: 'bleat', head: 0 }), 'translate(88 268) scale(1.18)'),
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
      'translate(236 268) scale(1.2)',
    ),
    place(eldest({ mood: 'sad', look: -1.5, tilt: -8 }), 'translate(334 268) scale(1.16)'),
  ],
});
