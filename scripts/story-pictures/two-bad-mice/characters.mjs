import { PAL, hatch, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval } from '../stone-soup/characters.mjs';

// The Tale of Two Bad Mice: Tom Thumb and Hunca Munca, the two dolls Lucinda and Jane, the toy
// policeman, the red-brick dolls' house and its plaster food, shared by the five pictures. Each is
// drawn once here and placed in each picture with a transform (place); flip with scale(-1 1). The
// build only draws files named <n>.mjs, so this file is not a picture.

export { at, compose, dot, merge, oval, place } from '../stone-soup/characters.mjs';

const close = (list) => list.map((d) => `${d}Z`).join('');
const rect = (x, y, w, h) => `M${f(x)} ${f(y)}L${f(x + w)} ${f(y)}L${f(x + w)} ${f(y + h)}L${f(x)} ${f(y + h)}Z`;
// the same rectangle drawn the other way round: a hole when it follows a rectangle in one path
const hole = (x, y, w, h) => `M${f(x)} ${f(y)}L${f(x)} ${f(y + h)}L${f(x + w)} ${f(y + h)}L${f(x + w)} ${f(y)}Z`;

// ---------------------------------------------------------------------------------------------
// The mice, seen from the side, facing right, feet at y = 0, about 94 tall to the ear tip (the
// same mouse as in Belling the Cat): a pear body with a cream belly, a pointed head, a big round
// pink ear and a long curly tail. Both have a fawn coat. Tom Thumb wears a little blue jacket with
// two buttons; Hunca Munca a pink dress with a white apron.
const COAT = [
  { c: PAL.ochre, o: 0.6 },
  { c: PAL.terracotta, o: 0.3 },
];
const mHead = 'M-12 -58C-14 -70 -4 -78 8 -76C16 -75 22 -70 28 -63C32 -60 35 -58 34 -55C32 -51 24 -50 14 -50C2 -49 -10 -51 -12 -58Z';
const mEar = 'M-8 -70C-20 -74 -20 -94 -4 -94C10 -94 14 -80 6 -73';
const mEarIn = 'M-6 -74C-14 -77 -13 -89 -4 -89C5 -89 7 -81 3 -76Z';
const mEarFar = 'M12 -75C11 -86 22 -89 25 -81C26 -76 24 -72 20 -70';
const mBody = 'M-14 -51C-24 -40 -24 -12 -16 -2C-8 3 10 3 15 -3C21 -15 19 -40 11 -51';
const mFeet = 'M-8 0C-10 -4 -2 -5 4 -2L5 1L-8 1ZM6 0C6 -4 14 -5 19 -1L19 1L6 1Z';
const mTail = 'M-18 -6C-34 -2 -46 -8 -50 -18C-53 -27 -46 -32 -41 -27';

// Tom Thumb's jacket over his chest, with its hem, lapel and two buttons; his belly shows below it
const jacket = 'M-14 -51C-23 -42 -24 -31 -22 -21C-10 -17 8 -17 19 -21C20 -33 17 -44 11 -51Z';
const jacketMarks = 'M11 -50L5 -42L9 -37M-17 -46C-18 -40 -18 -34 -17 -28';
const tomLower = 'M-22 -21C-23 -12 -20 -5 -16 -2C-8 3 10 3 15 -3C18 -10 19 -16 19 -21Z';
const tomBelly = 'M2 -19C9 -19 13 -13 10 -4C4 -2 0 -7 0 -14C0 -17 1 -18 2 -19Z';
// Hunca Munca's dress, flaring down to just above her feet, and her apron with its tie
const dress = 'M-14 -51C-22 -42 -26 -24 -28 -6C-14 -2 10 -2 24 -6C22 -24 18 -42 11 -51';
const apron = 'M4 -44C13 -36 19 -20 21 -8C14 -5 8 -5 3 -6C1 -20 1 -34 4 -44Z';
const apronTie = 'M4 -36C-4 -35 -12 -34 -18 -33M-18 -33c-5 -4 -7 0 -4 3M-18 -33c-3 5 1 6 3 3';
const hemFrill = 'M-27 -7q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 5 0';

