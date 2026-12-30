import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, flowers, place, portlyCurled, zzz } from './characters.mjs';

// The Piper at the Gates of Dawn, 7: and there, in the soft grass, curled up as round as a ball, lies a
// little fat baby otter, fast asleep and smiling (snore, snore). It is Portly!
const PT = 'translate(206 240) scale(2.15)';

// the soft grass all round him, in the first golden light of the morning
const grass = 'M-10 76C100 70 300 76 410 68L410 310L-10 310Z';

export default compose({
  title: 'Little Portly fast asleep',
  seed: 9707,
  washes: [
    { c: PAL.green, o: 0.5, d: grass },
    { c: PAL.ochre, o: 0.25, d: 'M-10 -10L410 -10L410 110C300 118 100 112 -10 120Z' },
  ],
  fine: [
    zzz(352, 112, 12),
    tufts(
      [
        [30, 100],
        [130, 86],
        [270, 84],
        [390, 130],
        [36, 250],
        [70, 290],
        [360, 260],
        [330, 296],
        [140, 296],
        [250, 290],
      ],
      14,
      71,
    ),
    'M-10 76C100 70 300 76 410 68',
    hatch(20, 200, 60, 204, 3, 6, 160, 3),
    hatch(340, 200, 390, 204, 3, 6, 160, 5),
  ],
  parts: [
    place(portlyCurled(), PT),
    flowers([
      [40, 210, PAL.rose, 1.1],
      [90, 286, PAL.ochre, 1],
      [360, 230, PAL.rose, 1],
      [300, 296, PAL.sky, 0.9],
      [376, 170, PAL.ochre, 0.9],
    ]),
  ],
});
