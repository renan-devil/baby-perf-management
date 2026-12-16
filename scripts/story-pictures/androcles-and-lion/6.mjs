import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { ARMS, androcles, compose, handAt, person, place, right, spear } from './characters.mjs';

// Androcles and the Lion, 6: soldiers have found Androcles. A soldier in a helmet leads him by the
// hand down a long straight road towards the walls of Rome, far away.
const GROUND = 272;
const HORIZON = 142;
// the road, straight to the city gate
const roadL = `M262 168L308 ${HORIZON}`; // inked only far off, where nobody stands in front of it
const roadR = `M316 ${HORIZON}L400 222`;
const road = `M20 300L308 ${HORIZON}L316 ${HORIZON}L400 222L400 300Z`;
const fields = `M0 ${HORIZON}C100 ${HORIZON - 4} 200 ${HORIZON + 2} 400 ${HORIZON - 2}L400 300L0 300Z`;
// the walls of Rome on the horizon: a long wall with battlements, two towers, a gate and roofs behind
const CITY = 'translate(16 0)';
const wall0 = 'M226 142L226 116L234 116L234 112L242 112L242 116L254 116L254 112L262 112L262 116L274 116L274 104L290 104L290 116L310 116L310 104L326 104L326 116L338 116L338 112L346 112L346 116L358 116L358 112L366 112L366 116L376 116L376 142';
const gate0 = 'M290 142L290 128C290 120 310 120 310 128L310 142';
const clouds = 'M40 50C40 40 56 36 62 42C66 32 84 32 88 42C98 40 102 54 92 56L46 58C40 58 38 54 40 50ZM330 40C330 32 342 30 346 34C350 26 364 26 366 34C374 32 378 44 370 46L334 48C330 48 328 44 330 40Z';
const roofs0 = 'M240 112L248 100L256 112M330 104L340 90L350 104M262 104L270 94L278 104';

const [wall, gate, roofs] = [wall0, gate0, roofs0].map((d) => transformPath(d, CITY));

const A = { x: 118, s: 1.08, arm: right(ARMS.out) };
const S = { x: 214, s: 1.12, arm: ARMS.out, spearArm: right(ARMS.down) };
const [sx, sy] = handAt(S.spearArm);

export default compose({
  title: 'The road to Rome',
  seed: 3606,
  washes: [
    { c: PAL.green, o: 0.4, d: fields },
    { c: PAL.ochre, o: 0.55, d: road },
    { c: PAL.ochre, o: 0.6, d: `${wall}Z` },
    { c: PAL.terracotta, o: 0.7, d: `${roofs}Z` },
    { c: PAL.slate, o: 0.7, d: `${gate}Z` },
    { c: PAL.sky, o: 0.45, d: clouds },
  ],
  lines: [roadL, roadR, wall, gate, clouds],
  fine: [roofs, transformPath('M240 128l8 0M354 126l8 0', CITY), hatch(150, 290, 380, 250, 10, 6, 160, 6), tufts([[20, 240], [60, 196], [380, 272], [150, 166]], 8, 3)],
  parts: [
    place(androcles({ legs: 'walk', mood: 'sad', look: 1.5, arms: [ARMS.down, A.arm] }), `translate(${A.x} ${GROUND}) scale(${A.s})`),
    place(person({ who: 'soldier', legs: 'walk', mood: 'plain', look: -1.5, arms: [S.arm, S.spearArm] }), `translate(${S.x} ${GROUND}) scale(${S.s})`),
    place(spear(150), `translate(${S.x + sx * S.s} ${GROUND + sy * S.s}) scale(${S.s})`),
  ],
});
