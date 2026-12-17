import { PAL } from '../lib.mjs';
import { butterfly, camphorTree, compose, king, leaf, place } from './characters.mjs';

// The Butterfly That Stamped, 2: King Suleiman laughs so much that the camphor tree shakes, while
// the Butterfly and his Wife argue on a leaf of a low bough.
const T = 'translate(104 268) scale(0.84)';
const K = 'translate(328 276) scale(0.96)';

export default compose({
  title: 'King Suleiman laughs under the camphor tree',
  seed: 412,
  washes: [{ c: PAL.green, o: 0.3, d: 'M10 268C80 262 200 262 260 268C300 274 380 274 394 278C380 290 30 290 10 280Z' }],
  lines: ['M10 270C80 264 200 264 394 278', 'M112 186C140 196 160 206 182 216'],
  fine: [
    // the tree shakes
    'M14 116l-8 -3M12 136l-8 0M204 112l8 -4M208 132l8 -1',
    // ho ho ho: laugh marks round the King's head
    'M278 100c-6 4 -8 10 -6 16M268 90c-9 6 -12 16 -9 26M374 100c6 4 8 10 6 16M384 90c9 6 12 16 9 26',
  ],
  parts: [
    place(camphorTree(), T),
    place(leaf(false), 'translate(206 230) rotate(5) scale(0.66 0.6)'),
    place(butterfly({ mood: 'cross', arms: 'hips' }), 'translate(176 228) rotate(4) scale(0.56)'),
    place(butterfly({ wife: true, mood: 'cross', arms: 'hips' }), 'translate(230 232) rotate(5) scale(0.52)'),
    place(king({ mood: 'laugh' }), K),
  ],
});
