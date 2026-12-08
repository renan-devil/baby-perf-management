import { PAL, hatch, tufts } from '../lib.mjs';
import { DOVE_BEAK, compose, coo, dove, flyer, magpie, nest, place } from './characters.mjs';

// The Magpie's Nest, 2: the half-built nest of mud and twigs stands in the middle. The other birds
// fly off one by one in every direction, while Madge stands crossly beside the nest, beak open, and
// the Turtle-dove sits alone on her twig, eyes shut, cooing away and not listening at all.
const MADGE = 'translate(126 250) scale(1.95)';
const NEST = 'translate(248 252) scale(1.2)';
const DOVE = 'translate(352 156) scale(-1.3 1.3)';

const ground = 'M0 250C80 246 170 252 250 248C320 245 370 248 400 246';
const groundWash = 'M0 250C80 246 170 252 250 248C320 245 370 248 400 246L400 300L0 300Z';
const twig = 'M400 154C376 156 346 158 318 156M400 164C376 165 346 166 318 162M318 156C314 157 314 161 318 162';
// Madge's cross little puffs above her head
const puffs = 'M164 132l-4 -10M174 134l2 -11M182 140l8 -7';

export default compose({
  title: "The Magpie's Nest",
  seed: 529,
  washes: [
    { c: PAL.green, o: 0.4, d: groundWash },
    { c: PAL.ochre, o: 0.5, d: 'M400 154C376 156 346 158 318 156C314 157 314 161 318 162C346 166 376 165 400 164Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M400 154C376 156 346 158 318 156C314 157 314 161 318 162C346 166 376 165 400 164Z' },
  ],
  lines: [ground, twig],
  fine: [
    puffs,
    tufts([[20, 254], [300, 252], [380, 250], [60, 292], [250, 294]], 9, 17),
    hatch(20, 296, 380, 296, 12, 6, 165, 9),
  ],
  once: `<path d="${place({ fine: [coo(DOVE_BEAK[0] + 4, DOVE_BEAK[1] - 1, 3, 7)] }, DOVE).fine[0]}"/>`,
  parts: [
    place(nest(), NEST),
    place(magpie({ eye: 'cross', beak: 'open' }), MADGE),
    place(dove(), DOVE),
    // the others flying off, one by one, every which way
    place(flyer('thrush'), 'translate(64 70) rotate(-24) scale(-1.15 1.15)'),
    place(flyer('owl'), 'translate(196 64) rotate(-30) scale(1.25)'),
    place(flyer('blackbird'), 'translate(334 62) rotate(-14) scale(1.1)'),
    place(flyer('sparrow'), 'translate(138 112) rotate(-10) scale(-0.9 0.9)'),
    place(flyer('starling'), 'translate(262 30) rotate(-20) scale(0.85)'),
  ],
});
