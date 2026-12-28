import { PAL } from '../lib.mjs';
import { at, axe, CHOP_HANDS, choppingBlock, compose, fir, halvor, littleTroll, oval, place, rock, TROLL_POSES, woodpile } from './characters.mjs';

// The Cat on the Dovrefell, 5: a year later, a troll peeps out from behind a snowy rock and shouts
// "Do you still have your big cat?", and Halvor, chopping wood, calls back with a big grin.
const FLOOR = 264;
const HALVOR = `translate(126 ${FLOOR}) scale(0.95)`;
const hands = at(HALVOR, ...CHOP_HANDS);
const TS = 0.8;
const TROLL = `translate(316 ${FLOOR - 66}) scale(${TS})`;
const mouth = at(TROLL, 0, -46);
const shadows = `${oval(130, FLOOR + 2, 40, 5)}${oval(200, FLOOR + 2, 30, 4)}${oval(320, FLOOR + 1, 76, 6)}`;

export default compose({
  title: 'Do you still have your big cat?',
  seed: 1227,
  washes: [
    { c: PAL.sky, o: 0.18, d: `M0 ${FLOOR - 8}C100 ${FLOOR - 12} 300 ${FLOOR - 10} 400 ${FLOOR - 12}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.35, d: shadows },
  ],
  fine: [
    `M${mouth[0] - 44} ${mouth[1] - 22}l-16 -6M${mouth[0] - 46} ${mouth[1] - 8}l-18 0M${mouth[0] - 44} ${mouth[1] + 6}l-16 6`,
    'M164 156l12 -6M167 167l15 0M164 178l12 6',
    'M20 286c10 -3 20 -3 30 0M150 290c10 -3 20 -3 30 0M300 288c10 -3 20 -3 30 0',
  ],
  parts: [
    place(fir(52), `translate(234 ${FLOOR - 4})`),
    place(woodpile(), `translate(40 ${FLOOR})`),
    place(axe(), `translate(${hands[0]} ${hands[1]}) scale(0.95)`),
    place(halvor({ arms: 'chop', mood: 'grin' }), HALVOR),
    place(choppingBlock(), `translate(196 ${FLOOR + 2}) scale(0.9)`),
    place(littleTroll({ arms: TROLL_POSES.peep, mood: 'oops', cut: -40, look: [-3, 0] }), TROLL),
    place(rock(), `translate(320 ${FLOOR})`),
  ],
});
