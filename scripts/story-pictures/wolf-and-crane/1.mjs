import { PAL, hatch, tufts } from '../lib.mjs';
import { W_THROAT, at, compose, crane, place, wolf, wolfHeadT } from './characters.mjs';

// The Wolf and the Crane, 1 (cover): by the river, the big grey Wolf sits with his mouth wide open
// and a paw at his throat (a bone is stuck in it: ack, ack!), while the tall white Crane, standing at
// the water's edge, looks at him.
const GROUND = 262;
const WT = `translate(140 ${GROUND}) scale(1.08)`;
const CT = `translate(326 ${GROUND + 4}) scale(-1.08 1.08)`;

// cough marks, bursting from his open mouth
const [mx, my] = at(96, -84, `${WT} ${wolfHeadT()}`);
const coughs = `M${mx + 8} ${my - 10}l10 -8M${mx + 12} ${my}l13 -2M${mx + 6} ${my - 20}l5 -11`;
// a worried wobble at his throat
const [tx, ty] = at(W_THROAT[0], W_THROAT[1], `${WT} ${wolfHeadT()}`);
const wobble = `M${tx - 18} ${ty - 2}c-3 3 -3 7 0 10M${tx - 24} ${ty - 5}c-4 5 -4 11 0 16`;

// the bank on the left and the river on the right, with reeds at the water's edge
const bank = `M0 ${GROUND}C60 ${GROUND - 3} 130 ${GROUND + 2} 200 ${GROUND - 1}C232 ${GROUND - 2} 250 ${GROUND + 2} 262 ${GROUND + 8}`;
const shore = `M262 ${GROUND + 8}C290 ${GROUND + 14} 340 ${GROUND + 15} 400 ${GROUND + 13}`;
const water = `M262 ${GROUND + 8}C290 ${GROUND + 14} 340 ${GROUND + 15} 400 ${GROUND + 13}L400 300L248 300C246 288 252 274 262 ${GROUND + 8}Z`;
const ripples = 'M282 288c10 -2 22 -2 32 0M340 294c12 -2 24 -2 36 0M352 280c8 -1 14 -1 20 0';
const reeds = 'M386 274C384 248 388 230 386 212M378 274C374 256 372 242 368 230M393 274C395 258 397 248 399 240';
const reedHead = 'M383 212C382 202 390 202 389 212C389 220 383 220 383 212Z';

export default compose({
  title: 'The Wolf and the Crane',
  seed: 8301,
  washes: [
    { c: PAL.green, o: 0.38, d: `${bank}L262 ${GROUND + 8}C252 274 246 288 248 300L0 300Z` },
    { c: PAL.sky, o: 0.55, d: water },
    { c: PAL.green, o: 0.6, d: 'M385 274C383 248 387 230 385 212L389 212C390 230 386 248 389 274Z' },
    { c: PAL.ochre, o: 0.7, d: reedHead },
  ],
  lines: [bank, shore, reeds],
  fine: [ripples, reedHead, coughs, wobble, hatch(12, 278, 230, 280, 9, 6, 160, 6), tufts([[22, GROUND], [236, GROUND], [200, GROUND - 1]], 9, 8)],
  parts: [place(wolf({ mood: 'ack', paw: 'throat' }), WT), place(crane(), CT)],
});
