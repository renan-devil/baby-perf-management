import { PAL } from '../lib.mjs';
import { T_ARMS, T_LEGS, at, brush, compose, drops, handOf, kalaNag, place, ripples, toomai, trunkTip } from './characters.mjs';

// Toomai of the Elephants, 2: in the river, Little Toomai scrubs Kala Nag's side with a brush, while the
// big elephant curls his trunk back over his head and sprays water over them both.
const W = 237; // the water line
const KT = 'translate(262 262) scale(0.84)';
const BT = 'translate(90 262) scale(1.05)';
const [tx, ty] = at(...trunkTip('spray'), KT);
const [hx, hy] = at(...handOf(T_ARMS.scrub[1]), BT);
const water = `M0 ${W}C80 ${W - 3} 160 ${W + 3} 240 ${W}C300 ${W - 2} 360 ${W + 2} 400 ${W}`;

// the spray: arcs of water from the trunk tip, over Kala Nag's back and down onto Little Toomai
const ends = [[118, 150, 70], [170, 168, 58], [225, 160, 46], [280, 150, 34]];
const arcs = ends.map(([ex, ey, h]) => [[tx, ty], [(tx + ex) / 2, Math.min(ty, ey) - h], [ex, ey]]);
const q = ([a, c, e], t) => [0, 1].map((k) => (1 - t) * (1 - t) * a[k] + 2 * (1 - t) * t * c[k] + t * t * e[k]);
const r1 = (n) => Math.round(n * 10) / 10;
const spray = arcs.flatMap((arc, k) => [0.42, 0.58, 0.72, 0.85, 0.97].map((t, i) => [...q(arc, t).map(r1), 2.4 + ((i + k) % 3) * 0.45]));
const spout = arcs.map((arc) => {
  const [a, b, c] = [q(arc, 0.04), q(arc, 0.16), q(arc, 0.3)].map((p) => p.map(r1));
  return `M${a.join(' ')}Q${b.join(' ')} ${c.join(' ')}`;
});

export default compose({
  title: 'Little Toomai scrubs Kala Nag',
  seed: 4102,
  washes: [
    { c: PAL.sky, o: 0.62, d: `${water}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.18, d: `M0 ${W + 4}C100 ${W + 1} 200 ${W + 8} 400 ${W + 4}L400 ${W + 14}C200 ${W + 18} 100 ${W + 11} 0 ${W + 14}Z` },
  ],
  lines: [water],
  fine: [...spout, ripples([[30, 256, 24], [150, 266, 20], [236, 252, 26], [320, 270, 24], [370, 252, 20], [70, 282, 22], [200, 286, 22], [300, 290, 18], [70, 246, 16], [112, 246, 14]])],
  parts: [
    place(kalaNag({ trunk: 'spray', wade: 30, look: [-1.4, -0.4] }), KT),
    place(toomai({ arms: T_ARMS.scrub, legs: T_LEGS.wade, mood: 'laugh' }), BT),
    place(brush(), `translate(${hx} ${hy}) rotate(-26)`),
    drops(spray),
  ],
});
