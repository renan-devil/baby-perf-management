import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { OW_HAND, apple, at, compose, oldWoman, place, snowWhite, windowWall } from './characters.mjs';

// Snow White, 8: the Queen comes back dressed up as an old farmer's wife and, through the window,
// holds out a shiny apple, red on one side and white on the other, to Snow White.
const FLIP = 'translate(400 0) scale(-1 1)';
const W = windowWall(300, 150); // flipped: the window is at x = 100
const OW = 'translate(282 282) scale(-1.5 1.5)';
const hand = at(OW_HAND[0], OW_HAND[1], OW);
const A = [hand[0] - 4, hand[1] - 16];
const ground = 'M184 281C240 283 320 279 400 282';

export default compose({
  title: 'Through the window, an old farmer’s wife holds out a shiny red apple',
  seed: 7308,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L400 300L184 300Z` }],
  lines: [ground],
  fine: [
    hatch(200, 290, 390, 294, 6, 6, 160, 3),
    tufts([[376, 282], [210, 282], [160, 300]], 10, 5),
    rays(A[0], A[1], 20, 28, 8, 6, 10),
    'M340 52q4 -4 8 0q4 -4 8 0M364 70q3 -3 6 0q3 -3 6 0',
  ],
  parts: [
    place(W.back, FLIP),
    place(
      snowWhite({
        mood: 'peep',
        upper: true,
        arms: [
          [[-13, -60, 7], [-16, -52, 6.5], [-17, -44, 6]],
          [[13, -60, 7], [24, -60, 6.5], [34, -64, 6]],
        ],
      }),
      'translate(96 238) scale(1.25)',
    ),
    place(W.front, FLIP),
    place(oldWoman({ apples: true }), OW),
    place(apple(), `translate(${A[0]} ${A[1]}) scale(1.5)`),
  ],
});
