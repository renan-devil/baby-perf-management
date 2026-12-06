import { PAL } from '../lib.mjs';
import { compose, fish, ham, mouse, orange, pear, place, pudding, room } from './characters.mjs';

// The Tale of Two Bad Mice, 2: inside the dolls' house, the two mice stand on the little chairs at
// the dining table, laid with a ham, a fish, a pudding, two pears and two oranges. Tom Thumb tries
// to carve the ham, but it is plaster, as hard as a stone: clink! the knife bends. Hunca Munca
// pokes at the fish with her fork.
const ON = 210; // where the dishes sit on the table
const TOM = 'translate(362 232) scale(-1.25 1.25)';
const HUNCA = 'translate(44 232) scale(1.25)';

// the little dolls' chairs the mice stand on (seat at y 232, legs down to the floor)
const chair = (x, back) => {
  const seat = `M${x - 24} 232L${x + 24} 232L${x + 24} 239L${x - 24} 239Z`;
  const legs = `M${x - 20} 239L${x - 20} 284M${x + 20} 239L${x + 20} 284`;
  const bx = x + back * 24;
  const b = `M${bx} 232L${bx + back * 4} 180M${bx + back * 4 - 8} 180L${bx + back * 4 + 8} 180`;
  return { d: seat, lines: [seat, legs, b] };
};
const chairs = [chair(40, -1), chair(366, 1)];

// the table: a white cloth with a scalloped hem, and turned legs below
const tableTop = 'M66 196L306 196L314 214L58 214Z';
const tableEdges = 'M66 196L58 214L314 214L306 196';
const cloth = 'M58 214L314 214L314 230Q306 238 298 230Q290 238 282 230Q274 238 266 230Q258 238 250 230Q242 238 234 230Q226 238 218 230Q210 238 202 230Q194 238 186 230Q178 238 170 230Q162 238 154 230Q146 238 138 230Q130 238 122 230Q114 238 106 230Q98 238 90 230Q82 238 74 230Q66 238 58 230Z';
const legs = 'M78 236L78 286M294 236L294 286M82 254c-4 2 -4 6 0 8M290 254c4 2 4 6 0 8';
const shadow = 'M50 288C120 282 260 282 320 288C260 296 120 296 50 288Z';

// Tom Thumb's carving knife, bending against the ham, and the clink! sparks
const knifeHandle = 'M318 158L304 156L304 163L318 165Z';
const knifeBlade = 'M304 153Q286 148 270 172Q290 160 304 162Z';
const clink = 'M264 166l-10 -8M270 160l-3 -12M278 160l4 -10M262 174l-12 -1';
// Hunca Munca's fork, prodding the fish
const fork = 'M84 175L100 192M100 192l2 6M100 192l4 5M100 192l6 3';
// a little window with muslin curtains on the dining-room wall
const win = 'M170 40L230 40L230 104L170 104Z';
const winBars = 'M200 44L200 100M174 72L226 72';
const curtains = 'M174 44C184 58 180 82 174 98ZM226 44C216 58 220 82 226 98Z';

export default compose({
  title: 'As hard as a stone!',
  seed: 72,
  washes: [
    { c: PAL.sky, o: 0.5, d: win },
    { c: PAL.ochre, o: 0.8, d: chairs.map((c) => c.d).join('') },
    { c: PAL.grey, o: 0.35, d: shadow },
    { c: PAL.sky, o: 0.18, d: tableTop },
    { c: PAL.grey, o: 0.9, d: knifeBlade },
    { c: PAL.terracotta, o: 0.8, d: knifeHandle },
  ],
  whites: `${cloth}${curtains}`,
  lines: [tableEdges, cloth, legs, ...chairs.flatMap((c) => c.lines), knifeBlade, knifeHandle, win],
  fine: [winBars, curtains, fork],
  once: `<path d="${clink}"/>`,
  parts: [
    room({ x0: 14, x1: 386, y0: 16, floor: 186, t: 12, seed: 7, gaps: [[12, 92], [56, 316], [312, 388]] }),
    place(fish(), `translate(100 ${ON}) scale(1.3)`),
    place(pudding(), `translate(162 ${ON}) scale(1.3)`),
    place(pear(), `translate(202 ${ON}) scale(1.3)`),
    place(pear(), `translate(216 ${ON}) rotate(6) scale(1.3)`),
    place(orange(), `translate(234 ${ON}) scale(1.1)`),
    place(orange(), `translate(253 ${ON}) scale(1.1)`),
    place(ham(), `translate(296 ${ON}) scale(1.1)`),
    place(mouse({ who: 'hunca', arms: 'hold', mood: 'wow', tail: false }), HUNCA),
    place(mouse({ who: 'tom', arms: 'carve', mood: 'strain', tail: false }), TOM),
  ],
});
