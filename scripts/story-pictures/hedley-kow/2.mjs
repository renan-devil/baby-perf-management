import { rays, tufts } from '../lib.mjs';
import { W_ARMS, compose, lane, lid, oldWoman, place, pot, twinkle } from './characters.mjs';

// The Hedley Kow, 2: she lifts the lid, just to have a peek, and the pot is full to the brim with
// shiny gold coins! Clink, clink, glitter, glitter. "Oh, my goodness me!"
const W = 'translate(112 270) scale(1.35)';
const P = 'translate(270 268) scale(1.15)';
// the lid, held up in her right hand (at 56, -104 in her own drawing)
const L = 'translate(228 108) rotate(-28) scale(1.05)';

export default compose({
  title: 'The pot is full of gold coins',
  seed: 7102,
  parts: [
    lane(262, { sun: false }),
    // glitter, glitter: rays shining up out of the pot
    { fine: [rays(270, 158, 52, 76, 13, 5, -90)] },
    place(pot({ inside: 'gold' }), P),
    place(oldWoman({ mood: 'wow', tilt: 6, arms: W_ARMS.lid, shawl: true }), W),
    place(lid(), L),
    twinkle(222, 150, 7),
    twinkle(330, 110, 10),
    twinkle(300, 66, 7),
    { fine: [tufts([[214, 268], [232, 270], [326, 270], [344, 268], [24, 266], [380, 264]], 11, 4)] },
  ],
});
