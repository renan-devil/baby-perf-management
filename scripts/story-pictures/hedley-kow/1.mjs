import { tufts } from '../lib.mjs';
import { W_ARMS, compose, lane, oldWoman, place, pot } from './characters.mjs';

// The Hedley Kow, 1 (cover): one evening the cheerful old woman, in her red shawl, is trotting home
// along the lane when she stops and looks at a big black pot lying in the grass. "Well! Look at
// that!"
const W = 'translate(130 270) scale(1.35)';
const P = 'translate(276 268) scale(1.15)';

export default compose({
  title: 'The old woman finds a big black pot by the lane',
  seed: 7101,
  parts: [
    lane(262, { sun: [352, 92] }),
    place(oldWoman({ mood: 'peep', tilt: 8, arms: W_ARMS.clasp, shawl: true }), W),
    place(pot(), P),
    { fine: [tufts([[218, 268], [236, 270], [322, 270], [340, 268], [24, 266], [380, 264]], 11, 4)] },
  ],
});
