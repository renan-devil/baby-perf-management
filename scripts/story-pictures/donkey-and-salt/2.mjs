import { PAL, hatch } from '../lib.mjs';
import { at, compose, donkey, drop, load, merge, place } from './characters.mjs';

// The Donkey and the Load of Salt, 2: the trick goes wrong. The donkey stands in the middle of the
// river, legs in the water, head hanging low; his sack, stuffed with yellow sponges, is fat and
// soaked, and drips, drip, drip, into the ripples. Slippery stepping stones on either side.
const DT = `translate(196 300) scale(1.45)`;
const surface = 'M0 256C40 252 80 260 120 256C160 252 200 260 240 256C280 252 320 260 360 256C376 254 390 256 400 256';
const ripples = 'M70 270q20 -6 40 0M290 268q20 -6 40 0M30 286q16 -5 32 0M330 288q18 -5 36 0M120 290q20 -5 40 0';
// the stepping stones he slipped from
const stones = 'M10 258C12 244 40 242 46 255M354 257C358 243 386 241 392 255M58 262C62 252 80 252 82 260';
// drips falling from the soaked sack
const drips = [[-52, -72, 1.8], [-56, -46, 1.6], [42, -70, 1.8], [46, -42, 1.6], [-26, -118, 1.4], [20, -120, 1.4]].map(([x, y, s]) => {
  const [px, py] = at(x, y, DT);
  return drop(px, py, s);
});
// splash rings where the drips land
const splash = 'M100 252q8 -8 16 0M286 252q8 -8 16 0';
// tired sweat drops and heavy "oof" lines off his drooping head
const [hx, hy] = at(60, -130, `${DT}`);
const oof = `M${hx - 30} ${hy - 6}l-6 -8M${hx - 18} ${hy - 12}l-2 -10M${hx - 4} ${hy - 12}l3 -9`;
const [wx, wy] = at(-30, -96, DT);
const weight = `M${wx} ${wy}l0 -16M${wx + 14} ${wy - 2}l0 -14M${wx - 14} ${wy - 2}l0 -12`;

export default compose({
  title: 'Splash! The soaked sponges',
  seed: 7102,
  washes: [
    { c: PAL.sky, o: 0.55, d: `${surface}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.35, d: `${stones}Z` },
    { c: PAL.green, o: 0.35, d: 'M0 234C40 230 80 236 110 232L110 256C80 260 40 252 0 256ZM300 232C330 228 370 234 400 230L400 256C370 256 330 252 300 256Z' },
  ],
  lines: [surface, stones],
  fine: [ripples, splash, oof, weight, hatch(20, 292, 380, 294, 8, 6, 170, 3)],
  parts: [
    place(merge(donkey({ mood: 'curious', headTurn: 26 }), load({ kind: 'sponge' })), DT),
    { lines: drips, fine: [], washes: [{ c: PAL.sky, o: 0.9, d: drips.join('') }], whites: [], fills: [], glints: [], once: [] },
  ],
});
