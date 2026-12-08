import { PAL, hatch } from '../lib.mjs';
import { G_ARMS, compose, cup, girl, place, plate, raven, whoosh } from './characters.mjs';

// The Seven Ravens, 5: inside the Glass Mountain, the seven ravens swoop in and land on and around
// the little table set with seven tiny plates and seven tiny cups. The last raven has found the gold
// ring in his cup and holds it up in his beak, and the little sister peeps round the door, smiling.
const GT = 'translate(74 270) scale(1.15)';

// the open door at the left, swung towards us, and its doorway
const doorway = 'M20 272L20 150C20 112 96 112 96 150L96 272';
const doorPanel = 'M18 272L18 140C28 128 42 124 50 126L50 272Z';
const doorPanelLines = 'M34 132L34 272';
// the little table: a top seen slightly from above, and its legs
const TY = 206;
const top = `M150 ${TY}C150 ${TY - 8} 372 ${TY - 8} 372 ${TY}C372 ${TY + 8} 150 ${TY + 8} 150 ${TY}Z`;
const edge = `M150 ${TY}L150 ${TY + 6}C150 ${TY + 14} 372 ${TY + 14} 372 ${TY + 6}L372 ${TY}`;
const legs = `M166 ${TY + 10}L164 274M356 ${TY + 10}L358 274M196 ${TY + 12}L196 264M326 ${TY + 12}L326 264`;
const legWash = `M162 ${TY + 10}L169 ${TY + 10}L167 274L160 274ZM354 ${TY + 10}L361 ${TY + 10}L362 274L355 274Z`;
const floor = 'M10 274C120 270 280 270 392 274';
const CUPS = [168, 198, 228, 258, 288, 318, 344];

// six ravens: three standing among the cups, three swooping in to land
const RAVENS = [
  [`translate(182 ${TY - 20}) rotate(-22) scale(0.6)`, 'fold'],
  [`translate(296 ${TY - 20}) scale(-0.6 0.6) rotate(-22)`, 'fold'],
  [`translate(238 ${TY - 20}) rotate(-18) scale(0.58)`, 'fold'],
  ['translate(196 134) rotate(18) scale(0.6)', 'spread'],
  ['translate(290 118) scale(-0.6 0.6) rotate(14)', 'spread'],
  ['translate(236 70) rotate(12) scale(0.54)', 'up'],
];
// the seventh raven, standing on the table's end, his head up, the gold ring in his beak
const LAST = `translate(344 ${TY - 26}) rotate(-26) scale(0.8)`;

export default compose({
  title: 'The ravens find the gold ring',
  seed: 7705,
  washes: [
    { c: PAL.sky, o: 0.25, d: 'M14 272C14 120 60 30 200 22C330 22 386 110 388 272Z' },
    { c: PAL.ochre, o: 0.4, d: `${doorway}Z` },
    { c: PAL.terracotta, o: 0.75, d: doorPanel },
    { c: PAL.terracotta, o: 0.7, d: `${top}${edge}Z` },
    { c: PAL.terracotta, o: 0.8, d: legWash },
    { c: PAL.grey, o: 0.4, d: 'M8 274C120 270 280 270 394 274C396 284 390 292 378 296C260 302 130 302 24 296C12 290 6 284 8 274Z' },
  ],
  lines: [doorway, doorPanel, top, edge, legs, floor],
  fine: [doorPanelLines, hatch(40, 284, 380, 288, 10, 6, 168, 5)],
  parts: [
    place(girl({ legs: 'stand', mood: 'peep', tilt: 10, arms: G_ARMS.peep, scarf: 'right' }), GT),
    ...CUPS.map((x) => place(plate(), `translate(${x} ${TY})`)),
    ...CUPS.map((x, i) => place(cup(i % 2 ? PAL.sky : PAL.rose), `translate(${x} ${TY})`)),
    ...RAVENS.map(([t, wings]) => place(raven({ wings }), t)),
    place({ fine: [whoosh] }, RAVENS[5][0]),
    place({ fine: [whoosh] }, RAVENS[4][0]),
    place(raven({ wings: 'fold', ring: true }), LAST),
  ],
});
