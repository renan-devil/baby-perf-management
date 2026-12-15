import { PAL, hatch } from '../lib.mjs';
import { G_NECK, at, compose, cupboard, goatLegs, grandfather, nodMarks, place } from './characters.mjs';

// The Shepherdess and the Chimney-Sweep, 2: up on top of the tall carved cupboard, carved Old
// Goat-Legs grins down at the table, where the big old china grandfather nods his head: nod, nod.
const FLOOR = 292;
const CB = `translate(18 ${FLOOR})`;
const CB_H = 142;
const GOAT = `translate(80 ${FLOOR - CB_H + 4}) rotate(5) scale(1.2)`;
// the table on the right
const TOP = 226;
const table = `M196 ${TOP}L400 ${TOP}L400 ${TOP + 12}L196 ${TOP + 12}Z`;
const tableLegs = `M210 ${TOP + 12}L210 ${FLOOR}M222 ${TOP + 12}L222 ${FLOOR}`;
const GF = `translate(300 ${TOP + 4}) scale(1.08)`;
const NOD = 14;
const [hx, hy] = at(G_NECK[0], G_NECK[1] - 20, GF);
const floor = `M0 ${FLOOR}C120 ${FLOOR - 2} 280 ${FLOOR - 2} 400 ${FLOOR}`;

export default compose({
  title: 'Old Goat-Legs and the old grandfather',
  seed: 9402,
  washes: [
    { c: PAL.terracotta, o: 0.6, d: table },
    { c: PAL.ochre, o: 0.4, d: table },
    { c: PAL.terracotta, o: 0.55, d: `M206 ${TOP + 12}L226 ${TOP + 12}L226 ${FLOOR}L206 ${FLOOR}Z` },
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
  ],
  lines: [table, tableLegs, floor],
  fine: [nodMarks(hx + 2, hy - 6, 44), hatch(150, 298, 390, 298, 8, 9, 178, 5)],
  parts: [place(cupboard(124, CB_H), CB), place(goatLegs({ look: 1 }), GOAT), place(grandfather({ nod: NOD }), GF)],
});
