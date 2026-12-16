import { PAL, hatch, zed } from '../lib.mjs';
import { ARMS, androcles, compose, lion, place, right } from './characters.mjs';

// Androcles and the Lion, 5: that night, and every night after, Androcles sleeps curled up against
// the warm sleeping Lion in the cave, his head tucked in under the Lion's big mane.
const GROUND = 262;
const frame = 'M0 0L400 0L400 300L0 300Z';
const inside = 'M10 300C0 160 70 40 200 30C330 22 400 140 396 300Z';
const insideEdge = 'M10 300C0 160 70 40 200 30C330 22 400 140 396 300';
const floor = `M0 ${GROUND}C120 ${GROUND - 2} 260 ${GROUND + 2} 400 ${GROUND}`;
const zs = [zed(240, 92, 14), zed(262, 70, 11), zed(280, 52, 8), zed(330, 150, 10), zed(346, 132, 7)].join('');

export default compose({
  title: 'Asleep in the cave',
  seed: 3505,
  washes: [
    { c: PAL.grey, o: 0.6, d: `${frame}${inside}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.3, d: `${frame}${inside}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.18, d: inside },
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
  ],
  lines: [insideEdge, floor],
  fine: [zs, hatch(40, 280, 360, 284, 10, 6, 160, 5)],
  parts: [
    place(lion({ pose: 'lie', mood: 'sleep', headDrop: 10, tilt: -6 }), `translate(180 ${GROUND}) scale(1.45)`),
    place(androcles({ legs: 'curl', mood: 'sleep', arms: [ARMS.fwd, right(ARMS.fwd)] }), `translate(354 ${GROUND - 40}) rotate(-90) scale(-1.3 1.3)`),
  ],
});
