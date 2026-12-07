import { PAL, hatch } from '../lib.mjs';
import { bear, compose, dot, place, sister, snowflakes } from './characters.mjs';

// Snow-White and Rose-Red, 3: by the fire, the bear lies stretched out on the floor, eyes shut,
// humming happily, while Snow-White sweeps the snow off his fur with the broom (swish, swish!) and
// Rose-Red pats his big head and laughs. Outside the window, the snow is still falling.
const BEAR = 'translate(228 282) scale(-0.86 0.86)';
const SNOW = 'translate(86 282) scale(1.35)';
const ROSE = 'translate(372 282) scale(1.3)';

// the fireplace on the left, cut by the edge: a stone hearth, a mantel shelf and a crackling fire
const hearth = 'M50 282L50 152M0 146L56 146L56 152L0 152';
const hearthFill = 'M0 282L0 152L50 152L50 282Z';
const mouth = 'M0 282L0 200C8 186 30 186 38 204L38 282Z';
const flames = 'M2 280C0 266 6 254 10 244C12 256 16 258 18 250C20 238 24 230 26 222C30 236 34 246 32 258C34 254 35 250 36 247C38 260 36 270 34 280Z';
const inner = 'M10 280C8 270 14 264 16 258C18 266 22 266 24 260C28 268 28 274 26 280Z';
const logs = 'M0 278L36 270M2 270L36 280';
const stones = 'M38 176L50 176M38 214L50 214M38 248L50 248M18 152L18 164M40 152L40 164M0 176l8 0';
// the window, with snow falling in the dark outside
const win = 'M166 52L250 52L250 132L166 132Z';
const bars = 'M208 52L208 132M166 92L250 92';
const sill = 'M160 132L256 132L256 138L160 138Z';
// the broom: its handle in Snow-White's hands, its straw head brushing the bear's back
const handle = 'M80 178L130 200';
const bristles = 'M126 195L132 207L160 224L158 200Z';
const straw = 'M136 200L148 214M142 198L156 218M148 199L158 212';
// snow on his fur, and puffs of it flying up off his back
const snowOn = 'M182 203c4 -5 12 -5 14 0c-4 2 -10 2 -14 0ZM224 201c4 -5 12 -5 14 0c-4 2 -10 2 -14 0Z';
const puffs = dot(170, 192, 3.4) + dot(182, 178, 2.6) + dot(162, 174, 2.2) + dot(196, 186, 2) + dot(176, 162, 1.8);
// "swish, swish" marks over the broom, and a happy "mmm" hum by the bear's head
const swish = 'M118 176q10 -6 22 -4M124 166q8 -4 16 -2';
const hum = 'M290 180q3 -4 6 0q3 -4 6 0q3 -4 6 0M296 168q3 -4 6 0q3 -4 6 0';

export default compose({
  title: 'Playing with the bear',
  seed: 463,
  washes: [
    { c: PAL.ochre, o: 0.18, d: 'M56 26C160 22 300 26 398 24L398 282L56 282Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M0 282C100 280 220 284 400 281L400 298L0 298Z' },
    { c: PAL.grey, o: 0.55, d: hearthFill },
    { c: PAL.ink, o: 0.55, d: mouth },
    { c: PAL.terracotta, o: 0.6, d: 'M0 146L56 146L56 152L0 152Z' },
    { c: PAL.red, o: 0.85, d: flames },
    { c: PAL.ochre, o: 0.95, d: inner },
    { c: PAL.terracotta, o: 0.85, d: 'M0 276L36 268L36 272L0 280Z' },
    { c: PAL.ochre, o: 0.3, d: 'M38 282C70 268 110 266 150 282Z' },
    { c: PAL.slate, o: 0.6, d: win },
    { c: PAL.ink, o: 0.25, d: win },
    { c: PAL.terracotta, o: 0.7, d: sill },
    { c: PAL.ochre, o: 0.9, d: bristles },
  ],
  lines: [hearth, mouth, win, sill, handle, bristles],
  fine: [flames, inner, logs, stones, bars, straw, swish, hum, hatch(60, 292, 390, 292, 10, 10, 178, 4)],
  parts: [
    snowflakes([[176, 64, 2], [196, 78, 1.6], [186, 104, 2.2], [222, 66, 1.8], [238, 82, 2.2], [228, 112, 1.8], [178, 122, 1.6], [242, 120, 1.6]]),
    place(bear({ pose: 'lie', mood: 'content' }), BEAR),
    { whites: [snowOn, puffs], fine: [snowOn], once: [puffs] },
    place(
      sister({
        who: 'snow',
        mood: 'smile',
        tilt: 6,
        arms: [
          [[-9, -72, 6], [-3, -62, 5.5], [16, -68, 5]],
          [[9, -72, 6], [22, -68, 5.5], [32, -61, 5]],
        ],
      }),
      SNOW,
    ),
    place(
      sister({
        who: 'rose',
        mood: 'laugh',
        tilt: -8,
        arms: [
          [[-9, -72, 6], [-24, -64, 5.5], [-40, -51, 5]],
          [[9, -72, 6], [20, -80, 5.5], [23, -93, 5]],
        ],
      }),
      ROSE,
    ),
  ],
});
