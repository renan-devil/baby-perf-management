import { PAL, hatch } from '../lib.mjs';
import { at, bareTree, compose, flakeField, footprints, glow, lantern, merge, place, rat, ratCall, stick } from './characters.mjs';

// The Wild Wood, 5: the Rat sets off into the snowy Wild Wood to find his friend. He holds his
// lantern up high in one paw and a big stick in the other, and follows the Mole's little footprints
// in the snow, calling: "Moly! Moly! Where are you?"
const RT = 'translate(268 270) scale(1.7)';

// the Rat's paws: the right one up high with the lantern, the left on his stick
const ratArms = [
  [
    [-14, -55, 6.5],
    [-24, -44, 6],
    [-28, -32, 5.5],
  ],
  [
    [14, -55, 6.5],
    [27, -66, 6],
    [30, -86, 5.5],
  ],
];
const walker = merge(
  stick(-28, -32, -34, 2),
  rat({ mood: 'happy', look: -1, arms: ratArms }),
  place(lantern(), 'translate(30 -86)'),
  ratCall({ side: -1 }),
);
const [lx, ly] = at(30, -66, RT);

// the Mole's little footprints, going away into the wood
const prints = footprints([
  [214, 286, 1.4],
  [178, 276, 1.3],
  [146, 268, 1.2],
  [118, 261, 1.1],
  [94, 255, 1],
  [74, 250, 0.9],
  [58, 246, 0.8],
]);
const ground = 'M0 240C100 234 300 244 400 236';

export default compose({
  title: 'The Rat goes looking',
  seed: 9405,
  washes: [
    { c: PAL.slate, o: 0.65, d: 'M-10 -10L410 -10L410 240L-10 240Z' },
    { c: PAL.grey, o: 0.3, d: 'M-10 -10L410 -10L410 240L-10 240Z' },
    { c: PAL.sky, o: 0.35, d: `${ground}L410 310L-10 310Z` },
    { c: PAL.slate, o: 0.2, d: `${ground}L410 310L-10 310Z` },
    ...glow(lx, ly + 6, 120, 0.3),
  ],
  lines: [ground],
  fine: [hatch(20, 292, 380, 294, 6, 5, 168, 55)],
  parts: [
    place(bareTree({ h: 210, w: 24, lean: 10, seed: 3 }), 'translate(40 246)'),
    place(bareTree({ h: 170, w: 18, lean: -8, seed: 8 }), 'translate(150 236)'),
    place(bareTree({ h: 230, w: 26, lean: -12, seed: 5 }), 'translate(372 244)'),
    prints,
    place(walker, RT),
    flakeField(0, 6, 400, 230, 30, 51),
  ],
});
