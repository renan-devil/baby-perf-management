import { PAL, hatch, tufts } from '../lib.mjs';
import { G_LEGS, compose, crow, gerda, place } from './characters.mjs';

// The Snow Queen, 5: autumn has come. In the woods a big black crow hops onto an old stump and
// talks to Gerda: "Caw! Caw! Are you looking for a boy?" Gerda listens, all eyes.
const C = 'translate(112 196) scale(1.55)';
const G = 'translate(282 264) scale(1.6)';

const ground = 'M0 262C80 258 160 264 240 260C300 257 360 262 400 260';
const stump = 'M70 262C74 240 72 214 74 196M150 262C146 240 148 214 146 196M74 196C90 190 130 190 146 196C130 204 90 204 74 196Z';
const stumpRings = 'M92 196C100 193 120 193 128 196C120 199 100 199 92 196ZM60 262q8 -4 14 -2M150 262q8 -4 14 0';
const bark = 'M86 220q-2 10 0 18M104 230q-2 10 0 18M130 214q2 10 0 18';
// a tall autumn tree on the right edge
const trunk = 'M352 262C356 210 352 150 360 80M384 262C378 210 382 150 376 80M362 150C344 130 330 120 316 116M372 120C388 104 396 96 404 92';
const crown = 'M300 92C284 74 296 44 324 44C332 20 372 16 384 36C402 30 418 48 404 70L404 108C384 116 366 110 352 104C334 116 308 108 300 92Z';

// falling and fallen leaves: a little almond shape at (x, y), turned by a
const leafAt = (x, y, a, l = 9) => {
  const r = (a * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const p = (u, v) => `${Math.round((x + u * c - v * s) * 10) / 10} ${Math.round((y + u * s + v * c) * 10) / 10}`;
  return `M${p(0, 0)}C${p(l * 0.3, -l * 0.4)} ${p(l * 0.7, -l * 0.35)} ${p(l, 0)}C${p(l * 0.7, l * 0.35)} ${p(l * 0.3, l * 0.4)} ${p(0, 0)}Z`;
};
const falling = [[220, 60, 20], [180, 120, -30], [250, 140, 60], [40, 80, 10], [60, 160, -50], [200, 200, 30], [330, 170, 80]];
const fallen = [[30, 272, 0], [56, 278, 160], [190, 270, 20], [214, 282, 190], [330, 276, -10], [380, 282, 170], [250, 288, 40], [110, 290, 200]];
const ochres = [...falling, ...fallen].filter((_, i) => i % 2).map(([x, y, a]) => leafAt(x, y, a)).join('');
const reds = [...falling, ...fallen].filter((_, i) => !(i % 2)).map(([x, y, a]) => leafAt(x, y, a)).join('');

// "Caw! Caw!": little sound marks by the crow's open beak
const caw = 'M210 76q6 4 4 12M218 70q9 6 6 20M226 64q12 8 8 28';

export default compose({
  title: 'A big black crow talks to Gerda',
  seed: 9105,
  washes: [
    { c: PAL.ochre, o: 0.35, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.8, d: crown },
    { c: PAL.terracotta, o: 0.55, d: 'M310 90C300 74 312 54 330 56C340 40 366 40 374 56C390 54 400 70 392 84C378 96 350 92 340 98C326 104 314 100 310 90Z' },
    { c: PAL.terracotta, o: 0.45, d: 'M352 262C356 210 352 150 360 80L376 80C382 150 378 210 384 262Z' },
    { c: PAL.grey, o: 0.45, d: 'M352 262C356 210 352 150 360 80L376 80C382 150 378 210 384 262Z' },
    { c: PAL.terracotta, o: 0.45, d: 'M70 262C74 240 72 214 74 196C90 204 130 204 146 196C148 214 146 240 150 262Z' },
    { c: PAL.grey, o: 0.4, d: 'M70 262C74 240 72 214 74 196C90 204 130 204 146 196C148 214 146 240 150 262Z' },
    { c: PAL.ochre, o: 0.6, d: 'M74 196C90 190 130 190 146 196C130 204 90 204 74 196Z' },
    { c: PAL.ochre, o: 0.9, d: ochres },
    { c: PAL.terracotta, o: 0.85, d: reds },
  ],
  lines: [ground, stump, trunk, crown],
  fine: [stumpRings, bark, ochres, reds, caw, hatch(30, 284, 380, 290, 14, 6, 160, 5), tufts([[20, 262], [180, 262], [240, 260], [330, 262]], 8, 2), 'M340 150q-2 10 0 18M366 200q2 10 0 18'],
  parts: [
    place(crow({ talk: true }), C),
    place(gerda({ mood: 'wow', legs: G_LEGS.stand, tilt: -6, arms: [[[-13, -60, 7], [-20, -54, 6.5], [-26, -48, 6]], [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]]] }), G),
  ],
});
