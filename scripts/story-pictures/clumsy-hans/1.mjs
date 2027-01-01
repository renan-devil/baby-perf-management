import { PAL, tufts } from '../lib.mjs';
import { HANS_ARMS, at, compose, crow, handOf, hansOnGoat, place } from './characters.mjs';

// Clumsy Hans, 1 (cover): Hans rides his billy goat down a country road, clippety-clop, grinning from
// ear to ear and waving a floppy black rag crow high above his head.
const G = 'translate(196 262) scale(1.3)';
const { goat, hans, t: HT } = hansOnGoat(G, { mood: 'grin', arms: HANS_ARMS.wave });
const [cx, cy] = at(...handOf(HANS_ARMS.wave, 0), HT);

// the road winding away behind them, between green verges
// (the far edge of the road stops behind the goat's legs)
const road = 'M0 250C40 246 90 246 128 247M278 249C320 248 360 245 400 240';
const roadFar = 'M0 282C80 276 180 282 260 284C320 285 370 282 400 280';
const hills = 'M0 196C30 182 70 178 112 190M316 178C340 168 370 166 400 172';

export default compose({
  title: 'Clumsy Hans rides his billy goat down a country road, waving a floppy rag crow',
  seed: 4401,
  washes: [
    { c: PAL.sky, o: 0.22, d: 'M40 40C60 10 160 6 200 24C240 6 350 10 370 44C390 70 360 96 320 96C260 104 120 104 70 92C36 84 28 60 40 40Z' },
    { c: PAL.green, o: 0.35, d: 'M0 196C30 182 70 178 112 190C180 200 260 190 316 178C340 168 370 166 400 172L400 250C330 246 250 250 180 248C120 246 60 244 0 250Z' },
    { c: PAL.ochre, o: 0.4, d: `M0 250C60 244 120 246 180 248C250 250 330 246 400 240L400 280C370 282 320 285 260 284C180 282 80 276 0 282Z` },
    { c: PAL.green, o: 0.35, d: `${roadFar}L400 300L0 300Z` },
  ],
  lines: [road, roadFar],
  fine: [
    hills,
    tufts([[24, 250], [352, 244], [40, 290], [370, 288]], 9, 7),
    // clippety-clop: dust puffs and speed lines behind the goat
    'M86 226l-22 0M92 212l-26 -2M84 240l-16 2',
    'M104 266c-6 -6 -14 -2 -14 4c-6 0 -8 8 -2 9M120 272c-4 -5 -12 -3 -11 3',
  ],
  parts: [goat, hans, place(crow(), `translate(${cx} ${cy}) rotate(118) scale(1.1)`)],
});
