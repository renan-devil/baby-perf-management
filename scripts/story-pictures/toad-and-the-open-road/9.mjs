import { PAL, hatch, tufts } from '../lib.mjs';
import { RAT_ARMS, TOAD_ARMS, caravan, compose, dot, dust, place, rat, toad, wheel } from './characters.mjs';

// Mr Toad and the Open Road, 9: crash! The beautiful yellow caravan lies tipped over in the deep
// ditch with a broken wheel, pots and pans everywhere. The Rat shakes his fist after the motor car
// ("You road hogs!"), and Toad sits in the middle of the road with a big dreamy smile: "Poop-poop…"
// The car is only a puff of dust far away.
const CT = 'translate(126 276) rotate(-38) scale(-0.8 0.8)';
const RT = 'translate(240 262) scale(0.92)';
const TT = 'translate(344 274) scale(0.84)';

// the road, and the deep ditch at its side on the left
const road = 'M164 262C230 258 320 262 400 258';
const ditch = 'M0 250C30 252 60 292 104 294C140 296 150 268 164 262';
const ditchFill = `${ditch}L164 300L0 300Z`;
const roadFill = `${road}L400 300L164 300Z`;
// the snapped wheel, lying on the road; a pan and a saucepan flung out
const loose = place(wheel(0, 0, 17, { broken: true }), 'translate(192 262) rotate(20)');
const pan = 'M214 282c0 -7 16 -7 16 0c0 6 -16 6 -16 0ZM230 281L244 278';
const pot = 'M150 244L152 256L168 256L170 244Z';
const crash = 'M70 120l-8 -12M88 114l0 -14M106 120l8 -12M54 136l-12 -4';
// the far-away car: a little red speck in a cloud of dust, on the hill
const hill = 'M206 160C260 146 330 142 400 150';
const farCar = 'M232 150L246 150L246 144L240 144L238 147L232 147Z';
// "poop-poop…": dreamy little curls rising from Toad
const dreamy = 'M362 166c-4 -6 4 -10 0 -16M374 156c-3 -5 3 -8 0 -13M384 150c-3 -4 3 -7 0 -11';

export default compose({
  title: 'Crash, into the ditch',
  seed: 9109,
  washes: [
    { c: PAL.green, o: 0.45, d: ditchFill },
    { c: PAL.slate, o: 0.2, d: ditchFill },
    { c: PAL.ochre, o: 0.4, d: roadFill },
    { c: PAL.green, o: 0.25, d: 'M164 262C164 220 176 176 206 160C260 146 330 142 400 150L400 258C320 262 230 258 164 262Z' },
    { c: PAL.red, o: 0.85, d: farCar },
    { c: PAL.slate, o: 0.55, d: pot },
    { c: PAL.terracotta, o: 0.7, d: 'M214 282c0 -7 16 -7 16 0c0 6 -16 6 -16 0Z' },
  ],
  lines: [road, ditch],
  fine: [hill, farCar, pan, pot, crash, dreamy, tufts([[16, 252], [174, 262], [392, 258]], 9, 4), hatch(180, 292, 390, 292, 6, 6, 170, 5)],
  fills: `<path d="${dot(234, 151, 1.6)}"/><path d="${dot(244, 151, 1.6)}"/>`,
  parts: [
    place(caravan({ shafts: false, steps: false, broken: true }), CT),
    loose,
    place(
      dust([
        [262, 144, 8],
        [276, 140, 10],
        [292, 144, 8],
      ]),
      '',
    ),
    place(rat({ mood: 'cross', look: -1, arms: RAT_ARMS.fist }), RT),
    place(toad({ mood: 'dreamy', arms: TOAD_ARMS.lap, sit: true }), TT),
  ],
});
