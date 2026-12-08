import { PAL, hatch, tufts } from '../lib.mjs';
import { STRANGER_BEND, TOM_ARMS, at, compose, oval, place, stranger, strangerHand, tom } from './characters.mjs';

// Tom Thumb, 4: evening in a ploughed field. Tom has darted between the clods of earth and ducks down
// a mouse hole, only his head and waving arm still showing; the two strangers bend over it and poke
// at it with their sticks, in vain.
const HOLE = [204, 252];
const LEAN = 32;
const ST1 = 'translate(60 282) scale(1)';
const ST2 = 'translate(350 286) scale(-1 1)';
// where each stranger's hand ends up once he bends over (lean turns him about STRANGER_BEND)
const hand = (t) => at(...strangerHand('reach', 1), `${t} rotate(${LEAN} ${STRANGER_BEND[0]} ${STRANGER_BEND[1]})`);
const [h1x, h1y] = hand(ST1);
const [h2x, h2y] = hand(ST2);
const stick1 = `M${h1x - 6} ${h1y - 8}L${HOLE[0] - 18} ${HOLE[1] - 4}`;
const stick2 = `M${h2x + 6} ${h2y - 8}L${HOLE[0] + 22} ${HOLE[1] - 2}`;

const hole = oval(HOLE[0], HOLE[1] + 4, 20, 8);
const clods = [
  oval(150, 252, 18, 10),
  oval(258, 254, 20, 11),
  oval(118, 284, 24, 12),
  oval(292, 288, 26, 12),
  oval(210, 280, 16, 8),
  oval(40, 262, 20, 9),
  oval(370, 262, 18, 9),
].join('');
const furrows = 'M0 224C100 218 300 218 400 222M0 240C120 234 280 234 400 238';

export default compose({
  title: 'Tom Thumb: down the mouse hole',
  seed: 74,
  washes: [
    // the evening sky, and the low sun
    { c: PAL.rose, o: 0.22, d: 'M0 0L400 0L400 150C300 140 100 140 0 150Z' },
    { c: PAL.ochre, o: 0.3, d: 'M0 150C100 140 300 140 400 150L400 210L0 210Z' },
    { c: PAL.ochre, o: 0.85, d: oval(206, 200, 30, 26) },
    { c: PAL.terracotta, o: 0.45, d: 'M0 210C100 204 300 204 400 208L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.55, d: clods },
    { c: PAL.ink, o: 0.2, d: clods },
    { c: PAL.ink, o: 0.9, d: hole },
  ],
  lines: ['M0 210C100 204 300 204 400 208', clods, stick1, stick2],
  fine: [furrows, hatch(20, 268, 380, 270, 10, 6, 160, 5), tufts([[60, 214], [180, 212], [270, 214]], 6, 3)],
  parts: [
    place(stranger('hat', { mood: 'cross', look: 1, arms: ['down', 'reach'], legs: ['walkB', 'stand'], lean: LEAN }), ST1),
    place(stranger('bowler', { mood: 'cross', look: 1, arms: ['down', 'reach'], legs: ['walkB', 'stand'], lean: LEAN }), ST2),
    place(tom({ arms: TOM_ARMS.wave, mood: 'happy', upper: true, glow: true }), `translate(${HOLE[0]} ${HOLE[1] + 12}) scale(0.85)`),
  ],
});
