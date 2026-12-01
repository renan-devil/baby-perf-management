import { PAL, tufts } from '../lib.mjs';
import { boy, compose, girl, place, shivers } from './characters.mjs';

// The Star Money, 2: under the first evening stars, the little girl (her red hood already given away,
// her golden plaits showing) wraps her slate coat, the one with the ochre patch, round a shivering
// little boy, who now wears her red hood. She smiles; he is still cold.
const f = (n) => Math.round(n * 10) / 10;
const GT = 'translate(150 270) scale(1.5)';
const BT = 'translate(228 270) scale(1.5)';

// the girl's arms: the right one round the boy's shoulders, the left tucking the coat in at his front
const arms = [
  [[-15, -70, 7], [-17, -56, 6.5], [-6, -42, 6.5], [14, -36, 6.5], [36, -34, 6.5]],
  [[15, -70, 7], [28, -58, 6.5], [44, -52, 6.5], [58, -47, 6.5]],
];

/** A little five-pointed star of radius r at (x, y). */
const star = (x, y, r, turn = 0) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = ((i * 36 + turn - 90) * Math.PI) / 180;
    const k = i % 2 ? r * 0.45 : r;
    d += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * k)} ${f(y + Math.sin(a) * k)}`;
  }
  return `${d}Z`;
};
const stars = [
  [70, 70, 8, 0],
  [128, 46, 6, 10],
  [196, 62, 9, -8],
  [270, 40, 6, 6],
  [324, 84, 7, -4],
  [100, 118, 5, 14],
  [350, 140, 5, 0],
].map((s) => star(...s));
const twinkles = 'M196 44l0 -6M210 56l5 -3M182 56l-5 -3M70 56l0 -5M324 70l0 -5';
const moon = 'M300 120C290 112 290 94 302 86C286 86 276 98 278 112C280 126 294 132 306 126C304 124 302 122 300 120Z';

const ground = 'M20 268C120 262 280 262 380 266';

export default compose({
  title: 'The girl gives her coat away',
  seed: 7102,
  washes: [
    { c: PAL.slate, o: 0.48, d: 'M24 170C20 90 90 24 200 22C310 24 382 80 378 170C376 210 372 236 368 262L32 262C28 236 26 206 24 170Z' },
    { c: PAL.sky, o: 0.3, d: 'M40 230C60 190 130 170 200 172C280 174 350 196 362 236L362 262L40 262Z' },
    { c: PAL.ochre, o: 0.95, d: stars.join('') + moon },
    { c: PAL.green, o: 0.45, d: 'M16 262C120 256 280 256 384 260C390 276 384 290 368 294C260 300 130 300 34 294C16 288 12 276 16 262Z' },
  ],
  lines: [ground],
  fine: [...stars, moon, twinkles, tufts([[40, 280], [90, 270], [310, 282], [362, 270]], 9, 6)],
  parts: [
    place(boy({ withCoat: true, withHood: true, mood: 'cold', tilt: -6 }), BT),
    place({ fine: [shivers(32, -48)] }, BT),
    place(girl({ arms, legs: 'stand', mood: 'kind', tilt: 12, withCoat: false, withHood: false }), GT),
  ],
});
