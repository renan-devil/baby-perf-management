import { PAL } from '../lib.mjs';
import { D_ARMS, compose, dog, doctor, marks, place, ship, swallow, waves } from './characters.mjs';

// Doctor Dolittle, 6: the little borrowed ship sails over the blue waves, its big sail full of wind;
// the Doctor waves from the deck, Jip looks out from the bow, and the swallow flies ahead.
const W = 238;
const ST = `translate(196 ${W}) scale(0.92)`;
const deck = W - 40 * 0.92;
const sea = `M0 ${W - 6}C80 ${W - 12} 160 ${W} 240 ${W - 6}C300 ${W - 10} 360 ${W - 2} 400 ${W - 8}L400 300L0 300Z`;
const wind = 'M290 70l40 -4M300 86l46 0M292 102l36 4';

export default compose({
  title: 'A little ship with a big white sail rides the blue waves, with the Doctor waving from the deck',
  seed: 6106,
  washes: [
    { c: PAL.sky, o: 0.25, d: 'M0 0L400 0L400 240L0 240Z' },
    { c: PAL.sky, o: 0.75, d: sea },
    { c: PAL.slate, o: 0.25, d: sea },
  ],
  lines: [waves(-10, 410, W - 4, 44, 9)],
  fine: [waves(10, 400, W + 22, 36, 6), waves(-6, 400, W + 46, 40, 6), wind, marks(20, 262, 380, 292, 10, 8, 0, 3)],
  parts: [
    place(ship(), ST),
    place(doctor({ mood: 'happy', arms: D_ARMS.wave, look: [-1, 0] }), `translate(292 ${deck}) scale(0.52)`),
    place(dog({ look: [0.6, -0.8] }), `translate(104 ${deck}) scale(0.62)`),
    place(swallow(), 'translate(70 70) scale(1.1) rotate(-10)'),
  ],
});
