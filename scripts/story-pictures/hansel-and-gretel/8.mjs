import { PAL, hatch } from '../lib.mjs';
import { compose, dot, gretel, place } from './characters.mjs';

// Hansel and Gretel, 8: when the old woman leans into the oven to look, Gretel gives her a push and
// slams the iron door shut with all her might. CLANG! (The witch is out of sight inside.)
const G = 'translate(118 284) rotate(8) scale(1.5)';
const ground = 'M0 284C100 280 200 286 300 282C340 281 370 282 400 282';
// the brick oven with its round iron door
const oven = 'M196 284L196 150C196 70 364 70 364 150L364 284';
const frame = 'M220 272L220 174C220 124 340 124 340 174L340 272Z';
const ovenFill = `M196 284L196 150C196 70 364 70 364 150L364 284Z${frame}`;
const bricks =
  'M196 136l30 0M246 108l30 0M300 100l30 0M340 128l24 0M196 200l16 0M348 196l16 0M196 250l14 0M350 248l14 0M208 168l0 20M352 162l0 22M270 86l0 18M226 112l0 16M354 260l0 20M206 258l0 20';
const door = 'M232 262L232 176C232 140 328 140 328 176L328 262Z';
const latch = 'M316 200L350 200L350 214L316 214Z';
const rivets = [
  [244, 178], [316, 178], [244, 220], [316, 220], [244, 252], [316, 252], [280, 150],
];
const chimney = 'M316 92L316 50L344 50L344 100';
const smoke = 'M330 42C318 32 334 24 324 14M342 40C350 30 336 22 346 12';
// CLANG: scratchy burst strokes round the oven, except on Gretel's side
const burst = (() => {
  let d = '';
  const [cx, cy] = [280, 184];
  for (let k = 0; k < 11; k++) {
    const a = ((-160 + k * 17) * Math.PI) / 180;
    const r1 = 112 + (k % 2) * 6;
    const r2 = r1 + 14 + (k % 3) * 5;
    d += `M${Math.round(cx + Math.cos(a) * r1)} ${Math.round(cy + Math.sin(a) * r1)}L${Math.round(cx + Math.cos(a) * r2)} ${Math.round(cy + Math.sin(a) * r2)}`;
  }
  return d;
})();
// the door still shaking, and a little jolt where her hand slammed it
const shake = 'M372 180q8 8 0 16M380 172q12 16 0 32M206 140l-8 -8M210 128l-4 -10';

export default compose({
  title: 'Gretel slams the oven door shut',
  seed: 5108,
  washes: [
    { c: PAL.grey, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.6, d: ovenFill, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.3, d: ovenFill, rule: 'evenodd' },
    { c: PAL.slate, o: 0.9, d: frame },
    { c: PAL.ink, o: 0.25, d: frame },
    { c: PAL.slate, o: 0.5, d: door },
    { c: PAL.grey, o: 0.8, d: latch },
    { c: PAL.terracotta, o: 0.7, d: `${chimney}Z` },
    { c: PAL.grey, o: 0.4, d: 'M320 42C310 30 336 22 328 12L350 12C340 22 356 30 346 42Z' },
  ],
  lines: [ground, oven, frame, door, latch, chimney],
  fine: [bricks, smoke, hatch(10, 292, 390, 294, 14, 6, 160, 3)],
  once: `<path d="${burst}" stroke-width="2.6"/><path d="${shake}"/>`,
  fills: rivets.map(([x, y]) => `<path d="${dot(x, y, 2.4)}"/>`).join(''),
  parts: [
    place(
      gretel({
        mood: 'puff',
        plaits: 'fly',
        legs: [
          { pts: [[-7, -18, 5], [-14, -8, 4.5]], dir: -1 },
          { pts: [[7, -18, 5], [9, -8, 4.5]], dir: 1 },
        ],
        arms: [
          [[-13, -60, 7], [-24, -70, 6.5], [-32, -82, 6]],
          [[13, -60, 7], [36, -66, 6.5], [60, -71, 6]],
        ],
      }),
      G,
    ),
  ],
});
