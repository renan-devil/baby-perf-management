import { PAL } from '../lib.mjs';
import { beauty, compose, fatherHead, oval, place, sparkles } from './characters.mjs';

// Beauty and the Beast, 7: the magic mirror. In her room Beauty looks into a tall golden mirror, a
// hand to her heart. In the glass, instead of herself, she sees her father far away at home, lying
// ill in bed in his nightcap, his eyes shut and a tear on his cheek.
const floor = 'M20 278C140 274 280 274 380 278';
const M = 'translate(276 128)';
// the frame, the glass and the stand (centre of the glass at 0,0)
const frame = oval(0, 0, 66, 88);
const glass = oval(0, 0, 54, 76);
const crest = 'M-14 -86C-12 -100 -4 -104 0 -112C4 -104 12 -100 14 -86';
const stand = 'M-30 80L-46 150M30 80L46 150M-52 150L-40 150M40 150L52 150';
// inside the glass: the father tucked up in bed, his head on the pillow, between two bedposts
const posts = 'M-44 40L-44 -26M44 40L44 -26M-44 -6L-28 -6M28 -6L44 -6';
const knobs = `${oval(-44, -30, 4, 4)}${oval(44, -30, 4, 4)}`;
const pillow = 'M-26 -8C-38 -10 -42 -2 -40 4L-28 4M26 -8C38 -10 42 -2 40 4L28 4';
const blanket = 'M-46 6C-20 2 20 2 46 6L46 36C20 40 -20 40 -46 36Z';
const stripes = 'M-30 4L-30 38M-14 3L-14 39M2 3L2 39M18 3L18 39M34 4L34 38';
export default compose({
  title: 'The Magic Mirror',
  seed: 1307,
  washes: [
    { c: PAL.grey, o: 0.28, d: 'M30 276C140 268 280 268 370 276C366 286 280 290 200 290C140 290 34 286 30 276Z' },
    { c: PAL.ochre, o: 1, d: `${frame}${glass}`, rule: 'evenodd', t: M },
    { c: PAL.ochre, o: 1, d: `${crest}Z`, t: M },
    { c: PAL.sky, o: 0.35, d: glass, t: M },
    { c: PAL.terracotta, o: 0.8, d: knobs, t: M },
    { c: PAL.rose, o: 0.85, d: blanket, t: M },
    { c: PAL.red, o: 0.4, d: blanket, t: M },
  ],
  parts: [
    place({ lines: [frame, crest, stand], fine: [glass, 'M-26 -60q8 -8 18 -10M-36 -40q2 -6 6 -10', 'M-20 -86q-6 -6 -14 -4M20 -86q6 -6 14 -4'], washes: [{ c: PAL.terracotta, o: 0.7, d: 'M-30 80L-46 150L-40 150L-26 80ZM30 80L46 150L40 150L26 80Z' }] }, M),
    place({ lines: [floor] }, ''),
    place({ lines: [posts, blanket], fine: [knobs, pillow, stripes] }, M),
    place(fatherHead({ mood: 'sad', hat: 'night' }), `${M} translate(-2 -28) rotate(-8) scale(1.2)`),
    place(
      beauty({
        mood: 'worried',
        look: 1,
        arms: [
          [[-12, -80, 7], [-20, -68, 6.5], [-10, -64, 6.5], [-4, -68, 6.5]],
          [[12, -80, 7], [26, -78, 6.5], [38, -76, 6.5], [44, -77, 6.5]],
        ],
      }),
      'translate(116 278) scale(1.6)',
    ),
    sparkles([
      [192, 60, 5],
      [360, 50, 6],
      [356, 200, 4],
      [200, 190, 4],
    ]),
  ],
});
