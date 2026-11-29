import { PAL, tufts } from '../lib.mjs';
import { B_ARMS, P_ARMS, beauty, castle, compose, place, prince, roseBush, sparkles } from './characters.mjs';

// Beauty and the Beast, 10: happy ever after. The Beast has become a young prince with hair the
// colour of the Beast's fur, wearing the very same red coat. He and Beauty walk hand in hand through
// the rose garden, smiling at each other, and behind them on its hill the castle is all lit up, with
// sparkles twinkling round it.
const ground = 'M0 280C120 276 280 276 400 280';
const BT = 'translate(152 280) scale(1.12)';
const PT = 'translate(252 280) scale(1.08)';

export default compose({
  title: 'Happy Ever After',
  seed: 1310,
  washes: [
    { c: PAL.ochre, o: 0.22, d: 'M110 112C104 60 150 14 200 12C250 14 296 60 290 112Z' },
    { c: PAL.green, o: 0.35, d: 'M96 116C130 104 270 104 304 116C290 124 110 124 96 116Z' },
    { c: PAL.green, o: 0.4, d: 'M0 278C120 272 280 272 400 278L400 296C280 300 120 300 0 296Z' },
  ],
  lines: [ground],
  fine: [tufts([[110, 280], [300, 280], [200, 282]], 8, 4)],
  parts: [
    place(castle({ lit: true }), 'translate(200 112) scale(0.4)'),
    place(roseBush(96, 66, [[-28, -30], [0, -50], [26, -30, PAL.rose], [-6, -20], [30, -54]], 3), 'translate(50 280)'),
    place(roseBush(96, 70, [[-26, -36, PAL.rose], [4, -52], [28, -28], [-2, -20, PAL.rose], [-30, -58]], 8), 'translate(352 280)'),
    place(
      beauty({
        mood: 'happy',
        look: 1,
        arms: [B_ARMS.down[0], [[12, -80, 7], [24, -70, 6.5], [36, -62, 6.5], [44, -60, 6.5]]],
      }),
      BT,
    ),
    place(
      prince({
        mood: 'happy',
        look: -1,
        tilt: -6,
        arms: [[[-20, -100, 10], [-30, -86, 9.5], [-40, -74, 9.5], [-44, -70, 9.5]], P_ARMS.down[1]],
      }),
      PT,
    ),
    sparkles([
      [96, 40, 6],
      [304, 34, 7],
      [130, 96, 5],
      [276, 96, 5],
      [200, 2 + 6, 4],
      [60, 120, 4],
      [348, 126, 4],
      [170, 40, 4],
      [236, 46, 4],
    ]),
  ],
});
