import { PAL, rng } from '../lib.mjs';
import { ARMS, MILL_SPOUT, at, captain, compose, dot, f, fish, grains, limb, mill, place, waves } from './characters.mjs';

// Why the Sea Is Salt, 5: deep under the sea the little stone mill sits on the sandy bottom, still
// grinding, and a cloud of white salt curls up out of its spout. Two fish swim round it blowing
// bubbles, and far above, on the surface, the captain rows safely home in his little boat.
const S = 72; // the sea's surface
const M = 'translate(196 252) scale(1.7)';
const [sx, sy] = at(...MILL_SPOUT, M);
const sand = 'M0 244C60 236 120 246 200 240C280 234 340 244 400 238L400 300L0 300Z';
const sandLine = 'M0 244C60 236 120 246 200 240C280 234 340 244 400 238';

// the cloud of salt, puffing up and away from the spout
const r = rng(11);
const puffAt = [[sx + 6, sy - 6, 9], [sx + 14, sy - 20, 12], [sx + 20, sy - 38, 15], [sx + 18, sy - 60, 17], [sx + 26, sy - 84, 18], [sx + 40, sy - 108, 17], [sx + 58, sy - 126, 14]];
const puff = ([x, y, rr]) => {
  let d = '';
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = rr * (1 + (r() - 0.5) * 0.12);
    const [px, py] = [x + Math.cos(a) * k, y + Math.sin(a) * k * 0.8];
    if (!i) d += `M${f(px)} ${f(py)}`;
    else {
      const b = ((i - 0.5) / n) * Math.PI * 2;
      d += `Q${f(x + Math.cos(b) * rr * 1.3)} ${f(y + Math.sin(b) * rr * 1.04)} ${f(px)} ${f(py)}`;
    }
  }
  return `${d}Z`;
};
const cloud = puffAt.map(puff).join('');

/** A wavy strand of seaweed from (x, y) up h. */
const weed = (x, y, h, lean) => limb([[x, y, 9], [x + lean, y - h * 0.35, 8], [x - lean, y - h * 0.7, 7], [x + lean * 0.5, y - h, 5]]);
const weeds = [weed(40, 250, 110, 8), weed(64, 250, 70, -6), weed(346, 246, 96, -7), weed(372, 246, 130, 8)];
const bubbles = [[124, 150, 4], [130, 134, 3], [136, 118, 2.4], [156, 98, 3.6], [150, 86, 2.8], [150, 200, 2.6], [60, 120, 3]].map(([x, y, rr]) => dot(x, y, rr)).join('');
const star = 'M312 262l4 -10l4 10l10 0l-8 6l3 10l-9 -6l-9 6l3 -10l-8 -6Z';
const shell = 'M86 268C86 256 104 256 104 268Z';

// the little boat far above, the captain rowing it home
const boat = `M250 ${S - 6}L346 ${S - 6}L332 ${S + 10}L264 ${S + 10}Z`;
const oars = `M276 ${S - 16}L238 ${S + 14}M320 ${S - 16}L358 ${S + 14}`;

const F1 = 'translate(86 172) scale(1.4)';
const F2 = 'translate(186 104) scale(-1.3 1.3)';
const fishShapes = [place(fish(), F1), place(fish(), F2)].map((p) => p.washes[0].d).join('');
const C = `translate(298 ${S + 33}) scale(0.62)`;

export default compose({
  title: 'The mill grinds salt at the bottom of the sea',
  seed: 4035,
  washes: [
    { c: PAL.sky, o: 0.7, rule: 'evenodd', d: `M0 ${S}L400 ${S}L400 238C340 244 280 234 200 240C120 246 60 236 0 244Z${fishShapes}` },
    { c: PAL.slate, o: 0.2, rule: 'evenodd', d: `M0 150C100 144 300 156 400 148L400 238C340 244 280 234 200 240C120 246 60 236 0 244Z${fishShapes}` },
    { c: PAL.ochre, o: 0.55, d: sand },
    { c: PAL.green, o: 0.85, d: weeds.map((w) => `${w}Z`).join('') },
    { c: PAL.terracotta, o: 0.85, d: boat },
    { c: PAL.rose, o: 0.9, d: star },
    { c: PAL.rose, o: 0.7, d: shell },
  ],
  whites: `${cloud}${bubbles}`,
  lines: [sandLine, ...weeds, boat, waves(0, 250, S, 10, 5), waves(346, 400, S, 2, 5)],
  fine: [cloud, bubbles, oars, star, shell, 'M95 268l0 -9M90 266l-2 -7M100 266l2 -7', grains(sx + 4, sy - 140, sx + 70, sy, 40, 5)],
  parts: [
    place(captain({ mood: 'happy', arms: ARMS.table, upper: true }), C),
    place(mill(), M),
    place(fish(PAL.ochre), F1),
    place(fish(PAL.terracotta), F2),
  ],
});
