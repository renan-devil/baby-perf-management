import { PAL, hatch, rng, tufts } from '../lib.mjs';
import { compose, dot, hop, HOP_SCALE, oval, place, plop } from './characters.mjs';

// The Two Frogs, 2: Hop and Plop have climbed onto the round stone rim of an old well and lean over
// to peer down at the cool, dark water far, far below. Above the ground we see the well's round
// stone rim; below the ground the earth is cut away, so we see how deep the well goes and the water
// at the very bottom.
// they sit side by side on the far side of the rim, leaning forward a little over the hole
const S = 1.5;
const HOP = `translate(152 106) rotate(5) scale(${S * HOP_SCALE})`;
const PLOP = `translate(250 106) rotate(-5) scale(${S})`;

const CX = 200;
const RIM = 120; // the middle of the rim's top
const [RO, RYO, RI, RYI] = [104, 26, 80, 18]; // outer and inner half-widths and half-heights of the rim
const FOOT = 172; // where the front of the rim meets the ground
const BOTTOM = 292;

// an ellipse's lower or upper half from left to right, as path data (no arcs)
const half = (cx, cy, rx, ry, up = false) => {
  const s = up ? -1 : 1;
  return `M${cx - rx} ${cy}C${cx - rx} ${cy + s * ry * 0.55} ${cx - rx * 0.55} ${cy + s * ry} ${cx} ${cy + s * ry}C${cx + rx * 0.55} ${cy + s * ry} ${cx + rx} ${cy + s * ry * 0.55} ${cx + rx} ${cy}`;
};
const tail = (d) => d.replace(/^M[^C]*/, ''); // the same half without its first move

// the rim: its top (a ring seen from above) and its round front, standing on the ground
const rimTop = oval(CX, RIM, RO, RYO);
const hole = oval(CX, RIM, RI, RYI);
const front = `M${CX - RO} ${RIM}L${CX - RO} ${FOOT}${tail(half(CX, FOOT, RO, RYO))}L${CX + RO} ${RIM}`;
const frontFill = `${half(CX, RIM, RO, RYO)}L${CX + RO} ${FOOT}${along(CX, FOOT, RO, RYO, 0, 180)}Z`;
/** Points along an ellipse from angle a0 to a1 (degrees, 0 = right, 90 = bottom), as L commands. */
function along(cx, cy, rx, ry, a0, a1, n = 12) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    d += `L${(cx + rx * Math.cos(t)).toFixed(1)} ${(cy + ry * Math.sin(t)).toFixed(1)}`;
  }
  return d;
}
const A = (Math.acos(RI / RO) * 180) / Math.PI; // where the shaft's sides meet the rim's round foot
// stone courses on the front of the rim, with staggered joints
const frontCourses = [138, 155].map((y) => half(CX, y, RO, RYO)).join('');
function joints() {
  const r = rng(7);
  let d = '';
  const rows = [[RIM, 138], [138, 155], [155, FOOT]];
  rows.forEach(([a, b], i) => {
    for (let k = 0; k < 6; k++) {
      const t = (k + (i % 2 ? 0.5 : 0) + 0.5) / 6.5;
      const x = CX - RO + 2 * RO * t + (r() - 0.5) * 6;
      const dy = RYO * Math.sqrt(Math.max(0, 1 - ((x - CX) / RO) ** 2));
      d += `M${x.toFixed(1)} ${(a + dy + 1).toFixed(1)}L${x.toFixed(1)} ${(b + dy - 1).toFixed(1)}`;
    }
  });
  return d;
}
// the stones on the rim's top: short cuts across the ring
const topJoints = [-150, -110, -70, -30, 20, 60, 100, 140, 180, 215, 250, 290]
  .map((a) => {
    const t = (a * Math.PI) / 180;
    return `M${(CX + RI * Math.cos(t)).toFixed(1)} ${(RIM + RYI * Math.sin(t)).toFixed(1)}L${(CX + RO * Math.cos(t)).toFixed(1)} ${(RIM + RYO * Math.sin(t)).toFixed(1)}`;
  })
  .join('');

// below the ground, the earth is cut away: the shaft goes down, round and dark, to the water
const [SL, SR] = [CX - RI, CX + RI];
const footY = FOOT + RYO * Math.sin((A * Math.PI) / 180);
const shaft = `M${SL} ${BOTTOM}L${SR} ${BOTTOM}${along(CX, FOOT, RO, RYO, A, 180 - A)}Z`;
const shaftSides = `M${SL} ${footY}L${SL} ${BOTTOM}M${SR} ${footY}L${SR} ${BOTTOM}`;
const wallsCut = `M${CX - RO} ${FOOT}L${CX - RO} ${BOTTOM}M${CX + RO} ${FOOT}L${CX + RO} ${BOTTOM}`;
const wallsFill = `M${CX - RO} ${BOTTOM}L${SL} ${BOTTOM}${along(CX, FOOT, RO, RYO, 180 - A, 180)}ZM${SR} ${BOTTOM}L${CX + RO} ${BOTTOM}${along(CX, FOOT, RO, RYO, 0, A)}Z`;
const wallCourses = [216, 236, 256, 276].map((y) => `M${CX - RO} ${y}L${SL} ${y}M${SR} ${y}L${CX + RO} ${y}`).join('') +
  [[208, 226], [246, 266]].map(([a, b]) => `M${CX - RO + 12} ${a}L${CX - RO + 12} ${b - 10}M${CX + RO - 12} ${a}L${CX + RO - 12} ${b - 10}`).join('');
