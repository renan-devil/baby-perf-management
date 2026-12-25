import { PAL, hatch } from '../lib.mjs';
import { CART_TOP, at, compose, cart, cutOut, elisaKnitting, farSwan, place, shirtStack } from './characters.mjs';

// The Wild Swans, 9: early in the morning, Elisa sits in a wooden cart, not saying a word. Ten
// green nettle shirts lie finished beside her, and she knits the eleventh as fast as she can.
// Click, click, click! Far away in the sky, white swans are coming.
const C = 'translate(196 226) scale(1.2)';
const [, top] = at(0, CART_TOP, C);
const ES = 1.35;
const E = `translate(166 ${top + 50 * ES}) scale(${ES})`;
const clicks = 'M122 128l-8 -6M120 140l-10 0M124 116l-5 -9M210 116l5 -9M214 128l8 -6M216 140l10 0';
const ground = 'M0 275C80 271 180 276 260 273C320 271 360 274 400 272';

export default compose({
  title: 'Elisa knits the last shirt in the cart',
  seed: 7109,
  washes: [
    { c: PAL.sky, o: 0.3, d: `M0 0L400 0L400 275L0 275Z${cutOut('elisa', E, 0, top)}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: 'M0 273C80 269 180 274 260 271C320 269 360 272 400 270L400 300L0 300Z' },
  ],
  lines: [ground],
  fine: [clicks, hatch(10, 290, 390, 290, 10, 6, 170, 3)],
  parts: [
    farSwan(330, 40, 1.4),
    farSwan(362, 30, 1.2),
    farSwan(352, 58, 1.1),
    place(cart(), C),
    place(shirtStack(10), `translate(252 ${top - 1}) scale(1.1)`),
    place(elisaKnitting({ mood: 'happy', look: 0 }), E),
  ],
});
