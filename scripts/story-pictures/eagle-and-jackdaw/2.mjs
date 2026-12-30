import { PAL, tufts } from '../lib.mjs';
import { wool } from '../wolf-in-sheeps-clothing/characters.mjs';
import { RAM_BACK, at, compose, jackdaw, place, ram } from './characters.mjs';

// The Eagle and the Jackdaw, 2: trot, trot, flap, flap! The little Jackdaw is stuck in the Ram's
// thick curly wool, flapping his wings with all his might, while the big woolly Ram trots off round
// the meadow, looking round in surprise: "Baa?"
const RAM = 'translate(186 262) scale(1.2)';
const [bx, by] = at(RAM_BACK[0], RAM_BACK[1], RAM);
const JACKDAW = `translate(${bx} ${by + 6}) rotate(-8) scale(1.25)`;

const ground = 'M0 258C100 252 220 254 300 258C350 260 380 258 400 256L400 300L0 300Z';

export default compose({
  title: 'The Jackdaw stuck in the Ram’s wool',
  seed: 9102,
  washes: [
    { c: PAL.green, o: 0.45, d: ground },
    { c: PAL.sky, o: 0.2, d: 'M260 50C270 32 304 32 312 48C328 44 340 56 330 68C302 74 270 72 260 50Z' },
  ],
  lines: ['M0 258C60 254 100 253 120 253M330 259C360 259 384 257 400 256'],
  fine: [
    'M260 50C270 32 304 32 312 48C328 44 340 56 330 68',
    tufts([[24, 272], [70, 290], [330, 280], [380, 292], [250, 294]], 11, 7),
    // trot, trot: dust puffs behind his hooves, and speed lines
    'M78 258q-8 -4 -14 1M70 266q-9 -2 -14 4',
    'M30 180l36 0M20 200l40 0M34 220l30 0',
  ],
  parts: [
    place(ram(), RAM),
    place(jackdaw({ wings: 'flap', mood: 'panic', legs: false }), JACKDAW),
    // his feet are buried in a thick clump of curly wool
    place({ whites: [wool(-2, -2, 20, 8, 8, 1.3)], fine: [wool(-2, -2, 20, 8, 8, 1.3), 'M-10 -2c2 -3 5 -3 6 0M4 0c2 -3 5 -3 6 0'] }, JACKDAW),
    // flap, flap: little marks round his beating wings
    place({ fine: ['M-40 -60l-10 -4M-36 -72l-8 -8M-24 -80l-4 -10M24 -70l8 -6'] }, JACKDAW),
  ],
});
