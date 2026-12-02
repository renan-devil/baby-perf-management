import { PAL, hatch, tufts } from '../lib.mjs';
import { G_LEGS, H_LEGS, at, bird, compose, dot, gretel, hansel, oval, place, trunk } from './characters.mjs';

// Hansel and Gretel, 3: the children walk on into the forest while Hansel drops breadcrumbs behind
// him; but behind them three little birds peck up the crumbs, one by one.
const groundFill = 'M0 200C60 196 120 202 200 198C240 196 300 199 400 196L400 300L0 300Z';
const ground = 'M0 200C60 196 120 202 200 198C210 198 216 197 222 197M380 196L400 196';
const H = 'translate(268 282) scale(1.45)';
const G = 'translate(338 278) scale(1.45)';
// the crust in Hansel's hand behind him, and the crumbs he lets fall
const [hx, hy] = at(-30, -45, H);
const crust = oval(hx - 4, hy + 1, 7, 5);
const falling = [dot(hx - 6, hy + 14, 1.8), dot(hx - 3, hy + 26, 1.6), dot(hx - 8, hy + 38, 1.8)];
// the trail of crumbs on the ground, with gaps where the birds have eaten them
const crumbs = [
  [20, 280], [34, 286], [92, 282], [150, 286], [164, 281], [206, 284], [220, 280], [232, 286], [246, 282],
].map(([x, y]) => dot(x, y, 2));
// a crumb at the tip of each pecking beak
const B1 = 'translate(44 266) scale(1.9)';
const B2 = 'translate(112 268) scale(1.9)';
for (const t of [B1, B2]) {
  const [x, y] = at(22, -6.5, `${t} rotate(38 0 12)`);
  crumbs.push(dot(x + 1, y + 2, 2.2));
}

export default compose({
  title: 'Three little birds peck up the breadcrumbs',
  seed: 5103,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 0L400 0L400 22C380 32 350 24 330 32C300 40 260 28 230 34C190 40 150 28 110 34C70 40 30 28 0 32Z' },
    { c: PAL.green, o: 0.4, d: groundFill },
    { c: PAL.ochre, o: 0.9, d: crust + falling.join('') + crumbs.join('') },
    { c: PAL.terracotta, o: 0.4, d: crust },
  ],
  lines: [ground],
  fine: [crust, 'M' + (hx - 8) + ' ' + (hy - 1) + 'l4 2M' + (hx - 2) + ' ' + (hy - 2) + 'l1 3', ...falling, ...crumbs, hatch(10, 230, 200, 236, 10, 7, 160, 3), tufts([[16, 202], [160, 202], [384, 200], [372, 292], [120, 294]], 10, 7)],
  parts: [
    trunk(30, -10, 202, 26, 1),
    trunk(118, -10, 200, 14, 2),
    trunk(196, -10, 198, 18, 3),
    trunk(388, -10, 198, 22, 4),
    place(bird({ c: PAL.terracotta, pose: 'peck' }), B1),
    place(bird({ c: PAL.ochre, pose: 'peck' }), B2),
    place(bird({ c: PAL.slate }), 'translate(180 262) scale(1.9)'),
    place(
      hansel({
        mood: 'peep',
        legs: H_LEGS.walk,
        arms: [
          [[-13, -60, 7], [-22, -53, 6.5], [-30, -45, 6]],
          [[13, -60, 7], [17, -50, 6.5], [18, -40, 6]],
        ],
      }),
      H,
    ),
    place(gretel({ mood: 'happy', legs: G_LEGS.walk }), G),
  ],
});
