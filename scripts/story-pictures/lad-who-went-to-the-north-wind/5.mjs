import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { I_ARMS, I_LEGS, L_ARMS, at, clothHanging, compose, innkeeper, lad, place, stick } from './characters.mjs';

// The Lad who went to the North Wind, 5: "Stick, tickle!" The magic stick dances in the air and
// tickles the greedy innkeeper, who is doubled up with laughter and holds out the tablecloth to give
// it back, while the Lad watches with his arms folded and a big grin.
// The innkeeper is mirrored so he holds the cloth out towards the Lad, and bent forward laughing.
const I = 'translate(158 266) rotate(8) scale(-1.45 1.45)';
const L = 'translate(340 262) scale(1.4)';
const [hx, hy] = at(-48, -70, I); // the innkeeper's outstretched hand, holding the cloth
const [px, py] = at(31, -64, I); // his ribs, where the stick tickles him
const S = `translate(${px - 4} ${py}) rotate(-50) scale(1) translate(0 -55)`;
const [t1x, t1y] = at(-14, -104, I); // beside his eyes, for tears of laughter
const [t2x, t2y] = at(14, -104, I);

/** A short arc of the circle (cx, cy, r) from angle a0 to a1 (degrees). */
const arc = (cx, cy, r, a0, a1) => {
  const k = Math.PI / 180;
  const p = (a, s = 1) => `${(cx + Math.cos(a * k) * r * s).toFixed(1)} ${(cy + Math.sin(a * k) * r * s).toFixed(1)}`;
  return `M${p(a0)}Q${p((a0 + a1) / 2, 1 / Math.cos(((a1 - a0) / 2) * k))} ${p(a1)}`;
};
// the stick wiggling (motion arcs around its top), and tears of laughter
const [sx, sy] = at(0, -50, S);
const wiggle = arc(sx, sy, 20, 230, 270) + arc(sx, sy, 28, 235, 265) + arc(sx, sy, 20, 50, 90) + arc(sx, sy, 28, 55, 85);
const drop = (x, y) => `M${x} ${y}c-3 4 -3 7 0 7c3 0 3 -3 0 -7Z`;
const tears = drop(t1x, t1y) + drop(t2x, t2y) + drop(t2x + 5, t2y + 12);

export default compose({
  title: 'The stick tickles the innkeeper',
  seed: 75,
  washes: [
    { c: PAL.green, o: 0.4, d: 'M0 258C80 252 160 254 240 258C300 261 350 254 400 258L400 300L0 300Z' },
    { c: PAL.sky, o: 0.8, d: tears },
  ],
  lines: ['M0 258C40 255 60 255 76 256M196 258C260 261 300 256 400 258'],
  fine: [
    wiggle,
    tears,
    rays(px, py, 10, 20, 7, 8, -20),
    hatch(20, 278, 170, 282, 12, 6, 160, 3),
    hatch(240, 282, 390, 278, 10, 6, 160, 4),
    tufts([[20, 256], [210, 259], [388, 258], [60, 284], [250, 290]], 9, 5),
  ],
  parts: [
    place(clothHanging(), `translate(${hx} ${hy + 1}) scale(1.25)`),
    place(innkeeper({ mood: 'laugh', tilt: -10, arms: I_ARMS.giveBack, legs: I_LEGS.wobble }), I),
    place(stick(), S),
    place(lad({ mood: 'grin', arms: L_ARMS.crossed }), L),
  ],
});
