import { PAL, hatch, tufts } from '../lib.mjs';
import { at, compose, dorothy, dot, heart, munchkin, place, goodWitch } from './characters.mjs';

// The Wonderful Wizard of Oz, 3: in the bright Munchkin country, the kind little Good Witch of the
// North, in her white starry gown and tall white hat, bends down and kisses Dorothy on the forehead.
// Dorothy closes her eyes and smiles; she is already wearing the silver shoes. Two Munchkins in
// their blue pointed hats with little bells look on, delighted.
const ground = 'M0 272C120 268 280 268 400 272';

// Dorothy, on the right of the middle, her head tipped towards the witch
const DT = 'translate(236 274) scale(1.45)';
const forehead = at(-9, -104, `${DT} translate(0 -92) rotate(-14) translate(0 92)`);

// the Good Witch, on the left, leans over to her (bend, reach) with her head tipped (tilt): she
// is scaled and moved so that her lips land on Dorothy's forehead.
const bend = 0.22;
const reach = 8;
const tilt = -16;
const lips = at(2, 7.6, `translate(${94 * bend + reach} -94) rotate(${tilt})`);
const WS = (forehead[1] - 274) / lips[1];
const WT = `translate(${forehead[0] - WS * lips[0]} 274) scale(${WS})`;

const flowers = [
  [24, 282],
  [70, 292],
  [262, 290],
  [380, 290],
  [150, 294],
];

export default compose({
  title: 'The Good Witch of the North',
  seed: 803,
  washes: [
    { c: PAL.green, o: 0.45, d: 'M0 270C120 266 280 266 400 270L400 300L0 300Z' },
    { c: PAL.red, o: 0.7, d: flowers.map(([x, y]) => dot(x, y, 3.2)).join('') },
    { c: PAL.ochre, o: 0.9, d: dot(24, 282, 1.2) + dot(150, 294, 1.2) },
    { c: PAL.rose, o: 0.8, d: heart(250, 88, 5) + heart(268, 70, 4) },
  ],
  lines: [ground],
  fine: [tufts([[110, 272], [236, 274], [330, 274]], 8, 5), heart(250, 88, 5), heart(268, 70, 4), hatch(10, 290, 380, 292, 10, 5, 170, 3)],
  parts: [
    place(
      goodWitch({
        mood: 'kiss',
        look: 1,
        tilt,
        bend,
        reach,
        arms: [
          [[-12, -78, 7], [-12, -62, 6.4], [-4, -52, 6.2]],
          [[12, -78, 7], [20, -64, 6.4], [24, -52, 6.2]],
        ],
      }),
      WT,
    ),
    place(
      dorothy({
        mood: 'smile',
        tilt: -14,
        shine: true,
        arms: [
          [[-11, -75, 5], [-16, -64, 4.6], [-10, -56, 4.4]],
          [[11, -75, 5], [16, -64, 4.6], [10, -56, 4.4]],
        ],
      }),
      DT,
    ),
    place(munchkin({ mood: 'laugh', look: 1, arms: [[[-10, -44, 6], [-14, -34, 5.4], [-16, -24, 5.2]], [[10, -44, 6], [16, -50, 5.4], [20, -62, 5.2]]] }), 'translate(60 278) scale(1.45)'),
    place(munchkin({ mood: 'happy', look: -1, beard: false, tilt: -6, arms: [[[-10, -44, 6], [-18, -40, 5.4], [-24, -46, 5.2]], [[10, -44, 6], [14, -34, 5.4], [16, -24, 5.2]]] }), 'translate(322 278) scale(1.45)'),
  ],
});
