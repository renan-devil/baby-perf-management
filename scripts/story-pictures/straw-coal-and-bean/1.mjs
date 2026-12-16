import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { bean, coal, compose, dot, place, straw } from './characters.mjs';

// The Straw, the Coal and the Bean, 1 (cover): the three friends set off to see the world, walking
// along a sandy path one behind the other: the tall golden Straw in front, the glowing Coal in the
// middle and the round green Bean at the back, all smiling.
const GROUND = 238;
const S = 1.35;

const pathTop = `M0 ${GROUND - 8}C90 ${GROUND - 12} 200 ${GROUND - 6} 300 ${GROUND - 10}C340 ${GROUND - 11} 380 ${GROUND - 9} 400 ${GROUND - 10}`;
const pathLow = `M0 ${GROUND + 22}C110 ${GROUND + 18} 220 ${GROUND + 24} 320 ${GROUND + 20}C360 ${GROUND + 19} 385 ${GROUND + 21} 400 ${GROUND + 20}`;
const path = `${pathTop}L400 ${GROUND + 20}C385 ${GROUND + 21} 360 ${GROUND + 19} 320 ${GROUND + 20}C220 ${GROUND + 24} 110 ${GROUND + 18} 0 ${GROUND + 22}Z`;
const grassTop = `${pathTop}L400 ${GROUND - 40}C300 ${GROUND - 44} 100 ${GROUND - 38} 0 ${GROUND - 42}Z`;
const grassLow = `${pathLow}L400 300L0 300Z`;

export default compose({
  title: 'The Straw, the Coal and the Bean',
  seed: 5101,
  washes: [
    { c: PAL.ochre, o: 0.45, d: path },
    { c: PAL.green, o: 0.35, d: grassTop },
    { c: PAL.green, o: 0.45, d: grassLow },
    { c: PAL.ochre, o: 0.75, d: dot(56, 56, 18) },
  ],
  lines: [pathTop, pathLow],
  fine: [
    dot(56, 56, 18),
    rays(56, 56, 24, 34, 11, 3),
    hatch(30, GROUND + 6, 380, GROUND + 8, 9, 5, 170, 5),
    tufts([[20, GROUND - 10], [160, GROUND - 9], [372, GROUND - 10], [60, GROUND + 22], [250, GROUND + 22], [360, GROUND + 21]], 9, 4),
    'M128 280c4 -3 9 -3 12 0M300 284c3 -2 7 -2 10 0',
  ],
  parts: [
    place(bean(), `translate(92 ${GROUND}) scale(${S})`),
    place(coal(), `translate(196 ${GROUND}) scale(${S})`),
    place(straw(), `translate(306 ${GROUND}) scale(${S})`),
  ],
});
