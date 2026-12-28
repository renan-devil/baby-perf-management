import { PAL, hatch, rays } from '../lib.mjs';
import { OTTER_ARMS, bareTree, compose, dot, footprints, merge, mole, moleScarf, otter, place, rat } from './characters.mjs';

// Mr Badger, 9: crunch, crunch, crunch! The Mole, the Rat and the Otter set off across the white,
// snowy fields as fast as they can go, towards the river, shining in the sun far away. Behind them,
// the Wild Wood is dark and tangled and grim, and their footprints lead back to it across the snow.
const MT = 'translate(146 286) scale(1.25)';
const RT = 'translate(236 284) scale(1.1)';
const OT = 'translate(334 252) scale(0.9)';

// the far fields, the dark wood on the left, the shining river on the right, low hedges between
const horizon = 'M0 122C80 118 160 124 240 120C300 117 360 122 400 120';
const wood = 'M-10 124C-8 90 0 60 14 50C22 64 30 40 44 34C54 50 64 30 78 28C88 44 98 36 110 46C120 60 130 80 140 100C146 110 150 118 154 124Z';
const river = 'M200 132C250 128 320 126 410 128L410 142C330 141 260 143 196 148C188 143 190 136 200 132Z';
const hedges = 'M162 128c4 -8 12 -8 16 -2c4 -6 12 -6 14 2M300 124c4 -7 10 -7 14 -1c4 -6 10 -6 13 1';
const dark = [
  { c: PAL.ink, o: 0.55 },
  { c: PAL.slate, o: 0.6 },
];

export default compose({
  title: 'Across the snowy fields',
  seed: 9509,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M-10 -10L410 -10L410 120C360 122 300 117 240 120C160 124 80 118 0 122L-10 122Z' },
    { c: PAL.ochre, o: 0.85, d: dot(336, 50, 16) },
    { c: PAL.ochre, o: 0.2, d: dot(336, 50, 40) },
    { c: PAL.ink, o: 0.6, d: wood },
    { c: PAL.slate, o: 0.6, d: wood },
    { c: PAL.sky, o: 0.9, d: river },
    { c: PAL.slate, o: 0.25, d: river },
    { c: PAL.green, o: 0.6, d: 'M162 128c4 -8 12 -8 16 -2c4 -6 12 -6 14 2ZM300 124c4 -7 10 -7 14 -1c4 -6 10 -6 13 1Z' },
    { c: PAL.sky, o: 0.15, d: 'M0 122C80 118 160 124 240 120C300 117 360 122 400 120L410 310L-10 310Z' },
  ],
  lines: [horizon],
  fine: [river, hedges, dot(336, 50, 16), rays(336, 50, 23, 34, 12, 9), hatch(20, 296, 120, 298, 3, 6, 168, 59)],
  whites: 'M240 135l18 -1L258 136L240 137ZM290 133l24 -1L314 134L290 135ZM350 133l20 0L370 135L350 135ZM218 141l10 -0.6L228 142L218 143Z',
  parts: [
    place(bareTree({ h: 96, w: 12, lean: -8, seed: 4, fill: dark }), 'translate(18 126)'),
    place(bareTree({ h: 116, w: 14, lean: 8, seed: 7, fill: dark }), 'translate(56 124)'),
    place(bareTree({ h: 104, w: 13, lean: -6, seed: 2, fill: dark }), 'translate(96 126)'),
    place(bareTree({ h: 80, w: 11, lean: 6, seed: 9, fill: dark }), 'translate(132 126)'),
    footprints([
      [40, 250, 0.6],
      [62, 256, 0.65],
      [84, 262, 0.7],
      [104, 270, 0.75],
    ]),
    place(otter({ mood: 'happy', look: 1, arms: OTTER_ARMS.down }), OT),
    place(rat({ mood: 'happy', look: 1 }), RT),
    place(merge(mole({ mood: 'happy', look: 1 }), moleScarf()), MT),
  ],
});
