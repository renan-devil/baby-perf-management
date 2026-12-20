import { PAL, hatch } from '../lib.mjs';
import { MO_ARMS, mother } from '../hansel-and-gretel/characters.mjs';
import { cup, jug } from '../little-red-riding-hood/characters.mjs';
import { BED_WAIST, CRACK, atticWindow, bed, compose, place, plant, sickGirl } from './characters.mjs';

// Five Peas from a Pod, 4: up in the attic, a poor little girl has been ill in bed for a long time,
// pale and tired, while her mother sits by her and looks after her. But on the window-sill the little
// pea has sprouted, and the mother has tied a string so that it can climb up: the girl watches her
// little green garden grow, and smiles.
export const W = 'translate(66 150) scale(1.1)';
export const FLOOR = 272;
// the attic: a sloping roof beam above, the floor below
export const beam = 'M0 22L150 0M270 0L400 24';
export const beamWash = 'M0 22L150 0L0 0ZM270 0L400 24L400 0Z';
const floor = `M0 ${FLOOR}C120 ${FLOOR - 3} 280 ${FLOOR - 3} 400 ${FLOOR}`;
const floorWash = `${floor}L400 300L0 300Z`;
// a little shelf on the wall with a jug and a cup
export const shelf = 'M300 122L384 122L384 128L300 128ZM310 128L316 138M374 128L368 138';
const B = `translate(290 ${FLOOR}) scale(1.2)`;
// the mother reaches over the headboard and strokes the girl's hand on the quilt
const reach = [[18, -102, 9], [44, -90, 8.5], [70, -62, 8]];

export default compose({
  title: 'The little garden on the window-sill',
  seed: 574,
  washes: [
    { c: PAL.ochre, o: 0.3, d: beamWash },
    { c: PAL.ochre, o: 0.35, d: floorWash },
    { c: PAL.terracotta, o: 0.6, d: 'M300 122L384 122L384 128L300 128Z' },
  ],
  lines: [beam, floor, shelf],
  fine: [hatch(20, 286, 380, 286, 10, 7, 172, 4)],
  parts: [
    place(atticWindow(), W),
    place(jug(), 'translate(326 122)'),
    place(cup(), 'translate(360 122)'),
    place(plant({ h: 96 }), `${W} translate(${CRACK[0]} ${CRACK[1]})`),
    place(mother({ mood: 'happy', tilt: 10, arms: [MO_ARMS.down[0], reach] }), `translate(158 ${FLOOR})`),
    place(bed(), B),
    place(sickGirl({ mood: 'peepL', tilt: -10 }), `${B} translate(${BED_WAIST[0] - 6} ${BED_WAIST[1] + 40})`),
  ],
});
