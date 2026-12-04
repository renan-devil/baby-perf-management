import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, place, stranger, taffy, tree } from './characters.mjs';

// How the First Letter Was Written, 3: a Stranger-man with feathers in his hair and a bag on his back
// comes out of the trees and bows very politely to Taffy, who says good morning.
const ground = 'M0 246C80 242 160 248 240 245C310 243 360 247 400 245';

const S = 1.25; // everyone's size in this picture
const girl = taffy({ mouth: 'smile', arms: [[[-4, -27], [-10, -16], [-14, -8]], [[5, -27], [20, -28], [30, -42]]] });
// the Stranger bows from the hips, one hand on his chest, the other held out low
const man = stranger({ lean: 34, headTilt: 8, mouth: 'smile', eyes: 'shut', arms: [[[-4, -52], [-2, -34], [8, -24]], [[4, -52], [18, -38], [34, -36]]] });

export default compose({
  title: 'A Stranger-man with feathers in his hair bows politely to Taffy',
  seed: 713,
  washes: [{ c: PAL.green, o: 0.34, d: 'M0 242C80 238 160 244 240 241C310 239 360 243 400 241L400 300L0 300Z' }],
  lines: [ground],
  fine: [hatch(14, 266, 386, 270, 12, 7, 165, 4), tufts([[30, 246], [196, 246], [232, 245], [372, 246]], 9, 7)],
  parts: [
    place(tree(140, 20, 7), 'translate(326 246)'),
    place(tree(76, 12, 8), 'translate(364 246)'),
    place(girl, `translate(120 246) scale(${S})`),
    place(man, `translate(278 246) scale(${-S} ${S})`),
  ],
});
