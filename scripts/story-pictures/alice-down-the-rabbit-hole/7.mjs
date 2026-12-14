import { PAL, hatch, rays } from '../lib.mjs';
import { A_ARMS, alice, compose, door, glassTable, place } from './characters.mjs';

// Alice, 7: she ate the little cake and opened out like the largest telescope that ever was: now
// she is so tall that her head bumps against the ceiling of the hall (bonk!), and her feet are so
// far away, down beside the little doors and the glass table, that she can hardly see them.
const FLOOR = 290;
const CEIL = 16;
const ALICE = `translate(200 ${FLOOR}) scale(2.52)`;

export default compose({
  title: 'Too tall',
  seed: 9707,
  washes: [
    { c: PAL.ochre, o: 0.22, d: `M0 ${FLOOR - 6}L400 ${FLOOR - 6}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.45, d: `M0 -10L400 -10L400 ${CEIL}L0 ${CEIL}Z` },
  ],
  lines: [`M0 ${CEIL}L400 ${CEIL}`, `M0 ${FLOOR - 6}L130 ${FLOOR - 6}M272 ${FLOOR - 6}L400 ${FLOOR - 6}`],
  fine: [
    'M40 0L40 16M120 0L120 16M280 0L280 16M360 0L360 16',
    // bonk! where her head meets the ceiling
    rays(200, CEIL + 4, 14, 30, 7, 5, 200).replace(/M[^M]*$/, ''),
    hatch(10, 296, 390, 296, 8, 3, 160, 7),
  ],
  parts: [
    place(door(26, 64, PAL.terracotta), `translate(30 ${FLOOR - 6})`),
    place(door(26, 64, PAL.slate), `translate(70 ${FLOOR - 6})`),
    place(door(26, 64, PAL.ochre), `translate(110 ${FLOOR - 6})`),
    place(glassTable(), `translate(318 ${FLOOR - 4}) scale(0.72)`),
    place(door(26, 64, PAL.terracotta), `translate(378 ${FLOOR - 6})`),
    place(alice({ pose: 'stand', arms: A_ARMS.ouch, up: -1, mood: 'wow' }), ALICE),
  ],
});
