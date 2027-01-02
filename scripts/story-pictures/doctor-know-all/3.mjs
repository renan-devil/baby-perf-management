import { PAL } from '../lib.mjs';
import { CRAB_ARMS, GRETE_ARMS, SERV_HEAD, SERV_TRAY, at, chicken, compose, crab, fork, grete, handOf, knife, place, plate, servant, table } from './characters.mjs';

// Doctor Know-All, 3: Crab, in his doctor's coat and tall hat, and his wife Grete sit at the Lord's
// long dinner table, fork and knife at the ready, and a nervous servant brings in the first dish, a
// roast chicken, held up high.
const FLOOR = 284;
const TOP = 200;
const S = 1.4;
const seat = (x) => `translate(${x} ${TOP + 48 * S}) scale(${S})`;
const C = seat(84);
const G = seat(198);
const V = `translate(334 ${FLOOR}) scale(-1.45 1.45)`;
const [sx, sy] = at(...SERV_HEAD, V);
const [fx, fy] = at(...handOf(CRAB_ARMS.fork, 0), C);
const [nx, ny] = at(...handOf(CRAB_ARMS.fork, 1), C);
const [tx, ty] = at(...SERV_TRAY, V);

// drops of sweat flying off the nervous servant
const drop = (x, y) => `M${x} ${y}c2.5 3.5 2.5 6 0 6.5c-2.5 -0.5 -2.5 -3 0 -6.5Z`;

export default compose({
  title: 'Crab and his wife Grete sit at the Lord’s long dinner table, and a nervous servant brings in the first dish',
  seed: 5103,
  washes: [
    { c: PAL.rose, o: 0.16, d: 'M0 0L400 0L400 284L0 284Z' },
    { c: PAL.ochre, o: 0.25, d: `M0 ${FLOOR}L400 ${FLOOR}L400 300L0 300Z` },
  ],
  lines: [`M0 ${FLOOR}L400 ${FLOOR}`],
  fine: [
    // a wobble of nerves round the servant's head
    `M${sx - 26} ${sy - 6}q-5 6 0 12M${sx + 26} ${sy - 6}q5 6 0 12M${sx - 32} ${sy - 10}q-6 8 0 18M${sx + 32} ${sy - 10}q6 8 0 18`,
  ],
  once: `<path d="${drop(sx + 24, sy - 26)}${drop(sx + 34, sy - 4)}"/>`,
  parts: [
    place(crab({ outfit: 'doctor', mood: 'grin', arms: CRAB_ARMS.fork, upper: true, look: [1.2, 0] }), C),
    place(grete({ mood: 'happy', arms: GRETE_ARMS.table, upper: true, look: [1, 0] }), G),
    place(fork(), `translate(${fx - 2} ${fy - 2}) rotate(-24) scale(1.75)`),
    place(knife(), `translate(${nx + 2} ${ny - 2}) rotate(24) scale(1.75)`),
    table({ x0: 14, x1: 262, top: TOP, floor: FLOOR - 2 }),
    place(plate(), `translate(84 ${TOP + 9})`),
    place(plate(), `translate(198 ${TOP + 9})`),
    place(servant({ mood: 'scared', legs: 'stand', look: [1.2, 0] }), V),
    place(chicken(), `translate(${tx} ${ty}) scale(1.3)`),
  ],
});
