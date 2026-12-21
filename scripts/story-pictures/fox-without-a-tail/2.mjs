import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, noTail, place, sitter } from './characters.mjs';

// The Fox Without a Tail, 2: under the old oak, the fox without a tail stands tall on a stump and
// makes a grand speech, one paw raised. A red fox with a fine bushy tail listens, and at the back the
// old grey fox smiles a knowing smile.
const SPEAKER = 'translate(134 222) scale(1.15)';
const LISTENER = 'translate(244 262) scale(-0.98 0.98)';
const GREY = 'translate(342 256) scale(-0.94 0.94)';

const ground = 'M0 262C80 259 170 263 260 261C320 259 370 262 400 260';
// the old oak at the left edge: a thick trunk and a corner of its crown
const trunk = 'M14 262C20 220 16 150 24 92M58 262C52 220 58 150 52 92M6 264C20 256 44 256 66 264';
const bark = 'M30 230c3 6 3 12 0 18M44 170c-3 6 -3 12 0 16M34 120c2 4 2 8 0 12';
const crown = 'M-4 96C8 104 26 100 34 92C44 102 62 98 68 86C82 86 90 74 86 62C96 52 92 34 78 32C80 16 64 4 50 10C42 -4 22 -6 12 6C4 0 -4 2 -4 2';
const acorns = 'M62 60c-3 0 -5 3 -4 6c1 3 7 3 8 0c1 -3 -1 -6 -4 -6ZM28 70c-3 0 -5 3 -4 6c1 3 7 3 8 0c1 -3 -1 -6 -4 -6Z';
// the stump he stands on
const stump = 'M106 262C110 246 110 234 108 222M162 262C158 246 158 234 160 222M108 222C112 214 156 214 160 222C156 230 112 230 108 222Z';
const rings = 'M124 222c4 -3 16 -3 20 0c-4 3 -16 3 -20 0M156 246c4 4 8 10 8 16';
// his grand words: little lines spilling from his mouth
const words = 'M190 70q5 -3 7 -9M196 78q7 -1 11 -6M200 87q6 0 10 -2';

export default compose({
  title: 'The grand speech under the oak',
  seed: 1907,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 258C80 255 170 259 260 257C320 255 370 258 400 256L400 300L0 300Z' },
    { c: PAL.green, o: 0.6, d: `${crown}L-4 96Z` },
    { c: PAL.green, o: 0.3, d: 'M8 60C20 48 44 46 62 54C72 62 66 74 54 76C38 78 16 74 8 60Z' },
    { c: PAL.ochre, o: 0.55, d: 'M16 262C22 220 18 150 26 94L50 94C56 150 50 220 56 262Z' },
    { c: PAL.ochre, o: 0.8, d: acorns },
    { c: PAL.ochre, o: 0.6, d: 'M108 222C112 234 110 246 106 262L162 262C158 246 158 234 160 222C156 230 112 230 108 222Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M108 222C112 214 156 214 160 222C156 230 112 230 108 222Z' },
    { c: PAL.slate, o: 0.3, d: 'M200 266C200 258 260 256 300 257C350 258 392 260 390 266C384 272 330 272 290 272C240 272 200 271 200 266Z' },
  ],
  lines: [ground, trunk, crown, stump],
  fine: [
    bark,
    acorns,
    rings,
    words,
    hatch(80, 286, 380, 288, 10, 6, 160, 6),
    tufts([[80, 262], [180, 262], [300, 261], [390, 260]], 9, 8),
  ],
  parts: [
    place(noTail('speech', 'proud'), SPEAKER),
    place(sitter({ mood: 'listen' }), LISTENER),
    place(sitter({ grey: true, mood: 'smug' }), GREY),
  ],
});
