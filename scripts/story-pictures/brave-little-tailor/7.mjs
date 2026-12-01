import { PAL } from '../lib.mjs';
import { compose, king, place, soldier, tailor } from './characters.mjs';

// The Brave Little Tailor, 7: at the palace the little tailor stands proudly, hands on his hips,
// while the king and his soldier bend down to stare, amazed, at what is stitched on his belt.
const T = 'translate(108 280) scale(1.6)';
const K = 'translate(246 284) scale(1.45)';
const S = 'translate(342 282) scale(1.35)';
const carpet = 'M30 300L70 252L330 252L370 300Z';

export default compose({
  title: 'The king stares at the belt',
  seed: 4107,
  washes: [
    { c: PAL.ochre, o: 0.18, d: 'M0 0L400 0L400 252L0 252Z' },
    { c: PAL.red, o: 0.55, d: carpet },
    { c: PAL.ochre, o: 0.6, d: 'M30 300L70 252L78 252L40 300ZM370 300L330 252L322 252L360 300Z' },
  ],
  lines: ['M0 252L400 252', 'M30 300L70 252M370 300L330 252'],
  parts: [
    place(
      soldier({ mood: 'wowL', tilt: -10 }),
      S,
    ),
    place(
      king({
        mood: 'wowL',
        tilt: -16,
        arms: [
          [[-17, -98, 9], [-32, -84, 8.5], [-46, -62, 8]],
          [[17, -98, 9], [24, -84, 8.5], [26, -70, 8]],
        ],
      }),
      K,
    ),
    place(
      tailor({
        mood: 'proud',
        tilt: -8,
        arms: [
          [[-16, -84, 8], [-32, -68, 7.5], [-20, -52, 7]],
          [[16, -84, 8], [32, -68, 7.5], [20, -52, 7]],
        ],
      }),
      T,
    ),
  ],
});