/** Arm poses as [x, y, width] points from the shoulder (near arm, far arm). */
export const MOUSE_ARMS = {
  down: [[[4, -42, 7], [12, -32, 6], [14, -24, 5.5]], [[-4, -44, 6.5], [-12, -34, 6], [-12, -26, 5.5]]],
  reach: [[[4, -42, 7], [22, -38, 6], [38, -38, 5.5]], [[-2, -44, 6.5], [14, -46, 6], [30, -46, 5.5]]],
  carve: [[[4, -42, 7], [22, -46, 6], [36, -58, 5.5]], [[-2, -44, 6.5], [14, -36, 6], [30, -32, 5.5]]],
  pull: [[[4, -42, 7], [24, -42, 6], [42, -46, 5.5]], [[-2, -44, 6.5], [18, -50, 6], [38, -54, 5.5]]],
  push: [[[4, -42, 7], [22, -46, 6], [38, -54, 5.5]], [[-2, -44, 6.5], [16, -40, 6], [34, -38, 5.5]]],
  sweep: [[[4, -42, 7], [12, -52, 6], [20, -52, 5.5]], [[-2, -44, 6.5], [14, -36, 6], [30, -30, 5.5]]],
  hold: [[[4, -42, 7], [20, -32, 6], [30, -46, 5.5]], [[-2, -44, 6.5], [12, -38, 6], [24, -48, 5.5]]],
};
/** Where the near and far paws end for each pose (to put a knife, a broom or a pillow in them). */
export const mousePaw = (arms) => MOUSE_ARMS[arms].map((pts) => pts[pts.length - 1].slice(0, 2));

function mouseFace(mood) {
  const out = { fine: ['M30 -54l14 -4M30 -53l14 3M29 -52l11 7'], fills: [dot(34, -56, 2.6)], glints: [dot(33.2, -56.8, 0.7)], washes: [], whites: [] };
  if (mood === 'wow') {
    const eye = dot(15, -64, 3.6);
    out.whites.push(eye);
    out.fine.push(eye, 'M10 -71q5 -4 11 -1');
    out.fills.push(dot(16.2, -64, 2.1));
    out.glints.push(dot(15.4, -65, 0.7));
    const mouth = oval(26, -48.5, 2.2, 2);
    out.fine.push(mouth);
    out.washes.push({ c: PAL.red, o: 0.8, d: mouth });
  } else if (mood === 'strain') {
    // eye screwed shut, brow down, teeth gritted
    out.fine.push('M11 -66l6 2l-6 2', 'M9 -71l10 3', 'M21 -50l8 -1M23 -51.5l0 2.5M26 -51.8l0 2.5');
  } else if (mood === 'busy') {
    // eyes on the job, a little smile
    out.fills.push(dot(16, -62, 2.2));
    out.glints.push(dot(15.3, -62.7, 0.7));
    out.fine.push('M11 -69q4 -2 9 0', 'M22 -50q3 2 7 0');
  } else {
    out.fills.push(dot(15, -63, 2.2));
    out.glints.push(dot(14.3, -63.7, 0.7));
    out.fine.push('M21 -51q4 3 9 -1');
  }
  return out;
}

/**
 * A mouse. who: 'tom' (blue jacket) or 'hunca' (pink dress, white apron). arms: a MOUSE_ARMS pose.
 * mood: 'happy', 'wow', 'strain' or 'busy'. tail: false hides the tail.
 */
