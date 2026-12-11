import { PAL, hatch } from '../lib.mjs';
import { compose, dot, oval, place, sparkles, toto, wizard, woof } from './characters.mjs';

// The Wonderful Wizard of Oz, 9: crash! Toto has knocked over the screen in the corner, and there,
// behind it, stands the great Oz: just a little old man with a shiny bald head, caught pulling the
// levers of his machine, blushing and surprised. Toto barks at him.
const floor = 'M0 280C120 276 280 276 400 280';

// ---- the folding screen (bottom-left corner at 0,0), three panels, toppling over to the left ----
const panel = (x) => `M${x} 0L${x} -120L${x + 36} -120L${x + 36} 0Z`;
const panels = [0, 38, 76].map(panel).join('');
const inner = [0, 38, 76].map((x) => `M${x + 6} -10L${x + 6} -110L${x + 30} -110L${x + 30} -10Z`).join('');
const stars = [18, 56, 94].map((x) => `M${x} -72l3 7l7 0l-6 4l2 7l-6 -4l-6 4l2 -7l-6 -4l7 0Z`).join('');
const screen = {
  lines: [panels],
  fine: [inner, stars, 'M36 -60l2 0M74 -60l2 0'],
  washes: [
    { c: PAL.terracotta, o: 0.6, d: panels },
    { c: PAL.green, o: 0.8, d: inner },
    { c: PAL.ochre, o: 1, d: stars },
  ],
};
// crash marks round its falling top
const crash = 'M10 152l-8 -8M24 140l-4 -12M116 96l2 -12M128 102l10 -8M130 116l14 0';

// ---- the Wizard's machine: a wooden box with three levers and some dials ----
const box = 'M290 282L290 196L372 196L372 282Z';
const top = 'M284 196L378 196L378 186L284 186Z';
const levers = 'M306 186L298 150M326 186L326 146M346 186L358 152';
const knobs = dot(297, 146, 5) + dot(326, 142, 5) + dot(359, 148, 5);
const dials = oval(312, 222, 9, 9) + oval(350, 222, 9, 9);
const needles = 'M312 222l5 -5M350 222l-6 -4';

export default compose({
  title: 'The Wizard behind the screen',
  seed: 809,
  washes: [
    { c: PAL.grey, o: 0.3, d: 'M0 278C120 274 280 274 400 278L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.75, d: box + top },
    { c: PAL.terracotta, o: 0.35, d: box + top },
    { c: PAL.red, o: 0.85, d: knobs },
    { c: PAL.sky, o: 0.5, d: dials },
  ],
  whites: dials,
  lines: [floor, box, top, levers],
  fine: [knobs, dials, needles, crash, 'M296 262l20 0M340 262l20 0', hatch(10, 292, 390, 292, 10, 5, 170, 5)],
  parts: [
    place(screen, 'translate(70 280) rotate(-30) scale(1.05)'),
    place(
      wizard({
        mood: 'wow',
        look: -1,
        tilt: -6,
        arms: [
          [[-15, -82, 8], [-26, -90, 7.4], [-30, -106, 7]],
          [[15, -82, 8], [26, -74, 7.4], [32, -88, 7]],
        ],
      }),
      'translate(250 280) scale(1.42)',
    ),
    place(toto({ mood: 'bark' }), 'translate(186 282) scale(1.4)'),
    place({ fine: [woof(1.1)] }, 'translate(228 224) rotate(-20)'),
    sparkles([
      [220, 88, 5],
      [192, 120, 4],
      [300, 84, 4],
    ]),
  ],
});
