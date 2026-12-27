import { tufts } from '../lib.mjs';
import { W_ARMS, compose, gate, hee, kow, lane, oldWoman, place, shawlOnGround, whoosh } from './characters.mjs';

// The Hedley Kow, 5: the moment she touches it, the stone jumps up, boing! It grows four long legs, two
// long floppy ears and a long swishing tail: it is the Hedley Kow! It kicks up its heels and gallops
// off down the lane, laughing "Hee-hee-hee!", and the old woman at her gate laughs and laughs too.
const G = 'translate(28 262) scale(1.0)';
const W = 'translate(114 270) scale(1.22)';
const K = 'translate(250 262) scale(0.95)';

export default compose({
  title: 'The Hedley Kow kicks up its heels and gallops off laughing',
  seed: 7105,
  parts: [
    lane(262, { sun: [214, 70] }),
    place(gate({ left: 0, right: 0 }), G),
    place(oldWoman({ mood: 'laugh', tilt: 6, arms: W_ARMS.laugh }), W),
    place(shawlOnGround(), 'translate(196 272) scale(0.8)'),
    whoosh(290, 264, { speed: false }),
    place(kow({ pose: 'kick' }), K),
    hee(362, 140, 18),
    { fine: [tufts([[20, 266], [150, 268], [380, 264]], 10, 4)] },
  ],
});
