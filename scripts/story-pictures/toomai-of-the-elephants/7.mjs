import { PAL, tufts } from '../lib.mjs';
import { K_SEAT, T_ARMS, at, compose, kalaNag, moon, night, oval, place, toomaiRide, tree } from './characters.mjs';

// Toomai of the Elephants, 7: at the top of the hill, Kala Nag steps out into a big round clearing full
// of elephants, big and small, under the moon. A wide view: the other elephants are smaller and simpler.
const G = 268; // Kala Nag's feet
const KT = `translate(80 ${G}) scale(0.6)`;
const [sx, sy] = at(...K_SEAT, KT);
const sky = 'M150 -4L340 -4C344 40 320 82 270 96C220 106 170 90 154 60C148 40 148 20 150 -4Z';

// the herd: [x, feet y, scale, facing (1 right, -1 left), trunk]
const HERD = [
  [318, 252, 0.46, -1, 'up'],
  [236, 280, 0.2, -1, 'swing'],
  [198, 194, 0.24, 1, 'down'],
  [374, 178, 0.17, -1, 'swing'],
];
// rough outlines of every elephant (boxes), so the far edge of the clearing passes behind them
const boxes = [[92, 100, 132, 168], [10, 158, 196, G], ...HERD.map(([x, y, s, d]) => [x - (d > 0 ? 130 : 140) * s, y - 190 * s, x + (d > 0 ? 140 : 130) * s, y])];
const inside = (px, py) => boxes.some(([a, b, c, d]) => px > a - 3 && px < c + 3 && py > b - 3 && py < d + 3);
let rim = '';
let pen = false;
for (let x = -4; x <= 404; x += 3) {
  const y = 152 - 18 * Math.sin(((x + 4) / 408) * Math.PI) + 2.5 * Math.sin(x / 23);
  if (inside(x, y)) pen = false;
  else {
    rim += `${pen ? 'L' : 'M'}${x} ${Math.round(y * 10) / 10}`;
    pen = true;
  }
}
// the trampled ground: a soft shadow under each elephant
const shadows = [oval(104, G + 2, 88, 7), ...HERD.map(([x, y, s]) => oval(x, y + 1, 120 * s, 12 * s + 2))].join('');

export default compose({
  title: 'The elephants’ clearing',
  seed: 4107,
  washes: [
    { c: PAL.ochre, o: 0.4, d: shadows },
    { c: PAL.green, o: 0.3, d: 'M-4 284C100 280 300 286 404 282L404 304L-4 304Z' },
  ],
  lines: [rim],
  fine: [tufts([[20, 292], [170, 294], [390, 288], [160, 200]], 7, 6)],
  parts: [
    night(sky, [[246, 48, 26]], [[170, 20, 3], [330, 20, 3], [190, 84, 2.5]]),
    moon(246, 48, 26),
    // the forest all round the clearing
    place(tree(70, 40), 'translate(22 150)'),
    place(tree(56, 34), 'translate(58 146)'),
    place(tree(60, 36), 'translate(312 144)'),
    ...HERD.map(([x, y, s, d, trunk]) => place(kalaNag({ simple: true, trunk }), `translate(${x} ${y}) scale(${d * s} ${s})`)),
    place(kalaNag({ trunk: 'swing', rider: true, look: [1.2, 0] }), KT),
    place(toomaiRide({ arms: T_ARMS.ride, mood: 'wow', look: 1.4 }), `translate(${sx} ${sy}) scale(0.6)`),
  ],
});
