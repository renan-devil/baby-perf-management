import { PAL, hatch, tufts } from '../lib.mjs';
import { at, bark, burst, compose, daddy, place, stranger, taffy } from './characters.mjs';

// How the First Letter Was Written, 10: everybody laughs and laughs. Daddy holds up Taffy's bark
// picture for all to see, Taffy laughs and waves, and the Stranger, his hair washed clean and his
// feathers back, smiles in his new shell necklace.
const ground = 'M0 254C80 250 170 256 260 253C320 251 370 254 400 252';

const S = 1.12;
const DA = `translate(206 254) scale(${S})`;
const dad = daddy({ mouth: 'laugh', eyes: 'shut', arms: [[[-4, -52], [-14, -34], [-16, -14, 8.5]], [[6, -52], [30, -58], [40, -90, 8.5]]] });
const [hx, hy] = at(DA, ...dad.hands[1]);

const man = stranger({ necklace: true, bag: false, mouth: 'laugh', eyes: 'shut', arms: [[[-4, -52], [-12, -34], [-14, -16]], [[4, -52], [18, -40], [30, -46]]] });
const girl = taffy({ mouth: 'laugh', eyes: 'shut', arms: [[[-4, -27], [-16, -36], [-22, -50]], [[4, -27], [18, -32], [26, -46]]] });

export default compose({
  title: 'Everyone laughs; Daddy holds up Taffy’s picture',
  seed: 720,
  washes: [{ c: PAL.green, o: 0.34, d: 'M0 250C80 246 170 252 260 249C320 247 370 250 400 248L400 300L0 300Z' }],
  lines: [ground],
  fine: [
    burst(hx, hy - 52, -90, 9, 40),
    burst(74, 64, -110, 8, 30),
    burst(356, 120, -60, 8, 30),
    hatch(10, 272, 390, 276, 12, 7, 165, 9),
    tufts([[24, 254], [150, 254], [290, 253], [384, 252]], 9, 2),
  ],
  parts: [
    place(man, `translate(84 254) scale(${S * 1.05})`),
    place(dad, DA),
    place(bark(62, 44), `translate(${hx + 4} ${hy - 22}) rotate(4)`),
    place(girl, `translate(330 254) scale(${-S * 1.15} ${S * 1.15})`),
  ],
});
