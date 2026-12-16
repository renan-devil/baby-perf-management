import { PAL, hatch } from '../lib.mjs';
import { wool } from '../boy-who-cried-wolf/characters.mjs';
import { compose, dot, lion, place } from './characters.mjs';

// Androcles and the Lion, 7: the Lion has been caught too. He sits sadly in a wooden cage on a cart,
// pulled along a dusty road towards the city.
const GROUND = 272;
const road = `M0 ${GROUND - 26}C120 ${GROUND - 30} 280 ${GROUND - 22} 400 ${GROUND - 28}L400 300L0 300Z`;
const roadEdge = `M0 ${GROUND - 26}C120 ${GROUND - 30} 280 ${GROUND - 22} 400 ${GROUND - 28}`;
const FLOOR = 214; // the cart's floor, where the Lion sits
const X0 = 96;
const X1 = 296;
const TOP = 66;
const frame = `M${X0} ${FLOOR}L${X0} ${TOP}L${X1} ${TOP}L${X1} ${FLOOR}`;
const bed = `M${X0 - 10} ${FLOOR}L${X1 + 10} ${FLOOR}L${X1 + 10} ${FLOOR + 14}L${X0 - 10} ${FLOOR + 14}Z`;
const BARS = [126, 154, 236, 266];
const bars = BARS.map((x) => `M${x} ${TOP}L${x} ${FLOOR}`).join('');
const barWash = [X0, ...BARS, X1].map((x) => `M${x - 3} ${TOP}L${x + 3} ${TOP}L${x + 3} ${FLOOR}L${x - 3} ${FLOOR}Z`).join('') + `M${X0} ${TOP - 4}L${X1} ${TOP - 4}L${X1} ${TOP + 5}L${X0} ${TOP + 5}Z`;
const topBeam = `M${X0 - 6} ${TOP - 6}L${X1 + 6} ${TOP - 6}`;
// two big wooden wheels with spokes
const wheel = (cx, cy, r) => {
  let spokes = '';
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    spokes += `M${(cx - Math.cos(a) * r).toFixed(1)} ${(cy - Math.sin(a) * r).toFixed(1)}L${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }
  return { rim: dot(cx, cy, r), hub: dot(cx, cy, 5), spokes };
};
const W1 = wheel(140, GROUND - 30, 30);
const W2 = wheel(252, GROUND - 30, 30);
// the shafts, going off to whoever pulls the cart
const shafts = `M${X1 + 10} ${FLOOR + 6}L400 ${FLOOR - 8}M${X1 + 10} ${FLOOR + 12}L400 ${FLOOR + 2}`;
// little puffs of dust behind the cart
const puffs = wool(78, 254, 16, 9, 7, 1.35) + wool(44, 244, 12, 7, 6, 1.35) + wool(18, 232, 8, 5, 5, 1.35);
const moving = 'M70 212l-30 0M64 196l-22 0M76 228l-26 0';

export default compose({
  title: 'The Lion in a cage',
  seed: 3707,
  washes: [
    { c: PAL.ochre, o: 0.5, d: road },
    { c: PAL.ochre, o: 0.35, d: puffs },
    { c: PAL.grey, o: 0.3, d: puffs },
    { c: PAL.terracotta, o: 0.7, d: barWash + bed },
    { c: PAL.ochre, o: 0.6, d: W1.rim + W2.rim },
    { c: PAL.terracotta, o: 0.5, d: `M${X1 + 10} ${FLOOR + 4}L400 ${FLOOR - 10}L400 ${FLOOR + 4}L${X1 + 10} ${FLOOR + 14}Z` },
  ],
  lines: [frame, topBeam, bed, bars, W1.rim, W2.rim, shafts, roadEdge],
  fine: [W1.hub, W2.hub, W1.spokes, W2.spokes, puffs, moving, 'M100 120l-4 0M292 160l4 0', hatch(10, 286, 390, 290, 12, 6, 160, 7)],
  parts: [place(lion({ pose: 'sit', mood: 'sad', look: [-2, 1.5] }), `translate(196 ${FLOOR}) scale(1)`)],
});
