import { PAL, hatch, tufts } from '../lib.mjs';
import { arm, compose, dorothy, dorothyArm, dot, faceMarks, limb, merge, oval, place, sparkles, toto } from './characters.mjs';

// The Wonderful Wizard of Oz, 10: home again! Holding Toto tight, Dorothy clicks the heels of her
// silver shoes together, click, click, click, and lands with a whirr on the grey prairie of Kansas,
// in front of the new little farmhouse; Aunt Em comes running out with her arms wide open.
const ground = 'M0 278C120 274 280 274 400 278';

// ---- the new little farmhouse, on the right ----
const walls = 'M310 278L310 172L390 172L390 278Z';
const roof = 'M300 174L350 120L400 174Z';
const door = 'M322 278L322 224L348 224L348 278Z';
const win = 'M358 196L382 196L382 220L358 220Z';
const houseLines = 'M370 196L370 220M358 208L382 208M310 198L322 198M348 198L358 198M310 250L322 250M348 250L390 250';

// ---- Aunt Em (feet at 0,0), about 120 tall: grey hair in a bun, a slate dress, a white apron ----
const emHead = (() => {
  const face = oval(0, 0, 10.5, 12);
  const hair = 'M-11.4 -1C-13 -12 -7 -16 0 -16C7 -16 13 -12 11.4 -1C9 -8 5 -10 0 -9C-5 -10 -9 -8 -11.4 -1Z';
  const bun = oval(0, -18, 6, 4.6);
  const m = faceMarks({ mood: 'laugh', ex: 4.2, ey: 0, my: 6, w: 3.4 });
  return {
    lines: [face, hair, bun],
    fine: ['M0.4 1.6c1.5 1.1 1.5 2.3 -0.5 2.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.32, d: face },
      { c: PAL.grey, o: 0.9, d: hair + bun },
      { c: PAL.rose, o: 0.65, d: dot(-7, 4.4, 2.2) + dot(7, 4.4, 2.2) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
})();
const emDress = 'M-9 -86C-14 -84 -15 -78 -15 -70C-17 -50 -21 -26 -24 -8C-8 -4 8 -4 24 -8C21 -26 17 -50 15 -70C15 -78 14 -84 9 -86C4 -88 -4 -88 -9 -86Z';
const emApron = 'M-9 -66L9 -66L13 -14C4 -11 -4 -11 -13 -14Z';
const em = merge(
  {
    lines: [emDress, limb([[-6, -8, 5], [-12, -2, 4.6]]), limb([[6, -8, 5], [10, -3, 4.6]])],
    fine: [emApron, 'M-9 -66C-4 -64 4 -64 9 -66'],
    washes: [{ c: PAL.slate, o: 0.6, d: emDress }, { c: PAL.slate, o: 0.8, d: 'M-16 -6C-20 -2 -18 2 -12 2L-8 -4ZM8 -4C14 -6 18 -2 14 2L6 0Z' }],
    whites: [emApron],
  },
  arm([[-12, -82, 6.4], [-26, -86, 5.6], [-40, -96, 5.4]], [{ c: PAL.slate, o: 0.6 }], { hand: 3.6 }),
  arm([[12, -82, 6.4], [26, -84, 5.6], [38, -92, 5.4]], [{ c: PAL.slate, o: 0.6 }], { hand: 3.6 }),
  place(emHead, 'translate(0 -100) rotate(-8)'),
);

// ---- Dorothy, holding Toto, heels together, just landing ----
const D = merge(
  dorothy({
    mood: 'smile',
    noArms: true,
    shine: true,
    legs: [
      [[-5, -26, 5.2], [-4.5, -14, 4.8], [-4, -5, 4.6]],
      [[5, -26, 5.2], [4.5, -14, 4.8], [4, -5, 4.6]],
    ],
  }),
  place(toto({ mood: 'happy' }), 'translate(-5 -44) scale(0.85)'),
  dorothyArm([[-11, -75, 5], [-19, -62, 4.6], [-15, -49, 4.4]]),
  dorothyArm([[11, -75, 5], [19, -62, 4.6], [14, -47, 4.4]]),
);
// the whirr: curling lines round her, and puffs where she lands
const whirr = 'M62 226C40 190 50 120 96 96M206 226C228 190 222 128 182 100M80 266q-12 -10 -6 -24M190 266q12 -10 6 -24';
const dust = 'M88 278q-8 -6 -16 -2M66 280q-6 -4 -12 0M182 278q8 -6 16 -2M204 280q6 -4 12 0';

export default compose({
  title: 'Home again in Kansas',
  seed: 810,
  washes: [
    { c: PAL.ochre, o: 0.35, d: 'M0 276C120 272 280 272 400 276L400 300L0 300Z' },
    { c: PAL.grey, o: 0.35, d: 'M0 276C120 272 280 272 400 276L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.5, d: `${walls}${win}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.75, d: roof },
    { c: PAL.terracotta, o: 0.5, d: door },
  ],
  lines: [ground, walls, roof, door, win],
  fine: [houseLines, whirr, dust, oval(343, 254, 1.5, 1.5), tufts([[30, 278], [228, 276], [290, 278]], 8, 9), hatch(10, 292, 390, 292, 10, 5, 170, 6)],
  parts: [
    place(D, 'translate(134 276) scale(1.9)'),
    sparkles([
      [102, 258, 5],
      [168, 258, 5],
      [92, 234, 3.4],
      [178, 238, 3.4],
      [134, 292, 4],
    ]),
    place(em, 'translate(250 279) scale(1.5)'),
  ],
});
