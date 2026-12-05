import { PAL, hatch, tufts } from '../lib.mjs';
import { P_ARMS, P_LEGS, compose, fir, flower, place, prince, tree } from './characters.mjs';

// Rapunzel, 9: unable to see, the Prince wanders through fields and forests for a long, long time,
// his arms stretched out, feeling his way, under a little grey rain cloud and the wind.
const hills = 'M26 214C80 196 130 194 176 206C226 190 290 188 340 200C356 196 368 198 378 204';
const hillLines = 'M26 214C80 196 120 194 140 200M268 191C280 190 288 190 294 191';
const pathEdges = 'M150 296C168 272 186 256 206 244M250 296C238 272 230 256 222 244';
const pathFill = 'M150 296C168 272 186 256 206 244L222 244C230 256 238 272 250 296Z';
const cloud = 'M62 74C56 60 70 50 82 56C88 42 110 42 116 56C130 52 140 64 132 76C120 84 74 84 62 74Z';
const wind = 'M300 104c14 -6 28 -6 40 0c8 4 4 12 -2 10M290 124c18 -4 36 -2 50 4';

export default compose({
  title: 'The Prince wanders, feeling his way',
  seed: 8109,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M30 150C40 80 120 30 200 30C290 30 370 80 374 160C376 190 370 210 366 222L34 222C30 200 28 176 30 150Z' },
    { c: PAL.grey, o: 0.7, d: cloud },
    { c: PAL.green, o: 0.45, d: `${hills}L378 244L26 244Z` },
    { c: PAL.green, o: 0.5, d: 'M12 240C110 232 290 234 390 240C394 262 388 284 370 294C260 302 130 302 30 294C14 280 10 260 12 240Z' },
    { c: PAL.ochre, o: 0.45, d: pathFill },
  ],
  lines: [cloud],
  fine: [hillLines, pathEdges, wind, hatch(70, 90, 126, 90, 6, 14, 100, 3), tufts([[44, 268], [90, 284], [292, 270], [340, 286], [370, 258]], 9, 2)],
  parts: [
    place(fir(0.75), 'translate(58 246)'),
    place(fir(0.6), 'translate(92 240)'),
    place(tree(0.85), 'translate(338 248)'),
    flower(112, 272, 3, PAL.rose),
    flower(300, 288, 3, PAL.ochre),
    place(prince({ mood: 'closed', arms: P_ARMS.feel, legs: P_LEGS.walk, tilt: 5 }), 'translate(200 282) scale(1.45)'),
  ],
});
