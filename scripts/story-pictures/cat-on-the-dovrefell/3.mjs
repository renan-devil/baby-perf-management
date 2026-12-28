import { PAL, zed } from '../lib.mjs';
import { bearAsleep, compose, fishBone, littleTroll, place, porridge, sausage, stove, table, TROLL_POSES } from './characters.mjs';

// The Cat on the Dovrefell, 3: the trolls crowd round the Christmas table, gobbling sausages and fish,
// throwing bones and spilling the porridge, while the big white bear sleeps under the warm stove.
const TOP = 196; // the table top
const S = 0.62; // the trolls behind the table, their waists just above its top
const behind = (x) => `translate(${x} ${TOP - 4}) scale(${S})`;
const CUT = 4 / S;
const SC = 0.55; // the troll standing on the table

export default compose({
  title: 'The trolls at the Christmas table',
  seed: 1225,
  washes: [{ c: PAL.ochre, o: 0.25, d: 'M0 254C100 252 300 252 400 254L400 300L0 300Z' }],
  fine: ['M10 284L80 284M120 292L200 292M250 286L330 286M350 294L392 294', zed(286, 207, 6), zed(299, 196, 7), zed(313, 185, 8)],
  parts: [
    place(stove({ pipeTop: -420, legH: 124 }), 'translate(318 266) scale(0.68)'),
    place(bearAsleep(), 'translate(326 266) scale(0.54)'),
    place(littleTroll({ arms: TROLL_POSES.munch, cut: CUT, look: [2, 0] }), behind(38)),
    sausage(38 + 24 * S, TOP - 4 - 70 * S, 60, 24, 8),
    place(littleTroll({ skin: PAL.ochre, coat: PAL.red, hair: PAL.terracotta, mood: 'oops', one: true, arms: TROLL_POSES.flingRest, cut: CUT, look: [-2, -1] }), behind(106)),
    fishBone(52, 96, -30),
    fishBone(26, 70, 20, 0.8),
    place(table(216), `translate(110 262) scale(1 ${(262 - TOP) / 70})`),
    porridge(140, TOP - 2),
    place(littleTroll({ skin: PAL.sky, coat: PAL.rose, hair: PAL.slate, arms: TROLL_POSES.hooray }), `translate(186 ${TOP - 44 * SC}) scale(${SC})`),
  ],
});
