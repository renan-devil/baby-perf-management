import { PAL, hatch } from '../lib.mjs';
import { ARMS, androcles, compose, lion, lionPoint, place } from './characters.mjs';

// Androcles and the Lion, 4: Androcles kneels by the Lion, takes the hurt paw gently in his hands and
// pulls out a long thorn. The Lion lies quite still and watches him.
const GROUND = 268;
const LS = 1.5;
const LT = `translate(162 ${GROUND}) scale(${LS})`;
const [px, py] = lionPoint(288, 247).map((v, i) => (i ? GROUND + v * LS : 162 + v * LS)); // the pad
const AS = 1.3;
const AX = px + 76; // where Androcles kneels
const hx = AX - 40 * AS; // his hand
const hy = GROUND - 34 * AS;
// the rock of the cave round the edge
const frame = 'M0 0L400 0L400 300L0 300Z';
const inside = 'M10 300C0 160 70 40 200 30C330 22 400 140 396 300Z';
const insideEdge = 'M10 300C0 160 70 40 200 30C330 22 400 140 396 300';
const floor = `M0 ${GROUND}C120 ${GROUND - 2} 260 ${GROUND + 2} 400 ${GROUND}`;
// the thorn, just pulled out, held up in his fingers
const thorn = `M${hx - 5} ${hy - 3}L${px + 6} ${py - 12}L${hx + 4} ${hy + 4}Z`;
const pop = `M${px - 4} ${py - 16}l-6 -6M${px + 2} ${py - 20}l0 -8M${px - 10} ${py - 8}l-8 -2`;
const reach = [[11, -88, 8], [30, -68, 7], [40, -48, 7]];

export default compose({
  title: 'Androcles pulls out the thorn',
  seed: 3404,
  washes: [
    { c: PAL.grey, o: 0.6, d: `${frame}${inside}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.15, d: `${frame}${inside}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.ink, o: 0.7, d: thorn },
  ],
  lines: [insideEdge, floor, thorn],
  fine: [hatch(40, 284, 360, 288, 10, 6, 160, 5), pop],
  parts: [
    place(lion({ pose: 'lie', mood: 'calm', look: [3, 2], reach: true }), LT),
    place(androcles({ legs: 'kneel', mood: 'happy', look: 1.5, tilt: 6, arms: [ARMS.knee, reach] }), `translate(${AX} ${GROUND}) scale(${-AS} ${AS})`),
  ],
});
