import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { BOAR_FACE, boarEar, boarSnout, cat, compose, place, wolf } from './characters.mjs';

// Old Sultan, 5: the boar hides under a pile of leaves, but his hairy ear sticks out and twitches.
// "A mouse!" thinks the cat, and pounces on it, while the wolf, very embarrassed, hides up the tree.
const CAT = 'translate(140 186) scale(1)';
const EAR = 'translate(188 224) rotate(10) scale(1.3)';
const SNOUT = 'translate(146 256)';
const WOLF = 'translate(316 118) scale(-0.8 0.8)';

const ground = 'M0 262C80 259 170 263 260 261C320 259 370 262 400 260';
// the tree, with a strong branch the wolf sits on
const trunk = 'M344 262C350 210 346 150 352 40M384 262C378 210 384 150 382 40';
const branch = 'M346 120C320 116 290 112 256 112C248 112 246 122 254 122C290 124 320 132 346 140M300 114C292 104 286 98 276 94';
const pile = 'M110 262C110 236 140 220 176 218C210 216 244 232 250 262';
const leaf = (x, y, a) => `M${x} ${y}q${6 * Math.cos(a)} ${-8} ${12 * Math.cos(a)} ${12 * Math.sin(a)}q${-8} ${2} ${-12 * Math.cos(a)} ${-12 * Math.sin(a)}Z`;
const leaves = [leaf(182, 244, 0.3), leaf(160, 232, -0.4), leaf(200, 236, 0.5), leaf(226, 246, -0.2), leaf(176, 252, 0.1), leaf(236, 256, -0.6), leaf(214, 254, 0.7)];
// "OUCH!": a burst round the ear, and twitch marks
const burst = 'M214 176l10 -8M218 190l13 -2M216 204l11 5M196 166l-1 -12M206 168l6 -10';
const twitch = 'M176 190q-5 6 0 12M170 186q-6 10 0 20';

export default compose({
  title: 'The cat pounces on the ear',
  seed: 4505,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 258C80 255 170 259 260 257C320 255 370 258 400 256L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.55, d: 'M346 262C352 210 348 150 354 40L380 40C380 150 376 210 382 262ZM346 120C320 116 290 112 256 112C248 112 246 122 254 122C290 124 320 132 346 140Z' },
    { c: PAL.green, o: 0.5, d: 'M300 40C300 0 400 -10 410 20L410 80C380 90 320 80 300 40Z' },
    // the pile's wash leaves a hole where the boar's face peeks out
    { c: PAL.ochre, o: 0.7, d: `${pile}Z${transformPath(BOAR_FACE, SNOUT)}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.45, d: leaves.join('') },
    { c: PAL.green, o: 0.4, d: 'M120 262C126 246 150 236 170 236C150 244 136 252 132 262Z' },
  ],
  lines: [ground, trunk, branch, pile],
  fine: [...leaves, burst, twitch, hatch(30, 286, 380, 288, 12, 6, 160, 6), tufts([[40, 262], [290, 262], [394, 260]], 9, 8)],
  parts: [place(boarEar(), EAR), place(boarSnout(), SNOUT), place(cat({ pose: 'pounce' }), CAT), place(wolf({ pose: 'sit', mood: 'shy' }), WOLF)],
});
