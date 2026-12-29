import { PAL, tufts } from '../lib.mjs';
import { CAT_ARMS, cat, compose, henhouse, place } from './characters.mjs';

// The Cat and the Hens, 2: dressed as the Doctor, the Cat knocks at the henhouse door with her bag
// in her other paw, smiling her sweetest smile, but her long striped tail sticks out from under her
// coat, swish, swish. Through a crack in the planks, one round hen's eye peeps out at her.
const CAT = 'translate(172 272) scale(1.4)';
const HOUSE = 'translate(300 272) scale(1.34)';
const ground = 'M0 262C100 256 220 260 300 262C350 263 380 260 400 259L400 300L0 300Z';

export default compose({
  title: 'The Cat knocks at the henhouse door',
  seed: 6102,
  washes: [{ c: PAL.green, o: 0.42, d: ground }],
  lines: ['M0 262C40 259 70 258 90 259'],
  fine: [
    // knock, knock: marks round her paw at the door
    'M262 150l6 -6M266 162l8 0M254 143l1 -8',
    tufts([[20, 270], [110, 288], [380, 282], [240, 292]], 11, 7),
  ],
  parts: [
    place(henhouse({ peep: true }), HOUSE),
    place(cat({ mood: 'sweet', arms: [CAT_ARMS.bagLeft, CAT_ARMS.knock], bag: 'left', feet: 'stand', tail: 'out', tilt: 6 }), CAT),
  ],
});
