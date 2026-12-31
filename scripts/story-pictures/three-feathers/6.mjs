import { PAL, rays } from '../lib.mjs';
import { CUSHION_SEAT, TOAD_HAND, at, compose, cushion, littleToad, place, ring, sparkles, toad } from './characters.mjs';

// The Three Feathers, 6: once more the Toad opens her chest, and takes out a golden ring. It sparkles
// with red and blue and green jewels, and shines so brightly that all the little toads go "Ooooh!"
const CUSHION = 'translate(186 250) scale(1.2)';
const TOAD = `${CUSHION} translate(${CUSHION_SEAT[0]} ${CUSHION_SEAT[1]})`;
const [hx, hy] = at(TOAD_HAND[0], TOAD_HAND[1], TOAD);
const RING = [hx, hy - 26];

const floor = 'M0 262C100 258 300 258 400 262';
const LITTLE = [
  // [x, y, scale, look]
  [34, 292, 0.4, [2, -2]],
  [108, 295, 0.38, [2, -2.4]],
  [286, 295, 0.38, [-0.6, -2.4]],
  [356, 293, 0.4, [-1.4, -2.4]],
  [374, 250, 0.32, [-2, -2]],
];

export default compose({
  title: 'The big Toad holds up a sparkling golden ring',
  seed: 3106,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M0 70C60 30 140 16 210 18C290 20 360 40 400 70L400 262L0 262Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M0 0L400 0L400 70C360 40 290 20 210 18C140 16 60 30 0 70Z' },
    { c: PAL.ochre, o: 0.2, d: `${floor}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.35, d: `M${RING[0] - 40} ${RING[1]}C${RING[0] - 40} ${RING[1] - 50} ${RING[0] + 40} ${RING[1] - 50} ${RING[0] + 40} ${RING[1]}C${RING[0] + 40} ${RING[1] + 46} ${RING[0] - 40} ${RING[1] + 46} ${RING[0] - 40} ${RING[1]}Z` },
  ],
  lines: ['M0 70C60 30 140 16 210 18C290 20 360 40 400 70'],
  fine: [rays(RING[0], RING[1] - 4, 26, 40, 12, 6, 10)],
  parts: [
    place(cushion(), CUSHION),
    place(toad({ mood: 'happy', look: [2, -2.2], arm: 'up' }), TOAD),
    place(ring(1.5), `translate(${RING[0]} ${RING[1]})`),
    ...LITTLE.map(([x, y, s, look]) => place(littleToad({ look, mood: 'wow', s }), `translate(${x} ${y})`)),
    sparkles([
      [RING[0] - 30, RING[1] - 34, 6],
      [RING[0] + 34, RING[1] - 30, 5],
      [RING[0] + 44, RING[1] + 14, 5],
    ]),
  ],
});
