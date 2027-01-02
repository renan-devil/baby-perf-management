import { PAL } from '../lib.mjs';
import { SERV_HEAD, SERV_TRAY, at, compose, jelly, place, servant, servantHead } from './characters.mjs';

// Doctor Know-All, 4: two frightened servants peep round the kitchen door, while the second servant
// tiptoes out with the second dish (a wobbly red jelly), shaking like a jelly himself. Wibble, wobble!
const FLOOR = 284;
const JAMB = 64;
const V = `translate(262 ${FLOOR}) scale(-1.5 1.5)`;
const [tx, ty] = at(...SERV_TRAY, V);
const [hx, hy] = at(...SERV_HEAD, V);

// the kitchen doorway: the opening, and the thick door frame round it
const opening = `M${JAMB} ${FLOOR}L${JAMB} 74L176 74L176 ${FLOOR}`;
const frame = `M${JAMB - 12} ${FLOOR}L${JAMB - 12} 62L188 62L188 ${FLOOR}`;

/** A head peeping round the left door post at height y, tilted, with a hand gripping the post. */
const peeper = (y, hair, tilt, s = 1.5) => {
  const head = place(servantHead({ mood: 'scared', hair, look: [1.6, 0], peep: true }), `translate(${JAMB + 8 * s} ${y}) rotate(${tilt}) scale(${s})`);
  const fy = y + 16;
  const fingers = [0, 1, 2, 3].map((i) => `M${JAMB - 1} ${fy + i * 5}c5 -1 7 1 7 2.4c0 1.4 -2 2.4 -7 2`).join('');
  return [head, { lines: [], fine: [fingers], washes: [{ c: PAL.rose, o: 0.6, d: `${fingers}Z` }] }];
};

// shaking: wobbly arcs on both sides of him and of the jelly
const shakes = (x, y, r, h) =>
  `M${x - r} ${y - h}q-6 ${h} 0 ${2 * h}M${x - r - 7} ${y - h * 0.7}q-5 ${h * 0.7} 0 ${h * 1.4}M${x + r} ${y - h}q6 ${h} 0 ${2 * h}M${x + r + 7} ${y - h * 0.7}q5 ${h * 0.7} 0 ${h * 1.4}`;

export default compose({
  title: 'Two frightened servants peep round the kitchen door, while the second one tiptoes out with a dish, shaking like a jelly',
  seed: 5104,
  washes: [
    { c: PAL.rose, o: 0.16, d: `M0 0L400 0L400 ${FLOOR}L0 ${FLOOR}Z` },
    { c: PAL.ochre, o: 0.45, d: `${opening}Z` },
    { c: PAL.terracotta, o: 0.6, d: `${frame}L176 ${FLOOR}L176 74L${JAMB} 74L${JAMB} ${FLOOR}Z` },
    { c: PAL.ochre, o: 0.25, d: `M0 ${FLOOR}L400 ${FLOOR}L400 300L0 300Z` },
  ],
  lines: [opening, frame, `M0 ${FLOOR}L400 ${FLOOR}`],
  fine: [
    // pots hanging in the kitchen
    'M120 74L120 96M150 74L150 92',
    shakes(hx, hy, 26, 12),
    shakes(hx, hy + 60, 38, 14),
    shakes(tx, ty - 22, 28, 10),
    // wibble, wobble: wavy lines under the dish
    `M${tx - 20} ${ty + 12}q3 -3 6 0q3 3 6 0q3 -3 6 0q3 3 6 0q3 -3 6 0q3 3 6 0`,
    // tiptoe: little marks under his toes
    `M${hx - 40} ${FLOOR - 6}l-6 -4M${hx - 34} ${FLOOR - 2}l-8 0`,
  ],
  parts: [
    { lines: ['M108 96C108 110 132 110 132 96ZM140 92C140 104 160 104 160 92Z'], washes: [{ c: PAL.slate, o: 0.6, d: 'M108 96C108 110 132 110 132 96ZM140 92C140 104 160 104 160 92Z' }] },
    ...peeper(128, PAL.ink, 14),
    ...peeper(186, PAL.terracotta, 22, 1.45),
    place(servant({ mood: 'scared', hair: PAL.ochre, legs: 'tiptoe', look: [-1, 0] }), V),
    place(jelly(), `translate(${tx} ${ty}) scale(1.3)`),
  ],
});
