import { PAL, transformPath } from '../lib.mjs';
import { compose, dot, mouse, place, room } from './characters.mjs';

// The Tale of Two Bad Mice, 5: early in the morning, Hunca Munca sweeps the dolls' house with her
// own tiny broom, swish, swish! By the fireplace hangs Lucinda's Christmas stocking, with the
// shiny silver sixpence that Tom Thumb slipped in peeping out of the top.
const HUNCA = 'translate(112 274) scale(1.55)';

// Hunca Munca's broom, in her own coordinates: the handle runs through both paws, the bristles
// brush the floor in front of her
const handle = 'M14 -64L42 -8';
const bristles = 'M38 -12L46 -14L62 0L58 2L36 2L34 -2Z';
const bristleMarks = 'M40 -6l-2 6M46 -8l0 9M52 -6l2 7M57 -3l1 4';
const tie = 'M37 -12L46 -15';
const swish = 'M66 -10q8 -4 14 2M70 -20q10 -6 18 2M30 4q-8 2 -14 -1';
const dust = [dot(76, -2, 1.2), dot(84, -8, 1), dot(80, -16, 0.9), dot(90, -3, 1)].join('');
const broom = (d) => transformPath(d, HUNCA);

// the fireplace on the right: mantelshelf, chimney breast, a dark grate with a glowing fire
const breast = 'M250 112L376 112L376 266L250 266Z';
const mantel = 'M240 104L386 104L386 114L240 114Z';
const grate = 'M306 266L306 200C306 180 360 180 360 200L360 266Z';
const fire = 'M316 262C314 246 324 238 326 226C332 238 336 230 336 220C344 232 352 244 350 262Z';
// Lucinda's red stocking with its white cuff, hanging from the mantelshelf on a little loop, and
// the silver sixpence peeping out of the top
const stocking = 'M266 144L290 144L290 196C290 206 284 212 274 212L252 212C242 212 242 198 252 196C260 194 266 190 266 182Z';
const cuff = 'M263 132L293 132L293 146L263 146Z';
const loop = 'M270 114C266 120 268 128 272 132';
const coin = 'M266 132C266 116 290 116 290 132';
const coinFill = 'M266 133C266 116 290 116 290 133Z';
const coinHole = 'M266 133L290 133C290 116 266 116 266 133Z';
const coinMarks = 'M272 125q6 -5 12 0';
const sparkle = 'M294 120l9 -5M296 128l10 0M260 120l-9 -5M258 128l-10 0';
// a sprig of holly on the mantelshelf, for Christmas
const holly = 'M340 104C336 96 342 92 346 96C346 90 354 90 354 96C358 92 364 96 360 104Z';

export default compose({
  title: 'Swish, swish, swish!',
  seed: 75,
  washes: [
    { c: PAL.terracotta, o: 0.45, d: breast + coinHole },
    { c: PAL.ochre, o: 0.75, d: mantel },
    { c: PAL.ink, o: 0.7, d: grate },
    { c: PAL.ochre, o: 0.95, d: fire },
    { c: PAL.red, o: 0.6, d: fire },
    { c: PAL.red, o: 0.9, d: stocking },
    { c: PAL.grey, o: 0.55, d: coinFill },
    { c: PAL.slate, o: 0.35, d: 'M282 119C288 122 290 126 290 133L284 133C284 128 284 124 282 119Z' },
    { c: PAL.green, o: 0.9, d: holly },
    { c: PAL.red, o: 0.9, d: dot(346, 100, 2.2) + dot(352, 101, 2.2) },
    { c: PAL.ochre, o: 0.8, d: broom(bristles) },
    { c: PAL.terracotta, o: 0.7, d: broom('M13 -64L17 -64L45 -8L41 -8Z') },
  ],
  whites: cuff,
  glints: '<path d="M270 126C270 122 273 120 276 120C274 122 272 124 272 127Z"/>',
  lines: [breast, mantel, grate, stocking, cuff, coin, broom(handle), broom(bristles)],
  fine: [loop, coinMarks, sparkle, holly, 'M266 164q12 3 24 0', broom(bristleMarks), broom(tie), broom(swish)],
  fills: `<path d="${broom(dust)}"/>`,
  parts: [
    room({ x0: 14, x1: 386, y0: 16, floor: 190, t: 12, seed: 11, gaps: [[64, 232], [250, 376]] }),
    place(mouse({ who: 'hunca', arms: 'sweep', mood: 'busy' }), HUNCA),
  ],
});
