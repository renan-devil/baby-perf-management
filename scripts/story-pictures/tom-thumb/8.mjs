import { PAL, hatch, tufts } from '../lib.mjs';
import { TOM_ARMS, TOM_LEGS, at, compose, cow, dot, place, shout, tom } from './characters.mjs';

// Tom Thumb, 8: "AAA-TCHOO!" The cow, standing in the barn door, gives an enormous sneeze, and out
// flies Tom, high over the meadow in a great arc, arms out wide, towards the soft grass.
const COW = 'translate(136 262) scale(1.22)';
const [mx, my] = at(96, -82, COW);
const TOM = 'translate(340 112) rotate(24) scale(1.05)';

// the corner of the barn she has just stepped out of
const barn = 'M-4 250L-4 40L40 20L56 30L56 250Z';
const door = 'M-4 250L-4 110L36 110L36 250Z';
// Tom's flight: a dotted arc from her nose over the meadow
const arc = `M${mx + 20} ${my - 14}C${mx + 40} ${my - 90} 290 50 318 94`;
const spray = [[mx + 30, my + 4, 1.6], [mx + 40, my - 4, 1.3], [mx + 36, my + 14, 1.4], [mx + 50, my + 8, 1.2]]
  .map(([x, y, r]) => dot(x, y, r))
  .join('');

export default compose({
  title: 'Tom Thumb: the enormous sneeze',
  seed: 78,
  washes: [
    { c: PAL.terracotta, o: 0.5, d: barn + door, rule: 'evenodd' },
    { c: PAL.ink, o: 0.45, d: door },
    { c: PAL.green, o: 0.45, d: 'M56 252C150 246 300 240 400 244L400 300L0 300L0 250L56 250Z' },
    
  ],
  lines: [barn, door, 'M56 252C150 246 300 240 400 244'],
  fine: [
    // the sneeze: a big fan of burst lines and a puff
    shout(mx + 4, my, 0, 16, 50, 8, 150),
    shout(mx + 4, my, 0, 56, 64, 5, 110),
    'M20 34l0 60M46 26l0 60',
    tufts([[90, 262], [250, 256], [340, 250], [380, 280], [220, 286]], 9, 7),
    hatch(190, 276, 390, 280, 8, 6, 165, 3),
  ],
  once: `<path d="${arc}" stroke-dasharray="2 7" stroke-width="1.4"/>`,
  fills: `<path d="${spray}"/>`,
  parts: [
    place(cow(), COW),
    place(tom({ mood: 'wow', arms: TOM_ARMS.out, legs: TOM_LEGS.fly, glow: true }), TOM),
  ],
});
