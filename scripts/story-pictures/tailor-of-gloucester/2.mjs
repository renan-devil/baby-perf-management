import { PAL, hatch, rays } from '../lib.mjs';
import { basket, coin, compose, place, shopFront, shopSign, simpkin, snowFlakes, tailor } from './characters.mjs';

// The Tailor of Gloucester, 2: at the door of his shop the old tailor gives Simpkin his very last
// coin, to go and buy bread, milk, sausages and a skein of cherry-coloured silk twist. Snow is falling.
const ground = 'M0 266C90 263 200 268 300 265C340 264 370 266 400 265';
const snow = 'M0 264C100 261 200 266 300 263C340 262 370 264 400 263L400 296C300 298 100 297 0 296Z';
const arms = [
  [[-20, -104, 10], [-25, -88, 9], [-27, -72, 9], [-26, -62, 9]],
  [[20, -104, 10], [36, -96, 9], [52, -92, 9], [66, -94, 9]],
];

export default compose({
  title: 'His very last coin',
  seed: 31,
  washes: [
    { c: PAL.slate, o: 0.16, d: 'M200 20C260 8 360 10 392 30C398 120 396 200 396 262L200 262Z' },
    { c: PAL.sky, o: 0.22, d: snow },
  ],
  lines: [ground],
  fine: [
    hatch(30, 280, 380, 282, 10, 8, 172, 6),
    rays(190, 165, 11, 17, 8, 3),
    snowFlakes([[240, 40], [290, 70], [350, 40], [380, 100], [320, 120], [256, 108], [372, 170], [300, 170], [228, 150], [350, 220], [270, 30], [390, 240]], 3),
  ],
  parts: [
    shopFront({ x0: -100, x1: 70, open: true, withWindow: false }),
  ].map((p) => place(p, 'translate(120 264)')).concat([
    place(shopSign(), 'translate(190 70)'),
    place(tailor({ mood: 'happy', tilt: 8, arms }), 'translate(120 262)'),
    place(coin(7.5), 'translate(190 165)'),
    place(simpkin({ pose: 'sit', mood: 'up' }), 'translate(236 266) scale(-1.15 1.15)'),
    place(basket(), 'translate(294 266)'),
  ]),
});
