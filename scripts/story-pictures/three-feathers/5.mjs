import { PAL } from '../lib.mjs';
import { KING_HAND, Y_ARMS, at, blanket, carpet, compose, kingBehind, place, sparkles, youth } from './characters.mjs';

// The Three Feathers, 5: back at the castle, the old King holds up Dummling's carpet, and his eyes
// grow big and round: "Ooooh!" Behind him the two proud brothers show their scratchy old grey
// blanket, and grumble.
const KING = 'translate(132 276) scale(1.4)';
const [lx, ly] = at(KING_HAND.carpet[0][0], KING_HAND.carpet[0][1], KING);
const [rx] = at(KING_HAND.carpet[1][0], KING_HAND.carpet[1][1], KING);
const [, by] = at(0, -16, KING);
const EAST = 'translate(278 256) scale(1.08)';
const WEST = 'translate(358 258) scale(1.08)';
const [ex0, ey0] = at(-36, -78, EAST);
const [ex1] = at(36, -78, EAST);

const floor = 'M0 258C120 254 280 254 400 258';

export default compose({
  title: 'The King holds up the shining carpet; the brothers have an old blanket',
  seed: 3105,
  washes: [
    { c: PAL.ochre, o: 0.2, d: `${floor}L400 300L0 300Z` },
  ],
  lines: ['M0 258C20 257 30 257 40 257M224 256C240 255 250 255 256 255'],
  fine: [
    // the carpet shines
    `M${lx - 14} ${ly + 10}l-14 -4M${lx - 14} ${ly + 50}l-16 0M${rx + 14} ${ly + 10}l14 -4M${rx + 14} ${ly + 50}l16 0`,
  ],
  parts: [
    place(youth({ who: 'east', mood: 'grumpy', look: [-1.4, 0], arms: Y_ARMS.carpetLow, crop: -78, cropLegs: true }), EAST),
    place(blanket(ex1 - ex0, 46), `translate(${(ex0 + ex1) / 2} ${ey0})`),
    place(youth({ who: 'west', mood: 'smug', arms: Y_ARMS.hips, toes: [-1, 1] }), WEST),
    place(kingBehind({ mood: 'wow' }), KING),
    place(carpet(rx - lx, by - ly), `translate(${(lx + rx) / 2} ${ly})`),
    sparkles([
      [lx - 20, ly - 26, 7],
      [rx + 18, ly - 30, 6],
      [lx - 26, by - 16, 5],
    ]),
  ],
});
