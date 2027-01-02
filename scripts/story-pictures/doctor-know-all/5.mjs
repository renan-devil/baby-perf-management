import { PAL } from '../lib.mjs';
import { CRAB_ARMS, CRAB_HEAD, LORD_ARMS, at, compose, crab, crabs, handOf, lid, lord, place, table } from './characters.mjs';

// Doctor Know-All, 5: the Lord lifts the lid, ta-da!, and there on the dish are little red crabs,
// while Crab (in his doctor's coat and tall hat) stares at them with his eyes as round as plates.
const FLOOR = 284;
const TOP = 206;
const C = `translate(96 ${TOP + 48 * 1.4}) scale(1.4)`;
const L = `translate(292 ${TOP + 56 * 1.35}) scale(1.35)`;
const [lx, ly] = at(...handOf(LORD_ARMS.lid, 1), L);
const [hx, hy] = at(...CRAB_HEAD, C);
const DX = 178;
const DY = TOP + 12;

export default compose({
  title: 'The Lord lifts the lid, and there on the dish are little red crabs, while Crab stares with his eyes as round as plates',
  seed: 5105,
  washes: [
    { c: PAL.rose, o: 0.16, d: `M0 0L400 0L400 ${FLOOR}L0 ${FLOOR}Z` },
    { c: PAL.ochre, o: 0.25, d: `M0 ${FLOOR}L400 ${FLOOR}L400 300L0 300Z` },
  ],
  lines: [`M0 ${FLOOR}L400 ${FLOOR}`],
  fine: [
    // ta-da! a burst round the crabs
    [200, 228, 256, 284, 312, 340].map((deg) => {
      const r = (deg * Math.PI) / 180;
      const p = (k) => `${Math.round((DX + Math.cos(r) * k) * 10) / 10} ${Math.round((DY - 20 + Math.sin(r) * k * 0.8) * 10) / 10}`;
      return `M${p(66)}L${p(82)}`;
    }).join(''),
    // the lid coming up: little lift lines
    `M${lx - 40} ${ly + 6}l-6 -10M${lx - 44} ${ly + 22}l-10 -4`,
    // Crab's surprise: little marks round his head
    `M${hx - 34} ${hy - 18}l-8 -6M${hx - 38} ${hy - 2}l-10 0M${hx + 34} ${hy - 18}l8 -6`,
  ],
  parts: [
    place(crab({ outfit: 'doctor', mood: 'plates', arms: CRAB_ARMS.wow, upper: true, look: [1, 1] }), C),
    place(lord({ mood: 'grin', arms: LORD_ARMS.lid, upper: true, look: [-1.2, 0.6] }), L),
    table({ x0: 10, x1: 390, top: TOP, floor: FLOOR - 2 }),
    place(crabs(), `translate(${DX} ${DY}) scale(2)`),
    place(lid(), `translate(${lx} ${ly - 3}) rotate(-12) scale(1.25)`),
  ],
});
