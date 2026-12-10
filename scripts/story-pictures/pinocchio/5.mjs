import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, dot, limb, oval, pinocchio, place, sparkles } from './characters.mjs';

// Pinocchio, 5: Pinocchio has told a fib, and his nose has grown and grown, so long that a little
// bird has come to perch on it and sing. He holds his nose, ashamed, while the Blue Fairy, with her
// long sky-blue hair, looks on with a gentle, knowing smile.
const ground = 'M0 280C120 276 280 276 400 280';

// ---- the Blue Fairy (feet at 0,0), about 150 tall: long sky-blue hair, a pale rose gown ----
const face = oval(0, -118, 11, 12);
const cap = 'M-12.4 -116C-14 -131 -6 -137 0 -137C6 -137 14 -131 12.4 -116C10 -122 6 -128 0 -129C-6 -128 -10 -122 -12.4 -116Z';
const lockL = 'M-12 -124C-21 -112 -24 -96 -26 -80C-28 -70 -32 -62 -30 -54C-26 -56 -22 -54 -20 -58C-16 -56 -14 -60 -14 -64C-16 -86 -14 -104 -10.6 -114Z';
const lockR = 'M12 -124C21 -112 24 -96 26 -80C28 -70 32 -62 30 -54C26 -56 22 -54 20 -58C16 -56 14 -60 14 -64C16 -86 14 -104 10.6 -114Z';
const gown = 'M-8 -104C-14 -102 -16 -96 -16 -88C-16 -76 -20 -60 -24 -42C-28 -26 -33 -10 -38 0L38 0C33 -10 28 -26 24 -42C20 -60 16 -76 16 -88C16 -96 14 -102 8 -104C4 -101 -4 -101 -8 -104Z';
const sash = 'M-17 -82C-6 -79 6 -79 17 -82L17.4 -76C6 -73 -6 -73 -17.4 -76Z';
const folds = 'M-8 -70q-6 30 -16 66M8 -70q6 30 16 66M0 -72l0 70';
const armL = limb([[-14, -98, 7], [-20, -84, 6], [-22, -70, 6], [-21, -64, 6]]);
const armR = limb([[14, -98, 7], [26, -104, 6], [34, -116, 6], [36, -120, 6]]);
const hands = dot(-21, -61, 3.8) + dot(37, -122, 3.8);
const wand = 'M38 -124L52 -146';
const star = 'M53 -158L55.4 -151.6L62 -151.4L56.8 -147.4L58.6 -141L53 -144.8L47.4 -141L49.2 -147.4L44 -151.4L50.6 -151.6Z';
const fairyFace = 'M-7.4 -118q2.6 -2.6 5.2 0M2.2 -118q2.6 -2.6 5.2 0M-3.4 -111.6q3.4 2.6 6.8 0M0.4 -116c1.4 1 1.4 2.2 -0.4 2.4';
const fairy = {
  lines: [gown, armL, armR, face],
  fine: [lockL, lockR, cap, oval(9, -128, 2.6, 2.6), sash, folds, hands, wand, star, fairyFace, 'M0 -129l0 -7M-6 -128q-4 4 -5 10M6 -128q4 4 5 10M-19 -104q-3 14 -4 30M19 -104q3 14 4 30M-24 -78q-2 8 -4 18M24 -78q2 8 4 18'],
  washes: [
    { c: PAL.sky, o: 1, d: `${cap}${lockL}${lockR}` },
    { c: PAL.rose, o: 0.38, d: `${gown}${armL}Z${armR}Z` },
    { c: PAL.sky, o: 0.9, d: sash },
    { c: PAL.rose, o: 0.3, d: `${face}${hands}` },
    { c: PAL.rose, o: 0.6, d: dot(-7, -113, 2) + dot(7, -113, 2) },
    { c: PAL.ochre, o: 0.95, d: star + oval(9, -128, 2.6, 2.6) },
  ],
};

// ---- a little robin (feet at 0,0) ----
const bBody = 'M-8 -6C-9 -12 -3 -15 3 -13C5 -17 11 -17 12 -13C13 -10 10 -8 9 -7C6 -1 -2 0 -8 -6Z';
const bTail = 'M-8 -7L-16 -11L-14 -5Z';
const bBreast = 'M9 -7C8 -3 4 -2 2 -3C4 -6 6 -8 9 -8Z';
const bird = {
  lines: [bBody, bTail],
  fine: ['M12 -13L17 -12L12 -11', 'M0 -2l-1 3M4 -2l1 3', 'M-4 -9q4 2 8 0'],
  washes: [{ c: PAL.ochre, o: 0.85, d: bBody + bTail }, { c: PAL.red, o: 0.7, d: bBreast }],
  fills: [dot(8, -13, 1)],
};
// a song: two little notes
const notes = 'M322 128l0 -12l6 -2l0 12M322 128c-3 0 -4 3 -1 3c3 0 3 -3 1 -3M328 126c-3 0 -4 3 -1 3c3 0 3 -3 1 -3M340 116l0 -12M340 116c-3 0 -4 3 -1 3c3 0 3 -3 1 -3M340 104l5 3';

export default compose({
  title: 'The Blue Fairy and the long nose',
  seed: 705,
  washes: [{ c: PAL.green, o: 0.35, d: 'M0 278C120 274 280 274 400 278L400 300L0 300Z' }],
  lines: [ground],
  fine: [notes, tufts([[20, 280], [180, 278], [330, 278], [380, 280]], 9, 5), hatch(150, 290, 360, 290, 8, 6, 170, 3)],
  parts: [
    place(fairy, 'translate(86 280) scale(1.42)'),
    sparkles([[192, 72, 5], [150, 46, 4], [186, 40, 3.4]]),
    place(
      pinocchio({
        mood: 'worried',
        look: 1,
        nose: 62,
        arms: [
          [[-11, -63, 5.2], [-16, -52, 4.2], [-18, -41, 4.2]],
          [[11, -63, 5.2], [22, -68, 4.2], [30, -78, 4.2]],
        ],
      }),
      'translate(222 280) scale(1.36)',
    ),
    place(bird, 'translate(306 172) scale(1.2)'),
  ],
});
