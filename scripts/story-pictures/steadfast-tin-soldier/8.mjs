import { PAL, hatch, transformPath } from '../lib.mjs';
import { at, compose, cook, fish, place, soldier } from './characters.mjs';

// The Steadfast Tin Soldier, 8: in her big kitchen, the cook has cut the fish open, and well I never!
// There is the little tin soldier inside. She holds him up between her finger and her thumb.
const COOK = 'translate(132 236) scale(1.1)';
const hand = [86, -104]; // her raised hand, in the cook's own units
const [hx, hy] = at(...hand, COOK);
const arms = [
  [[-38, -94, 12], [-54, -60, 11], [-50, -18, 10]],
  [[38, -94, 12], [72, -76, 11], [hand[0], hand[1], 10]],
];
// she holds him up high, his round stand pinched between her finger and her thumb
const SOLDIER = `translate(${hx} ${hy - 6}) scale(0.62)`;
const pinch = `M${hx - 9} ${hy - 4}C${hx - 11} ${hy - 9} ${hx - 10} ${hy - 12} ${hx - 7} ${hy - 12}M${hx + 9} ${hy - 4}C${hx + 11} ${hy - 9} ${hx + 10} ${hy - 12} ${hx + 7} ${hy - 12}`;

// the kitchen: tiles on the wall, a copper pan on a hook, and the table with the fish and a knife
const wall = 'M0 0L400 0L400 236L0 236Z';
const tiles = 'M0 168L66 168M226 168L400 168M24 168L24 236M236 168L236 236M290 168L290 236M344 168L344 236M0 202L66 202M226 202L400 202';
const table = 'M0 236L400 236L400 300L0 300Z';
const pan = 'M318 82C318 100 330 112 348 112C366 112 378 100 378 82Z';
const panHandle = 'M346 82L346 40';
const hook = 'M346 40C346 30 354 28 356 20';
const KNIFE = 'translate(30 274) rotate(-8)';
const blade = transformPath('M0 0L70 -6C76 -4 78 0 74 4L0 6Z', KNIFE);
const knifeHandle = transformPath('M-36 -2L0 -3L0 6L-36 5C-40 4 -40 -1 -36 -2Z', KNIFE);
const exclaim = 'M76 66l-10 -10M90 56l-4 -14M66 82l-14 -4';

export default compose({
  title: 'In the kitchen',
  seed: 9108,
  washes: [
    { c: PAL.sky, o: 0.18, d: wall },
    { c: PAL.ochre, o: 0.5, d: table },
    { c: PAL.terracotta, o: 0.25, d: table },
    { c: PAL.terracotta, o: 0.85, d: pan },
    { c: PAL.grey, o: 0.7, d: blade },
    { c: PAL.terracotta, o: 0.8, d: knifeHandle },
  ],
  lines: ['M0 236L400 236', pan, panHandle, blade, knifeHandle],
  fine: [tiles, hook, exclaim, hatch(20, 296, 380, 298, 8, 8, 175, 6)],
  once: `<path d="${pinch}"/>`,
  parts: [
    place(cook({ mood: 'surprised', arms }), COOK),
    place(soldier({ look: 0 }), SOLDIER),
    // the fish lies on the board, cut open along its side
    place(fish(), 'translate(300 268) scale(0.46)'),
    { fine: ['M262 280C284 288 312 288 334 280'], washes: [{ c: PAL.red, o: 0.6, d: 'M262 280C284 290 312 290 334 280C312 284 284 284 262 280Z' }] },
  ],
});
