import { PAL, hatch } from '../lib.mjs';
import { compose, dollsHouse, mouse, place } from './characters.mjs';

// The Tale of Two Bad Mice, 1 (cover): in the corner of the nursery, Tom Thumb and Hunca Munca peep
// out of their mouse hole in the skirting board at the beautiful red-brick dolls' house.
const HOUSE = 'translate(300 262) scale(0.88)';
const TOM = 'translate(132 262) scale(1)';
const HUNCA = 'translate(74 248) scale(0.94)';

// the wall, its skirting board with the mouse hole, and the floorboards
const skirting = 'M0 182L216 182L216 222L130 222L130 166C130 138 112 122 80 122C48 122 30 138 30 166L30 222L0 222Z';
const skirtingTop = 'M0 182L30 182M0 188L30 188M130 182L132 182M174 182L216 182M130 188L132 188M174 188L216 188M216 182L216 222';
const holeD = 'M30 222L30 166C30 138 48 122 80 122C112 122 130 138 130 166L130 222Z';
const holeRim = 'M30 222L30 166C30 138 48 122 80 122C112 122 130 138 130 166L130 222';
const floor = 'M0 222L400 222L400 300L0 300Z';
const boards = 'M0 242L190 242M0 266L200 266M0 288L400 288';

export default compose({
  title: 'The Tale of Two Bad Mice',
  seed: 71,
  washes: [
    { c: PAL.rose, o: 0.18, d: 'M0 0L400 0L400 222L0 222Z' },
    { c: PAL.grey, o: 0.3, d: skirting },
    { c: PAL.ochre, o: 0.3, d: floor },
    { c: PAL.slate, o: 0.55, d: holeD },
  ],
  lines: [skirtingTop, 'M0 222L30 222M176 222L216 222', holeRim],
  fine: [boards, hatch(6, 202, 26, 202, 2, 8, 90, 3), hatch(164, 202, 210, 202, 3, 8, 90, 4)],
  parts: [place(mouse({ who: 'hunca', mood: 'wow', tail: false }), HUNCA), place(mouse({ who: 'tom', mood: 'wow', tail: false }), TOM), place(dollsHouse(), HOUSE)],
});
