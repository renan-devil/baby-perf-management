import { PAL, transformPath } from '../lib.mjs';
import { compose, dot, limb, moon, place, snuffbox, star } from './characters.mjs';

// The Steadfast Tin Soldier, 3: at the stroke of midnight the toys come alive. The nutcracker turns a
// somersault, the pencil scribbles on the slate, and pop! the black goblin jumps out of the snuffbox
// on his spring.

// The nutcracker (feet at 0,0), about 100 tall: a big head with a white beard and big teeth, a black
// hat with a golden band, a sky-blue coat and red trousers.
function nutcracker() {
  const coat = 'M-14 -62C-16 -52 -17 -42 -17 -34L17 -34C17 -42 16 -52 14 -62Z';
  const legs = [limb([[-7, -36, 9], [-7, -6, 8.5]]), limb([[7, -36, 9], [7, -6, 8.5]])];
  const boots = 'M-13 -8L-1 -8L-1 0L-14 0ZM1 -8L13 -8L14 0L1 0Z';
  const head = 'M-12 -62L-12 -90L12 -90L12 -62Z';
  const beard = 'M-13 -74C-14 -64 -8 -58 0 -58C8 -58 14 -64 13 -74C8 -70 -8 -70 -13 -74Z';
  const teeth = 'M-6 -70L6 -70L6 -65L-6 -65Z';
  const hat = 'M-11 -90L-9 -108L9 -108L11 -90Z';
  const band = 'M-10.5 -96L10.5 -96L10.5 -92L-10.5 -92Z';
  const arms = [limb([[-14, -60, 6.5], [-24, -50, 6], [-28, -40, 5.5]]), limb([[14, -60, 6.5], [24, -50, 6], [28, -40, 5.5]])];
  return {
    lines: [...legs, boots, coat, ...arms, head, beard, hat],
    fine: [band, teeth, 'M0 -60L0 -36', dot(-3, -54, 1.2) + dot(-3, -46, 1.2)],
    washes: [
      { c: PAL.red, o: 0.8, d: legs.map((l) => `${l}Z`).join('') },
      { c: PAL.ink, o: 0.85, d: boots + hat },
      { c: PAL.sky, o: 0.85, d: coat + arms.map((l) => `${l}Z`).join('') },
      { c: PAL.rose, o: 0.35, d: head },
      { c: PAL.ochre, o: 0.95, d: band },
      { c: PAL.rose, o: 0.75, d: dot(-7, -77, 2) + dot(7, -77, 2) },
    ],
    whites: [beard, teeth],
    fills: [dot(-4.5, -81, 1.8), dot(4.5, -81, 1.8)],
    glints: [dot(-5, -81.6, 0.55), dot(4, -81.6, 0.55)],
    once: ['M-9 -86l6 1M9 -86l-6 1'],
  };
}

// The slate in its wooden frame, and the yellow pencil scribbling on it.
const SLATE = 'translate(326 236) rotate(-6)';
const frame = transformPath('M-46 -36L46 -36L46 36L-46 36Z', SLATE);
const board = transformPath('M-39 -29L39 -29L39 29L-39 29Z', SLATE);
const scribble = transformPath('M-30 -16C-24 -24 -18 -8 -12 -16C-6 -24 0 -8 6 -16M-28 4C-22 -4 -16 12 -10 4C-4 -4 2 12 8 4C12 -2 16 6 20 2', SLATE);
const PENCIL = 'translate(338 224) rotate(-52)';
const pencil = transformPath('M0 0L8 -5L60 -5L60 5L8 5Z', PENCIL);
const pencilTip = transformPath('M0 0L8 -5L8 5Z', PENCIL);
const pencilEnd = transformPath('M60 -5L68 -5L68 5L60 5Z', PENCIL);

// the night: a dark room, the moon in the window, the table below
const wall = 'M0 0L400 0L400 226C280 222 120 222 0 226Z';
const table = 'M0 226C120 222 280 222 400 226L400 300L0 300Z';
const win = 'M22 18L92 18L92 104L22 104Z';
// the nutcracker's somersault: a curly arrow round him
const loop = 'M40 214C14 190 18 130 56 112C88 98 126 112 138 140';
const loopHead = 'M128 132L139 142L140 127';

export default compose({
  title: 'Midnight',
  seed: 9103,
  washes: [
    { c: PAL.slate, o: 0.38, d: wall },
    { c: PAL.slate, o: 0.6, d: win },
    { c: PAL.ochre, o: 0.95, d: moon(76, 38, 10) },
    { c: PAL.ochre, o: 0.45, d: table },
    { c: PAL.slate, o: 0.3, d: table },
    { c: PAL.ochre, o: 0.85, d: frame },
    { c: PAL.ink, o: 0.7, d: board },
    { c: PAL.ochre, o: 0.95, d: pencil },
    { c: PAL.rose, o: 0.9, d: pencilEnd },
  ],
  lines: [win, 'M57 18L57 104M22 61L92 61', frame, board, pencil, pencilEnd],
  fine: [pencilTip, loop, loopHead, 'M166 60l-9 -9M204 46l0 -13M242 60l9 -9'],
  once: `<path d="${scribble}" stroke="${PAL.paper}"/>`,
  glints: star(34, 88, 3) + star(40, 32, 2.4),
  parts: [
    place(nutcracker(), 'translate(80 146) rotate(200) scale(0.95)'),
    place(snuffbox({ pop: 56 }), 'translate(204 284) scale(1.35)'),
  ],
});
