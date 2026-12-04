import { PAL, hatch, tufts } from '../lib.mjs';
import { at, bark, caveLady, compose, mummy, place } from './characters.mjs';

// How the First Letter Was Written, 7: Mummy looks at the picture on the bark, and her eyes grow
// bigger and bigger: she thinks it means Tegumai is hurt! Behind her, the other cave-ladies gasp.
const ground = 'M0 250C80 246 170 252 260 249C320 247 370 250 400 248';
// the rock of the cave behind them, on the left
const rock = 'M0 130C24 112 52 114 66 134C76 150 78 200 76 250';
const door = 'M8 250C8 214 18 196 36 194C54 196 62 214 62 250';
const cracks = 'M14 140l10 6M60 150l8 2';

const S = 1.3;
const M = `translate(250 250) scale(${S})`;
const mum = mummy({ eyes: 'wide', mouth: 'gasp', lean: -4, headTilt: 6, arms: [[[-4, -52], [10, -50], [32, -58, 7.5]], [[4, -52], [20, -44], [36, -46, 7.5]]] });
const [ax, ay] = at(M, ...mum.hands[0]);
const [bx, by] = at(M, ...mum.hands[1]);

// her friends, a little behind, throwing up their hands: ooooh!
const granny = caveLady({ variant: 'granny', mouth: 'gasp', eyes: 'wide', arms: [[[-4, -52], [-20, -62], [-28, -84, 7]], [[4, -52], [22, -62], [30, -84, 7]]] });
const friend = caveLady({ variant: 'friend', mouth: 'oh', eyes: 'wide', arms: [[[-4, -52], [-20, -62], [-26, -84, 7]], [[4, -52], [22, -62], [28, -84, 7]]] });
const gasps = 'M112 70l-4 -9M120 66l0 -10M128 70l4 -9M176 74l-4 -9M184 70l0 -10M192 74l4 -9';

export default compose({
  title: 'Mummy stares at the picture in horror; the cave-ladies gasp',
  seed: 717,
  washes: [
    { c: PAL.green, o: 0.32, d: 'M0 246C80 242 170 248 260 245C320 243 370 246 400 244L400 300L0 300Z' },
    { c: PAL.grey, o: 0.55, d: `${rock}L0 250Z${door}Z`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.45, d: `${door}Z` },
  ],
  lines: [ground, rock, door],
  fine: [cracks, gasps, hatch(10, 268, 390, 272, 12, 7, 165, 5), tufts([[190, 250], [380, 248]], 9, 3)],
  parts: [
    place(friend, `translate(176 250) scale(${S * 0.9})`),
    place(granny, `translate(112 250) scale(${S * 0.92})`),
    place(mum, M),
    place(bark(54, 38), `translate(${(ax + bx) / 2 + 28} ${(ay + by) / 2 + 4}) rotate(-6)`),
  ],
});
