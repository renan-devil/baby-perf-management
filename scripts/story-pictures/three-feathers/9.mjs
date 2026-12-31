import { PAL } from '../lib.mjs';
import { W_ARMS, coach, compose, place, sparkles, whiteHorse, woman } from './characters.mjs';

// The Three Feathers, 9: shimmer, shimmer, sparkle! The turnip has become a golden coach, the mice
// white horses, and the littlest toad a lovely young woman, with kind brown eyes, a big smile and
// the little red bow in her hair: "Hello! Shall we go and see your father?"
const WOMAN = 'translate(62 272) scale(1.45)';
const COACH = 'translate(196 272) scale(0.95)';
const HORSE = 'translate(316 272) scale(0.64)';

const ground = 'M0 272C120 268 280 268 400 272';
// a shimmer of magic: a dotted swirl from the woman round over the coach to the horse
const swirl = 'M104 150C96 110 120 70 170 56C230 40 300 60 330 110';

export default compose({
  title: 'The turnip becomes a golden coach and the little toad a young woman',
  seed: 3109,
  washes: [
    { c: PAL.green, o: 0.35, d: `${ground}L400 300L0 300Z` },
  ],
  lines: ['M0 272C40 271 60 270 80 270', 'M380 271L400 272'],
  once: `<path d="${swirl}" stroke-dasharray="2 7"/>`,
  parts: [
    place(coach(), COACH),
    place(whiteHorse(), HORSE),
    place(woman({ mood: 'happy', look: [0.6, 0], arms: W_ARMS.wave }), WOMAN),
    sparkles([
      [22, 70, 7],
      [114, 74, 6],
      [150, 34, 5],
      [252, 30, 7],
      [340, 70, 6],
      [376, 120, 5],
      [118, 236, 5],
      [296, 206, 4],
      [18, 176, 5],
      [206, 20, 4],
      [96, 120, 4],
    ]),
  ],
});
