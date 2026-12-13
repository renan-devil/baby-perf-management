import { PAL } from '../lib.mjs';
import { dot, oval } from '../stone-soup/characters.mjs';

// The Donkey and the Load of Salt: the little grey donkey (the same one as in The Donkey in the Lion's
// Skin) and the sacks slung over his back, shared by the two pictures. The build only draws files
// named <n>.mjs, so this file is not a picture.

export { at, compose, place, merge, dot, oval } from '../stone-soup/characters.mjs';
import { donkey as lionSkinDonkey } from '../donkey-in-lions-skin/characters.mjs';

/** The donkey, without his pale belly patch (the sack hangs over it). */
export function donkey(opts) {
  const d = lionSkinDonkey(opts);
  return { ...d, whites: d.whites.slice(1) };
}

// ---------------------------------------------------------------------------------------------
// The load, in the donkey's own coordinates (hooves at y = 0, back at about y = -87): a strap over
// his back and a big lumpy sack hanging on his near side, its neck tied with string.
//   kind: 'salt' (a pale sack, a few white crystals spilling from its neck)
//         'sponge' (a fat, soaked, darker sack with yellow sponges poking out and drips falling)
const strap = 'M-6 -90C-4 -80 -3 -72 -2 -64M6 -90C8 -80 9 -72 10 -64';
const saltSack = 'M-32 -82C-44 -62 -44 -30 -28 -20C-8 -12 18 -14 28 -24C40 -42 34 -72 24 -84C12 -92 -20 -92 -32 -82Z';
const saltNeck = 'M-16 -88C-18 -94 -24 -100 -28 -104C-16 -102 -2 -108 14 -104C10 -98 6 -94 6 -88';
const saltTie = 'M-17 -91C-8 -87 0 -87 7 -91';
const saltHeap = 'M-22 -103C-16 -112 2 -114 10 -104C0 -102 -12 -102 -22 -103Z';
const saltMarks = 'M-28 -60q14 5 30 0M-20 -42q12 4 24 0M18 -72q5 10 3 22';
// the soaked sack is fatter and sags lower
const wetSack = 'M-38 -76C-46 -58 -44 -32 -28 -24C-8 -16 20 -18 30 -30C40 -46 36 -70 26 -80C12 -88 -24 -88 -38 -76Z';
const wetMarks = 'M-30 -52q14 6 30 0M-20 -36q12 4 24 0M20 -66q6 10 3 24';
// yellow sponges poking out of the sack's open neck
const sponges = [oval(-12, -94, 12, 9), oval(6, -96, 10, 8)];
const spongeHoles = [dot(-16, -96, 1.6), dot(-9, -91, 1.3), dot(-6, -98, 1.2), dot(4, -98, 1.4), dot(9, -93, 1.2)];

export function load({ kind = 'salt' } = {}) {
  if (kind === 'salt') {
    return {
      lines: [saltSack, saltNeck],
      fine: [strap, saltTie, saltMarks, saltHeap, 'M-10 -108l1 1M-2 -107l1 1M-14 -105l1 1M2 -110l1 1'],
      washes: [
        { c: PAL.ochre, o: 0.55, d: `${saltSack}${saltNeck}Z` },
        { c: PAL.terracotta, o: 0.25, d: saltSack },
        { c: PAL.terracotta, o: 0.6, d: 'M-6 -90C-4 -80 -3 -72 -2 -64L10 -64C9 -72 8 -80 6 -90Z' },
      ],
      fills: [],
      // a little white heap of salt in the sack's open neck
      whites: [saltHeap],
      glints: [],
    };
  }
  return {
    lines: [wetSack, ...sponges],
    fine: [strap, wetMarks],
    washes: [
      { c: PAL.grey, o: 0.6, d: wetSack },
      { c: PAL.slate, o: 0.55, d: wetSack },
      { c: PAL.sky, o: 0.4, d: wetSack },
      { c: PAL.ochre, o: 0.95, d: sponges.join('') },
      { c: PAL.terracotta, o: 0.6, d: 'M-6 -90C-4 -80 -3 -72 -2 -64L10 -64C9 -72 8 -80 6 -90Z' },
    ],
    whites: [],
    fills: spongeHoles,
    glints: [],
  };
}

/** A falling drop of water, its tip at (x, y). */
export const drop = (x, y, s = 1) =>
  `M${x} ${y}C${x + 3 * s} ${y + 5 * s} ${x + 4 * s} ${y + 8 * s} ${x} ${y + 10 * s}C${x - 4 * s} ${y + 8 * s} ${x - 3 * s} ${y + 5 * s} ${x} ${y}Z`;
