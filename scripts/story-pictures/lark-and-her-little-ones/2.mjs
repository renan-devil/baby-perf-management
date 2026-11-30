import { PAL, hatch, paths, rays, transformPath } from '../lib.mjs';
import { larkBeak, larkBrow, larkCrest, larkEye, larkHead, wheat } from './1.mjs';

// The Lark and Her Little Ones, 2: at sunrise the mother lark leads her three chicks up out of the
// wheat, while the farmer and his son arrive at the edge of the field with their sickles.

// The lark from the cover (same head, crest, beak and colours), now flying, wings up. Same frame:
// her head sits where it sat on the nest.
const flyBody =
  'M21 -60C2 -64 -20 -58 -40 -50L-64 -56C-69 -52 -69 -44 -64 -41L-40 -42C-20 -32 18 -30 37 -40';
const flyWing =
  'M12 -58C14 -84 2 -108 -22 -122C-20 -112 -26 -104 -24 -98C-30 -100 -35 -93 -32 -87C-38 -87 -41 -79 -36 -73C-41 -69 -38 -61 -16 -58';
const farWing = 'M-6 -60C-22 -74 -42 -84 -62 -86C-56 -76 -52 -68 -36 -60';
const wingMarks = 'M0 -98q5 3 8 -2M-8 -84q5 3 8 -2M-16 -72q5 3 8 -2M-60 -52l14 2M-60 -46l14 -1';
const streaks = 'M26 -46l2 3M18 -42l2 3M10 -40l2 3';
const flyWash = 'M21 -60C2 -64 -20 -58 -40 -50L-64 -56C-69 -52 -69 -44 -64 -41L-40 -42C-20 -32 18 -30 37 -40Z' + larkHead;
const wingWash = flyWing + 'Z' + farWing + 'Z';

const MT = 'translate(222 146) rotate(-16) scale(0.95)';
const chicks = [
  'translate(176 172) rotate(-26) scale(0.5)',
  'translate(268 172) rotate(-8) scale(0.5)',
  'translate(222 200) rotate(-22) scale(0.47)',
];

// Sunrise behind the field
const sun = 'M306 200C306 180 320 168 338 168C356 168 370 180 370 200';
const sunRays = rays(338, 200, 40, 56, 14, 4, 180).replace(/M[\d.]+ ([\d.]+)L[\d.]+ ([\d.]+)/g, (m, y1, y2) => (+y1 > 196 || +y2 > 196 ? '' : m));

// The field and the path
const fieldTop = 'M118 206C170 200 300 198 394 203';
const ground = 'M10 250C100 247 300 251 390 248';
const ears = [126, 146, 168, 190, 252, 274, 296, 318, 376, 392].map((x, i) => wheat(x, 0, x, 204 + (i % 3) * 2, i % 2 ? 5 : -5, 16));
const front = [
  [360, 262, 352, 196, -8],
  [380, 262, 378, 210, 4],
].map((s) => wheat(...s));
const flap = 'M196 226l-8 -6M206 222l0 -9M218 226l7 -6';
const trail = 'M218 224C210 210 216 196 206 186M168 198C172 210 190 220 210 226';

// The farmer (feet at 0,0, facing right), sickle on his shoulder, smiling
const FT = 'translate(40 250) scale(1.12)';
const legs = 'M-7 0L-5 -30M7 0L5 -30M-7 0l-8 0M7 0l8 0';
const smock = 'M-14 -30C-17 -46 -14 -60 -9 -66L9 -66C14 -60 17 -46 14 -30Z';
const head = 'M-10 -76C-10 -83 -5 -87 0 -87C6 -87 10 -83 10 -76C10 -69 6 -65 0 -65C-6 -65 -10 -69 -10 -76Z';
const hat = 'M-19 -82C-10 -87 10 -87 19 -82M-9 -85C-9 -96 9 -96 9 -85';
const arms = 'M9 -62C15 -66 19 -72 20 -78M-9 -62C-15 -52 -16 -44 -13 -38';
const sickle = 'M17 -73L27 -93M27 -93C26 -112 54 -118 62 -98C56 -105 40 -106 32 -92';
const blade = 'M27 -93C26 -112 54 -118 62 -98C56 -105 40 -106 32 -92Z';
const face = 'M-3 -71Q2 -67 7 -71';
const belt = 'M-15 -40C-5 -37 5 -37 15 -40';
// His son, smaller, same build, pointing up at the larks
const ST = 'translate(92 250) scale(0.76)';
const cap = 'M-10 -82C-8 -92 8 -92 10 -82ZM10 -82l9 2';

