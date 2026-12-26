import { PAL, hatch, tufts } from '../lib.mjs';
import { at, bag, compose, dog, dumpling, momotaro, place } from './characters.mjs';

// Momotaro, 4: on the road, Momotaro holds out a round dumpling to the friendly Dog, who wags his tail.
const ground = 'M0 266C100 262 200 268 300 264C340 262 370 265 400 263';
const M = 'translate(138 268) scale(1.42)';
const giving = [[19, -96, 10], [30, -86, 9], [40, -76, 9], [46, -68, 9]];
const hand = at(46, -68, M);
const D = 'translate(326 268) scale(-1.4 1.4)';

export default compose({
  title: 'A dumpling for the Dog',
  seed: 74,
  washes: [
    { c: PAL.green, o: 0.28, d: 'M0 206C60 190 130 188 190 202C240 212 280 196 330 186C360 182 380 184 400 188L400 264L0 264Z' },
    { c: PAL.ochre, o: 0.42, d: 'M0 262C100 258 200 264 300 260C340 258 370 261 400 259L400 296C300 300 100 298 0 296Z' },
  ],
  lines: [ground],
  fine: [
    hatch(14, 282, 386, 284, 12, 8, 172, 8),
    tufts([[20, 265], [96, 265], [240, 266], [384, 263]], 9, 8),
    // the tail wags
    'M376 152q-3 -8 0 -14M388 148q2 -7 8 -10',
  ],
  parts: [
    place(bag(), `${M} translate(-28 -34) scale(0.78)`),
    place(
      momotaro({
        mood: 'happy',
        look: 1.3,
        tilt: 6,
        arms: [[[-19, -96, 10], [-25, -82, 9], [-28, -68, 9], [-28, -60, 9]], giving],
      }),
      M,
    ),
    place(dumpling(10), `translate(${hand[0] + 3} ${hand[1] - 13})`),
    place(dog({ mouth: 'open' }), D),
  ],
});
