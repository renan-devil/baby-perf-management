import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, doctor, horse, place } from './characters.mjs';

// Doctor Dolittle, 3: the old plough horse smiles in his big new green spectacles, while the Doctor
// reaches up to check that they fit.
const G = 274;
const ground = `M0 ${G - 2}C100 ${G - 6} 220 ${G + 2} 300 ${G - 2}C350 ${G - 4} 380 ${G} 400 ${G - 1}`;
const hedge = 'M0 214C14 196 34 194 46 204C58 190 80 192 88 206L88 272L0 272Z';
const reach = [
  [[-27, -94, 13], [-44, -76, 12], [-52, -56, 11]],
  [[27, -94, 13], [50, -108, 12], [70, -134, 11]],
];
const sparkle = 'M246 92l-4 -10M258 92l4 -10M236 100l-9 -4';

export default compose({
  title: 'An old farm horse smiles in a big pair of green spectacles, while the Doctor checks that they fit',
  seed: 6103,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.5, d: hedge },
  ],
  lines: [ground],
  fine: [hedge.replace(/L88 272L0 272Z$/, ''), sparkle, tufts([[110, G - 3], [380, G - 1]], 9, 5), hatch(10, 290, 390, 288, 12, 6, 165, 2)],
  parts: [
    place(horse({ specs: true }), `translate(150 ${G}) scale(1.02)`),
    place(doctor({ mood: 'happy', arms: reach, look: [1.2, -1.2] }), `translate(330 ${G}) scale(-0.94 0.94)`),
  ],
});
