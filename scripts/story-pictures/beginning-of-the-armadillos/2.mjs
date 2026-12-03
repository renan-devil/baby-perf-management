import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, hedgehogBall, jaguar, place, questionMark, tortoiseTucked } from './characters.mjs';

// The Beginning of the Armadillos, 2: one fine night by the river, Painted Jaguar sits and tilts
// his head, very puzzled: in front of him are a prickly ball (Stickly-Prickly, curled up) and a shell
// (Slow-Solid, tucked inside). Which is Hedgehog and which is Tortoise?
const farBank = 'M0 64C70 60 150 66 230 62C300 59 360 64 400 61';
const nearBank = 'M0 112C80 106 150 114 240 109C310 105 360 111 400 108';
const river = 'M0 64C70 60 150 66 230 62C300 59 360 64 400 61L400 110C360 113 310 107 240 111C150 116 80 108 0 114Z';
const ripples = 'M40 80c14 -3 28 3 42 0M150 96c16 -3 30 3 46 0M270 78c14 -3 26 3 40 0M330 98c12 -3 24 3 36 0';
const moon = 'M54 14C40 18 36 40 50 48C40 50 28 40 30 28C32 18 44 12 54 14Z';
const stars = 'M120 20l0 8M116 24l8 0M180 34l0 6M177 37l6 0M330 22l0 8M326 26l8 0M372 40l0 6M369 43l6 0';
// "Pop!": little marks where the tortoise's head and legs just went in
const pop = 'M222 214l9 -6M226 226l11 -1M118 224l-9 -5M120 238l-10 0M176 188l0 -9M190 190l4 -8';

export default compose({
  title: 'Painted Jaguar and the prickly ball',
  seed: 57,
  washes: [
    { c: PAL.ochre, o: 0.7, d: moon },
    { c: PAL.terracotta, o: 0.22, d: river },
    { c: PAL.ochre, o: 0.3, d: river },
    { c: PAL.grey, o: 0.3, d: river },
    { c: PAL.green, o: 0.45, d: 'M0 110C80 104 150 112 240 107C310 103 360 109 400 106L400 300L0 300Z' },
  ],
  lines: [farBank, nearBank, moon],
  fine: [ripples, stars, pop, hatch(20, 288, 160, 290, 10, 6, 160, 6), tufts([[20, 282], [150, 286], [250, 120], [60, 118]], 9, 9)],
  parts: [
    place(hedgehogBall(), 'translate(70 278) scale(1.6)'),
    place(tortoiseTucked(), 'translate(178 274) scale(1.3)'),
    place(jaguar({ face: 'puzzled', arm: 'down', tilt: 14 }), 'translate(300 284) scale(-1.35 1.35)'),
    questionMark('translate(226 132) rotate(-10) scale(1.2)'),
  ],
});
