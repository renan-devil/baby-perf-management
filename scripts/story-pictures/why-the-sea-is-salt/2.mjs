import { PAL, hatch } from '../lib.mjs';
import { ARMS, brother, compose, dot, greyMan, ham, place } from './characters.mjs';

// Why the Sea Is Salt, 2: at the round door in the snowy hill, two little grey men with long pointed
// hats come out sniffing and reach for the ham, and the kind brother holds it out to them.
const G = 262; // the ground
const B = `translate(300 ${G}) scale(1.3)`;
const H = 'translate(208 205) scale(1.3)';
const M1 = `translate(66 ${G}) scale(1.5)`;
const M2 = `translate(150 ${G}) scale(1.7)`;

const hill = `M-10 ${G}C-10 160 40 92 130 88C210 86 250 150 262 ${G}`;
const door = `M24 ${G}L24 180C24 140 100 140 100 180L100 ${G}`;
const doorFill = `${door}Z`;
// the open door, swung back against the hill, with planks and a round handle
const leaf = `M100 ${G}L100 180C100 160 112 150 120 152L120 ${G - 6}Z`;
const planks = `M107 162L107 ${G - 2}M114 156L114 ${G - 4}`;
const ground = `M0 ${G}C80 ${G - 2} 160 ${G + 2} 240 ${G}C300 ${G - 2} 360 ${G + 1} 400 ${G}`;
/** A snowy fir tree, its trunk foot at (x, y), h tall. */
const fir = (x, y, h) => {
  const w = h * 0.3;
  return `M${x} ${y - h}L${x + w * 0.55} ${y - h * 0.62}L${x + w * 0.3} ${y - h * 0.62}L${x + w} ${y - h * 0.2}L${x - w} ${y - h * 0.2}L${x - w * 0.3} ${y - h * 0.62}L${x - w * 0.55} ${y - h * 0.62}Z`;
};
const firs = [fir(368, G - 2, 120), fir(232, 120, 60)];
const trunks = `M368 ${G - 2}L368 ${G - 24}M232 120L232 108`;
const flakes = [[40, 40], [92, 26], [180, 36], [270, 30], [320, 74], [258, 96], [18, 110], [390, 40], [300, 140]]
  .map(([x, y]) => dot(x, y, 1.8))
  .join('');
const SKY = 'M0 0L400 0L400 62C340 66 290 72 250 84C200 64 80 60 0 116Z';
const sniff = 'M180 166q4 -6 0 -12M190 162q4 -6 0 -12M110 182q4 -6 0 -12';

export default compose({
  title: 'The little grey men want the ham',
  seed: 4032,
  washes: [
    { c: PAL.sky, o: 0.45, d: SKY },
    { c: PAL.slate, o: 0.15, d: SKY },
    { c: PAL.green, o: 0.35, d: `${hill}Z` },
    { c: PAL.ochre, o: 0.6, d: doorFill },
    { c: PAL.terracotta, o: 0.8, d: leaf },
    { c: PAL.green, o: 0.75, d: firs.join('') },
    { c: PAL.slate, o: 0.2, d: `M0 ${G}L400 ${G}L400 300L0 300Z` },
  ],
  whites: flakes,
  lines: [hill, door, leaf, ground, ...firs, trunks],
  fine: [planks, dot(116, 212, 2.2), sniff, hatch(20, 282, 380, 286, 12, 6, 160, 4)],
  glints: flakes,
  parts: [
    place(greyMan({ mood: 'happy' }), M1),
    place(greyMan({ mood: 'greedy' }), M2),
    place(brother({ mood: 'happy', arms: ARMS.give }), B),
    place(ham(), H),
  ],
});
