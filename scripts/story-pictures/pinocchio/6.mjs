import { PAL, hatch } from '../lib.mjs';
import { compose, dot, f, oval, pinocchio, place } from './characters.mjs';

// Pinocchio, 6: in the Land of Toys, where nobody ever goes to school, Pinocchio feels something
// odd on his head: two long, furry grey donkey ears have sprouted through his cap! He clutches his
// head in shock among the bunting, the ball, the drum and the spinning top.
const ground = 'M0 272C120 268 280 268 400 272';

// bunting strung across the top
const string = 'M0 8Q200 60 400 8';
/** The point of the string above x. */
const flagAt = (x) => {
  const t = x / 400;
  return [x, 8 * (1 - t) ** 2 + 120 * t * (1 - t) + 8 * t * t];
};
const flags = [20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x, i) => {
  const [fx, fy] = flagAt(x);
  return { d: `M${f(fx - 10)} ${f(fy - 1)}L${f(fx + 10)} ${f(fy + 1)}L${f(fx)} ${f(fy + 20)}Z`, c: [PAL.red, PAL.ochre, PAL.sky, PAL.green][i % 4] };
});

// a striped ball, a drum and a spinning top
const ball = oval(66, 250, 20, 20);
const ballStripes = 'M48 242C60 236 76 236 84 242M47 258C60 264 74 264 85 258';
const drum = 'M300 236C300 230 340 230 340 236L340 266C340 272 300 272 300 266Z';
const drumTop = oval(320, 236, 20, 5);
const drumZig = 'M300 244L310 264L320 244L330 264L340 244';
const sticks = 'M306 226L334 214M318 224L344 218';
const top = 'M352 200C366 200 378 208 378 220C378 236 366 250 362 260C358 250 346 236 346 220C346 208 352 200 352 200Z';
const topStem = 'M362 200L362 188';
const spin = 'M340 262q22 6 44 0M344 252q-10 -2 -14 -8M380 252q10 -2 14 -8';

// a shock burst over his head
const shock = 'M140 124l-12 -4M138 138l-14 2M260 124l12 -4M262 138l14 2M200 50l0 -12M182 54l-4 -10M218 54l4 -10';

export default compose({
  title: 'Donkey ears in the Land of Toys',
  seed: 706,
  washes: [
    { c: PAL.ochre, o: 0.25, d: 'M0 270C120 266 280 266 400 270L400 300L0 300Z' },
    ...flags.map((fl) => ({ c: fl.c, o: 0.8, d: fl.d })),
    { c: PAL.red, o: 0.7, d: ball },
    { c: PAL.sky, o: 0.7, d: drum },
    { c: PAL.ochre, o: 0.85, d: top },
    { c: PAL.red, o: 0.7, d: 'M347 214q13 5 30 0L378 222q-16 5 -32 0Z' },
    { c: PAL.ochre, o: 0.5, d: drumTop },
  ],
  whites: 'M48 242C60 236 76 236 84 242C86 246 87 254 85 258C74 264 60 264 47 258C45 254 46 246 48 242Z',
  lines: [ground, string, ball, drum, top],
  fine: [flags.map((fl) => fl.d).join(''), ballStripes, drumTop, drumZig, sticks, topStem, spin, shock, 'M352 214q10 4 22 0M350 226q12 4 26 0', hatch(110, 284, 280, 284, 8, 6, 170, 2), dot(340, 214, 0.1)],
  parts: [
    place(
      pinocchio({
        mood: 'wow',
        ears: true,
        arms: [
          [[-11, -63, 5.2], [-24, -72, 4.2], [-17, -91, 4.2]],
          [[11, -63, 5.2], [24, -72, 4.2], [17, -91, 4.2]],
        ],
        legs: [
          [[-6, -33, 5], [-10, -18, 4.4], [-12, -4, 4.4]],
          [[6, -33, 5], [10, -18, 4.4], [12, -4, 4.4]],
        ],
      }),
      'translate(200 272) scale(1.55)',
    ),
  ],
});
