import { PAL, hatch, tufts } from '../lib.mjs';
import { D_ARMS, compose, doctor, place, pushmi } from './characters.mjs';

// Doctor Dolittle, 9: in the forest, the shy pushmi-pullyu, a little gazelle with a head at each end,
// meets the Doctor, who holds out his hands kindly. One head looks at him; the other smiles.
const G = 270;
const ground = `M0 ${G - 2}C100 ${G - 6} 220 ${G + 2} 300 ${G - 2}C350 ${G - 4} 380 ${G} 400 ${G - 1}`;

export default compose({
  title: 'The shy pushmi-pullyu, an animal like a little gazelle with a head at each end, meets the Doctor',
  seed: 6109,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.35, d: 'M400 40C350 30 300 50 280 80C320 70 360 74 400 90Z' },
    { c: PAL.green, o: 0.35, d: 'M0 30C50 20 100 40 120 70C80 60 40 64 0 80Z' },
  ],
  lines: [ground],
  fine: [tufts([[30, G - 4], [380, G - 1], [200, G]], 9, 6), hatch(10, 288, 390, 286, 12, 6, 165, 9)],
  parts: [
    place(doctor({ mood: 'happy', arms: D_ARMS.offer, look: [1.8, 0.4] }), `translate(74 ${G}) scale(0.94)`),
    place(pushmi({ moods: ['happy', 'shut'], eat: [false, false] }), `translate(258 ${G}) scale(1.28)`),
  ],
});
