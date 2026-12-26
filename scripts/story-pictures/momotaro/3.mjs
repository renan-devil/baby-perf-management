import { PAL, hatch, tufts } from '../lib.mjs';
import { bag, compose, momotaro, oldWoman, place } from './characters.mjs';

// Momotaro, 3: in front of the little house, the old woman gives Momotaro, now big and strong, a bag
// of millet dumplings for his journey.
const ground = 'M0 266C100 263 200 268 300 264C340 263 370 265 400 264';
// the corner of the house on the left: a thatched roof and a wooden wall with a doorway
const roof = 'M-4 70C20 66 50 74 70 92C60 96 40 92 20 94C10 95 2 96 -4 96';
const wall = 'M6 96L8 264M56 95L58 264';
const door = 'M20 264L20 150L46 150L46 264';

export default compose({
  title: 'Dumplings for the journey',
  seed: 63,
  washes: [
    { c: PAL.ochre, o: 0.35, d: 'M0 262C100 259 200 264 300 260C340 259 370 261 400 260L400 296C300 300 100 298 0 296Z' },
    { c: PAL.ochre, o: 0.65, d: `${roof}Z` },
    { c: PAL.terracotta, o: 0.35, d: 'M4 96L56 95L58 264L8 264Z' },
    { c: PAL.slate, o: 0.45, d: 'M20 264L20 150L46 150L46 264Z' },
  ],
  lines: [ground, roof, wall],
  fine: [
    door,
    hatch(4, 80, 60, 88, 9, 10, 100, 6),
    hatch(84, 282, 386, 284, 10, 8, 172, 5),
    tufts([[80, 266], [196, 266], [338, 264], [390, 264]], 9, 7),
  ],
  parts: [
    place(
      oldWoman({
        mood: 'happy',
        look: 1,
        tilt: 4,
        arms: [
          [[-18, -92, 11], [-23, -78, 10], [-25, -64, 10], [-25, -56, 10]],
          [[18, -92, 11], [30, -88, 10], [40, -84, 10], [48, -80, 10]],
        ],
      }),
      'translate(122 266) scale(1.2)',
    ),
    place(bag(), 'translate(200 188) scale(1.45)'),
    place(
      momotaro({
        mood: 'happy',
        look: -1.2,
        tilt: -4,
        arms: [
          [[-19, -96, 10], [-28, -88, 9], [-34, -82, 9], [-37, -77, 9]],
          [[19, -96, 10], [31, -86, 9], [34, -74, 9], [26, -66, 9]],
        ],
      }),
      'translate(272 266) scale(1.27)',
    ),
  ],
});
