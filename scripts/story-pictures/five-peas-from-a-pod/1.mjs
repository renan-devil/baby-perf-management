import { PAL } from '../lib.mjs';
import { POD_CUT, POD_PEAS, POD_R, compose, leaf, pea, place, pod, sun, tendril } from './characters.mjs';

// Five Peas from a Pod, 1 (cover): five little green peas sit in a row in their open pod, high on
// the pea plant, and peep out at the warm sunshine.
const P = 'translate(224 182) scale(1.2)';
// the plant's stem comes up from below, holds the pod by its stalk and climbs on up
const stem = 'M34 300C30 262 44 222 52 182C58 150 46 118 58 84C64 64 76 48 90 36';
const stemWash = `${stem}C92 40 80 52 62 86C52 118 64 150 56 184C48 224 36 262 40 300Z`;

export default compose({
  title: 'Five peas in a pod',
  seed: 571,
  washes: [{ c: PAL.green, o: 0.9, d: stemWash }],
  lines: [stem],
  parts: [
    place(sun(24), 'translate(318 66)'),
    place(leaf(46), 'translate(44 246) rotate(200)'),
    place(leaf(40), 'translate(40 236) rotate(-35)'),
    place(leaf(38), 'translate(56 128) rotate(-30)'),
    place(leaf(34), 'translate(54 112) rotate(205)'),
    place(leaf(26), 'translate(80 50) rotate(-55)'),
    place(tendril(1.6, 1), 'translate(60 96)'),
    place(tendril(1.4, 1), 'translate(40 210) scale(-1 1)'),
    place(pod(), P),
    ...POD_PEAS.map(([x, y], i) => place(pea({ r: POD_R, look: [2.2, -2.2], cut: POD_CUT[i] }), `${P} translate(${x} ${y})`)),
  ],
});
