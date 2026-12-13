import { PAL, hatch, tufts } from '../lib.mjs';
import { at, compose, donkey, load, merge, place } from './characters.mjs';

// The Donkey and the Load of Salt, 1 (cover): the little grey donkey trots home along the path from
// the sea, with a big heavy sack of salt slung over his back. Clip, clop, puff, puff: little puffs of
// breath at his nose and dust at his hooves; two gulls in the sky say the sea is not far.
const GROUND = 272;
const DT = `translate(176 ${GROUND}) scale(1.55)`;
const ground = `M10 ${GROUND - 2}C90 ${GROUND - 5} 170 ${GROUND + 1} 250 ${GROUND - 3}C310 ${GROUND - 5} 360 ${GROUND - 1} 392 ${GROUND - 3}`;
// puffs of breath just in front of his nose
const [nx, ny] = at(100, -96, DT);
const cloud = (x, y, s) =>
  `M${x} ${y}q${3 * s} ${-3 * s} ${6 * s} 0q${3 * s} ${-3 * s} ${6 * s} 0q${1 * s} ${4 * s} ${-3 * s} ${4 * s}q${-3 * s} ${3 * s} ${-6 * s} 0q${-4 * s} 0 ${-3 * s} ${-4 * s}Z`;
const puffs = cloud(nx + 8, ny - 2, 2) + cloud(nx + 34, ny - 22, 1.4);
// dust behind his hooves
const dust = `M70 ${GROUND - 6}q-6 -6 -14 -4M62 ${GROUND - 18}q-8 -4 -16 0M84 ${GROUND - 12}q-4 -8 -12 -8`;
const gulls = 'M40 60q6 -6 12 0q6 -6 12 0M80 40q4 -4 8 0q4 -4 8 0';

export default compose({
  title: 'The Donkey and the Load of Salt',
  seed: 7101,
  washes: [{ c: PAL.ochre, o: 0.3, d: `${ground}L392 300L10 300Z` }],
  lines: [ground],
  fine: [puffs, dust, gulls, hatch(30, 286, 380, 290, 9, 5, 160, 7), tufts([[24, GROUND - 2], [320, GROUND - 3], [384, GROUND - 3]], 9, 5)],
  parts: [place(merge(donkey({ mood: 'curious', headTurn: -4 }), load({ kind: 'salt' })), DT)],
});
