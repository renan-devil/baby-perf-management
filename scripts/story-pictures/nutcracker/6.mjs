import { PAL, hatch } from '../lib.mjs';
import { NC_ARMS, compose, nutcracker, place, tinSoldier } from './characters.mjs';

// The Nutcracker, 6: Ratta-tat-tat! The Nutcracker, his sword held high, leads Fritz's tin soldiers
// and a little drummer across the carpet.
const carpet = 'M14 246C120 240 280 240 388 246L396 292C280 298 120 298 6 292Z';
const border = 'M28 252C130 247 270 247 374 252L380 286C270 291 130 291 22 286Z';
// a zigzag pattern along the carpet's border
let zig = 'M30 256';
for (let x = 40; x <= 370; x += 12) zig += `L${x} ${x % 24 === 4 ? 250 : 256}`;

export default compose({
  title: 'The Nutcracker leads the tin soldiers across the carpet',
  seed: 8106,
  washes: [
    { c: PAL.red, o: 0.4, d: carpet },
    { c: PAL.ochre, o: 0.35, d: border },
  ],
  lines: [carpet],
  fine: [
    border,
    hatch(60, 270, 340, 272, 10, 6, 160, 3),
    // marching marks and drum beats
    'M150 168l-6 -6M146 178l-9 -2M156 160l-2 -8',
    zig,
  ],
  parts: [
    place(tinSoldier({ look: 1 }), 'translate(50 270) scale(1.75)'),
    place(tinSoldier({ look: 1 }), 'translate(108 270) scale(1.85)'),
    place(tinSoldier({ drummer: true, look: 1 }), 'translate(172 270) scale(1.95)'),
    place(nutcracker({ mood: 'happy', withRibbon: true, sword: true, arms: NC_ARMS.sword }), 'translate(290 270) scale(1.2)'),
  ],
});
