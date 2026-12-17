import { PAL } from '../lib.mjs';
import { at, butterfly, compose, leaf, palace, place } from './characters.mjs';

// The Butterfly That Stamped, 5: the Butterfly stamps (tap!), and the whole palace whirls up into
// the sky in a great swirl of wind, while his Wife stares, her wings gone flat.
const f = (n) => Math.round(n * 10) / 10;

/** An open spiral round (cx, cy) from radius r0 to r1 over the given turns, squashed by k. */
function spiral(cx, cy, r0, r1, turns, k, start = 0) {
  const n = Math.round(turns * 36);
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = ((start + t * turns * 360) * Math.PI) / 180;
    const r = r0 + (r1 - r0) * t;
    d += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r * k)}`;
  }
  return d;
}

const [cx, cy] = [218, 88];
const P = `translate(${cx + 4} ${cy + 26}) rotate(-20) scale(0.66)`;
const B = 'translate(112 264) scale(1.0)';
const W = 'translate(292 264) scale(0.9)';
const [fx, fy] = at(13, 0, B);
const wind = [
  spiral(cx, cy, 78, 160, 0.55, 0.42, 200),
  spiral(cx, cy, 100, 176, 0.42, 0.42, 20),
  spiral(cx, cy, 70, 128, 0.35, 0.45, 100),
  spiral(cx, cy, 120, 172, 0.22, 0.4, 290),
  // the whirlwind rises from the leaf to the swirl
  ...[
    [150, 46],
    [176, 30],
    [198, 16],
  ].map(([y, r]) => `M${206 - r} ${y}C${206 - r} ${y + r * 0.4} ${206 + r} ${y + r * 0.4} ${206 + r} ${y}`),
];

export default compose({
  title: 'The palace whirls away into the sky',
  seed: 415,
  washes: [
    // the swirl of wind
    { c: PAL.sky, o: 0.3, d: `M${cx - 150} ${cy}C${cx - 150} ${cy - 80} ${cx + 160} ${cy - 80} ${cx + 160} ${cy}C${cx + 160} ${cy + 66} ${cx - 150} ${cy + 66} ${cx - 150} ${cy}Z` },
    { c: PAL.grey, o: 0.3, d: 'M160 150C176 186 196 210 206 222C216 210 236 186 252 150C230 160 182 160 160 150Z' },
    { c: PAL.grey, o: 0.3, d: `M${cx - 150} ${cy + 6}C${cx - 120} ${cy + 66} ${cx + 130} ${cy + 66} ${cx + 160} ${cy + 4}C${cx + 120} ${cy + 40} ${cx - 110} ${cy + 44} ${cx - 150} ${cy + 6}Z` },
  ],
  lines: [...wind, `M${fx + 14} ${fy - 8}l16 -11M${fx + 18} ${fy + 1}l18 -1M${fx + 6} ${fy - 14}l5 -15`],
  fine: [
    // little leaves and roof tiles flying round
    'M40 60c6-6 14-6 16 0c-6 4-12 4-16 0M56 60l6 2',
    'M372 118c6-6 14-6 16 0c-6 4-12 4-16 0',
    'M360 28l10 -4l2 8l-10 4Z',
    'M70 112l8 -6l4 7l-8 5Z',
    // speed lines of the wind
    'M30 150c20 8 40 10 60 8M330 156c16-2 30-8 40-16',
    // tap! the stamp bursts out under his foot
    `M${fx - 10} ${fy + 7}c6 3 22 3 30 -1`,
  ],
  parts: [
    place(palace(), P),
    place(leaf(), 'translate(212 268) scale(1.9 1.5)'),
    place(butterfly({ mood: 'stamp', arms: 'hips' }), B),
    place(butterfly({ wife: true, mood: 'wow', arms: 'cheeks', wings: 'flat' }), W),
  ],
});
