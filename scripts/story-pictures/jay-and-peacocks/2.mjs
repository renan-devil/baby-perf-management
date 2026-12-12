import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { NECK_ROOT, compose, feather, jay, peacock, peacockBeak, place } from './1.mjs';

// The Jay and the Peacocks, 2: "Those are our feathers!" Two big Peacocks stand on either side of
// the little Jay and pull the borrowed feathers out, one by one: the left one tugs at a feather still
// stuck on the Jay's back, the right one has just plucked one and holds it in his beak, and two
// more float down through the air around the surprised little Jay. Pluck!
// The cover's Jay, feather and Peacock, placed with transforms.

const [NX, NY] = NECK_ROOT;
const S = 0.9;
// the left Peacock faces right, the right one faces left; both bend their necks down a little
const [LTX, RTX, GY] = [106, 302, 262];
const bendL = `rotate(17 ${NX} ${NY})`;
const bendR = `rotate(20 ${NX} ${NY})`;
const PL = `translate(${LTX} ${GY}) scale(${S})`;
const PR = `translate(${RTX} ${GY}) scale(${-S} ${S})`;
const beak = (bend, tx, sx) => {
  const [x, y] = peacockBeak(bend);
  return [tx + x * sx, GY + y * S];
};
const [LX, LY] = beak(bendL, LTX, S);
const [RX, RY] = beak(bendR, RTX, -S);

// The Jay, a little smaller than on the cover. The last feather on his back (the cover's 4th, its
// quill at -6 -54) is stretched out to the left Peacock's beak, which has hold of its tip.
const [JX, JS] = [204, 1.15];
const JT = `translate(${JX} ${GY}) scale(${JS})`;
const [QX, QY] = [JX - 6 * JS, GY - 54 * JS];
const pull = Math.hypot(LX - QX, LY - QY);
const pullAngle = (Math.atan2(LX - QX, QY - LY) * 180) / Math.PI;
const tugged = place(feather(pull / 0.97, 15), `translate(${QX} ${QY}) rotate(${pullAngle.toFixed(1)})`);

// the right Peacock holds up the feather he has just plucked; two more drift down, one lies on the grass
const plucked = place(feather(60), `translate(${RX + 2} ${RY - 2}) rotate(-28)`);
const drifting = [
  place(feather(62), 'translate(150 78) rotate(-58)'),
  place(feather(56), 'translate(344 118) rotate(50)'),
  place(feather(44, 10), 'translate(236 259) rotate(83)'),
];
// little swaying trails above the drifting feathers
const trails = 'M86 30C100 42 84 54 98 66M110 16C122 26 110 36 120 46M388 50C376 62 392 74 378 86M372 30C362 40 374 50 364 60';
// the Jay's surprise: a few lines popping up off his head
const pop = 'M238 150l3 -9M248 156l7 -6M228 150l-2 -9';

const ground = 'M0 262C70 259 150 264 230 261C300 259 350 263 400 260';

export default compose({
  title: 'Those are our feathers!',
  seed: 6102,
  washes: [{ c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` }],
  lines: [ground],
  fine: [
    // "Pluck!": a little burst where the feather comes out of the Jay's back
    rays(QX, QY, 8, 15, 5, 9, 150),
    pop,
    hatch(30, 284, 380, 286, 10, 6, 160, 6),
    tufts([[24, 262], [160, 262], [260, 261], [392, 260]], 9, 8),
  ],
  once: `<path d="${trails}" stroke-dasharray="2 6"/>`,
  parts: [
    place(peacock({ mood: 'look', head: bendL }), PL),
    place(peacock({ mood: 'cross', head: bendR }), PR),
    place(jay({ mood: 'surprised' }), JT),
    tugged,
    plucked,
    ...drifting,
  ],
});
