import { PAL, hatch } from '../lib.mjs';
import { castle, compose, dancer, place, pond, soldier } from './characters.mjs';

// The Steadfast Tin Soldier, 1 (cover): on the table, the little one-legged tin soldier stands very
// straight on his one leg and gazes at the paper dancer, who stands on her tiptoe in the big door of
// the paper castle, beside its mirror pond with two wax swans.
const table = 'M0 236C120 232 280 232 400 236L400 300L0 300Z';

export default compose({
  title: 'The Steadfast Tin Soldier',
  seed: 9101,
  washes: [
    { c: PAL.ochre, o: 0.45, d: table },
    { c: PAL.terracotta, o: 0.18, d: table },
  ],
  fine: [
    hatch(140, 292, 260, 294, 6, 10, 175, 4),
    hatch(350, 290, 396, 292, 3, 9, 178, 6),
  ],
  parts: [
    place(castle(), 'translate(272 250) scale(1.25)'),
    place(dancer({ look: -1 }), 'translate(272 248) scale(0.75)'),
    place(pond(), 'translate(306 277) scale(0.8)'),
    place(soldier({ look: 1 }), 'translate(80 292) scale(1.25)'),
  ],
});
