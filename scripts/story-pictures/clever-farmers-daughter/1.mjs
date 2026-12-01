import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { D_ARMS, F_ARMS, at, compose, daughter, farmer, mortar, oval, place, spade } from './characters.mjs';

// The Clever Farmer's Daughter, 1 (cover): in their little meadow at the edge of the forest, the
// farmer digs with his spade while his daughter lifts a shining golden mortar out of the earth.
const ground = 'M0 254C80 252 160 256 240 254C310 252 360 255 400 254';
const hole = oval(226, 259, 30, 7);
const heap = 'M164 256C168 244 182 240 192 246C196 249 198 252 199 256Z';
const lumps = 'M172 250l3 -2M182 245l3 1M188 250l3 -1';
// the edge of the forest: a round tree on each side, far behind
const treeL = 'M8 200C-4 184 2 160 20 156C24 136 52 132 60 150C80 148 88 170 78 186C84 200 70 214 54 210C40 218 18 214 8 200Z';
const trunkL = 'M36 210L34 254M44 210L46 254';
const treeR = 'M336 196C324 182 330 160 348 158C354 140 380 138 388 154C404 154 410 174 404 188C406 200 394 210 380 206C366 214 346 210 336 196Z';
const trunkR = 'M364 206L362 254M372 206L374 254';
const FT = 'translate(112 256) scale(1.12)';
const DT = 'translate(296 256) scale(1.25)';
const MT = `${DT} translate(0 -112)`;
const [mx, my] = at(0, -12, MT);
// little clods of earth falling from the mortar
const clods = [[-12, 6], [-4, 14], [6, 9], [13, 18]].map(([x, y]) => `M${mx + x - 2} ${my + y}l2 -2l2 2l-2 1.6Z`).join('');

export default compose({
  title: 'A golden mortar in the meadow',
  seed: 4101,
  washes: [
    { c: PAL.green, o: 0.45, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.5, d: treeL + treeR },
    { c: PAL.terracotta, o: 0.6, d: 'M34 210L36 254L46 254L44 210ZM362 206L364 254L374 254L372 206Z' },
    { c: PAL.terracotta, o: 0.55, d: heap },
    { c: PAL.ink, o: 0.55, d: hole },
    { c: PAL.ochre, o: 0.35, d: oval(mx, my - 18, 54, 46) },
  ],
  lines: [ground, treeL, trunkL, treeR, trunkR, hole, heap],
  fine: [
    lumps,
    clods,
    rays(mx, my - 16, 36, 54, 14, 7),
    hatch(20, 278, 160, 278, 8, 6, 165, 2),
    hatch(250, 282, 380, 282, 8, 6, 165, 5),
    tufts([[10, 255], [150, 256], [330, 254], [392, 254], [76, 254]], 10, 4),
    'M22 172q5 4 10 0M48 160q5 4 10 0M352 170q5 4 10 0M376 162q5 4 10 0',
  ],
  parts: [
    place(spade(), `${FT} translate(26 2) rotate(6)`),
    place(farmer({ arms: F_ARMS.dig, mood: 'happy' }), FT),
    place(daughter({ arms: D_ARMS.lift, mood: 'wow' }), DT),
    place(mortar(), MT),
  ],
});
