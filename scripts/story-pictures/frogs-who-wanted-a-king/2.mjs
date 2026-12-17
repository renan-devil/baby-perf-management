import { PAL, tufts } from '../lib.mjs';
import { compose, dot, limb, lilyPad, oval, peekingFrog, place, WATER_Y } from './characters.mjs';

// The Frogs Who Wanted a King, 2: the Stork King stalks through the pond on his long red legs, beak
// down, clacking "Who wants to be my lunch?", while the frogs hide under their lily pads with only
// their eyes peeking out at him.

const WATER = 222;
const water = `M0 ${WATER}C70 ${WATER - 2} 140 ${WATER + 2} 210 ${WATER}C290 ${WATER - 2} 350 ${WATER + 1} 400 ${WATER}L400 300L0 300Z`;
const ripples = 'M180 270c12 -3 26 -3 38 0M330 282c10 -3 22 -3 32 0M40 292c10 -3 20 -3 30 0M250 294c10 -3 20 -3 30 0';

// ---------------------------------------------------------------------------------------------
// The Stork, facing left, drawn in place: a white egg of a body, black wing feathers, a long neck
// bent forward, a small head with a stern little eye and a long red beak pointing down at the pads.
// He stands on his left leg (in the water) and lifts the other mid-stride.
const body = 'M262 128C266 108 290 98 316 100C338 102 352 112 354 124C354 138 336 150 310 150C286 150 266 144 262 128Z';
const wing = 'M300 120C318 112 340 114 354 122C364 128 372 132 380 136C368 138 356 138 346 140C334 144 316 146 304 140C298 136 296 126 300 120Z';
const feathers = 'M352 120L376 134M346 130L372 140M338 138L362 148';
const tailTips = 'M354 124L382 132L372 138L380 146L362 144L366 152L346 146Z';
const neck = limb([[276, 118, 16], [262, 100, 11], [252, 82, 9.5], [250, 66, 9]]);
const head = oval(247, 59, 13, 11);
const beakUp = 'M237 55L200 108L240 63';
const beakLow = 'M240 63L207 110L244 66';
const beakFill = 'M237 55L200 108L207 110L244 66Z';
const eye = dot(246, 58, 3.4);
const brow = 'M240 52l11 -1.5';
const legStand = limb([[292, 146, 6.5], [290, 186, 5.5], [289, 226, 5.5]]);
const legUp = limb([[314, 146, 6.5], [336, 180, 5.5], [318, 204, 5]]);
const toesUp = 'M318 205l-10 4M318 205l-8 9M318 205l-2 10';
const knees = 'M287 186l6 0M333 177l6 4';
// "Clack! Clack!": little marks at the tip of the beak
const clack = 'M192 104l-9 -3M192 114l-9 3M199 121l-4 8';
const standRipples = 'M272 228c8 3 26 3 34 0M262 234c12 4 42 4 54 0';

const STORK = 'translate(270 226) scale(1.18) translate(-289 -226)';
const stork = place({
  lines: [body, neck, head, beakUp, beakLow, legStand, legUp, tailTips],
  fine: [wing, feathers, toesUp, knees, clack, brow, eye, standRipples, 'M272 120C268 112 270 106 276 104'],
  washes: [
    { c: PAL.slate, o: 0.75, d: wing + tailTips },
    { c: PAL.grey, o: 0.3, d: 'M266 132C280 146 320 152 350 132C346 144 330 150 310 150C288 150 272 144 266 132Z' },
    { c: PAL.red, o: 0.85, d: beakFill },
    { c: PAL.red, o: 0.8, d: `${legStand}Z${legUp}Z` },
    { c: PAL.rose, o: 0.5, d: dot(244, 64, 3) },
  ],
  whites: [`${head}${eye}`],
  fills: [dot(244.4, 59, 1.8)],
  glints: [dot(243.8, 58.3, 0.5)],
}, STORK);

// ---------------------------------------------------------------------------------------------
// The frogs under their lily pads, eyes turned towards the Stork, and one empty pad floating by.
const peekers = [
  { x: 66, y: 240, s: 1.55, look: [1.6, -0.6] },
  { x: 160, y: 258, s: 1.75, look: [1.5, -1.2] },
  { x: 58, y: 284, s: 1.4, look: [1.7, -0.8] },
];
const frogs = peekers.map(({ x, y, s, look }) => {
  const t = `translate(${x} ${y}) scale(${s}) translate(0 ${-WATER_Y})`;
  return place(peekingFrog({ look }), t);
});
// little rings in the water round each hidden frog
const frogRipples = peekers
  .map(({ x, y, s }) => `M${x - 18 * s} ${y}c-4 1 -8 1 -12 0M${x + 18 * s} ${y}c4 1 8 1 12 0`)
  .join('');
const spare = place(lilyPad(46), 'translate(226 244) scale(1 0.8)');
// a few bubbles from the frogs hiding deep in the mud
const bubbles = dot(112, 236, 2) + dot(116, 230, 1.4) + dot(208, 280, 2) + dot(204, 273, 1.3);

export default compose({
  title: 'The Stork King',
  seed: 412,
  washes: [{ c: PAL.sky, o: 0.55, d: water }],
  lines: [],
  fine: [
    ripples,
    frogRipples,
    bubbles,
    tufts([[386, 222], [16, 222]], 12, 6),
    'M372 222C370 200 370 186 374 170M384 222C386 206 388 196 392 186',
  ],
  parts: [stork, spare, ...frogs],
});
