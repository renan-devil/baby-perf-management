import { PAL, hatch } from '../lib.mjs';
import { compose, dot, f, geppetto, pinocchio, place } from './characters.mjs';

// Pinocchio, 2: out in the falling snow, Geppetto stands in his shirtsleeves (he has sold his only
// coat) and holds out a brand-new schoolbook. Pinocchio reaches for it, delighted; the old man
// hugs himself against the cold, shivering but smiling.
const ground = 'M0 272C110 266 290 266 400 272';
const drift = 'M0 270C110 264 290 264 400 270L400 300L0 300Z';

/** A snowflake: a little six-armed star at (x, y), size s. */
const flake = (x, y, s = 3.2) => {
  let d = '';
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI) / 3 + 0.3;
    d += `M${f(x - Math.cos(a) * s)} ${f(y - Math.sin(a) * s)}L${f(x + Math.cos(a) * s)} ${f(y + Math.sin(a) * s)}`;
  }
  return d;
};
const flakes = [[30, 40], [80, 90], [140, 30], [200, 70], [250, 24], [320, 60], [372, 110], [350, 30], [40, 160], [300, 150], [190, 130], [380, 200], [20, 230], [240, 110], [170, 92]];

// the schoolbook: a red cover with an ochre label, held out between them
const book = 'M180 180L206 176L208 202L182 206Z';
const label = 'M186 186L200 184L201 192L187 194Z';
const spine = 'M180 180C178 188 179 198 182 206';

// shivers around Geppetto in the cold air
const shiver = 'M60 150l-6 -3M58 160l-7 0M60 170l-6 3M148 112l6 -3M150 122l7 0M148 132l6 3';

export default compose({
  title: 'A schoolbook in the snow',
  seed: 702,
  washes: [
    { c: PAL.sky, o: 0.3, d: drift },
    { c: PAL.sky, o: 0.45, d: flakes.map(([x, y]) => dot(x, y, 4)).join('') },
  ],
  after: [
    { c: PAL.red, o: 0.8, d: book },
    { c: PAL.ochre, o: 0.9, d: label },
  ],
  lines: [ground, book],
  fine: [flakes.map(([x, y]) => flake(x, y)).join(''), label, spine, shiver, hatch(20, 284, 380, 284, 14, 6, 170, 5)],
  parts: [
    place(
      geppetto({
        mood: 'smile',
        look: 1,
        tilt: 4,
        arms: [
          [[-17, -94, 9], [-12, -76, 8], [4, -74, 7.5], [10, -78, 7.5]],
          [[17, -94, 9], [30, -86, 8], [44, -78, 7.5], [50, -76, 7.5]],
        ],
      }),
      'translate(116 278) scale(1.3)',
    ),
    place(
      pinocchio({
        mood: 'wow',
        look: -1,
        up: 1,
        arms: [
          [[-11, -63, 5.2], [-22, -70, 4.2], [-31, -78, 4.2]],
          [[11, -63, 5.2], [22, -68, 4.2], [26, -84, 4.2]],
        ],
      }),
      'translate(238 276) scale(1.1)',
    ),
  ],
});
