import { PAL, tufts } from '../lib.mjs';
import { ARMS, compose, dog, hmph, meadow, oldWoman, place } from './characters.mjs';

// The Old Woman and Her Pig, 2: a little further on she meets a dog. "Dog, dog, please bark at the
// pig!" she asks, one hand held out to him. But the little dog just sits there with his eyes shut and
// his nose in the air: Woof! he will not.
const W = 'translate(120 268) scale(1.4)';
const D = 'translate(236 266) scale(1.55)';
const bush = 'M318 264C306 262 302 248 312 242C310 230 324 222 334 230C340 220 358 222 360 234C374 234 378 252 368 262C352 266 332 266 318 264Z';

export default compose({
  title: 'The dog sits with his nose in the air',
  seed: 5102,
  parts: [
    meadow(262),
    { lines: [bush], fine: ['M322 252q6 -4 10 0M344 240q6 -4 10 0M350 256q5 -3 9 0'], washes: [{ c: PAL.green, o: 0.7, d: bush }] },
    place(oldWoman({ mood: 'peep', arms: ARMS.ask }), W),
    place(dog({ mood: 'shut' }), D),
    hmph(316, 160, 1),
    { fine: [tufts([[30, 264], [200, 266], [384, 262]], 9, 5)] },
  ],
});
