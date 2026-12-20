import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, drops, oval, place, planeTree, short, tall } from './characters.mjs';

// The Travellers and the Plane Tree, 1 (cover): the two travellers (the tall thin friend and the short
// round friend of The Bear and the Two Travellers) trudge along a hot, dusty road under a blazing sun,
// wiping their brows, while a big leafy plane tree waits ahead with a cool pool of shade beneath it.
const TALLT = 'translate(92 272) scale(0.9)';
const SHORTT = 'translate(180 276) scale(0.9)';
const TREET = 'translate(294 238) scale(0.54)';

const sun = oval(58, 52, 24, 24);
// the dusty road, wide at the front and narrowing towards the tree
const road = 'M0 250C80 246 170 246 250 242C290 240 330 238 380 238L400 240L400 300L0 300Z';
const roadEdge = 'M0 250C40 248 60 248 76 248M124 247C140 247 150 247 160 247M202 246C220 245 236 243 252 242';
const ground = 'M0 236C100 232 220 236 400 232L400 300L0 300Z';
// heat: wavy shimmer over the road
const shimmer = 'M232 228q-4 -5 0 -10t0 -10M246 224q-4 -5 0 -10t0 -10M20 214q-4 -5 0 -10t0 -10';
// dust puffs at their heels
const dust = oval(62, 270, 14, 6) + oval(152, 274, 12, 5);

export default compose({
  title: 'The Travellers and the Plane Tree',
  seed: 4417,
  washes: [
    { c: PAL.ochre, o: 0.25, d: 'M0 0L400 0L400 236L0 236Z' },
    { c: PAL.green, o: 0.25, d: ground },
    { c: PAL.ochre, o: 0.5, d: road },
    { c: PAL.terracotta, o: 0.2, d: road },
    { c: PAL.slate, o: 0.45, d: oval(294, 242, 80, 11) },
    { c: PAL.ochre, o: 0.9, d: sun },
    { c: PAL.terracotta, o: 0.35, d: sun },
    { c: PAL.grey, o: 0.45, d: dust },
  ],
  lines: [roadEdge, sun],
  fine: [
    rays(58, 52, 32, 50, 12, 3),
    shimmer,
    dust,
    hatch(20, 292, 380, 292, 9, 5, 160, 3),
    tufts([[12, 240], [236, 238], [384, 236]], 8, 5),
  ],
  parts: [
    place(planeTree({ face: 'asleep' }), TREET),
    place(tall({ mood: 'hot', arms: 'wipe', legs: 'walk' }), TALLT),
    place(drops([[-26, -196, 8], [-34, -176, 6]]), TALLT),
    place(short({ mood: 'hot', arms: 'wipe' }), SHORTT),
    place(drops([[44, -124, 8], [-26, -118, 6]]), SHORTT),
  ],
});
