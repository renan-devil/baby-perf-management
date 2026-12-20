import { PAL, hatch } from '../lib.mjs';
import { bench, candle, cherryCoat, compose, needle, place, scissors, tailor, thread, windowPanes } from './characters.mjs';

// The Tailor of Gloucester, 1 (cover): on a snowy winter evening the old tailor sits cross-legged on
// his big work table, sewing the cherry-coloured silk coat for the Mayor's wedding, a snowy window
// behind him.
const floor = 'M0 272C90 269 200 274 300 271C340 270 370 272 400 271';
const TOP = 272 - 60 * 1.2; // front edge of the table top
const K = 1.3;
const X = 196;
const Y = TOP + 30 * K; // the tailor, sitting on the table top
const arms = [
  [[-20, -104, 10], [-34, -88, 9], [-32, -66, 9], [-20, -50, 9]],
  [[20, -104, 10], [36, -94, 9], [46, -108, 9], [50, -124, 9]],
];
const hand = [X + 50 * K, Y - 124 * K];

export default compose({
  title: 'The Tailor of Gloucester',
  seed: 23,
  washes: [
    { c: PAL.slate, o: 0.18, d: 'M30 60C40 20 140 14 220 16C320 18 384 30 388 90C394 160 392 230 380 272L22 274C14 200 20 120 30 60Z' },
    { c: PAL.ochre, o: 0.3, d: 'M0 270C100 267 200 272 300 269C340 268 370 270 400 269L400 294C300 296 100 295 0 294Z' },
  ],
  lines: [floor],
  fine: [hatch(14, 284, 384, 286, 12, 8, 172, 4)],
  parts: [
    windowPanes(296, 34, 70, 66, { night: true, snow: [[306, 44], [322, 54], [310, 72], [340, 44], [354, 64], [334, 84], [314, 92], [358, 90], [346, 54]] }),
    place(bench({ w: 250, h: 60 }), 'translate(200 272) scale(1.2)'),
    place(candle({ glow: 50 }), `translate(64 ${TOP - 6})`),
    place(scissors(30), `translate(322 ${TOP - 8}) rotate(-12) scale(1.4)`),
    place(tailor({ crossLegged: true, mood: 'down', tilt: -5, arms }), `translate(${X} ${Y}) scale(${K})`),
    place(cherryCoat({}), `translate(${X - 8} ${TOP + 6}) rotate(-8) scale(0.84)`),
    thread([hand, [hand[0] - 8, hand[1] + 30], [hand[0] - 30, hand[1] + 70], [X - 4, TOP - 28]]),
    place(needle(18), `translate(${hand[0]} ${hand[1]}) rotate(-60)`),
  ],
});
