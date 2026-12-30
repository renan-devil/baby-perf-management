import { PAL, hatch, tufts } from '../lib.mjs';
import { E_FISH, at, compose, eagle, fish, jackdaw, place } from './characters.mjs';

// The Eagle and the Jackdaw, 1 (cover): whoosh! The great golden Eagle swoops low over the lake and
// lifts a big silver fish in her claws, splash! On a branch of the tree by the shore, the little black
// Jackdaw watches her, chin up, thinking "I can do that!".
const EAGLE = 'translate(264 130) rotate(-10) scale(1.02)';
const JACKDAW = 'translate(102 152) scale(1.1)';
const [fx, fy] = at(E_FISH[0], E_FISH[1], EAGLE);

const lake = 'M92 300C96 262 112 230 150 214C200 206 300 207 400 211L400 300Z';
const bank = 'M0 218C60 214 120 212 160 212C120 228 100 262 96 300L0 300Z';
const trunk = 'M14 300C22 260 24 220 26 180C28 150 26 120 22 96M50 300C44 262 44 222 46 190';
const branch = 'M46 190C72 168 100 156 136 150C140 148 140 144 136 144C100 146 70 156 44 172';
const leaves = 'M-6 104C-12 80 4 54 26 56C32 36 60 32 72 50C90 44 102 60 94 76C106 88 94 104 78 102C64 114 38 112 28 106C14 114 -2 114 -6 104Z';

export default compose({
  title: 'The Eagle catches a fish',
  seed: 9101,
  washes: [
    { c: PAL.sky, o: 0.55, d: lake },
    { c: PAL.sky, o: 0.2, d: 'M150 60C160 40 196 38 206 54C222 50 236 62 226 74C196 80 162 78 150 60Z' },
    { c: PAL.green, o: 0.55, d: leaves },
    { c: PAL.terracotta, o: 0.5, d: 'M14 300C22 260 24 220 26 180C28 150 26 120 22 96L34 100C34 140 40 170 44 172C70 156 100 146 136 144C140 148 136 150 136 150C100 156 72 168 46 190C44 222 44 262 50 300Z' },
    { c: PAL.green, o: 0.45, d: bank },
  ],
  lines: ['M0 218C60 214 120 212 160 212', 'M92 300C96 262 112 230 150 214C200 206 300 207 400 211', trunk, branch, leaves],
  fine: [
    'M150 60C160 40 196 38 206 54C222 50 236 62 226 74',
    // splash! drops leaping up under the fish, and rings spreading on the water
    `M${fx - 60} ${fy + 44}C${fx - 30} ${fy + 36} ${fx + 30} ${fy + 36} ${fx + 64} ${fy + 44}`,
    `M${fx - 90} ${fy + 58}C${fx - 40} ${fy + 50} ${fx + 40} ${fy + 50} ${fx + 96} ${fy + 58}`,
    // the splash where she snatched it from the water
    `M${fx - 34} 210l4 -14l6 10l5 -20l6 16l6 -12l5 18l6 -10l3 12`,
    `M${fx - 10} ${fy + 16}q-3 4 0 6q3 -2 0 -6M${fx + 14} ${fy + 20}q-3 4 0 6q3 -2 0 -6M${fx - 26} ${fy + 22}q-3 4 0 6q3 -2 0 -6`,
    'M160 246l26 0M150 272l40 0M300 278l40 0M230 290l30 0', tufts([[70, 240], [24, 290], [82, 282]], 10, 4),
    hatch(28, 200, 34, 280, 4, 8, 80, 4),
    // whoosh: the wind of her wings
    'M120 150q20 -6 40 2M112 166q22 -4 44 4M130 182q16 -2 30 4',
  ],
  once: `<path d="M${fx - 22} ${fy + 8}a2 2 0 1 0 0.1 0M${fx + 6} ${fy - 2}a1.6 1.6 0 1 0 0.1 0M${fx + 40} ${fy + 10}a2 2 0 1 0 0.1 0M${fx - 40} ${fy + 14}a1.6 1.6 0 1 0 0.1 0"/>`,
  parts: [place(jackdaw({ wings: 'fold', mood: 'proud' }), JACKDAW), place(fish(), `translate(${fx} ${fy}) rotate(-6)`), place(eagle(), EAGLE)],
});
