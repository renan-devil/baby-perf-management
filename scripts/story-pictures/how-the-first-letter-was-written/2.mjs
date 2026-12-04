import { PAL, hatch, rays } from '../lib.mjs';
import { at, brokenSpear, compose, daddy, place, spearPoint } from './characters.mjs';

// How the First Letter Was Written, 2: Tegumai stands in the river pulling at his spear, stuck in the
// mud, and crack! it snaps in two: he is left holding one half, the point stays in the water.
const water = 'M0 206C60 202 120 208 180 204C250 200 320 207 400 203L400 300L0 300Z';
const surface = 'M0 206C60 202 120 208 180 204C250 200 320 207 400 203';
const ripples = 'M120 222c10 -3 22 -3 30 0M262 218c10 -3 20 -3 28 0M40 246c10 -3 20 -3 28 0M320 252c10 -3 20 -3 30 0M180 268c12 -3 24 -3 34 0';
const bankL = 'M0 150C20 148 40 154 52 166C60 176 62 190 60 205';
const reeds = 'M18 150c-2 -16 0 -30 4 -40M28 152c2 -14 6 -24 12 -30M10 152c-4 -10 -8 -16 -14 -20';

const D = 'translate(150 292) scale(1.25)';
const dad = daddy({ legs: 'wade', eyes: 'wide', mouth: 'gasp', lean: -8, arms: [[[-6, -52], [8, -40], [22, -32, 8.5]], [[4, -52], [18, -44], [34, -26, 8.5]]] });
const [h0x, h0y] = at(D, ...dad.hands[0]);
const [h1x, h1y] = at(D, ...dad.hands[1]);
// the spear runs through both hands and slants down into the water
const r = Math.atan2(h1y - h0y, h1x - h0x);
const ang = (r * 180) / Math.PI;
const held = Math.hypot(h1x - h0x, h1y - h0y) + 18 + 40;
const [cx, cy] = [h1x + Math.cos(r) * 40, h1y + Math.sin(r) * 40]; // the break
const gap = 12;
const [px, py] = [cx + Math.cos(r) * gap, cy + Math.sin(r) * gap + 4];

// crack! a jagged flash and little splinters at the break
const flash = `M${cx + 10} ${cy - 44}L${cx + 2} ${cy - 26}L${cx + 14} ${cy - 24}L${cx + 5} ${cy - 8}`;
// a bright star burst behind the break
let star = '';
for (let i = 0; i < 16; i++) {
  const a = (i / 16) * 2 * Math.PI;
  const k = i % 2 ? 13 : 30;
  star += `${i ? 'L' : 'M'}${(cx + 5 + Math.cos(a) * k).toFixed(1)} ${(cy - 2 + Math.sin(a) * k * 0.85).toFixed(1)}`;
}
star += 'Z';
// rings in the water round Daddy's legs
const rings = 'M112 208C124 218 180 220 200 208M98 220C116 234 196 236 214 220';
const splinters = `M${cx + 2} ${cy - 4}l-6 -6M${cx + 10} ${cy + 2}l8 -6M${cx + 8} ${cy + 8}l4 6`;
const splash = `M${px + 30} ${py + 32}c4 -8 10 -10 14 -4M${px + 20} ${py + 30}c-2 -8 -8 -10 -12 -6`;

export default compose({
  title: 'Crack! Tegumai’s spear snaps in two in the river',
  seed: 712,
  washes: [
    { c: PAL.green, o: 0.38, d: `${bankL}L0 205Z` },
    { c: PAL.sky, o: 0.62, d: water },
    { c: PAL.sky, o: 0.3, d: 'M0 230C100 226 200 236 400 226L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.75, d: star },
  ],
  lines: [surface, bankL, flash],
  fine: [ripples, reeds, splinters, splash, rings, star],
  parts: [
    place(brokenSpear(held), `translate(${h0x - 18 * Math.cos(r)} ${h0y - 18 * Math.sin(r)}) rotate(${ang})`),
    place(dad, D),
    place(spearPoint(90), `translate(${px} ${py}) rotate(${ang + 30})`),
  ],
});
