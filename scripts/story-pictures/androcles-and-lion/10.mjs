import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { ARMS, androcles, compose, dot, limb, lion, place, right } from './characters.mjs';

// Androcles and the Lion, 10: both are set free. Androcles and the Lion walk away together along a
// winding road towards the green hills, the Lion looking round at his friend.
const GROUND = 262;
// the winding road, wide near us and thin far away in the hills (inked only where nobody stands)
const ROAD = [[30, 330, 170], [170, 266, 110], [300, 222, 56], [336, 182, 30], [284, 150, 18], [318, 122, 10], [350, 104, 6]];
const road = `${limb(ROAD)}Z`;
const roadFar = limb(ROAD.slice(3));
// the hills
const hillA = 'M150 140C190 100 250 92 300 110C330 80 380 76 400 84';
const hillB = 'M0 170C40 150 100 148 150 140';
// the green fields stop short of the two friends, so they keep their own colours
const land = 'M0 170C40 150 100 148 150 140C190 100 250 92 300 110C330 80 380 76 400 84L400 300L334 300C312 240 322 190 300 166C262 136 200 140 150 146C100 150 40 156 0 172Z';
const meadow = 'M0 300L0 236C20 250 30 280 40 300Z';
const far = 'M210 108C240 76 280 70 310 92C330 70 370 64 400 70';
const tree = (x, y, s) => ({ trunk: `M${x} ${y}L${x} ${y - 10 * s}`, top: dot(x, y - 16 * s, 7 * s) });
const trees = [tree(250, 100, 1), tree(372, 82, 0.9), tree(120, 152, 1.1)];

const LS = 0.78;
const LX = 214;
const AS = 0.86;
const AX = 92;

export default compose({
  title: 'Walking home together',
  seed: 4010,
  washes: [
    { c: PAL.green, o: 0.35, d: `${far}L400 84C380 76 330 80 300 110C270 99 240 98 210 108Z` },
    { c: PAL.green, o: 0.45, d: land },
    { c: PAL.green, o: 0.35, d: meadow },
    { c: PAL.ochre, o: 0.55, d: road },
    { c: PAL.green, o: 0.75, d: trees.map((t) => t.top).join('') },
    { c: PAL.ochre, o: 0.8, d: dot(56, 54, 18) },
  ],
  lines: [hillA, hillB, roadFar, ...trees.map((t) => t.top)],
  fine: [far, ...trees.map((t) => t.trunk), dot(56, 54, 18), rays(56, 54, 24, 34, 10, 2), hatch(60, 290, 260, 280, 8, 6, 160, 4), tufts([[20, 230], [370, 250], [300, 290], [60, 196]], 9, 5)],
  parts: [
    place(lion({ pose: 'walk', tail: 'up', look: [-2, 0] }), `translate(${LX} ${GROUND}) scale(${LS})`),
    place(androcles({ legs: 'walk', mood: 'happy', look: 1.5, arms: [ARMS.swing, right(ARMS.fwd)] }), `translate(${AX} ${GROUND + 6}) scale(${AS})`),
  ],
});
