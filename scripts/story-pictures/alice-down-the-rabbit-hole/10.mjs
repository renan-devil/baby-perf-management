import { PAL, hatch, tufts } from '../lib.mjs';
import { SIS_ARMS, SIS_LAP, alice, at, compose, f, leaf, openBook, place, sister, tree } from './characters.mjs';

// Alice, 10: "Wake up, Alice dear!" She is lying on the bank under the tree by the river, her head in
// her sister's lap, and a few dry leaves are fluttering down from the tree onto her face. It was
// all a curious dream. Her sister's book lies closed in the grass beside them.
const GROUND = 274;
const SIS = `translate(126 ${GROUND}) scale(1.6)`;
// Alice lies on her back, her head in the hollow of her sister's lap
const [hx, hy] = at(SIS_LAP[0], SIS_LAP[1], SIS);
const R = 'rotate(-90) scale(1.45)';
const [ax, ay] = at(0, -92, R);
const ALICE = `translate(${f(hx - ax)} ${f(hy - ay)}) ${R}`;
const river = 'M150 92C190 89 240 94 310 90C350 88 380 91 400 90L400 110C330 113 250 108 170 111C160 112 150 110 140 111Z';
const banks = ['M150 92C190 89 240 94 310 90C350 88 380 91 400 90', 'M150 111C160 112 170 111 250 108C330 113 370 110 400 110'];
const grass = 'M0 111C100 110 170 111 250 108C330 113 370 110 400 110L400 300L0 300Z';
// dry leaves fluttering down onto her face, with little flutter marks
const leaves = [
  [hx + 8, hy - 36, 30, PAL.ochre],
  [hx + 40, hy - 70, -40, PAL.terracotta],
  [hx - 4, hy - 96, 70, PAL.ochre],
  [hx + 26, hy - 14, 110, PAL.terracotta],
];

export default compose({
  title: 'Wake up, Alice dear',
  seed: 9010,
  washes: [
    { c: PAL.sky, o: 0.6, d: river },
    { c: PAL.green, o: 0.32, d: grass },
  ],
  lines: banks,
  fine: [
    'M150 101q8 -4 16 0M230 99q8 -4 16 0M330 102q8 -4 16 0',
    hatch(20, 290, 380, 294, 10, 5, 160, 9),
    tufts([[150, 140], [270, 132], [380, 150], [14, 286], [388, 288]], 9, 8),
    `M${f(hx + 26)} ${f(hy - 56)}q6 4 4 10M${f(hx - 18)} ${f(hy - 80)}q-6 4 -4 10M${f(hx + 56)} ${f(hy - 44)}q6 2 6 8`,
  ],
  parts: [
    place(tree({ h: 172, r: 56, dx: 46 }), 'translate(28 266)'),
    place(openBook(), `translate(34 ${GROUND + 6}) rotate(-8) scale(1.1)`),
    place(sister({ mood: 'smile', arms: SIS_ARMS.stroke, book: false, lap: true, tilt: 8 }), SIS),
    place(alice({ pose: 'stand', mood: 'wow', look: -1 }), ALICE),
    ...leaves.map(([x, y, r, c]) => place(leaf(c), `translate(${f(x)} ${f(y)}) rotate(${r}) scale(1.7)`)),
  ],
});
