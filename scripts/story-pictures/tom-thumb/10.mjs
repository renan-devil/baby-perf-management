import { PAL, hatch } from '../lib.mjs';
import { TOM_ARMS, TOM_LEGS, at, compose, father, mother, motherHand, oval, place, tom } from './characters.mjs';

// Tom Thumb, 10: home again by the fire. His mother holds Tom up on her open hand, and he sits there
// on her palm, happy; his father leans in close, smiling at him. The hearth glows warm behind them.
const MO = 'translate(200 346) scale(1.85)';
const FA = 'translate(364 384) scale(1.95)';
const [hx, hy] = at(...motherHand('hold', 1), MO);
const TOM = `translate(${hx + 2} ${hy - 8}) scale(0.82)`;
// her open hand, palm up, like a little seat for him (over the round hand of her arm)
const palm = `M${hx - 14} ${hy - 6}C${hx - 16} ${hy + 6} ${hx + 12} ${hy + 8} ${hx + 20} ${hy - 4}C${hx + 24} ${hy - 10} ${hx + 22} ${hy - 14} ${hx + 18} ${hy - 12}C${hx + 10} ${hy - 6} ${hx - 6} ${hy - 6} ${hx - 14} ${hy - 6}Z`;
const fingers = `M${hx + 12} ${hy - 6}C${hx + 16} ${hy - 12} ${hx + 20} ${hy - 14} ${hx + 22} ${hy - 12}M${hx + 8} ${hy - 6}C${hx + 12} ${hy - 12} ${hx + 16} ${hy - 13} ${hx + 18} ${hy - 12}`;

// the hearth: a stone chimney breast with an arched opening, a fire and a hanging pot
const breast = 'M0 0L112 0L112 236L0 236Z';
const opening = 'M14 236L14 160C14 128 98 128 98 160L98 236Z';
const mantel = 'M-4 110L118 110L118 122L-4 122Z';
const flames = 'M28 236C22 218 34 206 36 190C44 202 46 212 50 204C52 194 56 186 60 176C66 192 72 204 70 216C76 210 80 204 82 196C90 212 88 226 84 236Z';
const inner = 'M40 236C38 226 44 218 46 210C50 218 54 222 58 214C62 222 66 228 64 236Z';
const logs = 'M24 236L90 230M30 230L88 238';
const stones = 'M8 20l30 0M60 40l36 0M10 66l28 0M52 88l40 0M14 140l0 0M100 150l10 0M2 180l10 0M100 196l10 0';
const glow = oval(56, 196, 120, 110);

export default compose({
  title: 'Tom Thumb: home by the fire',
  seed: 80,
  washes: [
    { c: PAL.ochre, o: 0.3, d: 'M0 0L400 0L400 236L0 236Z' },
    { c: PAL.grey, o: 0.55, d: `${breast}${opening}`, rule: 'evenodd' },
    { c: PAL.ink, o: 0.45, d: opening },
    { c: PAL.terracotta, o: 0.7, d: mantel },
    { c: PAL.ochre, o: 0.55, d: glow },
    { c: PAL.red, o: 0.85, d: flames },
    { c: PAL.ochre, o: 1, d: flames },
    { c: PAL.ochre, o: 1, d: inner },
    { c: PAL.terracotta, o: 0.45, d: 'M0 236L400 236L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.5, d: oval(hx, hy - 26, 36, 40) },
  ],
  whites: inner,
  lines: [breast, opening, mantel, flames, logs, 'M112 236L140 236'],
  fine: [stones, inner, hatch(120, 266, 390, 270, 10, 8, 170, 4), 'M300 30L336 30L336 74L300 74ZM318 30L318 74M300 52L336 52'],
  after: [{ c: PAL.rose, o: 0.7, d: palm }],
  parts: [
    { lines: [palm], fine: [fingers] },
    place(father({ mood: 'happy', look: -1, arms: ['offer', 'down'], lean: -12 }), FA),
    place(mother({ mood: 'happy', look: 1, arms: ['down', 'hold'] }), MO),
    place(tom({ mood: 'happy', look: -0.4, arms: TOM_ARMS.wave, legs: TOM_LEGS.sit }), TOM),
  ],
});
