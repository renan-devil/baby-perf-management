import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { DW_LEGS, G_ARMS, at, compose, dot, dwarf, place, sister } from './characters.mjs';

// Snow-White and Rose-Red, 6: at the pond, the wind has tangled the dwarf's beard in his fishing
// line, and a big fish has bitten: tug, tug, tug, it is pulling him into the water! Rose-Red holds
// the dwarf's hand, and Snow-White holds Rose-Red's, both leaning back with all their might.
const DW = [250, 284, 12, 1.6];
const RO = [166, 286, -10, 1.45];
const SW = [72, 286, -9, 1.45];
const T = ([x, y, a, s]) => `translate(${x} ${y}) rotate(${a}) scale(${s})`;
/** A point of the picture in a placed character's own frame (to aim a hand at it). */
function toFrame([x, y, a, s], px, py) {
  const r = (-a * Math.PI) / 180;
  const dx = px - x;
  const dy = py - y;
  return [(dx * Math.cos(r) - dy * Math.sin(r)) / s, (dx * Math.sin(r) + dy * Math.cos(r)) / s];
}
/** An arm from the shoulder to the picture point (px, py), its elbow bent down by sag. */
const reachTo = (who, [sx, sy], sag, px, py, w = [6, 5.5, 5]) => {
  const [hx, hy] = toFrame(who, px, py);
  return [[sx, sy, w[0]], [(sx + hx) / 2, (sy + hy) / 2 + sag, w[1]], [hx, hy, w[2]]];
};
// a chain of hands: the dwarf reaches back to Rose-Red, Rose-Red reaches back to Snow-White
const M1 = [198, 205];
const M2 = [102, 202];

// the beard tangled in the line, and the line running out to the fish
const [tx, ty] = at(7, -14, T(DW));
const tangle = transformPath('M-9 -30c9 -5 16 2 7 6c-9 4 -11 8 0 8c11 0 13 6 2 8c-9 2 -9 6 2 6M-4 -24c-4 4 -2 10 4 12', T(DW));
const FISH = 'translate(318 150) rotate(-28)';
const fishBody = 'M0 0C8 -16 40 -20 58 -6L74 -18L70 2L76 20L58 8C40 20 8 16 0 0Z';
const fishFin = 'M24 -14C30 -24 40 -24 44 -14M30 12C34 18 40 18 42 12';
const fishMarks = 'M48 -10C44 -4 44 4 48 10M14 -4c0 0 0 0 0 0';
const [mx, my] = at(1, 0, FISH);
const [hx, hy] = at(33, -38, T(DW));
const line = `M${tx} ${ty}C${tx + 22} ${ty - 6} ${hx - 10} ${hy + 10} ${hx} ${hy}C${hx + 6} ${hy - 20} ${mx - 6} ${my + 24} ${mx} ${my}`;
// the pond, splashes round the fish, and the fishing rod dropped on the bank
const pond = 'M290 262C310 248 350 244 400 246L400 300L280 300C272 288 278 270 290 262Z';
const ripples = 'M310 266q14 -4 28 0M354 260q12 -4 24 0M300 284q12 -4 24 0M346 288q14 -4 28 0';
const splash = dot(364, 200, 2.6) + dot(378, 190, 2.2) + dot(388, 206, 2) + dot(352, 214, 1.8) + dot(372, 222, 1.6) + dot(390, 226, 1.6);
const rod = 'M150 296L232 292';
const pull = 'M296 120l10 -8M300 134l12 -4M286 108l6 -10';

export default compose({
  title: 'The dwarf and the fish',
  seed: 496,
  washes: [
    { c: PAL.green, o: 0.35, d: 'M0 280C60 276 140 282 230 278C260 276 274 278 290 276L280 300L0 300Z' },
    { c: PAL.sky, o: 0.75, d: pond },
    { c: PAL.sky, o: 0.95, d: splash },
    { c: PAL.ochre, o: 0.85, d: 'M150 294L232 290L232 294L150 298Z' },
  ],
  lines: [pond.replace('L400 300L280 300', 'M280 300'), rod],
  fine: [
    ripples,
    pull,
    'M60 40q6 -6 12 0q6 -6 12 0M100 28q5 -5 10 0q5 -5 10 0',
    tufts([[20, 282], [118, 284], [210, 282], [284, 272], [8, 296]], 10, 5),
    hatch(10, 296, 200, 296, 6, 6, 160, 3),
    'M394 244c-4 -10 -2 -20 2 -26M386 246c-6 -8 -8 -18 -6 -26',
  ],
  once: `<path d="${line}" stroke-width="1.3"/><path d="${splash}" stroke-width="1"/>`,
  parts: [
    place(
      {
        lines: [fishBody],
        fine: [fishFin, fishMarks],
        washes: [
          { c: PAL.terracotta, o: 0.75, d: fishBody },
          { c: PAL.ochre, o: 0.6, d: 'M4 4C16 14 40 14 56 6C40 10 16 8 4 4Z' },
        ],
        fills: [dot(12, -4, 2)],
        glints: [dot(11.4, -4.6, 0.6)],
      },
      FISH,
    ),
    place(
      dwarf({
        mood: 'cross',
        red: true,
        tilt: -10,
        arms: [reachTo(DW, [-11, -39], 3, ...M1, [5.5, 5, 4.5]), [[11, -39, 5.5], [22, -36, 5], [33, -38, 4.5]]],
        legs: DW_LEGS.brake,
      }),
      T(DW),
    ),
    { fine: [tangle] },
    place(
      sister({
        who: 'rose',
        mood: 'worried',
        tilt: 6,
        arms: [reachTo(RO, [-9, -72], 6, ...M2), reachTo(RO, [9, -72], 6, ...M1)],
        legs: [
          [[-6, -16, 5], [-12, -6, 4.6], [-16, -2, 4.6]],
          [[6, -16, 5], [10, -8, 4.6], [16, -4, 4.6]],
        ],
      }),
      T(RO),
    ),
    place(
      sister({
        who: 'snow',
        mood: 'worried',
        tilt: 6,
        arms: [G_ARMS.down[0], reachTo(SW, [9, -72], 6, ...M2)],
        legs: [
          [[-6, -16, 5], [-12, -6, 4.6], [-16, -2, 4.6]],
          [[6, -16, 5], [10, -8, 4.6], [16, -4, 4.6]],
        ],
      }),
      T(SW),
    ),
  ],
});
