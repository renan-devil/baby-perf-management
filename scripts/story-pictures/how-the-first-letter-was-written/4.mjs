import { PAL, hatch, tufts } from '../lib.mjs';
import { at, bark, compose, merge, place, sharkTooth, stranger, taffy } from './characters.mjs';

// How the First Letter Was Written, 4: Taffy kneels by the river and scratches a picture on a big
// flat piece of white birch bark with a shark's tooth, her tongue out; the Stranger sits and watches.
const ground = 'M0 232C80 228 170 234 260 231C320 229 370 232 400 230';
const bank = 'M0 262C90 258 200 266 300 262C350 260 380 262 400 261';
const river = 'M-20 262C90 258 200 266 300 262C350 260 380 262 420 261L420 300L-20 300Z';
const ripples = 'M40 280c10 -3 20 -3 28 0M150 286c10 -3 22 -3 30 0M280 280c10 -3 20 -3 28 0M350 292c8 -2 16 -2 22 0';

const S = 1.35;
const girl = taffy({ legs: 'kneel', lean: 26, eyes: 'down', mouth: 'tongue', arms: [[[-3, -27], [6, -14], [14, -6]], [[4, -27], [16, -16], [26, -10]]] });
const G = `translate(116 246) scale(${S})`;
const [tx, ty] = at(G, ...girl.hands[1]);

// the Stranger sits on the bank, facing Taffy, leaning in to see
const man = stranger({ legs: 'sit', lean: 10, headTilt: 12, mouth: 'oh', eyes: 'down', arms: [null, [[4, -52], [12, -34], [26, -30]]] });

// drawn small, then the whole scene is enlarged about the bottom middle
const scene = merge(
  {
    washes: [
      { c: PAL.green, o: 0.34, d: `${ground}L400 262C300 266 200 258 0 262Z` },
      { c: PAL.sky, o: 0.6, d: `${river}` },
    ],
    lines: [bank],
    fine: [ripples, hatch(20, 248, 70, 252, 3, 6, 160, 4), tufts([[20, 232], [244, 231], [384, 231]], 9, 7), 'M196 206l-4 -8M204 204l0 -9M212 206l4 -8'],
  },
  // the bark lies flat on the ground in front of her knees
  place(bark(64, 44), `translate(${tx + 18} ${ty + 12}) scale(1 0.42)`),
  place(girl, G),
  place(sharkTooth(1.9), `translate(${tx + 7} ${ty + 12}) rotate(-25)`),
  place(man, 'translate(300 248) scale(-1.25 1.25)'),
);

export default compose({
  title: 'Taffy scratches a picture on white birch bark with a shark’s tooth',
  seed: 714,
  parts: [place(scene, 'translate(192 300) scale(1.45) translate(-212 -290)')],
});
