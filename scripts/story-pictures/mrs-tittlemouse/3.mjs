import { PAL, transformPath } from '../lib.mjs';
import { broom, compose, drip, limb, place, tittlemouse, toad } from './characters.mjs';

// The Tale of Mrs. Tittlemouse, 3: Mr. Jackson the toad sits in Mrs. Tittlemouse's little rocking
// chair in his dripping mackintosh, smiling, drip, drip, drip, while she goes round and round with
// her mop.
const TOAD = 'translate(266 222) scale(1.32)';
const MOUSE = 'translate(94 268) scale(1.25)';

// The room: the earthy bank all round, the sandy floor, and a puddle spreading under the chair.
const bank = 'M0 0L400 0L400 300L0 300ZM18 300L18 140C18 60 100 26 200 26C300 26 382 60 382 140L382 300Z';
const arch = 'M18 300L18 140C18 60 100 26 200 26C300 26 382 60 382 140L382 300';
const floor = 'M18 262C120 256 280 256 382 262L382 300L18 300Z';
const puddle = 'M160 274C160 266 200 262 270 262C340 262 380 266 378 276C374 286 320 290 260 290C200 290 160 284 160 274Z';
const ripples = 'M196 276c10 -3 24 -3 34 0M300 282c10 -3 24 -3 34 0M330 270c8 -2 18 -2 26 0';

// The little rocking chair, far too small for him (drawn in his own units, then placed with him):
// a slim back peeping out on each side of him with its top rail over his head, the seat under him,
// four legs and a curved rocker.
const inToad = (d) => transformPath(d, TOAD);
const chairBack = inToad('M-58 -2L-58 -96M58 -2L58 -96M-64 -96C-30 -106 30 -106 64 -96');
const chairBackFill = inToad(limb([[-58, -2, 5], [-58, -96, 5]]) + 'Z' + limb([[58, -2, 5], [58, -96, 5]]) + 'Z' + limb([[-64, -96, 6], [0, -104, 7], [64, -96, 6]]) + 'Z');
const legs = inToad('M-40 4L-42 26M40 4L42 26M-16 5L-16 27M16 5L16 27');
const rocker = inToad('M-62 22C-30 34 30 34 62 22');
const rockerFill = inToad(limb([[-62, 22, 4], [0, 31, 5], [62, 22, 4]]) + 'Z');
const seat = inToad('M-46 0L46 0L44 6L-44 6Z');
// drops falling from his coat tails on to the floor
const drops = [drip(190, 250, 7), drip(352, 252, 7), drip(372, 236, 6)];

export default compose({
  title: 'Mr. Jackson drips in the little rocking chair',
  seed: 233,
  washes: [
    { c: PAL.terracotta, o: 0.45, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: floor },
    { c: PAL.sky, o: 0.6, d: puddle },
    { c: PAL.terracotta, o: 0.8, d: chairBackFill + rockerFill + seat },
    { c: PAL.sky, o: 0.85, d: drops.join('') },
  ],
  lines: [arch, chairBack, legs, rocker, seat],
  fine: ['M18 262C120 256 280 256 382 262', puddle, ripples, ...drops],
  parts: [
    place(toad({ arms: 'rest', mood: 'smile', look: [-2, 0], wet: true }), TOAD),
    place(broom({ mop: true }), MOUSE),
    place(tittlemouse({ arms: 'sweep', mood: 'tired' }), MOUSE),
  ],
});
