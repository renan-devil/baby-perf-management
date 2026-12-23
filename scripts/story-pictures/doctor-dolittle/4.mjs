import { PAL, hatch } from '../lib.mjs';
import { apple, broom, compose, duck, pig, place } from './characters.mjs';

// Doctor Dolittle, 4: at home, Dab-Dab the duck, in her blue apron, sweeps the kitchen floor with a
// broom, while Gub-Gub the little pig sits munching an apple.
const G = 268;
const floor = `M0 ${G}C100 ${G - 3} 300 ${G + 3} 400 ${G}`;
const dust = 'M168 262q-6 -6 -12 -2M162 252q-5 -4 -9 0';

export default compose({
  title: 'At home, Dab-Dab the duck sweeps the floor with a broom, while Gub-Gub the little pig munches an apple',
  seed: 6104,
  washes: [
    { c: PAL.ochre, o: 0.2, d: `M0 0L400 0L400 ${G}L0 ${G}Z` },
    { c: PAL.terracotta, o: 0.3, d: `${floor}L400 300L0 300Z` },
  ],
  lines: [floor],
  fine: [dust, hatch(10, 286, 390, 284, 14, 6, 170, 5)],
  parts: [
    place(duck({ mood: 'happy' }), `translate(100 ${G}) scale(2.05)`),
    place(broom(), `translate(200 ${G}) scale(-1.45 1.45)`),
    place(pig({ mood: 'munch' }), `translate(330 ${G}) scale(-1.85 1.85)`),
    place(apple(9), `translate(231 ${G - 58})`),
  ],
});
