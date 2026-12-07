import { PAL, hatch, tufts } from '../lib.mjs';
import { DW_LEGS, at, compose, dot, dwarf, limb, place, sister } from './characters.mjs';

// Snow-White and Rose-Red, 7: a big bird swoops down and seizes the dwarf by his coat to carry him
// away. Up he goes, kicking! The sisters grab his feet and hold on, and pull, and pull.
const DWARF = 'translate(216 198) rotate(-14) scale(1.35)';
const SNOW = 'translate(156 284) scale(1.3)';
const ROSE = 'translate(282 284) scale(1.3)';
const BIRD = 'translate(134 70) rotate(-4) scale(-1.05 1.05)';

/** A point of the picture in a character's frame placed at (x, y) with scale s (no turn). */
const inFrame = ([x, y, s], px, py) => [(px - x) / s, (py - y) / s];
const reach = (who, [sx, sy], [px, py], sag = 0) => {
  const [hx, hy] = inFrame(who, px, py);
  return [[sx, sy, 6], [(sx + hx) / 2 - Math.sign(sx) * 3, (sy + hy) / 2 + sag, 5.5], [hx, hy, 5]];
};
const [lfx, lfy] = at(-15, 4, DWARF);
const [rfx, rfy] = at(18, 1, DWARF);

// the bird (in its own frame, facing left, body at 0,0): a big brown bird with a white head, a
// yellow hooked beak, a kind round eye, a fanned tail and two great wings raised up
const body = 'M-24 -2C-20 -14 10 -18 28 -10C36 -6 42 2 40 8C26 14 -8 14 -24 -2Z';
const head = 'M-22 -4C-30 -4 -36 -12 -34 -20C-32 -28 -20 -30 -14 -24C-10 -18 -12 -8 -22 -4Z';
const beak = 'M-34 -20C-40 -22 -46 -18 -46 -12C-44 -14 -40 -14 -38 -13C-36 -15 -34 -16 -34 -20Z';
const tail = 'M38 0L62 -6L64 4L60 14L40 10Z';
const wingNear = 'M-6 -12C-4 -40 30 -58 86 -54C70 -47 76 -41 62 -37C74 -31 62 -27 50 -24C56 -18 42 -16 32 -14C24 -12 14 -12 4 -12Z';
const wingFar = 'M-12 -12C-28 -32 -56 -46 -90 -44C-76 -37 -80 -33 -68 -29C-74 -23 -62 -21 -50 -18C-40 -14 -26 -12 -14 -10Z';
const feathers = 'M10 -30C26 -38 44 -44 62 -46M14 -20C26 -26 38 -28 50 -28M-30 -24C-46 -30 -62 -34 -76 -36M-26 -16C-36 -18 -46 -20 -56 -20M48 -2l10 2M48 6l10 4';
const bird = {
  lines: [wingFar, body, wingNear, head, beak, tail],
  fine: [feathers],
  washes: [
    { c: PAL.terracotta, o: 0.7, d: wingFar + wingNear + body + tail },
    { c: PAL.ochre, o: 0.5, d: wingNear },
    { c: PAL.ochre, o: 0.95, d: beak },
  ],
  whites: [head],
  fills: [dot(-26, -18, 1.9)],
  glints: [dot(-26.6, -18.6, 0.6)],
};
// its yellow legs reach down to the dwarf's collar, and its talons hold his coat
const [kx, ky] = at(4, 10, BIRD);
const [cx, cy] = at(-12, -40, DWARF);
const legs = limb([
  [kx, ky, 6],
  [(kx + cx) / 2 - 4, (ky + cy) / 2 + 2, 5],
  [cx, cy, 4.5],
]);
const talons = `M${cx - 6} ${cy - 2}c-4 4 -2 10 2 10M${cx} ${cy}c-2 5 0 10 4 10M${cx + 6} ${cy - 2}c2 5 0 9 -3 11`;
// whoosh of the wings, the dwarf's squeal, and a big rock nearby
const flap = 'M24 34q10 -8 20 0M18 50q10 -6 18 0M240 30q10 -8 20 0M246 46q10 -6 18 0';
const squeal = 'M236 120l8 -4M240 132l10 0M232 108l6 -7';
const rock = 'M326 284C322 262 336 246 358 244C380 242 398 256 400 272L400 284Z';

export default compose({
  title: 'The big bird and the dwarf',
  seed: 507,
  washes: [
    { c: PAL.green, o: 0.35, d: 'M0 282C100 278 200 284 300 280C340 278 370 281 400 280L400 300L0 300Z' },
    { c: PAL.grey, o: 0.6, d: rock },
    { c: PAL.ochre, o: 0.9, d: `${legs}Z` },
  ],
  lines: [rock, legs],
  fine: [flap, squeal, talons, 'M344 256c8 -4 16 -2 22 4M370 262c6 0 10 4 12 8', tufts([[20, 284], [100, 286], [228, 284], [318, 284], [388, 284]], 10, 5), hatch(10, 296, 390, 296, 10, 6, 160, 3)],
  parts: [
    place(bird, BIRD),
    place(
      dwarf({
        mood: 'cross',
        red: true,
        tilt: 6,
        arms: [
          [[-11, -39, 5.5], [-24, -46, 5], [-32, -56, 4.5]],
          [[11, -39, 5.5], [23, -46, 5], [29, -58, 4.5]],
        ],
        legs: DW_LEGS.kick,
      }),
      DWARF,
    ),
    place(
      sister({
        who: 'snow',
        mood: 'worried',
        tilt: 10,
        arms: [reach([156, 284, 1.3], [-9, -72], [lfx - 5, lfy + 4], 6), reach([156, 284, 1.3], [9, -72], [lfx + 3, lfy + 6], 6)],
      }),
      SNOW,
    ),
    place(
      sister({
        who: 'rose',
        mood: 'worried',
        tilt: -10,
        arms: [reach([282, 284, 1.3], [-9, -72], [rfx - 4, rfy + 6], 6), reach([282, 284, 1.3], [9, -72], [rfx + 6, rfy + 4], 6)],
      }),
      ROSE,
    ),
  ],
});
