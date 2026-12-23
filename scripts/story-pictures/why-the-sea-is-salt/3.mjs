import { PAL } from '../lib.mjs';
import { ARMS, at, brother, cake, candle, child, compose, jug, loaf, mill, pie, place, sausages, woman } from './characters.mjs';

// Why the Sea Is Salt, 3: the Christmas feast. The whole village is invited: behind a long table
// full of food and candles, a woman in a red headscarf laughs, the kind brother holds up a loaf to
// share, and a little girl with plaits stares at it all; the little mill sits at the end of the table.
const T = 206; // the table top
const W = `translate(70 ${T + 58}) scale(1.45)`;
const B = `translate(200 ${T + 58}) scale(1.45)`;
const C = `translate(316 ${T + 45}) scale(1.15)`;
const [hx, hy] = at(34, -126, B); // the brother's raised hand

// the table top seen from a little above (back edge at T - 6, front edge at T + 14), then the cloth hanging down
const cloth = `M14 ${T - 6}L386 ${T - 6}L394 ${T + 14}L394 ${T + 54}L6 ${T + 54}L6 ${T + 14}Z`;
const hem = `M6 ${T + 14}L394 ${T + 14}M6 ${T + 46}L394 ${T + 46}`;
const legs = `M30 ${T + 54}L32 296M370 ${T + 54}L368 296`;
/** A little garland of paper-chain loops across the wall. */
const garland = 'M0 34Q50 70 100 40Q150 70 200 38Q250 70 300 40Q350 70 400 36';
const stars = [[50, 56], [150, 56], [250, 56], [350, 56]];
const star = ([x, y]) => `M${x} ${y - 7}L${x + 2} ${y - 2}L${x + 7} ${y - 2}L${x + 3} ${y + 1}L${x + 5} ${y + 7}L${x} ${y + 3}L${x - 5} ${y + 7}L${x - 3} ${y + 1}L${x - 7} ${y - 2}L${x - 2} ${y - 2}Z`;
const sparkle = `M${hx - 22} ${hy - 20}l-6 -6M${hx} ${hy - 30}l0 -8M${hx + 22} ${hy - 20}l6 -6`;

export default compose({
  title: 'The Christmas feast for the whole village',
  seed: 4033,
  washes: [
    { c: PAL.ochre, o: 0.28, d: `M0 0L400 0L400 ${T - 6}L0 ${T - 6}Z` },
    { c: PAL.ochre, o: 0.9, d: stars.map(star).join('') },
    { c: PAL.red, o: 0.8, d: `M6 ${T + 46}L394 ${T + 46}L394 ${T + 54}L6 ${T + 54}Z` },
    { c: PAL.terracotta, o: 0.5, d: `M30 ${T + 54}L36 ${T + 54}L36 296L30 296ZM364 ${T + 54}L370 ${T + 54}L370 296L364 296Z` },
  ],
  lines: [cloth, legs, garland],
  fine: [hem, stars.map(star).join(''), sparkle, `M40 ${T + 30}l30 0M150 ${T + 36}l40 0M280 ${T + 32}l50 0`],
  parts: [
    place(woman({ mood: 'laugh' }), W),
    place(child({ mood: 'wow' }), C),
    place(brother({ mood: 'happy', arms: ARMS.raise, upper: true }), B),
    place(loaf(), `translate(${hx} ${hy + 10}) scale(1.5)`),
    place(cake(), `translate(26 ${T + 10}) scale(1.4)`),
    place(pie(), `translate(132 ${T + 8}) scale(1.4)`),
    place(candle(), `translate(164 ${T + 2}) scale(1.2)`),
    place(sausages(), `translate(184 ${T + 12}) scale(1.4)`),
    place(jug(), `translate(252 ${T + 8}) scale(1.2)`),
    place(candle(), `translate(282 ${T + 2}) scale(1.2)`),
    place(mill({ turning: false }), `translate(370 ${T + 10}) scale(0.75)`),
  ],
});
