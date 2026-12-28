import { PAL, hatch } from '../lib.mjs';
import { MOLE_ARMS, armchair, compose, fireplace, flakeField, merge, moleScarf, moleSit, oval, place, ratSit, rug, teacup, toastPlate } from './characters.mjs';

// Mr Badger, 10: home at last! In the Rat's snug little house by the river, the Mole and the Rat sit
// in their two small armchairs with cups of tea, and a plate of hot buttered toast on the little
// table between them. The little fire crackles (crackle, crackle), and outside the window the
// snow glows in the dusk. "Oh, it is good to be home."
const MC = 'translate(64 244)';
const RC = 'translate(278 244)';
const MT = 'translate(64 244) scale(1.32)';
const RT = 'translate(278 244) scale(1.18)';

// the window with its curtains, and the snowy evening outside
const frame = 'M134 62L208 62L208 160L134 160Z';
const glass = 'M140 68L202 68L202 154L140 154Z';
const bars = 'M171 68L171 154M140 110L202 110';
const sill = 'M128 160L214 160L214 168L128 168Z';
const snowHill = 'M140 140C156 130 182 134 202 126L202 154L140 154Z';
const curtains = 'M122 54C128 90 126 130 118 170L138 170C136 130 134 90 138 54ZM220 54C214 90 216 130 224 170L204 170C206 130 208 90 204 54Z';
const rail = 'M116 54L226 54';

// the little round table between the chairs
const tableTop = oval(171, 214, 30, 7);
const tableLeg = 'M168 221L168 242M174 221L174 242M160 244L182 244';

// the Rat holds his cup in both paws
const ratArms = [
  [
    [-14, -55, 6.5],
    [-19, -42, 6],
    [-6, -36, 5.5],
  ],
  [
    [14, -55, 6.5],
    [19, -42, 6],
    [6, -36, 5.5],
  ],
];
const seat = (r, top) => `M${-r} -50C${-r} -70 ${-r * 0.6} ${top} 0 ${top}C${r * 0.6} ${top} ${r} -70 ${r} -50Z`;

const floor = 'M0 244C100 242 300 246 400 244';

export default compose({
  title: 'Home again',
  seed: 9510,
  washes: [
    { c: PAL.green, o: 0.28, d: `M-10 -10L410 -10L410 244L-10 244Z${glass}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.2, d: `M-10 -10L410 -10L410 244L-10 244Z${glass}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.45, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.terracotta, o: 0.3, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.sky, o: 0.7, d: glass },
    { c: PAL.slate, o: 0.35, d: glass },
    { c: PAL.terracotta, o: 0.7, d: frame + sill, rule: 'evenodd' },
    { c: PAL.red, o: 0.6, d: curtains },
    { c: PAL.terracotta, o: 0.7, d: tableTop },
    { c: PAL.terracotta, o: 0.6, d: 'M166 221L170 221L170 242L166 242ZM172 221L176 221L176 242L172 242Z' },
  ],
  whites: snowHill,
  lines: [frame, glass, sill, rail, tableTop, tableLeg],
  fine: [bars, curtains, 'M126 80q4 10 2 20M216 84q-4 10 -2 20', hatch(20, 290, 380, 292, 6, 6, 168, 60)],
  parts: [
    place(rug(150, 13), 'translate(172 264)'),
    flakeField(144, 72, 198, 124, 8, 44, 1.4, 2.4),
    place(fireplace({ w: 54 }), 'translate(346 244) scale(0.62)'),
    place(armchair({ w: 96, h: 124, c: PAL.red, hole: seat(24, -86) }), MC),
    place(armchair({ w: 100, h: 140, c: PAL.ochre, hole: seat(27, -116) }), RC),
    place(merge(moleSit({ mood: 'smile', arms: MOLE_ARMS.carry, feet: true }), moleScarf(), place(teacup({ steam: true }), 'translate(0 -24) scale(1.1)')), MT),
    place(merge(ratSit({ mood: 'smile', arms: ratArms }), place(teacup({ steam: true }), 'translate(0 -34) scale(1.1)')), RT),
    place(toastPlate(), 'translate(171 212) scale(0.9)'),
  ],
});
