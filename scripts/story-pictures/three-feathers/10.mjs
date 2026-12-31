import { PAL } from '../lib.mjs';
import { KING_ARMS, Y_ARMS, compose, king, place, sparkles, womanLeap, youth } from './characters.mjs';

// The Three Feathers, 10: in the great hall, Dummling's bride runs, and leaps as lightly as a deer,
// whoosh! straight through the big hoop hanging from the ceiling, without even touching it. The old
// King claps his hands and Dummling beams.
const WOMAN = [204, 152];
const HOOP = { x: 204, y: 140, rx: 42, ry: 64 };
const KING = 'translate(62 274) scale(1.12)';
const DUM = 'translate(348 274) scale(1.2)';

const { x, y, rx, ry } = HOOP;
// the big hoop, in two halves: its line breaks where her back leg passes in front of it
const hoopOut = `M${x - rx} ${y}A${rx} ${ry} 0 0 1 ${x + rx} ${y}A${rx} ${ry} 0 0 1 ${x - rx * 0.62} ${y + ry * 0.78}`;
const hoopBand = (r) => `M${x - r} ${y}A${r} ${r * (ry / rx)} 0 1 1 ${x + r} ${y}A${r} ${r * (ry / rx)} 0 1 1 ${x - r} ${y}Z`;
const hoopIn = `M${x - rx + 6} ${y}A${rx - 6} ${ry - 6} 0 0 1 ${x + rx - 6} ${y}A${rx - 6} ${ry - 6} 0 0 1 ${x - (rx - 6) * 0.62} ${y + (ry - 6) * 0.78}`;
const hoopLeft = `M${x - rx * 0.86} ${y + ry * 0.5}A${rx} ${ry} 0 0 1 ${x - rx} ${y}M${x - (rx - 6) * 0.86} ${y + (ry - 6) * 0.5}A${rx - 6} ${ry - 6} 0 0 1 ${x - rx + 6} ${y}`;
const ropes = `M${x - 24} ${y - ry + 8}L${x - 30} 0M${x + 24} ${y - ry + 8}L${x + 30} 0`;
const ribbons = `M${x - 6} ${y - ry - 2}C${x - 14} ${y - ry + 10} ${x - 10} ${y - ry + 22} ${x - 16} ${y - ry + 30}M${x + 6} ${y - ry - 2}C${x + 14} ${y - ry + 10} ${x + 10} ${y - ry + 22} ${x + 16} ${y - ry + 30}`;

const floor = 'M0 272C120 268 280 268 400 272';

export default compose({
  title: 'The young woman leaps through the hoop while the King and Dummling watch',
  seed: 3110,
  washes: [
    { c: PAL.ochre, o: 0.25, d: `${floor}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.95, d: hoopBand(rx) + hoopBand(rx - 6), rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.2, d: hoopBand(rx) + hoopBand(rx - 6), rule: 'evenodd' },
  ],
  lines: ['M0 272C10 272 20 271 30 271', 'M96 270C150 268 250 268 316 270', 'M384 271L400 272', ropes, hoopOut, hoopLeft],
  fine: [
    hoopIn,
    ribbons,
    // whoosh: speed lines behind her
    'M104 136l22 -2M98 152l24 0M106 168l18 2',
  ],
  parts: [
    { washes: [{ c: PAL.red, o: 0.85, d: `${ribbons}` }] },
    place(womanLeap({ mood: 'laugh' }), `translate(${WOMAN[0]} ${WOMAN[1]}) scale(1.05)`),
    place(king({ mood: 'laugh', arms: KING_ARMS.clap }), KING),
    place(youth({ mood: 'laugh', arms: Y_ARMS.clap }), DUM),
    sparkles([
      [140, 60, 5],
      [268, 58, 5],
      [300, 120, 4],
    ]),
  ],
});
