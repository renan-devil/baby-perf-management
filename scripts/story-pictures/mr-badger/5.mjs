import { PAL, hatch } from '../lib.mjs';
import { moleWow } from '../river-bank/characters.mjs';
import { BADGER_ARMS, apples, at, badger, candle, compose, glow, honeyJar, merge, mole, moleScarf, nuts, place, root, sack, woodpile } from './characters.mjs';

// Mr Badger, 5: "Come, I shall show you my house." Badger lights a candle and leads the Mole through
// his underground storerooms: shelves of rosy apples, nuts and jars of golden honey, sacks of
// potatoes and great piles of firewood. Ooh! The Mole looks at it all with wide eyes.
const BT = 'translate(246 282) scale(1.35)';
const MT = 'translate(348 286) scale(1.4)';
const [cx, cy] = at(31, -92, BT);

// the earthen walls and floor, and the wooden shelves on the left and right
const floor = 'M0 262C100 260 300 264 400 262';
const floorLine = 'M0 262L190 261.6M304 262L316 262';
const shelf = (x0, x1, y) => `M${x0} ${y}L${x1} ${y}L${x1} ${y + 6}L${x0} ${y + 6}Z`;
const shelves = shelf(6, 176, 112) + shelf(6, 176, 178) + shelf(306, 400, 132);
const brackets = 'M24 118l0 10l8 -10M150 118l0 10l8 -10M24 184l0 10l8 -10M150 184l0 10l8 -10M330 138l0 10l8 -10';

export default compose({
  title: 'Badger’s storerooms',
  seed: 9505,
  washes: [
    { c: PAL.terracotta, o: 0.35, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.ochre, o: 0.35, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.terracotta, o: 0.45, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.slate, o: 0.15, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.terracotta, o: 0.8, d: shelves },
    ...glow(cx, cy, 130, 0.34),
  ],
  lines: [floorLine, shelves],
  fine: [brackets, hatch(20, 290, 380, 292, 6, 6, 168, 55)],
  parts: [
    root(118, -6, 46, 2),
    root(262, -6, 34, 5),
    apples([
      [20, 112],
      [34, 112, 'g'],
      [48, 112],
      [27, 101],
      [41, 101, 'g'],
      [62, 112],
    ]),
    place(nuts(7, 4), 'translate(100 112)'),
    place(honeyJar(), 'translate(150 112)'),
    place(honeyJar(), 'translate(30 178)'),
    place(honeyJar(), 'translate(58 178) scale(0.85)'),
    apples([
      [96, 178],
      [110, 178],
      [124, 178, 'g'],
      [103, 167],
      [117, 167],
    ]),
    place(honeyJar(), 'translate(156 178) scale(0.9)'),
    place(honeyJar(), 'translate(326 132)'),
    place(honeyJar(), 'translate(354 132) scale(0.85)'),
    place(nuts(6, 9), 'translate(384 132)'),
    place(woodpile(3, 5, 8), 'translate(68 264)'),
    place(sack(), 'translate(150 264) scale(1.05)'),
    place(merge(badger({ mood: 'happy', look: 1, arms: BADGER_ARMS.candle }), place(candle(), 'translate(30 -72) scale(1.2)')), BT),
    place(merge(mole({ mood: 'happy', look: -1 }), moleScarf(), moleWow()), MT),
  ],
});
