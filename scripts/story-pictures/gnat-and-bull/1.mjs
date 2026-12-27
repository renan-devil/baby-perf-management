import { PAL, rays, tufts } from '../lib.mjs';
import { bull, compose, dot, gnat, place } from './characters.mjs';

// The Gnat and the Bull, 1 (cover): in a big green meadow, the big brown Bull stands calmly munching
// the grass, while the tiny Gnat buzzes round his head, leaving a loopy dotted trail behind her.
const BULL = 'translate(262 246) scale(1.3)';
const GNAT = 'translate(104 92) scale(1.5)';
const meadow = 'M0 186C80 180 160 184 240 180C300 177 360 181 400 178L400 300L0 300Z';
const horizon = 'M0 186C40 183 80 182 110 182M300 178C340 178 370 179 400 177';
const sun = dot(350, 52, 16);
// the gnat's flight: a loop-the-loop that ends at her tail
const trail = 'M60 200C40 170 44 140 70 136C92 134 96 158 78 162C60 166 54 130 64 112C70 102 74 98 78 96';
// a mouthful of grass hanging from the bull's muzzle
const grass = 'M136 182l-4 14M140 183l1 15M144 182l5 12';

export default compose({
  title: 'The Gnat and the Bull',
  seed: 5021,
  washes: [
    { c: PAL.green, o: 0.42, d: meadow },
    { c: PAL.green, o: 0.2, d: 'M0 250C120 244 280 252 400 246L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.72, d: sun },
    { c: PAL.sky, o: 0.28, d: 'M200 40C210 26 238 26 246 38C258 34 272 42 266 54C246 60 214 60 200 40Z' },
  ],
  lines: [horizon, sun],
  fine: [
    rays(350, 52, 21, 31, 10, 3),
    grass,
    'M200 40C210 26 238 26 246 38C258 34 272 42 266 54',
    // buzz marks round the gnat
    'M74 80q-4 4 0 8M68 76q-5 6 0 13M130 70q3 -4 7 -3',
    tufts([[30, 196], [90, 260], [176, 284], [356, 200], [372, 272], [26, 288]], 11, 4),
  ],
  once: `<path d="${trail}" stroke-dasharray="3 6" opacity="0.7"/>`,
  parts: [place(bull(), BULL), place(gnat({ mood: 'cheeky' }), GNAT)],
});
