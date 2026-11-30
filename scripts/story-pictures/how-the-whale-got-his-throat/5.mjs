import { PAL } from '../lib.mjs';
import { compose, grating, mariner, place, whale } from './characters.mjs';

// How the Whale Got His Throat, 5: the Whale has rushed halfway up the beach below the white cliffs
// and opened his mouth wide. The Mariner steps out onto the sand, waving, and the criss-cross grating
// he made from his raft, tied with his braces, is stuck tight in the Whale's throat for ever.
const W = 'translate(244 182) scale(0.68)';
const GR = 'translate(-94 12) rotate(-14) scale(0.9)'; // in the whale's own coordinates, in his throat
const horizon = 'M130 132C200 131 300 133 400 131';
const surf = 'M248 214C270 238 300 262 336 284M200 230l-4 6M340 250q12 -5 24 0M352 280q12 -5 24 0M320 226q10 -5 20 0';
// the white cliffs on the left, behind the Mariner
const cliffs = 'M0 132L0 70C24 64 46 70 66 62C90 54 112 60 128 70L136 132';
const cliffEdges = 'M20 132L22 76M48 132L50 70M78 132L80 62M106 132L108 66';

export default compose({
  title: 'Change here for home!',
  seed: 145,
  washes: [
    { c: PAL.sky, o: 0.5, d: 'M136 132C200 131 300 133 400 131L400 300L340 300C300 274 262 248 230 214C196 176 170 150 136 132Z' },
    { c: PAL.ochre, o: 0.32, d: 'M0 132L136 132C170 150 196 176 230 214C262 248 300 274 340 300L0 300Z' },
    { c: PAL.grey, o: 0.3, d: 'M0 132L0 72C24 66 46 72 66 64C90 56 112 62 128 72L136 132Z' },
    { c: PAL.green, o: 0.6, d: 'M0 76C24 70 46 76 66 68C90 60 112 66 128 76L128 68C112 58 90 52 66 60C46 68 24 62 0 66Z' },
  ],
  lines: [horizon, cliffs, 'M234 218C264 250 300 274 340 300', 'M136 132C142 135 147 138 152 142'],
  fine: [
    cliffEdges,
    surf,
    'M30 240l-3 2M60 280l3 2M140 284l-3 2M180 262l3 1M250 288l-3 2M24 160l2 2M150 200l3 -1',
    'M190 38q5 -5 10 0q5 -5 10 0M230 56q4 -4 8 0q4 -4 8 0',
    // the Mariner's footprints across the sand from the whale's mouth
    'M160 236l4 1M144 246l4 1M128 256l4 1',
  ],
  parts: [
    place(whale({ mouth: 'open', eye: 'wow', grooves: false }), W),
    place(place(grating(), GR), W),
    place(mariner({ pose: 'stand' }), 'translate(78 262)'),
  ],
});
