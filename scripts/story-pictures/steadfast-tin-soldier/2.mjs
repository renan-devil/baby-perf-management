import { PAL, hatch, transformPath } from '../lib.mjs';
import { child, compose, place, soldier } from './characters.mjs';

// The Steadfast Tin Soldier, 2: it is the little boy's birthday. He lifts the lid of a wooden box full
// of tin soldiers in red jackets; three of them already stand on the table, two on two legs and the
// last one on just one leg.
const BOY = 'translate(66 270) scale(1.6)';
const table = 'M0 206C120 202 280 202 400 206L400 300L0 300Z';

// the open box (its front face) and the lid the boy holds up
const box = 'M118 214L250 214L250 270L118 270Z';
const boxBand = 'M118 226L250 226M118 258L250 258';
const LID = 'translate(26 92) rotate(-24)';
const lidD = transformPath('M-6 -12L66 -12L66 8L-6 8Z', LID);
const lidEdge = transformPath('M-6 -4L66 -4', LID);
const inBox = [146, 172, 198, 224].map((x) => place(soldier({ boat: true, look: -0.6 }), `translate(${x} ${214 + 46 * 0.5}) scale(0.5)`));
const row = [
  place(soldier({ twoLegs: true }), 'translate(282 290) scale(0.72)'),
  place(soldier({ twoLegs: true }), 'translate(324 290) scale(0.72)'),
  place(soldier(), 'translate(368 290) scale(0.72)'),
];

export default compose({
  title: 'The box of tin soldiers',
  seed: 9102,
  washes: [
    { c: PAL.ochre, o: 0.45, d: table },
    { c: PAL.terracotta, o: 0.18, d: table },
    { c: PAL.terracotta, o: 0.75, d: box },
    { c: PAL.ochre, o: 0.35, d: box },
    { c: PAL.terracotta, o: 0.7, d: lidD },
  ],
  lines: [box, lidD],
  once: `<path d="${lidEdge}"/>`,
  fine: [boxBand, hatch(20, 292, 120, 294, 5, 10, 175, 4), 'M150 242l20 0M200 246l18 0'],
  parts: [
    place(
      child({
        who: 'boy',
        mood: 'joy',
        upper: true,
        arms: [
          [[-11, -74, 7], [-22, -92, 6.5], [-26, -112, 6]],
          [[11, -74, 7], [24, -60, 6.5], [36, -46, 6]],
        ],
      }),
      BOY,
    ),
    ...inBox,
    ...row,
  ],
});
