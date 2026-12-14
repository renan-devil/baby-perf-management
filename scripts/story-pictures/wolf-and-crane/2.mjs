import { PAL, hatch, tufts } from '../lib.mjs';
import { BEAK_LEN, W_MOUTH_GAP, W_MOUTH_IN, at, bone, compose, crane, craneNeckRoot, place, wolf, wolfHeadT } from './characters.mjs';

// The Wolf and the Crane, 2: "Open wide, Mr Wolf." The Wolf sits with his jaw wide open and his eyes
// squeezed shut (aaaah!), and the white Crane leans over him and carefully slides her long beak deep
// into his mouth, to pull out the little bone.
const GROUND = 262;
const TILT = -24;
const WT = `translate(136 ${GROUND}) scale(1.06)`;
const CX = 320;
const CS = 1.06;
const CT = `translate(${CX} ${GROUND + 4}) scale(${-CS} ${CS})`;
const LEAN = 24;

// The beak's tip goes deep into his mouth: find that spot in the crane's own coordinates.
const own = ([x, y]) => [(CX - x) / CS, (y - GROUND - 4) / CS];
const WH = `${WT} ${wolfHeadT(TILT)}`;
const [wx, wy] = at(W_MOUTH_IN[0], W_MOUTH_IN[1], WH);
const target = own([wx, wy]);
const gap = own(at(W_MOUTH_GAP[0], W_MOUTH_GAP[1], WH));
// the beak comes in through the gap between his jaws
const TURN = Math.round((Math.atan2(target[1] - gap[1], target[0] - gap[0]) * 180) / Math.PI);
const HT = (x, y) => `translate(${x} ${y}) rotate(${TURN})`;
const tip = at(BEAK_LEN, 3, HT(0, 0));
const head = [target[0] - tip[0], target[1] - tip[1]];
// her neck arches up from her body and over, down to the back of her head
const root = craneNeckRoot(LEAN);
const nape = at(-7, 1, HT(head[0], head[1]));
const neck = [
  [root[0], root[1], 12],
  [root[0] + 8, root[1] - 22, 8.5],
  [(root[0] + nape[0]) / 2 + 4, Math.min(root[1], nape[1]) - 26, 7.5],
  [nape[0] - 10, nape[1] - 8, 7],
  [nape[0], nape[1], 7],
];
const BONE = `translate(${wx} ${wy}) rotate(${70 - TURN}) scale(0.8)`;

// the bank on the left and the river on the right, with reeds at the water's edge
const bank = `M0 ${GROUND}C60 ${GROUND - 3} 130 ${GROUND + 2} 200 ${GROUND - 1}C232 ${GROUND - 2} 250 ${GROUND + 2} 262 ${GROUND + 8}`;
const shore = `M262 ${GROUND + 8}C290 ${GROUND + 14} 340 ${GROUND + 15} 400 ${GROUND + 13}`;
const water = `M262 ${GROUND + 8}C290 ${GROUND + 14} 340 ${GROUND + 15} 400 ${GROUND + 13}L400 300L248 300C246 288 252 274 262 ${GROUND + 8}Z`;
const ripples = 'M282 288c10 -2 22 -2 32 0M340 294c12 -2 24 -2 36 0M352 280c8 -1 14 -1 20 0';
const reeds = 'M386 274C384 248 388 230 386 212M378 274C374 256 372 242 368 230M393 274C395 258 397 248 399 240';
const reedHead = 'M383 212C382 202 390 202 389 212C389 220 383 220 383 212Z';

export default compose({
  title: 'Open wide, Mr Wolf',
  seed: 8302,
  washes: [
    { c: PAL.green, o: 0.38, d: `${bank}L262 ${GROUND + 8}C252 274 246 288 248 300L0 300Z` },
    { c: PAL.sky, o: 0.55, d: water },
    { c: PAL.green, o: 0.6, d: 'M385 274C383 248 387 230 385 212L389 212C390 230 386 248 389 274Z' },
    { c: PAL.ochre, o: 0.7, d: reedHead },
  ],
  lines: [bank, shore, reeds],
  fine: [ripples, reedHead, hatch(12, 278, 230, 280, 9, 6, 160, 6), tufts([[22, GROUND], [236, GROUND], [200, GROUND - 1]], 9, 8)],
  parts: [
    place(wolf({ mood: 'aah', tilt: TILT, paw: 'down' }), WT),
    place(crane({ lean: LEAN, neck, head: HT(head[0], head[1]) }), CT),
    place(bone(), BONE),
  ],
});
