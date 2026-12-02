import { PAL, hatch, paths, rays, transformPath } from '../lib.mjs';
import * as C from './characters.mjs';

// The Dog in the Manger, 1 (cover): in the barn, the grumpy little brown Dog lies in the manger full
// of golden hay and growls at the big, hungry Ox, who leans his nose towards the hay.
const D = 'translate(98 162) scale(1.3)'; // the Dog
const H = 'translate(252 150) scale(1.1)'; // the Ox's head
const tp = (d, t) => transformPath(d, t);

// the barn: a beam, a little window, the floor
const beam = 'M0 26C100 24 200 25 318 23';
const windowFrame = 'M334 24L388 24L388 74L334 74ZM361 24L361 74M334 49L388 49';
const floor = 'M0 262C100 260 300 263 400 261';

// the manger: a wooden trough on crossed legs, heaped with hay
const trough = 'M20 166L194 166L182 214L32 214Z';
const troughLegs = 'M44 214L36 262M56 214L64 262M160 214L152 262M172 214L180 262';
const grain = 'M30 190L186 190M60 178c10 -2 20 -2 30 0M120 202c12 -2 22 -2 32 0';
const hayLeft = 'M16 166C6 150 10 132 24 128';
const hayRight = 'M164 140C178 132 194 138 200 152C202 158 200 164 198 166';
const hayFront = 'M30 162C70 156 130 158 186 160';
const hayShape = 'M18 168C4 150 8 128 26 126C34 108 60 104 80 114C100 104 130 106 150 116C170 122 190 130 200 150C204 158 200 166 198 168Z';
const straws = 'M24 168l-10 8M30 168l-6 12M186 168l10 10M178 168l6 12M100 168l-2 10M140 168l3 9';

// the Ox, standing: neck, body and legs drawn in place, his head placed with H
const oxNeck = 'M279 122C288 112 298 106 310 104M268 172C280 186 292 200 304 206';
const oxBody = 'M310 104C340 96 376 100 390 118C398 132 396 176 390 198C388 206 384 210 380 210M364 212C352 214 338 214 324 212';
const oxLegs = 'M304 204L302 262L318 262L322 212M326 213L328 256L340 256L341 213M364 212L366 262L382 262L380 206';
const oxThigh = 'M380 150C372 170 370 190 372 210';
const oxShape =
  'M279 122C288 112 298 106 310 104C340 96 376 100 390 118C398 132 396 176 390 198C388 206 384 210 380 210L382 262L366 262L364 212C352 214 338 214 324 212L322 212L318 262L302 262L304 206C292 200 280 186 268 172Z';
const hooves = 'M302 256L318 256L318 262L302 262ZM328 251L340 251L340 256L328 256ZM366 256L382 256L382 262L366 262Z';
const rumble = 'M330 226q4 -3 8 0q4 3 8 0q4 -3 8 0M336 236q4 -3 8 0q4 3 8 0';
// his hungry face: brows up, eye on the hay
const oxBrow = 'M-6 -19C-2 -22 4 -22 9 -19';

// the Dog's cross face
const dogBrow = 'M30 -45L42 -40';
const dogEye = C.dot(37, -37, 3.6, 3.2);
const huff = 'M66 -44l6 -4M68 -38l8 -1';

export default {
  title: 'The Dog in the manger growls at the hungry Ox',
  seed: 57,
  washes: [
    { c: PAL.ochre, o: 0.2, d: 'M0 0L400 0L400 262L0 262Z' },
    { c: PAL.ochre, o: 0.42, d: 'M0 262C100 260 300 263 400 261L400 300L0 300Z' },
    { c: PAL.sky, o: 0.7, d: 'M334 24L388 24L388 74L334 74Z' },
    // manger and hay
    { c: PAL.terracotta, o: 0.5, d: `${trough}M36 214L44 214L36 262ZM56 214L64 262L60 262ZM152 214L160 214L152 262ZM172 214L180 262L176 262Z` },
    { c: PAL.ochre, o: 0.9, d: hayShape },
    // the Ox
    { c: PAL.grey, o: 0.6, d: oxShape + tp(C.oxHead, H) + tp(C.oxEar, H) + 'Z' },
    { c: PAL.terracotta, o: 0.25, d: oxShape + tp(C.oxHead, H) },
    { c: PAL.rose, o: 0.65, d: tp(C.oxMuzzle, H) },
    // the Dog
    { c: PAL.grey, o: 0.35, d: tp(C.dogBodyShape, D) + tp(C.dogHeadGrowl + 'Z', D) + tp(C.dogTail + 'Z', D) + tp(C.dogPaws + 'Z', D) },
    { c: PAL.terracotta, o: 0.8, d: tp(C.dogBodyShape, D) + tp(C.dogHeadGrowl + 'Z', D) + tp(C.dogTail + 'Z', D) + tp(C.dogPaws + 'Z', D) },
    { c: PAL.slate, o: 0.55, d: tp(C.dogEarShape, D) + tp(C.dogSpot, D) },
    { c: PAL.red, o: 0.85, d: tp(C.dogMouthShape, D) },
  ],
  whites: tp(C.oxEyeWhite, H) + tp(dogEye, D) + tp('M48 -28L63 -29L62 -26L48 -26ZM49 -23L59 -23L59 -25L49 -25Z', D),
  lines:
    paths([trough, troughLegs, hayLeft, hayRight, hayFront, oxNeck, oxBody, oxLegs]) +
    paths([C.oxHead, C.oxHorns, C.oxEar], H) +
    paths([C.dogBody, C.dogTail, C.dogPaws, C.dogHeadGrowl, C.dogEar, dogBrow], D),
  fine:
    paths([
      beam,
      hatch(60, 112, 150, 110, 6, 10, -95, 8),
      hatch(176, 136, 196, 146, 3, 9, -60, 9),
      windowFrame,
      floor,
      grain,
      straws,
      oxThigh,
      hatch(30, 156, 60, 150, 4, 10, -70, 3),
      hatch(150, 150, 190, 156, 4, 10, -110, 4),
      hatch(40, 164, 180, 166, 10, 9, -100, 5),
      hatch(20, 282, 160, 282, 7, 6, 165, 6),
      hatch(200, 286, 390, 284, 8, 6, 15, 7),
      rays(186, 104, 6, 13, 6, 9, 10),
    ]) +
    paths([C.oxMuzzleLine, C.oxNostril, C.oxMouth, C.oxForelock, oxBrow], H) +
    paths([C.dogTeeth, huff], D),
  fills:
    `<path d="${hooves}"/>` +
    `<path d="${tp(C.dot(0, -10.5, 2.6), H)}"/>` +
    `<path d="${tp(C.dot(38.4, -36.6, 1.8), D)}"/>` +
    `<path d="${tp(C.dogNose, D)}"/>`,
  glints: `<path d="${tp(C.dot(-0.8, -11.5, 0.8), H)}"/>`,
};
