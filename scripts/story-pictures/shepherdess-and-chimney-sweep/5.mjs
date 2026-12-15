import { PAL, hatch } from '../lib.mjs';
import { compose, grandfather, place, shepherdess, sweep } from './characters.mjs';

// The Shepherdess and the Chimney-Sweep, 5: back on the table, the old china grandfather has been glued
// back together (you can see the cracks, and the little metal staple in his neck), so he cannot nod
// any more; and the little shepherdess and the chimney-sweep stand happily side by side, holding hands.
const TABLE = 268;
const table = `M0 ${TABLE}C120 ${TABLE - 4} 280 ${TABLE - 4} 400 ${TABLE}L400 300L0 300Z`;
const GF = `translate(104 ${TABLE + 6}) scale(1.22)`;
const SH = `translate(250 ${TABLE + 8}) scale(1.4)`;
const SW = `translate(318 ${TABLE + 8}) scale(1.4)`;

export default compose({
  title: 'Side by side again',
  seed: 9405,
  washes: [
    { c: PAL.terracotta, o: 0.55, d: table },
    { c: PAL.ochre, o: 0.35, d: table },
  ],
  lines: [`M0 ${TABLE}C120 ${TABLE - 4} 280 ${TABLE - 4} 400 ${TABLE}`],
  fine: [hatch(20, 290, 160, 292, 6, 10, 175, 4), hatch(220, 292, 390, 292, 6, 10, 175, 7)],
  parts: [
    place(grandfather({ mended: true }), GF),
    place(sweep({ mood: 'joy' }), SW),
    place(shepherdess({ mood: 'joy' }), SH),
  ],
});
