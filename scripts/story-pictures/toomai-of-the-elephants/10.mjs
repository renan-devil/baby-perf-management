import { PAL, tufts } from '../lib.mjs';
import { T_ARMS, at, campfire, compose, kalaNag, lantern, oval, place, toomai, trumpet, trunkTip } from './characters.mjs';

// Toomai of the Elephants, 10: at the evening feast, the elephants of the camp lift their trunks and
// trumpet for Little Toomai, who stands proudly beside Kala Nag, under a string of glowing lanterns.
const G = 274; // the ground line
const KT = `translate(270 ${G}) scale(-0.72 0.72)`;
const ET = 'translate(52 222) scale(0.3)';
const FT = 'translate(372 178) scale(-0.2 0.2)';
const ground = `M-4 ${G}C100 ${G - 3} 220 ${G + 2} 404 ${G - 2}`;
const [kx, ky] = at(...trunkTip('up'), KT);
const [ex, ey] = at(...trunkTip('up'), ET);
const [fx, fy] = at(...trunkTip('up'), FT);
// a string of lanterns across the top
const string = 'M-4 24C80 46 160 52 230 46C300 40 360 30 404 20';
const LANTERNS = [[70, 40], [250, 44], [350, 33]];

export default compose({
  title: 'Little Toomai of the Elephants',
  seed: 4110,
  washes: [
    { c: PAL.ochre, o: 0.35, d: `${oval(54, 223, 36, 4)}${oval(372, 179, 24, 3)}` },
    { c: PAL.ochre, o: 0.3, d: `${ground}L404 304L-4 304Z` },
    { c: PAL.green, o: 0.26, d: `${ground}L404 304L-4 304Z` },
  ],
  lines: [ground, string],
  fine: [tufts([[160, G + 1], [390, G - 1]], 8, 5), trumpet(kx, ky, -120, 1.1), trumpet(ex, ey, -60, 0.7), trumpet(fx, fy, -120, 0.55)],
  parts: [
    ...LANTERNS.map(([x, y]) => place(lantern(), `translate(${x} ${y}) scale(0.8)`)),
    place(kalaNag({ trunk: 'up', simple: true }), ET),
    place(kalaNag({ trunk: 'up', simple: true }), FT),
    place(kalaNag({ trunk: 'up', look: [1.6, 0.6] }), KT),
    place(toomai({ arms: T_ARMS.proud, mood: 'proud', tilt: -4 }), `translate(146 ${G + 10}) scale(0.82)`),
    place(campfire(), `translate(34 ${G + 14}) scale(0.5)`),
  ],
});
