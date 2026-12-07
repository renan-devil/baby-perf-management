import { PAL, hatch, tufts } from '../lib.mjs';
import { H_ARMS, H_LEGS, WELL_WATER, burst, compose, cottage, hans, place, splash, well } from './characters.mjs';

// Hans in Luck, 5: splash! The heavy grindstone has fallen into the well, and Hans, with nothing left
// to carry, dances for joy. Far down the road, on the hill, his mother's little cottage waits for him.
// The same Hans as on the cover.
const W = 'translate(108 264) scale(1.15)';
const H = 'translate(244 266) scale(1.42)';
const road = 'M196 300C214 284 246 274 290 262C320 254 338 238 340 224C342 214 346 208 352 204L360 204C358 212 360 220 362 228C364 246 350 262 330 274C300 290 288 296 286 300Z';

export default compose({
  title: 'Hans in Luck: splash!',
  seed: 59,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 262C80 258 160 264 240 261C300 259 350 262 400 260L400 300L0 300Z' },
    { c: PAL.green, o: 0.25, d: 'M250 222C290 200 330 192 400 196L400 262L250 262Z' },
    { c: PAL.ochre, o: 0.3, d: road },
  ],
  lines: ['M0 266C80 262 160 268 240 265C300 263 350 266 400 264'],
  fine: [
    'M300 210C326 198 354 194 400 196',
    hatch(20, 284, 380, 286, 12, 7, 165, 4),
    tufts([[22, 264], [182, 266], [380, 264]], 9, 5),
    // joy marks round Hans, and little hop lines under his foot
    burst(244, 112, 52, 64, 7, 11, 190),
    'M236 280l-6 4M246 282l0 6M256 280l6 4',
  ],
  parts: [
    place(well({ roof: false }), W),
    place(splash(), `${W} translate(${WELL_WATER[0]} ${WELL_WATER[1]}) scale(1.05)`),
    place(cottage(), 'translate(356 206) scale(0.62)'),
    place(hans({ mood: 'laugh', tilt: 8, arms: H_ARMS.up, legs: H_LEGS.dance, toes: [-1, 1] }), H),
  ],
});
