import { PAL, hatch, tufts } from '../lib.mjs';
import { B_ARMS, B_LEGS, compose, dragon, oval, person, place } from './characters.mjs';

// The Reluctant Dragon, 5: the Boy runs up the hill as fast as he can, waving his arms ("Saint George
// is coming!"), but the dragon only stretches and yawns a big, sleepy yawn.
const G = 258;
const DT = `translate(176 ${G}) scale(0.78)`;
// the Boy runs to our left: the running figure, flipped
const BT = `translate(350 ${G + 2}) scale(-1.06 1.06)`;
const ground = `M0 ${G - 4}C90 ${G - 6} 180 ${G + 2} 270 ${G}C330 ${G - 1} 370 ${G + 3} 400 ${G + 4}`;
// speed marks behind him, and a little puff of dust at his heels
const speed = 'M398 172l-12 0M399 188l-13 0M396 204l-10 0';
const dust = oval(382, 254, 9, 5) + oval(394, 248, 6, 4);
// yawn: little stretch marks above the dragon's head
const yawn = 'M240 96q-2 -8 2 -14M256 90q2 -8 8 -12M226 106q-6 -4 -8 -10';

export default compose({
  title: 'The Boy runs up to the dragon, waving his arms, but the dragon just yawns a big sleepy yawn',
  seed: 5105,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.4, d: dust },
  ],
  lines: [ground],
  fine: [speed, dust, yawn, tufts([[18, G - 4], [250, G], [130, G - 1]], 9, 8), hatch(10, 286, 390, 286, 12, 6, 165, 10)],
  parts: [
    place(dragon({ pose: 'lie', mood: 'yawn' }), DT),
    place(person({ mood: 'shout', arms: B_ARMS.up, legs: B_LEGS.run, look: [1.2, 0], tilt: 4 }), BT),
  ],
});
