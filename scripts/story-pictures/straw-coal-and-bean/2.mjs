import { PAL, hatch, tufts } from '../lib.mjs';
import { bean, coal, compose, dot, limb, place, straw } from './characters.mjs';

// The Straw, the Coal and the Bean, 2: the Straw lies across the little brook like a bridge, her
// feet on this bank and her hands holding the far one. The Coal, still glowing, has stopped in the
// middle of her, frightened by the water gurgling below (eyes wide, mouth "o", arms up, shaking),
// and the Straw under him begins to smoke. The Bean watches from the bank, its hands up.
const BANK = 206; // the top of both banks
const ST = `translate(104 ${BANK - 10}) rotate(90) scale(1.5)`; // the Straw lying down, head to the right
const DECK = BANK - 20.5; // the top of the Straw, where the Coal stands

const leftBank = `M0 ${BANK + 1}C40 ${BANK - 1} 90 ${BANK + 2} 128 ${BANK}C140 ${BANK + 8} 148 ${BANK + 22} 156 300`;
const rightBank = `M400 ${BANK}C360 ${BANK - 1} 310 ${BANK + 2} 272 ${BANK}C260 ${BANK + 8} 252 ${BANK + 22} 244 300`;
const water = 'M136 232C160 228 180 234 200 231C220 228 240 233 266 230L250 300L150 300Z';
const surface = 'M142 232C162 228 182 234 200 231C220 228 238 233 260 230';
const ripples = 'M166 252c8 -3 16 -3 24 0M210 262c7 -3 14 -3 21 0M176 280c8 -3 16 -3 24 0M222 288c5 -2 10 -2 15 0';
const bubbles = dot(196, 246, 2.6) + dot(204, 256, 2) + dot(198, 266, 1.6);
// Smoke curling up from the Straw on either side of the Coal, into two little grey clouds.
const wisp = (k) =>
  `${limb([[210 + k * 46, 184, 4], [210 + k * 54, 170, 7], [210 + k * 46, 156, 8], [210 + k * 58, 142, 9]])}Z`;
const smoke = 'M256 182c6 -8 -4 -14 4 -24c6 -8 -4 -14 4 -24M164 182c-6 -8 4 -14 -4 -24c-6 -8 4 -14 -4 -24';
const cloud = (x, y) => `M${x - 14} ${y}c-6 -2 -6 -12 2 -12c0 -8 12 -10 14 -3c6 -5 16 -1 13 6c6 1 6 9 -1 9Z`;
const puffs = cloud(146, 138) + cloud(276, 138);
// where the Coal stands, the Straw is going black
const scorch = 'M182 188C196 185 224 185 238 188C238 194 224 197 210 197C196 197 182 194 182 188Z';

export default compose({
  title: 'The Straw, the Coal and the Bean',
  seed: 5102,
  washes: [
    { c: PAL.green, o: 0.5, d: `${leftBank}L0 300Z` },
    { c: PAL.green, o: 0.5, d: `${rightBank}L400 300Z` },
    { c: PAL.ochre, o: 0.25, d: `${leftBank}L0 300Z${rightBank}L400 300Z` },
    { c: PAL.sky, o: 0.85, d: water },
    { c: PAL.grey, o: 0.7, d: puffs + wisp(-1) + wisp(1) },
  ],
  after: [{ c: PAL.ink, o: 0.45, d: scorch }],
  lines: [leftBank, rightBank, surface],
  fine: [
    ripples,
    bubbles,
    smoke,
    puffs,
    hatch(20, BANK + 30, 110, BANK + 34, 5, 6, 160, 5),
    hatch(290, BANK + 32, 380, BANK + 30, 5, 6, 160, 7),
    tufts([[20, BANK], [96, BANK + 1], [300, BANK], [384, BANK]], 9, 4),
  ],
  parts: [
    place(straw({ pose: 'stretch', look: 0, mouth: 'oh' }), ST),
    place(bean({ arms: 'up', look: 1.6 }), `translate(54 ${BANK}) scale(1.35)`),
    place(coal({ mood: 'scared', look: 0 }), `translate(210 ${DECK}) scale(1.3)`),
  ],
});
