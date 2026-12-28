import { PAL } from '../lib.mjs';
import { BADGER_SEAT_HOLE, BADGER_SIT_ARMS, armchair, badgerSit, compose, fireplace, kitchen, merge, moleScarf, moleSit, otterSit, place, ratSit, rug } from './characters.mjs';

// Mr Badger, 4: Badger, in his dressing gown and slippers, settles into his big armchair by the fire
// (shuffle, shuffle), and the Mole, the Rat and the Otter sit round him on the rug and listen:
// "Now then, what is the news from the river? How is Toad?" Badger lifts a paw as he talks.
const CT = 'translate(212 252) scale(1.12)';
const BT = 'translate(212 258.7) scale(1.12)';
const MT = 'translate(108 294) scale(1.2)';
const RT = 'translate(309 292) scale(1.08)';
const OT = 'translate(363 294) scale(1)';

export default compose({
  title: 'By the fire',
  seed: 9504,
  parts: [
    kitchen({ fy: 252, hams: [150, 300], plates: [], gaps: [[0, 400]] }),
    place(fireplace({ w: 60 }), 'translate(4 252) scale(0.95)'),
    place(rug(196, 24, { outline: false }), 'translate(214 280)'),
    place(armchair({ w: 124, h: 152, c: PAL.green, hole: BADGER_SEAT_HOLE }), CT),
    place(badgerSit({ mood: 'happy', arms: BADGER_SIT_ARMS.talk }), BT),
    place(merge(moleSit({ mood: 'happy', look: 1 }), moleScarf()), MT),
    place(ratSit({ mood: 'happy', look: -1 }), RT),
    place(otterSit({ mood: 'happy', look: -1 }), OT),
  ],
});
