import { PAL, hatch } from '../lib.mjs';
import { compose, marie, place, prince } from './characters.mjs';

// The Nutcracker, 8: the Nutcracker has become a young prince, still with Marie's white ribbon round
// his chin. He bows low and holds out his hand; Marie curtseys in her nightdress and one slipper.
const floor = 'M0 262C100 259 200 263 300 260C340 259 380 261 400 260';
const sparkle = (x, y, s) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}M${x - s * 0.6} ${y - s * 0.6}L${x - s * 0.25} ${y - s * 0.25}M${x + s * 0.6} ${y + s * 0.6}L${x + s * 0.25} ${y + s * 0.25}`;

export default compose({
  title: 'The young prince bows to Marie',
  seed: 8108,
  washes: [{ c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` }],
  lines: [floor],
  fine: [
    sparkle(52, 70, 8),
    sparkle(206, 40, 6),
    sparkle(40, 170, 5),
    sparkle(356, 52, 7),
    sparkle(236, 120, 4),
    hatch(10, 284, 380, 286, 12, 7, 165, 4),
  ],
  parts: [
    place(
      prince({
        mood: 'shut',
        lean: 24,
        arms: [
          [[-15, -76, 8], [-10, -62, 7.5], [0, -56, 7]],
          [[15, -76, 8], [30, -66, 7.5], [46, -64, 7]],
        ],
      }),
      'translate(126 262) scale(1.75)',
    ),
    place(
      marie({
        mood: 'happy',
        tilt: -8,
        slippers: 'one',
        arms: [
          [[-13, -60, 7], [-22, -48, 6.5], [-25, -33, 6]],
          [[13, -60, 7], [22, -48, 6.5], [25, -33, 6]],
        ],
      }),
      'translate(296 262) scale(1.85)',
    ),
  ],
});
