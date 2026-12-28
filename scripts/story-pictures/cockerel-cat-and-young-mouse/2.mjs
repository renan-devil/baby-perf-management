import { PAL, rays } from '../lib.mjs';
import { cat, cockerel, compose, farmyard, mouse, place, wall } from './characters.mjs';

// The Cockerel, the Cat and the Young Mouse, 2: the little Mouse runs home to her hole as fast as she
// can, past the big Cockerel, who flaps his wings and crows "Cock-a-doodle-DOO!". On the right the
// soft striped Cat lies still in the sun and watches her go with half-closed eyes.
const sun = 'M326 58a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z';

export default compose({
  title: 'The little Mouse runs home',
  seed: 9702,
  washes: [
    { c: PAL.ochre, o: 0.55, d: sun },
    { c: PAL.ochre, o: 0.22, d: 'M250 250C250 214 300 196 346 196C388 196 404 220 404 250Z' },
  ],
  fine: [sun.replace(/Z$/, ''), rays(346, 58, 25, 34, 10, 5)],
  parts: [
    farmyard(),
    wall(),
    place(mouse({ pose: 'run' }), 'translate(148 246) scale(-0.6 0.6)'),
    place(cockerel({ wings: 'up' }), 'translate(220 246) scale(-1.7 1.7)'),
    // the crow: loud marks bursting from his beak
    { fine: ['M154 136l-14 -10M150 148l-17 -2M152 160l-14 6M166 118l-6 -14'] },
    place(cat({ eyes: 'half' }), 'translate(342 250) scale(0.6)'),
  ],
});
