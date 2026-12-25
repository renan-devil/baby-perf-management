import { cave, compose, elisaSit, nettlePile, place, shirt } from './characters.mjs';

// The Wild Swans, 7: in the green cave, Elisa sits quietly and knits a shirt out of nettle thread,
// with a big pile of stinging nettles beside her and a finished shirt laid out on the floor.
export default compose({
  title: 'Elisa quietly knits a nettle shirt in the green cave',
  seed: 7107,
  parts: [
    cave(),
    place(shirt(), 'translate(108 250) rotate(-6) scale(0.95)'),
    place(nettlePile(92, 3), 'translate(290 264)'),
    place(elisaSit({ mood: 'happy', look: 1 }), 'translate(196 264) scale(1.3)'),
  ],
});
