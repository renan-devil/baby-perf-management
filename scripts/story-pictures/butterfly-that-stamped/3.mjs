import { PAL } from '../lib.mjs';
import { at, butterfly, compose, FINGERTIP, kingArm, kingHead, place, raisedHand } from './characters.mjs';

// The Butterfly That Stamped, 3: the little Butterfly sits on King Suleiman's raised finger, shy
// and pink to the tips of his wings, while the King looks at him kindly.
const H = 'translate(296 214) scale(1.3)';
const [tx, ty] = at(...FINGERTIP, H);
const shoulders = 'M10 300C14 272 34 258 62 252M182 252C204 258 218 270 226 288';

export default compose({
  title: 'The Butterfly sits on the King’s finger',
  seed: 413,
  washes: [{ c: PAL.sky, o: 0.75, d: 'M10 300C14 272 34 258 62 252L182 252C204 258 218 270 226 288L232 300Z' }],
  lines: [shoulders],
  fine: [
    // he is so shy he glows: little warm marks round him
    `M${tx - 58} ${ty - 68}l-9 -4M${tx - 60} ${ty - 44}l-10 0M${tx + 58} ${ty - 68}l9 -4M${tx + 60} ${ty - 44}l10 0`,
  ],
  parts: [
    kingArm([
      [196, 300, 40],
      [246, 294, 36],
      [284, 282, 32],
      [296, 262, 30],
    ], 0),
    place(raisedHand(), H),
    place(kingHead({ mood: 'kind' }), 'translate(122 160) scale(1.95)'),
    place(butterfly({ mood: 'shy', legs: 'sit', arms: 'shy', blush: true }), `translate(${tx} ${ty + 4}) scale(0.72)`),
  ],
});
