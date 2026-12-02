import { PAL, hatch, paths, transformPath, zed } from '../lib.mjs';
import * as C from './characters.mjs';

// The Dog in the Manger, 2: the Ox lies in the straw, happily munching hay, and the little Dog has
// curled up fast asleep against his big warm side. Both are drawn in characters.mjs.
const H = 'translate(120 160) scale(1.1)'; // the Ox's head, as on the cover
const D = 'translate(266 258) scale(1.35)'; // the Dog, curled up
const HD = `${D} translate(-4 16) rotate(6 38 -32)`; // his head, resting on his paws
const tp = (d, t) => transformPath(d, t);

// the barn, as on the cover
const beam = 'M0 26C100 24 200 25 318 23';
const windowFrame = 'M334 24L388 24L388 74L334 74ZM361 24L361 74M334 49L388 49';
const floor = 'M0 256C100 254 300 257 400 255';

// the Ox, lying down: neck, body, folded legs and tail drawn in place
const oxNeck = 'M149 131C164 128 180 132 196 136M136 182C146 196 156 208 168 216';
const oxBody = 'M196 136C240 122 320 128 352 154C370 170 376 206 368 232C365 240 360 246 354 249';
const oxFrontLeg = 'M168 216C152 226 134 234 122 240C114 245 116 253 126 253L210 253';
const oxHaunch = 'M342 176C364 190 370 214 362 236';
const oxTail = 'M370 196C382 206 386 222 382 236';
const oxTuft = 'M382 236C376 238 375 247 381 250C386 248 387 241 382 236Z';
const oxShape =
  'M149 131C164 128 180 132 196 136C240 122 320 128 352 154C370 170 376 206 368 232C365 240 360 246 354 249L210 253L126 253C116 253 114 245 122 240C134 234 152 226 168 216C156 208 146 196 136 182Z';
const hoof = 'M116 244C112 248 114 253 120 253L126 253C118 252 116 248 118 244Z';
// his happy munching face: eye shut with pleasure, a mouthful of hay
const oxHappyEye = 'M-4 -10C-1 -15 5 -15 8 -10';
const oxBrow = 'M-5 -20C-1 -22 4 -22 8 -20';
const mouthful = 'M-44 15l-16 3M-43 18l-14 10M-40 19l-7 14M-46 13l-13 -3M-36 20l-2 13';
const mouthfulShape = 'M-46 10L-60 10L-62 20L-58 30L-46 34L-36 34L-34 20Z';
const crunch = 'M-30 36l-2 6M-22 36l0 7M-14 34l2 6';

// a little heap of hay below his nose
const heap = 'M30 254C24 240 38 228 56 230C64 220 88 222 96 232C108 232 116 242 114 252';
const heapShape = 'M30 256C24 240 38 228 56 230C64 220 88 222 96 232C108 232 116 242 114 256Z';

// the Dog, curled up: body, tail wrapped round, head on his paws, eye shut, fast asleep
const dogCurl = 'M-40 0C-52 -8 -48 -28 -28 -34C-10 -40 12 -38 24 -30';
const dogCurlShape = 'M-40 0C-52 -8 -48 -28 -28 -34C-10 -40 12 -38 24 -30C34 -22 36 -8 30 0Z';
const dogTail = 'M-42 -4C-36 5 -14 7 4 3C10 2 12 -1 10 -3';
const dogTailShape = 'M-42 -4C-36 5 -14 7 4 3C10 2 12 -1 10 -3C-6 0 -26 0 -40 -8Z';
const dogPaws = 'M22 -4C32 -5 44 -5 52 -3C57 -1 56 4 51 4L24 4';
const sleepyEye = 'M31 -38C34 -35 39 -35 42 -38';
const smile = 'M50 -25C53 -23 57 -23 60 -26';
const cutout = 'M-46 -15a48 21 0 1 0 96 0a48 21 0 1 0 -96 0Z';

export default {
  title: 'The Ox munches hay and the little Dog sleeps against his side',
  seed: 58,
  washes: [
    { c: PAL.ochre, o: 0.2, d: 'M0 0L400 0L400 256L0 256Z' },
    { c: PAL.ochre, o: 0.42, d: 'M0 256C100 254 300 257 400 255L400 300L0 300Z' },
    { c: PAL.sky, o: 0.7, d: 'M334 24L388 24L388 74L334 74Z' },
    { c: PAL.ochre, o: 0.9, d: heapShape + tp(mouthfulShape, H) },
    // the Ox (with a gap where the Dog lies against him)
    { c: PAL.grey, o: 0.6, rule: 'evenodd', d: oxShape + tp(C.oxHead, H) + tp(C.oxEar, H) + 'Z' + tp(cutout, D) },
    { c: PAL.terracotta, o: 0.25, rule: 'evenodd', d: oxShape + tp(cutout, D) },
    { c: PAL.terracotta, o: 0.25, d: tp(C.oxHead, H) },
    { c: PAL.grey, o: 0.6, d: oxTuft },
    { c: PAL.rose, o: 0.65, d: tp(C.oxMuzzle, H) },
    // the Dog
    { c: PAL.grey, o: 0.35, d: tp(dogCurlShape, D) + tp(dogTailShape, D) + tp(dogPaws + 'Z', D) + tp(C.dogHead, HD) },
    { c: PAL.terracotta, o: 0.8, d: tp(dogCurlShape, D) + tp(dogTailShape, D) + tp(dogPaws + 'Z', D) + tp(C.dogHead, HD) },
    { c: PAL.slate, o: 0.55, d: tp(C.dogEarShape, HD) + tp(C.dogSpot, D) },
  ],
  lines:
    paths([oxNeck, oxBody, oxFrontLeg, oxHaunch, oxTail, oxTuft, heap]) +
    paths([C.oxHead, C.oxHorns, C.oxEar], H) +
    paths([dogCurl, dogTail, dogPaws], D) +
    paths([C.dogHead, C.dogEar], HD),
  fine:
    paths([
      beam,
      windowFrame,
      floor,
      hatch(36, 246, 108, 246, 7, 10, -100, 3),
      hatch(48, 236, 96, 234, 4, 8, -80, 4),
      hatch(20, 278, 180, 278, 8, 6, 165, 6),
      hatch(200, 282, 390, 280, 8, 6, 15, 7),
      hatch(150, 262, 210, 262, 3, 7, 170, 8),
      zed(290, 190, 8),
      zed(302, 168, 11),
      zed(318, 142, 14),
    ]) +
    paths([C.oxMuzzleLine, C.oxNostril, C.oxMouth, C.oxForelock, oxHappyEye, oxBrow, mouthful, crunch], H) +
    paths([sleepyEye, smile], HD),
  fills: `<path d="${hoof}"/><path d="${tp(C.dogNose, HD)}"/>`,
};
