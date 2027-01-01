import { PAL, hatch, tufts } from '../lib.mjs';
import { HALL_TOP_STEP, MORE_TOAD_ARMS, at, badgerStern, compose, hallFront, place, toadStartled } from './characters.mjs';

// Mr Toad, 3: down the steps of Toad Hall comes Mr Toad, in enormous goggles and his driving cap,
// ready for a jolly drive, and he stops dead: there is Mr Badger at the bottom, frowning at him.
const HT = 'translate(282 276) scale(0.9)';
const [, top] = at(0, HALL_TOP_STEP, HT);
const TT = `translate(282 ${top}) scale(1.08)`;
const BT = 'translate(84 282) scale(1.44)';
const ground = 'M0 276C60 274 120 278 161 276';

export default compose({
  title: 'Toad sees the Badger',
  seed: 9603,
  washes: [{ c: PAL.green, o: 0.38, d: 'M0 276C60 274 120 278 161 276L161 310L0 310Z' }, { c: PAL.grey, o: 0.3, d: 'M161 276L400 276L400 310L161 310Z' }],
  lines: [ground],
  fine: [tufts([[20, 276], [160, 276]], 8, 5), hatch(20, 294, 150, 294, 4, 6, 168, 8)],
  parts: [
    place(hallFront(), HT),
    place(toadStartled({ look: -1, arms: MORE_TOAD_ARMS.startle, goggles: true, cap: true }), TT),
    place(badgerStern({ look: 1 }), BT),
  ],
});
