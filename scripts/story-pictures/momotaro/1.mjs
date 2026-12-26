import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { MONKEY, at, banner, compose, dog, momotaro, monkey, pheasant, place } from './characters.mjs';

// Momotaro, 1 (cover): Momotaro marches along the road with his peach banner, followed by the Dog,
// the Monkey and the Pheasant.
const ground = 'M0 262C80 258 170 264 260 260C320 257 360 261 400 259';
const M = 'translate(326 264) scale(1.12)';
const moArms = [
  [[-19, -96, 10], [-26, -84, 9], [-31, -72, 9], [-33, -64, 9]],
  [[19, -96, 10], [28, -88, 9], [33, -78, 9], [34, -72, 9]],
];
const hand = at(34, -72, M);

export default compose({
  title: 'Momotaro and his friends',
  seed: 41,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 214C60 196 120 194 170 208C200 214 220 214 250 206C300 188 360 186 400 196L400 262L0 262Z' },
    { c: PAL.ochre, o: 0.4, d: 'M0 258C80 254 170 260 260 256C320 253 360 257 400 255L400 290C300 294 100 292 0 290Z' },
    { c: PAL.ochre, o: 0.7, d: 'M40 56a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z' },
  ],
  lines: [ground],
  fine: [
    rays(54, 56, 19, 28, 10, 4),
    hatch(14, 278, 386, 280, 12, 8, 170, 4),
    tufts([[14, 262], [150, 262], [250, 261], [386, 259]], 9, 6),
  ],
  parts: [
    place(pheasant({ pose: 'fly' }), 'translate(150 136) rotate(-8) scale(1.05)'),
    place(monkey({ pose: MONKEY.walk }), 'translate(74 236) scale(1.55)'),
    place(dog({ mouth: 'open' }), 'translate(186 264) scale(1.02)'),
    place(banner(200), `translate(${hand[0]} ${hand[1] + 44}) scale(-1 1)`),
    place(momotaro({ legs: 'march', arms: moArms, look: 1.2 }), M),
  ],
});
