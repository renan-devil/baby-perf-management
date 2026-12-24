import { PAL } from '../lib.mjs';
import { chippy, compose, nut, nutHeap, paw, place, timmy } from './characters.mjs';

// The Tale of Timmy Tiptoes, 3: inside the dark hollow tree, Timmy (getting fatter) sits among heaps
// of nuts, munching happily, with friendly little Chippy Hackee the striped chipmunk. A little light
// comes in through the round woodpecker hole high up.
const FAT = 0.42;
const TIMMY = 'translate(146 264) scale(1.4)';
const CHIPPY = 'translate(292 264) scale(-1.2 1.2)';
const [nx, ny] = paw('hold', FAT);
const NUT_IN_PAW = nut(0, 0, 5, -20);

// the inside of the trunk: rounded walls, the hole high on the right
const HX = 300;
const HY = 46;
const cavity = 'M22 298C14 220 12 140 30 80C50 24 110 6 200 6C290 6 350 24 370 80C388 140 386 220 378 298Z';
const wallL = 'M22 298C14 220 12 140 30 80C46 36 90 14 150 8';
const wallR = 'M378 298C386 220 388 140 370 80C362 56 350 40 334 28';
const grain = 'M10 120c4 20 4 40 0 60M392 140c-4 20-4 40 0 60M8 240c3 14 3 26 0 36M392 250c-3 12-3 24 0 34M30 40c10 -12 20 -20 34 -26M372 34c-8 -10-16 -16-26 -22M60 190c2 10 2 20 0 28M344 160c-2 10-2 18 0 26';
const holeRim = `M${HX - 18} ${HY}C${HX - 18} ${HY - 12} ${HX - 10} ${HY - 18} ${HX} ${HY - 18}C${HX + 10} ${HY - 18} ${HX + 18} ${HY - 12} ${HX + 18} ${HY}C${HX + 18} ${HY + 12} ${HX + 10} ${HY + 18} ${HX} ${HY + 18}C${HX - 10} ${HY + 18} ${HX - 18} ${HY + 12} ${HX - 18} ${HY}Z`;
// a soft beam of daylight from the hole down onto the nuts
const beam = `M${HX - 16} ${HY + 8}L120 290L250 290L${HX + 16} ${HY + 8}Z`;
const beamLines = 'M286 70L200 200M300 72L250 190M312 70L292 120';
const floor = 'M22 268C100 262 300 262 378 268';

const [cx, cy] = paw('forward', 0);

export default compose({
  title: 'Among the nuts in the hollow tree',
  seed: 9203,
  washes: [
    // the wood all around, then the dark hollow inside
    { c: PAL.ochre, o: 0.42, d: `M0 0L400 0L400 300L0 300Z${cavity}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.6, d: `M0 0L400 0L400 300L0 300Z${cavity}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.42, d: cavity + holeRim, rule: 'evenodd' },
    { c: PAL.slate, o: 0.4, d: 'M22 298C14 220 12 140 30 80C40 54 54 36 72 24C46 80 44 200 54 298ZM378 298C386 220 388 140 370 80C362 58 352 44 338 32C360 100 362 200 346 298Z' },
    { c: PAL.slate, o: 0.35, d: `M30 80C50 24 110 6 200 6C290 6 350 24 370 80C330 50 270 40 200 40C130 40 70 50 30 80Z${holeRim}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.22, d: beam },
    { c: PAL.terracotta, o: 0.2, d: `${floor}L378 298L22 298Z` },
    { c: PAL.sky, o: 0.6, d: holeRim },
  ],
  lines: [wallL, wallR, holeRim],
  fine: [grain, beamLines],
  parts: [
    place(nutHeap(120, 4, 11), 'translate(80 282)'),
    place(nutHeap(100, 3, 12), 'translate(336 282)'),
    place(chippy({ mood: 'happy', arms: 'forward', tail: 'chip' }), CHIPPY),
    place(nut(0, 0, 5, 20), `${CHIPPY} translate(${cx + 3} ${cy - 3})`),
    place(timmy({ mood: 'munch', arms: 'hold', tail: 'full', plump: FAT }), TIMMY),
    place(NUT_IN_PAW, `${TIMMY} translate(${nx + 2} ${ny - 2})`),
    place(nutHeap(80, 2, 13), 'translate(218 292)'),
  ],
});
