import { PAL, tufts } from '../lib.mjs';
import { TRAP_RING, Y_ARMS, Y_LEGS, at, compose, feather, place, trapdoor, youth } from './characters.mjs';

// The Three Feathers, 2: Dummling's feather has floated straight down into the grass by the castle.
// He sits down beside it, feeling rather sad, but then he looks a little closer: hidden in the grass
// there is a little wooden trapdoor with an iron ring.
const DUM = 'translate(140 318) scale(1.85)';
const TRAP = 'translate(292 254) scale(1.6)';
const [rx, ry] = at(TRAP_RING[0], TRAP_RING[1], TRAP);

// the meadow by the castle: the far edge of the grass, and the corner of the stone tower on the left
const ground = 'M0 160C80 156 180 160 260 157C320 155 370 158 400 157';
const tower = 'M0 160L0 60L12 60L12 48L30 48L30 60L44 60L44 158';
const REACH = [Y_ARMS.reach[0], [[12, -90, 8], [30, -74, 7], [46, -54, 7]]];

export default compose({
  title: 'Dummling sits by his feather and finds a trapdoor',
  seed: 3102,
  washes: [
    { c: PAL.green, o: 0.45, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.6, d: `${tower}Z` },
    { c: PAL.sky, o: 0.22, d: 'M270 70C280 50 320 46 332 62C350 56 366 70 356 84C326 92 282 90 270 70Z' },
  ],
  lines: ['M0 160C30 159 50 158 66 158', 'M226 158C280 156 350 158 400 157', tower],
  fine: [
    'M270 70C280 50 320 46 332 62C350 56 366 70 356 84',
    'M0 90l14 0M30 120l14 0M20 140l0 18',
    tufts([[20, 230], [96, 290], [196, 292], [356, 292], [384, 236], [330, 190], [244, 196], [40, 186]], 11, 5),
    // a little look of surprise: lines round the iron ring
    `M${rx - 22} ${ry - 26}l4 7M${rx} ${ry - 32}l0 8M${rx + 22} ${ry - 26}l-4 7`,
  ],
  parts: [
    place(feather(), 'translate(52 262) rotate(76) scale(1.5)'),
    place(trapdoor(), TRAP),
    place(youth({ mood: 'sad', look: [1.2, 0.8], legs: Y_LEGS.sit, arms: REACH, tilt: 8 }), DUM),
  ],
});
