import { PAL, hatch, rays, transformPath, tufts } from '../lib.mjs';
import { compose, dot, lion, place, vixen } from './characters.mjs';

// The Old Lion and the Fox, 1 (cover): the old Lion lies at the door of his cave, moaning that he is
// ill (sad brows, heavy lids, a frown), but his eyes slide sideways to watch the red Fox, who has
// stopped a little way off and looks at him, one brow raised. No footprints yet: that is the puzzle.
const GROUND = 262;
// The lion and his cave share the lion's own coordinates (ground at y = 255).
const LT = `translate(108 ${GROUND}) scale(0.8) translate(-150 -255)`;
const FT = `translate(320 ${GROUND}) scale(-0.84 0.84)`;
const L = (d) => transformPath(d, LT);

// The rocky hill, and the dark mouth of the cave to the left of his head (it disappears behind his
// mane and his back): both stop at his outline, so their washes do not darken him.
const hill = 'M-110 255C-110 120 -40 14 80 -2C190 -14 290 40 306 120C314 170 318 220 318 255';
const mouth = 'M-36 255C-38 150 10 70 90 56C130 50 152 62 160 72';
const dark =
  'M-36 255C-38 150 10 70 90 56C130 50 156 64 166 80C150 94 134 114 130 140C128 160 130 176 134 190C100 182 80 186 66 198C46 212 40 236 46 255Z';
const rock =
  'M-110 255C-110 120 -40 14 80 -2C190 -14 290 40 306 120C314 170 318 220 318 255L238 255C236 240 236 232 238 218C252 206 260 192 262 172C266 150 260 122 244 106C228 90 210 82 192 82C180 82 172 78 166 80C156 64 130 50 90 56C10 70 -38 150 -36 255Z';
const cracks = 'M-80 160l14 10l-4 14M-60 80l12 6M30 20l10 12l14 0M200 20l-6 14M250 34l10 8M-96 220l12 -4M296 150l-8 10l4 12M290 226l12 -4';


const groundLine = `M0 ${GROUND}C80 ${GROUND - 2} 160 ${GROUND + 2} 240 ${GROUND}C300 ${GROUND - 2} 350 ${GROUND + 1} 400 ${GROUND - 1}`;

export default compose({
  title: 'The Old Lion and the Fox',
  seed: 4411,
  washes: [
    { c: PAL.grey, o: 0.6, d: L(rock) },
    { c: PAL.ochre, o: 0.25, d: L(rock) },
    { c: PAL.ink, o: 0.55, d: L(dark) },
    { c: PAL.slate, o: 0.6, d: L(dark) },
    { c: PAL.ochre, o: 0.45, d: `${groundLine}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.75, d: dot(352, 52, 19) },
    { c: PAL.green, o: 0.3, d: `M250 ${GROUND}C300 ${GROUND - 2} 350 ${GROUND + 1} 400 ${GROUND - 1}L400 300L300 300Z` },
  ],
  lines: [L(hill), L(mouth), groundLine],
  fine: [L(cracks), dot(352, 52, 19), rays(352, 52, 25, 36, 11, 4), hatch(20, 282, 380, 284, 12, 6, 160, 5), tufts([[262, GROUND], [380, GROUND], [12, GROUND]], 9, 4)],
  parts: [place(lion({ mood: 'ill', look: 3.2 }), LT), place(vixen(), FT)],
});
