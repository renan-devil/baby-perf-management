import { PAL } from '../lib.mjs';
import { compose, dot, king, oval, place } from './characters.mjs';

// The Leaping Match, 3: Boing! The Flea has jumped so high that nobody can see where he went. Only a
// dotted trail rises from the little puff of dust where he stood, up and away out of the picture,
// and the King stares up at the ceiling, puzzled, one eyebrow raised.
const KING = 'translate(272 334) scale(1.6)';
const floor = 'M0 268C120 264 280 266 400 264L400 300L0 300Z';
const ceiling = 'M0 0L400 0L400 6C300 20 100 20 0 6Z';

// the dotted trail: from his spot on the floor, up and off the top of the picture
const trail = [];
for (let i = 0; i < 13; i++) {
  const t = i / 12;
  const x = 80 - 30 * t + 24 * Math.sin(t * Math.PI);
  const y = 252 - 250 * t;
  trail.push(dot(Math.round(x * 10) / 10, Math.round(y * 10) / 10, 1.9));
}
// a puzzled question mark by his head
const question = 'M352 92C351 78 371 76 372 89C373 99 362 99 362 113';

export default compose({
  title: 'The King looks up for the Flea',
  seed: 7103,
  washes: [
    { c: PAL.ochre, o: 0.3, d: floor },
    { c: PAL.slate, o: 0.35, d: `${oval(272, 296, 70, 5)}${oval(82, 266, 18, 3)}` },
    { c: PAL.sky, o: 0.3, d: ceiling },
  ],
  lines: ['M0 6C100 20 300 20 400 6', question],
  fine: [
    'M60 0L58 13M150 0L150 17M250 0L250 17M340 0L342 13',
    // a puff of dust where he jumped from, and boing lines
    'M72 262q-6 -6 0 -10q4 -6 10 -2q6 -4 10 2q6 2 2 10',
    'M64 246l-8 -6M100 246l8 -6M82 238l0 -8',
    // little puzzled marks round the King's head
    'M196 112l-10 -4M204 96l-7 -10M346 130l10 -4',
  ],
  fills: [dot(362, 125, 3), ...trail].map((d) => `<path d="${d}"/>`).join(''),
  parts: [place(king({ look: 'up', tilt: -6 }), KING)],
});
