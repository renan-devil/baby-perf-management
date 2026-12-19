import { PAL, rays, tufts } from '../lib.mjs';
import { CH_LEGS, child, compose, giant, limb, oval, place } from './characters.mjs';

// The Selfish Giant, 8: "How selfish I have been!" The Giant takes his great axe and knocks down
// the high wall, crash! Stones fly, and through the broken gap the children come running back into
// the garden.
const CH_ARMS_RUN = [
  [[-10, -52, 6.5], [-20, -60, 6], [-26, -72, 6]],
  [[10, -52, 6.5], [20, -46, 6], [28, -40, 6]],
];
const G = 'translate(112 290) scale(0.82)';
const grass = 'M0 252C100 246 300 246 400 252L400 300L0 300Z';

// what is left of the high wall: two broken stumps of grey stone, with ragged stepped edges
const parts = [
  [[246, 252], [246, 166], [262, 166], [262, 132], [298, 132], [298, 156], [310, 156], [310, 200], [320, 200], [320, 252]],
  [[352, 252], [352, 208], [362, 208], [362, 170], [372, 170], [372, 128], [404, 128], [404, 252]],
];
const poly = (p) => `M${p.map(([x, y]) => `${x} ${y}`).join('L')}`;
const inside = (p, x, y) => {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
let courses = '';
let joints = '';
for (const p of parts) {
  for (let row = 0, y = 232; y > 120; y -= 20, row++) {
    const xs = [];
    for (let x = 240; x <= 404; x++) if (inside(p, x, y - 0.5) && inside(p, x, y + 0.5)) xs.push(x);
    if (xs.length > 4) courses += `M${xs[0]} ${y}L${xs[xs.length - 1]} ${y}`;
    for (let x = 252 + (row % 2) * 16; x < 404; x += 32) if (inside(p, x, y + 10) && inside(p, x - 3, y + 10) && inside(p, x + 3, y + 10)) joints += `M${x} ${y}L${x} ${y + 20}`;
  }
}
const coping = 'M258 126L302 126L302 134L258 134ZM368 122L404 122L404 130L368 130Z';

// the axe, in the Giant's own coordinates: a long handle in his two hands, the big blade biting the wall
const handle = limb([[60, -150, 10], [130, -168, 10], [172, -178, 9]]);
const blade = 'M158 -214C186 -220 206 -200 206 -174C206 -150 190 -134 168 -136L166 -160L162 -188Z';
const axe = place(
  {
    lines: [handle, blade],
    fine: ['M174 -200C188 -196 196 -184 196 -172'],
    washes: [{ c: PAL.terracotta, o: 0.85, d: `${handle}Z` }, { c: PAL.slate, o: 0.6, d: blade }, { c: PAL.grey, o: 0.6, d: blade }],
  },
  G,
);
// flying stones and rubble
const flying = [[232, 104, 9, 7], [268, 86, 7, 6], [216, 132, 6, 5], [298, 100, 6, 5], [320, 122, 5, 4]].map(([x, y, a, b]) => oval(x, y, a, b)).join('');
const rubble = [[328, 248, 12, 7], [342, 252, 9, 6], [300, 256, 10, 6]].map(([x, y, a, b]) => oval(x, y, a, b)).join('');
const whoosh = 'M222 90l-10 -8M252 72l-4 -10M204 120l-12 -2M306 86l6 -8';

export default compose({
  title: 'Down comes the wall',
  seed: 508,
  washes: [
    { c: PAL.green, o: 0.5, d: grass },
    ...parts.map((p) => ({ c: PAL.grey, o: 0.7, d: `${poly(p)}Z` })),
    ...parts.map((p) => ({ c: PAL.slate, o: 0.25, d: `${poly(p)}Z` })),
    { c: PAL.slate, o: 0.45, d: coping },
    { c: PAL.grey, o: 0.75, d: flying + rubble },
    { c: PAL.slate, o: 0.25, d: flying + rubble },
  ],
  lines: [...parts.map(poly), coping, flying, rubble],
  fine: [courses, joints, whoosh, rays(258, 150, 18, 34, 8, 9, 120), tufts([[30, 256], [384, 270], [180, 296]], 8, 21)],
  parts: [
    place(
      giant({
        mood: 'kind',
        tilt: 6,
        arms: [
          [[-52, -170, 24], [-34, -126, 22], [24, -124, 21], [62, -148, 20]],
          [[52, -170, 24], [84, -168, 22], [112, -164, 21]],
        ],
      }),
      G,
    ),
    axe,
    place(child({ kind: 'bob', mood: 'laugh', legs: CH_LEGS.run, arms: CH_ARMS_RUN }), 'translate(338 270) scale(-0.72 0.72)'),
    place(child({ kind: 'boy', mood: 'laugh', legs: CH_LEGS.run, arms: CH_ARMS_RUN }), 'translate(226 294) scale(-0.86 0.86)'),
  ],
});
