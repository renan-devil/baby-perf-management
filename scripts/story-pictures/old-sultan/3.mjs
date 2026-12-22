import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { compose, place, sultan, wolf } from './characters.mjs';

// Old Sultan, 3: in front of the sheep pen, old Sultan plants his paws and shakes his head, "Oh no!",
// while the wolf licks his lips at the fat sheep behind the fence.
const SULTAN = 'translate(140 262) scale(0.92)';
const WOLF = 'translate(326 262) scale(-0.86 0.86)';

const ground = 'M0 262C80 259 170 263 260 261C320 259 370 262 400 260';
// the corner of the pen: a wooden fence, with a fat woolly sheep peeking over
const posts = 'M14 262L12 190M64 262L66 190';
const rails = 'M2 204C30 200 60 202 84 200M2 234C30 230 60 232 84 230';
const SHEEP = 'translate(40 198) scale(1.35)';
const fleece = transformPath('M-26 0c-6 -10 2 -20 10 -18c2 -10 16 -12 20 -4c6 -8 20 -4 18 6c10 0 12 14 2 18c-6 6 -44 6 -50 -2Z', SHEEP);
// her dark face looks out to the right, with a floppy ear and a sleepy eye
const face = transformPath('M18 -20c-4 0 -7 4 -6 9c1 5 5 7 8 6c3 -1 5 -5 4 -9c0 -4 -3 -6 -6 -6Z', SHEEP);
const ear = transformPath('M14 -16c-5 -2 -9 0 -10 3c4 1 7 0 10 -1Z', SHEEP);
const eye = transformPath('M18 -14q2 1.5 4 0', SHEEP);
// he shakes his head: curved motion marks on both sides of it
const shake = 'M150 150q-8 10 -2 22M142 144q-10 14 -2 32M214 128q10 6 8 18M222 120q12 8 10 26';

export default compose({
  title: 'Sultan says no to the wolf',
  seed: 4303,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M120 70C160 40 260 36 320 54C360 66 370 94 340 106C290 122 200 118 150 106C118 98 100 86 120 70Z' },
    { c: PAL.green, o: 0.36, d: 'M0 258C80 255 170 259 260 257C320 255 370 258 400 256L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.55, d: 'M8 262L8 190L18 190L18 262ZM60 262L60 190L70 190L70 262Z' },
    { c: PAL.ochre, o: 0.5, d: 'M2 198C30 194 60 196 84 194L84 206C60 208 30 206 2 210ZM2 228C30 224 60 226 84 224L84 236C60 238 30 236 2 240Z' },
    { c: PAL.grey, o: 0.22, d: fleece },
    { c: PAL.slate, o: 0.85, d: `${face}${ear}` },
    { c: PAL.slate, o: 0.3, d: 'M80 266C80 258 160 256 220 257C300 258 390 260 388 266C380 272 300 274 240 274C160 274 80 272 80 266Z' },
  ],
  lines: [ground, posts, rails, fleece],
  fine: [face, ear, shake, hatch(30, 286, 380, 288, 12, 6, 160, 6), tufts([[40, 262], [230, 262], [390, 260]], 9, 8)],
  glints: `<path d="${eye}" stroke="${PAL.paper}" stroke-width="1.4" fill="none"/>`,
  parts: [place(sultan({ pose: 'stand', mood: 'firm' }), SULTAN), place(wolf({ pose: 'stand', mood: 'lick' }), WOLF)],
});
