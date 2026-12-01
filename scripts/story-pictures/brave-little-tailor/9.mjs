import { PAL, tufts } from '../lib.mjs';
import { UNI_HORN, compose, dot, oak, oval, place, tailorHead, unicorn } from './characters.mjs';

// The Brave Little Tailor, 9: the unicorn charged at the tailor, but he jumped behind a tree: now
// its horn is stuck fast in the trunk, and the little tailor peeps out from behind it.
const S = 1.15;
const tip = [298, 140];
const U = `translate(${tip[0] - UNI_HORN[0] * S} ${tip[1] - UNI_HORN[1] * S}) scale(${S})`;
const O = 'translate(306 282) scale(1.8)';
const cracks = `M${tip[0] - 4} ${tip[1] - 6}l-6 -9M${tip[0] - 4} ${tip[1] + 6}l-6 9M${tip[0] - 6} ${tip[1]}l-9 1`;
const wobble = 'M20 150q-8 10 0 20M12 140q-10 16 0 32';
// the tailor, hidden behind the trunk: only his head, one hand and the tip of a shoe peep out
const head = 'translate(340 126) rotate(-22) scale(1.2)';
const hand = dot(332, 158, 5.2);
const shoe = oval(346, 280, 9, 5);

export default compose({
  title: 'The unicorn is stuck',
  seed: 4109,
  washes: [
    { c: PAL.green, o: 0.45, d: 'M0 278C120 272 280 274 400 280L400 300L0 300Z' },
    { c: PAL.rose, o: 0.6, d: hand },
    { c: PAL.terracotta, o: 0.85, d: shoe },
  ],
  lines: ['M0 278C120 272 280 274 400 280', shoe],
  fine: [tufts([[24, 288], [120, 292], [380, 292]], 10, 51), cracks, wobble, hand, 'M326 154l-4 -1M326 160l-4 0'],
  parts: [
    place(oak({ h: 110, nuts: false }), O),
    place(unicorn(), U),
    place(tailorHead({ mood: 'peepL' }), head),
  ],
});
