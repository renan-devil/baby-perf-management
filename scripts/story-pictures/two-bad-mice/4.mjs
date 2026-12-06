import { PAL } from '../lib.mjs';
import { compose, doll, ham, orange, place, policeman, room } from './characters.mjs';

// The Tale of Two Bad Mice, 4: Lucinda and Jane are home. They stand quite still in their dolls'
// house and stare at the mess: the plaster ham on the floor, the pudding, pears and oranges in
// pieces. Outside, by the open front door, a toy policeman stands guard.
const LUCINDA = 'translate(84 252)';
const JANE = 'translate(176 252)';
const COP = 'translate(356 282)';

// the nursery outside the house, to the right: wall and floor
const outsideWall = 'M286 0L400 0L400 204L286 204Z';
const outsideFloor = 'M286 204L400 204L400 300L286 300Z';
// the front door, swung open outwards, on its hinge at the house wall
const door = 'M286 126L318 136L318 284L286 274Z';
const doorMarks = 'M292 142L312 148L312 196L292 190ZM292 206L312 212L312 262L292 256Z';
const doorStep = 'M270 274L286 274L286 284L270 284Z';

// the broken plaster food on the floor: the ham on its side, pudding pieces, a split orange and
// pear bits, with little crumbs
const pieces = 'M112 286C112 272 124 266 132 270L140 288ZM148 292L156 274L174 290ZM34 286L46 270L56 288Z';
const pearBits = 'M60 292C56 282 62 276 66 280C70 276 76 284 70 292ZM196 292C194 284 200 280 204 284L206 292Z';
const orangeHalf = 'M88 292C88 280 108 280 108 292Z';
const crumbs = 'M112 296l2 -1M178 296l3 0M86 296l2 1M140 296l2 -1M210 286l2 0';
const shock = 'M64 98l-6 -8M84 92l0 -10M104 98l6 -8M156 98l-6 -8M176 92l0 -10M196 98l6 -8';

export default compose({
  title: 'Who has done this?',
  seed: 74,
  washes: [
    { c: PAL.rose, o: 0.15, d: outsideWall },
    { c: PAL.ochre, o: 0.3, d: outsideFloor },
    { c: PAL.green, o: 0.85, d: door },
    { c: PAL.grey, o: 0.5, d: doorStep },
    { c: PAL.terracotta, o: 0.85, d: pieces },
    { c: PAL.green, o: 0.8, d: pearBits },
    { c: PAL.ochre, o: 0.95, d: orangeHalf },
  ],
  whites: 'M114 278C114 270 122 268 128 270L124 276Z',
  lines: [door, doorStep, 'M286 204L328 204M384 204L400 204'],
  fine: [doorMarks, pieces, pearBits, orangeHalf, crumbs, shock],
  parts: [
    room({ x0: 14, x1: 272, y0: 16, floor: 180, t: 12, seed: 9, gaps: [[52, 116], [144, 208]] }),
    place(ham(), 'translate(226 282) rotate(-24)'),
    place(orange(), 'translate(28 296) scale(0.9)'),
    place(doll({ who: 'lucinda', mood: 'stare' }), LUCINDA),
    place(doll({ who: 'jane', mood: 'stare' }), JANE),
    place(policeman(), COP),
  ],
});
