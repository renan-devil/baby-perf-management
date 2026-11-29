import { PAL, hatch } from '../lib.mjs';
import { compose, oldKangaroo, place } from './characters.mjs';

// The Sing-Song of Old Man Kangaroo, 1 (cover): long ago, Kangaroo was grey and woolly, with four
// short legs all the same size and a thin tail like a piece of string. Very proud, he dances on a
// rock in the middle of Australia, nose in the air, one front paw tapping the air. Tap-tap!

const KT = 'translate(192 198) rotate(-7) scale(1.7)';
const roo = place(oldKangaroo({ legs: [10, -14, 6, [72, 14, -8]], headT: 'translate(30 -48) rotate(-18)', eye: 'proud', smile: true }), KT);

// red-ochre ground and the big round rock he dances on
const ground = 'M8 258C90 254 170 260 250 256C320 253 360 258 392 256';
const groundWash = 'M8 256C90 252 170 258 250 254C320 251 360 256 392 254L392 282C320 288 230 278 150 284C90 288 40 280 8 282Z';
const rock = 'M112 258C108 232 124 204 160 196C200 190 244 192 270 204C292 214 300 238 296 258';
const rockWash = 'M112 258C108 232 124 204 160 196C200 190 244 192 270 204C292 214 300 238 296 258Z';
const rockCracks = 'M150 212C156 222 154 234 160 244M246 206C240 216 244 226 238 236M206 226l10 4';
// a far, flat-topped hill and a hot little sun
const hill = 'M300 214C312 196 344 194 362 198C372 202 378 210 384 216';
const sun = 'M60 64C60 52 78 52 78 64C78 76 60 76 60 64Z';
const sunRays = 'M69 44l0 -8M83 50l6 -6M88 64l8 0M55 50l-6 -6M50 64l-8 0M83 78l6 6M55 78l-6 6';
// tap-tap: little bounce marks round the lifted paw and the feet on the rock
const taps = 'M290 140q6 4 4 12M298 134q9 6 6 18M150 196l-6 -6M158 192l-2 -8M232 194l4 -7M240 198l7 -5';

export default compose({
  title: 'Old Man Kangaroo dances on his rock',
  seed: 91,
  washes: [
    { c: PAL.terracotta, o: 0.38, d: groundWash },
    { c: PAL.terracotta, o: 0.6, d: rockWash },
    { c: PAL.ochre, o: 0.3, d: rockWash },
    { c: PAL.terracotta, o: 0.22, d: hill + 'L384 220L300 220Z' },
    { c: PAL.ochre, o: 0.75, d: sun },
  ],
  lines: [ground, rock],
  fine: [rockCracks, hill, sun, sunRays, taps, hatch(20, 270, 100, 268, 6, 8, 172, 4, 0.5), hatch(306, 270, 384, 268, 6, 8, 172, 5, 0.5)],
  parts: [roo],
});
