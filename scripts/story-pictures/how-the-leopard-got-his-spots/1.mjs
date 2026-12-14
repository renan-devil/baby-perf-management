import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, dot, leopard, place } from './characters.mjs';

// How the Leopard Got His Spots, 1 (cover): on the wide, sun-baked High Veldt, where everything is
// sandy-yellow, the Leopard (plain sandy-yellow, not one spot) lies flat in the yellow grass, chin on
// his paws, only his bright eyes peeping out: almost invisible.
const LT = 'translate(206 238) scale(1.2)';
const horizon = 'M8 150C80 147 150 152 220 149C290 146 350 151 392 148';
const sun = dot(330, 72, 22);
// tall grass in front of him and all round, so that he is half hidden
const front = tufts([[70, 262], [104, 258], [138, 262], [176, 260], [214, 262], [250, 259], [290, 262], [326, 258], [360, 262]], 26, 11);
const behind = tufts([[40, 214], [120, 206], [300, 210], [372, 216]], 16, 5);
// tall stalks of grass with seed heads, crossing in front of him
const stalk = (x, h, lean) => `M${x} 266q${-lean * 0.2} ${-h * 0.55} ${lean} ${-h}`;
const seed = (x, h, lean) => `M${x + lean} ${266 - h}q${-3 + lean * 0.05} -8 ${1 + lean * 0.1} -16q4 8 -1 16Z`;
const STALKS = [[84, 70, -14], [140, 84, 12], [196, 76, -12], [250, 82, 14], [346, 76, 12], [370, 58, -10]];
const stalks = STALKS.map(([x, h, l]) => stalk(x, h, l)).join('');
const seeds = STALKS.map(([x, h, l]) => seed(x, h, l)).join('');
const far = tufts([[60, 160], [150, 164], [250, 162], [350, 166]], 8, 9);

export default compose({
  title: 'How the Leopard Got His Spots',
  seed: 8101,
  washes: [
    { c: PAL.ochre, o: 0.35, d: `${horizon}C396 200 384 260 392 292C300 296 100 288 8 292C14 250 2 200 8 150Z` },
    { c: PAL.ochre, o: 0.85, d: sun },
  ],
  after: [{ c: PAL.ochre, o: 0.75, d: seeds }, { c: PAL.ochre, o: 0.5, d: 'M30 266C100 238 160 250 210 244C270 238 330 250 380 262L380 284L30 284Z' }],
  lines: [horizon],
  fine: [sun, stalks, seeds, rays(330, 72, 28, 42, 12, 4), front, behind, far, hatch(30, 282, 380, 284, 10, 6, 165, 2)],
  parts: [place(leopard({ head: 'flat', mood: 'open' }), LT)],
});
