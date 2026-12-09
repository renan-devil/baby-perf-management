import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, gerda, oval, pigeon, place, robberGirl } from './characters.mjs';

// The Snow Queen, 6: in the dark forest the wild little robber girl holds Gerda's hand, while two
// wood pigeons on a branch above them coo their news: "We saw Kai, in the Snow Queen's sleigh!"
const R = 'translate(146 268) scale(1.6)';
const G = 'translate(254 268) scale(1.6)';

const ground = 'M0 268C80 264 160 270 240 266C300 263 360 268 400 266';
// dark trunks at the sides and the branch the pigeons sit on
const trunkL = 'M20 268C26 200 22 120 30 -4M64 268C58 200 62 120 56 -4';
const trunkR = 'M346 268C350 200 346 120 352 -4M390 268C384 200 388 120 384 -4';
const branch = 'M58 96C120 84 190 82 260 80C300 78 330 84 350 90M58 104C120 94 190 92 260 90C300 88 330 92 348 98';
const twigs = 'M120 90C116 76 108 70 100 66M290 86C296 72 304 66 312 64';
const trunkFill = 'M20 268C26 200 22 120 30 -4L56 -4C62 120 58 200 64 268ZM346 268C350 200 346 120 352 -4L384 -4C388 120 384 200 390 268Z';
// the dark of the forest, with a paler clearing where the two girls stand
const dark = `M0 0L400 0L400 300L0 300Z${oval(200, 186, 150, 118)}`;
// "coo, coo"
const coo = 'M176 52q-4 -4 0 -8q4 4 0 8ZM186 44q-4 -4 0 -8q4 4 0 8ZM224 44q-4 -4 0 -8q4 4 0 8ZM234 52q-4 -4 0 -8q4 4 0 8Z';

export default compose({
  title: 'The robber girl holds Gerda’s hand while the wood pigeons tell their news',
  seed: 9106,
  washes: [
    { c: PAL.slate, o: 0.55, rule: 'evenodd', d: dark },
    { c: PAL.green, o: 0.3, rule: 'evenodd', d: dark },
    { c: PAL.green, o: 0.35, d: `${ground}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.45, d: trunkFill },
    { c: PAL.slate, o: 0.5, d: trunkFill },
    { c: PAL.terracotta, o: 0.5, d: 'M58 96C120 84 190 82 260 80C300 78 330 84 350 90L348 98C330 92 300 88 260 90C190 92 120 94 58 104Z' },
    { c: PAL.slate, o: 0.35, d: 'M58 96C120 84 190 82 260 80C300 78 330 84 350 90L348 98C330 92 300 88 260 90C190 92 120 94 58 104Z' },
  ],
  lines: [ground, trunkL, trunkR, branch],
  fine: [twigs, coo, 'M36 160q-2 10 0 18M46 220q2 10 0 18M362 140q2 10 0 18M372 210q-2 10 0 18', tufts([[90, 268], [200, 268], [310, 266]], 9, 3), hatch(100, 284, 300, 288, 10, 6, 160, 6)],
  parts: [
    place(pigeon(), 'translate(166 70) scale(1.5)'),
    place(pigeon(), 'translate(248 68) scale(-1.5 1.5)'),
    place(
      robberGirl({
        mood: 'grin',
        arms: [
          [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
          [[13, -60, 7], [22, -52, 6.5], [33, -46, 6]],
        ],
      }),
      R,
    ),
    place(
      gerda({
        mood: 'happy',
        tilt: -4,
        arms: [
          [[-13, -60, 7], [-22, -52, 6.5], [-33, -46, 6]],
          [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
        ],
      }),
      G,
    ),
  ],
});
