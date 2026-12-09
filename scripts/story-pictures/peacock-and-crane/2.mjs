import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { NECK_ROOT, compose, craneHead, limb, peacock, place } from './1.mjs';

// The Peacock and the Crane, 2: the grey Crane flies high above the clouds, close to the sun, while
// the Peacock, small on top of the garden wall with his heavy tail hanging down, looks up at her.

// The flying Crane: the cover's head, cap and beak on a stretched-out body (centre 0, 0, facing
// right), one wing raised and one lowered, long legs trailing behind.
const fBody = 'M-30 2C-30 -8 -10 -13 10 -11C24 -9 32 -4 32 1C30 8 14 12 -4 12C-20 12 -30 9 -30 2Z';
const fNeck = limb([[26, -4, 10], [44, -8, 7], [58, -10, 6.5], [62, -11, 6.5]]);
const wingUp =
  'M-14 -8C-18 -30 -26 -52 -44 -78C-38 -77 -34 -74 -30 -70C-30 -78 -28 -84 -24 -88C-20 -80 -18 -74 -16 -68C-14 -76 -10 -82 -6 -84C-4 -74 -4 -66 -2 -60C2 -66 6 -70 10 -72C10 -50 12 -26 14 -10';
const wingUpTips =
  'M-36 -62L-44 -78C-38 -77 -34 -74 -30 -70C-30 -78 -28 -84 -24 -88C-20 -80 -18 -74 -16 -68C-14 -76 -10 -82 -6 -84C-4 -74 -4 -66 -2 -60C2 -66 6 -70 10 -72L10 -54C0 -52 -20 -54 -36 -62Z';
const wingDown =
  'M-12 10C-18 28 -28 46 -46 62C-40 62 -36 60 -32 56C-32 64 -30 70 -26 74C-22 66 -20 60 -18 54C-16 62 -12 66 -8 68C-6 58 -6 50 -4 44C0 48 4 52 8 54C8 36 8 22 6 12';
const wingDownTips =
  'M-38 50L-46 62C-40 62 -36 60 -32 56C-32 64 -30 70 -26 74C-22 66 -20 60 -18 54C-16 62 -12 66 -8 68C-6 58 -6 50 -4 44C0 48 4 52 8 54L8 40C-6 42 -24 46 -38 50Z';
const wingMarks = 'M-8 -30C-2 -34 4 -36 10 -36M-4 28C0 32 4 34 8 34';
const legs = 'M-26 3L-74 7M-26 7L-72 14';
const toes = 'M-74 7l-6 -3M-74 7l-7 2M-72 14l-6 -2M-72 14l-6 4';
const bustle = 'M-28 -3C-36 -6 -44 -2 -46 3C-40 3 -36 5 -30 7';

function flyingCrane() {
  const head = craneHead('translate(66 -11) rotate(4)');
  return {
    lines: [wingDown, fBody, fNeck, wingUp, legs, bustle, ...head.lines],
    fine: [wingMarks, toes, ...head.fine],
    washes: [
      { c: PAL.grey, o: 0.75, d: `${wingDown}Z` },
      { c: PAL.slate, o: 0.3, d: `${wingDown}Z` },
      { c: PAL.slate, o: 0.7, d: wingDownTips },
      { c: PAL.grey, o: 0.75, d: `${fBody}${fNeck}Z${wingUp}Z` },
      { c: PAL.slate, o: 0.35, d: fBody },
      { c: PAL.slate, o: 0.75, d: wingUpTips },
      { c: PAL.slate, o: 0.75, d: `${bustle}Z` },
      ...head.washes,
    ],
    whites: head.whites,
    fills: head.fills,
    glints: head.glints,
  };
}

const CT = 'translate(246 98)';
// flap marks around the raised wing
const flaps = 'M196 34c-4 4 -5 9 -4 14M190 26c-6 6 -8 14 -6 22M262 34c4 3 6 8 6 13';

// clouds below her, and one high on the left
const cloud = 'M196 204C184 204 180 192 190 188C188 176 202 170 212 178C216 166 236 164 242 176C250 168 266 172 266 184C278 182 286 194 276 202C266 206 214 206 196 204Z';
const cloud2 = 'M300 222C292 222 290 214 296 211C296 203 306 200 312 206C316 198 330 198 334 206C342 204 348 212 342 218C336 222 312 222 300 222Z';
const cloud3 = 'M40 82C32 82 30 74 36 71C36 63 46 60 52 66C56 58 70 58 74 66C82 64 88 72 82 78C76 82 52 82 40 82Z';
const sun = 'M348 44C348 32 358 24 368 24C378 24 388 32 388 44C388 55 378 64 368 64C357 64 348 55 348 44Z';

// The garden wall the Peacock flapped up to; he stands on it, head tipped back to look up.
const PT = 'translate(108 238) scale(0.7)';
const wall = 'M24 240L204 238L206 294M22 294L24 240M20 238C80 234 150 236 208 236';
const bricks =
  'M24 254L204 253M24 268L205 267M24 282L205 281' +
  'M50 240L50 254M96 239L96 253M142 239L142 253M186 238L186 253' +
  'M30 254L30 268M74 254L74 268M120 253L120 267M164 253L164 267' +
  'M52 268L52 282M98 268L98 282M144 267L144 281M188 267L188 281' +
  'M30 282L30 294M76 282L76 294M122 281L122 294M168 281L168 294';
const ground = 'M0 294C60 292 140 296 220 294C290 292 350 295 400 293';
const lookLine = 'M132 150l6 -6M140 156l8 -4M126 144l2 -8';

export default compose({
  title: 'Up above the clouds',
  seed: 58,
  washes: [
    { c: PAL.sky, o: 0.24, d: 'M120 60C150 20 300 10 340 60C360 100 330 150 280 160C220 170 150 150 130 120C118 100 112 80 120 60Z' },
    { c: PAL.ochre, o: 0.75, d: 'M346 46C344 32 358 22 370 24C382 26 390 36 388 48C386 60 374 66 362 64C352 62 347 54 346 46Z' },
    { c: PAL.terracotta, o: 0.45, d: 'M24 240L204 238L206 294L22 294Z' },
    { c: PAL.ochre, o: 0.3, d: 'M24 240L204 238L206 294L22 294Z' },
    { c: PAL.green, o: 0.4, d: 'M0 290C60 288 140 292 220 290C290 288 350 291 400 289L400 300L0 300Z' },
    { c: PAL.sky, o: 0.25, d: cloud + cloud2 + cloud3 },
  ],
  whites: cloud + cloud2 + cloud3,
  lines: [wall, ground, cloud, cloud2, cloud3, sun],
  fine: [
    bricks,
    flaps,
    lookLine,
    rays(368, 44, 26, 36, 11, 4),
    'M206 196c10 2 30 2 46 0M306 216c8 1 20 1 30 0',
    hatch(230, 298, 390, 298, 9, 5, 160, 6),
    tufts([[226, 294], [300, 293], [372, 293], [14, 294]], 9, 8),
  ],
  parts: [place(flyingCrane(), CT), place(peacock({ tail: 'train', headTurn: `rotate(-32 ${NECK_ROOT[0]} ${NECK_ROOT[1]})` }), PT)],
});
