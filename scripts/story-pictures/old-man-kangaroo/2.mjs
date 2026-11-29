import { PAL, hatch } from '../lib.mjs';
import { compose, dot, limb, oldKangaroo, place } from './characters.mjs';

// The Sing-Song of Old Man Kangaroo, 2: in the afternoon the proud little Kangaroo (still woolly, on
// his four short legs) stands before the Big God Nqong, a huge, round, kindly spirit of the earth,
// sitting half-buried in his cool pool of sand. "Make me different from all the other animals!"

const KT = 'translate(104 252) scale(1.15)';
const roo = place(oldKangaroo({ legs: [-4, 4, -2, 6], headT: 'translate(30 -48) rotate(-22)', eye: 'open', smile: false }), KT);

// The Big God Nqong: a great round earth-coloured dome rising out of the sand, with a kind face,
// stubby arms resting on the rim of his pool, and a little sprig of leaves on top. Sparkles of magic.
const nqong = 'M208 238C200 170 236 96 292 96C348 96 384 170 376 238';
const nqongWash = 'M208 238C200 170 236 96 292 96C348 96 384 170 376 238C350 230 236 230 208 238Z';
const sprig = 'M292 96C292 86 290 78 286 72M292 92C298 84 306 80 312 80';
const leaves = 'M286 72C276 68 272 58 276 52C284 56 288 64 286 72ZM312 80C316 72 326 70 332 74C328 82 320 84 312 80Z';
const armL = limb([[214, 188, 20], [226, 212, 17], [246, 228, 15]]);
const armR = limb([[370, 188, 20], [358, 212, 17], [338, 228, 15]]);
const fingers = 'M248 222l5 3M250 230l5 0M336 222l-5 3M334 230l-5 0';
const eyes = 'M254 150q11 -11 22 0M308 150q11 -11 22 0';
const brows = 'M252 132q12 -7 24 -2M308 130q12 -5 24 2';
const smile = 'M264 178C276 200 308 200 320 178';
const smileFill = 'M264 178C276 200 308 200 320 178C306 183 278 183 264 178Z';
const tummy = 'M246 232C252 214 270 204 292 204C314 204 332 214 338 232Z';
const nose = 'M288 162q4 6 8 0';
// the pool of sand he sits in, piled over his lower half, with rings where he has shuffled
const pool = 'M168 252C164 234 226 226 292 226C364 226 398 234 396 252C394 268 340 276 284 276C222 276 172 268 168 252Z';
const poolFront = 'M170 250C176 240 196 236 210 236M374 236C386 237 394 242 396 250C394 266 340 276 284 276C222 276 172 266 170 250';
const rings = 'M186 260C230 268 340 270 384 258M210 268C250 274 330 274 362 266';
const sparkle = (x, y, s) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}M${x - s * 0.5} ${y - s * 0.5}l${s} ${s}M${x + s * 0.5} ${y - s * 0.5}l${-s} ${s}`;
const spots = [[214, 92, 7], [372, 88, 8], [242, 54, 5], [356, 136, 5], [388, 196, 4]];
const sparkles = spots.map(([x, y, s]) => sparkle(x, y, s)).join('');
const glow = spots.map(([x, y, s]) => dot(x, y, s * 0.7)).join('');

// the red ground
const ground = 'M8 252C60 249 120 254 170 252';
const groundWash = 'M8 250C60 247 120 252 190 250L392 250L392 280C320 286 230 276 150 282C90 286 40 278 8 280Z';

export default compose({
  title: 'Kangaroo before the Big God Nqong',
  seed: 92,
  washes: [
    { c: PAL.terracotta, o: 0.32, d: groundWash },
    { c: PAL.terracotta, o: 0.62, d: nqongWash },
    { c: PAL.terracotta, o: 0.5, d: armL + 'Z' + armR + 'Z' },
    { c: PAL.ochre, o: 0.45, d: tummy },
    { c: PAL.ochre, o: 0.7, d: pool },
    { c: PAL.green, o: 0.8, d: leaves },
    { c: PAL.rose, o: 0.75, d: dot(248, 168, 10) + dot(336, 168, 10) },
    { c: PAL.sky, o: 0.85, d: glow },
  ],
  whites: smileFill,
  lines: [nqong, armL, armR, sprig, leaves, ground, poolFront],
  fine: [eyes, brows, smile, nose, fingers, rings, sparkles, hatch(20, 268, 140, 266, 7, 8, 172, 4, 0.5)],
  parts: [roo],
});
