import { PAL, hatch } from '../lib.mjs';
import { D_ARMS, F_ARMS, K_ARMS, K_HEAD, at, compose, daughter, farmer, king, place } from './characters.mjs';

// The Clever Farmer's Daughter, 5: the king laughs until his crown wobbles ("You solved my riddle!
// Your father is free"), and the daughter, out of her net and in a fine new dress, holds her happy
// father's hand.
const floor = 'M0 252L400 252';
const carpet = 'M30 252L370 252L392 290L8 290Z';
const pillarL = 'M18 252L18 40M44 252L44 40M10 40L52 40M10 32L52 32';
const pillarR = 'M356 252L356 40M382 252L382 40M348 40L390 40M348 32L390 32';
const FT = 'translate(104 256) scale(1.1)';
const DT = 'translate(196 256) scale(1.22)';
const KT = 'translate(298 254) scale(1.02)';
const [cx, cy] = at(K_HEAD[0], K_HEAD[1] - 40, KT);
// the crown wobbling, and the king's laughter shaking out of him
const wobble = `M${cx - 34} ${cy + 4}q-4 -6 0 -12M${cx - 40} ${cy + 8}q-5 -9 0 -18M${cx + 32} ${cy - 6}q5 -6 0 -12M${cx + 38} ${cy - 2}q6 -9 0 -18`;
const laugh = `M${cx - 40} ${cy + 46}l-10 -2M${cx - 40} ${cy + 58}l-11 3M${cx + 40} ${cy + 46}l10 -2M${cx + 40} ${cy + 58}l11 3`;

export default compose({
  title: 'Your father is free!',
  seed: 4105,
  washes: [
    { c: PAL.ochre, o: 0.22, d: 'M0 0L400 0L400 252L0 252Z' },
    { c: PAL.red, o: 0.55, d: carpet },
    { c: PAL.grey, o: 0.4, d: 'M18 252L18 40L44 40L44 252ZM356 252L356 40L382 40L382 252Z' },
  ],
  lines: [floor, pillarL, pillarR],
  fine: ['M30 252L8 290M370 252L392 290M22 268L378 268', hatch(60, 280, 340, 280, 10, 6, 170, 3), wobble, laugh],
  parts: [
    place(farmer({ arms: F_ARMS.hand, mood: 'laugh' }), FT),
    place(daughter({ arms: D_ARMS.hand, mood: 'happy', fine: true }), DT),
    place(king({ arms: K_ARMS.laugh, mood: 'laugh', crownTilt: 20, tilt: -3 }), KT),
  ],
});
