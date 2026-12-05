import { PAL, tufts } from '../lib.mjs';
import { H_MOUTH, H_SADDLE, WIN_SILL, at, bird, compose, horse, merge, note, place, prince, rapunzelBust, tower, tree } from './characters.mjs';

// Rapunzel, 4: Rapunzel sings at her window with little birds flying all around her, and down below a
// prince on his chestnut horse stops to listen, his hand on his heart.
const H = 150;
const TT = 'translate(118 274) scale(1.25)';
const [sx, sy] = at(...WIN_SILL(H), TT);
const BT = `translate(${sx} ${sy}) scale(1.25)`;
const HT = 'translate(300 274) scale(0.95)';
const [hx, hy] = at(...H_SADDLE, HT);
const PT = `translate(${hx} ${hy + 40}) scale(0.95)`;

const [rx, ry] = at(-34, -62, PT);
const [mx, my] = at(...H_MOUTH, HT);
const rein = `M${rx} ${ry}C${rx - 8} ${ry + 10} ${mx + 10} ${my + 6} ${mx} ${my}`;

const ground = 'M16 274C120 270 280 270 384 274';

export default compose({
  title: 'Rapunzel sings at her window',
  seed: 8104,
  washes: [
    { c: PAL.sky, o: 0.35, d: 'M30 160C30 70 110 14 200 14C292 14 372 70 372 160C372 210 366 240 362 274L38 274C34 240 30 210 30 160Z' },
    { c: PAL.green, o: 0.5, d: 'M14 274C110 266 290 266 388 274C392 284 384 292 366 296C260 302 130 302 34 296C16 292 10 284 14 274Z' },
  ],
  lines: [ground],
  fine: [rein, tufts([[40, 288], [196, 286], [240, 290], [362, 288]], 9, 4)],
  parts: [
    place(tree(0.75), 'translate(226 276)'),
    place(tower({ h: H, win: 'open', seed: 4, pennant: false }), TT),
    place(rapunzelBust({ mood: 'sing', arms: 'sing', tilt: 6 }), BT),
    place(bird(PAL.sky), 'translate(196 76) scale(1.1)'),
    place(bird(PAL.ochre), 'translate(214 116) rotate(-12) scale(1.0)'),
    place(bird(PAL.rose), 'translate(44 92) scale(-1 1)'),
    place(bird(PAL.red), 'translate(186 160) rotate(10) scale(0.9)'),
    note(240, 70, 1.1),
    note(262, 96, 0.9),
    note(254, 140, 1),
    place(horse(), HT),
    place(
      prince({
        mood: 'kind',
        tilt: -14,
        arms: [
          [[-13, -83, 7.5], [-24, -70, 7], [-34, -62, 6.5]],
          [[13, -83, 7.5], [16, -68, 7], [4, -70, 6.5]],
        ],
        legs: [[[-6, -44, 9], [-12, -26, 8.5], [-8, -6, 8]]],
      }),
      PT,
    ),
  ].map((p) => merge(p)),
});
