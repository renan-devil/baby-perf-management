import { PAL, hatch, rays, tufts, zed } from '../lib.mjs';
import { caravan, compose, dot, mole, place, rat, toadHead } from './characters.mjs';

// Mr Toad and the Open Road, 7: the next morning Toad sleeps and sleeps (z z z) in his bunk, while
// the Rat makes a little campfire and boils the kettle, and the Mole comes back with a bucket of
// water. Breakfast is nearly ready.
const CT = 'translate(122 258) scale(0.96)';
const RT = 'translate(226 260) scale(0.9)';
const MT = 'translate(348 262) scale(0.92)';

// the caravan window, with Toad fast asleep under his blanket (in the caravan's own units)
const win = 'M-2 -62L-2 -100C-2 -114 60 -114 60 -100L60 -62Z';
const curtains = 'M-4 -62L-4 -102C4 -94 6 -80 2 -62ZM62 -62L62 -102C54 -94 52 -80 56 -62Z';
const blanketTop = 'M0 -75C10 -79 20 -73 30 -77C40 -81 50 -75 58 -76';
const blanket = `${blanketTop}L58 -62L0 -62Z`;
const sill = 'M-8 -62L66 -62L64 -56L-6 -56Z';
const windowPart = place(
  {
    lines: [win, sill],
    fine: [curtains, blanketTop, 'M14 -68l8 0M36 -68l8 0'],
    washes: [
      { c: PAL.ochre, o: 0.2, d: win },
      { c: PAL.sky, o: 0.25, d: win },
      { c: PAL.red, o: 0.7, d: blanket },
      { c: PAL.rose, o: 0.75, d: curtains },
      { c: PAL.green, o: 0.7, d: sill },
    ],
  },
  CT,
);
const sleepyToad = place(place(toadHead({ mood: 'sleep' }), `translate(29 ${-74 + 62 * 0.66}) scale(0.66)`), CT);
// z z z, floating up out of the window
const zzz = [zed(196, 120, 10), zed(214, 96, 13), zed(236, 66, 16)];

// the campfire: crossed logs, flames, and the kettle hanging from a tripod, steaming
const FX = 290;
const logs = `M${FX - 22} 258L${FX + 18} 248M${FX - 18} 248L${FX + 22} 258`;
const logFill = `M${FX - 22} 258L${FX + 18} 248L${FX + 19} 252L${FX - 21} 262ZM${FX - 18} 248L${FX + 22} 258L${FX + 21} 262L${FX - 19} 252Z`;
const flames = `M${FX - 14} 250C${FX - 18} 236 ${FX - 8} 230 ${FX - 6} 220C${FX} 230 ${FX + 2} 226 ${FX + 4} 214C${FX + 10} 226 ${FX + 18} 236 ${FX + 14} 250Z`;
const flameIn = `M${FX - 6} 250C${FX - 8} 242 ${FX - 2} 238 ${FX} 232C${FX + 4} 238 ${FX + 8} 242 ${FX + 6} 250Z`;
const tripod = `M${FX - 30} 260L${FX} 176L${FX + 30} 260M${FX} 176L${FX} 192`;
const kettle = `M${FX - 13} 212C${FX - 15} 200 ${FX - 10} 194 ${FX} 194C${FX + 10} 194 ${FX + 15} 200 ${FX + 13} 212Z`;
const kettleSpout = `M${FX + 12} 204C${FX + 18} 202 ${FX + 22} 198 ${FX + 24} 192L${FX + 26} 194C${FX + 24} 202 ${FX + 18} 208 ${FX + 12} 210`;
const kettleHandle = `M${FX - 8} 196C${FX - 8} 188 ${FX + 8} 188 ${FX + 8} 196M${FX} 192L${FX} 189`;
const steam = `M${FX + 26} 186c-4 -6 4 -10 0 -16c-4 -6 4 -10 0 -16M${FX + 34} 182c-4 -6 4 -10 0 -16`;

// the Rat holds a stick to the fire
const ratArms = [
  [
    [-14, -55, 6.5],
    [-25, -45, 6],
    [-17, -35, 5.5],
  ],
  [
    [14, -55, 6.5],
    [26, -46, 6],
    [36, -40, 5.5],
  ],
];
const stick = `M${226 + 30} ${260 - 44}L${FX - 10} 246`;

// the Mole's bucket of water, held in front of him
const bucket = 'M369 242L371 260L391 260L393 242Z';
const bucketTop = 'M369 242C369 238 393 238 393 242C393 246 369 246 369 242Z';
const bucketHandle = 'M370 242C370 230 392 230 392 242';
const splash = 'M364 236l-4 -4M368 228l-2 -5';
const moleArms = [
  [
    [-14, -40, 6],
    [-24, -46, 5.5],
    [-28, -56, 5],
  ],
  [
    [14, -40, 6],
    [24, -34, 5.5],
    [30, -26, 5],
  ],
];

const ground = 'M0 260C80 256 180 262 260 258C320 256 360 260 400 258';
const sun = dot(360, 50, 16);

export default compose({
  title: 'Breakfast in the morning',
  seed: 9107,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.6, d: sun },
    { c: PAL.terracotta, o: 0.7, d: logFill },
    { c: PAL.ochre, o: 0.85, d: flames },
    { c: PAL.red, o: 0.7, d: flameIn },
    { c: PAL.slate, o: 0.7, d: kettle },
    { c: PAL.ink, o: 0.2, d: kettle },
    { c: PAL.slate, o: 0.55, d: bucket },
    { c: PAL.sky, o: 0.7, d: bucketTop },
  ],
  lines: [ground, logs, tripod, kettle, kettleSpout, bucket, bucketHandle],
  fine: [
    sun,
    rays(360, 50, 22, 30, 10, 2),
    flames,
    flameIn,
    kettleHandle,
    steam,
    stick,
    bucketTop,
    splash,
    ...zzz,
    tufts([[20, 260], [196, 260], [392, 258]], 9, 2),
    hatch(30, 290, 370, 290, 10, 6, 165, 7),
  ],
  parts: [
    place(caravan({ shafts: false, steps: false, window: false, cut: win }), CT),
    windowPart,
    sleepyToad,
    place(rat({ mood: 'happy', look: 1, arms: ratArms }), RT),
    place(mole({ mood: 'happy', look: -1, arms: moleArms }), MT),
  ],
});
