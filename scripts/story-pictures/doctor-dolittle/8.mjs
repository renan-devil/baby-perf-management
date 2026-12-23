import { PAL, hatch } from '../lib.mjs';
import { banana, compose, doctor, monkey, oval, place, spoon } from './characters.mjs';

// Doctor Dolittle, 8: in the land of the monkeys, the Doctor gives a little sick monkey, sitting up in
// his bed of leaves with a banana, a spoonful of medicine.
const G = 272;
const ground = `M0 ${G - 2}C100 ${G - 6} 220 ${G + 2} 300 ${G - 2}C350 ${G - 4} 380 ${G} 400 ${G - 1}`;
const giving = [
  [[-27, -94, 13], [-44, -76, 12], [-52, -56, 11]],
  [[27, -94, 13], [52, -88, 12], [78, -88, 11]],
];
const M = [300, G - 8];
const MS = 1.45;
const mArms = [
  [[-14, -40, 7], [-24, -24, 6], [-14, -12, 6]],
  [[14, -40, 7], [28, -42, 6], [33, -56, 6]],
];
const bed = oval(300, G - 4, 74, 12);

export default compose({
  title: 'The Doctor gives a little sick monkey a spoonful of medicine, while the monkey holds a banana',
  seed: 6108,
  washes: [
    { c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.75, d: bed },
    { c: PAL.green, o: 0.35, d: 'M400 40C350 30 300 50 280 80C320 70 360 74 400 90Z' },
    { c: PAL.green, o: 0.35, d: 'M0 30C50 20 100 40 120 70C80 60 40 64 0 80Z' },
  ],
  lines: [ground, bed],
  fine: ['M240 268l14 -6M270 270l12 -8M320 270l-12 -8M352 268l-14 -6', hatch(10, 290, 390, 288, 12, 6, 165, 7)],
  parts: [
    place(doctor({ mood: 'happy', arms: giving, look: [1.6, 0.6] }), `translate(150 ${G}) scale(1.02)`),
    place(spoon(), `translate(${150 + 78 * 1.02 + 28} ${G - 88 * 1.02 - 2})`),
    place(monkey({ mood: 'sick', arms: mArms }), `translate(${M[0]} ${M[1]}) scale(${MS})`),
    place(banana(), `translate(${M[0] + 40 * MS} ${M[1] - 64 * MS}) rotate(-40) scale(1.3)`),
  ],
});
