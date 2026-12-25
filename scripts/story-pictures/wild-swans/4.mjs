import { PAL, hatch } from '../lib.mjs';
import { B_ARMS, E_ARMS, brother, brokenLine, compose, cutOut, elisa, feather, place, youngest } from './characters.mjs';

// The Wild Swans, 4: on the beach, just as the sun goes down, the swan feathers fall away and there
// stand Elisa's brothers. She hugs the two beside her; the others cheer, and white feathers float
// down all around them.
const HORIZON = 118;
const SHORE = 184;
const figures = [
  ['brother', 'translate(56 276) scale(0.92)', brother(3, { mood: 'laugh', arms: B_ARMS.cheer })],
  ['brother', 'translate(142 274)', brother(0, { mood: 'smile', arms: B_ARMS.hugR })],
  ['elisa', 'translate(200 276) scale(1.1)', elisa({ mood: 'laugh', arms: E_ARMS.hug })],
  ['youngest', 'translate(260 274)', youngest({ mood: 'smile', arms: B_ARMS.hugL })],
  ['brother', 'translate(344 276) scale(0.92)', brother(1, { mood: 'laugh', arms: B_ARMS.wave })],
];
const holes = (y1, y2) => figures.map(([who, t]) => cutOut(who, t, y1, y2)).join('');
const gaps = () => figures.map(([, t]) => {
  const x = Number(t.match(/translate\(([\d.]+)/)[1]);
  return [x - 32, x + 32];
});
const sun = `M262 ${HORIZON}C262 82 330 82 330 ${HORIZON}Z`;
const sea = `M0 ${HORIZON}L400 ${HORIZON}L400 ${SHORE}L0 ${SHORE}Z`;
const sand = `M0 ${SHORE}L400 ${SHORE}L400 300L0 300Z`;
const feathers = [
  [28, 50, 30], [104, 30, -20], [180, 64, 40], [226, 22, -30], [372, 44, -40], [140, 96, 60], [60, 100, -50],
  [20, 250, 80], [384, 252, -70],
].map(([x, y, r]) => feather(x, y, r, 1.1));

export default compose({
  title: 'The swans become princes, and Elisa hugs her brothers',
  seed: 7104,
  washes: [
    { c: PAL.ochre, o: 0.25, d: `M0 0L400 0L400 ${HORIZON}L0 ${HORIZON}Z` },
    { c: PAL.rose, o: 0.4, d: `M0 ${HORIZON}C60 70 340 70 400 ${HORIZON}Z` },
    { c: PAL.ochre, o: 0.95, d: sun },
    { c: PAL.red, o: 0.4, d: sun },
    { c: PAL.sky, o: 0.55, d: sea + holes(HORIZON, SHORE), rule: 'evenodd' },
    { c: PAL.rose, o: 0.2, d: sea + holes(HORIZON, SHORE), rule: 'evenodd' },
    { c: PAL.ochre, o: 0.32, d: sand + holes(SHORE, 300), rule: 'evenodd' },
  ],
  lines: [`M0 ${HORIZON}L400 ${HORIZON}`],
  fine: [brokenLine(SHORE, gaps()), 'M8 150q8 -4 16 0M378 140q8 -4 16 0', hatch(10, 288, 390, 288, 10, 6, 172, 8)],
  parts: [...feathers, ...figures.map(([, t, ch]) => place(ch, t))],
});
