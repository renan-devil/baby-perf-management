import { PAL, tufts } from '../lib.mjs';
import { clayPot, compose, ironPot, oval, place, ripples } from './characters.mjs';

// The Two Pots, 1 (cover): the big black Iron Pot and the little brown Clay Pot float side by side
// down a wide river, bobbing on gentle waves.
const IRON = 'translate(146 228) rotate(-4)';
const CLAY = 'translate(284 236) rotate(5) scale(1.35)';

const farBank = 'M0 128C60 122 120 130 190 124C260 118 330 126 400 120';
const nearBank = 'M0 286C40 280 80 284 110 292M300 294C340 282 370 280 400 284';

export default compose({
  title: 'The Iron Pot and the Clay Pot float side by side down the river',
  seed: 4411,
  washes: [
    { c: PAL.green, o: 0.5, d: `${farBank}L400 104C330 110 260 100 190 108C120 112 60 104 0 110Z` },
    { c: PAL.sky, o: 0.42, d: `${farBank}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.3, d: 'M0 180C100 170 300 176 400 168L400 196C300 204 100 198 0 206Z' },
    { c: PAL.slate, o: 0.25, d: oval(146, 232, 86, 9) + oval(284, 240, 58, 7) },
    { c: PAL.green, o: 0.55, d: `${nearBank}L400 300L300 300L300 294M110 292L110 300L0 300Z` },
    { c: PAL.sky, o: 0.2, d: 'M40 60C50 40 90 38 100 54C120 50 130 64 118 74C90 80 52 78 40 60Z' },
  ],
  lines: [farBank, nearBank],
  fine: [
    'M40 60C50 40 90 38 100 54C120 50 130 64 118 74',
    ripples([
      [20, 150, 26], [90, 142, 20], [250, 146, 24], [340, 140, 22], [380, 160, 18], [36, 190, 24], [330, 182, 26],
      [22, 240, 22], [350, 246, 26], [60, 264, 28], [190, 262, 30], [260, 274, 24], [380, 222, 18], [120, 166, 22],
    ]),
    tufts([[20, 284], [70, 282], [330, 288], [380, 282], [40, 124], [150, 126], [300, 122], [370, 120]], 9, 8),
    // reeds on the far bank
    'M226 122c-2 -14 -1 -24 2 -32M232 122c1 -12 4 -20 8 -26M220 122c-4 -10 -8 -16 -12 -20',
  ],
  parts: [place(ironPot({ mood: 'kind' }), IRON), place(clayPot({ mood: 'polite', look: -0.6 }), CLAY)],
});
