import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, place, sheep, wolf } from './characters.mjs';

// The Wolf in Sheep's Clothing, 1 (cover): in the green field, the Wolf stands among the sheep in his
// woolly sheepskin, the hood pulled over his ears, his grey snout and big teeth peeking out in a sly
// grin. His long grey bushy tail sticks out behind from under the fleece, and a little lamb stares at it.
const WOLF = 'translate(214 252) scale(1.38)';
const LAMB = 'translate(46 280) scale(1.2)';
const SHEEP = 'translate(356 284) scale(-1.5 1.5)';

const field = 'M0 206C70 196 150 200 220 198C290 196 350 192 400 196';
const fieldWash = 'M0 206C70 196 150 200 220 198C290 196 350 192 400 196L400 300L0 300Z';
// the hedge where he found the sheepskin, far off behind
const hedge = 'M300 194C296 180 310 172 322 177C328 166 346 166 352 176C364 170 382 176 384 192';

// the lamb's puzzled "?" above its head, and its stare at the tail
const ask = 'M30 196C30 186 44 184 45 194C46 201 37 202 37 211';
const stare = 'M90 222Q100 204 100 186';

export default compose({
  title: "The Wolf in Sheep's Clothing",
  seed: 311,
  washes: [
    { c: PAL.green, o: 0.45, d: fieldWash },
    { c: PAL.green, o: 0.6, d: `${hedge}Z` },
    { c: PAL.sky, o: 0.3, d: 'M120 60C130 40 180 34 210 46C240 30 300 36 300 60C320 64 318 84 296 84L134 84C112 84 108 64 120 60Z' },
  ],
  lines: [field, hedge],
  fine: [
    ask,
    tufts([[24, 292], [140, 286], [262, 292], [300, 214], [176, 222], [150, 292]], 9, 13),
    hatch(30, 296, 360, 298, 12, 6, 165, 4),
  ],
  once: `<path d="M37 218l0.3 1"/><path d="${stare}" stroke-dasharray="2 5" stroke-width="1.2"/>`,
  parts: [
    place(wolf({ fleece: true, pose: 'stand', mood: 'sly' }), WOLF),
    place(sheep({ mood: 'wonder', head: 'translate(29 -36) rotate(-12)' }), LAMB),
    place(sheep({ mood: 'happy' }), SHEEP),
  ],
});
