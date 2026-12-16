import { PAL, hatch, tufts } from '../lib.mjs';
import { ARMS, androcles, compose, dot, place, right } from './characters.mjs';

// Androcles and the Lion, 2: Androcles has run away. He runs through the dark countryside at night,
// under a big round moon, looking back over his shoulder to see if anyone is coming.
const GROUND = 262;
const groundLine = `M0 ${GROUND}C100 ${GROUND - 3} 200 ${GROUND + 2} 300 ${GROUND - 1}C350 ${GROUND - 2} 380 ${GROUND} 400 ${GROUND - 1}`;
// the night sky: dark at the top, fading out above his head
const sky = 'M0 0L400 0L400 300L0 300Z';
const skyTop = 'M0 0L400 0L400 110C340 120 300 104 240 114C180 124 120 106 60 116C30 120 10 116 0 118Z';
const moon = dot(86, 58, 34);
const craters = dot(74, 50, 5) + dot(98, 68, 4) + dot(78, 74, 2.5);
const star = (x, y, s = 4) => `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}`;
const stars = [star(170, 30), star(232, 56, 3), star(300, 24), star(356, 62, 3.5), star(150, 78, 2.5), star(270, 82, 2.5), star(376, 20, 3)].join('');
// dark hills and bushes on each side, low down
const hillL = 'M0 214C30 196 70 192 110 206C130 214 150 222 160 232';
const hillR = 'M300 226C320 206 350 196 400 200';
const bushL = 'M40 262C30 246 40 232 54 234C58 222 76 222 80 234C94 232 100 248 92 262';
const bushR = 'M330 262C324 250 332 240 344 242C348 232 362 232 366 242C376 242 380 254 374 262';
// speed lines behind him
const speed = 'M150 150L110 150M156 172L120 172M150 194L118 194';

export default compose({
  title: 'Androcles runs away at night',
  seed: 3202,
  washes: [
    { c: PAL.slate, o: 0.42, d: sky },
    { c: PAL.slate, o: 0.5, d: skyTop },
    { c: PAL.ink, o: 0.2, d: skyTop },
    { c: PAL.slate, o: 0.45, d: `${hillL}L160 ${GROUND}L0 ${GROUND}Z${hillR}L400 ${GROUND}L300 ${GROUND}Z` },
    { c: PAL.green, o: 0.55, d: `${bushL}Z${bushR}Z` },
    { c: PAL.slate, o: 0.4, d: `${bushL}Z${bushR}Z` },
    { c: PAL.green, o: 0.45, d: `${groundLine}L400 300L0 300Z` },
    
  ],
  after: [{ c: PAL.ochre, o: 0.25, d: moon }],
  whites: moon,
  lines: [moon, groundLine, bushL, bushR],
  fine: [craters, hillL, hillR, speed, hatch(20, 280, 380, 284, 12, 6, 160, 5), tufts([[180, GROUND], [300, GROUND], [16, GROUND]], 9, 4)],
  once: `<path d="${stars}" stroke="${PAL.paper}" stroke-width="1.6"/>`,
  parts: [place(androcles({ legs: 'run', mood: 'worried', look: -3.5, tilt: -14, arms: [ARMS.swing, right(ARMS.fwd)] }), `translate(222 ${GROUND}) scale(1.25)`)],
});
