import { PAL, hatch } from '../lib.mjs';
import { compose, dot, innkeeper, place, sack, youngestHead } from './characters.mjs';

// 8: at night in the inn, the youngest son lies on a bench with the sack under his head as a pillow.
// He is only pretending to sleep (one eye open!), while the innkeeper tiptoes up, creak, creak, and
// reaches for the sack.
const floor = 'M0 270C90 267 200 272 300 269C340 268 370 270 400 269';
const win = 'M150 34L226 34L226 104L150 104ZM188 34L188 104M150 69L226 69';
const moon = 'M212 44C204 46 200 56 205 63C209 67 215 68 220 65C213 65 208 60 209 53C209 50 210 47 212 44Z';
// the bench he lies on
const bench = 'M12 214L204 214L204 226L12 226ZM24 226L26 270M40 226L40 262M180 226L178 270M194 226L194 262';
// a blanket over him, his boots poking out at the far end
const blanket = 'M44 214C40 196 52 184 70 186C90 178 112 182 128 188C140 184 150 190 152 200C154 206 154 210 152 214Z';
const boots = 'M34 214C26 214 22 206 28 200C32 194 40 196 44 202ZM40 202C34 196 36 188 44 186C50 186 54 192 52 198Z';
const PILLOW = 'translate(146 202) rotate(90) scale(0.42 0.62)';
const HEAD = 'translate(164 170) rotate(84) scale(1.2)';
const ARM_REACH = [
  [[-18, -106, 10], [-24, -88, 9], [-24, -72, 9]],
  [[18, -106, 10], [40, -98, 9], [60, -86, 9]],
];

export default compose({
  title: 'He is only pretending to sleep',
  seed: 408,
  washes: [
    { c: PAL.slate, o: 0.3, d: 'M0 0L400 0L400 270L0 270Z' },
    { c: PAL.slate, o: 0.45, d: 'M150 34L226 34L226 104L150 104Z' },
    { c: PAL.ochre, o: 0.8, d: moon },
    { c: PAL.terracotta, o: 0.35, d: 'M0 266C90 263 200 268 300 265C340 264 370 266 400 265L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.6, d: 'M12 214L204 214L204 226L12 226ZM24 226L26 270L32 270L30 226ZM180 226L178 270L184 270L186 226Z' },
    { c: PAL.sky, o: 0.6, d: blanket },
    { c: PAL.slate, o: 0.8, d: boots },
  ],
  lines: [floor, win, bench, blanket, boots],
  fine: [
    moon,
    hatch(10, 286, 390, 288, 13, 8, 165, 4),
    'M66 196q20 6 40 -2M90 186q4 12 2 26M120 186q2 12 -2 26',
    // creak, creak
    'M372 262l8 -4M374 270l9 0M300 278l-6 4',
    dot(166, 52, 1) + dot(176, 90, 1),
  ],
  parts: [
    place(sack(), PILLOW),
    place(youngestHead({ mood: 'peek', look: 1, hat: false }), HEAD),
    place(innkeeper({ mood: 'sly', look: -2, legs: 'tiptoe', arms: ARM_REACH, tilt: 8 }), 'translate(276 270) scale(-1.14 1.14)'),
  ],
});
