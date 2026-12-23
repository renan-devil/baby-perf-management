import { PAL, hatch } from '../lib.mjs';
import { compose, doctor, fireplace, parrot, place, pushmi } from './characters.mjs';

// Doctor Dolittle, 10: back home in Puddleby, the happy Doctor warms himself by the fire, with
// Polynesia on his shoulder and the pushmi-pullyu beside him, one head munching, the other smiling.
const G = 274;
const DS = 0.98;
const DX = 196;
const floor = `M0 ${G}C100 ${G - 3} 300 ${G + 3} 400 ${G}`;
const rest = [
  [[-27, -94, 13], [-44, -72, 12], [-16, -58, 11]],
  [[27, -94, 13], [44, -72, 12], [16, -58, 11]],
];

export default compose({
  title: 'Back home by the fire, the Doctor smiles with Polynesia on his shoulder, beside the pushmi-pullyu',
  seed: 6110,
  washes: [
    { c: PAL.ochre, o: 0.22, d: `M0 0L400 0L400 ${G}L0 ${G}Z` },
    { c: PAL.ochre, o: 0.3, d: 'M0 90C60 60 150 80 170 160C180 230 120 270 0 270Z' },
    { c: PAL.terracotta, o: 0.3, d: `${floor}L400 300L0 300Z` },
  ],
  lines: [floor],
  fine: [hatch(10, 288, 390, 286, 14, 6, 170, 8)],
  parts: [
    place(fireplace(), `translate(66 ${G}) scale(1.08)`),
    place(doctor({ mood: 'shut', arms: rest }), `translate(${DX} ${G}) scale(${DS})`),
    place(parrot(), `translate(${DX + 34 * DS} ${G - 97 * DS}) scale(1.1)`),
    place(pushmi({ moods: ['shut', 'happy'], eat: [true, false] }), `translate(328 ${G}) scale(0.74)`),
  ],
});
