import { PAL, hatch, transformPath } from '../lib.mjs';
import { PILLOW as PILLOW_D, compose, mouse, pillow, place } from './characters.mjs';

// The Tale of Two Bad Mice, 3: across the nursery floor, Hunca Munca pulls Lucinda's big white
// pillow towards the mouse hole, walking backwards, while Tom Thumb pushes hard from behind.
// Puff, pant, push!
const HUNCA = 'translate(94 272) rotate(-12) scale(1.25)';
const TOM = 'translate(334 272) rotate(-16) scale(-1.25 1.25)';
const PILLOW = 'translate(212 212) rotate(-3) scale(1.35)';
// the pillow is cut out of the floor and wall washes, so it stays white
const pillowHole = transformPath(PILLOW_D, PILLOW);

// the wall, its skirting board with the mouse hole on the left, and the floorboards
const skirting = 'M0 110L400 110L400 150L0 150Z';
const holeD = 'M4 150L4 100C4 76 18 62 42 62C66 62 80 76 80 100L80 150Z';
const holeRim = 'M4 150L4 100C4 76 18 62 42 62C66 62 80 76 80 100L80 150';
const skirtingLines = 'M80 110L400 110M80 116L400 116M80 150L400 150';
const floor = 'M0 150L400 150L400 300L0 300Z';
const boards = 'M0 176L30 176M372 176L400 176M0 210L24 210M380 210L400 210M0 292L400 292';
// the mice's effort: a puff of breath by Tom Thumb's nose, pushing lines, and the pillow sliding
const puffs = 'M262 150c-5 -4 -2 -10 4 -8c2 -5 9 -4 9 1c5 0 6 7 1 8c-3 3 -9 3 -10 -1ZM250 140c-3 -3 -1 -7 3 -5c2 -3 6 -2 5 1c3 1 2 5 -1 5c-2 2 -6 1 -7 -1Z';
const effort = 'M376 176l14 -4M378 192l16 0M30 186l-14 -4M28 200l-16 0';
const slide = 'M300 262l30 0M290 270l24 0';
const shadow = 'M110 272C170 264 260 264 320 274C260 284 170 284 110 272Z';

export default compose({
  title: 'Puff, pant, push!',
  seed: 73,
  washes: [
    { c: PAL.rose, o: 0.18, d: 'M0 0L400 0L400 110L0 110Z' },
    { c: PAL.grey, o: 0.3, d: skirting },
    { c: PAL.ochre, o: 0.3, d: floor + pillowHole, rule: 'evenodd' },
    { c: PAL.slate, o: 0.6, d: holeD },
    { c: PAL.grey, o: 0.3, d: shadow },
  ],
  lines: [holeRim, skirtingLines],
  fine: [boards, puffs, effort, slide, hatch(96, 130, 390, 130, 7, 8, 90, 3)],
  parts: [
    place(pillow(), PILLOW),
    place(mouse({ who: 'hunca', arms: 'pull', mood: 'strain' }), HUNCA),
    place(mouse({ who: 'tom', arms: 'push', mood: 'strain' }), TOM),
  ],
});
