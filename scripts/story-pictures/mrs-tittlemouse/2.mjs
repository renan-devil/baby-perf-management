import { PAL, rng } from '../lib.mjs';
import { bee, buzz, compose, oval, place, tittlemouse } from './characters.mjs';

// The Tale of Mrs. Tittlemouse, 2: zizz, bizz, bizzz! Mrs. Tittlemouse peeps round the storeroom door
// and finds Babbitty Bumble, a big cross bumble bee, buzzing over the mossy nest she has made among
// the seeds.
const MOUSE = 'translate(140 256) scale(1.45)';
const BEE = 'translate(268 112) scale(2.7) scale(-1 1)';

// The storeroom: the same earthy bank all round, a sandy floor, and the open door on the left.
const bank = 'M0 0L400 0L400 300L0 300ZM18 300L18 140C18 60 100 26 200 26C300 26 382 60 382 140L382 300Z';
const arch = 'M18 300L18 140C18 60 100 26 200 26C300 26 382 60 382 140L382 300';
const floor = 'M18 256C120 250 280 250 382 256L382 300L18 300Z';
const door = 'M34 258L34 110C34 96 44 90 54 92L66 96C72 98 74 104 74 112L74 250Z';
const doorPlanks = 'M47 94L47 254M60 95L60 252';
const knob = oval(68, 182, 3, 3);

// The heap of seeds, and on it the round mossy nest with its dark doorway.
const r = rng(29);
let seeds = '';
for (let i = 0; i < 60; i++) {
  const t = r();
  const x = 196 + t * 170;
  const top = 254 - Math.sin(t * Math.PI) * 44;
  const y = top + r() * (256 - top);
  if (x > 212 && x < 330 && y < 236) continue; // behind the nest
  seeds += oval(x, y, 5, 3.2);
}
const nest = 'M218 228C216 196 240 176 270 176C302 176 326 196 324 228C300 236 244 236 218 228Z';
const nestHole = oval(272, 214, 13, 10);
const moss = 'M226 216q4 -6 8 0q4 -6 8 0M230 196q4 -6 8 0q4 -6 8 0M292 190q4 -6 8 0q4 -6 8 0M304 214q4 -6 8 0q4 -6 8 0M258 184q4 -6 8 0q4 -6 8 0';
// the bee's flight: a looping dotted path behind her
const flight = 'M288 206C330 196 352 170 344 140C338 118 322 112 312 114';

export default compose({
  title: 'Babbitty Bumble buzzes in the storeroom',
  seed: 223,
  washes: [
    { c: PAL.terracotta, o: 0.45, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: floor },
    { c: PAL.terracotta, o: 0.75, d: door },
    { c: PAL.ochre, o: 0.85, d: seeds },
    { c: PAL.green, o: 0.85, d: nest },
    { c: PAL.ink, o: 0.55, d: nestHole },
  ],
  lines: [arch, door, nest, nestHole],
  fine: ['M18 256C120 250 280 250 382 256', doorPlanks, knob, seeds, moss],
  once: '<path d="' + flight + '" stroke-dasharray="2 5"/>',
  parts: [
    place(tittlemouse({ arms: 'wow', mood: 'wow' }), MOUSE),
    place(bee({ cross: true }), BEE),
    place(buzz(), 'translate(196 70) rotate(-20) scale(1.5)'),
    place(buzz(), 'translate(300 52) rotate(20) scale(1.5)'),
  ],
});
