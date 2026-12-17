import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, frog, oval, peekingFrog, place, WATER_Y } from './characters.mjs';

// The Frogs Who Wanted a King, 1 (cover): lots of little frogs sit in a row on a big old log floating
// in the pond, mouths wide open, croaking up at the sky: "Send us a KING!"

// The pond: the water's edge runs right across, the log floats in it.
const WATER = 222;
const water = `M0 ${WATER}C60 ${WATER - 2} 120 ${WATER + 2} 200 ${WATER}C280 ${WATER - 2} 340 ${WATER + 1} 400 ${WATER}L400 300L0 300Z`;
const ripples =
  'M60 262c10 -3 22 -3 32 0M150 278c12 -3 26 -3 38 0M260 264c10 -3 22 -3 32 0M330 284c10 -3 22 -3 32 0M96 292c8 -2 16 -2 24 0M230 292c10 -3 20 -3 30 0' +
  // the water lapping along the front of the log
  'M70 228c8 2 16 2 24 0M130 231c10 2 20 2 30 0M210 231c10 2 20 2 30 0M290 228c8 2 16 2 24 0';

// The big old log, lying across the pond: a cut end on the left with its rings, a rounded end on the right.
const logTop = 'M40 176C140 170 260 171 360 177';
const logBottom = 'M40 236C140 241 260 241 352 236';
const logEnd = 'M360 177C374 182 380 198 378 212C376 226 366 234 352 236';
const cutEnd = oval(40, 206, 16, 30);
const logFill = 'M40 176C140 170 260 171 360 177C374 182 380 198 378 212C376 226 366 234 352 236C260 241 140 241 40 236Z';
const rings = `${oval(40, 206, 10, 20)}${oval(40, 206, 4.5, 9)}`;
const bark =
  'M84 188c16 -2 34 -2 50 0M180 196c22 -2 44 -2 64 0M110 214c18 1 34 1 50 0M270 190c18 -1 34 -1 48 1M286 214c12 1 24 1 36 0M330 200c8 0 14 1 20 3';
// a knot in the wood
const knot = `${oval(232, 214, 7, 4)}${oval(232, 214, 2.5, 1.5)}`;

// A few soft clouds in the big sky the frogs are calling to
const cloud1 = 'M44 62C40 52 52 44 62 50C66 40 82 40 86 50C96 46 104 56 98 64C94 70 50 70 44 62Z';
const cloud2 = 'M300 46C297 38 306 32 314 37C318 29 330 30 332 38C340 36 346 44 341 50C336 54 304 54 300 46Z';

// The frogs on the log, each sitting on its top edge, all croaking upwards.
const row = [
  { x: 86, s: 1.4, r: -10 },
  { x: 146, s: 1.6, r: 3 },
  { x: 206, s: 1.45, r: -6 },
  { x: 266, s: 1.65, r: 6 },
  { x: 326, s: 1.4, r: 11 },
];
const topY = (x) => 176 - Math.sin(((x - 40) / 320) * Math.PI) * 5 + 2;
const frogs = row.map(({ x, s, r }) => place(frog(), `translate(${x} ${topY(x)}) rotate(${r}) scale(${s})`));
// one more little frog swimming over to join them, only its head out of the water
const SWIM = 'translate(36 268) scale(1.25)';
const swimmer = place(peekingFrog({ look: [1.2, -1.4], worried: false, pad: false }), `${SWIM} translate(0 ${-WATER_Y})`);
const swimRipples = 'M2 268c6 2 10 2 14 0M56 268c6 2 10 2 14 0M0 276c14 4 56 4 72 0';

export default compose({
  title: 'The Frogs Who Wanted a King',
  seed: 411,
  washes: [
    { c: PAL.sky, o: 0.3, d: cloud1 + cloud2 },
    { c: PAL.ochre, o: 0.7, d: logFill },
    { c: PAL.terracotta, o: 0.35, d: logFill },
    { c: PAL.ochre, o: 0.5, d: cutEnd },
  ],
  after: [{ c: PAL.sky, o: 0.55, d: water }],
  lines: [logTop, logBottom, logEnd, cutEnd],
  fine: [
    ripples,
    rings,
    bark,
    knot,
    cloud1,
    cloud2,
    swimRipples,
    hatch(64, 232, 350, 234, 14, 5, 100, 8),
  ],
  parts: [...frogs, swimmer],
});
