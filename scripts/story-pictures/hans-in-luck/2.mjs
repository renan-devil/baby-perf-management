import { PAL, hatch, tufts } from '../lib.mjs';
import { H_ARMS, H_LEGS, compose, hans, hansCap, horse, place } from './characters.mjs';

// Hans in Luck, 2: the horse gallops off down the road with its empty saddle, and Hans, who has
// flown off, has landed head first in the ditch with his legs in the air, dizzy. His cap lies in
// the grass. The same Hans as on the cover, turned upside down.
const ground = 'M0 238C30 236 52 238 64 240C82 246 92 284 126 288C160 290 176 252 192 242C220 236 300 240 400 236';
const ditch = 'M64 240C82 246 92 284 126 288C160 290 176 252 192 242C150 246 110 246 64 240Z';
const H = 'translate(128 118) rotate(176) scale(1.3)';

export default compose({
  title: 'Hans in Luck: into the ditch',
  seed: 43,
  washes: [
    { c: PAL.green, o: 0.32, d: 'M0 238C30 236 52 238 64 240C110 246 150 246 192 242C220 236 300 240 400 236L400 300L0 300Z' },
    { c: PAL.green, o: 0.6, d: ditch },
    { c: PAL.slate, o: 0.25, d: ditch },
    { c: PAL.ochre, o: 0.3, d: 'M204 300C226 270 244 252 252 240L330 238C330 256 340 280 352 300Z' },
  ],
  lines: [ground],
  fine: [
    hatch(220, 266, 390, 270, 6, 7, 165, 4),
    tufts([[20, 238], [58, 240], [196, 242], [380, 237]], 9, 5),
    tufts([[96, 270], [112, 284], [150, 284], [168, 266]], 7, 8),
    // dust puffs behind the horse's hooves, and speed lines
    'M222 232c-6 -6 -2 -14 6 -12c2 -8 14 -8 14 0c6 -2 10 6 4 10',
    'M330 232c-4 -5 0 -11 5 -9c2 -6 11 -5 10 1',
    'M196 196c-4 -4 -1 -10 4 -8c2 -6 10 -5 9 1',
    'M200 152l-18 0M206 166l-24 2M204 180l-16 0',
    // bump marks round Hans's head
    'M92 262l-10 -4M94 250l-10 -8M164 262l10 -4M162 250l10 -8',
  ],
  parts: [
    place(horse(), 'translate(300 236) rotate(-5) scale(0.55)'),
    place(hans({ mood: 'dizzy', arms: H_ARMS.up, legs: H_LEGS.kick, cap: false }), H),
    place(hansCap(), 'translate(206 236) rotate(18) scale(1.2)'),
  ],
});
