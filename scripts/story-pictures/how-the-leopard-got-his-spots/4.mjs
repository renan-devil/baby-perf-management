import { PAL, transformPath, tufts } from '../lib.mjs';
import { M_ARMS, at, compose, dot, leopard, man, place } from './characters.mjs';

// How the Leopard Got His Spots, 4: at the edge of the forest the Man, kneeling behind the Leopard,
// dips his fingertips in a bowl of dark berry juice and presses all five on the Leopard's back. Dab!
// Little groups of five dark spots now cover the Leopard's tail, haunch and back; his front half is
// still plain, and he looks round at his new spots.
const G = 272;
const LT = `translate(186 ${G}) scale(1.35)`;
// the Man kneels behind him: drawn only above his belt line, which sits just behind the Leopard's back
const MT = 'translate(132 335) scale(1.3)';
const ground = `M10 ${G}C90 ${G - 3} 170 ${G + 2} 250 ${G - 2}C310 ${G - 4} 360 ${G} 392 ${G - 2}`;
// "dab!" marks round his fingertips
const [hx, hy] = at(54, -94, MT);
const dab = `M${hx + 8} ${hy - 12}l5 -7M${hx + 14} ${hy - 4}l8 -3M${hx - 4} ${hy - 14}l-1 -8`;
// a berry bush on the right, where the dark juice came from
const BT = `translate(${380 * 0.15} ${G * 0.15}) scale(0.85)`; // the bush, a little smaller, about (380, G)
const bush0 = `M318 ${G}C304 ${G - 20} 312 ${G - 50} 334 ${G - 54}C340 ${G - 76} 372 ${G - 80} 382 ${G - 60}C398 ${G - 56} 400 ${G - 20} 390 ${G}Z`;
const bush = transformPath(bush0, BT);
const berries0 = [[332, G - 40], [346, G - 56], [360, G - 34], [372, G - 60], [384, G - 42], [350, G - 22], [376, G - 18]]
  .map(([x, y]) => dot(x, y, 3.4))
  .join('');
const berries = transformPath(berries0, BT);

export default compose({
  title: 'The Man gives the Leopard his spots',
  seed: 8104,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${ground}L392 288L10 288Z` },
    { c: PAL.green, o: 0.6, d: bush },
    { c: PAL.slate, o: 0.3, d: bush },
    { c: PAL.slate, o: 0.9, d: berries },
    { c: PAL.red, o: 0.6, d: berries },
  ],
  lines: [ground, bush],
  fine: [dab, berries, tufts([[30, G - 1], [80, G], [330, G - 1], [378, G - 2]], 10, 6)],
  parts: [
    place(man({ arms: M_ARMS.dab, upper: -90, inky: true, holdBowl: true }), MT),
    place(leopard({ spots: 'some', mood: 'look' }), LT),
  ],
});
