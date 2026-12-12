import { PAL, hatch } from '../lib.mjs';
import { compose, dot, oval } from './characters.mjs';

// Mr Toad and the Open Road, 4: inside the cosy caravan: little bunk beds against the wall, a tiny
// table set with jam and biscuits, a window with rose curtains, pots and pans hanging from hooks,
// a cupboard, and a birdcage with a yellow bird in it (tweet, tweet!). The curved roof makes an
// arch over everything.
const arch = 'M24 274L24 96C24 30 376 30 376 96L376 274';
const archFill = 'M24 274L24 96C24 30 376 30 376 96L376 274Z';
const ribs = 'M44 70C70 42 330 42 356 70';
const floor = 'M24 262L376 262';
const floorFill = 'M24 262L376 262L376 274L24 274Z';
const boards = 'M24 268L376 268';

// ---- bunk beds, one above the other, on the left ----
const bunkFrames = 'M64 262L64 112M150 262L150 112M64 236L150 236M64 160L150 160M64 112L150 112';
const mattress = 'M66 236C66 226 70 222 80 222L148 222L148 236ZM66 160C66 150 70 146 80 146L148 146L148 160Z';
const blankets = 'M98 236C96 228 98 222 104 222L148 222L148 236ZM98 160C96 152 98 146 104 146L148 146L148 160Z';
const pillows = 'M70 222C68 214 72 210 82 210C92 210 96 214 94 222ZM70 146C68 138 72 134 82 134C92 134 96 138 94 146Z';
const ladder = 'M154 262L154 150M166 262L166 150M154 240L166 240M154 216L166 216M154 192L166 192M154 168L166 168';

// ---- the tiny table with jam and biscuits ----
const table = 'M180 214L256 214L256 220L180 220ZM188 220L192 262M248 220L244 262';
const jar = 'M196 214L196 200C196 196 210 196 210 200L210 214Z';
const jarLid = 'M195 198L211 198L211 194L195 194Z';
const plate = oval(232, 213, 14, 3);
const biscuits = oval(228, 209, 5, 2.4) + oval(238, 210, 5, 2.4);
const cup = 'M216 214L215 205L225 205L224 214Z';
const cupHandle = 'M225 207c4 0 4 5 0 5';

// ---- the window with rose curtains ----
const win = 'M292 170L292 140C292 124 348 124 348 140L348 170Z';
const winBars = 'M320 128L320 170M292 150L348 150';
const curtains = 'M288 172L288 126C298 132 302 152 298 172ZM352 172L352 126C342 132 338 152 342 172Z';

// ---- the birdcage hanging from the roof, a little yellow bird inside ----
const cageTop = 'M198 112C198 94 238 94 238 112';
const cage = 'M198 112L198 152L238 152L238 112';
const cageBars = 'M208 100L208 152M218 96L218 152M228 100L228 152M198 128L238 128';
const cageBase = 'M194 152L242 152L240 158L196 158Z';
const hook = 'M218 96L218 44';
const bird = 'M210 138C210 131 216 128 222 130C226 126 232 128 231 133L236 134L231 137C229 142 222 144 216 142L208 146L210 140Z';
const wing = 'M216 136c3 -2 7 -2 9 1';
const perch = 'M200 144L236 144';
const tweet = 'M244 108c4 -4 9 -4 12 -1M248 118c4 -3 8 -3 11 0';

// ---- pots and pans on hooks along a rail, a cupboard below ----
const rail = 'M266 82L370 82';
const pan = (x, r, len) => ({
  line: `M${x} 82L${x} ${86 + len}`,
  d: dot(x, 86 + len + r, r),
});
const pans = [pan(281, 11, 6), pan(348, 9, 8)];
const saucepan = 'M302 96L302 112C302 120 330 120 330 112L330 96Z';
const saucepanHandle = 'M316 82L316 96M298 96L334 96';
const ladle = 'M366 82L366 110M366 110c-6 0 -8 8 0 8c8 0 6 -8 0 -8';
const cupboard = 'M266 262L266 186L370 186L370 262M318 186L318 262M262 186L374 186L374 180L262 180Z';
const knobs = [dot(312, 224, 1.6), dot(324, 224, 1.6)];

export default compose({
  title: 'Inside the cosy caravan',
  seed: 9104,
  washes: [
    { c: PAL.ochre, o: 0.35, d: archFill },
    { c: PAL.terracotta, o: 0.5, d: floorFill },
    { c: PAL.terracotta, o: 0.5, d: 'M62 274L62 112L66 112L66 274ZM148 274L148 112L152 112L152 274Z' },
    { c: PAL.ochre, o: 0.5, d: mattress },
    { c: PAL.red, o: 0.6, d: blankets },
    { c: PAL.terracotta, o: 0.55, d: table },
    { c: PAL.red, o: 0.8, d: jar },
    { c: PAL.slate, o: 0.4, d: jarLid },
    { c: PAL.ochre, o: 0.7, d: biscuits },
    { c: PAL.sky, o: 0.6, d: cup },
    { c: PAL.sky, o: 0.5, d: win },
    { c: PAL.rose, o: 0.75, d: curtains },
    { c: PAL.ochre, o: 0.85, d: bird },
    { c: PAL.slate, o: 0.45, d: cageBase },
    { c: PAL.terracotta, o: 0.75, d: pans.map((p) => p.d).join('') },
    { c: PAL.slate, o: 0.6, d: saucepan },
    { c: PAL.green, o: 0.6, d: 'M266 262L266 186L370 186L370 262Z' },
    { c: PAL.terracotta, o: 0.5, d: 'M262 186L374 186L374 180L262 180Z' },
  ],
  whites: pillows + plate,
  lines: [arch, floor, bunkFrames, table, cupboard, cage, cageTop, rail, saucepan, ...pans.map((p) => p.d)],
  fine: [
    ribs,
    boards,
    mattress,
    blankets,
    pillows,
    ladder,
    jar,
    jarLid,
    plate,
    biscuits,
    cup,
    cupHandle,
    win,
    winBars,
    curtains,
    cageBars,
    cageBase,
    hook,
    bird,
    wing,
    perch,
    tweet,
    saucepanHandle,
    ladle,
    ...pans.map((p) => p.line),
    hatch(104, 224, 146, 234, 8, 6, 100, 3),
    hatch(104, 148, 146, 158, 8, 6, 100, 4),
    'M286 196l20 0M330 196l20 0',
  ],
  fills: [dot(226, 132, 1.2), ...knobs].map((d) => `<path d="${d}"/>`).join(''),
  glints: `<path d="${dot(225.6, 131.6, 0.4)}"/>`,
});
