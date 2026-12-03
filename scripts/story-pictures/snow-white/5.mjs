import { PAL, hatch, zed } from '../lib.mjs';
import { DWARVES, DW_ARMS, bed, compose, dwarf, place, snowHead } from './characters.mjs';

// Snow White, 5: late at night the seven dwarfs come home, hold up their lanterns, and find Snow
// White fast asleep in the seventh little bed.
const B7 = 'translate(342 252) scale(1.9)';
// her cover, pulled up to her chin, with the bump of her knees
const quilt = 'M301 172C318 166 334 164 350 168C364 170 376 170 384 174L384 232C360 236 324 236 300 232Z';
const band = 'M301 190C324 186 360 186 384 192L384 200C360 194 324 194 301 198Z';
const win = 'M150 30L206 30L206 86L150 86Z';
const moon = 'M190 42C184 46 184 56 191 60C182 62 176 54 178 48C180 42 186 40 190 42Z';
const pointing = [
  [-13, -36, 6.5],
  [21, -40, 6],
  [31, -44, 5.6],
];
// [n, x, feet y, scale, lantern?, mood]
const back = [
  [1, 76, 204, 0.9, true, 'peep'],
  [3, 160, 202, 0.9, false, 'wow'],
  [5, 240, 204, 0.9, true, 'peep'],
];
const front = [
  [0, 34, 284, 1.1, true, 'peep'],
  [2, 116, 286, 1.1, true, 'wow'],
  [4, 198, 284, 1.1, true, 'peep'],
];

export default compose({
  title: 'The seven dwarfs hold up their lanterns and find Snow White asleep in the seventh bed',
  seed: 7305,
  washes: [
    { c: PAL.ochre, o: 0.2, d: 'M0 300L0 196C100 192 300 196 400 194L400 300Z' },
    { c: PAL.terracotta, o: 0.12, d: 'M0 300L0 196C100 192 300 196 400 194L400 300Z' },
    { c: PAL.slate, o: 0.6, d: win },
    { c: PAL.ochre, o: 0.95, d: moon },
  ],
  after: [
    { c: PAL.grey, o: 0.12, d: quilt },
    { c: DWARVES[6].cap, o: 0.85, d: band },
  ],
  lines: [win, quilt],
  fine: [
    moon,
    'M178 30L178 86M150 58L206 58',
    'M314 214q12 -6 24 0M346 222q10 -4 20 0',
    band,
    zed(362, 104, 10),
    zed(378, 84, 7),
    hatch(10, 292, 390, 296, 12, 6, 165, 3),
    'M162 40l0 4M160 42l4 0',
  ],
  parts: [
    place(bed(DWARVES[6].cap), B7),
    place(snowHead({ mood: 'sleep' }), 'translate(336 152) rotate(-14) scale(1.45)'),
    ...[...back, ...front].map(([n, x, y, s, lamp, mood]) =>
      place(dwarf({ n, mood, arms: lamp ? DW_ARMS.lantern : DW_ARMS.up, lantern: lamp }), `translate(${x} ${y}) scale(${s})`),
    ),
    place(dwarf({ n: 6, mood: 'wow', arms: [DW_ARMS.down[0], pointing] }), 'translate(270 286) scale(1.1)'),
  ],
});
