import { PAL, rng, tufts } from '../lib.mjs';
import { TOM_ARMS, WOLF_EAR, at, compose, fatWolf, oval, place, shout, tom } from './characters.mjs';

// Tom Thumb, 9: the wolf has eaten so much in the kitchen that he is as round as a barrel, and now
// he is stuck halfway in the drain hole of the stone wall, his fat tummy jammed in it, his front
// paws dangling. Tom stands in the wolf's ear, shouting with both hands cupped: "Father! Mother!"
const HOLE = [200, 204];
const WOLF = `translate(${HOLE[0]} ${HOLE[1]}) scale(1.4)`;
const [ex, ey] = at(...WOLF_EAR, WOLF);
// Tom stands in the ear, its rim round his waist
const TOM = `translate(${ex + 4} ${ey + 4}) rotate(10) scale(1.2)`;

// the kitchen's stone wall: rows of rounded stones, none drawn across the wolf
const r = rng(9);
const stones = [];
for (let row = 0; row < 9; row++) {
  const y = 2 + row * 28;
  for (let x = (row % 2) * -22; x < 400; x += 44) {
    const w = 36 + r() * 6;
    const cx = x + w / 2;
    const cy = y + 12;
    const inside = (ox, oy, rx, ry) => ((cx - ox) / rx) ** 2 + ((cy - oy) / ry) ** 2 < 1;
    if (inside(HOLE[0], HOLE[1] + 8, 104, 84) || inside(202, 128, 66, 66) || inside(ex + 10, ey - 36, 46, 52)) continue;
    stones.push(`M${x + 6} ${y}L${x + w - 6} ${y}Q${x + w} ${y} ${x + w} ${y + 6}L${x + w} ${y + 18}Q${x + w} ${y + 24} ${x + w - 6} ${y + 24}L${x + 6} ${y + 24}Q${x} ${y + 24} ${x} ${y + 18}L${x} ${y + 6}Q${x} ${y} ${x + 6} ${y}Z`);
  }
}
const stoneD = stones.join('');
// the dark hole, showing round the sides and bottom of his jammed tummy (its top is hidden behind
// his head and shoulders)
const half = (cx, cy, rx, ry) =>
  `C${cx - rx} ${cy + ry * 0.55} ${cx - rx * 0.55} ${cy + ry} ${cx} ${cy + ry}C${cx + rx * 0.55} ${cy + ry} ${cx + rx} ${cy + ry * 0.55} ${cx + rx} ${cy}`;
const [hx, hy] = [HOLE[0], HOLE[1] + 8];
const hole = `M${hx - 82} ${hy - 30}L${hx - 82} ${hy}${half(hx, hy, 82, 70)}L${hx + 82} ${hy - 30}`;
const ring = `${hole}L${hx + 64} ${hy - 30}L${hx + 64} ${hy}C${hx + 64} ${hy + 31} ${hx + 35} ${hy + 56} ${hx} ${hy + 56}C${hx - 35} ${hy + 56} ${hx - 64} ${hy + 31} ${hx - 64} ${hy}L${hx - 64} ${hy - 30}Z`;

export default compose({
  title: 'Tom Thumb: the wolf stuck in the drain hole',
  seed: 79,
  washes: [
    { c: PAL.grey, o: 0.5, d: stoneD },
    { c: PAL.ochre, o: 0.2, d: stoneD },
    { c: PAL.ochre, o: 0.18, d: 'M0 0L400 0L400 270L0 270Z' },
    { c: PAL.ink, o: 0.85, d: ring },
    { c: PAL.green, o: 0.4, d: 'M0 270L400 270L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.5, d: oval(ex + 10, ey - 36, 32, 36) },
  ],
  lines: ['M0 270L400 270', hole],
  fine: [
    stoneD,
    // "FATHER! MOTHER!": big shout marks from Tom
    shout(ex + 22, ey - 46, -30, 14, 38, 4, 70),
    shout(ex + 22, ey - 46, -30, 44, 54, 3, 50),
    // the wolf's worry: little sweat drops and strain marks round the hole
    'M112 150l-10 -6M110 170l-12 0M290 150l10 -6M292 170l12 0',
    tufts([[20, 270], [90, 270], [320, 270], [380, 270]], 8, 5),
  ],
  parts: [place(fatWolf(), WOLF), place(tom({ mood: 'shout', arms: TOM_ARMS.shout, upper: true }), TOM)],
});
