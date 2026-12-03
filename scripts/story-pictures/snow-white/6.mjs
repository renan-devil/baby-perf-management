import { PAL, hatch, tufts } from '../lib.mjs';
import { SW_HEAD, compose, oldWoman, OW_HAND, place, ribbons, snowWhite, windowWall } from './characters.mjs';

// Snow White, 6: the Queen, dressed up as an old pedlar woman, holds out pretty ribbons at the
// cottage window, and Snow White looks out.
const W = windowWall(300, 150);
const OW = 'translate(118 282) scale(1.5)';
const hand = [118 + OW_HAND[0] * 1.5, 282 + OW_HAND[1] * 1.5];
const ground = 'M0 282C60 279 140 283 216 281';

export default compose({
  title: 'The Queen, dressed up as an old pedlar woman, holds out ribbons at the cottage window',
  seed: 7306,
  washes: [{ c: PAL.green, o: 0.4, d: 'M0 282C60 279 140 283 216 281L216 300L0 300Z' }],
  lines: [ground],
  fine: [hatch(10, 290, 200, 294, 6, 6, 160, 3), tufts([[24, 282], [190, 282], [240, 300]], 10, 5), 'M30 60q4 -4 8 0q4 -4 8 0M60 44q3 -3 6 0q3 -3 6 0'],
  parts: [
    W.back,
    place(
      snowWhite({
        mood: 'peepL',
        upper: true,
        arms: [
          [[-13, -60, 7], [-20, -54, 6.5], [-26, -50, 6]],
          [[13, -60, 7], [16, -52, 6.5], [17, -44, 6]],
        ],
      }),
      'translate(304 238) scale(1.25)',
    ),
    W.front,
    place(oldWoman(), OW),
    ribbons(hand[0], hand[1] + 2),
  ],
});
