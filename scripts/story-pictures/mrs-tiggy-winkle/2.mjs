import { PAL, tufts } from '../lib.mjs';
import { compose, dot, flatIron, place, tiggy } from './characters.mjs';

// The Tale of Mrs. Tiggy-winkle, 2: a little door stands open in the side of the hill, and inside,
// in a warm little kitchen, a short, round lady in a striped gown, a white apron and a big frilly cap
// is ironing at her table. A few prickles peep out from under her cap; she sings as she irons.

// The side of the hill, and the round-topped doorway cut into it
const hill = 'M0 96C90 62 230 52 310 64C350 70 380 80 400 90';
const arch = 'M128 262L128 150C128 104 168 88 206 88C244 88 280 104 280 150L280 262';
const archFill = `${arch}Z`;
const sill = 'M118 262L292 262';
const ground = 'M0 262L118 262M292 262L400 262';

// The door, swung open outwards on the left: planks and a round handle
const door = 'M128 262L80 276L80 160C80 126 104 106 128 104';
const doorFill = `${door}L128 262Z`;
const planks = 'M96 270L96 128M112 266L112 112';

// Inside: the table with its white ironing blanket, and a pile of folded washing on it
const table = 'M216 214L278 214M222 216L222 262M272 216L272 262';
const pile = 'M258 214L258 206L276 206L276 214M260 206L260 199L274 199L274 206';
const cloth = 'M214 214L280 214L278 228C262 231 236 231 216 228Z';

// Singing: a few little notes floating out of the door
const note = (x, y) => `M${x + 3} ${y}L${x + 3} ${y - 14}L${x + 10} ${y - 11}`;
const noteHeads = dot(318, 122, 3.6) + dot(340, 100, 3.4) + dot(362, 116, 3.2);
const steam = 'M234 194c-3 -4 3 -7 0 -11c-2 -3 2 -6 0 -8M224 196c-3 -4 3 -7 0 -11';

export default compose({
  title: 'Mrs. Tiggy-winkle irons in her kitchen in the hill',
  seed: 142,
  washes: [
    { c: PAL.green, o: 0.5, d: `${hill}L400 300L0 300Z${archFill}${doorFill}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: archFill },
    { c: PAL.terracotta, o: 0.18, d: archFill },
    { c: PAL.ochre, o: 0.7, d: doorFill },
    { c: PAL.terracotta, o: 0.3, d: doorFill },
    { c: PAL.rose, o: 0.6, d: 'M258 214L258 206L276 206L276 214Z' },
    { c: PAL.sky, o: 0.6, d: 'M260 206L260 199L274 199L274 206Z' },
    { c: PAL.grey, o: 0.35, d: 'M118 262L292 262L292 270L118 270Z' },
    { c: PAL.ochre, o: 0.6, d: 'M222 216L222 262L226 262L226 216ZM272 216L272 262L268 262L268 216Z' },
  ],
  whites: cloth,
  lines: [hill, arch, door, sill, ground, table],
  fine: [
    planks,
    cloth,
    pile,
    steam,
    note(315, 122),
    note(337, 100),
    note(359, 116),
    'M134 160l-4 2M134 200l-4 2',
    tufts([[30, 262], [60, 262], [330, 262], [372, 262], [70, 98], [340, 72]], 9, 6),
  ],
  once: `<path d="${noteHeads}" fill="${PAL.ink}"/>`,
  parts: [
    place(tiggy({ arms: 'iron' }), 'translate(186 262) scale(1.5)'),
    place(flatIron(), 'translate(240 214)'),
  ],
});
