import { PAL, hatch, tufts } from '../lib.mjs';
import { SHELL_MOUTH, TOM_ARMS, at, compose, oval, place, robber, snailShell, tom } from './characters.mjs';

// Tom Thumb, 5: by moonlight the two robbers creep on tiptoe towards the parson's big house with its
// barred windows, sacks over their shoulders. In front, Tom peeps out of the empty snail shell he
// was sleeping in, watching them.
const SHELL = 'translate(78 288) scale(1.6)';
const [mx, my] = at(...SHELL_MOUTH, SHELL);

// the parson's house: a tall wall, a roof, a barred window and a door
const wall = 'M282 240L282 120L400 120L400 240Z';
const roof = 'M270 124L330 70L400 70L400 124Z';
const chimney = 'M352 72L352 52L366 52L366 72Z';
const win = 'M300 150L336 150L336 194L300 194Z';
const bars = 'M309 150L309 194M318 150L318 194M327 150L327 194';
const door = 'M356 240L356 182C356 168 384 168 384 182L384 240Z';
const stones = 'M290 214l10 0M344 132l12 0M290 134l8 0M384 206l10 0M340 210l8 0';

// the moon and some stars
const moon = 'M88 46C88 30 100 20 114 20C104 26 100 36 100 46C100 58 108 66 118 70C104 74 88 64 88 46Z';
const stars = 'M170 30l0 8M166 34l8 0M240 50l0 6M237 53l6 0M36 92l0 6M33 95l6 0';

export default compose({
  title: 'Tom Thumb: the two robbers',
  seed: 75,
  washes: [
    { c: PAL.slate, o: 0.5, d: 'M0 0L400 0L400 236L0 236Z' },
    { c: PAL.sky, o: 0.35, d: 'M0 0L400 0L400 236L0 236Z' },
    { c: PAL.slate, o: 0.35, d: 'M0 236C100 230 300 230 400 234L400 300L0 300Z' },
    { c: PAL.green, o: 0.45, d: 'M0 236C100 230 300 230 400 234L400 300L0 300Z' },
    { c: PAL.grey, o: 0.6, d: wall },
    { c: PAL.terracotta, o: 0.8, d: roof + chimney },
    { c: PAL.ink, o: 0.8, d: win },
    { c: PAL.terracotta, o: 0.6, d: door },
    { c: PAL.ink, o: 0.3, d: door },
  ],
  whites: [moon, oval(60, 236, 70, 6)],
  lines: [wall, roof, chimney, win, door, 'M0 236C100 230 300 230 400 234'],
  fine: [stones, stars, tufts([[20, 270], [160, 262], [250, 280], [370, 270]], 9, 5), hatch(170, 292, 380, 290, 8, 6, 165, 3)],
  once: `<path d="${bars}" stroke-width="2.6"/>`,
  glints: moon,
  parts: [
    place(robber('red', { mood: 'grin', look: 1, arms: ['creep', 'carry'], legs: ['creep', 'creep'], withSack: true, lean: 8 }), 'translate(160 246) scale(0.72)'),
    place(robber('grey', { mood: 'grin', look: 1, arms: ['creep', 'carry'], legs: ['creep', 'creep'], withSack: true, lean: 8 }), 'translate(244 244) scale(0.72)'),
    place(snailShell({ empty: false }), SHELL),
    place(tom({ arms: TOM_ARMS.peep, mood: 'wow', look: 1, upper: true, glow: true }), `translate(${mx + 2} ${my + 16}) scale(1.15)`),
  ],
});