const person = (t) => transformPath(smock, t);

export default {
  title: 'The larks fly away at sunrise',
  seed: 5302,
  washes: [
    { c: PAL.rose, o: 0.3, d: 'M200 200C210 150 270 120 340 128C380 134 396 160 396 200Z' },
    { c: PAL.ochre, o: 0.38, d: 'M240 200C250 166 290 146 340 150C376 156 392 176 394 200Z' },
    { c: PAL.ochre, o: 0.85, d: 'M306 200C306 180 320 168 338 168C356 168 370 180 370 200Z' },
    { c: PAL.ochre, o: 0.55, d: 'M114 208C170 198 300 196 396 201L396 252C300 254 200 252 114 252Z' + ears.map((e) => e.wash).join('') + front.map((e) => e.wash).join('') },
    { c: PAL.grey, o: 0.3, d: 'M6 246C40 238 100 240 116 246L116 262C80 266 40 264 6 260Z' },
    // farmer and son
    { c: PAL.sky, o: 0.7, d: person(FT) },
    { c: PAL.red, o: 0.55, d: person(ST) },
    { c: PAL.rose, o: 0.4, d: transformPath(head, FT) + transformPath(head, ST) },
    { c: PAL.ochre, o: 0.75, d: transformPath('M-19 -82C-10 -87 10 -87 19 -82L9 -85C9 -96 -9 -96 -9 -85Z', FT) + transformPath(cap, ST) },
    { c: PAL.slate, o: 0.55, d: transformPath('M-7 0L-5 -30L5 -30L7 0Z', FT) + transformPath('M-7 0L-5 -30L5 -30L7 0Z', ST) },
    { c: PAL.slate, o: 0.6, d: transformPath(blade, FT) + transformPath(blade, ST) },
    // mother lark: the cover's browns
    { c: PAL.grey, o: 0.5, t: MT, d: flyWash + wingWash },
    { c: PAL.terracotta, o: 0.45, t: MT, d: flyWash },
    { c: PAL.terracotta, o: 0.55, t: MT, d: wingWash },
    { c: PAL.ochre, o: 0.5, t: MT, d: 'M37 -40C20 -30 -10 -32 -20 -38C0 -40 20 -44 30 -50Z' },
    { c: PAL.ochre, o: 0.8, t: MT, d: 'M54 -59L69 -54L54 -50Z' },
    // chicks: the cover's fluffy grey, orange beaks
    { c: PAL.grey, o: 0.6, d: chicks.map((t) => transformPath(flyWash + wingWash, t)).join('') },
    { c: PAL.ochre, o: 0.85, d: chicks.map((t) => transformPath('M54 -59L69 -54L54 -50Z', t)).join('') },
  ],
  whites: transformPath(larkEye, MT),
  lines:
    paths([fieldTop, ground, sun, ...front.map((s) => s.line)]) +
    paths([legs, smock, head, hat, arms, sickle], FT) +
    paths([legs, smock, head, arms, sickle, 'M-10 -82C-8 -92 8 -92 10 -82M10 -82l9 2'], ST) +
    paths([larkHead, larkCrest, larkBeak, flyBody, flyWing, farWing], MT) +
    chicks.map((t) => paths([larkHead, larkBeak, flyBody, flyWing, farWing], t)).join(''),
  fine:
    paths([
      sunRays,
      flap,
      ...ears.map((s) => s.stem),
      ...front.map((s) => s.fine),
      hatch(130, 222, 380, 222, 16, 9, 255, 3),
      hatch(130, 238, 380, 238, 16, 9, 260, 8),
      hatch(20, 270, 110, 268, 5, 6, 160, 6),
    ]) +
    paths([face, belt], FT) +
    paths([face, belt], ST) +
    paths([larkBrow, wingMarks, streaks], MT),
  once: `<path d="${trail}" stroke-dasharray="0.1 7" stroke-width="2.4"/>`,
  fills:
    `<circle cx="44" cy="-58" r="2.6" transform="${MT}"/>` +
    chicks.map((t) => `<circle cx="44" cy="-58" r="4.4" transform="${t}"/>`).join('') +
    `<circle cx="-2" cy="-77" r="1.4" transform="${FT}"/><circle cx="5" cy="-77" r="1.4" transform="${FT}"/>` +
    `<circle cx="-2" cy="-77" r="1.8" transform="${ST}"/><circle cx="5" cy="-77" r="1.8" transform="${ST}"/>`,
  glints: `<circle cx="45" cy="-59" r="0.8" transform="${MT}"/>`,
};
