import { PAL, tufts } from '../lib.mjs';
import { RB_PLAIT, WIN_SILL, at, bez, compose, fir, moon, place, plait, prince, rapunzelBust, star, tower } from './characters.mjs';

// Rapunzel, 5: one evening the Prince climbs up Rapunzel's long golden plait, hand over hand, to her
// window at the top of the tower, while she leans out and watches him come.
const H = 196;
const S = 1.1;
const TT = `translate(128 282) scale(${S})`;
const [sx, sy] = at(...WIN_SILL(H), TT);
const BT = `translate(${sx} ${sy}) scale(${S}) `;
const [px, py] = at(...RB_PLAIT, BT);
const X = sx + 40; // the plait falls just clear of the tower's narrow shaft
const fall = [
  ...bez([px, py], [px + 6, py + 4], [X - 4, sy - 4], [X, sy + 6], 4),
  ...bez([X, sy + 6], [X + 1, 190], [X - 1, 240], [X, 270], 12).slice(1),
  ...bez([X, 270], [X + 1, 278], [X + 8, 283], [X + 22, 281], 3).slice(1),
];
const PS = 0.86;
const PT = `translate(${X + 24 * PS} ${262}) scale(${PS})`;

const ground = 'M16 282C120 278 280 278 384 282';

export default compose({
  title: 'The Prince climbs up the plait',
  seed: 8105,
  washes: [
    { c: PAL.slate, o: 0.3, d: 'M30 160C30 70 110 14 200 14C292 14 372 70 372 160C372 210 366 240 362 282L38 282C34 240 30 210 30 160Z' },
    { c: PAL.rose, o: 0.25, d: 'M30 220C40 180 120 170 200 170C290 170 360 180 372 220L366 282L34 282Z' },
    { c: PAL.ochre, o: 0.9, d: moon(300, 64, 14) },
    { c: PAL.green, o: 0.5, d: 'M14 282C110 274 290 274 388 282C392 288 384 294 366 297C260 302 130 302 34 297C16 294 10 288 14 282Z' },
  ],
  lines: [ground],
  fine: [star(250, 40, 4), star(340, 100, 3.5), star(70, 60, 3.5), star(262, 110, 3), tufts([[46, 294], [250, 294], [350, 294]], 7, 4)],
  parts: [
    place(fir(0.9), 'translate(58 284)'),
    place(fir(1.0), 'translate(338 284)'),
    place(tower({ h: H, win: 'open', seed: 9, pennant: false }), TT),
    place(rapunzelBust({ mood: 'happy', tilt: 12 }), BT),
    plait(fall, 7),
    place(
      prince({
        mood: 'happy',
        tilt: -8,
        arms: [
          [[-13, -83, 7.5], [-24, -104, 7], [-24, -128, 6.5]],
          [[13, -83, 7.5], [2, -72, 7], [-23, -78, 6.5]],
        ],
        legs: [
          [[-7, -42, 9], [-14, -22, 8.5], [-20, -4, 8]],
          [[7, -42, 9], [14, -26, 8.5], [-18, -20, 8]],
        ],
      }),
      PT,
    ),
  ],
});
