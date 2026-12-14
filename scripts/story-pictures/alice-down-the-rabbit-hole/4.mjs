import { PAL, hatch } from '../lib.mjs';
import { A_ARMS, alice, compose, door, glassTable, goldenKey, merge, place, twinkle } from './characters.mjs';

// Alice, 4: at the bottom, a long low hall with doors all round it, every one of them locked. On a
// little three-legged table all made of glass Alice has found a tiny golden key, and she holds it
// up, wondering which door it might open.
const FLOOR = 184;
const DOORS = [
  [32, PAL.terracotta],
  [84, PAL.slate],
  [136, PAL.terracotta],
  [188, PAL.ochre],
  [330, PAL.slate],
  [382, PAL.terracotta],
];
const ALICE = 'translate(248 290) scale(1.72)';
const arms = A_ARMS.holdUp;
const [kx, ky] = arms[1][2];
// the floor line stops behind Alice
const floor = [`M0 ${FLOOR}L206 ${FLOOR}`, `M292 ${FLOOR}L400 ${FLOOR}`];
const tiles = 'M20 214l-10 18M60 250l-6 18M180 214l2 18M330 214l8 18M370 250l10 18';

export default compose({
  title: 'The golden key',
  seed: 9404,
  washes: [{ c: PAL.ochre, o: 0.22, d: `M0 ${FLOOR}L400 ${FLOOR}L400 300L0 300Z` }],
  lines: floor,
  fine: [tiles, hatch(10, 296, 390, 296, 8, 4, 160, 2), 'M0 214L74 214M152 214L200 214M300 214L400 214'],
  parts: [
    ...DOORS.map(([x, c]) => place(door(38, 100, c), `translate(${x} ${FLOOR})`)),
    place(glassTable(), 'translate(112 282) scale(1.05)'),
    place(
      merge(
        alice({ pose: 'stand', arms, look: 1, up: 1, mood: 'happy' }),
        place(goldenKey(), `translate(${kx - 2} ${ky - 3}) rotate(-40) scale(1.1)`),
        { fine: [twinkle(kx + 14, ky - 16, 3.6), twinkle(kx - 6, ky - 20, 2.6), twinkle(kx + 20, ky - 2, 2.2)] },
      ),
      ALICE,
    ),
  ],
});