// the round back wall, seen inside the cut: courses bending like the wall
const backCourses = [222, 244].map((y) => half(CX, y, RI, 10, true)).join('');
const water = `M${SL} 272C${SL} 266 ${CX - 44} 262 ${CX} 262C${CX + 44} 262 ${SR} 266 ${SR} 272L${SR} ${BOTTOM}L${SL} ${BOTTOM}Z`;
const waterTop = `M${SL} 272C${SL} 266 ${CX - 44} 262 ${CX} 262C${CX + 44} 262 ${SR} 266 ${SR} 272`;
const rings = oval(214, 276, 14, 3) + oval(214, 276, 28, 6);
const drip = 'M214 236c-2 4 -3.5 6 -3.5 8c0 3.5 7 3.5 7 0c0 -2 -1.5 -4 -3.5 -8Z';

// the earth around the shaft, cut away with a ragged edge, and the grass on top
const earthL = `M${CX - RO} ${FOOT - 4}L36 ${FOOT - 4}C30 204 42 230 32 258C28 274 36 286 42 ${BOTTOM}L${CX - RO} ${BOTTOM}Z`;
const earthR = `M${CX + RO} ${FOOT - 4}L364 ${FOOT - 4}C370 204 358 230 368 258C372 274 364 286 358 ${BOTTOM}L${CX + RO} ${BOTTOM}Z`;
const earthEdges = `M36 ${FOOT - 4}C30 204 42 230 32 258C28 274 36 286 42 ${BOTTOM}M364 ${FOOT - 4}C370 204 358 230 368 258C372 274 364 286 358 ${BOTTOM}`;
const ground = `M8 ${FOOT - 2}C30 ${FOOT - 5} 70 ${FOOT - 5} ${CX - RO} ${FOOT - 4}M${CX + RO} ${FOOT - 4}C330 ${FOOT - 5} 370 ${FOOT - 5} 392 ${FOOT - 2}`;
const grass = `M8 ${FOOT - 2}C30 ${FOOT - 5} 70 ${FOOT - 5} ${CX - RO} ${FOOT - 4}L${CX - RO} ${FOOT + 4}L12 ${FOOT + 4}ZM${CX + RO} ${FOOT - 4}C330 ${FOOT - 5} 370 ${FOOT - 5} 392 ${FOOT - 2}L388 ${FOOT + 4}L${CX + RO} ${FOOT + 4}Z`;

export default compose({
  title: 'Hop and Plop lean over the edge of an old stone well and look down at the dark water far below',
  seed: 5122,
  washes: [
    // the earth, cut away, and the grass
    { c: PAL.terracotta, o: 0.45, d: earthL + earthR },
    { c: PAL.ochre, o: 0.4, d: earthL + earthR },
    { c: PAL.green, o: 0.5, d: grass },
    // the stone rim above the ground and the cut walls below it
    { c: PAL.grey, o: 0.8, d: rimTop + hole + frontFill + wallsFill, rule: 'evenodd' },
    { c: PAL.slate, o: 0.25, d: frontFill },
    // the dark hole at the top, and the shaft going down: darker and darker, the water cut out
    { c: PAL.slate, o: 0.8, d: hole },
    { c: PAL.ink, o: 0.55, d: hole },
    { c: PAL.slate, o: 0.7, d: shaft + water, rule: 'evenodd' },
    { c: PAL.ink, o: 0.25, d: shaft + water, rule: 'evenodd' },
    { c: PAL.ink, o: 0.3, d: `M${SL} 226L${SR} 226L${SR} ${BOTTOM}L${SL} ${BOTTOM}Z${water}`, rule: 'evenodd' },
    // the water, and a drop falling into it
    { c: PAL.sky, o: 0.95, d: water },
    { c: PAL.slate, o: 0.35, d: water },
    { c: PAL.sky, o: 0.95, d: drip },
  ],
  lines: [rimTop, hole, front, shaftSides, wallsCut, earthEdges, ground, waterTop],
  fine: [
    frontCourses,
    joints(),
    topJoints,
    wallCourses,
    backCourses,
    rings,
    drip,
    // little stones and roots in the earth
    dot(56, 212, 3) + dot(346, 240, 3.5) + dot(60, 270, 2.5) + dot(340, 200, 2.5),
    'M46 192c6 4 10 10 12 18M350 266c-4 6 -6 12 -6 18',
    tufts([[20, FOOT - 3], [60, FOOT - 4], [340, FOOT - 4], [380, FOOT - 3]], 10, 13),
    hatch(44, 236, 76, 240, 4, 6, 20, 9),
    hatch(326, 216, 358, 220, 4, 6, 20, 10),
  ],
  parts: [place(hop({ mood: 'wow', look: [0.6, 1.8] }), HOP), place(plop({ mood: 'worried', look: [-0.6, 1.8] }), PLOP)],
});
