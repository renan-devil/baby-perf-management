import { PAL, hatch, tufts } from '../lib.mjs';
import { MOLE_ARMS, MOLE_HEAD, RAT_ARMS, RAT_HEAD, TOAD_ARMS, at, car, compose, dot, mole, place, rat, shakeMarks, toad } from './characters.mjs';

// Mr Toad and the Open Road, 10: Toad, already wearing big driving goggles and a driving cap, sits
// dreaming of motor cars (a dream bubble with a shiny red car in it: poop-poop!), while the Mole
// and the Rat shake their heads with a smile. "Here we go again."
const TT = 'translate(272 270) scale(1.04)';
const RT = 'translate(58 268) scale(0.96)';
const MT = 'translate(140 270) scale(0.98)';

// the dream: a puffy cloud with the red car in it, and little bubbles rising from Toad's head
const cloud =
  'M236 92C222 92 214 78 224 68C216 52 232 36 250 42C256 24 284 20 296 34C308 18 340 20 346 38C366 34 384 48 378 66C392 74 388 96 370 98C362 112 338 112 330 102C318 114 290 114 280 104C268 112 244 108 236 92Z';
const bubbles = dot(304, 121, 4.5) + dot(298, 134, 3);
const dreamCar = place(car(), 'translate(306 92) scale(0.56)');
const zoom = 'M352 64l14 0M356 74l16 0M350 84l12 0';

const ground = 'M0 270C80 266 180 272 260 268C320 266 360 270 400 268';
const rHead = at(...RAT_HEAD, RT);
const mHead = at(...MOLE_HEAD, MT);

export default compose({
  title: 'Toad dreams of motor cars',
  seed: 9110,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.3, d: cloud },
  ],
  whites: '',
  lines: [ground, cloud],
  fine: [
    bubbles,
    zoom,
    shakeMarks(rHead[0], rHead[1], 22),
    shakeMarks(mHead[0], mHead[1], 18),
    tufts([[20, 270], [196, 270], [384, 268]], 9, 8),
    hatch(30, 292, 370, 292, 10, 6, 165, 13),
  ],
  parts: [
    dreamCar,
    place(rat({ mood: 'smile', arms: RAT_ARMS.hips }), RT),
    place(mole({ mood: 'smile', arms: MOLE_ARMS.down }), MT),
    place(toad({ mood: 'dreamy', arms: TOAD_ARMS.lap, sit: true, goggles: true, cap: true }), TT),
  ],
});
