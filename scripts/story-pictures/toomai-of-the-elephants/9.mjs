import { PAL, tufts, zed } from '../lib.mjs';
import { P_ARMS, SLEEP_AT, at, compose, kalaNag, petersen, place, toomaiSleep } from './characters.mjs';

// Toomai of the Elephants, 9: in the pink morning light, Petersen Sahib finds Kala Nag with muddy legs,
// and Little Toomai fast asleep on his back, with leaves in his hair.
const G = 272; // the ground line
const KT = `translate(150 ${G}) scale(0.82)`;
const ground = `M-4 ${G}C100 ${G - 3} 220 ${G + 2} 404 ${G - 2}`;
// the sleeping boy's head, for the z z z
const [hx, hy] = at(90, -205, KT);

export default compose({
  title: 'Petersen Sahib finds them',
  seed: 4109,
  washes: [
    // the pink morning sky, with a pale gold band low down
    { c: PAL.rose, o: 0.3, d: 'M-4 -4L404 -4L404 70C300 62 100 76 -4 66Z' },
    { c: PAL.ochre, o: 0.2, d: 'M-4 40C100 50 300 36 404 46L404 92C300 84 100 98 -4 88Z' },
    { c: PAL.green, o: 0.38, d: `${ground}L404 304L-4 304Z` },
    { c: PAL.rose, o: 0.12, d: `${ground}L404 304L-4 304Z` },
  ],
  lines: [ground],
  fine: [tufts([[20, G], [250, G], [390, G - 1]], 8, 5), zed(hx, hy, 9), zed(hx + 14, hy - 16, 7), zed(hx + 25, hy - 28, 5.5)],
  parts: [
    place(kalaNag({ trunk: 'down', mud: true, rider: 'sleep', look: [1.6, 0] }), KT),
    place(toomaiSleep(), `${KT} ${SLEEP_AT}`),
    place(petersen({ arms: P_ARMS.wow, mood: 'wow' }), `translate(334 ${G}) scale(-0.86 0.86)`),
  ],
});
