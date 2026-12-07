import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { DW_ARMS, DW_LEGS, bear, compose, dot, dwarf, oval, place, sparkles } from './characters.mjs';

// Snow-White and Rose-Red, 8: in the evening sunshine, the dwarf has tipped out his sack of jewels in
// a clearing, and they glitter red and green and blue. "What are you gaping at?" he shouts, red as
// a tomato, when GRRRR! a big black bear comes out of the trees behind him.
const DWARF = 'translate(318 286) scale(1.6)';
const BEAR = 'translate(118 236) scale(-0.62 0.62)';

// the edge of the forest behind: two trunks and a band of leafy crowns
const crowns =
  'M0 64C20 44 50 46 64 58C76 40 108 40 120 56C134 42 164 44 172 60C190 50 214 56 220 74C232 90 222 112 204 116C196 136 170 140 156 128C140 144 110 142 100 128C86 140 56 140 46 126C30 136 6 132 0 120Z';
const trunks = 'M18 124L20 238M34 128L32 238M206 116L204 236M220 108L222 236';
const meadow = 'M0 236C80 232 160 238 240 234C300 231 350 236 400 233';
// the heap of jewels, and the dwarf's empty sack beside it
const RAW_GEMS = [
  [176, 278, 7, 'red'], [192, 280, 6, 'green'], [208, 279, 7, 'sky'], [224, 281, 6, 'red'], [160, 282, 5, 'sky'],
  [184, 268, 6, 'sky'], [200, 266, 7, 'red'], [216, 269, 6, 'green'], [192, 256, 6, 'green'], [208, 255, 5, 'sky'],
  [168, 270, 5, 'green'], [232, 272, 5, 'sky'], [200, 245, 5, 'red'],
];
// a bigger heap: the gems spread out from the middle of its base (196, 288)
const GEMS = RAW_GEMS.map(([x, y, r, c]) => [Math.round(196 + (x - 196) * 1.4), Math.round(288 + (y - 288) * 1.4), r * 1.35, c]);
const heap = 'M148 290C150 262 176 238 200 236C226 238 248 262 250 290Z';
const gemShape = ([x, y, r], i) =>
  i % 3 === 0 ? `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z` : oval(x, y, r, r * 0.85);
const gemsOf = (c) => GEMS.map((g, i) => (g[3] === c ? gemShape(g, i) : '')).join('');
const allGems = GEMS.map(gemShape).join('');
const gemGlints = GEMS.map(([x, y, r]) => dot(x - r * 0.35, y - r * 0.35, r * 0.25)).join('');
const sack = 'M250 288C244 276 248 264 260 260C268 254 276 256 280 262C288 272 286 284 280 288Z';
const sackTie = 'M258 262C260 256 268 254 272 258';
// the setting sun, the bear's growl, and the dwarf's shouting marks
const growl = 'M168 160l10 -4M170 172l12 0M166 184l10 4';
const shout = 'M268 170l-10 -6M266 184l-12 -2M272 158l-6 -8';

export default compose({
  title: 'The dwarf and the jewels',
  seed: 518,
  washes: [
    { c: PAL.ochre, o: 0.3, d: 'M0 0L400 0L400 234L0 236Z' },
    { c: PAL.ochre, o: 0.25, d: heap },
    { c: PAL.rose, o: 0.25, d: 'M0 0L400 0L400 120C300 110 200 126 100 116C60 112 30 118 0 116Z' },
    { c: PAL.ochre, o: 0.9, d: dot(330, 96, 24) },
    { c: PAL.green, o: 0.65, d: crowns },
    { c: PAL.terracotta, o: 0.5, d: 'M18 124L34 128L32 238L20 238ZM206 116L220 108L222 236L204 236Z' },
    { c: PAL.green, o: 0.4, d: `${meadow}L400 300L0 300Z${heap}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.7, d: sack },
    { c: PAL.red, o: 0.9, d: gemsOf('red') },
    { c: PAL.green, o: 0.95, d: gemsOf('green') },
    { c: PAL.sky, o: 0.95, d: gemsOf('sky') },
  ],
  lines: [crowns, trunks, meadow, dot(330, 96, 24), allGems, sack],
  fine: [
    sackTie,
    growl,
    shout,
    rays(330, 96, 32, 46, 14, 9),
    'M40 80c6 -6 14 -6 18 0M100 76c6 -6 14 -6 18 0M160 82c6 -6 14 -6 18 0',
    tufts([[20, 288], [120, 290], [270, 292], [390, 288], [250, 238], [380, 236]], 10, 5),
    hatch(10, 296, 390, 296, 10, 6, 160, 3),
  ],
  glints: `<path d="${gemGlints}"/>`,
  parts: [
    place(bear({ mood: 'roar' }), BEAR),
    sparkles([[150, 244, 7], [244, 236, 8], [200, 214, 6], [130, 270, 5], [176, 222, 4.5]]),
    place(dwarf({ mood: 'cross', red: true, tilt: -8, arms: DW_ARMS.shake, legs: DW_LEGS.stand }), DWARF),
  ],
});
