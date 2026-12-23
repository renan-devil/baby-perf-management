import { PAL, hatch, tufts } from '../lib.mjs';
import { STAG_HEAD, compose, dog, place, stag } from './characters.mjs';

// The Stag at the Pool, 2: in the woods, where the trees grow close together, the Stag's great
// antlers are caught fast in the branches; his legs are braced and his eyes wide, while the big noisy
// dog comes bounding along behind him (woof!).
const G = 266;
const S = 0.86;
const SX = 250;
const STAG = `translate(${SX} ${G}) scale(${S})`;
const DOG = `translate(64 ${G - 8}) scale(0.8)`;
// where the head is, in the picture
const HX = SX + STAG_HEAD.stuck.x * S;
const HY = G + STAG_HEAD.stuck.y * S;

const ground = `M0 ${G}C80 ${G - 3} 200 ${G + 2} 300 ${G - 1}C340 ${G - 2} 380 ${G + 1} 400 ${G}`;
// two trees: one behind the Stag (its trunk hidden by his body) and one in front of his nose; their
// branches cross through his antlers
const TOP = G - 104; // the trunk stops at his back…
const LOW = G - 58; // …and starts again under his belly
const trunks = `M226 0C230 60 228 110 230 ${TOP}M250 0C252 60 248 110 250 ${TOP}M230 ${LOW}C230 ${G - 30} 228 ${G - 14} 226 ${G - 4}M250 ${LOW}C250 ${G - 30} 252 ${G - 14} 254 ${G - 4}M366 ${G - 2}C364 200 368 120 362 0M390 ${G - 2}C386 200 392 120 390 0`;
const trunkFill = `M226 0C230 60 228 110 230 ${TOP}L250 ${TOP}C248 110 252 60 250 0ZM230 ${LOW}C230 ${G - 30} 228 ${G - 14} 226 ${G - 4}L254 ${G - 4}C252 ${G - 14} 250 ${G - 30} 250 ${LOW}ZM366 ${G - 2}C364 200 368 120 362 0L390 0C392 120 386 200 390 ${G - 2}Z`;
const branches = [
  'M250 96C280 90 320 80 364 70', // across the antlers, from one tree to the other
  'M250 52C270 48 290 36 306 22',
  'M364 40C344 34 326 40 308 52',
  'M366 124C354 112 344 98 338 82',
  'M226 64C206 56 190 56 174 60',
  'M390 84C396 80 400 78 404 79',
].join('');
const leaves = [
  [176, 56, 0], [194, 52, 1], [306, 18, 0], [310, 48, 1], [330, 76, 0], [296, 86, 1], [340, 100, 0], [276, 44, 1],
]
  .map(([x, y, k]) => (k ? `M${x} ${y}c4 -7 11 -7 14 -2c-4 6 -10 6 -14 2Z` : `M${x} ${y}c-2 -8 2 -13 8 -14c1 7 -3 12 -8 14Z`))
  .join('');
// stuck! the head shakes left and right (wriggle marks), and a snap of twigs
const wriggle = `M${HX - 34} ${HY - 8}q-6 6 0 12M${HX - 42} ${HY - 10}q-8 8 0 16M${HX + 40} ${HY - 4}q6 6 0 12M${HX + 48} ${HY - 6}q8 8 0 16`;
const snap = 'M332 50l6 -6M336 58l9 -1M326 44l1 -8';
// woof! little bark lines in front of the dog's open mouth
const woof = 'M150 196l10 -6M152 206l12 0M150 216l10 6';
const puffs = `M24 ${G - 4}c-4 -6 2 -10 6 -6c2 -6 10 -4 9 2M8 ${G - 2}c-3 -4 1 -8 5 -5c2 -4 8 -3 7 2`;

export default compose({
  title: 'The Stag’s antlers are caught in the branches',
  seed: 5521,
  washes: [
    { c: PAL.green, o: 0.38, d: `M0 ${G - 4}C80 ${G - 7} 200 ${G - 2} 300 ${G - 5}C340 ${G - 6} 380 ${G - 3} 400 ${G - 4}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.4, d: trunkFill },
    { c: PAL.slate, o: 0.35, d: trunkFill },
    { c: PAL.green, o: 0.3, d: 'M160 30C170 -10 260 -20 300 0C340 -20 420 -10 410 40C430 80 400 130 380 120C340 140 290 130 270 120C220 120 160 90 160 30Z' },
    { c: PAL.slate, o: 0.28, d: `M176 ${G + 4}C176 ${G - 2} 260 ${G - 3} 330 ${G}C350 ${G + 4} 330 ${G + 9} 270 ${G + 9}C210 ${G + 9} 176 ${G + 8} 176 ${G + 4}Z` },
  ],
  after: [{ c: PAL.green, o: 0.85, d: leaves }],
  lines: [ground, trunks],
  fine: [
    'M232 120l6 -4M234 240l5 -3M370 200l6 -3M372 150l5 -4',
    puffs,
    woof,
    hatch(20, 286, 380, 288, 12, 6, 160, 6),
    tufts([[16, G], [140, G], [300, G - 1], [392, G]], 9, 8),
  ],
  parts: [
    place(dog(), DOG),
    place(stag('stuck'), STAG),
    // the branches on top of the antlers, so they look caught
    { lines: [branches], fine: [leaves, wriggle, snap], washes: [], whites: [], fills: [], glints: [] },
  ],
});