export function mouse({ who = 'tom', arms = 'down', mood = 'happy', tail = true } = {}) {
  const coatOf = (d) => COAT.map((w) => ({ ...w, d }));
  const [nearPts, farPts] = MOUSE_ARMS[arms];
  const near = limb(nearPts);
  const far = limb(farPts);
  const paw = (pts) => dot(pts[pts.length - 1][0], pts[pts.length - 1][1], 4.4);
  const paws = paw(nearPts) + paw(farPts);
  const sleeve = who === 'tom' ? { c: PAL.sky, o: 0.85 } : { c: PAL.rose, o: 0.8 };
  // the fur shows on the head and ears, and on Tom Thumb's tummy below his jacket
  const fur = `${mHead}${mEar}Z${mEarFar}Z${who === 'tom' ? tomLower : ''}`;
  const ch = {
    lines: [far, mEarFar, who === 'tom' ? mBody : dress, ...(tail ? [mTail] : []), mEar, mHead, near],
    fine: [mFeet, paws],
    washes: [
      ...coatOf(fur),
      { ...sleeve, d: close([near, far]) },
      { c: PAL.rose, o: 0.85, d: `${mEarIn}${mFeet}${paws}` },
      { c: PAL.rose, o: 0.5, d: transformPath(mEarIn, 'translate(18 -80) scale(0.55) translate(4 82)') },
      ...(tail ? [{ c: PAL.rose, o: 0.35, d: limb([[-18, -6, 3], [-34, -3, 2.6], [-46, -10, 2.2], [-50, -18, 2], [-46, -28, 1.6]]) + 'Z' }] : []),
    ],
    whites: [],
    fills: [],
  };
  if (who === 'tom') {
    ch.lines.push(jacket);
    ch.fine.push(jacketMarks);
    ch.washes.push({ c: PAL.sky, o: 0.85, d: jacket }, { c: PAL.slate, o: 0.35, d: 'M-14 -51C-23 -42 -24 -31 -22 -21C-16 -19 -12 -19 -8 -19C-12 -30 -12 -42 -6 -50Z' });
    ch.whites.push(tomBelly);
    ch.fills.push(dot(13, -40, 1.6), dot(14, -30, 1.6));
  } else {
    ch.lines.push(apron);
    ch.fine.push(apronTie, hemFrill);
    ch.washes.push({ c: PAL.rose, o: 0.85, d: `${dress}Z` }, { c: PAL.red, o: 0.25, d: 'M-14 -51C-22 -42 -26 -24 -28 -6C-22 -4 -18 -4 -14 -4C-16 -22 -14 -40 -8 -50Z' });
    ch.whites.push(apron);
  }
  // the near arm in front of the jacket or apron
  ch.lines.push(near);
  ch.washes.push({ ...sleeve, d: `${near}Z` });
  return merge(ch, mouseFace(mood));
}

// ---------------------------------------------------------------------------------------------
// The dolls, seen from the front, feet at y = 0, about 140 tall: stiff little wooden dolls with
// round faces, rosy cheeks and straight arms. Lucinda, the lady of the house: golden curls with a
// pink bow and a long blue dress with a pink sash. Jane, the cook: brown hair under a white cap, a
// green dress and a big white apron. mood: 'stare' (round eyes, mouth an "o") or 'calm'.
const dHead = dot(0, -116, 16);
const dNeck = 'M-5 -101L-5 -97M5 -101L5 -97';
const dBodice = 'M-13 -98C-15 -88 -15 -78 -13 -70L13 -70C15 -78 15 -88 13 -98C6 -100 -6 -100 -13 -98Z';
const dSkirt = 'M-13 -70C-20 -50 -30 -26 -32 -8C-16 -3 16 -3 32 -8C30 -26 20 -50 13 -70';
const dShoes = `${oval(-8, -3, 6, 3.5)}${oval(8, -3, 6, 3.5)}`;
const dArms = [
  [[-13, -95, 7], [-21, -80, 6], [-25, -64, 5.5]],
  [[13, -95, 7], [21, -80, 6], [25, -64, 5.5]],
];

function dollFace(mood) {
  const out = { fine: [], fills: [], glints: [], whites: [], washes: [{ c: PAL.rose, o: 0.7, d: oval(-9, -110, 4, 3) + oval(9, -110, 4, 3) }] };
  if (mood === 'stare') {
    for (const x of [-6, 6]) {
      const eye = dot(x, -119, 3.4);
      out.whites.push(eye);
      out.fine.push(eye);
      out.fills.push(dot(x, -119, 1.6));
    }
    out.fine.push('M-10 -127q4 -3 8 -1M2 -128q4 -2 8 1');
    const mouth = oval(0, -107, 2.2, 2.4);
    out.fine.push(mouth);
    out.washes.push({ c: PAL.red, o: 0.7, d: mouth });
  } else {
    out.fills.push(dot(-6, -118, 1.9), dot(6, -118, 1.9));
    out.fine.push('M-3 -108q3 2 6 0');
  }
  return out;
}

