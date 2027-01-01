import { PAL, hatch } from '../lib.mjs';
import { MORE_TOAD_ARMS, bench, compose, judge, place, toadSorry } from './characters.mjs';

// Mr Toad, 9: in the court, the judge in his long curly wig looks down at Toad over his glasses.
// "What do you have to say?" And Toad, very small and very sorry, has nothing to say at all.
const FY = 280;
const JT = 'translate(140 162) scale(1.4)';
const TT = `translate(322 ${FY}) scale(0.9)`;

const floor = `M0 ${FY}C100 ${FY - 2} 300 ${FY + 2} 400 ${FY}`;

export default compose({
  title: 'Toad and the judge',
  seed: 9609,
  washes: [
    { c: PAL.slate, o: 0.18, d: `M-10 -10L410 -10L410 ${FY}L-10 ${FY}Z` },
    { c: PAL.ochre, o: 0.2, d: `M-10 -10L410 -10L410 ${FY}L-10 ${FY}Z` },
    { c: PAL.terracotta, o: 0.4, d: `${floor}L410 310L-10 310Z` },
  ],
  lines: [floor],
  fine: [hatch(20, 296, 380, 296, 7, 6, 168, 11)],
  parts: [
    place(judge(), JT),
    place(bench(226, FY - 162), 'translate(140 162)'),
    place(toadSorry({ look: -1, arms: MORE_TOAD_ARMS.clasp }), TT),
  ],
});
