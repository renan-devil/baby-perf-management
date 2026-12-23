import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, dot, move, place, stag, stagHeadAlone } from './characters.mjs';

// The Stag at the Pool, 1 (cover): on a hot summer day the Stag stands at the edge of a clear, still
// pool, head bowed over the water, and smiles at the reflection of his great branching antlers.
const G = 188;
const STAG = `translate(112 ${G}) scale(1.08)`;
// the water's surface is the bank's edge; the reflection is mirrored there (a little smaller, so
// the antlers fit in the pool)
const W = 192;
const MIRROR = `translate(236 ${W}) scale(0.8 -0.8) translate(-236 ${-W}) ${STAG}`;

const pool = `M182 ${W}C240 ${W - 6} 330 ${W - 8} 400 ${W - 4}L400 300L130 300C140 270 170 240 182 ${W}Z`;
const poolEdge = `M400 ${W - 4}C330 ${W - 8} 240 ${W - 6} 182 ${W}C170 240 140 270 130 300`;
const bank = `M0 ${G}C40 ${G - 3} 110 ${G + 2} 182 ${W}`;
const ripples = 'M206 226q12 -3 24 0M300 262q16 -3 32 0M226 286q12 -2 24 0M346 222q10 -2 20 0M330 290q10 -2 20 0';
const sun = dot(350, 52, 20);
// the forest he came out of, at the back on the left
// a round bush at the edge of the forest he came out of, far on the left
const bush = 'M-4 186C-14 176 -10 158 4 156C8 142 28 142 32 154C44 156 46 176 36 186';
const bushFill = `${bush}Z`;
const reeds = 'M376 196q-2 -20 -8 -34M382 196q2 -24 -1 -40M388 196q4 -18 10 -28M140 266q-4 -18 -12 -28M146 268q0 -20 -4 -34';

// the reflection: the head and antlers, upside down and pale in the water
const head = stagHeadAlone('admire');
const refl = move(head, MIRROR);
const reflection = {
  fine: [...refl.lines, ...refl.fine],
  washes: refl.washes.map((w) => ({ ...w, o: (w.o ?? 0.72) * 0.7 })),
};

export default compose({
  title: 'The Stag admires his antlers in the pool',
  seed: 3187,
  washes: [
    { c: PAL.green, o: 0.38, d: `M0 ${G - 4}C40 ${G - 7} 90 ${G - 2} 160 ${W - 4}L400 ${W - 8}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.75, d: pool },
    { c: PAL.ochre, o: 0.9, d: sun },
    { c: PAL.green, o: 0.7, d: bushFill },
    { c: PAL.slate, o: 0.25, d: `M50 ${G + 4}C50 ${G - 1} 120 ${G - 2} 176 ${G + 2}C184 ${G + 6} 170 ${G + 9} 130 ${G + 9}C90 ${G + 9} 50 ${G + 8} 50 ${G + 4}Z` },
    ...reflection.washes,
  ],
  lines: [bank, poolEdge],
  fine: [
    sun,
    rays(350, 52, 26, 40, 12, 5),
    bush,
    reeds,
    ...reflection.fine,
    ripples,
    hatch(20, 226, 110, 236, 6, 6, 160, 6),
    tufts([[44, G - 1], [112, G], [170, W - 2], [60, 262]], 9, 8),
  ],
  parts: [place(stag('admire'), STAG)],
});
