import { PAL, tufts } from '../lib.mjs';
import { G_ARMS, bundle, compose, girl, place, raven, whoosh } from './characters.mjs';

// The Seven Ravens, 1 (cover): the little sister, in her ochre dress and red scarf, walks along a
// path with her bundle over her shoulder, looking up hopefully at seven black ravens flying across
// the sky above her in a loose line.
const GT = 'translate(130 282) scale(1.55)';

const ground = 'M14 238C90 232 170 230 240 232C300 233 350 236 388 240';
const hill = 'M220 232C250 214 300 206 340 212C360 216 376 224 388 232';
const pathEdges = 'M60 298C110 270 190 250 290 236M190 298C230 272 280 252 320 238';
const pathFill = 'M60 298C110 270 190 250 290 236L320 238C280 252 230 272 190 298Z';

// seven ravens, in a loose rising line from left to right, beating their wings
const RAVENS = [
  ['translate(64 112) rotate(-6) scale(0.5)', 'down'],
  ['translate(118 82) rotate(-10) scale(0.56)', 'up'],
  ['translate(170 104) rotate(-4) scale(0.5)', 'down'],
  ['translate(222 64) rotate(-12) scale(0.6)', 'up'],
  ['translate(272 92) rotate(-6) scale(0.54)', 'down'],
  ['translate(318 52) rotate(-14) scale(0.58)', 'up'],
  ['translate(358 80) rotate(-8) scale(0.5)', 'down'],
];

export default compose({
  title: 'The Seven Ravens',
  seed: 7701,
  washes: [
    { c: PAL.sky, o: 0.35, d: 'M24 150C30 70 110 26 200 26C290 26 372 64 378 150C380 190 376 214 372 232L28 236C24 210 22 180 24 150Z' },
    { c: PAL.green, o: 0.45, d: `${hill}Z` },
    { c: PAL.green, o: 0.45, d: 'M12 238C90 232 300 233 390 240C394 262 388 284 372 294C260 302 130 302 28 294C14 280 10 258 12 238Z' },
    { c: PAL.ochre, o: 0.4, d: pathFill },
  ],
  lines: [ground],
  fine: [hill, pathEdges, tufts([[30, 262], [40, 290], [250, 268], [340, 262], [370, 286], [300, 290]], 9, 4)],
  parts: [
    ...RAVENS.map(([t, wings]) => place(raven({ wings }), t)),
    place({ fine: [whoosh] }, RAVENS[0][0]),
    place({ fine: [whoosh] }, RAVENS[3][0]),
    place(bundle(), `${GT} translate(-6 -50) rotate(-14) scale(1.1)`),
    place(girl({ legs: 'walk', mood: 'up', tilt: -10, arms: G_ARMS.walk }), GT),
  ],
});
