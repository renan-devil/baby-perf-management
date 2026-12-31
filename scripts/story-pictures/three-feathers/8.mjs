import { PAL } from '../lib.mjs';
import { TURNIP_HITCH, Y_ARMS, at, compose, littleToad, mouse, place, toad, turnip, youth } from './characters.mjs';

// The Three Feathers, 8: for the most beautiful bride, the Toad gives Dummling a big hollow yellow
// turnip, like a little cart, with six tiny mice tied to the front, squeak, squeak! The littlest
// toad, with her red bow, sits inside. Dummling scratches his head: "Is this… it?"
const TOAD = 'translate(64 270) scale(0.76)';
const TURNIP = 'translate(196 284) scale(1.2)';
// Dummling stands just behind the turnip, seen from his hips up
const DUM = 'translate(150 284) scale(1.45)';
const SEAT = [28, -55];
const [sx, sy] = at(SEAT[0], SEAT[1], TURNIP);
const [hx, hy] = at(TURNIP_HITCH[0], TURNIP_HITCH[1], TURNIP);
// six mice in two rows of three, running to the right
const MICE = [
  [292, 266],
  [328, 266],
  [364, 266],
  [298, 291],
  [334, 291],
  [370, 291],
];
// the reins run from the front of the turnip to each mouse's back
const reins = MICE.map(([x, y]) => `M${hx} ${hy}C${hx + 12} ${hy + 4} ${x - 20} ${y - 14} ${x - 4} ${y - 11}`).join('');

const floor = 'M0 262C100 258 300 258 400 262';

export default compose({
  title: 'The Toad gives Dummling a turnip cart pulled by six mice',
  seed: 3108,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M0 70C60 30 140 16 210 18C290 20 360 40 400 70L400 262L0 262Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M0 0L400 0L400 70C360 40 290 20 210 18C140 16 60 30 0 70Z' },
    { c: PAL.ochre, o: 0.2, d: `${floor}L400 300L0 300Z` },
  ],
  lines: ['M0 70C60 30 140 16 210 18C290 20 360 40 400 70'],
  fine: [reins, 'M20 288q20 -3 40 0'],
  parts: [
    place(toad({ mood: 'happy', look: [2, 0], arm: 'out' }), TOAD),
    place(youth({ mood: 'puzzled', look: [1.4, 0.8], arms: Y_ARMS.scratch, tilt: 6, crop: -48 }), DUM),
    place(turnip({ seat: true, at: SEAT[0] }), TURNIP),
    place(littleToad({ look: [2, -1], bow: true, s: 0.46 }), `translate(${sx} ${sy + 2})`),
    ...MICE.map(([x, y]) => place(mouse(), `translate(${x} ${y}) scale(0.95)`)),
      ],
});
