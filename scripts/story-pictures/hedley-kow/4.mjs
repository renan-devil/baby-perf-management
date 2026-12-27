import { tufts } from '../lib.mjs';
import { W_ARMS, at, bundle, compose, gate, lane, oldWoman, place } from './characters.mjs';

// The Hedley Kow, 4: at her garden gate she looks back one last time. The iron has gone; now there is
// only a big, round, grey stone tied up in her shawl. She smiles at it: "Well! A stone! Just what I
// needed to hold my gate open. Aren't I lucky?"
const G = 'translate(322 262) scale(1.2)';
const W = 'translate(200 270) scale(1.35)';
const B = 'translate(96 268) scale(1.45)';
// her left hand, which holds the long end of the shawl, in the bundle's own coordinates
const [hx, hy] = at(-36, -56, W);
const to = [(hx - 96) / 1.45, (hy - 268) / 1.45];

export default compose({
  title: 'At her garden gate, the silver has become a grey stone',
  seed: 7104,
  parts: [
    lane(262, { sun: [372, 92] }),
    place(gate({ left: 0, right: 40 }), G),
    place(bundle({ kind: 'stone', to }), B),
    place(oldWoman({ mood: 'peepL', tilt: -12, arms: W_ARMS.hold }), W),
    { fine: [tufts([[24, 266], [160, 268], [264, 268]], 10, 4)] },
  ],
});
