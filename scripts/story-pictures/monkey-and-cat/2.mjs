import { PAL } from '../lib.mjs';
import { PAW, at, catReach, chestnut, compose, fire, hearth, monkey, monkeyHand, place } from './characters.mjs';

// The Monkey and the Cat, 2: flattered, Raton pokes his quickest paw into the fire and pulls out a
// chestnut ("Ouch!"), and every chestnut that rolls out goes flying straight to Bertrand, who sits
// behind him gobbling them up, cheeks stuffed full, already holding up the next one. Crunch! Munch!

const FLOOR = 244;
const floor = `M0 ${FLOOR}C90 ${FLOOR - 2} 200 ${FLOOR + 2} 280 ${FLOOR}C330 ${FLOOR - 1} 370 ${FLOOR + 1} 400 ${FLOOR}L400 300L0 300Z`;
const boards = 'M30 270l40 0M120 282l50 0M230 268l36 0M300 288l50 0M60 292l30 0M200 294l30 0';

const MT = `translate(72 ${FLOOR}) scale(1.25)`;
const CT = `translate(190 ${FLOOR}) scale(1.3)`;
const paw = at(PAW[0], PAW[1], CT);
// the chestnut the paw is pulling out, and the one before it, flying over the cat to the monkey
const pulled = chestnut(paw[0] + 4, paw[1] + 5, 1.8, 10);
const flying = chestnut(150, 92, 1.8, -40);
const trail = 'M268 214C256 160 240 110 210 92M200 86C186 82 172 84 162 88';
// what the monkey holds: one at his mouth, one held up ready
const [mx, my] = at(...monkeyHand('eat', 1), MT);
const [hx, hy] = at(...monkeyHand('eat', 0), MT);
const atMouth = chestnut(mx - 2, my - 9, 1.5, 0);
const heldUp = chestnut(hx, hy - 9, 1.6, -10);
// "Ouch!": little marks flying off the hot paw
const OUCH = `M${paw[0] - 16} ${paw[1] + 6}l-9 1M${paw[0] - 14} ${paw[1] + 13}l-8 6M${paw[0] - 6} ${paw[1] + 17}l-3 8`;
// empty shells at his feet
const shells = 'M120 252c3 -4 8 -4 10 0M134 258c2 -3 6 -4 9 -1M24 258c3 -3 7 -3 9 0';
const nutParts = [pulled, flying, atMouth, heldUp];

export default compose({
  title: 'Ouch! Crunch!',
  seed: 523,
  washes: [{ c: PAL.ochre, o: 0.3, d: floor }, { c: PAL.terracotta, o: 0.7, d: shells }],
  lines: [`M0 ${FLOOR}C90 ${FLOOR - 2} 200 ${FLOOR + 2} 280 ${FLOOR}C330 ${FLOOR - 1} 370 ${FLOOR + 1} 400 ${FLOOR}`],
  fine: [boards, trail, shells, OUCH],
  parts: [
    place(hearth(), `translate(328 ${FLOOR}) scale(1.05)`),
    place(fire({ nuts: [1, 2, 3], pop: false }), `translate(328 ${FLOOR}) scale(1.2)`),
    place(catReach({ mood: 'ouch' }), CT),
    place(monkey({ arms: 'eat', mood: 'munch', tail: 'short' }), MT),
    {
      lines: [],
      fine: nutParts.flatMap((p) => p.fine),
      washes: nutParts.flatMap((p) => p.washes),
      whites: [],
      fills: [],
      glints: nutParts.flatMap((p) => p.glints),
    },
  ],
});
