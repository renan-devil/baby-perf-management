import { PAL, hatch } from '../lib.mjs';
import { compose, dot, limb, oval, place } from './characters.mjs';

// The Nutcracker, 9: the Land of Sweets. A pink marzipan castle with towers like iced cakes stands on a
// hill above a river of lemonade, and little sweets come out to dance: candy canes, a chocolate and a
// sugared almond.
const Z = (d) => `${d}Z`;
const hill = 'M96 196C150 160 230 150 300 152C350 153 380 160 400 166';
const river = 'M260 196C230 214 150 214 110 236C70 258 30 262 0 266L0 290C40 286 90 280 130 258C170 238 250 232 300 198Z';

// --- the castle (on the hill top) ---
const keep = 'M232 160L232 104L318 104L318 160';
const towerL = 'M200 162L200 84L234 84L234 162';
const towerR = 'M316 162L316 84L350 84L350 162';
const battlements = 'M232 104L232 96L242 96L242 104M252 104L252 96L262 96L262 104M272 104L272 96L282 96L282 104M292 104L292 96L302 96L302 104M308 104L308 96L318 96L318 104';
const door = 'M262 160L262 138C262 128 288 128 288 138L288 160Z';
const windows = oval(217, 112, 5, 7) + oval(333, 112, 5, 7) + oval(256, 120, 4, 6) + oval(294, 120, 4, 6);
// iced-cake tower tops: two tiers with dripping white icing and a cherry
const cake = (x) => {
  const t1 = `M${x - 21} 84L${x - 21} 70L${x + 21} 70L${x + 21} 84Z`;
  const t2 = `M${x - 14} 70L${x - 14} 56L${x + 14} 56L${x + 14} 70Z`;
  const icing = `M${x - 22} 70L${x + 22} 70L${x + 22} 75C${x + 18} 80 ${x + 15} 74 ${x + 12} 78C${x + 8} 82 ${x + 5} 74 ${x} 77C${x - 5} 81 ${x - 8} 74 ${x - 12} 78C${x - 16} 81 ${x - 19} 74 ${x - 22} 76Z`;
  const icing2 = `M${x - 15} 56L${x + 15} 56L${x + 15} 60C${x + 10} 64 ${x + 6} 58 ${x} 61C${x - 6} 64 ${x - 10} 58 ${x - 15} 61Z`;
  const cherry = oval(x, 50, 5, 5);
  return { t1, t2, icing, icing2, cherry, stalk: `M${x} 45C${x + 2} 40 ${x + 5} 38 ${x + 8} 37` };
};
const cL = cake(217);
const cR = cake(333);
const flag = 'M275 96L275 66M275 68C283 63 289 72 297 68C292 77 284 77 275 80';

// --- a candy cane with a face and little legs, feet at (0,0) ---
function candyCane(kick = 1) {
  const cane = limb([[0, -10, 10], [0, -34, 10], [0, -54, 10], [8, -64, 10], [17, -58, 9.5], [18, -48, 9]]);
  const stripes = [-16, -26, -36, -46].map((y) => `M-5 ${y + 3}L5 ${y - 2}L5 ${y - 6}L-5 ${y - 1}Z`).join('') + 'M2 -60L8 -66L12 -63L6 -57ZM15 -58L22 -55L21 -51L14 -54Z';
  const legs = `M-3 -10L${-6 - 2 * kick} -2L${-11 - 2 * kick} -2M3 -10L${6 + 6 * kick} -6L${12 + 6 * kick} -9`;
  const arms = 'M-5 -34L-14 -42L-17 -48M5 -34L13 -30L18 -34';
  return {
    lines: [cane],
    fine: [legs, arms, 'M-3 -42q3 2.4 6 0'],
    washes: [{ c: PAL.red, o: 0.85, d: stripes }],
    whites: [Z(cane)],
    fills: [dot(-2.4, -48, 1.2), dot(2.4, -48, 1.2)],
  };
}
// --- a chocolate waving, feet at (0,0) ---
function chocolate() {
  const box = 'M-14 -38L14 -38L14 -10L-14 -10Z';
  const top = 'M-14 -38L-8 -44L20 -44L14 -38M14 -10L20 -16L20 -44';
  return {
    lines: [box, top],
    fine: ['M-6 -10L-8 0L-13 0M6 -10L8 0L13 0', 'M-14 -26L-24 -36L-26 -44M14 -26L24 -24', 'M-5 -20q5 4 10 0', 'M-8 -32l3 0M5 -32l3 0'],
    washes: [
      { c: PAL.terracotta, o: 0.85, d: Z(box + top) },
      { c: PAL.ink, o: 0.35, d: Z(box + top) },
    ],
    fills: [dot(-5, -28, 1.4), dot(5, -28, 1.4)],
    glints: [dot(-5.4, -28.5, 0.45), dot(4.6, -28.5, 0.45)],
  };
}
// --- a sugared almond bowing, feet at (0,0) ---
function almond() {
  const body = oval(0, -24, 11, 15);
  return {
    lines: [body],
    fine: ['M-4 -10L-6 0L-10 0M4 -10L6 0L10 0', 'M-10 -22L-18 -14M10 -24L18 -18', 'M-3 -18q3 2.4 6 0'],
    washes: [{ c: PAL.rose, o: 0.8, d: body }],
    fills: [dot(-3.5, -26, 1.3), dot(3.5, -26, 1.3)],
    glints: [dot(-6, -32, 1.6)],
  };
}

