import { PAL, tufts } from '../lib.mjs';
import { compose, goody, leaf, merge, nutSack, paw, place, timmy } from './characters.mjs';

// The Tale of Timmy Tiptoes, 1 (cover): Timmy (plump) and his wife Goody (with her rose kerchief),
// two little grey squirrels, carry their little sacks of nuts through the autumn woods, under
// falling gold and russet leaves.
const GOODY = 'translate(116 264) scale(1.35)';
const TIMMY = 'translate(266 268) scale(1.5)';
const T_PLUMP = 0.2;

const sackAt = (key, plump, t) => {
  const [x, y] = paw(key, plump);
  return `${t} translate(${x} ${y + 2})`;
};

// two slim tree trunks at the edges, with autumn crowns
const trunks = 'M30 270C34 210 32 140 35 78M46 270C44 210 46 140 45 80M356 268C352 210 354 140 352 90M370 268C372 210 368 140 371 92';
const crownL = 'M-10 60C-20 30 0 0 30 6C50 -12 90 0 86 30C100 48 80 78 56 70C40 86 6 84 -10 60Z';
const crownR = 'M316 70C300 44 320 14 348 22C364 2 404 8 410 34L410 86C390 96 360 94 340 86C324 90 312 82 316 70Z';
const ground = 'M0 268C80 266 160 270 240 268C300 267 360 270 400 268';
const path = 'M70 286C140 280 260 282 360 290';

const leaves = merge(
  leaf(150, 60, 7, 30, PAL.ochre),
  leaf(214, 40, 6, -40, PAL.terracotta),
  leaf(186, 110, 6, 70, PAL.ochre),
  leaf(300, 120, 7, -20, PAL.red),
  leaf(106, 130, 6, 10, PAL.terracotta),
  leaf(250, 96, 5, 110, PAL.ochre),
  leaf(60, 282, 6, -10, PAL.terracotta),
  leaf(200, 288, 6, 20, PAL.ochre),
  leaf(330, 284, 6, -30, PAL.red),
  leaf(16, 276, 5, 40, PAL.ochre),
  leaf(384, 280, 5, 10, PAL.terracotta),
);

export default compose({
  title: 'Gathering nuts in the autumn woods',
  seed: 9201,
  washes: [
    { c: PAL.ochre, o: 0.4, d: 'M0 264C80 262 160 266 240 264C300 263 360 266 400 264L400 298L0 298Z' },
    { c: PAL.terracotta, o: 0.18, d: 'M0 280C120 276 260 278 400 282L400 298L0 298Z' },
    { c: PAL.ochre, o: 0.6, d: crownL },
    { c: PAL.terracotta, o: 0.3, d: crownL },
    { c: PAL.ochre, o: 0.6, d: crownR },
    { c: PAL.red, o: 0.2, d: crownR },
    { c: PAL.grey, o: 0.5, d: 'M30 270C34 210 32 140 35 70L45 70C46 140 44 210 46 270ZM356 268C352 210 354 140 352 84L371 84C368 140 372 210 370 268Z' },
  ],
  lines: [ground, trunks, crownL, crownR],
  fine: [path, 'M80 258c-6 -1-10 -4-12 -8M76 266c-8 0-12 -2-16 -5', tufts([[90, 268], [190, 270], [330, 268]], 8, 4)],
  parts: [
    place(leaves, ''),
    place(goody({ mood: 'happy', arms: 'forward', tail: 'full' }), GOODY),
    place(nutSack(), sackAt('forward', 0, GOODY)),
    place(timmy({ mood: 'happy', arms: 'forward', tail: 'full' }), TIMMY),
    place(nutSack(), sackAt('forward', T_PLUMP, TIMMY)),
  ],
});
