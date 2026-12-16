import { PAL, hatch } from '../lib.mjs';
import { ARMS, androcles, compose, lion, place, right } from './characters.mjs';

// Androcles and the Lion, 3: Androcles has hidden in a cave, and an enormous lion comes into its
// mouth. But the Lion does not roar: he stands on three legs, holding up one front paw, and looks at
// Androcles with sad eyes. Androcles presses himself against the rocky wall.
const GROUND = 266;
// inside the cave: rock all round the bright opening on the right
const rock = 'M0 0L400 0L400 300L0 300Z';
const opening = 'M128 266C124 170 170 70 268 58C350 50 400 90 400 120L400 266Z';
const openingEdge = 'M128 266C124 170 170 70 268 58C330 52 380 74 400 100';
const floor = `M0 ${GROUND}C120 ${GROUND - 2} 260 ${GROUND + 2} 400 ${GROUND}`;
const cracks = 'M20 40l14 10l-4 14M60 140l10 6M100 30l12 6M30 220l12 -4M300 20l10 8M360 30l-6 10M12 110l10 4';

export default compose({
  title: 'The Lion holds up his paw',
  seed: 3303,
  washes: [
    { c: PAL.grey, o: 0.6, d: `${rock}${opening}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.18, d: `${rock}${opening}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.green, o: 0.3, d: `M128 ${GROUND - 40}C200 ${GROUND - 46} 300 ${GROUND - 36} 400 ${GROUND - 44}L400 ${GROUND}L128 ${GROUND}Z` },
  ],
  lines: [openingEdge, floor],
  fine: [cracks, hatch(20, 282, 380, 286, 12, 6, 160, 5)],
  parts: [
    place(androcles({ mood: 'wow', look: 2, arms: [ARMS.wall, right(ARMS.down)] }), `translate(56 ${GROUND}) scale(1.15)`),
    place(lion({ pose: 'paw', mood: 'sad', look: [-3, 0.5], thorn: true }), `translate(258 ${GROUND}) scale(-1.3 1.3)`),
  ],
});
