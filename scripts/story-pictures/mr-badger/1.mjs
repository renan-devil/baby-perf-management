import { hatch } from '../lib.mjs';
import { BADGER_ARMS, badger, compose, fireplace, kitchen, merge, place, spoon } from './characters.mjs';

// Mr Badger, 1 (cover): the morning after The Wild Wood. Mr Badger, big and grey in his long
// dressing gown and old red slippers, stands in his warm kitchen holding up his big wooden spoon
// (the porridge pot hangs over the fire behind him), and smiles his wise, kind smile. Badger, the
// Mole and the Rat are the ones from The Wild Wood; this story's new things are in characters.mjs.
const BT = 'translate(170 284) scale(1.8)';

export default compose({
  title: 'Mr Badger',
  seed: 9501,
  fine: [hatch(20, 292, 380, 294, 6, 6, 168, 51)],
  parts: [
    kitchen({ fy: 264, hams: [100, 272], plates: [22, 50], gaps: [[100, 240]] }),
    place(fireplace({ pot: true, w: 120 }), 'translate(310 264)'),
    place(merge(badger({ mood: 'happy', look: 0, arms: BADGER_ARMS.candle }), place(spoon(), 'translate(31 -72) rotate(8)')), BT),
  ],
});
