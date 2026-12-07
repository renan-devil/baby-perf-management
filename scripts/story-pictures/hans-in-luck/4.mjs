import { PAL, hatch, tufts } from '../lib.mjs';
import { GIRL_ARMS, H_ARMS, H_LEGS, PIG_COLLAR, at, compose, girl, goose, hans, pig, place } from './characters.mjs';

// Hans in Luck, 4: Hans holds out the fat pink pig's string to the girl, and she hands him her big
// white goose, held up in both arms; the pig trots over to her side. The same Hans as on the cover.
const H = 'translate(104 268) scale(1.5)';
const G = 'translate(306 268) scale(1.5)';
const PIG = 'translate(206 268) scale(1.05)';
const [sx, sy] = at(44, -76, H);
const [px, py] = at(PIG_COLLAR[0], PIG_COLLAR[1], PIG);

export default compose({
  title: 'Hans in Luck: a pig for a goose',
  seed: 53,
  washes: [
    { c: PAL.green, o: 0.32, d: 'M0 262C80 258 160 264 240 261C300 259 350 262 400 260L400 300L0 300Z' },
    { c: PAL.green, o: 0.18, d: 'M0 222C70 210 140 208 210 216C270 222 330 204 400 210L400 262L0 262Z' },
  ],
  lines: ['M0 266C80 262 160 268 240 265C300 263 350 266 400 264'],
  fine: [
    hatch(20, 282, 380, 284, 12, 7, 165, 4),
    tufts([[22, 264], [160, 266], [372, 264]], 9, 5),
    // the pig's string, from Hans's hand down to the knot round the pig's neck
    `M${sx} ${sy}C${sx + 10} ${sy + 30} ${px - 20} ${py - 10} ${px} ${py}`,
  ],
  parts: [
    place(pig(), PIG),
    place(hans({ mood: 'happy', tilt: 4, arms: H_ARMS.offer, legs: H_LEGS.stand }), H),
    place(girl({ mood: 'happy', tilt: -4, arms: GIRL_ARMS.give, front: place(goose(), 'translate(-36 -56) scale(-0.74 0.74)') }), G),
  ],
});
