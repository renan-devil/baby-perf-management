import { PAL, tufts } from '../lib.mjs';
import { D_MOUTH, at, compose, dog, place, sheep, sheepskin, wolf } from './characters.mjs';

// The Wolf in Sheep's Clothing, 2: Patch the sheepdog has grabbed the woolly hood in his teeth and
// pulled: off comes the sheepskin, flapping in the air, and the surprised Wolf (the same wolf, ears
// flat, eye wide) runs away towards the trees, while two of the sheep laugh.
const WOLF = 'translate(142 246) scale(-0.92 0.92)';
const DOG = 'translate(338 270) scale(1.05)';
const [mx, my] = at(...D_MOUTH, DOG);
const SKIN = `translate(${mx + 6} ${my - 2}) rotate(-58) scale(-0.92 0.92)`;
const SHEEP_A = 'translate(300 120) scale(-1.05 1.05)';
const SHEEP_B = 'translate(368 114) scale(-0.95 0.95)';

const fir = (x, y, w, h) =>
  `M${x} ${y - h}L${x - w * 0.35} ${y - h * 0.62}L${x - w * 0.18} ${y - h * 0.64}L${x - w * 0.5} ${y - h * 0.28}L${x - w * 0.28} ${y - h * 0.3}L${x - w * 0.6} ${y}L${x + w * 0.6} ${y}L${x + w * 0.28} ${y - h * 0.3}L${x + w * 0.5} ${y - h * 0.28}L${x + w * 0.18} ${y - h * 0.64}L${x + w * 0.35} ${y - h * 0.62}Z`;
const firs = fir(18, 232, 32, 140) + fir(44, 238, 20, 52);
const trunks = 'M18 232L18 240M44 238L44 243';

const field = 'M0 238C80 232 160 236 240 234C300 232 360 236 400 232';
const fieldWash = 'M0 238C80 232 160 236 240 234C300 232 360 236 400 232L400 300L0 300Z';
// the sheep's little hillock, further back
const hill = 'M262 122C290 112 340 106 398 114';
const hillWash = 'M262 122C290 112 340 106 398 114L398 134C350 128 300 130 262 132Z';

// the wolf's fright (lines around his head), his speed and the dust he kicks up
const [hx, hy] = at(56, -122, WOLF);
const fright = `M${hx - 14} ${hy + 6}l-7 -7M${hx} ${hy}l0 -10M${hx + 14} ${hy + 6}l7 -7`;
const speed = 'M196 196l26 0M204 208l22 0M192 220l18 0';
const dust = 'M206 238C200 230 210 224 216 230C220 222 232 226 230 234M236 240C232 234 240 230 244 236';
// the sheep shaking with laughter
const laugh = 'M270 86q-4 4 0 8M264 80q-7 8 0 16M392 70q-4 4 0 8';

export default compose({
  title: 'Off comes the sheepskin',
  seed: 313,
  washes: [
    { c: PAL.green, o: 0.45, d: fieldWash },
    { c: PAL.green, o: 0.35, d: hillWash },
    { c: PAL.green, o: 0.55, d: firs },
    { c: PAL.slate, o: 0.4, d: firs },
  ],
  lines: [field, hill, firs],
  fine: [trunks, fright, speed, dust, laugh, tufts([[110, 290], [200, 284], [300, 292], [380, 284], [26, 286]], 9, 17)],
  parts: [
    place(sheep({ mood: 'laugh' }), SHEEP_A),
    place(sheep({ mood: 'laugh' }), SHEEP_B),
    place(wolf({ fleece: false, pose: 'run', mood: 'scared', tail: -14 }), WOLF),
    place(dog(), DOG),
    place(sheepskin(), SKIN),
  ],
});
