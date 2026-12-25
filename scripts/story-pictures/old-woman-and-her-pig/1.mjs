import { PAL, tufts } from '../lib.mjs';
import { ARMS, compose, hmph, meadow, oldWoman, pig, place, stile } from './characters.mjs';

// The Old Woman and Her Pig, 1 (cover): on the way home from market they come to a wooden stile in
// the fence. The old woman begs, hands out, but her little pink pig has sat down on his bottom, his
// snout in the air, and he will not jump over.
const W = 'translate(68 268) scale(1.4)';
const P = 'translate(184 266) scale(1.75)';
const S = 'translate(318 262) scale(1.25)';
const sun = 'M318 60a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z';

export default compose({
  title: 'The pig sits down and will not jump over the stile',
  seed: 5101,
  parts: [
    { washes: [{ c: PAL.ochre, o: 0.5, d: sun }], fine: [sun.replace(/Z$/, '')] },
    meadow(262),
    place(stile({ left: 44, right: 90 }), S),
    place(oldWoman({ mood: 'wow', arms: ARMS.plead }), W),
    place(pig({ pose: 'sit', mood: 'shut' }), P),
    hmph(244, 150, 1),
    { fine: [tufts([[20, 264], [140, 267], [384, 262], [232, 265]], 9, 4)] },
  ],
});
