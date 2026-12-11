import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { at, button, compose, duck, duckShape, kitten, ping, place, tomHat, tucker } from './characters.mjs';

// The Tale of Tom Kitten, 3: the three kittens sit in a row on top of the garden wall, their clothes
// coming to pieces. Moppet (ginger) has lost her white tucker, which flutters down into the road;
// Tom's hat tumbles after it and his last buttons burst off, ping! Mittens (grey) peers down at the
// three Puddle-Ducks marching along the road below, one behind the other: pit pat, paddle pat!
const WALL_TOP = 162;
const WALL_FOOT = 214;

// the three kittens, sitting with their legs dangling down the wall
const MOPPET = `translate(112 ${WALL_TOP - 20}) scale(1.14)`;
const TOM = `translate(200 ${WALL_TOP - 20}) scale(1.14)`;
const MITTENS = `translate(288 ${WALL_TOP - 20}) scale(1.14)`;
// where each kitten hangs over the wall face (left and right x), to leave gaps in the stonework
const sitters = [MOPPET, TOM, MITTENS].map((t) => [at(t, -30, 0)[0], at(t, 30, 0)[0]]);
const free = (x) => !sitters.some(([a, b]) => x > a && x < b);
/** A level line from x0 to x1 at y, in pieces between the kittens. */
function gapped(x0, x1, y) {
  let d = '';
  let x = x0;
  while (x < x1) {
    const start = x;
    while (x < x1 && free(x)) x += 2;
    if (x - start > 6) d += `M${start} ${y}L${x} ${y}`;
    while (x < x1 && !free(x)) x += 2;
  }
  return d;
}

// The wall: a coping along the top and courses of stones, drawn round the kittens' legs.
const coping = `${gapped(10, 390, WALL_TOP)}${gapped(10, 390, WALL_TOP - 8)}M10 ${WALL_TOP - 8}L10 ${WALL_TOP}M390 ${WALL_TOP - 8}L390 ${WALL_TOP}`;
const wallSides = `M16 ${WALL_TOP}L16 ${WALL_FOOT}M384 ${WALL_TOP}L384 ${WALL_FOOT}`;
function stones() {
  let d = '';
  for (let row = 0; row < 3; row++) {
    const y = WALL_TOP + 17 + row * 17;
    if (y < WALL_FOOT - 4) d += gapped(16, 384, y);
    // the joints between stones
    for (let j = 40 + (row % 2) * 22; j < 384; j += 44) {
      if (free(j) && free(j + 1)) d += `M${j} ${y - 17}l1 ${Math.min(17, WALL_FOOT - y + 17)}`;
    }
  }
  return d;
}
const road = `M0 ${WALL_FOOT}L400 ${WALL_FOOT}`;
const roadEdge = 'M0 296C120 293 260 297 400 294';

// what falls: Moppet's tucker and Tom's hat, tumbling down, and two buttons
const falling = [
  place(tucker(), 'translate(50 198) rotate(28) scale(1)'),
  place(tomHat(), 'translate(246 202) rotate(38) scale(1)'),
  { fine: ['M44 180c-3 -4 -3 -8 0 -12M58 178c2 -4 2 -8 -1 -12', 'M238 184c-2 -4 -1 -8 2 -11M254 186c2 -4 4 -6 7 -7'] },
  button(160, 108, 2.6),
  button(242, 112, 2.6),
  { once: [ping(160, 108, 5.6, 1), ping(242, 112, 5.6, 1)] },
];

// the three Puddle-Ducks marching along: Mr Drake at the back, then Jemima, Rebeccah in front
const DUCKS = [
  ['translate(92 266) scale(0.62)', { drake: true }],
  ['translate(204 268) scale(0.6)', {}],
  ['translate(314 268) scale(0.6)', { mood: 'proud' }],
];
const duckHoles = DUCKS.map(([t]) => transformPath(duckShape({ pose: 'walk' }), t)).join('');

export default compose({
  title: 'Three kittens on the wall, three ducks in the road',
  seed: 61,
  washes: [
    { c: PAL.green, o: 0.5, d: `M10 ${WALL_TOP - 8}C14 132 30 126 44 134C52 120 70 122 76 ${WALL_TOP - 8}ZM344 ${WALL_TOP - 8}C348 132 360 126 368 134C376 126 388 128 390 138L390 ${WALL_TOP - 8}Z` },
    { c: PAL.grey, o: 0.4, d: `M16 ${WALL_TOP}L384 ${WALL_TOP}L384 ${WALL_FOOT}L16 ${WALL_FOOT}Z` },
    { c: PAL.ochre, o: 0.25, d: `M16 ${WALL_TOP}L384 ${WALL_TOP}L384 ${WALL_FOOT}L16 ${WALL_FOOT}Z` },
    { c: PAL.grey, o: 0.5, d: `M10 ${WALL_TOP - 8}L390 ${WALL_TOP - 8}L390 ${WALL_TOP}L10 ${WALL_TOP}Z` },
    { c: PAL.ochre, o: 0.32, d: `M0 ${WALL_FOOT}L400 ${WALL_FOOT}L400 300L0 300Z${duckHoles}`, rule: 'evenodd' },
  ],
  lines: [coping, wallSides, road],
  fine: [
    stones(),
    roadEdge,
    `M12 ${WALL_TOP - 10}C16 136 30 130 44 138C52 126 68 128 74 ${WALL_TOP - 10}M346 ${WALL_TOP - 10}C350 136 360 130 368 138C376 130 386 132 388 ${WALL_TOP - 10}`,
    hatch(20, 292, 390, 292, 9, 7, 170, 12),
    tufts([[22, WALL_FOOT], [380, WALL_FOOT]], 8, 7),
  ],
  parts: [
    place(kitten({ outfit: 'pinafore', arms: 'surprise', mood: 'surprised', smears: true, look: -3 }), MOPPET),
    place(kitten({ outfit: 'undone', arms: 'up', mood: 'surprised' }), TOM),
    place(kitten({ outfit: 'pinafore', arms: 'down', kind: 'grey', smears: true, look: 3 }), MITTENS),
    ...falling,
    ...DUCKS.map(([t, o]) => place(duck({ pose: 'walk', ...o }), t)),
  ],
});
