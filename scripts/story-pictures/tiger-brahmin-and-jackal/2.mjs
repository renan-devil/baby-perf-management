import { PAL, hatch, tufts } from '../lib.mjs';
import { brahmin, cage, compose, place, tigerStanding, walkingStick } from './characters.mjs';

// The Tiger, the Brahmin and the Jackal, 2: the door stands open and the Tiger has leapt out,
// whoosh! He stands over the startled old Brahmin (hands up, his stick dropped on the ground) with a
// big toothy grin, licking his lips. A greedy, comic villain rather than a frightening one.
const GROUND = 254;
const c = cage({ door: 'open' });
const groundLine = `M0 ${GROUND}C80 ${GROUND - 2} 160 ${GROUND + 2} 240 ${GROUND}C300 ${GROUND - 2} 350 ${GROUND + 1} 400 ${GROUND - 1}`;
// whoosh: the way he came out of the cage
const whoosh = 'M112 118C132 98 160 94 188 102M120 132C140 116 164 112 186 116M106 102C122 88 140 84 156 86';

export default compose({
  title: 'The Tiger, the Brahmin and the Jackal',
  seed: 5102,
  washes: [{ c: PAL.ochre, o: 0.4, d: `${groundLine}L400 300L0 300Z` }],
  lines: [groundLine],
  fine: [whoosh, hatch(20, 278, 380, 282, 12, 6, 160, 5), tufts([[16, GROUND], [250, GROUND], [390, GROUND]], 9, 4)],
  parts: [
    place(c.all, `translate(80 ${GROUND - 12}) scale(0.5)`),
    place(walkingStick(300, 268, 392, 262), ''),
    place(tigerStanding({ mood: 'lick', look: 2.4 }), `translate(198 ${GROUND}) scale(0.9)`),
    place(brahmin({ mood: 'startled', arms: 'startled', look: 2 }), `translate(336 ${GROUND}) rotate(3) scale(-0.98 0.98)`),
  ],
});