export function doll({ who = 'lucinda', mood = 'stare' } = {}) {
  const arms = dArms.map((pts) => limb(pts));
  const hands = dArms.map((pts) => dot(pts[2][0], pts[2][1], 4)).join('');
  const lucinda = who === 'lucinda';
  const dressC = lucinda ? PAL.sky : PAL.green;
  // hair: Lucinda's golden curls fall to her shoulders; Jane's brown hair is tucked under a cap
  const hair = lucinda
    ? 'M-16 -114C-22 -134 -8 -140 0 -140C8 -140 22 -134 16 -114C21 -108 22 -100 18 -96C14 -100 13 -110 12 -122C6 -128 -6 -128 -12 -122C-13 -110 -14 -100 -18 -96C-22 -100 -21 -108 -16 -114Z'
    : 'M-16 -114C-18 -126 -10 -134 0 -134C10 -134 18 -126 16 -114C14 -120 8 -126 0 -126C-8 -126 -14 -120 -16 -114Z';
  const curls = lucinda ? 'M-19 -104q3 -3 1 -7M19 -104q-3 -3 -1 -7M-15 -128q4 -4 8 -2M7 -130q4 -2 8 2' : '';
  const ch = {
    lines: [...arms, dSkirt, dBodice, dHead, hair],
    fine: [dNeck, hands, dShoes, curls],
    washes: [
      { c: dressC, o: 0.8, d: `${dSkirt}Z${dBodice}${close(arms)}` },
      { c: PAL.slate, o: 0.2, d: 'M-13 -70C-20 -50 -30 -26 -32 -8C-26 -6 -22 -5 -18 -5C-18 -26 -14 -50 -8 -70Z' },
      { c: PAL.rose, o: 0.45, d: `${dHead}${hands}` },
      { c: lucinda ? PAL.ochre : PAL.terracotta, o: lucinda ? 0.85 : 0.75, d: hair },
    ],
    whites: [],
    fills: [dShoes],
  };
  if (lucinda) {
    const sash = 'M-14 -74L14 -74L13 -68L-13 -68Z';
    const bow = 'M10 -134C14 -142 22 -140 20 -134C22 -128 14 -126 10 -134Z';
    ch.fine.push(sash, bow, 'M-6 -96C-2 -92 2 -92 6 -96', 'M-20 -30q20 4 40 0');
    ch.washes.push({ c: PAL.rose, o: 0.9, d: `${sash}${bow}` });
  } else {
    const apron = 'M-10 -84L10 -84L12 -70C16 -50 20 -28 20 -12C8 -9 -8 -9 -20 -12C-20 -28 -16 -50 -12 -70Z';
    const cap = 'M-18 -126C-18 -140 18 -140 18 -126C12 -122 -12 -122 -18 -126Z';
    ch.whites.push(apron, cap);
    ch.lines.push(cap);
    ch.fine.push(apron, 'M-14 -72L14 -72', 'M-16 -126q4 3 8 0q4 3 8 0q4 3 8 0q4 3 8 0', 'M-6 -60q0 6 6 6q6 0 6 -6');
  }
  return merge(ch, dollFace(mood));
}

// ---------------------------------------------------------------------------------------------
// The toy policeman, from the front, feet at y = 0 on his little round wooden stand, about 140
// tall: a tall dark-blue helmet with a gold badge, a round pink face with a moustache, a dark-blue
// tunic with gold buttons and a belt, stiff arms at his sides.
const pHelmet = 'M-15 -104C-17 -124 -9 -140 0 -142C9 -140 17 -124 15 -104Z';
const pBrim = 'M-18 -104L18 -104';
const pFace = 'M-13 -102C-14 -88 -8 -82 0 -82C8 -82 14 -88 13 -102Z';
const pTunic = 'M-16 -82C-19 -66 -19 -50 -17 -36L17 -36C19 -50 19 -66 16 -82C8 -84 -8 -84 -16 -82Z';
const pLegs = 'M-14 -36L-14 -6L-2 -6L-1 -36ZM1 -36L2 -6L14 -6L14 -36Z';
const pBoots = 'M-15 -7L-1 -7L-1 -1L-17 -1C-18 -4 -17 -6 -15 -7ZM1 -7L15 -7C17 -6 18 -4 17 -1L1 -1Z';
const pStand = 'M-24 0C-24 -5 24 -5 24 0C24 6 -24 6 -24 0Z';
const pArms = [
  [[-16, -78, 8], [-21, -60, 7], [-22, -44, 6.5]],
  [[16, -78, 8], [21, -60, 7], [22, -44, 6.5]],
];

