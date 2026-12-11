import { PAL, hatch, tufts } from '../lib.mjs';
import { L_HEAD, at, compose, dorothy, f, lion, place, toto } from './characters.mjs';

// The Wonderful Wizard of Oz, 6: a great big Lion leaps onto the road with a terrible ROAR, his
// mouth wide open; but brave little Dorothy is not afraid and taps him on the nose, crossly, while
// Toto hides behind her skirt and peeps out.
const ground = 'M0 280C120 276 280 276 400 280';

// the Lion on the right, facing left (mirrored)
const LT = 'translate(272 280) scale(-1.25 1.25)';
const nose = at(0, 2.6, `${LT} translate(${L_HEAD[0]} ${L_HEAD[1]}) scale(1.15)`);

// Dorothy on the left, reaching up with one finger to his nose
const DX = 140;
const DS = 1.6;
const DT = `translate(${DX} 280) scale(${DS})`;
const tip = [f((nose[0] - DX) / DS - 2.4), f((nose[1] - 280) / DS + 0.6)];

export default compose({
  title: 'Dorothy taps the Lion on the nose',
  seed: 806,
  washes: [{ c: PAL.green, o: 0.4, d: 'M0 278C120 274 280 274 400 278L400 300L0 300Z' }],
  lines: [ground],
  fine: [tufts([[30, 280], [220, 278], [380, 280]], 9, 7), hatch(10, 292, 390, 292, 10, 5, 170, 3)],
  parts: [
    place(lion({ mood: 'roar', tail: 'up' }), LT),
    place(
      dorothy({
        mood: 'cross',
        look: 1,
        up: 1,
        arms: [
          [[-11, -75, 5], [-18, -66, 4.6], [-15, -56, 4.4]],
          [[11, -75, 5], [f((11 + tip[0]) / 2), f((-75 + tip[1]) / 2 - 3), 4.6], [tip[0] - 2, tip[1], 4.2]],
        ],
      }),
      DT,
    ),
    // her pointing finger
    place({ lines: [`M${tip[0] - 4} ${tip[1]}L${tip[0] + 2.6} ${tip[1] - 0.6}`] }, DT),
    place(toto({ mood: 'scared' }), 'translate(84 283) scale(1.35)'),
  ],
});
