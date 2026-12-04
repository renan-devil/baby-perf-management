import { PAL, tufts } from '../lib.mjs';
import { at } from '../stone-soup/characters.mjs';
import { D_PATCH, W_EYE_AT, W_PIVOT, compose, dog, oval, place, wolf } from './characters.mjs';

// The Wolf and the Dog, 2: on the path, the wolf stops short and stares at the bare, rubbed patch
// on the dog's neck, where the collar goes, while the dog lifts his chin and shows it off.
const WOLF = 'translate(106 252) scale(1.15)';
const DOG = 'translate(316 252) scale(1.2)';
const WOLF_HEAD = 20;

// his stare, as a dotted line from his eye to the patch
const [ex, ey] = at(...W_EYE_AT, `${WOLF} rotate(${WOLF_HEAD} ${W_PIVOT[0]} ${W_PIVOT[1]})`);
const [px, py] = at(...D_PATCH, DOG);
const stare = `M${ex + 6} ${ey + 2}Q${(ex + px) / 2} ${(ey + py) / 2 + 6} ${px - 12} ${py + 2}`;

// a little moon and a few stars: still night time
const moon = oval(352, 52, 17, 17);
const stars = 'M60 46l8 0M64 42l0 8M128 24l6 0M131 21l0 6M262 30l8 0M266 26l0 8';

// the wolf's puzzlement: a question mark over his head, drawn as a path
const question = 'M150 74C150 62 168 60 170 70C172 80 160 82 160 92M160 100l0 2';

const pathEdge = 'M0 252C80 248 160 250 240 252C300 254 360 252 400 250';
const pathWash = 'M0 248C80 244 160 246 240 248C300 250 360 248 400 246L400 280C330 284 250 282 170 282C100 282 40 280 0 278Z';
const grassWash = 'M0 278C40 280 100 282 170 282C250 282 330 284 400 280L400 300L0 300Z';
const pebbles = 'M180 268c3 -2 6 -2 7 0M40 264c3 -2 5 -2 6 0M370 266c2 -2 5 -2 6 0';

export default compose({
  title: 'The bare patch',
  seed: 53,
  washes: [
    { c: PAL.ochre, o: 0.3, d: moon },
    { c: PAL.grey, o: 0.35, d: pathWash },
    { c: PAL.green, o: 0.4, d: grassWash },
  ],
  whites: oval(352, 52, 14, 14),
  lines: [pathEdge, moon],
  fine: [stars, pebbles, tufts([[16, 284], [110, 292], [230, 290], [320, 294], [388, 288]], 9, 9)],
  once: `<path d="${question}"/><path d="${stare}" stroke-dasharray="2 6"/>`,
  parts: [
    place(wolf({ mood: 'stare', head: WOLF_HEAD, look: [1.6, 1.2] }), WOLF),
    place(dog({ patch: true, shine: false, head: -42 }), DOG),
  ],
});
