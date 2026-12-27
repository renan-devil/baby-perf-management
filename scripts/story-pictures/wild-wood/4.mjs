import { PAL, hatch } from '../lib.mjs';
import { MOLE_ARMS, beech, compose, flakeField, merge, moleScarf, moleSit, moleWorry, place } from './characters.mjs';

// The Wild Wood, 4: at last the tired Mole finds a big old beech tree with a hollow at the bottom,
// like a little cave. He has crept inside and sits curled up tight on a soft pile of dry leaves,
// hugging his knees, safe but a little frightened, while the snow begins to fall outside.
const BT = 'translate(200 284) scale(2)';
const MT = 'translate(200 262) scale(1.6)';

const ground = 'M0 280C100 276 300 284 400 278';

export default compose({
  title: 'Safe in the hollow tree',
  seed: 9404,
  washes: [
    { c: PAL.slate, o: 0.65, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.grey, o: 0.35, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.sky, o: 0.3, d: `${ground}L410 310L-10 310Z` },
  ],
  lines: [ground],
  fine: [hatch(20, 290, 380, 292, 6, 5, 168, 44), 'M30 280q16 -5 32 0M330 284q16 -5 32 0'],
  parts: [
    place(beech(), BT),
    place(merge(moleSit({ mood: 'happy', look: 0, arms: MOLE_ARMS.carry }), moleScarf(), moleWorry()), MT),
    flakeField(0, 6, 90, 250, 12, 31),
    flakeField(310, 6, 400, 250, 12, 37),
  ],
});
