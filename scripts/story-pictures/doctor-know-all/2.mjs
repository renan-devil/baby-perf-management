import { PAL, tufts } from '../lib.mjs';
import { CRAB_ARMS, DOC_ARMS, DOC_HEAD, at, cap, compose, crab, place, townDoctor } from './characters.mjs';

// Doctor Know-All, 2: at his front door, the town doctor, his napkin still tucked under his chin,
// winks and counts on his fingers (one, two, three!), while Crab, in his farmer's smock, listens
// with his cap in his hands.
const FLOOR = 284;
const D = `translate(124 ${FLOOR}) scale(1.6)`;
const C = `translate(292 ${FLOOR}) scale(1.6)`;
const [kx, ky] = at(0, -60, C);
const [dx, dy] = at(...DOC_HEAD, D);

const doorway = 'M44 284L44 70C44 46 204 46 204 70L204 284';

export default compose({
  title: 'The town doctor, with his napkin still tucked under his chin, winks and counts on his fingers, while Crab listens with his cap in his hands',
  seed: 5102,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${doorway}Z` },
    { c: PAL.terracotta, o: 0.45, d: `M32 284L32 66C32 34 216 34 216 66L216 284L204 284L204 70C204 46 44 46 44 70L44 284Z` },
    { c: PAL.green, o: 0.3, d: `M0 ${FLOOR}C120 ${FLOOR - 4} 280 ${FLOOR - 2} 400 ${FLOOR}L400 300L0 300Z` },
  ],
  lines: [doorway, 'M32 284L32 66C32 34 216 34 216 66L216 284', `M10 ${FLOOR}C120 ${FLOOR - 4} 280 ${FLOOR - 2} 392 ${FLOOR}`],
  fine: [
    tufts([[24, FLOOR], [230, FLOOR], [380, FLOOR]], 9, 6),
    // the wink: a little twinkle beside his shut eye
    `M${dx - 34} ${dy - 14}l-7 -5M${dx - 36} ${dy - 4}l-9 0`,
  ],
  parts: [
    place(townDoctor({ mood: 'wink', arms: DOC_ARMS.count, look: [1.2, 0] }), D),
    place(crab({ outfit: 'farmer', mood: 'listen', arms: CRAB_ARMS.cap, look: [-1.4, 0] }), C),
    place(cap(), `translate(${kx} ${ky}) scale(1.9)`),
  ],
});
