import { PAL, hatch, zed } from '../lib.mjs';
import { bowl, compose, hedgehogBow, kitchen, merge, mole, oval, place, rat, table } from './characters.mjs';

// Mr Badger, 2: the Mole and the Rat, still sleepy, pad into the big kitchen through the passage
// (yaaawn), and there at the table, with bowls of hot porridge, are two little hedgehogs, who get
// down and bow politely (bow, bow): "Good morning!"
const MT = 'translate(62 282) scale(1.4)';
const RT = 'translate(146 280) scale(1.32)';

// the arched passage the friends come in by, on the left
const arch = 'M14 264L14 150C14 112 110 112 110 150L110 264';
const archIn = 'M22 264L22 152C22 122 102 122 102 152L102 264Z';

// the Rat rubs his eye with one paw (and yawns); the Mole yawns too
const ratArms = [
  [
    [-14, -55, 6.5],
    [-27, -66, 6],
    [-11, -80, 5.5],
  ],
  [
    [14, -55, 6.5],
    [20, -43, 6],
    [21, -33, 5.5],
  ],
];
const yawn = (x, y, rx, ry) => ({ fine: [oval(x, y, rx, ry)], washes: [{ c: PAL.red, o: 0.8, d: oval(x, y, rx, ry) }] });

// the hedgehogs have got down from the table to bow to the friends on the left
const H1 = 'translate(240 272) scale(0.9)';
const H2 = 'translate(304 270) scale(0.76)';

export default compose({
  title: 'Two little hedgehogs',
  seed: 9502,
  washes: [{ c: PAL.terracotta, o: 0.3, d: archIn }, { c: PAL.ochre, o: 0.3, d: archIn }],
  lines: [arch],
  fine: [hatch(20, 292, 380, 294, 6, 6, 168, 52), zed(30, 162, 9), zed(44, 146, 6)],
  parts: [
    kitchen({ fy: 264, hams: [190, 290], plates: [340, 368], shelfY: 116, gaps: [[14, 334]] }),
    place(merge(mole({ mood: 'smile' }), yawn(0, -40.4, 2.6, 2.8)), MT),
    place(merge(rat({ mood: 'smile', arms: ratArms, tail: false }), yawn(0, -66, 3, 3.4)), RT),
    place(hedgehogBow({ side: -1, bow: 18 }), H1),
    place(hedgehogBow({ side: -1, bow: 18 }), H2),
    table(334, 420, 200, { h: 34 }),
    place(bowl(), 'translate(362 214) scale(0.8)'),
  ],
});
