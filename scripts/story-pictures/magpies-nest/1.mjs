import { PAL, hatch, tufts } from '../lib.mjs';
import { blackbird, compose, magpie, mudCake, owl, pats, place, sparrow, thrush } from './characters.mjs';

// The Magpie's Nest, 1 (cover): Madge the Magpie stands proudly by a round cake of mud and pats it
// with her foot, while the other birds crowd round to watch: the speckled Thrush and the little
// Sparrow on the ground, the Owl and the Blackbird on a branch above.
const MADGE = 'translate(252 244) scale(-2.35 2.35)';
const CAKE = 'translate(140 248) scale(1.3)';
const THRUSH = 'translate(50 249) scale(1.2)';
const SPARROW = 'translate(98 288) scale(0.85)';
const OWL = 'translate(58 128) scale(1.35)';
const BLACKBIRD = 'translate(128 124) scale(1.05)';

const ground = 'M0 246C80 242 170 248 250 244C320 241 370 244 400 242';
const groundWash = 'M0 246C80 242 170 248 250 244C320 241 370 244 400 242L400 300L0 300Z';
const branch = 'M0 126C50 128 110 126 176 120M0 138C50 139 110 135 176 128M176 120C182 121 182 127 176 128';
const twig = 'M150 124C160 112 166 104 176 100';
const leaf = 'M176 100C182 92 192 92 194 96C188 102 182 102 176 100Z';

export default compose({
  title: "The Magpie's Nest",
  seed: 523,
  washes: [
    { c: PAL.green, o: 0.4, d: groundWash },
    { c: PAL.ochre, o: 0.5, d: 'M0 126C50 128 110 126 176 120C182 121 182 127 176 128C110 135 50 139 0 138Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M0 126C50 128 110 126 176 120C182 121 182 127 176 128C110 135 50 139 0 138Z' },
    { c: PAL.green, o: 0.7, d: leaf },
    { c: PAL.sky, o: 0.28, d: 'M250 60C258 42 300 36 322 48C344 36 384 44 382 66C396 72 390 88 372 88L262 88C242 88 238 66 250 60Z' },
  ],
  lines: [ground, branch, twig, leaf],
  fine: [
    pats(140, 214),
    tufts([[20, 250], [200, 252], [330, 248], [380, 246], [250, 292], [40, 292]], 9, 11),
    hatch(20, 296, 380, 296, 12, 6, 165, 5),
    'M30 130c4 2 8 2 12 0M100 131c4 2 8 2 12 0',
  ],
  parts: [
    place(mudCake(), CAKE),
    place(owl(), OWL),
    place(blackbird(), BLACKBIRD),
    place(thrush(), THRUSH),
    place(magpie({ eye: 'proud', foot: [36, -14] }), MADGE),
    place(sparrow(), SPARROW),
  ],
});
