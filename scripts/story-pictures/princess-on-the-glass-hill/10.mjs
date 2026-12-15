import { PAL, rays } from '../lib.mjs';
import { L_ARMS, P_ARMS, apple, at, compose, greyCoat, lad, merge, place, princess, sparkles, speed } from './characters.mjs';

// The Princess on the Glass Hill, 10: in the palace, Espen pulls off his old grey coat and flings it
// away; underneath, his golden armour shines like the sun, and he holds out the three golden apples
// to the happy Princess. It's him! It's the golden knight!
const G = 270;
const ES = 1.34;
const ET = `translate(126 ${G}) scale(${ES})`;
const PT = `translate(306 ${G}) scale(1.32)`;
// the three apples on his open hand
const [hx, hy] = at(42, -86, ET);
const apples = merge(
  place(apple(7.5), `translate(${hx - 7} ${hy - 7})`),
  place(apple(7.5), `translate(${hx + 8} ${hy - 7})`),
  place(apple(7.5), `translate(${hx + 0.5} ${hy - 20})`),
);
// the coat, flying off from his raised hand
const [cx, cy] = at(-38, -116, ET);
const CT = `translate(${cx - 14} ${cy - 22}) rotate(-24) scale(0.95)`;
// the shine of his armour
const [sx, sy] = at(0, -70, ET);
// the palace: a floor, a red carpet and two pillars
const floor = `M0 ${G}L400 ${G}`;
const carpet = `M60 ${G}L340 ${G}L380 300L20 300Z`;
const pillar = (x) => `M${x} ${G}L${x} 34M${x + 24} ${G}L${x + 24} 34M${x - 6} 34L${x + 30} 34L${x + 30} 24L${x - 6} 24Z`;
const pillarFill = (x) => `M${x} ${G}L${x} 34L${x + 24} 34L${x + 24} ${G}Z`;

export default compose({
  title: 'It is the golden knight!',
  seed: 9110,
  washes: [
    { c: PAL.red, o: 0.55, d: carpet },
    { c: PAL.grey, o: 0.3, d: pillarFill(8) + pillarFill(368) },
    { c: PAL.ochre, o: 0.2, d: `M${sx - 70} ${sy}C${sx - 70} ${sy - 110} ${sx + 70} ${sy - 110} ${sx + 70} ${sy}C${sx + 70} ${sy + 90} ${sx - 70} ${sy + 90} ${sx - 70} ${sy}Z` },
  ],
  lines: [floor, pillar(8), pillar(368)],
  fine: ['M30 284l340 0', speed(cx + 2, cy + 14, 60, 3, 20, 10)],
  parts: [
    { once: [rays(sx, sy - 6, 92, 108, 16, 9, 6)] },
    place(greyCoat(), CT),
    place(lad({ armour: true, arms: L_ARMS.fling, mood: 'happy', look: [1, 0] }), ET),
    apples,
    place(princess({ arms: P_ARMS.clap, mood: 'laugh' }), PT),
    sparkles([[hx + 2, hy - 40, 6], [238, 60, 5], [60, 60, 5], [350, 120, 4]]),
  ],
});
