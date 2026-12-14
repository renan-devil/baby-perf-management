import { PAL, hatch } from '../lib.mjs';
import { A_ARMS, TABLE_TOP, alice, bottle, compose, glassTable, goldenKey, merge, place } from './characters.mjs';

// Alice, 5: back at the glass table, where there was no bottle before, now stands a little bottle
// with a paper label tied round its neck. Alice, curious, lifts it high to look at it; the golden key
// lies on the table where she left it.
const FLOOR = 292;
const arms = A_ARMS.liftHigh;
const [hx, hy] = arms[1][2];
const TABLE = `translate(112 ${FLOOR}) scale(1.5)`;

export default compose({
  title: 'The little bottle',
  seed: 9505,
  washes: [{ c: PAL.ochre, o: 0.22, d: 'M0 236L400 236L400 300L0 300Z' }],
  lines: ['M0 236L36 236M188 236L226 236M318 236L400 236'],
  fine: [hatch(10, 296, 390, 296, 8, 4, 160, 4), 'M20 262l-8 16M200 262l4 16M360 262l8 16'],
  parts: [
    place(merge(glassTable(), place(goldenKey(), `translate(-14 ${TABLE_TOP - 2}) rotate(8) scale(0.9)`)), TABLE),
    place(
      merge(alice({ pose: 'stand', arms, look: 1, up: 1, mood: 'wow' }), place(bottle(), `translate(${hx} ${hy + 6}) rotate(6) scale(1.25)`)),
      `translate(272 ${FLOOR}) scale(1.85)`,
    ),
  ],
});
