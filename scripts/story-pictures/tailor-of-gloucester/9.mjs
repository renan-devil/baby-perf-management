import { PAL } from '../lib.mjs';
import { compose, needle, oval, place, thread, VEST_HOLES, waistcoat } from './characters.mjs';

// The Tailor of Gloucester, 9: close up, the waistcoat is the most beautiful thing: embroidered all
// over with little flowers, with gold buttons, and every buttonhole finished, all but one! Beside it
// is pinned a tiny scrap of paper with tiny, tiny writing: "No more twist".
const K = 2.6;
const X = 154;
const Y = 150;
const hole = [X - 7 * K, Y + VEST_HOLES[VEST_HOLES.length - 1] * K]; // the unfinished buttonhole
// the scrap of paper, a little crooked, pinned to the waistcoat's right front edge
const paper = 'M244 168L318 160L324 212L250 220Z';
const scribble = 'M260 178q4 -3 8 0t8 0t8 0t8 0t8 0M261 188q4 -3 8 0t8 0t8 0t8 0M262 198q4 -3 8 0t8 0t8 0t8 0t8 0M263 208q4 -2 8 0t8 0';
const pin = 'M252 176L238 182';

export default compose({
  title: 'No more twist',
  seed: 83,
  washes: [
    { c: PAL.ochre, o: 0.2, d: 'M24 40C60 12 330 10 376 40C394 120 392 230 376 280C300 292 100 292 24 280C8 200 8 100 24 40Z' },
    // a soft rosy glow round the unfinished buttonhole
    { c: PAL.rose, o: 0.35, d: oval(hole[0], hole[1], 22, 16) },
  ],
  whites: paper,
  lines: [paper],
  fine: [scribble, pin],
  fills: oval(237, 182.5, 2.6, 2.6),
  parts: [
    place(waistcoat({ unfinished: true }), `translate(${X} ${Y}) scale(${K})`),
    thread([[hole[0] + 6, hole[1] + 2], [hole[0] + 12, hole[1] + 16], [hole[0] + 8, hole[1] + 30], [hole[0] + 16, hole[1] + 40]], 2.6),
    place(needle(20), `translate(${hole[0] + 16} ${hole[1] + 40}) rotate(40)`),
  ],
});
