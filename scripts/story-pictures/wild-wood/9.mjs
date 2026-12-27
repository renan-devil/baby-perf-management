import { PAL, hatch } from '../lib.mjs';
import { BADGER_ARMS, at, badger, candle, compose, door, flakeField, glow, lantern, merge, mole, moleScarf, place, rat } from './characters.mjs';

// The Wild Wood, 9: in the snowy bank, the little green door with its bell-pull and brass plate
// has opened, and there stands Badger, big and grey in his long dressing gown and old slippers,
// holding up a candle, just woken up (shuffle, shuffle, clunk). Warm light spills out over the snow
// towards the Rat, with his lantern, and the Mole, who look up at him hopefully.
const DT = 'translate(270 264) scale(2)';
const BT = 'translate(270 262) scale(1.12)';
const RT = 'translate(126 270) scale(1.12)';
const MT = 'translate(58 274) scale(1.12)';

const ratty = merge(rat({ mood: 'happy', look: 1 }), place(lantern(), 'translate(21 -33) scale(0.85)'));
const [cx, cy] = at(30, -96, BT);

// the snowy bank, with the night sky above it, and the light from the door on the snow
const bankTop = 'M-10 112C40 92 110 70 190 62C260 56 340 66 410 84';
const sky = `M-10 -10L410 -10L410 84C340 66 260 56 190 62C110 70 40 92 -10 112Z`;
const ground = 'M0 264C60 262 130 266 180 263M360 263C380 262 395 264 400 263';
const spill = 'M214 264L326 264L370 304L170 304Z';

export default compose({
  title: 'Badger opens the door',
  seed: 9409,
  washes: [
    { c: PAL.slate, o: 0.7, d: sky },
    { c: PAL.grey, o: 0.25, d: sky },
    { c: PAL.sky, o: 0.28, d: 'M-10 112C40 92 110 70 190 62C260 56 340 66 410 84L410 310L-10 310Z' },
    { c: PAL.ochre, o: 0.4, d: spill },
    ...glow(cx, cy, 110, 0.28),
  ],
  lines: [bankTop],
  fine: [ground, 'M30 160q20 -6 40 0M360 140q16 -5 32 0M20 220q14 -4 28 0', hatch(20, 294, 380, 296, 6, 5, 168, 99)],
  parts: [
    place(door({ open: true }), DT),
    place(merge(badger({ mood: 'sleepy', arms: BADGER_ARMS.candle }), place(candle(), 'translate(30 -72) scale(1.2)')), BT),
    place(ratty, RT),
    place(merge(mole({ mood: 'happy', look: 1 }), moleScarf()), MT),
    flakeField(0, 4, 400, 56, 14, 91),
  ],
});
