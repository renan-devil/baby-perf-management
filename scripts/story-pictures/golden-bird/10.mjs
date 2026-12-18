import { PAL, hatch, tufts } from '../lib.mjs';
import { appleTree, compose, foxTail, goldenBird, merge, note, place, prince, princess, sparkle } from './characters.mjs';

// The Golden Bird, 10: back home under the golden-apple tree, the golden bird sings, the princess
// smiles, and as the prince unties the little golden thread from the fox's neck, the fox becomes a
// young man again (the last of its tail is still fading away in sparkles).
const ground = 'M10 262C100 259 200 263 300 260C340 259 370 261 392 260';
// the golden thread, just untied, fluttering from the prince's hand
const thread = 'M294 160C292 174 298 186 308 184C318 182 318 170 310 166C304 164 300 170 304 176';
const sparkles = [sparkle(352, 118, 6), sparkle(378, 168, 5), sparkle(360, 214, 4), sparkle(292, 120, 5), sparkle(384, 236, 4), sparkle(276, 140, 4), sparkle(310, 98, 4)];
// the fox's tail, fading away behind the young man
const tail = place(foxTail([[336, 214, 10], [350, 222, 16], [366, 224, 19], [380, 216, 15], [386, 204, 6]]), '');
const fading = { lines: [], fine: [...tail.lines, ...tail.fine], washes: tail.washes.map((w) => ({ ...w, o: 0.5 })), whites: tail.whites };

export default compose({
  title: 'Back home, the golden bird sings and the fox becomes a young man again',
  seed: 4110,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L392 284C300 288 100 288 10 284Z` }],
  lines: [ground],
  fine: [...sparkles, tufts([[24, 262], [200, 261], [384, 260]], 9, 8), hatch(20, 274, 380, 274, 12, 7, 168, 9)],
  once: `<path d="${thread}" stroke="${PAL.ochre}" stroke-width="3"/>`,
  parts: [
    place(appleTree(), 'translate(70 262) scale(0.62)'),
    place(goldenBird({ wings: 'fold', glow: false, sing: true }), 'translate(78 112) scale(0.62)'),
    merge(note(112, 92), note(128, 70, 12), note(146, 84, 13)),
    place(
      princess({
        mood: 'shut',
        arms: [
          [[-13, -94, 7.5], [-19, -80, 7], [-21, -66, 6.5], [-21, -60, 6.5]],
          [[13, -94, 7.5], [22, -82, 7], [26, -70, 6.5], [22, -62, 6.5]],
        ],
      }),
      'translate(152 262)',
    ),
    place(
      prince({
        mood: 'peep',
        tilt: 6,
        arms: [
          [[-15, -92, 8.5], [-20, -78, 8], [-22, -64, 7.5], [-22, -58, 7.5]],
          [[15, -92, 8.5], [28, -96, 8], [44, -100, 7.5], [56, -102, 7.5]],
        ],
      }),
      'translate(238 262)',
    ),
    fading,
    place(prince({ young: true, mood: 'shut', tilt: -4 }), 'translate(330 262)'),
  ],
});
