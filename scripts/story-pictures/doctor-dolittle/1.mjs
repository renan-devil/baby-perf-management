import { PAL, hatch, tufts } from '../lib.mjs';
import { D_ARMS, compose, doctor, dog, parrot, place } from './characters.mjs';

// Doctor Dolittle, 1 (cover): the round, kind Doctor in his tall top hat stands smiling, with
// Polynesia the grey parrot on his shoulder and Jip the dog sitting beside him, one ear up.
const G = 278;
const DS = 1.2;
const DX = 160;
const ground = `M0 ${G - 4}C90 ${G - 8} 200 ${G + 2} 300 ${G - 2}C350 ${G - 4} 380 ${G} 400 ${G - 2}`;

export default compose({
  title: 'The round, kind Doctor in his tall top hat, with Polynesia the parrot on his shoulder and Jip the dog beside him',
  seed: 6101,
  washes: [
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.2, d: 'M60 150C40 70 120 30 210 34C300 38 370 80 360 160C352 220 300 262 210 266C120 268 74 220 60 150Z' },
  ],
  lines: [ground],
  fine: [tufts([[30, G - 5], [110, G - 3], [372, G - 1], [250, G]], 9, 4), hatch(10, 292, 390, 290, 12, 5, 165, 6)],
  parts: [
    place(doctor({ mood: 'happy', arms: D_ARMS.down, look: [1, 0] }), `translate(${DX} ${G}) scale(${DS})`),
    place(parrot({ talk: false }), `translate(${DX + 34 * DS} ${G - 97 * DS}) scale(1.3)`),
    place(dog({ look: [-0.6, 0] }), `translate(306 ${G}) scale(-1.55 1.55)`),
  ],
});
