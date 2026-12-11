import { PAL, hatch } from '../lib.mjs';
import { button, compose, kitten, ping, place, tabitha } from './characters.mjs';

// The Tale of Tom Kitten, 2: indoors, Mrs Tabitha Twitchit squeezes Tom Kitten, standing on a stool,
// into his tight blue suit; two buttons burst off, ping! ping! Mittens (grey) and Moppet (ginger,
// with her white tucker) wait hand in hand in their clean white pinafores. A chest of drawers with
// its top drawer open on the left, a window high on the wall.
const floor = 'M0 262C90 259 200 263 290 261C340 260 370 262 400 261';

// the stool Tom stands on
const stool = 'M176 236C176 232 224 232 224 236C224 240 176 240 176 236ZM182 239L178 263M218 239L222 263M200 240L200 260';

// the chest of drawers on the left, its top drawer pulled open
const CHEST = 'M-4 160L52 160L52 262L-4 262Z';
const chest = `${CHEST}M-4 194L52 194M-4 228L52 228`;
const drawer = 'M-8 160L56 160L60 146L-12 146Z';
const knob = (x, y) => `M${x - 2.5} ${y}a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z`;
const knobs = knob(12, 211) + knob(36, 211) + knob(12, 245) + knob(36, 245);
// a frilly white shirt spilling out of the drawer
const frill = 'M2 148C6 136 18 134 24 142C28 134 40 136 42 148';

// a window high on the wall, with the garden sky outside
const WIN = 'M278 46L362 46L362 128L278 128Z';
const window_ = `${WIN}M320 46L320 128M278 87L362 87M272 128L368 128L368 134L272 134Z`;

const TOM = 'translate(200 180) scale(1.3)';
const pops = place(
  {
    once: [ping(-1.8, 13.6, 4.6, 0.9), ping(-1.8, 6.4, 4.6, 0.9)],
    fine: ['M8 12C16 4 22 -4 26 -14', 'M8 6C18 0 28 -2 36 0'],
  },
  TOM,
);

export default compose({
  title: 'Mrs Tabitha buttons Tom into his suit',
  seed: 37,
  washes: [
    { c: PAL.terracotta, o: 0.3, d: 'M0 261C90 258 200 262 290 260C340 259 370 261 400 260L400 300L0 300Z' },
    { c: PAL.rose, o: 0.5, d: 'M80 272C80 258 380 258 380 272C380 286 80 286 80 272Z' },
    { c: PAL.sky, o: 0.55, d: WIN },
    { c: PAL.ochre, o: 0.5, d: 'M272 128L368 128L368 134L272 134Z' },
    { c: PAL.terracotta, o: 0.55, d: CHEST },
    { c: PAL.ochre, o: 0.4, d: `${CHEST}${drawer}` },
    { c: PAL.ochre, o: 0.9, d: knobs },
    { c: PAL.ochre, o: 0.65, d: 'M176 236C176 232 224 232 224 236C224 240 176 240 176 236ZM181 239L184 239L180 263L177 263ZM217 239L220 239L223 263L220 263Z' },
    { c: PAL.terracotta, o: 0.35, d: 'M176 236C176 232 224 232 224 236C224 240 176 240 176 236Z' },
  ],
  whites: `${frill}Z`,
  lines: [floor, chest, drawer, stool, window_],
  fine: [frill, 'M8 142l-2 -6M18 140l1 -6M32 141l2 -6', knobs, hatch(10, 290, 390, 292, 11, 7, 165, 8)],
  parts: [
    place(kitten({ outfit: 'pinafore', arms: 'holdL', kind: 'grey', look: 3 }), 'translate(292 225) scale(-0.9 0.9)'),
    place(kitten({ outfit: 'pinafore', arms: 'holdL', look: -3, tucker: true }), 'translate(347 225) scale(0.9)'),
    place(kitten({ outfit: 'suit', arms: 'proud', mood: 'squeeze', buttons: 1 }), TOM),
    pops,
    place(button(26, -18, 2.6), TOM),
    place(button(39, 0, 2.6), TOM),
    place(tabitha({ arms: 'button', mood: 'cross', look: 4 }), 'translate(124 176) scale(1.5)'),
  ],
});
