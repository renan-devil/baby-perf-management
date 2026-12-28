import { PAL, rays, transformPath } from '../lib.mjs';
import { MOUSE_INSIDE, cat, cockerel, compose, farmyard, mouse, place, straw, wall } from './characters.mjs';

// The Cockerel, the Cat and the Young Mouse, 1 (cover): the little grey Mouse peeps out of her hole
// at the foot of the stone wall. Out in the farmyard the big noisy Cockerel struts towards her,
// beak wide open, and on the other side the soft striped Cat lies quietly in the sun, looking at her
// with big kind green eyes.
const MOUSE = 'translate(80 248) scale(0.6)';
const sun = 'M326 58a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z';

export default compose({
  title: 'The little Mouse peeps out at the farmyard',
  seed: 9701,
  washes: [
    { c: PAL.ochre, o: 0.55, d: sun },
    { c: PAL.ochre, o: 0.22, d: 'M236 250C236 214 290 196 340 196C384 196 404 220 404 250Z' },
  ],
  fine: [sun.replace(/Z$/, ''), rays(346, 58, 25, 34, 10, 3)],
  parts: [
    farmyard(),
    straw(226, 250, 60, 4),
    wall({ inside: transformPath(MOUSE_INSIDE, MOUSE), rim: 'left' }),
    place(mouse({ pose: 'peep' }), MOUSE),
    place(cockerel(), 'translate(186 246) scale(-1.75 1.75)'),
    // shout marks from his beak
    { fine: ['M132 140l-10 -8M128 150l-12 -2M128 160l-10 4'] },
    place(cat({ eyes: 'open' }), 'translate(338 250) scale(0.6)'),
  ],
});
