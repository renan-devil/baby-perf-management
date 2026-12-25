import { tufts } from '../lib.mjs';
import { ARMS, brownCow, cat, compose, hay, meadow, oldWoman, place, saucer } from './characters.mjs';

// The Old Woman and Her Pig, 4: the cat will only chase the rat for a saucer of milk, and the cow
// will only give milk for some hay. So the old woman holds out a big bundle of hay to the brown cow,
// while the cat sits and waits beside his empty saucer.
const W = 'translate(64 270) scale(1.25)';
const C = 'translate(250 266) scale(0.98)';
const K = 'translate(342 268) scale(1.08)';

export default compose({
  title: 'The old woman brings hay to the cow, and the cat waits for milk',
  seed: 5104,
  parts: [
    meadow(264),
    place(brownCow(), C),
    place(hay(), 'translate(128 175) scale(1.35)'),
    place(oldWoman({ mood: 'happy', arms: ARMS.carry }), W),
    place(saucer(), 'translate(296 280) scale(1.05)'),
    place(cat({ pose: 'sit' }), K),
    { fine: [tufts([[16, 266], [150, 268], [386, 266]], 9, 7)] },
  ],
});
