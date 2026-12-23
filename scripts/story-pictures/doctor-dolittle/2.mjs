import { PAL, hatch } from '../lib.mjs';
import { D_ARMS, compose, doctor, dog, parrot, place, table } from './characters.mjs';

// Doctor Dolittle, 2: in the kitchen, Polynesia the parrot stands on the table and talks, teaching
// the astonished Doctor that animals have a language, while Jip sniffs the air and wiggles one ear.
const G = 272;
const floor = `M0 ${G}C100 ${G - 3} 300 ${G + 3} 400 ${G}`;
// little talking marks by Polynesia's beak
const talk = 'M244 112l10 -8M248 124l12 -2M244 136l10 6';

export default compose({
  title: 'Polynesia the parrot stands on the kitchen table, teaching the Doctor, while Jip wiggles one ear',
  seed: 6102,
  washes: [
    { c: PAL.ochre, o: 0.2, d: `M0 0L400 0L400 ${G}L0 ${G}Z` },
    { c: PAL.terracotta, o: 0.3, d: `${floor}L400 300L0 300Z` },
  ],
  lines: [floor],
  fine: [talk, hatch(10, 288, 390, 286, 14, 6, 170, 3)],
  parts: [
    place(doctor({ mood: 'wow', arms: D_ARMS.up, look: [1.6, 0] }), `translate(78 ${G}) scale(0.98)`),
    place(table(118), `translate(214 ${G})`),
    place(parrot({ talk: true }), `translate(172 ${G - 70}) scale(1.75)`),
    place(dog({ wiggle: true, look: [-0.8, -0.6] }), `translate(338 ${G}) scale(-1.15 1.15)`),
  ],
});
