import { PAL, hatch } from '../lib.mjs';
import { MOLE_ARMS, car, MORE_TOAD_ARMS, RAT_ARMS, BADGER_ARMS, badgerWow, compose, moleAstonished, place, ratWow, toadStubborn } from './characters.mjs';

// Mr Toad, 4: "Toad is sorry… aren't you, Toad?" A long, long pause. Then Toad folds his arms, puffs
// out his chest and says "No! I'm not sorry!", while the Badger, the Rat and the Mole stare at him.
const BT = 'translate(70 274) scale(1.26)';
const TT = 'translate(200 274) scale(1.26)';
const RT = 'translate(296 274) scale(1.02)';
const MT = 'translate(360 274) scale(1.2)';

// Toad Hall's library: a green wall with a wooden dado, and over the Rat and the Mole a painting of
// (what else?) a red motor car
const floor = 'M0 274C100 272 300 276 400 274';
const frame = 'M276 34L390 34L390 116L276 116Z';
const canvas = 'M286 44L380 44L380 106L286 106Z';
// "No!": little puffs of cross air on both sides of his head
const huff = 'M160 170q-8 -2 -12 -8M158 182q-9 0 -14 -4M240 170q8 -2 12 -8M242 182q9 0 14 -4';

export default compose({
  title: '“No! I’m not sorry!”',
  seed: 9604,
  washes: [
    { c: PAL.green, o: 0.28, d: 'M-10 -10L410 -10L410 196L-10 196Z' },
    { c: PAL.ochre, o: 0.32, d: 'M-10 196L410 196L410 274L-10 274Z' },
    { c: PAL.terracotta, o: 0.45, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.ochre, o: 0.85, d: frame + canvas, rule: 'evenodd' },
    { c: PAL.sky, o: 0.35, d: canvas },
  ],
  lines: [floor, frame],
  fine: [canvas, huff, hatch(20, 294, 380, 294, 7, 6, 168, 5)],
  parts: [
    place(car(), 'translate(336 98) scale(0.46)'),
    place(badgerWow({ look: 1, arms: BADGER_ARMS.down }), BT),
    place(ratWow({ look: -1, arms: RAT_ARMS.down }), RT),
    place(moleAstonished({ look: -1, arms: MOLE_ARMS.down }), MT),
    place(toadStubborn({ arms: MORE_TOAD_ARMS.fold }), TT),
  ],
});
