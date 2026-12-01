import { PAL, rays, tufts } from '../lib.mjs';
import { compose, girl, loaf, place } from './characters.mjs';

// The Star Money, 1 (cover): at dusk, the little girl in her red pointed hood, slate coat and ochre
// scarf walks across a field along a little path, holding the small loaf a kind neighbour gave her.
// The sun is setting behind the hills.
const GT = 'translate(200 280) scale(1.6)';

const hills = 'M24 214C70 196 116 194 160 206C210 190 280 188 330 202C352 196 368 198 380 204';
const hillLines = 'M24 214C70 196 116 194 150 203M250 192C280 190 310 194 330 202C352 196 368 198 380 204';
const ground = 'M16 236C80 232 120 231 150 232M250 232C290 232 330 233 386 236';
const pathEdges = 'M150 296C170 270 200 252 236 238M262 296C252 268 252 252 262 238';
const pathFill = 'M150 296C170 270 200 252 236 238L262 238C252 252 252 268 262 296Z';
const sun = 'M66 206C66 190 78 180 92 180C106 180 118 190 118 206';
const sunRays = rays(92, 206, 32, 46, 12, 5, 180).replace(/M[\d.]+ ([\d.]+)L[\d.]+ ([\d.]+)/g, (m, y1, y2) => (+y1 > 200 || +y2 > 200 ? '' : m));
const bird = 'M300 96q5 -5 10 0q5 -5 10 0M330 116q4 -4 8 0q4 -4 8 0';

export default compose({
  title: 'The Star Money',
  seed: 7101,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M30 150C40 80 120 40 200 40C290 40 370 80 374 160C376 190 370 210 366 220L34 220C30 200 28 176 30 150Z' },
    { c: PAL.rose, o: 0.45, d: 'M26 210C40 150 120 120 200 120C290 120 366 150 378 210Z' },
    { c: PAL.ochre, o: 0.5, d: 'M30 212C50 172 110 160 160 168C200 176 230 196 240 212Z' },
    { c: PAL.ochre, o: 0.9, d: `${sun}Z` },
    { c: PAL.green, o: 0.45, d: `${hills}L380 236L24 236Z` },
    { c: PAL.green, o: 0.5, d: 'M12 236C110 228 290 230 390 236C394 260 388 284 370 294C260 302 130 302 30 294C14 280 10 258 12 236Z' },
    { c: PAL.ochre, o: 0.45, d: pathFill },
  ],
  lines: [ground],
  fine: [hillLines, sun, sunRays, pathEdges, bird, tufts([[40, 262], [96, 252], [126, 284], [300, 256], [340, 280], [372, 250]], 9, 4)],
  parts: [
    place(girl({ legs: 'walk', mood: 'happy', tilt: 4 }), GT),
    place(loaf(), `${GT} translate(31 -47) rotate(-8) scale(1.1)`),
  ],
});
