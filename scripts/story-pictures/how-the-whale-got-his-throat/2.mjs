import { PAL } from '../lib.mjs';
import { compose, knife, mariner, place, raft } from './characters.mjs';

// How the Whale Got His Throat, 2: in the middle of the sea, the shipwrecked Mariner sits on his raft
// in his blue canvas trousers and his braces (you must not forget the braces), trailing his toes in
// the water, with his jack-knife beside him.
const R = 'translate(160 236) scale(1.5)';
const horizon = 'M0 196C100 194 300 198 400 195';
const horizonL = 'M0 196C60 195 130 195 186 196';
const horizonR = 'M268 197C320 197 360 196 400 195';
const water = 'M0 250C20 246 34 252 50 249M330 250C350 245 370 252 400 248';

export default compose({
  title: 'The shipwrecked Mariner on his raft',
  seed: 142,
  washes: [
    { c: PAL.sky, o: 0.45, d: `${horizon}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.3, d: 'M0 262C100 256 200 268 300 260C340 257 370 264 400 261L400 300L0 300Z' },
    { c: PAL.sky, o: 0.25, d: 'M20 196C40 188 70 188 90 196ZM300 196C316 190 336 190 350 196Z' },
  ],
  lines: [horizonL, horizonR, water],
  fine: [
    'M40 222q14 -7 28 0M320 220q14 -7 28 0M30 278q12 -6 24 0M120 286q14 -7 28 0M330 280q12 -6 24 0M200 292q10 -5 20 0',
    // ripples where his toes dip in
    'M240 284q18 6 36 0M234 292q26 8 52 0',
    'M72 76q6 -6 12 0q6 -6 12 0M300 60q5 -5 10 0q5 -5 10 0M330 84q4 -4 8 0q4 -4 8 0',
  ],
  parts: [place(raft(), R), place(place(knife(), 'translate(-44 -2)'), R), place(place(mariner({ pose: "sit" }), "translate(40 -3)"), R)],
});
