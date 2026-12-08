import { PAL, tufts } from '../lib.mjs';
import { compose, jug, place, raven, well, whoosh } from './characters.mjs';

// The Seven Ravens, 2: whoosh! At the stone well, the seven brothers have turned into seven black
// ravens, and they burst up out of the well in a spray of wings into the sky. The empty jug lies
// on its side on the grass beside the well.
const WELL = 'translate(164 204) scale(1.25)';

// the seven ravens fanning up and out of the well's dark mouth (scale(-s s): flying to the left)
const RAVENS = [
  ['translate(150 168) rotate(-70) scale(0.42)', 'up'],
  ['translate(196 150) rotate(-50) scale(0.48)', 'down'],
  ['translate(110 118) scale(-0.55 0.55) rotate(-40)', 'up'],
  ['translate(232 98) rotate(-32) scale(0.58)', 'up'],
  ['translate(160 72) rotate(-62) scale(0.6)', 'spread'],
  ['translate(64 52) scale(-0.62 0.62) rotate(-24)', 'down'],
  ['translate(300 50) rotate(-18) scale(0.64)', 'down'],
];

export default compose({
  title: 'The well and the seven ravens',
  seed: 7702,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M24 140C30 60 110 18 200 18C290 18 372 56 378 140C380 180 376 210 372 226L28 230C24 200 22 170 24 140Z' },
    { c: PAL.green, o: 0.45, d: 'M10 226C90 220 300 220 390 228C394 254 388 282 372 294C260 302 130 302 28 294C14 280 8 254 10 226Z' },
    { c: PAL.ink, o: 0.12, d: 'M120 286C150 296 230 296 262 286C240 280 150 280 120 286Z' },
  ],
  lines: ['M14 228C90 222 170 221 240 222C300 223 350 225 388 230'],
  fine: [
    tufts([[34, 262], [60, 290], [100, 286], [262, 280], [372, 270], [350, 292]], 9, 6),
    // a little puff of wind out of the well's mouth
    'M150 186q-6 -10 0 -20M180 184q6 -10 2 -22M120 190q-10 -6 -12 -16',
  ],
  parts: [
    place(well(), WELL),
    place(jug(), 'translate(322 262) rotate(8) scale(1.05)'),
    ...RAVENS.map(([t, wings]) => place(raven({ wings }), t)),
    place({ fine: [whoosh] }, RAVENS[3][0]),
    place({ fine: [whoosh] }, RAVENS[6][0]),
    place({ fine: [whoosh] }, RAVENS[5][0]),
  ],
});
