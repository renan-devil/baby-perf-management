import { PAL, hatch } from '../lib.mjs';
import { compose, place, whale } from './characters.mjs';

// How the Whale Got His Throat, 4: with both fins and his tail, as fast as he can for the hiccups, the
// Whale swims and swims towards the Mariner's own white cliffs, far away across the sea.
const W = 'translate(226 196) scale(0.64)';
const horizon = 'M0 160C40 159 80 160 120 160C130 160 140 160 150 161M380 161C388 160 394 160 400 160';
// the white cliffs, far off on the left, with green grass on top
const cliffs = 'M0 160L0 112C20 108 40 112 56 106C74 100 92 104 104 110L112 160';
const cliffEdges = 'M18 160L20 116M44 160L46 112M70 160L72 106M92 160L94 108';
const foam =
  // bow wave curling up in front of his nose, and a wake streaming behind
  'M112 188c-3 -3 -3 -7 0 -9M124 176c-1 -4 1 -7 4 -7M100 196c-3 -2 -4 -6 -2 -8M84 210q8 -4 16 0' +
  'M330 214C346 210 360 214 374 210M300 222C320 220 340 224 360 220';
const speed = 'M262 118L300 116M286 104L320 103M248 132L270 131M380 142L398 140M378 186L398 186';

export default compose({
  title: 'The Whale swims for the white cliffs',
  seed: 144,
  washes: [
    { c: PAL.sky, o: 0.5, d: 'M0 160C40 159 80 160 120 160C200 161 260 160 400 160L400 300L0 300Z' },
    { c: PAL.sky, o: 0.3, d: 'M0 236C80 230 160 240 240 234C300 230 360 238 400 234L400 300L0 300Z' },
    { c: PAL.green, o: 0.6, d: 'M0 116C20 112 40 116 56 110C74 104 92 108 104 114L104 106C92 100 74 96 56 102C40 108 20 104 0 108Z' },
    { c: PAL.grey, o: 0.3, d: 'M0 160L0 114C20 110 40 114 56 108C74 102 92 106 104 112L112 160Z' },
  ],
  whites: 'M330 212C340 206 356 206 372 208C360 214 344 216 330 212Z',
  lines: [horizon, 'M96 206C104 200 112 198 118 202C116 196 122 190 130 192C128 186 134 180 142 184', cliffs, 'M60 204C90 202 110 206 132 204M372 205C380 203 390 205 400 204'],
  fine: [
    cliffEdges,
    hatch(4, 150, 108, 150, 9, 6, 100, 4),
    foam,
    speed,
    'M30 210q12 -6 24 0M90 230q14 -7 28 0M200 250q14 -7 28 0M320 240q12 -6 24 0M60 270q12 -6 24 0M260 280q12 -6 24 0',
    'M170 60q5 -5 10 0q5 -5 10 0M210 80q4 -4 8 0q4 -4 8 0',
  ],
  parts: [place(whale({ mouth: 'closed', belly: false, low: true, spout: true }), W)],
});
