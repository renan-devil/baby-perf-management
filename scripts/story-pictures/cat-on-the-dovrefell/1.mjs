import { PAL } from '../lib.mjs';
import { at, compose, fir, HAND_LEAD, house, man, oval, place, whiteBear } from './characters.mjs';

// The Cat on the Dovrefell, 1 (cover): a man in a fur hat walks through the snowy mountains, leading a
// great big white bear on a rope towards a little wooden house.
const MAN = 'translate(258 266) scale(0.78)';
const BEAR = 'translate(110 262) scale(-0.64 0.64)';
const hand = at(MAN, ...HAND_LEAD);
const tie = at(BEAR, -46, -112);
const rope = `M${hand[0]} ${hand[1]}Q${(hand[0] + tie[0]) / 2} ${Math.max(hand[1], tie[1]) + 8} ${tie[0]} ${tie[1]}`;

// far-off mountains, above the bear's back; their outline stops behind the man's head
const peaks = 'M0 176L0 150L40 118L70 140L118 92L170 150L206 122L240 146L290 100L330 140L370 112L400 130L400 176C300 170 100 170 0 176Z';
const peakLine = 'M0 150L40 118L70 140L118 92L170 150L206 122L222 133M280 109L290 100L330 140L370 112L400 130';
const caps = 'M28 128L40 118L52 127L46 126L40 131L34 126ZM104 104L118 92L133 106L125 103L119 109L112 103ZM278 111L290 100L303 113L296 111L290 116L284 110ZM360 119L370 112L380 118L374 119L370 123Z';
const shadows = `${oval(122, 264, 82, 7)}${oval(260, 267, 32, 5)}${oval(338, 252, 52, 5)}`;

export default compose({
  title: 'The man and the great white bear',
  seed: 2412,
  washes: [
    { c: PAL.slate, o: 0.3, d: peaks },
    { c: PAL.sky, o: 0.35, d: peaks },
    { c: PAL.sky, o: 0.18, d: 'M0 236C100 230 300 232 400 230L400 300L0 300Z' },
    { c: PAL.sky, o: 0.35, d: shadows },
  ],
  whites: caps,
  fine: [peakLine, caps, 'M14 284c10 -3 20 -3 30 0M180 288c10 -3 20 -3 30 0M330 282c10 -3 20 -3 30 0'],
  parts: [
    place(fir(64), 'translate(22 252)'),
    place(fir(58), 'translate(388 248)'),
    place(house(), 'translate(334 252) scale(0.42)'),
    place(whiteBear({ collar: true }), BEAR),
    { fine: [rope] },
    place(man(), MAN),
  ],
});
