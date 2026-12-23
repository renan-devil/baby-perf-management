import { PAL } from '../lib.mjs';
import { ARMS, MILL_SPOUT, apple, at, brother, cake, candle, compose, loaf, mill, place, sausages } from './characters.mjs';

// Why the Sea Is Salt, 1 (cover): "Grind, little mill, grind!" On the kitchen table the little stone
// mill turns all by itself, and bread, sausages, an apple and candles come tumbling out of its spout,
// while the kind brother, behind the table, throws up his hands in wonder. Snow falls past the window.
const T = 238; // the table top
const M = `translate(180 ${T}) scale(1.6)`;
const B = `translate(68 ${T + 64}) scale(1.45)`;
const [sx, sy] = at(...MILL_SPOUT, M);

const table = `M10 ${T - 6}L390 ${T - 6}L390 ${T + 8}L10 ${T + 8}Z`;
const legs = `M30 ${T + 8}L32 296M370 ${T + 8}L368 296M50 ${T + 8}L50 280M350 ${T + 8}L350 280`;
const window = 'M140 26L240 26L240 100L140 100Z';
const bars = 'M186 22L186 96M136 59L236 59';
const flakes = [
  [150, 36], [170, 48], [206, 34], [222, 48], [152, 76], [200, 72], [224, 86], [168, 88],
]
  .map(([x, y]) => `M${x - 3} ${y}l6 0M${x} ${y - 3}l0 6`)
  .join('');
// the stream of things leaving the spout: little motion marks
const whoosh = `M${sx + 6} ${sy - 4}C${sx + 20} ${sy - 50} ${sx + 60} ${sy - 90} ${sx + 110} ${sy - 96}M${sx + 8} ${sy + 4}C${sx + 40} ${sy - 40} ${sx + 90} ${sy - 60} ${sx + 130} ${sy - 54}`;

export default compose({
  title: 'Why the Sea Is Salt',
  seed: 4031,
  washes: [
    { c: PAL.ochre, o: 0.18, d: `M0 0L400 0L400 ${T - 6}L0 ${T - 6}Z` },
    { c: PAL.sky, o: 0.5, d: window },
    { c: PAL.slate, o: 0.2, d: window },
    { c: PAL.terracotta, o: 0.75, d: table },
    { c: PAL.terracotta, o: 0.5, d: `M30 ${T + 8}L36 ${T + 8}L36 296L30 296ZM364 ${T + 8}L370 ${T + 8}L370 296L364 296Z` },
  ],
  whites: flakes,
  lines: [table, legs, window, bars],
  fine: [flakes, whoosh, `M20 ${T + 1}l40 0M120 ${T + 2}l50 0M250 ${T + 1}l60 0`],
  parts: [
    place(brother({ mood: 'wow', arms: ARMS.hands, upper: true }), B),
    place(mill(), M),
    place(sausages(), `translate(${sx + 10} ${sy - 18}) rotate(-50) scale(1.7)`),
    place(loaf(), `translate(${sx + 62} ${sy - 76}) rotate(-20) scale(1.4)`),
    place(apple(), `translate(${sx + 104} ${sy - 92}) rotate(20) scale(1.7)`),
    place(candle(), `translate(${sx + 106} ${sy - 44}) rotate(50) scale(1.3)`),
    place(candle(), `translate(${sx + 30} ${T - 6}) scale(1.3)`),
    place(apple(), `translate(${sx + 74} ${T - 6}) scale(1.7)`),
    place(cake(), `translate(${sx + 118} ${T - 6}) scale(1.5)`),
  ],
});
