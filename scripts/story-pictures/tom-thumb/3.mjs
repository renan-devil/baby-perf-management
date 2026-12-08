import { PAL, hatch, tufts } from '../lib.mjs';
import { STRANGER_BRIM, TOM_ARMS, at, compose, dot, father, place, shout, stranger, tom } from './characters.mjs';

// Tom Thumb, 3: off go the two strangers with Tom riding on the brim of the tall one's wide hat. Tom
// stands on it, waving goodbye; far behind, small by the woodpile at the forest's edge, his father
// waves back.
const ST1 = 'translate(262 352) scale(1.3)';
const ST2 = 'translate(372 366) scale(1.18)';
const [bx, by] = at(...STRANGER_BRIM, ST1);
const TOM = `translate(${bx + 2} ${by - 3}) scale(-0.8 0.8)`;
const FA = 'translate(82 214) scale(0.4)';

const ground = 'M0 214C80 208 200 210 400 206';
// the woodpile: logs stacked with their round ends to us, and a chopping block with an axe in it
const logs = [[112, 206], [124, 206], [136, 206], [118, 196], [130, 196], [124, 186]].map(([x, y]) => dot(x, y, 6)).join('');
const rings = [[112, 206], [124, 206], [136, 206], [118, 196], [130, 196], [124, 186]].map(([x, y]) => dot(x, y, 2.4)).join('');
const block = 'M40 212L40 198C40 194 56 194 56 198L56 212Z';
const axe = 'M48 196L58 180M54 178L62 174L64 184L58 184Z';
const tree = (x, y, s) =>
  `M${x - 26 * s} ${y - 40 * s}C${x - 34 * s} ${y - 70 * s} ${x - 10 * s} ${y - 96 * s} ${x} ${y - 98 * s}C${x + 14 * s} ${y - 96 * s} ${x + 34 * s} ${y - 70 * s} ${x + 26 * s} ${y - 40 * s}C${x + 16 * s} ${y - 30 * s} ${x - 16 * s} ${y - 30 * s} ${x - 26 * s} ${y - 40 * s}Z`;
const trunks = [[22, 208, 0.9], [160, 206, 0.75], [196, 206, 0.6]];
const crowns = trunks.map(([x, y, s]) => tree(x, y, s)).join('');
const stems = trunks.map(([x, y, s]) => `M${x - 4 * s} ${y}L${x - 3 * s} ${y - 36 * s}M${x + 4 * s} ${y}L${x + 3 * s} ${y - 36 * s}`).join('');
const stemWash = trunks.map(([x, y, s]) => `M${x - 4 * s} ${y}L${x - 3 * s} ${y - 36 * s}L${x + 3 * s} ${y - 36 * s}L${x + 4 * s} ${y}Z`).join('');

export default compose({
  title: "Tom Thumb: riding on the stranger's hat",
  seed: 73,
  washes: [
    { c: PAL.green, o: 0.55, d: crowns },
    { c: PAL.terracotta, o: 0.7, d: stemWash },
    { c: PAL.green, o: 0.35, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.8, d: logs + block },
    { c: PAL.terracotta, o: 0.4, d: logs + block },
    { c: PAL.ochre, o: 0.45, d: `M${bx - 26} ${by - 26}a26 26 0 1 0 52 0a26 26 0 1 0 -52 0Z` },
  ],
  lines: [ground, crowns, logs, block],
  fine: [
    stems,
    rings,
    axe,
    // waving: little movement marks by Tom's hand and by his father's
    shout(bx - 16, by - 40, 200, 4, 11, 3, 60),
    shout(64, 152, 200, 3, 9, 3, 60),
    'M20 290c10 -6 20 -6 30 0M160 296c10 -6 20 -6 30 0',
    tufts([[30, 252], [130, 240], [150, 282]], 9, 6),
    hatch(20, 232, 180, 228, 6, 6, 165, 3),
  ],
  parts: [
    place(father({ arms: ['wave', 'down'], mood: 'happy', look: 0.6 }), FA),
    place(stranger('bowler', { mood: 'grin', look: -0.6, arms: ['down', 'down'], legs: ['walkB', 'walkF'] }), ST2),
    place(stranger('hat', { mood: 'grin', look: 0.6, arms: ['swingB', 'down'], legs: ['walkB', 'walkF'] }), ST1),
    place(tom({ arms: TOM_ARMS.wave, mood: 'happy', look: 0.5 }), TOM),
  ],
});
