import { tufts } from '../lib.mjs';
import { W_ARMS, at, bundle, compose, lane, oldWoman, place, twinkle } from './characters.mjs';

// The Hedley Kow, 3: the pot was too heavy to carry, so she tied her shawl round it and pulled it home,
// bump, bump, bump. She stops and looks back over her shoulder: the gold has gone, and in the shawl
// there is only a big shiny lump of silver. "Well! Silver! That's even better."
const W = 'translate(268 270) scale(1.35)';
const B = 'translate(100 268) scale(1.45)';
// her left hand, which holds the long end of the shawl, in the bundle's own coordinates
const [hx, hy] = at(-58, -62, W);
const to = [(hx - 100) / 1.45, (hy - 268) / 1.45];

export default compose({
  title: 'The gold has turned into a lump of silver',
  seed: 7103,
  parts: [
    lane(262, { sun: [360, 70] }),
    place(bundle({ kind: 'silver', to }), B),
    place(oldWoman({ mood: 'peepL', tilt: -10, arms: W_ARMS.pull, step: 'walk' }), W),
    twinkle(50, 180, 11),
    twinkle(150, 170, 9),
    twinkle(100, 146, 8),
    // bump, bump, bump: little marks under the bundle
    { fine: ['M54 270l-8 4M60 276l-9 1M150 270l8 3'] },
    { fine: [tufts([[24, 266], [200, 268], [380, 264], [330, 268]], 10, 4)] },
  ],
});
