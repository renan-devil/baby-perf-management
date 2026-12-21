import { PAL, hatch, tufts } from '../lib.mjs';
import { B_ARMS, D_ARMS, G_ARMS, at, compose, dragon, george, handOf, moon, person, place, sky, spear, star } from './characters.mjs';

// The Reluctant Dragon, 7: in the moonlight outside the cave, the dragon (a little shy, blushing)
// shakes hands with Saint George, who has come quietly on foot, while the Boy watches happily.
const G = 266;
const DS = 0.78;
const DX = 132;
const DT = `translate(${DX} ${G}) scale(${DS})`;
// the dragon's paw, held out
const paw = D_ARMS.shake.near[2];
const [px] = at(paw[0], paw[1], DT);
// Saint George, turned to face the dragon (flipped), his hand meeting the paw
const GS = 0.95;
const [hx] = handOf(G_ARMS.shake, 1);
const GX = px + 9 + hx * GS;
const GT = `translate(${GX} ${G}) scale(${-GS} ${GS})`;
const [sx, sy] = at(...handOf(G_ARMS.shake, 0), GT);
const BT = `translate(350 ${G + 2}) scale(1.02)`;
const ground = `M0 ${G - 2}C90 ${G - 6} 180 ${G + 2} 270 ${G - 1}C330 ${G - 3} 370 ${G + 1} 400 ${G - 1}`;
// the cave behind, at the edge of the picture
const rocks = 'M0 128C30 120 58 136 70 166C78 186 80 206 78 226';
const mouth = 'M0 160C22 158 40 176 44 204C46 214 46 222 44 228';
const stars = [star(250, 40, 4), star(296, 70, 3), star(196, 30, 3), star(390, 96, 3)].join('');

export default compose({
  title: 'In the moonlight outside the cave, the dragon shakes hands with Saint George, while the Boy watches happily',
  seed: 5107,
  washes: [
    ...sky(76),
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.25, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.5, d: `${rocks}L44 228C46 222 46 214 44 204C40 176 22 158 0 160Z` },
    { c: PAL.slate, o: 0.3, d: `${rocks}L44 228C46 222 46 214 44 204C40 176 22 158 0 160Z` },
    { c: PAL.ink, o: 0.7, d: `${mouth}L0 228Z` },
    { c: PAL.ochre, o: 0.75, d: stars },
  ],
  lines: [ground, rocks, mouth],
  fine: [stars, 'M20 140q6 -4 12 0M56 150q5 -2 8 3', tufts([[110, G - 1], [300, G - 1], [396, G - 1]], 9, 12), hatch(10, 288, 390, 286, 12, 6, 165, 12)],
  parts: [
    place(moon(17), 'translate(346 40)'),
    place(dragon({ pose: 'sit', mood: 'happy', paws: 'shake', blush: true, look: [2.2, 0.8] }), DT),
    spear(sx, sy, -90, 150, 20, -1),
    place(george({ mood: 'happy', arms: G_ARMS.shake, look: [1, 0] }), GT),
    place(person({ mood: 'shut', arms: B_ARMS.clasp, tilt: -6 }), BT),
  ],
});
