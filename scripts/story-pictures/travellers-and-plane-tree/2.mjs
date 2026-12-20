import { PAL, hatch, tufts } from '../lib.mjs';
import { RUSTLE, compose, oval, place, planeTree, short, tall } from './characters.mjs';

// The Travellers and the Plane Tree, 2: the two travellers rest in the cool shade under the plane tree.
// The short friend lies on his back and points up at the tree, grumbling that it is good for nothing
// (a little cross mark by his head); the tall friend sits against the trunk and looks up. The tree opens
// its eyes, gently surprised, and its leaves rustle.
const TREET = 'translate(196 266) scale(0.8)';
// the tall friend sits leaning back against the trunk, facing left (mirrored); his seat is at y = -62
const TALLT = 'translate(138 314) scale(-0.78 0.78) rotate(-8 0 -62)';
// the short friend lies on his back, head to the left (towards the tree), face up: a quarter turn
const SHORTT = 'translate(370 244) rotate(-90) scale(0.8)';

const ground = 'M0 262C80 258 180 262 260 260C320 258 370 259 400 260L400 300L0 300Z';
const groundLine = 'M0 262C30 261 50 260 70 260M360 259C376 259 390 260 400 260';
// the grumble: a little cross mark by his head
const cross = 'M246 208q5 1 6 -5M258 203q1 5 7 6M262 219q-5 -1 -6 5M250 223q-1 -5 -7 -5';

export default compose({
  title: 'Resting in the shade of the plane tree',
  seed: 4519,
  washes: [
    { c: PAL.green, o: 0.3, d: ground },
    { c: PAL.slate, o: 0.4, d: oval(210, 270, 176, 16) },
    { c: PAL.sky, o: 0.18, d: oval(210, 262, 160, 26) },
  ],
  lines: [groundLine, cross],
  fine: [
    hatch(20, 292, 380, 292, 9, 5, 160, 3),
    tufts([[16, 262], [62, 264], [380, 262]], 9, 5),
  ],
  parts: [
    place(planeTree({ face: 'surprised' }), TREET),
    place({ fine: [RUSTLE] }, TREET),
    place(tall({ mood: 'up', arms: 'rest', legs: 'sit' }), TALLT),
    place(short({ mood: 'cross', arms: 'point' }), SHORTT),
  ],
});
