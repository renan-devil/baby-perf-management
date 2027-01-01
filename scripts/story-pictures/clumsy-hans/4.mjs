import { PAL } from '../lib.mjs';
import { HANS_ARMS, HANS_HEAD, at, compose, fireplace, hansOnGoat, place, princess, sweat } from './characters.mjs';

// Clumsy Hans, 4: clippety-clop! Hans rides his billy goat right into the hot palace hall, where the
// Princess sits by a big roaring fire. "Phew, it's
// roasting in here!"
const FLOOR = 286;
const G = `translate(84 ${FLOOR}) scale(1.12)`;
const { goat, hans, t: HT } = hansOnGoat(G, { mood: 'grin', arms: HANS_ARMS.hello });
const [hx, hy] = at(HANS_HEAD[0], HANS_HEAD[1], HT);
const P = `translate(226 ${FLOOR}) scale(1.12)`;
const F = `translate(338 ${FLOOR})`;

// a hint of the hall: the flagstone floor and a tall arched window
const floor = `M0 ${FLOOR}L400 ${FLOOR}`;
const flags = `M40 ${FLOOR + 8}l30 0M150 ${FLOOR + 12}l40 0M260 ${FLOOR + 8}l36 0M110 ${FLOOR}l-6 18M220 ${FLOOR}l-4 18M330 ${FLOOR}l4 18`;
const window = 'M168 118L168 60C168 36 204 36 204 60L204 118Z';
const bars = 'M186 40L186 118M168 80L204 80';

export default compose({
  title: 'Clumsy Hans rides his billy goat into the hot palace hall, where the Princess sits by a roaring fire',
  seed: 4404,
  washes: [
    { c: PAL.ochre, o: 0.22, d: `M0 ${FLOOR}L400 ${FLOOR}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.45, d: window },
    // the warm glow of the fire
    { c: PAL.ochre, o: 0.18, d: 'M250 250C240 170 290 120 340 116C390 112 410 170 400 250Z' },
  ],
  lines: [floor, window],
  fine: [
    bars,
    flags,
    // heat shimmering up from the fire
    'M300 92q-4 -6 0 -12q4 -6 0 -12M316 86q-4 -6 0 -12q4 -6 0 -12M356 86q-4 -6 0 -12q4 -6 0 -12M372 92q-4 -6 0 -12q4 -6 0 -12',
    // clippety-clop: motion lines behind the goat
    'M20 200l-14 0M22 214l-16 2M18 228l-12 2',
    // phew! sweat flying off Hans's head
    sweat(hx - 24, hy - 14),
    sweat(hx + 22, hy - 18),
    `M${hx - 22} ${hy - 22}l-4 -4M${hx + 24} ${hy - 26}l4 -4`,
  ],
  parts: [
    place(fireplace(), F),
    place(princess({ mood: 'happy', arms: 'lap', sit: true, look: [-1.4, 0] }), P),
    goat,
    hans,
    { washes: [{ c: PAL.sky, o: 0.6, d: sweat(hx - 24, hy - 14) + sweat(hx + 22, hy - 18) }] },
  ],
});
