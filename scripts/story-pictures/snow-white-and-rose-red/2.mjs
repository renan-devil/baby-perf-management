import { PAL, hatch, transformPath } from '../lib.mjs';
import { bearHead, compose, mirror, oval, place, sister, snowflakes } from './characters.mjs';

// Snow-White and Rose-Red, 2: one snowy winter evening, Rose-Red opens the door, and a big black
// bear pushes his great furry head in! Rose-Red jumps back with her hands up, and Snow-White, behind
// her, claps her hands to her mouth. Snow is falling in the dark outside and lies on the bear's head.
const HEAD = 'translate(264 170) scale(1.75) translate(84 52)';
const ROSE = 'translate(116 280) scale(1.45)';
const SNOW = 'translate(38 276) scale(1.3)';

// the door opening (x 252..362) with the open door leaf folded back against the wall on the right
const jambL = 'M252 42L252 96M252 224L252 282';
const lintel = 'M246 40L368 40';
const jambR = 'M362 40L362 282';
const opening = 'M252 40L362 40L362 282L252 282Z';
// the bear's head (in the bear's own frame) cut out of the dark doorway, so his head is one colour
const headHole = transformPath(oval(-84, -52, 28, 27) + oval(-100, -80, 9.5, 9.5) + oval(-72, -83, 9.5, 9.5), HEAD);
const leaf = 'M362 44L394 20L394 298L362 282Z';
const floor = 'M0 282C80 280 180 283 252 282';
// the bear's shoulder and one front paw, still outside in the snow
const shoulder = 'M300 136C318 114 340 106 362 108';
const shoulderFill = 'M294 140C314 114 340 106 362 108L362 252C342 246 320 232 306 214Z';
// snow lying on his head and shoulder, and blown in over the doorstep
const snowOn = 'M246 124c4 -7 16 -9 21 -2c5 -5 14 -2 14 4c-9 4 -26 4 -35 -2ZM322 114c6 -6 18 -6 22 0c-7 3 -15 3 -22 0ZM262 274c12 -7 40 -7 52 0c-14 5 -38 5 -52 0Z';

export default compose({
  title: 'The bear at the door',
  seed: 452,
  washes: [
    { c: PAL.ochre, o: 0.18, d: 'M0 14C80 10 180 12 246 14L246 282L0 282Z' },
    { c: PAL.terracotta, o: 0.28, d: 'M0 282C80 280 180 283 252 282L252 298L0 298Z' },
    { c: PAL.slate, o: 0.5, d: opening + headHole, rule: 'evenodd' },
    { c: PAL.ink, o: 0.2, d: opening + headHole, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.75, d: leaf },
    { c: PAL.slate, o: 0.7, d: shoulderFill },
    { c: PAL.ink, o: 0.3, d: shoulderFill },
  ],
  lines: [jambL, lintel, jambR, leaf, floor, shoulder],
  fine: [
    'M372 80L372 250M382 70L382 262',
    'M368 160c4 -2 6 0 6 4',
    'M326 128l4 -6M346 122l4 -5M322 190l5 -3M344 206l5 -2',
    hatch(10, 292, 240, 292, 9, 10, 178, 4),
    // shake lines round Rose-Red: she jumps back
    'M62 120l-8 -5M58 136l-9 -1M68 104l-5 -7M168 120l8 -5M172 136l9 -1M164 104l5 -7',
  ],
  parts: [
    place(bearHead({ mood: 'kind' }), HEAD),
    { whites: [snowOn], fine: [snowOn] },
    snowflakes([
      [266, 56, 2.6], [290, 70, 2], [318, 54, 2.8], [346, 66, 2], [300, 88, 1.8], [272, 82, 2],
      [336, 92, 2.2], [270, 240, 2.2], [292, 256, 1.8], [330, 266, 2.2], [350, 238, 2], [320, 240, 2.4], [262, 228, 1.6],
    ]),
    place(
      sister({
        who: 'rose',
        mood: 'wow',
        tilt: 8,
        arms: [
          [[-9, -72, 6], [-22, -78, 5.5], [-27, -92, 5]],
          [[9, -72, 6], [22, -78, 5.5], [27, -92, 5]],
        ],
        legs: [
          [[-6, -16, 5], [-11, -8, 4.6], [-14, 0, 4.6]],
          [[6, -16, 5], [13, -12, 4.6], [15, -4, 4.6]],
        ],
      }),
      ROSE,
    ),
    place(
      sister({
        who: 'snow',
        mood: 'worried',
        tilt: 6,
        arms: [
          [[-9, -72, 6], [-15, -62, 5.5], [-4, -79, 5]],
          mirror([[-9, -72, 6], [-15, -62, 5.5], [-4, -79, 5]]),
        ],
      }),
      SNOW,
    ),
  ],
});
