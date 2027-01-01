import { PAL, hatch, tufts } from '../lib.mjs';
import { MOLE_ARMS, RAT_ARMS, badgerStern, compose, moleSit, moleWow, merge, place, ratWow, table, toastPlate } from './characters.mjs';

// Mr Toad, 2: knock, knock, KNOCK! Mr Badger stands in the Rat's open front door in his long coat,
// with a very serious face, and the Mole and the Rat look up from their breakfast in surprise.
const BT = 'translate(96 270) scale(1.42)';
const MT = 'translate(252 230) scale(1.5)';
const RT = 'translate(338 232) scale(1.3)';

// the Rat's little room: a cream wall, a wooden floor and the open front door, with summer outside
const floor = 'M0 270C100 268 300 272 400 270';
const doorway = 'M30 270L30 86C30 50 162 50 162 86L162 270Z';
const frame = 'M22 272L22 86C22 40 170 40 170 86L170 272';
const leaf = 'M162 270L162 86C170 80 180 80 190 84L190 276Z';
const outside = 'M30 222C70 218 120 224 162 220';
const shelf = 'M214 112L292 112';
const mugs = 'M226 112L226 94L242 94L242 112ZM266 112L266 96L280 96L280 112Z';
const picture = 'M330 30L376 30L376 66L330 66Z';

export default compose({
  title: 'The Badger at the door',
  seed: 9602,
  washes: [
    { c: PAL.ochre, o: 0.26, d: `M-10 -10L410 -10L410 270L-10 270Z${doorway}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.38, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.sky, o: 0.38, d: `M30 222C70 218 120 224 162 220L162 86C162 50 30 50 30 86Z` },
    { c: PAL.green, o: 0.5, d: `${outside}L162 270L30 270Z` },
    { c: PAL.grey, o: 0.6, d: `${frame}L162 270L162 86C162 50 30 50 30 86L30 270Z` },
    { c: PAL.green, o: 0.75, d: leaf },
    { c: PAL.sky, o: 0.7, d: mugs },
    { c: PAL.terracotta, o: 0.5, d: picture },
    { c: PAL.green, o: 0.4, d: 'M336 60L350 44L360 54L368 46L370 60Z' },
  ],
  lines: [floor, frame, doorway, leaf, shelf],
  fine: [mugs, 'M242 98C248 98 248 108 242 108', picture, tufts([[50, 222], [128, 222]], 7, 3), hatch(210, 292, 390, 292, 5, 6, 168, 22)],
  parts: [
    place(badgerStern(), BT),
    place(merge(moleSit({ mood: 'happy', look: -1, arms: MOLE_ARMS.carry, feet: false }), moleWow()), MT),
    place(ratWow({ sit: true, look: -1, arms: RAT_ARMS.down, feet: false }), RT),
    table(212, 392, 206, { h: 34 }),
    place(toastPlate(), 'translate(296 218) scale(1.1)'),
  ],
});
