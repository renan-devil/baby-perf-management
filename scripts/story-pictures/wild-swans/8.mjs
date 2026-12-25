import { PAL } from '../lib.mjs';
import { E_ARMS, K_ARMS, cave, compose, elisaSit, heart, nettlePile, place, youngKing } from './characters.mjs';

// The Wild Swans, 8: a kind young king, out hunting, finds Elisa knitting in the green cave. He
// smiles and holds out his hand to her, and she shyly reaches out to him.
export default compose({
  title: 'The young king finds Elisa in the cave',
  seed: 7108,
  fine: [heart(238, 112, 6)],
  washes: [{ c: PAL.red, o: 0.7, d: heart(238, 112, 6) }],
  parts: [
    cave({ vines: [0, 1, 2] }),
    place(nettlePile(40, 5), 'translate(226 264)'),
    place(elisaSit({ mood: 'happy', look: 1, arms: E_ARMS.reach }), 'translate(150 264) scale(1.2)'),
    place(youngKing({ mood: 'happy', look: -1, arms: K_ARMS.offer }), 'translate(272 266) scale(1.05)'),
  ],
});
