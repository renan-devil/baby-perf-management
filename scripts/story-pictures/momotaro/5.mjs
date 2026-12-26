import { PAL, hatch, tufts } from '../lib.mjs';
import { cart, compose, momotaro, ogre, pheasant, place } from './characters.mjs';

// Momotaro, 5: on Ogre Island, the big red Ogre King bows and says sorry, next to a cart full of rice
// sacks and treasures; Momotaro stands by with his hands on his hips, and the Pheasant sits on the cart.
const ground = 'M0 266C100 262 200 268 300 264C340 262 370 265 400 263';
// a grey rock of Ogre Island behind Momotaro

export default compose({
  title: 'The Ogre King says sorry',
  seed: 86,
  washes: [
    { c: PAL.grey, o: 0.6, d: 'M8 266C6 252 16 244 28 248C36 240 50 246 50 266Z' },
    { c: PAL.grey, o: 0.45, d: 'M0 262C100 258 200 264 300 260C340 258 370 261 400 259L400 296C300 300 100 298 0 296Z' },
  ],
  lines: [ground, 'M8 266C6 252 16 244 28 248C36 240 50 246 50 266'],
  fine: [
    hatch(14, 282, 386, 284, 12, 8, 172, 9),
    tufts([[110, 266], [256, 266], [392, 263]], 8, 9),
  ],
  parts: [
    place(
      momotaro({
        mood: 'happy',
        look: 1.2,
        arms: [
          [[-19, -96, 10], [-31, -86, 9], [-34, -74, 9], [-26, -66, 9]],
          [[19, -96, 10], [31, -86, 9], [34, -74, 9], [26, -66, 9]],
        ],
      }),
      'translate(70 268) scale(1.3)',
    ),
    place(cart(), 'translate(326 268)'),
    place(pheasant(), 'translate(318 151) scale(-0.8 0.8)'),
    place(ogre({ pose: 'bow', mood: 'sorry' }), 'translate(200 268) scale(1.2)'),
  ],
});
