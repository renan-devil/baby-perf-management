import { PAL } from '../lib.mjs';
import { cat, compose, fire, hearth, monkey, place } from './characters.mjs';

// The Monkey and the Cat, 1 (cover): one cold evening in the old farmhouse kitchen, Bertrand the
// cheeky monkey and Raton the fluffy cat sit side by side by the fire, sniffing the chestnuts that
// roast and pop in the embers. The monkey rubs his hands; both stare greedily at the chestnuts.

const FLOOR = 244;
const floor = `M0 ${FLOOR}C90 ${FLOOR - 2} 200 ${FLOOR + 2} 280 ${FLOOR}C330 ${FLOOR - 1} 370 ${FLOOR + 1} 400 ${FLOOR}L400 300L0 300Z`;
const boards = 'M30 270l40 0M120 282l50 0M230 268l36 0M300 288l50 0M60 292l30 0M200 294l30 0';

export default compose({
  title: 'Chestnuts in the fire',
  seed: 517,
  washes: [{ c: PAL.ochre, o: 0.3, d: floor }],
  lines: [`M0 ${FLOOR}C90 ${FLOOR - 2} 200 ${FLOOR + 2} 280 ${FLOOR}C330 ${FLOOR - 1} 370 ${FLOOR + 1} 400 ${FLOOR}`],
  fine: [boards],
  parts: [
    place(monkey({ arms: 'rub', mood: 'grin' }), `translate(100 ${FLOOR}) scale(1.45)`),
    place(cat({ mood: 'look' }), `translate(204 ${FLOOR}) scale(1.45)`),
    place(hearth(), `translate(328 ${FLOOR}) scale(1.05)`),
    place(fire(), `translate(328 ${FLOOR}) scale(1.2)`),
  ],
});
