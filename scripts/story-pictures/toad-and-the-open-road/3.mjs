import { PAL, hatch, tufts } from '../lib.mjs';
import { MOLE_ARMS, RAT_ARMS, TOAD_ARMS, caravan, compose, mole, place, rat, toad } from './characters.mjs';

// Mr Toad and the Open Road, 3: on the lawn of Toad Hall, Mr Toad spreads his arms wide ("There is
// real life for you!") and shows his friends his brand-new canary-yellow caravan with red wheels.
// The Mole is thrilled; the Rat keeps his paws on his hips.
const CT = 'translate(316 258) scale(0.9)';
const TT = 'translate(180 261)';
const RT = 'translate(84 261) scale(0.9)';
const MT = 'translate(30 261) scale(0.94)';

// Toad Hall, small and far away behind them: an old red-brick house with tall chimneys
const hall = 'M18 150L18 104L110 104L110 150M10 106L32 84L96 84L118 106Z';
const hallWalls = 'M18 150L18 104L110 104L110 150Z';
const hallRoof = 'M10 106L32 84L96 84L118 106Z';
const chimneys = 'M40 84L40 72L48 72L48 84M80 84L80 70L88 70L88 84';
const windows = 'M28 114h12v12h-12zM58 114h12v12h-12zM88 114h12v12h-12zM60 134h8v16h-8z';
const ground = 'M0 260C90 256 190 262 280 258C330 256 370 260 400 258';
const lawnBack = 'M0 150C60 146 120 152 180 148C240 144 320 150 400 146';
// "ta-da!" marks around Toad's spread arms
const tada = 'M106 160l-10 -6M104 172l-12 0M254 160l10 -6';

export default compose({
  title: 'The brand-new caravan',
  seed: 9103,
  washes: [
    { c: PAL.green, o: 0.3, d: `${lawnBack}L400 300L0 300Z` },
    { c: PAL.green, o: 0.3, d: `${ground}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.55, d: hallWalls },
    { c: PAL.slate, o: 0.45, d: hallRoof },
    { c: PAL.terracotta, o: 0.6, d: 'M40 84L40 72L48 72L48 84ZM80 84L80 70L88 70L88 84Z' },
  ],
  lines: [ground],
  fine: [hall, chimneys, windows, tada, tufts([[140, 260], [240, 258], [392, 258]], 9, 7), hatch(20, 290, 380, 290, 10, 6, 165, 11)],
  parts: [
    place(caravan({ shafts: false, steps: false }), CT),
    place(toad({ mood: 'proud', look: -1, arms: TOAD_ARMS.wide }), TT),
    place(rat({ mood: 'happy', look: 1, arms: RAT_ARMS.hips }), RT),
    place(mole({ mood: 'happy', look: 1, arms: MOLE_ARMS.wave }), MT),
  ],
});
