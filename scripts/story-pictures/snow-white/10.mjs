import { PAL, hatch } from '../lib.mjs';
import { DW_ARMS, PR_LEGS, SW_LEGS, at, compose, dwarf, place, prince, snowWhite } from './characters.mjs';

// Snow White, 10: the wedding. The prince and Snow White dance hand in hand, and the seven dwarfs
// dance all around them under a string of little flags.
const SW = 'translate(166 272) scale(1.25)';
const PR = 'translate(244 274) scale(0.95)';
const meet = at(30, -86, SW);
const toMe = (x, y) => [(x - 244) / 0.95, (y - 274) / 0.95];
const [mx, my] = toMe(meet[0] + 2, meet[1] - 1);
const ground = 'M0 270C100 266 300 272 400 268';
// a string of little flags
const string = 'M0 26C100 60 300 60 400 26';
const flagCols = [PAL.red, PAL.ochre, PAL.sky, PAL.green, PAL.rose];
const flags = [];
for (let i = 1; i < 14; i++) {
  const t = i / 14;
  const x = 400 * t;
  const y = 26 + 4 * t * (1 - t) * 34 * 1.0;
  flags.push([x, y, flagCols[i % 5]]);
}
const flagD = (x, y) => `M${x - 8} ${y - 1}L${x + 8} ${y - 1}L${x} ${y + 14}Z`;
const note = (x, y) => `M${x} ${y}l0 -14l8 -3l0 14M${x - 3} ${y}a3 2.4 0 1 0 0.1 0M${x + 5} ${y - 3}a3 2.4 0 1 0 0.1 0`;
// [n, x, y, scale]
const dancers = [
  [0, 38, 196, 0.8],
  [1, 58, 288, 1.0],
  [2, 100, 212, 0.85],
  [3, 116, 296, 0.95],
  [4, 318, 208, 0.85],
  [5, 364, 196, 0.8],
  [6, 344, 288, 1.0],
];

export default compose({
  title: 'The prince and Snow White dance at their wedding, and the seven dwarfs dance with them',
  seed: 7310,
  washes: [
    { c: PAL.green, o: 0.35, d: `${ground}L400 300L0 300Z` },
    ...flags.map(([x, y, c]) => ({ c, o: 0.85, d: flagD(x, y) })),
  ],
  lines: [string],
  fine: [
    flags.map(([x, y]) => flagD(x, y)).join(''),
    hatch(10, 292, 390, 297, 10, 6, 160, 3),
    'M182 96l0 8M178 100l8 0M268 112l0 6M265 115l6 0',
  ],
  once: `<path d="${note(150, 110)}${note(260, 88)}${note(70, 120)}"/>`,
  parts: [
    ...dancers.map(([n, x, y, s], i) =>
      place(dwarf({ n, mood: i % 2 ? 'laugh' : 'shut', legs: 'dance', arms: DW_ARMS.up }), `translate(${x} ${y}) scale(${i % 2 ? s : -s} ${s})`),
    ),
    place(
      snowWhite({
        mood: 'shut',
        legs: SW_LEGS.walk,
        arms: [
          [[-13, -60, 7], [-22, -58, 6.5], [-30, -66, 6]],
          [[13, -60, 7], [22, -74, 6.5], [30, -86, 6]],
        ],
      }),
      SW,
    ),
    place(
      prince({
        mood: 'shut',
        legs: PR_LEGS.dance,
        arms: [
          [[-19, -108, 9], [(mx - 19) / 2 - 4, (my - 108) / 2 - 6, 8.5], [mx, my, 8]],
          [[19, -108, 9], [32, -96, 8.5], [24, -82, 8]],
        ],
      }),
      PR,
    ),
  ],
});
