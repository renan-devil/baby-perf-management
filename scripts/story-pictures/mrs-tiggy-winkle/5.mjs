import { PAL, tufts } from '../lib.mjs';
import { compose, hedgehog, lucie, place } from './characters.mjs';

// The Tale of Mrs. Tiggy-winkle, 5: at the bottom of the hill Lucie has climbed over the stile with
// her little bundle, and turns round to say thank you. But far up the hill, running away, there is no
// washerwoman any more: only a little brown hedgehog, with no cap and no clothes at all.

// The meadow at the bottom, and the hill rising steeply behind to the right
const meadow = 'M0 262C60 260 120 263 170 262';
const hill = 'M150 262C210 244 260 206 300 170C330 142 360 118 400 104';
const groundFill = `M0 262C60 260 120 263 150 262${hill.slice(8)}L400 300L0 300Z`;

// The stile: two posts, two rails, and a step to climb over
const stile = 'M150 268L150 186M196 266L196 182M140 206L206 200M140 230L206 226';
const step = 'M156 248L190 246L190 252L156 254Z';
const stileFill = 'M147 268L147 186L153 186L153 268ZM193 266L193 182L199 182L199 266ZM140 204L206 198L206 203L140 209ZM140 228L206 224L206 229L140 233Z';
const grainLines = 'M150 196l0 8M196 210l0 8M160 204l8 -1M174 228l8 0';

// Lucie's little bundle of clean things, tied in a knot, on the grass
const bundle = 'M18 262C10 262 8 248 16 242C22 238 34 238 40 242C48 248 46 262 38 262Z';
const knot = 'M22 242C20 234 26 232 28 238C30 232 36 234 34 242';

// Puffs of dust and speed lines behind the running hedgehog
const dust = 'M296 172c-6 -1 -8 -8 -2 -10c0 -6 8 -6 9 -1c5 -1 7 6 2 8ZM282 186c-5 0 -6 -6 -1 -7c1 -4 7 -4 7 0c4 0 4 6 0 6Z';
const speed = 'M298 150L280 160M304 158L286 168M294 142L280 150';

// A surprise: little marks springing from Lucie's head
const surprise = 'M76 116l-4 -10M86 112l2 -11M96 118l8 -7';

export default compose({
  title: 'Lucie sees a little hedgehog running up the hill',
  seed: 145,
  washes: [
    { c: PAL.green, o: 0.45, d: groundFill },
    { c: PAL.ochre, o: 0.65, d: stileFill + step },
    { c: PAL.terracotta, o: 0.2, d: stileFill },
    { c: PAL.grey, o: 0.3, d: dust },
  ],
  whites: bundle,
  lines: [meadow, hill, stile, step, bundle],
  fine: [
    knot,
    grainLines,
    dust,
    speed,
    surprise,
    'M20 252c6 2 14 2 20 -2',
    tufts([[10, 263], [60, 262], [120, 263], [230, 236], [262, 210], [372, 118]], 9, 6),
  ],
  parts: [
    place(hedgehog(), 'translate(334 146) rotate(-34) scale(1.05)'),
    place(lucie({ pose: 'wave', mood: 'surprised' }), 'translate(86 264) scale(1.5)'),
  ],
});
