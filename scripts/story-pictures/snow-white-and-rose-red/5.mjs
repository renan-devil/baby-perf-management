import { PAL, hatch, tufts } from '../lib.mjs';
import { DW_ARMS, DW_BEARD_TIP, DW_HEAD, DW_LEGS, at, beardLock, compose, dot, dwarf, oval, place, scissors, sister } from './characters.mjs';

// Snow-White and Rose-Red, 5: in the forest, a grumpy little dwarf hops up and down beside a fallen
// tree like a puppy on a lead: the end of his long white beard is stuck fast in a crack in the tree's
// cut end. "Don't just stand there, help me!" Snow-White comes with her little scissors.
const DWARF = 'translate(238 272) scale(1.8)';
const SNOW = 'translate(350 286) scale(1.62)';

// the fallen tree, its cut end towards us on the right, split by a crack
const log = 'M0 210C50 204 120 206 172 212M0 282C50 284 120 284 172 280';
const end = oval(172, 246, 17, 35);
const rings = oval(172, 246, 10, 21) + oval(172, 246, 4, 9);
const crack = 'M170 246L189 236L189 254Z';
const bark = 'M20 230c20 -2 40 2 60 0M50 252c24 -2 48 2 70 0M14 268c16 -2 30 1 44 0M96 230c14 -2 26 1 36 0M110 268c14 -2 28 1 36 0';
const stub = 'M40 206L30 184L44 182L54 205';
// a tall tree behind the fallen one
const trunk = 'M96 208C100 160 98 100 104 40M128 210C122 160 126 100 122 40';
// the lock of beard caught in the crack
const [tx, ty] = at(DW_HEAD[0] + DW_BEARD_TIP[0], DW_HEAD[1] + DW_BEARD_TIP[1], DWARF);
const lock = beardLock([
  [tx, ty - 3, 6],
  [tx - 18, ty - 4, 5.2],
  [tx - 40, ty - 14, 4.4],
  [184, 246, 3.4],
]);
// mushrooms by the log, and little marks for his hopping
const mush = 'M206 282L206 272M200 272C200 262 214 262 214 272ZM30 290L30 282M24 282C24 272 38 272 38 282Z';
const mushCaps = 'M200 272C200 262 214 262 214 272ZM24 282C24 272 38 272 38 282Z';
const hop = 'M214 290l-10 4M230 294l-4 6M268 290l10 4M196 196l-8 -4M290 186l8 -4';
const leaves = 'M0 0L400 0L400 36C340 48 280 32 200 42C120 50 60 34 0 44Z';

export default compose({
  title: 'The dwarf and the fallen tree',
  seed: 485,
  washes: [
    { c: PAL.green, o: 0.38, d: leaves },
    { c: PAL.green, o: 0.35, d: 'M0 280C100 276 200 282 300 278C340 276 370 279 400 278L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.6, d: 'M0 210C50 204 120 206 172 212L172 280C120 284 50 284 0 282Z' },
    { c: PAL.ochre, o: 0.7, d: end },
    { c: PAL.terracotta, o: 0.6, d: 'M40 206L30 184L44 182L54 205Z' },
    { c: PAL.ochre, o: 0.5, d: 'M96 208C100 160 98 100 104 40L122 40C126 100 122 160 128 210Z' },
    { c: PAL.ink, o: 0.65, d: crack },
    { c: PAL.red, o: 0.8, d: mushCaps },
  ],
  lines: [log, end, crack, stub, mush, trunk],
  fine: [
    rings,
    bark,
    hop,
    'M40 30q4 6 0 12M160 36q4 6 0 12M300 34q4 6 0 12M360 30q4 6 0 12M110 120c3 6 3 12 0 18M116 170c-3 5 -3 10 0 14M108 70c3 5 3 10 0 14',
    tufts([[226, 286], [318, 282], [394, 282], [60, 292], [150, 290]], 9, 5),
    hatch(10, 296, 390, 296, 10, 6, 160, 3),
  ],
  glints: `<path d="${dot(205, 266, 1.3) + dot(209, 268, 1) + dot(29, 276, 1.3) + dot(33, 278, 1)}"/>`,
  parts: [
    place(dwarf({ mood: 'cross', red: true, tilt: 8, arms: DW_ARMS.flail, legs: DW_LEGS.hop }), DWARF),
    lock,
    place(scissors(), `translate(${350 - 1.62 * 32} ${286 - 1.62 * 50}) scale(1.2)`),
    place(
      sister({
        who: 'snow',
        mood: 'happy',
        tilt: -6,
        arms: [
          [[-9, -72, 6], [-20, -60, 5.5], [-32, -50, 5]],
          [[9, -72, 6], [14, -61, 5.5], [16, -50, 5]],
        ],
      }),
      SNOW,
    ),
  ],
});
