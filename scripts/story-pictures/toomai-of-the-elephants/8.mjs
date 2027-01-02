import { PAL, tufts } from '../lib.mjs';
import { K_SEAT, T_ARMS, at, compose, kalaNag, moon, night, oval, place, stampMarks, swayMarks, toomaiRide, trumpet, trunkTip } from './characters.mjs';

// Toomai of the Elephants, 8: the elephants dance in the moonlit clearing, stamping and swaying with their
// trunks up, while Little Toomai watches from Kala Nag's neck.
const G = 272; // the ground line
const KT = `translate(322 ${G}) scale(-0.64 0.64)`;
const [sx, sy] = at(...K_SEAT, KT);
const ground = `M-4 ${G}C100 ${G - 3} 220 ${G + 2} 404 ${G - 2}`;
const sky = 'M-4 -4L190 -4C190 40 160 80 110 92C60 102 20 96 -4 86Z';

// the dancers: [x, feet y, scale, sway (deg)]
const D1 = `translate(128 256) rotate(-6) scale(0.46)`;
const D2 = `translate(58 186) rotate(5) scale(-0.28 0.28)`;
const [f1x, f1y] = at(70, -16, D1);
const [t1x, t1y] = at(...trunkTip('up'), D1);
const [f2x, f2y] = at(70, -16, D2);
const [t2x, t2y] = at(...trunkTip('up'), D2);
const [r1x, r1y] = at(-122, -110, D1);

export default compose({
  title: 'The elephants’ dance',
  seed: 4108,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${oval(124, 258, 62, 7)}${oval(58, 188, 34, 5)}` },
    { c: PAL.green, o: 0.34, d: `${ground}L404 304L-4 304Z` },
  ],
  lines: [ground],
  fine: [
    tufts([[20, G], [210, G + 1], [390, G - 1]], 8, 5),
    stampMarks(f1x, f1y + 8, 0.9),
    stampMarks(f2x, f2y + 6, 0.55),
    swayMarks(r1x - 12, r1y, -1, 1.1),
    trumpet(t1x, t1y, -70, 0.9),
    trumpet(t2x, t2y, -110, 0.6),
  ],
  parts: [
    night(sky, [[66, 44, 24]], [[160, 20, 3], [20, 84, 2.5], [130, 70, 2.5]]),
    moon(66, 44, 24),
    place(kalaNag({ trunk: 'up', stamp: true, simple: true }), D1),
    place(kalaNag({ trunk: 'up', stamp: true, simple: true }), D2),
    place(kalaNag({ trunk: 'down', rider: true, look: [1.4, 0] }), KT),
    place(toomaiRide({ arms: T_ARMS.ride, mood: 'wow', look: 1.5, lookY: -0.5 }), `translate(${sx} ${sy}) scale(-0.64 0.64)`),
  ],
});