// sugar flowers thrown in the air: five round petals around a golden middle
const flower = (x, y, r) =>
  [0, 72, 144, 216, 288].map((a) => oval(x + Math.round(Math.cos((a * Math.PI) / 180) * r * 14) / 10, y + Math.round(Math.sin((a * Math.PI) / 180) * r * 14) / 10, r, r)).join('');
const flowers = [[110, 74, 3.4], [70, 120, 2.8], [162, 44, 3], [384, 58, 2.6], [150, 112, 2.4]];
const petals = flowers.map(([x, y, r]) => flower(x, y, r)).join('');
const middles = flowers.map(([x, y, r]) => oval(x, y, r * 0.7, r * 0.7)).join('');

// the candy canes are white: the hill's wash leaves holes where they stand (fill-rule evenodd)
const canes = [
  place(candyCane(1), 'translate(262 290) scale(1.35)'),
  place(candyCane(-1), 'translate(314 284) scale(1.35)'),
  place(candyCane(1), 'translate(366 290) scale(1.35)'),
];
const holes = canes.map((c) => c.whites.join('')).join('');
for (const c of canes) c.whites = [];

export default compose({
  title: 'The Land of Sweets: a pink marzipan castle and dancing sweets',
  seed: 8109,
  washes: [
    { c: PAL.green, o: 0.45, d: `${hill}L400 300L0 300L0 236C30 220 60 206 96 196Z${holes}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.75, d: river },
    { c: PAL.sky, o: 0.2, d: river },
    { c: PAL.rose, o: 0.8, d: `${Z(keep)}${Z(towerL)}${Z(towerR)}${Z(battlements)}` },
    { c: PAL.rose, o: 0.5, d: cL.t1 + cL.t2 + cR.t1 + cR.t2 },
    { c: PAL.ochre, o: 0.6, d: cL.t1 + cL.t2 + cR.t1 + cR.t2 },
    { c: PAL.red, o: 0.9, d: cL.cherry + cR.cherry + Z(flag.slice(flag.indexOf('M275 68'))) },
    { c: PAL.terracotta, o: 0.7, d: door },
    { c: PAL.sky, o: 0.6, d: windows },
    { c: PAL.rose, o: 0.9, d: petals },
    { c: PAL.ochre, o: 0.95, d: middles },
  ],
  whites: cL.icing + cL.icing2 + cR.icing + cR.icing2,
  lines: [hill, keep, towerL, towerR, door, cL.t1, cL.t2, cR.t1, cR.t2, flag],
  fine: [
    battlements,
    windows,
    cL.icing,
    cL.icing2,
    cR.icing,
    cR.icing2,
    cL.cherry,
    cR.cherry,
    cL.stalk,
    cR.stalk,
    'M260 196C230 214 150 214 110 236C70 258 30 262 0 266M0 290C40 286 90 280 130 258C170 238 250 232 300 198',
    'M60 274q6 -3 12 0M140 244q6 -3 12 0M200 226q6 -3 12 0',
    petals,
    // tippy-tap
    'M246 292l-4 -6M256 294l0 -7M322 292l4 -6',
    hatch(330, 200, 396, 190, 6, 6, 150, 5),
  ],
  parts: [
    place(almond(), 'translate(140 290) rotate(-14) scale(1.4)'),
    place(chocolate(), 'translate(202 288) scale(1.4)'),
    ...canes,
  ],
});
