import { PAL, hatch } from '../lib.mjs';
import { A_ARMS, TABLE_TOP, alice, at, compose, door, glassTable, goldenKey, merge, place, twinkle } from './characters.mjs';

// Alice, 6: she drank from the bottle and shut up like a telescope: now she is a tiny girl, no
// taller than a teacup, just the right size for the little door into the garden. But the golden
// key is far above her, up on the glass table, and she cannot reach it however she stretches.
const FLOOR = 288;
const TABLE = `translate(212 ${FLOOR}) scale(3.0)`;
const [kx, ky] = at(-6, TABLE_TOP - 1, TABLE);

export default compose({
  title: 'Too small',
  seed: 9606,
  washes: [{ c: PAL.ochre, o: 0.22, d: `M0 ${FLOOR - 10}L400 ${FLOOR - 10}L400 300L0 300Z` }],
  lines: [`M0 ${FLOOR - 10}L96 ${FLOOR - 10}M112 ${FLOOR - 10}L126 ${FLOOR - 10}M176 ${FLOOR - 10}L203 ${FLOOR - 10}M220 ${FLOOR - 10}L314 ${FLOOR - 10}M330 ${FLOOR - 10}L346 ${FLOOR - 10}M394 ${FLOOR - 10}L400 ${FLOOR - 10}`],
  fine: [hatch(10, 296, 390, 296, 8, 3, 160, 6), twinkle(kx + 24, ky - 12, 6), twinkle(kx - 10, ky - 10, 4.4), twinkle(kx + 38, ky + 4, 3.6)],
  parts: [
    place(glassTable(), TABLE),
    place(goldenKey(), `translate(${kx} ${ky}) rotate(-6) scale(1.6)`),
    // the little door into the garden, just her size now, a glimpse of green through its keyhole
    place(door(30, 54, PAL.green), `translate(370 ${FLOOR - 10})`),
    place(merge(alice({ pose: 'stand', arms: A_ARMS.liftHigh, look: 1, up: 1, mood: 'happy' })), `translate(150 ${FLOOR - 6}) scale(0.72)`),
  ],
});
