import { PAL, hatch, zed } from '../lib.mjs';
import { bed, compose, nightcap, pillow, place, simpkin, skein, tailorHead } from './characters.mjs';

// The Tailor of Gloucester, 7: Simpkin is sorry. While the old tailor sleeps, smiling in his dreams,
// the cat creeps onto the patchwork quilt and gently lays the little skein of cherry twist beside him.
const floor = 'M0 282C90 279 200 284 300 281C340 280 370 282 400 281';
const B = 'translate(200 282) scale(1.25)';
// asleep: the tailor's face without his spectacles
const face = tailorHead({ mood: 'shut', cap: true });
const sleepy = { ...face, fine: face.fine.slice(2), whites: [] };

export default compose({
  title: 'Simpkin is sorry',
  seed: 71,
  washes: [
    { c: PAL.slate, o: 0.28, d: 'M20 60C40 20 160 16 240 18C330 20 384 30 388 90C392 170 392 230 386 282L16 282C10 220 12 120 20 60Z' },
    { c: PAL.ochre, o: 0.3, d: 'M0 280C100 277 200 282 300 279C340 278 370 280 400 279L400 300L0 300Z' },
  ],
  lines: [floor],
  fine: [hatch(14, 294, 384, 296, 10, 8, 172, 4), zed(110, 92, 12), zed(130, 70, 15), zed(156, 44, 18)],
  parts: [
    place(bed(), B),
    place(pillow(), B),
    place(sleepy, `${B} translate(-90 -102) rotate(-8) scale(1.18)`),
    place(nightcap(), `${B} translate(-90 -102) rotate(-8) scale(1.18)`),
    place(skein(), `${B} translate(-44 -82) rotate(-6) scale(1.35)`),
    place(simpkin({ pose: 'crouch', mood: 'sorry' }), `${B} translate(22 -80) scale(-0.95 0.95)`),
  ],
});
