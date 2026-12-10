import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { L_ARMS, at, coin, compose, lad, merge, place, ram } from './characters.mjs';

// The Lad who went to the North Wind, 4: "Ram, make money!" Gold coins come tumbling out under the
// magic ram and pile up on the grass, and the Lad cheers, a coin in his hand.
const R = 'translate(150 240) scale(1.8)';
const L = 'translate(316 262) scale(1.42)';
const [hx, hy] = at(34, -62, L); // the Lad's lower hand

// coins pouring down under the ram's tummy and spilling into a heap (x, y, radius, tipped)
const falling = [
  [128, 212, 7, 0.2], [154, 204, 7, 0.6], [176, 218, 7, 0], [114, 230, 7, 0.7], [196, 232, 7, 0.4],
];
const heap = [
  [84, 268, 8, 0.65], [104, 270, 8, 0.65], [124, 268, 8, 0.65], [144, 270, 8, 0.65], [164, 268, 8, 0.65], [184, 270, 8, 0.65], [204, 268, 8, 0.65],
  [96, 258, 8, 0.6], [116, 256, 8, 0.6], [136, 256, 8, 0.6], [156, 256, 8, 0.6], [176, 256, 8, 0.6], [196, 258, 8, 0.6],
  [112, 246, 8, 0.3], [134, 244, 8, 0.2], [156, 244, 8, 0.3], [178, 246, 8, 0.2], [146, 232, 8, 0],
  [226, 272, 7, 0.65], [62, 272, 7, 0.65], [240, 262, 6, 0.1],
];
const coins = merge(...[...heap, ...falling].map(([x, y, r, t]) => coin(x, y, r, t)));

export default compose({
  title: 'The ram makes gold coins',
  seed: 74,
  washes: [
    { c: PAL.green, o: 0.4, d: 'M0 254C60 248 120 250 200 254C280 258 340 252 400 256L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.25, d: 'M48 274C60 240 110 222 150 222C196 222 240 244 252 274C200 284 100 284 48 274Z' },
  ],
  lines: ['M0 254C30 251 50 250 60 250M234 256C280 258 340 252 400 256'],
  fine: [
    'M60 236l-6 -6M56 250l-8 0M236 238l6 -6M246 250l8 0M150 196l0 -8',
    rays(hx, hy, 9, 16, 8, 6),
    hatch(20, 278, 130, 282, 9, 6, 160, 3),
    hatch(250, 282, 390, 278, 10, 6, 160, 4),
    tufts([[24, 252], [252, 258], [386, 256], [40, 284]], 9, 5),
  ],
  parts: [
    place(ram(), R),
    coins,
    place(lad({ mood: 'laugh', arms: L_ARMS.cheer }), L),
    coin(hx + 5, hy + 2, 7.5, 0),
  ],
});
