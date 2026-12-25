import { PAL } from '../lib.mjs';
import { B_ARMS, E_ARMS, brother, compose, cutOut, elisa, note, place, star5, youngest } from './characters.mjs';

// The Wild Swans, 6: night on the tiny rock in the middle of the sea. The wind blows and the waves
// splash, but the brothers hold hands with their sister in a ring and sing her a song, under the
// moon and the stars, and she is not afraid.
const TOP = 236;
const S = 0.74;
const figures = [
  ['brother', `translate(86 ${TOP}) scale(${S})`, brother(2, { mood: 'smile', arms: B_ARMS.hands })],
  ['brother', `translate(144 ${TOP}) scale(${S})`, brother(0, { mood: 'happy', look: 1, arms: B_ARMS.hands })],
  ['elisa', `translate(200 ${TOP + 1}) scale(${S})`, elisa({ mood: 'happy', arms: E_ARMS.hands })],
  ['youngest', `translate(256 ${TOP}) scale(${S})`, youngest({ mood: 'happy', look: -1, arms: B_ARMS.hands })],
  ['brother', `translate(314 ${TOP}) scale(${S})`, brother(1, { mood: 'smile', arms: B_ARMS.hands })],
];
const holes = (y1, y2) => figures.map(([who, t]) => cutOut(who, t, y1, y2)).join('');

const sky = 'M0 0L400 0L400 300L0 300Z';
const moon = 'M346 30C326 34 318 60 332 76C344 90 366 88 376 76C362 80 346 72 342 58C338 46 340 36 346 30Z';
const stars = [[40, 40, 6], [110, 24, 4], [176, 52, 5], [250, 22, 4], [300, 64, 3.5], [70, 96, 3.5], [390, 120, 4], [20, 150, 3]];
const starD = stars.map(([x, y, r]) => star5(x, y, r)).join('');
const rock = `M36 ${TOP + 34}C40 ${TOP + 16} 52 ${TOP + 2} 70 ${TOP - 2}C110 ${TOP - 6} 160 ${TOP - 2} 200 ${TOP - 4}C250 ${TOP - 6} 300 ${TOP - 4} 334 ${TOP}C350 ${TOP + 6} 360 ${TOP + 20} 366 ${TOP + 34}`;
const rockFill = `${rock}Z`;
const cracks = `M90 ${TOP + 10}l-10 16M150 ${TOP + 14}l6 14M250 ${TOP + 12}l-6 18M318 ${TOP + 10}l10 14`;
const SEA = TOP + 26;
const sea = `M0 ${SEA}L400 ${SEA}L400 300L0 300Z`;
const waves = 'M4 276q12 -10 24 0M372 276q12 -10 24 0M20 282q12 -10 24 0q12 -10 24 0q12 -10 24 0M240 286q12 -10 24 0q12 -10 24 0q12 -10 24 0M150 290q10 -8 20 0';
const splashes = 'M34 258q-4 -10 -10 -14M40 256q0 -12 4 -18M368 258q4 -10 10 -14M362 256q0 -12 -4 -18';
const wind = 'M12 140q20 -6 40 0q10 4 20 0M318 136q16 -6 32 0M24 100q16 -5 32 0';
const notes = [note(150, 112, 1.1), note(206, 88, 1.2), note(262, 110, 1.05)];

export default compose({
  title: 'Night on the tiny rock: the brothers hold hands around Elisa',
  seed: 7106,
  washes: [
    { c: PAL.slate, o: 0.75, d: sky + holes(0, TOP) + moon + starD, rule: 'evenodd' },
    { c: PAL.sky, o: 0.35, d: sky + holes(0, TOP) + moon + starD, rule: 'evenodd' },
    { c: PAL.ochre, o: 1, d: moon },
    { c: PAL.ochre, o: 1, d: starD },
        { c: PAL.slate, o: 0.5, d: sea },
    { c: PAL.grey, o: 0.9, d: rockFill },
    { c: PAL.slate, o: 0.3, d: rockFill },
  ],
  whites: 'M22 262q6 -6 14 -2q6 -6 12 0ZM356 262q6 -6 14 -2q6 -6 12 0Z',
  lines: [rock, moon, `M0 ${SEA}L36 ${SEA}M366 ${SEA}L400 ${SEA}`],
  fine: [starD, waves, splashes, wind, cracks, ...notes.flatMap((n) => n.fine)],
  fills: notes.map((n) => n.fills.map((d) => `<path d="${d}"/>`).join('')).join(''),
  parts: figures.map(([, t, ch]) => place(ch, t)),
});
