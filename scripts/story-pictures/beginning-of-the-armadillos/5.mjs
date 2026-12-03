import { PAL, hatch, tufts } from '../lib.mjs';
import { armadillo, compose, jaguar, place, questionMark } from './characters.mjs';

// The Beginning of the Armadillos, 5: two new animals, both banded and plated, curl up into balls by
// the river: the small brown one was Stickly-Prickly, the bigger grey-green one was Slow-Solid.
// Painted Jaguar and his mother sit and scratch their heads. Armadillos!
const farBank = 'M0 50C70 46 150 52 230 48C300 45 360 50 400 47';
const nearBank = 'M0 98C80 92 150 100 240 95C310 91 360 97 400 94';
const river = 'M0 50C70 46 150 52 230 48C300 45 360 50 400 47L400 96C360 99 310 93 240 97C150 102 80 94 0 100Z';
const ripples = 'M40 66c14 -3 28 3 42 0M150 82c16 -3 30 3 46 0M270 64c14 -3 26 3 40 0M330 84c12 -3 24 3 36 0';
// scratch-scratch marks by the two heads
const scratch = 'M100 162l6 -4M104 170l7 -2M270 120l-7 -5M266 130l-8 -2';

export default compose({
  title: 'Armadillos!',
  seed: 71,
  washes: [
    { c: PAL.terracotta, o: 0.22, d: river },
    { c: PAL.ochre, o: 0.3, d: river },
    { c: PAL.grey, o: 0.3, d: river },
    { c: PAL.green, o: 0.45, d: 'M0 96C80 90 150 98 240 93C310 89 360 95 400 92L400 300L0 300Z' },
  ],
  lines: [farBank, nearBank],
  fine: [ripples, scratch, hatch(120, 292, 300, 292, 12, 6, 160, 6), tufts([[16, 286], [200, 286], [240, 104], [60, 104]], 9, 9)],
  parts: [
    place(armadillo({ was: 'hedgehog' }), 'translate(134 274) scale(1.25)'),
    place(armadillo({ was: 'tortoise' }), 'translate(252 276) scale(-1.18 1.18)'),
    place(jaguar({ face: 'puzzled', arm: 'scratch', tilt: 10, tail: 'up' }), 'translate(62 284) scale(1.05)'),
    place(jaguar({ face: 'hmm', arm: 'scratch', tilt: 8, tail: 'up' }), 'translate(324 288) scale(-1.42 1.42)'),
    questionMark('translate(110 146) rotate(12) scale(0.85)'),
  ],
});
