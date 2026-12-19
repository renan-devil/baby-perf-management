import { PAL, tufts } from '../lib.mjs';
import { at, compose, cup, guest, oval, place, tittlemouse, toad } from './characters.mjs';

// The Tale of Mrs. Tittlemouse, 5: the party. Mr. Jackson is far too big for the little door, so he
// sits outside on the grass, and Mrs. Tittlemouse hands him a tiny cup of honeydew out of her round
// window, while her friends in party hats peep out of the door under the bunting.
const GROUND = 272;
const WIN = [134, 172, 46]; // the round window: centre and radius
const SILL = 212;
const MOUSE = 'translate(124 242) scale(1.04)';
const TOAD = 'translate(298 272) scale(1.04)';
const [px, py] = at(60, -58, MOUSE);
const CUP = `translate(${px + 6} ${py + 3}) scale(1.7)`;

// The bank under the hedge: a big earthy mound on the left, the hedge on top, the grass in front.
const bank = 'M0 300L0 60C40 40 110 34 160 50C196 64 212 110 214 180C215 220 208 250 210 276L0 276Z';
const bankEdge = 'M0 60C40 40 110 34 160 50C196 64 212 110 214 180C215 220 208 250 210 276';
const hedge = 'M0 66C-6 40 16 22 36 30C44 10 74 6 88 22C104 6 136 10 144 30C164 22 186 34 184 54C200 54 216 68 210 86C198 74 180 64 164 56C120 40 60 40 0 66Z';
const leaves = 'M24 40q6 -6 12 0M60 26q6 -6 12 0M104 24q6 -6 12 0M146 38q6 -6 12 0M182 62q6 -6 12 0';
const grass = `M0 ${GROUND}C100 ${GROUND - 4} 300 ${GROUND - 4} 400 ${GROUND}L400 300L0 300Z`;

// The round window, its frame and sill (the wall below the sill hides the rest of her), and the door.
const [wx, wy, wr] = WIN;
const win = oval(wx, wy, wr, wr);
const frame = oval(wx, wy, wr + 6, wr + 6);
const sill = `M${wx - wr - 6} ${SILL}L${wx + wr + 12} ${SILL}L${wx + wr + 8} ${SILL + 8}L${wx - wr - 2} ${SILL + 8}Z`;
const below = `M${wx - wr} ${SILL + 8}L${wx + wr} ${SILL + 8}L${wx + wr} ${wy + wr}L${wx - wr} ${wy + wr}Z`;
const door = `M6 ${GROUND}L6 220C6 202 20 192 40 192C60 192 74 202 74 220L74 ${GROUND}Z`;
// bunting over the door: little flags on a string
const string = 'M2 178C22 190 54 190 76 178';
const flags = [[14, 184.5, PAL.red], [30, 187.5, PAL.ochre], [46, 187.5, PAL.sky], [62, 184.5, PAL.green]].map(([x, y, c]) => ({ c, o: 0.9, d: `M${x - 6} ${y}L${x + 6} ${y}L${x} ${y + 11}Z` }));

export default compose({
  title: 'Mrs. Tittlemouse gives a party',
  seed: 257,
  washes: [
    { c: PAL.green, o: 0.5, d: grass },
    { c: PAL.terracotta, o: 0.45, d: `${bank}${frame}${door}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: `${bank}${frame}${door}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.7, d: `${frame}${win}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.3, d: win },
    { c: PAL.terracotta, o: 0.45, d: below },
    { c: PAL.ochre, o: 0.4, d: below },
    { c: PAL.terracotta, o: 0.8, d: sill },
    { c: PAL.green, o: 0.85, d: hedge },
    { c: PAL.ochre, o: 0.3, d: door },
    ...flags,
  ],
  lines: [bankEdge, hedge, frame, sill, door],
  fine: [win, leaves, string, ...flags.map((fl) => fl.d), tufts([[384, GROUND], [236, GROUND + 4], [110, GROUND + 6]], 9, 5)],
  parts: [
    place(guest({ hat: PAL.red }), 'translate(16 268) scale(0.48)'),
    place(guest({ hat: PAL.sky }), 'translate(65 266) scale(-0.48 0.48)'),
    place(tittlemouse({ arms: 'offer', mood: 'happy', upper: true }), MOUSE),
    place(cup(), CUP),
    place(toad({ arms: 'reach', mood: 'grin', look: [-2.5, -0.5] }), TOAD),
  ],
});
