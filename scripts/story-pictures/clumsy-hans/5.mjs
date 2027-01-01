import { PAL } from '../lib.mjs';
import { HANS_ARMS, HANS_HEAD, PR_HEAD, at, clog, compose, handOf, hans, mudSplat, place, princess } from './characters.mjs';

// Clumsy Hans, 5: the Princess laughs and laughs until she has to hold her tummy, and Hans laughs
// with her, still holding out his old wooden shoe, dripping with mud. "I choose you!"
const FLOOR = 280;
const H = `translate(122 ${FLOOR}) scale(1.44)`;
const P = `translate(286 ${FLOOR}) scale(1.4)`;
const [cx, cy] = at(...handOf(HANS_ARMS.laugh, 1), H);
const [hx, hy] = at(...HANS_HEAD, H);
const [px, py] = at(...PR_HEAD, P);

// ha ha ha: little bursts of laughter round each head
const burst = (x, y, side) =>
  `M${x + side * 26} ${y - 22}l${side * 8} -8M${x + side * 30} ${y - 6}l${side * 11} -2M${x + side * 28} ${y + 10}l${side * 9} 5`;

export default compose({
  title: 'The Princess laughs so much she holds her tummy, and Clumsy Hans laughs with her, holding his muddy wooden shoe',
  seed: 4405,
  washes: [
    { c: PAL.ochre, o: 0.22, d: `M0 ${FLOOR}L400 ${FLOOR}L400 300L0 300Z` },
    { c: PAL.rose, o: 0.18, d: 'M60 60C100 20 300 20 340 60C380 100 370 200 330 230C260 260 140 260 70 230C30 200 20 100 60 60Z' },
  ],
  lines: [`M10 ${FLOOR}L390 ${FLOOR}`],
  fine: [
    burst(hx, hy, -1),
    burst(px, py, 1),
    // drips of mud falling from the shoe
    `M${cx + 2} ${cy + 8}l0 6M${cx + 10} ${cy + 10}l0 4`,
    `M60 ${FLOOR + 8}l30 0M200 ${FLOOR + 10}l40 0M320 ${FLOOR + 8}l36 0`,
  ],
  parts: [
    place(hans({ mood: 'laugh', arms: HANS_ARMS.laugh, tilt: -8 }), H),
    place(clog({ mud: true }), `translate(${cx + 8} ${cy + 2}) rotate(-6) scale(1.35)`),
    place(princess({ mood: 'laugh', arms: 'tummy', tilt: 8 }), P),
    place(mudSplat(0.8), `translate(${cx + 6} ${FLOOR - 2})`),
  ],
});
