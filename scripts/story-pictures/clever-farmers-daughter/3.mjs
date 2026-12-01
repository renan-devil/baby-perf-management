import { PAL, hatch } from '../lib.mjs';
import { F_ARMS, K_ARMS, compose, farmer, king, place } from './characters.mjs';

// The Clever Farmer's Daughter, 3: the farmer sits sadly by the palace window all day, sighing "Oh,
// if only I had listened to my daughter!", and the king listens from the doorway.
const floor = 'M0 252L400 252';
const win = 'M24 186L24 74C24 34 112 34 112 74L112 186';
const winBars = 'M68 44L68 186M24 116L112 116';
const sill = 'M14 186L122 186L122 196L14 196Z';
const door = 'M262 252L262 92C262 40 388 40 388 92L388 252';
const doorFill = 'M262 252L262 92C262 40 388 40 388 92L388 252Z';
// the bench, in the farmer's frame: its seat shows on each side of him
const stool = 'M-56 -26L-38 -26M38 -26L56 -26M-52 -26L-52 0M52 -26L52 0';
const FT = 'translate(172 254) scale(1.2)';
const KT = 'translate(326 254) scale(1.02)';
// his sigh: little wavy puffs drifting up to the right of his mouth
const sigh = 'M130 128q-4 -5 -8 0t-8 0M136 114q-4 -5 -8 0t-8 0t-8 0M130 100q-4 -5 -8 0t-8 0';

export default compose({
  title: 'Oh, if only I had listened!',
  seed: 4103,
  washes: [
    { c: PAL.ochre, o: 0.22, d: 'M0 0L400 0L400 252L0 252Z' },
    { c: PAL.terracotta, o: 0.38, d: 'M0 252L400 252L400 300L0 300Z' },
    { c: PAL.sky, o: 0.6, d: 'M24 186L24 74C24 34 112 34 112 74L112 186Z' },
    { c: PAL.ochre, o: 0.55, d: sill },
    { c: PAL.slate, o: 0.3, d: doorFill },
  ],
  lines: [floor, win, sill, door],
  fine: [
    winBars,
    'M40 150q10 -8 20 0M76 76q10 -8 20 0',
    sigh,
    hatch(20, 276, 380, 276, 12, 8, 175, 3),
    'M120 252L114 300M250 252L248 300M330 252L336 300',
  ],
  parts: [
    place({ lines: [stool], washes: [{ c: PAL.terracotta, o: 0.6, d: 'M-56 -26L-38 -26L-38 -21L-56 -21ZM38 -26L56 -26L56 -21L38 -21ZM-54 -21L-50 -21L-50 0L-54 0ZM50 -21L54 -21L54 0L50 0Z' }] }, FT),
    place(farmer({ arms: F_ARMS.chin, legs: 'sit', mood: 'sigh', tilt: 10 }), FT),
    place(king({ arms: K_ARMS.ear, mood: 'happy' }), KT),
  ],
});
