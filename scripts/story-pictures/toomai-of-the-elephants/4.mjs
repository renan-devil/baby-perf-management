import { PAL, tufts } from '../lib.mjs';
import { T_ARMS, T_LEGS, at, campfire, compose, kalaNagFront, place, toomai } from './characters.mjs';

// Toomai of the Elephants, 4: by the campfire at dusk, Little Toomai stands on tiptoe and whispers into
// Kala Nag's enormous ear. A close-up: Kala Nag seen from the front, his big ears spread out.
const G = 280; // the ground line
const S = 1.24;
const ground = `M-4 ${G}C100 ${G - 3} 220 ${G + 2} 404 ${G - 2}`;
const BT = `translate(56 ${G}) scale(${S})`;
// little whisper marks from his mouth towards the ear
const [mx, my] = at(6, -79, BT);
const whisper = [0, 1, 2].map((k) => `M${mx + 22 + k * 5} ${my - 12 - k * 2}q3.5 ${5 + k * 2} 0 ${10 + k * 4}`).join('');

export default compose({
  title: 'Little Toomai whispers to Kala Nag',
  seed: 4104,
  washes: [
    { c: PAL.slate, o: 0.16, d: 'M-4 -4L404 -4L404 22C300 16 100 28 -4 20Z' },
    { c: PAL.rose, o: 0.22, d: 'M-4 -4L404 -4L404 50C300 44 100 56 -4 48Z' },
    { c: PAL.ochre, o: 0.2, d: 'M-4 30C100 38 300 26 404 34L404 70C300 64 100 76 -4 68Z' },
    { c: PAL.green, o: 0.36, d: `${ground}L404 304L-4 304Z` },
    { c: PAL.ochre, o: 0.18, d: `${ground}L404 304L-4 304Z` },
  ],
  lines: [ground],
  fine: [tufts([[14, G], [160, G - 1]], 8, 5), whisper],
  parts: [
    place(kalaNagFront({ look: [-1.6, 0.6] }), `translate(256 ${G}) scale(${S})`),
    place(toomai({ arms: T_ARMS.whisper, legs: T_LEGS.tiptoe, mood: 'whisper', look: 1.4, tilt: 10 }), BT),
    place(campfire(), `translate(368 ${G + 4}) scale(0.64)`),
  ],
});
