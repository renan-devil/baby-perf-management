import { PAL } from '../lib.mjs';
import { compose, flea, grasshopper, king, oval, place, skipjack } from './characters.mjs';

// The Leaping Match, 1 (cover): the three jumpers wait in a row on the floor of the great hall,
// in front of the old King on his throne: the Flea in his smart little slate coat, the big green
// Grasshopper in his green coat, and the quiet Skipjack, a goose's wishbone with a little stick
// across and a red blob of wax.
const KING = 'translate(352 208) scale(0.78)';
const FLEA = 'translate(64 282) scale(1.85)';
const HOPPER = 'translate(180 282) scale(1.65)';
const SKIP = 'translate(276 282) scale(1.8)';
const floor = 'M0 206C120 202 280 204 400 202L400 300L0 300Z';
const shadows = oval(62, 283, 34, 5) + oval(166, 283, 56, 6) + oval(276, 283, 42, 5) + oval(352, 209, 42, 4);

export default compose({
  title: 'The Leaping Match',
  seed: 7101,
  washes: [
    { c: PAL.ochre, o: 0.3, d: floor },
    { c: PAL.slate, o: 0.35, d: shadows },
  ],
  parts: [place(king(), KING), place(flea(), FLEA), place(grasshopper(), HOPPER), place(skipjack(), SKIP)],
});
