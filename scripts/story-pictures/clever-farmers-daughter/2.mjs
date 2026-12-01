import { PAL, hatch } from '../lib.mjs';
import { F_ARMS, K_ARMS, QUESTION, compose, farmer, king, mortar, place } from './characters.mjs';

// The Clever Farmer's Daughter, 2: in the palace, the farmer kneels and holds up the golden mortar;
// the king points at it and asks, "And where is the pestle?"
const floor = 'M0 252L400 252';
const carpet = 'M30 252L370 252L392 290L8 290Z';
const pillarL = 'M18 252L18 40M44 252L44 40M10 40L52 40M10 32L52 32';
const pillarR = 'M356 252L356 40M382 252L382 40M348 40L390 40M348 32L390 32';
const FT = 'translate(104 258) scale(1.15)';
const KT = 'translate(300 254) scale(1.06)';

export default compose({
  title: 'And where is the pestle?',
  seed: 4102,
  washes: [
    { c: PAL.ochre, o: 0.22, d: 'M0 0L400 0L400 252L0 252Z' },
    { c: PAL.red, o: 0.55, d: carpet },
    { c: PAL.grey, o: 0.4, d: 'M18 252L18 40L44 40L44 252Z' },
    { c: PAL.grey, o: 0.4, d: 'M356 252L356 40L382 40L382 252Z' },
  ],
  lines: [floor, pillarL, pillarR],
  fine: [
    'M30 252L8 290M370 252L392 290M22 268L378 268',
    hatch(60, 280, 340, 280, 10, 6, 170, 3),
  ],
  parts: [
    place(farmer({ arms: F_ARMS.offer, legs: 'kneel', mood: 'happy', tilt: 4 }), FT),
    place(mortar(), `${FT} translate(60 -94)`),
    place(king({ arms: K_ARMS.point, mood: 'ask' }), KT),
    place(QUESTION, 'translate(240 70)'),
  ],
});
