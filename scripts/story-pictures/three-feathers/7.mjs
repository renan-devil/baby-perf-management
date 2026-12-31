import { PAL, tufts } from '../lib.mjs';
import { Y_ARMS, Y_LEGS, at, cartWheel, compose, nail, place, youth } from './characters.mjs';

// The Three Feathers, 7: the big brothers don't bother to look for a ring. By the road they find an
// old broken cart wheel, and pull out one of its rusty old nails, squeak, squeak! to bend into a ring.
const EAST = 'translate(94 268) scale(1.3)';
const LEAN = -14;
const GROUND = 270;
const [px, py] = at(34, -66, `${EAST} rotate(${LEAN} 0 -42)`);
const WEST = 'translate(302 270) scale(-1.3 1.3)';
// the other brother holds the wheel steady with one hand on its rim
const STEADY = [Y_ARMS.down[0], [[12, -90, 8], [28, -80, 7], [42, -72, 7]]];
// the nail points down to the right into the rim; the wheel rests on the ground beyond it
const A = (28 * Math.PI) / 180;
const NAIL = 36;
const R = Math.round((GROUND - py - NAIL * Math.sin(A)) / (1 + Math.sin(A)));
const WHEEL = [px + (NAIL + R) * Math.cos(A), py + (NAIL + R) * Math.sin(A)];

const road = 'M0 250C120 244 280 244 400 250L400 300L0 300Z';

export default compose({
  title: 'The two proud brothers pull a rusty nail out of a broken cart wheel',
  seed: 3107,
  washes: [
    { c: PAL.green, o: 0.4, d: 'M0 150C100 144 300 146 400 150L400 254C280 246 120 246 0 254Z' },
    { c: PAL.ochre, o: 0.4, d: road },
    { c: PAL.sky, o: 0.22, d: 'M40 70C50 50 90 46 102 62C120 56 136 70 126 84C96 92 52 90 40 70Z' },
  ],
  lines: ['M0 150C10 150 20 149 30 149', 'M350 147C366 147 382 148 400 150'],
  fine: [
    'M40 70C50 50 90 46 102 62C120 56 136 70 126 84',
    'M150 276q20 -4 40 0M260 284q24 -3 48 0M20 286q20 -3 36 0',
    tufts([[20, 246], [120, 190], [240, 176], [380, 230], [170, 232]], 10, 8),
    // squeak, squeak: little marks round the nail
    `M${px + 14} ${py - 16}l2 -8M${px + 24} ${py - 12}l6 -6M${px + 14} ${py + 16}l2 8`,
  ],
  parts: [
    place(cartWheel(R), `translate(${WHEEL[0]} ${WHEEL[1]}) rotate(-8)`),
    place(nail(), `translate(${px + 3} ${py + 1}) rotate(-62) scale(1.5)`),
    place(youth({ who: 'west', mood: 'smug', arms: STEADY }), WEST),
    place(youth({ who: 'east', mood: 'strain', arms: Y_ARMS.pull, legs: Y_LEGS.brace, lean: LEAN }), EAST),
  ],
});
