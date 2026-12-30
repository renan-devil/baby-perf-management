import { PAL } from '../lib.mjs';
import { compose, flea, king, oval, place, princess } from './characters.mjs';

// The Leaping Match, 2: the Flea, in his smart little coat, bows low and politely to the King on his
// throne and to the Princess on her chair, who smile down at him. Bow, bow, bow.
const FLEA = 'translate(80 282) scale(2.1)';
const KING = 'translate(270 252) scale(0.95)';
const PRINCESS = 'translate(361 252) scale(0.95)';
const floor = 'M0 250C120 246 280 248 400 246L400 300L0 300Z';
const shadows = oval(82, 283, 44, 5) + oval(270, 253, 50, 5) + oval(361, 253, 36, 4);

export default compose({
  title: 'The Flea bows to the King and the Princess',
  seed: 7102,
  washes: [
    { c: PAL.ochre, o: 0.3, d: floor },
    { c: PAL.slate, o: 0.35, d: shadows },
  ],
  // bow, bow: little curved marks round his bent back
  fine: ['M70 150q14 -8 26 -2M76 136q16 -10 32 -2'],
  parts: [place(king(), KING), place(princess(), PRINCESS), place(flea({ pose: 'bow' }), FLEA)],
});
