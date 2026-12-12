import { PAL, hatch, tufts } from '../lib.mjs';
import { HORSE_IN_SHAFTS, HORSE_MUZZLE, MOLE_ARMS, RAT_ARMS, at, caravan, compose, horse, mole, place, rat, toad } from './characters.mjs';

// Mr Toad and the Open Road, 5: off they go along the winding country road, clip-clop: Toad walks
// ahead leading the old grey horse, the yellow caravan rolls behind, and the Mole and the Rat walk
// alongside in the sunshine.
const CT = 'translate(130 205) scale(0.62)';
const HT = `${CT} translate(${HORSE_IN_SHAFTS} 0)`;
const TT = 'translate(324 207) scale(0.66)';
const RT = 'translate(56 274) scale(0.9)';
const MT = 'translate(134 276) scale(0.92)';

// Toad's left hand held back, holding the rein to the horse's muzzle
const toadArms = [
  [
    [-25, -57, 9],
    [-40, -62, 8],
    [-54, -70, 7],
  ],
  [
    [25, -57, 9],
    [40, -70, 8],
    [46, -88, 7],
  ],
];
const hand = at(-54, -70, TT);
const muzzle = at(...HORSE_MUZZLE, HT);
const rein = `M${hand[0]} ${hand[1]}C${hand[0] - 14} ${hand[1] + 10} ${muzzle[0] + 10} ${muzzle[1] + 12} ${muzzle[0]} ${muzzle[1] + 4}`;

// the road winds in from the front and away behind them
const nearEdge = 'M0 252C50 238 100 226 170 222C250 218 330 222 400 216';
const farEdge = 'M0 214C40 200 80 192 140 190C220 186 320 190 400 182';
const road = `${nearEdge}L400 182C320 190 220 186 140 190C80 192 40 200 0 214Z`;
const hills = 'M0 150C60 132 120 140 170 150M250 140C300 120 360 118 400 128';
const hillFill = 'M0 150C60 132 120 140 170 150C200 156 230 148 250 140C300 120 360 118 400 128L400 186L0 214Z';
// clip-clop marks by the hooves, and little puffs of dust behind the wheels
const clip = 'M258 212l4 -4M264 216l5 -2M202 214l-3 -4';
const puffs = 'M66 200c-4 -6 2 -10 6 -6M54 204c-6 -4 -2 -10 4 -8';
const birds = 'M60 60c4 -4 8 -4 10 0c2 -4 6 -4 10 0M96 44c3 -3 6 -3 8 0c2 -3 5 -3 8 0';

export default compose({
  title: 'Along the winding road',
  seed: 9105,
  washes: [
    { c: PAL.green, o: 0.3, d: hillFill },
    { c: PAL.green, o: 0.4, d: `${nearEdge}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.45, d: road },
  ],
  lines: [nearEdge, farEdge, rein],
  fine: [
    hills,
    clip,
    puffs,
    birds,
    hatch(160, 206, 380, 204, 6, 6, 170, 4),
    tufts([[20, 284], [190, 286], [250, 240], [376, 236], [300, 286]], 9, 9),
    tufts([[20, 210], [380, 182]], 7, 3),
  ],
  parts: [
    place(caravan({ steps: false }), CT),
    place(horse(), HT),
    place(toad({ mood: 'proud', look: -1, arms: toadArms }), TT),
    place(rat({ mood: 'smile', arms: RAT_ARMS.down }), RT),
    place(mole({ mood: 'happy', look: 1, arms: MOLE_ARMS.wave }), MT),
  ],
});
