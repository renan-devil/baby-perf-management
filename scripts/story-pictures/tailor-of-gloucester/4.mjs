import { PAL, hatch } from '../lib.mjs';
import { compose, dresser, place, simpkin, skein, teapot, thread } from './characters.mjs';

// The Tailor of Gloucester, 4: Simpkin comes home cross. He does not want the tailor to have the
// cherry twist, so he hides the little skein inside a teapot on the dresser; a red thread peeps out
// under the lid.
const floor = 'M0 290C90 287 200 292 300 289C340 288 370 290 400 289';
const TOP = 186;

export default compose({
  title: 'The twist in the teapot',
  seed: 43,
  washes: [
    { c: PAL.grey, o: 0.25, d: 'M20 50C40 20 160 16 240 18C330 20 384 30 388 90C392 170 392 230 386 288L16 290C10 220 12 120 20 50Z' },
    { c: PAL.ochre, o: 0.3, d: 'M0 288C100 285 200 290 300 287C340 286 370 288 400 287L400 300L0 300Z' },
  ],
  lines: [floor],
  // little cross puffs over Simpkin's head
  fine: [hatch(14, 296, 384, 297, 8, 8, 172, 4), 'M140 76l-6 -8M152 70l0 -10M164 76l6 -8'],
  parts: [
    place(dresser({ w: 280, top: 104, rack: false }), 'translate(200 290)'),
    place(simpkin({ pose: 'sit', mood: 'cross' }), `translate(150 ${TOP}) scale(1.5)`),
    place(teapot({ lidUp: 60 }), `translate(266 ${TOP}) scale(1.45)`),
    place(skein(), `translate(264 ${TOP - 72}) rotate(-8) scale(1.4)`),
    thread([[248, TOP - 70], [236, TOP - 60], [230, TOP - 40], [236, TOP - 22], [230, TOP - 4]], 2.6),
  ],
});
