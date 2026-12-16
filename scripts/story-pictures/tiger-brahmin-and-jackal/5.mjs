import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { brahmin, cage, compose, jackal, jackalPaws, place, tigerSitting } from './characters.mjs';

// The Tiger, the Brahmin and the Jackal, 5: "Like THIS, of course!" The Tiger has jumped back into
// the cage to show them, and the little Jackal, up on his hind legs, pushes the door shut with both
// paws. Clang! Click! The Tiger sits inside, cross and caught; the Brahmin smiles, his hand on his
// heart.
const GROUND = 266;
const CX = 116;
const K = 1.08; // everyone a little bigger than in picture 4
const CT = `translate(${CX} ${GROUND}) scale(${K})`;
const c = cage({ door: 'shut' });
const groundLine = `M0 ${GROUND}C80 ${GROUND - 2} 160 ${GROUND + 2} 240 ${GROUND}C300 ${GROUND - 2} 350 ${GROUND + 1} 400 ${GROUND - 1}`;
const S = 0.95 * K;
const [px, py] = jackalPaws();
const JT = `translate(${CX + 92 * K + px * S} ${GROUND - 76 * K - py * S}) scale(${-S} ${S})`;
const latch = [CX + 90 * K, GROUND - 76 * K];

export default compose({
  title: 'The Tiger, the Brahmin and the Jackal',
  seed: 5105,
  washes: [{ c: PAL.ochre, o: 0.4, d: `${groundLine}L400 300L0 300Z` }],
  lines: [groundLine],
  fine: [rays(latch[0] + 4, latch[1], 17, 27, 7, 3, 200), hatch(20, 284, 380, 288, 12, 6, 160, 5), tufts([[24, GROUND], [300, GROUND], [390, GROUND]], 9, 4)],
  parts: [
    place(c.back, CT),
    place(tigerSitting({ mood: 'cross', look: 2.4, paws: 'down' }), `translate(${CX} ${GROUND - 2 * K}) scale(${0.84 * K})`),
    place(c.front, CT),
    place(jackal({ pose: 'push', mood: 'pleased' }), JT),
    place(brahmin({ mood: 'smile', arms: 'thanks' }), `translate(352 ${GROUND}) scale(${-K} ${K})`),
  ],
});
