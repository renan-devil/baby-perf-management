import { PAL, hatch } from '../lib.mjs';
import { D_ARMS, castle, child, compose, dancer, gusts, place, soldier } from './characters.mjs';

// The Steadfast Tin Soldier, 9: back on the table, the soldier stands steady by the paper castle. A
// gust of wind catches the little paper dancer and she flies like a butterfly across the room towards
// the hot stove, and the little sister jumps up and stretches out her hand to catch her.

// the table on the left, the floor, and the black stove on the right with its fire glowing
const table = 'M0 214L200 214L200 226L0 226Z';
const tableLegs = 'M14 226L14 300M186 226L186 300';
const floor = 'M0 292C120 288 280 288 400 292L400 300L0 300Z';
const stove = 'M340 140L400 140L400 292L340 292Z';
const stoveTop = 'M334 130L400 130L400 140L334 140Z';
const fire = 'M352 214C352 198 388 198 388 214L388 256L352 256Z';
const flames = 'M358 254C356 240 364 236 362 226C368 232 370 240 370 246C372 236 378 232 378 224C384 236 384 248 380 254Z';
const pipe = 'M362 130L362 0M380 130L380 0';
const wind = gusts([
  [10, 90, 60],
  [24, 120, 70],
  [6, 150, 40],
]);
// her flight path: little dashes behind her
const path = 'M150 128C164 136 176 144 190 150';

export default compose({
  title: 'The gust of wind',
  seed: 9109,
  washes: [
    { c: PAL.ochre, o: 0.7, d: table },
    { c: PAL.terracotta, o: 0.45, d: `${table}M10 226L18 226L18 300L10 300ZM182 226L190 226L190 300L182 300Z` },
    { c: PAL.grey, o: 0.4, d: floor },
    { c: PAL.ink, o: 0.8, d: stove + stoveTop },
    { c: PAL.slate, o: 0.6, d: 'M362 0L380 0L380 130L362 130Z' },
    { c: PAL.ochre, o: 0.95, d: fire },
    { c: PAL.red, o: 0.85, d: flames },
  ],
  lines: [table, tableLegs, 'M0 292C120 288 280 288 400 292', stove, stoveTop, fire, pipe],
  fine: [flames, wind, hatch(220, 296, 330, 298, 5, 8, 175, 7)],
  once: `<path d="${path}" stroke-dasharray="4 6"/>`,
  parts: [
    place(castle(), 'translate(56 214) scale(0.42)'),
    place(soldier({ look: 1 }), 'translate(132 214) scale(0.62)'),
    place(dancer({ arms: D_ARMS.fly, look: 1 }), 'translate(196 150) rotate(62) scale(0.72)'),
    place(
      child({
        who: 'girl',
        mood: 'joy',
        legs: [
          [[-6, -42, 8], [-10, -22, 7.5], [-12, -4, 7]],
          [[6, -42, 8], [12, -24, 7.5], [16, -8, 7]],
        ],
        arms: [
          [[-11, -74, 7], [-26, -96, 6.5], [-38, -118, 6]],
          [[11, -74, 7], [20, -62, 6.5], [24, -48, 6]],
        ],
        tilt: -10,
      }),
      'translate(300 290) scale(1.2)',
    ),
  ],
});
