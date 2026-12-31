import { PAL, tufts } from '../lib.mjs';
import { K_MOUTH, ROOF_Y, at, compose, house, kid, kidHeadT, place, wolfSitting } from './characters.mjs';

// The Kid and the Wolf, 2: "Bleeeh!" Up on the roof, the little Kid sticks out her pink tongue and
// shouts rude names at the Wolf. The big grey Wolf just sits down on the grass below the house, his
// ears relaxed, looks up at her and gives a slow, sleepy smile.
const HOUSE = 'translate(28 250) scale(0.9)';
const TILT = 22;
const KID = `translate(150 ${250 + ROOF_Y * 0.9}) scale(1.3)`;
const WOLF = 'translate(292 262) scale(-0.86 0.86)';
const [mx, my] = at(K_MOUTH[0], K_MOUTH[1], `${KID} ${kidHeadT(TILT)}`);

const ground = 'M0 250C90 248 200 252 280 254C330 256 370 256 400 255';

export default compose({
  title: 'Bleeeh! The Kid sticks out her tongue at the Wolf',
  seed: 9302,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.2, d: 'M300 40C310 20 346 20 354 36C370 32 382 44 372 56C344 62 312 60 300 40Z' },
  ],
  lines: [ground],
  fine: [
    'M300 40C310 20 346 20 354 36C370 32 382 44 372 56',
    tufts([[12, 262], [60, 286], [214, 256], [380, 290], [150, 292]], 10, 5),
    // the shout: little bursts of lines flying out of her open mouth
    `M${mx + 8} ${my - 10}l14 -8M${mx + 12} ${my}l18 0M${mx + 8} ${my + 10}l14 8`,
    `M${mx + 30} ${my - 22}l10 -6M${mx + 38} ${my - 2}l12 0M${mx + 32} ${my + 18}l10 6`,
  ],
  parts: [place(house(), HOUSE), place(wolfSitting({ tilt: -40 }), WOLF), place(kid({ mood: 'bleh', tilt: TILT }), KID)],
});
