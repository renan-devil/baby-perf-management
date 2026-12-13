import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, place, sack, youngest } from './characters.mjs';

// 7: the youngest son, now a woodturner, strides along the road with the sack over his shoulder and
// the wooden stick peeking out of it, on his way to the very same inn (far away on the hill).
const road = 'M150 300C170 270 220 240 270 214C300 198 330 186 352 178M300 300C290 270 300 244 320 222C334 206 350 194 364 184';
const hill = 'M0 196C80 186 160 176 240 178C300 180 350 170 400 160';
// the little inn on the hill, with its hanging sign
const inn = 'M336 164L336 132L372 132L372 162M330 134L354 114L378 134M346 162L346 148L354 148L354 162M362 142L368 142L368 148L362 148ZM372 140L384 140M380 140L380 146M377 146L384 146L384 152L377 152Z';
const YT = 'translate(110 270) scale(1.25)';

export default compose({
  title: 'The youngest son sets off with the sack',
  seed: 407,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 196C80 186 160 176 240 178C300 180 350 170 400 160L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.4, d: 'M150 300C170 270 220 240 270 214C300 198 330 186 352 178L364 184C350 194 334 206 320 222C300 244 290 270 300 300Z' },
    { c: PAL.ochre, o: 0.45, d: 'M336 162L336 132L372 132L372 162Z' },
    { c: PAL.red, o: 0.7, d: 'M330 134L354 114L378 134Z' },
  ],
  lines: [hill, road],
  fine: [
    inn,
    hatch(20, 230, 120, 226, 6, 8, 160, 4),
    hatch(240, 260, 290, 250, 3, 7, 160, 6),
    tufts([[24, 290], [190, 214], [214, 290], [380, 270], [60, 204]], 10, 5),
    'M250 40q8 -5 16 0q8 -5 16 0',
  ],
  parts: [
    place(sack({ tilt: 62 }), `${YT} translate(58 -86) rotate(-34) scale(0.9)`),
    place(
      youngest({
        mood: 'happy',
        look: 1,
        legs: 'walk',
        arms: [
          [[-18, -106, 10], [-28, -90, 9], [-36, -74, 9]],
          [[18, -106, 10], [30, -116, 9], [30, -130, 9]],
        ],
      }),
      YT,
    ),
  ],
});