export function policeman() {
  const arms = pArms.map((pts) => limb(pts));
  const hands = pArms.map((pts) => dot(pts[2][0], pts[2][1], 4.2)).join('');
  const buttons = [-74, -64, -54, -44].map((y) => dot(0, y, 1.7)).join('');
  const badge = 'M0 -128L4 -122L0 -116L-4 -122Z';
  return {
    lines: [pStand, pLegs, pTunic, ...arms, pFace, pHelmet, pBrim],
    fine: [hands, badge, 'M-16 -40L16 -40', 'M-8 -94l3 0M5 -94l3 0', 'M-7 -88C-4 -91 -1 -90 0 -88C1 -90 4 -91 7 -88C4 -86 -4 -86 -7 -88Z', 'M-6 -38l0 -4l4 0l0 4'],
    washes: [
      { c: PAL.slate, o: 0.95, d: `${pHelmet}${pTunic}${pLegs}${close(arms)}` },
      { c: PAL.ink, o: 0.25, d: `${pHelmet}${pLegs}` },
      { c: PAL.rose, o: 0.5, d: `${pFace}${hands}` },
      { c: PAL.rose, o: 0.7, d: oval(-8, -90, 3, 2) + oval(8, -90, 3, 2) },
      { c: PAL.ochre, o: 0.95, d: `${badge}${buttons}` },
      { c: PAL.ochre, o: 0.7, d: pStand },
      { c: PAL.terracotta, o: 0.3, d: pStand },
    ],
    fills: [pBoots, dot(-6, -95, 1.6), dot(6, -95, 1.6), 'M-7 -88C-4 -91 -1 -90 0 -88C1 -90 4 -91 7 -88C4 -86 -4 -86 -7 -88Z'],
    once: [buttons],
  };
}

// ---------------------------------------------------------------------------------------------
// The dolls' house from the outside, base centre at (0, 0), 200 wide and about 230 tall: red
// bricks, a grey-blue roof with a chimney, four white windows with muslin curtains and a green
// front door with a fanlight and a step.
const W = [
  [-72, -136],
  [30, -136],
  [-72, -76],
  [30, -76],
];
const WIN = [42, 44];
export function dollsHouse() {
  const body = rect(-92, -160, 184, 160);
  const door = 'M-16 0L-16 -50C-16 -62 16 -62 16 -50L16 0Z';
  const doorHole = 'M-16 0L16 0L16 -50C16 -62 -16 -62 -16 -50Z';
  const roof = 'M-104 -158L-80 -214L80 -214L104 -158Z';
  const chimney = 'M44 -214L44 -238L62 -238L62 -214';
  const step = 'M-24 0L-24 6L24 6L24 0';
  const winHoles = W.map(([x, y]) => hole(x, y, ...WIN)).join('');
  const frames = W.map(([x, y]) => rect(x, y, ...WIN) + hole(x + 5, y + 5, WIN[0] - 10, WIN[1] - 10)).join('');
  const glass = W.map(([x, y]) => rect(x + 5, y + 5, WIN[0] - 10, WIN[1] - 10)).join('');
  const bars = W.map(([x, y]) => `M${x + WIN[0] / 2} ${y + 5}L${x + WIN[0] / 2} ${y + WIN[1] - 5}M${x + 5} ${y + WIN[1] / 2}L${x + WIN[0] - 5} ${y + WIN[1] / 2}`).join('');
  // muslin curtains: two soft drapes tied back in each window
  const curtains = W.map(([x, y]) => `M${x + 6} ${y + 6}C${x + 12} ${y + 14} ${x + 9} ${y + 26} ${x + 6} ${y + 36}L${x + 6} ${y + 6}ZM${x + WIN[0] - 6} ${y + 6}C${x + WIN[0] - 12} ${y + 14} ${x + WIN[0] - 9} ${y + 26} ${x + WIN[0] - 6} ${y + 36}L${x + WIN[0] - 6} ${y + 6}Z`).join('');
  // brick courses: short strokes in rows, leaving the windows and door clear
  let bricks = '';
  for (let row = 0; row < 15; row++) {
    const y = -152 + row * 10.5;
    const off = row % 2 ? 9 : 0;
    for (let x = -86 + off; x < 84; x += 19) {
      const clear = [...W.map(([wx, wy]) => [wx - 3, wy - 3, WIN[0] + 6, WIN[1] + 6]), [-20, -66, 40, 66]].some(
        ([bx, by, bw, bh]) => x + 12 > bx && x < bx + bw && y + 2 > by && y - 2 < by + bh,
      );
      if (!clear && (row * 7 + x) % 3 !== 0) bricks += `M${f(x)} ${f(y)}l12 0M${f(x + 12)} ${f(y - 4)}l0 4`;
    }
  }
  const tiles = hatch(-90, -170, 90, -170, 14, 8, 110, 21) + hatch(-80, -196, 80, -196, 11, 8, 110, 22);
  return {
    lines: [roof, body, chimney, door, step, frames, 'M-92 -160L92 -160'],
    fine: [bars, curtains, bricks, tiles, 'M0 -58L0 -2', 'M-12 -50C-12 -58 12 -58 12 -50', 'M70 -238l0 -8M66 -248l2 -8'],
    washes: [
      { c: PAL.red, o: 0.78, d: body + winHoles + doorHole, rule: 'evenodd' },
      { c: PAL.terracotta, o: 0.4, d: 'M60 -160L92 -160L92 0L60 0Z' },
      { c: PAL.slate, o: 0.7, d: roof + rect(44, -238, 18, 24) },
      { c: PAL.sky, o: 0.55, d: glass },
      { c: PAL.green, o: 0.85, d: door },
      { c: PAL.grey, o: 0.6, d: rect(-24, 0, 48, 6) },
    ],
    whites: [frames, curtains, rect(-96, -164, 192, 6)],
    fills: [dot(9, -26, 2.2)],
  };
}

