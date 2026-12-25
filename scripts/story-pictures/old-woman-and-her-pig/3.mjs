import { tufts } from '../lib.mjs';
import { ARMS, at, compose, crackle, fire, meadow, oldWoman, oval, oxDrinking, oxMouth, place, pond } from './characters.mjs';

// The Old Woman and Her Pig, 3: by a pond she meets a big brown ox, his head down, drinking.
// "Ox, ox, please drink the water!" she asks, a hand held out to him, and beside her the little fire
// she met before goes "Crackle!"
const O = 'translate(290 262) scale(0.95)';
const W = 'translate(118 270) scale(1.22)';
const F = 'translate(44 272) scale(0.8)';
const [mx, my] = at(...oxMouth(), O);
const ripples = `${oval(mx - 2, my + 3, 13, 3)}${oval(mx - 2, my + 4, 24, 6)}`;

export default compose({
  title: 'The ox drinks from the pond, beside a little crackling fire',
  seed: 5103,
  parts: [
    meadow(266),
    place(pond(124, 28), `translate(${mx - 26} ${my + 10})`),
    place(oxDrinking(), O),
    { fine: [ripples] },
    place(oldWoman({ mood: 'peep', arms: ARMS.ask }), W),
    place(fire(), F),
    crackle(44, 250),
    { fine: [tufts([[150, 272], [388, 266], [86, 272]], 9, 6)] },
  ],
});
