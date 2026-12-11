import { PAL, tufts } from '../lib.mjs';
import { compose, duck, place } from './characters.mjs';
import { puff } from '../jemima-puddle-duck/characters.mjs';

// The Tale of Tom Kitten, 4: Mr Drake Puddle-Duck waddles proudly away up the road, bill in the air,
// wearing Tom Kitten's blue suit: the jacket far too small, with no buttons left, and the trousers
// on his legs. Behind him come Jemima in Tom's straw hat and Rebeccah in Moppet's white tucker.
// Their webbed footprints go pit pat, paddle pat along the road behind them.
const DUCKS = [
  ['translate(286 214) scale(1.48)', { drake: true, suited: true, mood: 'proud', tilt: -10 }],
  ['translate(146 232) scale(1.04)', { hat: true, tilt: -4 }],
  ['translate(42 246) scale(0.84)', { tucker: true, mood: 'proud', tilt: -6 }],
];

const roadEdge = 'M0 296C120 293 260 297 400 294';
// little webbed footprints along the road
const print = (x, y) => `M${x} ${y}l-4 -4M${x} ${y}l0 -5M${x} ${y}l4 -4`;
const prints = print(10, 272) + print(4, 290) + print(104, 292) + print(118, 288) + print(204, 294) + print(218, 290);
// a happy sun and two little clouds
const clouds = puff(96, 72, 34, 13, 11) + puff(214, 44, 26, 10, 9);
const sun = 'M352 52C352 42 360 36 368 36C377 36 384 42 384 52C384 61 377 68 368 68C359 68 352 61 352 52Z';

export default compose({
  title: 'Mr Drake Puddle-Duck in Tom Kitten’s suit',
  seed: 74,
  washes: [
    { c: PAL.ochre, o: 0.36, d: 'M0 268C120 265 260 270 400 266L400 300L0 300Z' },
    { c: PAL.grey, o: 0.3, d: 'M232 280C232 274 320 274 320 280C320 286 232 286 232 280ZM122 280C122 275 190 275 190 280C190 285 122 285 122 280ZM24 282C24 278 82 278 82 282C82 286 24 286 24 282Z' },
    { c: PAL.ochre, o: 0.8, d: sun },
    { c: PAL.sky, o: 0.35, d: clouds },
  ],
  lines: [sun, clouds],
  fine: [
    roadEdge,
    'M346 30l-6 -6M368 26l0 -8M390 30l6 -6M340 52l-8 0M396 52l8 0',
    
    tufts([[8, 268], [104, 268], [214, 269], [352, 267], [392, 266]], 9, 9),
  ],
  once: `<path d="${prints}"/>`,
  parts: DUCKS.map(([t, o]) => place(duck({ pose: 'walk', ...o }), t)),
});
