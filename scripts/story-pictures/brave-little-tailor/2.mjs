import { PAL, tufts } from '../lib.mjs';
import { compose, flyBelt, merge, place, tailor } from './characters.mjs';

// The Brave Little Tailor, 2: "Seven at one blow!" Chin up and very proud, the little tailor holds
// high the wide belt he has stitched with seven little flies, before he ties it on.
const T = 'translate(200 286) scale(1.5)';
const sparkles = 'M-58 -168l-8 -6M-60 -152l-10 0M-58 -136l-8 6M58 -168l8 -6M60 -152l10 0M58 -136l8 6';

export default compose({
  title: 'Seven at one blow!',
  seed: 4102,
  washes: [
    { c: PAL.sky, o: 0.22, d: 'M0 0L400 0L400 280L0 280Z' },
    { c: PAL.green, o: 0.5, d: 'M0 280C120 274 280 276 400 280L400 300L0 300Z' },
  ],
  lines: ['M0 280C120 274 280 276 400 280'],
  fine: [tufts([[70, 290], [104, 296], [300, 290], [340, 296]], 10, 21)],
  parts: [
    place(
      merge(
        tailor({
          mood: 'proud',
          tilt: -6,
          belt: false,
          legs: [
            { pts: [[-8, -46, 10], [-13, -27, 9.5], [-18, -8, 9]], dir: -1 },
            { pts: [[8, -46, 10], [13, -27, 9.5], [18, -8, 9]], dir: 1 },
          ],
          arms: [
            [[-16, -84, 8], [-34, -104, 7.5], [-42, -134, 7]],
            [[16, -84, 8], [34, -104, 7.5], [42, -134, 7]],
          ],
        }),
        flyBelt(-50, 50, -146, 20, 6),
        { fine: [sparkles] },
      ),
      T,
    ),
  ],
});
