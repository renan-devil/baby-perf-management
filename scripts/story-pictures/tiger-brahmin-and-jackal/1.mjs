import { PAL, hatch, tufts } from '../lib.mjs';
import { brahmin, cage, compose, place, tigerSitting } from './characters.mjs';

// The Tiger, the Brahmin and the Jackal, 1 (cover): a big striped Tiger is shut in a wooden cage. He
// sits up and begs with his front paws pressed together and big pleading eyes, while the kind old
// Brahmin, leaning on his walking stick, strokes his long white beard and looks at him: "Hmm…"
const GROUND = 266;
const K = 1.12; // the cage, and the Tiger in it, a little bigger than in the later pictures
const CT = `translate(142 ${GROUND}) scale(${K})`;
const c = cage({ door: 'shut' });
const groundLine = `M0 ${GROUND}C80 ${GROUND - 2} 160 ${GROUND + 2} 240 ${GROUND}C300 ${GROUND - 2} 350 ${GROUND + 1} 400 ${GROUND - 1}`;

export default compose({
  title: 'The Tiger, the Brahmin and the Jackal',
  seed: 5101,
  washes: [{ c: PAL.ochre, o: 0.4, d: `${groundLine}L400 300L0 300Z` }],
  lines: [groundLine],
  fine: [hatch(20, 284, 380, 288, 12, 6, 160, 5), tufts([[22, GROUND], [266, GROUND], [386, GROUND]], 9, 4)],
  parts: [
    place(c.back, CT),
    place(tigerSitting({ mood: 'beg', look: 2, paws: 'beg' }), `translate(142 ${GROUND - 2 * K}) scale(${0.84 * K})`),
    place(c.front, CT),
    place(brahmin({ mood: 'kind', arms: 'stick', look: 1.5 }), `translate(330 ${GROUND}) scale(-1.16 1.16)`),
  ],
});
