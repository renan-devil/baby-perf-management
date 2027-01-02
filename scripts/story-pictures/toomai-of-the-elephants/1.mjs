import { PAL, tufts } from '../lib.mjs';
import { K_SEAT, T_ARMS, at, compose, kalaNag, moon, night, place, toomaiRide } from './characters.mjs';

// Toomai of the Elephants, 1 (cover): Little Toomai rides high on the neck of Kala Nag, the great grey
// elephant, under a big silver moon.
const G = 276; // the ground line
const KT = `translate(176 ${G}) scale(0.98)`;
const [sx, sy] = at(...K_SEAT, KT);
const ground = `M8 ${G}C100 ${G - 3} 220 ${G + 2} 392 ${G - 2}`;
const sky = 'M236 -4L404 -4L404 140C384 148 356 138 330 130C300 122 268 112 252 88C240 68 232 32 236 -4Z';

export default compose({
  title: 'Little Toomai and Kala Nag',
  seed: 4101,
  washes: [{ c: PAL.green, o: 0.42, d: `${ground}L392 300L8 300Z` }],
  lines: [ground],
  fine: [tufts([[24, G], [330, G - 1], [380, G - 1]], 9, 5)],
  parts: [
    night(sky, [[330, 58, 30]], [[276, 24, 3], [388, 110, 3], [300, 112, 2.5]]),
    moon(330, 58, 30),
    place(kalaNag({ trunk: 'swing', rider: true }), KT),
    place(toomaiRide({ arms: T_ARMS.wave, mood: 'happy', look: 1, lookY: -0.5 }), `translate(${sx} ${sy}) scale(0.98)`),
  ],
});
