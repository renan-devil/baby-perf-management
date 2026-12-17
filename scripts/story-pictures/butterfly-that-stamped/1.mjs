import { PAL } from '../lib.mjs';
import { at, butterfly, compose, leaf, palace, place, STAMP_FOOT } from './characters.mjs';

// The Butterfly That Stamped, 1 (cover): on a big leaf, the little Butterfly lifts his foot to
// stamp, hands on his hips, while his Wife watches; the palace with round domes stands behind.
const B = 'translate(118 238) scale(1.38)';
const W = 'translate(318 238) scale(1.0)';
const [fx, fy] = at(...STAMP_FOOT, B);

export default compose({
  title: 'The Butterfly That Stamped',
  seed: 411,
  washes: [{ c: PAL.green, o: 0.22, d: 'M196 114C230 107 290 107 318 114C308 121 206 121 196 114Z' }],
  fine: [
    // motion marks above the lifted foot: it is about to come down
    `M${fx - 6} ${fy - 12}l0 -9M${fx + 2} ${fy - 14}l0 -11M${fx + 10} ${fy - 12}l0 -9`,
  ],
  parts: [
    place(palace(), 'translate(258 114) scale(0.66)'),
    place(leaf(), 'translate(212 242) scale(1.95 1.6)'),
    place(butterfly({ mood: 'boast', legs: 'stamp', arms: 'hips' }), B),
    place(butterfly({ wife: true, mood: 'listen', arms: 'down' }), W),
  ],
});
