import { PAL, hatch, tufts } from '../lib.mjs';
import { ROOF_Y, compose, house, kid, place, wolf } from './characters.mjs';

// The Kid and the Wolf, 1 (cover): boing! The little white Kid has hopped right up onto the flat roof
// of the stone farmhouse. Down below, the big grey Wolf comes along the path, sniffing the ground,
// sniff, sniff, sniff, and the Kid leans over the edge and pulls a cheeky face at him.
const HOUSE = 'translate(28 250) scale(0.9)';
const KID = `translate(150 ${250 + ROOF_Y * 0.9}) scale(1.3)`;
const WOLF = 'translate(322 264) scale(-1.18 1.18)';

const ground = 'M0 250C90 248 200 252 280 254C330 256 370 256 400 255';
const path = 'M196 300C222 280 260 266 300 262C340 260 370 262 400 262';

export default compose({
  title: 'The Kid on the roof pulls a face at the Wolf',
  seed: 9301,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.35, d: `${path}L400 300Z` },
    { c: PAL.sky, o: 0.2, d: 'M290 50C300 30 336 30 344 46C360 42 372 54 362 66C334 72 302 70 290 50Z' },
  ],
  lines: [ground],
  fine: [
    path,
    'M290 50C300 30 336 30 344 46C360 42 372 54 362 66',
    tufts([[12, 262], [60, 286], [240, 256], [380, 290], [150, 292]], 10, 5),
    hatch(30, 282, 120, 282, 6, 6, 160, 3),
  ],
  parts: [place(house(), HOUSE), place(wolf({ head: 74 }), WOLF), place(kid({ mood: 'cheeky', tilt: 28 }), KID)],
});
