import { PAL, tufts } from '../lib.mjs';
import { CRAB_ARMS, abcBook, at, compose, crab, doorSign, handOf, place } from './characters.mjs';

// Doctor Know-All, 1 (cover): Crab stands proudly in his long black doctor's coat and tall hat,
// holding up his ABC book with the red cockerel on the front. Behind him, on his cottage door, hangs
// the sign he painted (I AM DOCTOR KNOW-ALL, in scribbles).
const FLOOR = 284;
const C = `translate(160 ${FLOOR}) scale(1.42)`;
const [bx, by] = at(...handOf(CRAB_ARMS.book, 0), C);

const door = 'M262 284L262 92C262 74 350 74 350 92L350 284';
const frame = 'M250 284L250 88C250 60 362 60 362 88L362 284';

export default compose({
  title: 'Crab stands proudly in his long black doctor’s coat and tall hat, holding up an ABC book with a red cockerel on the front',
  seed: 5101,
  washes: [
    { c: PAL.ochre, o: 0.22, d: `M222 284L222 50C280 40 360 40 398 52L398 284Z` },
    { c: PAL.terracotta, o: 0.65, d: `${door}Z` },
    { c: PAL.ochre, o: 0.35, d: `${door}Z` },
    { c: PAL.green, o: 0.3, d: `M0 ${FLOOR}C120 ${FLOOR - 4} 280 ${FLOOR - 2} 400 ${FLOOR}L400 300L0 300Z` },
  ],
  lines: [door, frame, `M10 ${FLOOR}C120 ${FLOOR - 4} 280 ${FLOOR - 2} 392 ${FLOOR}`],
  fine: [
    'M284 100L284 270M306 96L306 272M328 100L328 270',
    tufts([[30, FLOOR], [224, FLOOR], [378, FLOOR]], 9, 5),
  ],
  fills: `<path d="M336 188a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z"/>`,
  parts: [
    place(doorSign(), 'translate(306 150) scale(0.86)'),
    place(crab({ outfit: 'doctor', mood: 'proud', arms: CRAB_ARMS.book, tilt: -4 }), C),
    place(abcBook(), `translate(${bx - 2} ${by - 30}) rotate(-10) scale(1.55)`),
  ],
});
