import { PAL, hatch } from '../lib.mjs';
import { BED_PILLOW, RAT_ARMS, coldCloth, compose, merge, place, ratWorried, toadBed, toadSly } from './characters.mjs';

// Mr Toad, 6: "Oh, Ratty, I feel so poorly…" Toad lies in bed with a cold wet cloth on his head,
// pretending to be ill (one sly eye peeping), and the Rat looks at him with a very worried face.
const FY = 272;
const BT = `translate(160 ${FY}) scale(1.2)`;
// his head on the pillow, tipped back a little; the quilt is pulled up to his chin
const HT = `${BT} translate(${BED_PILLOW[0]} ${BED_PILLOW[1]}) rotate(-8) scale(0.95) translate(0 82)`;
const RT = `translate(348 ${FY}) scale(1.38)`;

const floor = `M0 ${FY}C100 ${FY - 2} 300 ${FY + 2} 400 ${FY}`;

export default compose({
  title: '“I feel so poorly…”',
  seed: 9606,
  washes: [
    { c: PAL.rose, o: 0.22, d: `M-10 -10L410 -10L410 ${FY}L-10 ${FY}Z` },
    { c: PAL.terracotta, o: 0.42, d: `${floor}L410 310L-10 310Z` },
  ],
  lines: [floor],
  fine: [hatch(20, 292, 380, 292, 7, 6, 168, 3)],
  parts: [
    place(toadBed(), BT),
    place(merge(toadSly({ head: true, poorly: true, look: 1 }), coldCloth()), HT),
    place(ratWorried({ look: -1, arms: RAT_ARMS.down }), RT),
  ],
});
