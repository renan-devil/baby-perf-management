import { PAL } from '../lib.mjs';
import { alice, compose, place, swimmingMouse } from './characters.mjs';

// Alice, 9: tiny again, Alice slips and splash! she is up to her chin in salt water: the pool of her
// own tears. Something is splashing near her: a little brown mouse, swimming along beside her.
const WATER = 186;
// Alice's shoulders sit at the water's surface (y = -73 in her own coordinates)
const ALICE = `translate(146 ${WATER + 73 * 2.4}) scale(2.4)`;
const MOUSE = `translate(304 ${WATER + 3}) scale(2.1)`;
const wave = (x0, x1, y) => {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1; x += 20) d += `q5 -4 10 0q5 4 10 0`;
  return d;
};
const water = `M0 ${WATER}L400 ${WATER}L400 300L0 300Z`;
// rings spreading round each swimmer
const ring = (x, y, rx) => `M${x - rx} ${y + 2}C${x - rx * 0.6} ${y + 8} ${x + rx * 0.6} ${y + 8} ${x + rx} ${y + 2}`;

export default compose({
  title: 'In the pool of tears',
  seed: 9909,
  washes: [
    { c: PAL.sky, o: 0.62, d: water },
  ],
  lines: [wave(0, 40, WATER), wave(254, 260, WATER), wave(380, 400, WATER)],
  fine: [
    ring(146, WATER + 6, 110),
    ring(318, WATER + 6, 66),
    wave(30, 90, 236) + wave(280, 340, 230) + wave(150, 210, 262) + wave(330, 390, 282),
    // splashes from her paddling hands
    'M30 170q-4 -10 -2 -18M44 166l2 -12M262 170q4 -10 2 -18M248 166l-2 -12',
  ],
  parts: [place(alice({ pose: 'swim', look: 1, mood: 'talk' }), ALICE), place(swimmingMouse(), MOUSE)],
});