// ---------------------------------------------------------------------------------------------
// Inside the dolls' house: a room seen through the open front, with the red-brick walls cut
// round it (left, right and top), rose wallpaper with little sprigs and a wooden floor.
// x0..x1 and y0..floor are the inside of the room; the bricks run round it, `t` thick.
export function room({ x0, x1, y0, floor, t = 16, bottom = 300, seed = 1, gaps = [] }) {
  // a level line across the room, broken where a character stands in front of it (gaps: [[xa, xb]])
  const across = (y) => {
    let d = '';
    let x = x0;
    for (const [a, b] of [...gaps].sort((p, q) => p[0] - q[0])) {
      if (a > x) d += `M${x} ${y}L${a} ${y}`;
      x = Math.max(x, b);
    }
    if (x < x1) d += `M${x} ${y}L${x1} ${y}`;
    return d;
  };
  const outer = rect(x0 - t, y0 - t, x1 - x0 + 2 * t, bottom - y0 + t);
  const inner = hole(x0, y0, x1 - x0, bottom - y0);
  const wall = rect(x0, y0, x1 - x0, floor - y0);
  const boards = rect(x0, floor, x1 - x0, bottom - floor);
  // striped wallpaper: soft rose stripes
  let stripes = '';
  for (let x = x0 + 10; x < x1 - 6; x += 26) stripes += rect(x, y0, 9, floor - y0);
  let boardLines = '';
  for (let y = floor + 14; y < bottom - 4; y += 18) boardLines += across(y);
  return {
    lines: [`M${x0} ${y0}L${x1} ${y0}L${x1} ${bottom}M${x0} ${bottom}L${x0} ${y0}`, `M${x0 - t} ${bottom}L${x0 - t} ${y0 - t}L${x1 + t} ${y0 - t}L${x1 + t} ${bottom}`, across(floor)],
    fine: [boardLines, hatch(x0 - t, y0 - t / 2, x1 + t, y0 - t / 2, 16, 7, 0, seed), hatch(x0 - t / 2, y0, x0 - t / 2, bottom, 9, 5, 90, seed + 1), hatch(x1 + t / 2, y0, x1 + t / 2, bottom, 9, 5, 90, seed + 2)],
    washes: [
      { c: PAL.red, o: 0.75, d: outer + inner },
      { c: PAL.rose, o: 0.22, d: wall },
      { c: PAL.rose, o: 0.3, d: stripes },
      { c: PAL.ochre, o: 0.4, d: boards },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The plaster food, each sitting on y = 0 at x = 0, painted to look delicious.
export function ham() {
  const plate = 'M-34 0C-34 -6 34 -6 34 0C34 4 -34 4 -34 0Z';
  const joint = 'M-26 -3C-30 -20 -14 -32 4 -30C20 -28 30 -16 26 -4C14 0 -14 0 -26 -3Z';
  const bone = 'M24 -14L36 -20C38 -26 46 -24 44 -18C48 -16 46 -10 40 -12L28 -8';
  const cut = 'M-16 -16C-12 -22 -4 -24 4 -22';
  return {
    lines: [plate, joint, bone],
    fine: [cut, 'M-8 -10c4 -3 10 -3 14 0'],
    washes: [
      { c: PAL.grey, o: 0.3, d: plate },
      { c: PAL.rose, o: 0.85, d: joint },
      { c: PAL.terracotta, o: 0.55, d: 'M-26 -3C-30 -20 -14 -32 4 -30C-10 -24 -18 -14 -14 -1C-20 -1 -24 -2 -26 -3Z' },
    ],
    whites: [`${bone}Z`],
  };
}

export function fish() {
  const plate = 'M-30 0C-30 -6 30 -6 30 0C30 4 -30 4 -30 0Z';
  const body = 'M-22 -6C-14 -16 8 -16 16 -7L28 -14L26 -4L28 4L16 -3C8 2 -14 2 -22 -6Z';
  return {
    lines: [plate, body],
    fine: ['M8 -12C6 -8 6 -4 8 -1', 'M-4 -8q2 2 4 0M2 -9q2 2 4 0M-4 -4q2 2 4 0'],
    washes: [
      { c: PAL.grey, o: 0.3, d: plate },
      { c: PAL.sky, o: 0.7, d: body },
      { c: PAL.slate, o: 0.35, d: body },
    ],
    fills: [dot(-15, -8, 1.5)],
  };
}

export function pudding() {
  const plate = 'M-24 0C-24 -5 24 -5 24 0C24 4 -24 4 -24 0Z';
  const dome = 'M-18 -2C-20 -20 -10 -30 0 -30C10 -30 20 -20 18 -2C8 1 -8 1 -18 -2Z';
  const icing = 'M-15 -18C-10 -28 10 -28 15 -18C12 -14 10 -20 6 -15C3 -12 0 -18 -4 -14C-8 -11 -10 -18 -15 -18Z';
  return {
    lines: [plate, dome],
    fine: ['M0 -30l0 -6M-3 -34q3 -3 3 0q0 -3 3 0'],
    washes: [
      { c: PAL.grey, o: 0.3, d: plate },
      { c: PAL.terracotta, o: 0.85, d: dome },
      { c: PAL.red, o: 0.9, d: dot(0, -37, 2.5) },
      { c: PAL.green, o: 0.8, d: 'M-5 -34q3 -4 5 0M5 -34q-3 -4 -5 0' },
    ],
    whites: [icing],
  };
}

export function pear() {
  const d = 'M0 -24C3 -24 4 -18 5 -14C11 -10 11 -2 0 0C-11 -2 -11 -10 -5 -14C-4 -18 -3 -24 0 -24Z';
  return { lines: [d], fine: ['M0 -24l1 -5'], washes: [{ c: PAL.green, o: 0.85, d }, { c: PAL.ochre, o: 0.4, d: 'M3 -14C8 -10 8 -4 2 -2C5 -6 5 -10 3 -14Z' }] };
}

export function orange() {
  const d = dot(0, -9, 9);
  return { lines: [d], fine: ['M-1 -18l2 -2'], washes: [{ c: PAL.ochre, o: 0.95, d }, { c: PAL.terracotta, o: 0.55, d }] };
}

// ---------------------------------------------------------------------------------------------
// Lucinda's big white pillow, centred at (0, 0), about 120 wide: plump, with a frilly edge.
export const PILLOW = 'M-62 -30C-40 -44 40 -44 62 -30C72 -12 72 12 62 30C40 44 -40 44 -62 30C-72 12 -72 -12 -62 -30Z';
export function pillow() {
  const d = PILLOW;
  const frill = 'M-62 -30l-7 -6M-62 -30l-2 -8M62 -30l7 -6M62 -30l2 -8M-62 30l-7 6M-62 30l-2 8M62 30l7 6M62 30l2 8';
  return {
    lines: [d],
    fine: [frill, 'M-30 -20C-20 -14 -10 -14 0 -18M10 14C20 18 30 18 40 12', 'M-50 0C-44 6 -40 6 -36 2'],
    washes: [{ c: PAL.sky, o: 0.22, d: 'M-62 30C-40 44 40 44 62 30C68 18 70 6 68 -4C40 10 -30 22 -68 14C-68 20 -66 26 -62 30Z' }],
    whites: ['M-40 -26C-20 -32 30 -32 44 -24C30 -18 -20 -16 -40 -26Z'],
  };
}

export { rect };
