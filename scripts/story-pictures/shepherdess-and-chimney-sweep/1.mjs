import { PAL, hatch } from '../lib.mjs';
import { compose, oval, place, shepherdess, sweep } from './characters.mjs';

// The Shepherdess and the Chimney-Sweep, 1 (cover): on the table under the old mirror, the little
// china shepherdess (golden shoes, pink dress, a rose at her waist, her little crook) and the little
// china chimney-sweep (black as coal, his ladder on his shoulder, his face pink and friendly) stand
// side by side on their round china bases, holding hands.
const TABLE = 268;
const table = `M0 ${TABLE}C120 ${TABLE - 4} 280 ${TABLE - 4} 400 ${TABLE}L400 300L0 300Z`;
// the oval mirror on the wall behind them, in a golden frame
const frame = oval(200, 60, 78, 50);
const glass = oval(200, 60, 67, 40);
const reflect = 'M150 46C158 36 168 30 180 28M156 58C162 50 170 44 178 42M246 82c6 -4 12 -10 15 -18';
const SH = `translate(168 ${TABLE + 8}) scale(1.55)`;
const SW = `translate(242 ${TABLE + 8}) scale(1.55)`;

export default compose({
  title: 'The Shepherdess and the Chimney-Sweep',
  seed: 9401,
  washes: [
    { c: PAL.ochre, o: 0.85, d: frame + glass, rule: 'evenodd' },
    { c: PAL.sky, o: 0.35, d: glass },
    { c: PAL.terracotta, o: 0.55, d: table },
    { c: PAL.ochre, o: 0.35, d: table },
  ],
  whites: '',
  lines: [frame, glass, `M0 ${TABLE}C120 ${TABLE - 4} 280 ${TABLE - 4} 400 ${TABLE}`],
  fine: [reflect, hatch(20, 290, 120, 292, 5, 10, 175, 4), hatch(300, 290, 390, 292, 4, 10, 175, 7)],
  parts: [place(sweep(), SW), place(shepherdess(), SH)],
});
