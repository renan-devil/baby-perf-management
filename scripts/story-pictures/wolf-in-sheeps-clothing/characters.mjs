import { PAL, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Wolf in Sheep's Clothing: the wolf (with and without his woolly sheepskin), the sheep and
// Patch the sheepdog, shared by the two pictures. Each is drawn once here and placed in each picture
// with a transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
// Standing characters have their feet at y = 0.

export { at, compose, dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

/** A woolly cloud edge: an ellipse of little round bumps, as closed path data (as in The Boy Who Cried Wolf). */
export function wool(cx, cy, rx, ry, n = 11, bump = 1.25, start = 0) {
  const pt = (a, k = 1) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = start + (i / n) * 2 * Math.PI;
    const [x, y] = pt(a);
    if (i === 0) d += `M${f(x)} ${f(y)}`;
    else {
      const [c1x, c1y] = pt(a - ((2 * Math.PI) / n) * 0.8, bump);
      const [c2x, c2y] = pt(a - ((2 * Math.PI) / n) * 0.2, bump);
      d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(x)} ${f(y)}`;
    }
  }
  return `${d}Z`;
}

// ---------------------------------------------------------------------------------------------
// A sheep, side view facing right (feet at 0,0, about 64 long and 46 tall): a round cloud of cream
// wool, a grey face with floppy ears, slate legs (the sheep of The Boy Who Cried Wolf).
//   mood: 'happy' (eyes open), 'laugh' (eyes screwed shut, mouth wide open), 'wonder' (eyes open, a little o).
const sheepWool = wool(-2, -27, 27, 17, 12, 1.22, 0.3);
const SHEEP_HEAD = 'translate(27 -30) rotate(-6)';
export const SHEEP_EYE = [27, -32];
export function sheep({ mood = 'happy', head = SHEEP_HEAD } = {}) {
  const H = head;
  const legs = 'M-16 -14L-17 0M-8 -12L-8 0M8 -12L9 0M16 -14L17 0';
  const face = transformPath('M-6 -6C-6 -13 6 -13 6 -6L5 7C4 12 -4 12 -5 7Z', H);
  const ears = transformPath('M-5 -7C-12 -8 -15 -4 -13 -2C-10 -2 -7 -3 -5 -4ZM5 -7C12 -8 15 -4 13 -2C10 -2 7 -3 5 -4Z', H);
  const topknot = transformPath(wool(0, -10, 6, 4, 6, 1.3), H);
  const fine = [legs, topknot, 'M-14 -30c3 -3 6 -3 8 0M2 -36c3 -3 6 -3 8 0M-4 -22c3 -3 6 -3 8 0'];
  const fills = [];
  const washes = [
    { c: PAL.grey, o: 0.85, d: face + ears },
    { c: PAL.slate, o: 0.75, d: 'M-18 -14L-15 -14L-15 0L-19 0ZM-10 -12L-6 -12L-6 0L-10 0ZM6 -12L10 -12L11 0L7 0ZM14 -14L18 -14L19 0L15 0Z' },
    { c: PAL.rose, o: 0.5, d: transformPath('M-11 -4C-10 -6 -8 -6 -7 -5ZM11 -4C10 -6 8 -6 7 -5Z', H) },
  ];
  if (mood === 'laugh') {
    const mouth = transformPath('M-3.5 4C-3.5 11 3.5 11 3.5 4Z', H);
    fine.push(transformPath('M-5 -2.5q2 2 4 0M1 -2.5q2 2 4 0', H), mouth);
    washes.push({ c: PAL.red, o: 0.85, d: mouth });
  } else {
    fills.push(transformPath(dot(-2.5, -2, 1.4), H), transformPath(dot(2.5, -2, 1.4), H));
    if (mood === 'wonder') fine.push(transformPath(oval(0, 6.5, 1.6, 2), H));
    else fine.push(transformPath('M-2 7q2 1.5 4 0', H));
  }
  return { lines: [sheepWool, face, ears], fine, washes, whites: [sheepWool, topknot], fills, glints: [] };
}

// ---------------------------------------------------------------------------------------------
// The wolf, side-on and facing right (between his feet at 0,0), about 210 long with his tail: long
// grey legs, a long grey head with a big toothy grin, a yellow eye and a long bushy grey tail.
//   fleece: true when he wears the sheepskin: a woolly coat over his body and a woolly hood (with a
//   floppy sheep's ear) pulled down over his own ears, with only his snout and teeth peeking out.
//   pose: 'stand' or 'run' (galloping, all four legs stretched out).
//   mood: 'sly' (eye half shut under a low brow) or 'scared' (eye wide open, ears flat back).

// the head, as in The Wolf and the Dog, with the snout's tip at about 94,-83
const wHead = 'M44 -96C48 -106 58 -108 66 -102C72 -98 76 -94 80 -91L92 -86C95 -84 94 -80 90 -79L72 -77C62 -74 50 -76 44 -82C41 -86 41 -92 44 -96Z';
const wEars = 'M47 -100L45 -120L57 -104ZM56 -104L61 -122L67 -101Z';
const wInner = 'M48.5 -103L47.5 -114L53 -105ZM58.5 -105L61 -115L64 -103Z';
// ears laid flat back in fright
const wEarsBack = 'M48 -100L28 -110L46 -94ZM55 -104L36 -118L58 -100Z';
const wInnerBack = 'M46 -99L34 -106L45 -96ZM54 -103L41 -113L56 -101Z';
const wNose = oval(92, -83, 3.2, 2.8);
const wMouth = 'M90 -79C82 -78 72 -78 64 -82C61 -84 60 -87 61 -89';
// big white teeth hanging below the mouth line: two fangs and little ones between
const wTeeth = 'M66 -80.8L68.5 -71L72 -79.6ZM73.5 -79.2L75.5 -73.5L77.5 -79ZM79 -78.8L82 -68.5L85 -78.8ZM86 -79L87.5 -74L89 -79.2Z';
const W_EYE = [64, -94];
export const W_NECK = [46, -86];

// the long bushy tail, sweeping up behind him from its root at -56,-62
export const W_TAIL_ROOT = [-56, -62];
const wTail = limb([[-56, -62, 8], [-74, -62, 14], [-94, -68, 17], [-110, -80, 12], [-116, -92, 4]]);
const wTailFur = 'M-80 -71l-4 -5M-96 -77l-3 -6M-108 -86l-5 -3M-88 -58l-3 5M-102 -66l-4 4';
const wTailTip = 'M-104 -86C-110 -82 -114 -86 -116 -92C-112 -94 -106 -92 -104 -86Z';

// the lean grey body (seen only without the sheepskin), as in The Wolf and the Dog
const wBody =
  'M50 -79C48 -68 44 -56 38 -46C28 -40 16 -46 4 -52C-12 -57 -30 -54 -42 -50C-52 -50 -56 -58 -54 -64C-44 -76 -14 -73 6 -73C20 -73 30 -80 42 -90';
const wBodyWash =
  'M-54 -64C-44 -76 -14 -73 6 -73C20 -73 30 -80 42 -90L50 -79C48 -68 44 -56 38 -46C28 -40 16 -46 4 -52C-12 -57 -30 -54 -42 -50C-52 -50 -56 -58 -54 -64Z';
const wRibs = 'M8 -70C4 -64 4 -58 8 -53M16 -71C12 -65 12 -58 16 -52M24 -72C20 -66 20 -58 24 -51';

// the sheepskin coat and hood
const fleeceCoat = wool(-2, -70, 58, 26, 14, 1.2, 0.2);
const fleeceCurls = 'M-38 -78c3 -3 6 -3 8 0M-12 -86c3 -3 6 -3 8 0M14 -80c3 -3 6 -3 8 0M-24 -62c3 -3 6 -3 8 0M4 -60c3 -3 6 -3 8 0M30 -66c3 -3 6 -3 8 0';
const fleeceHood = wool(49, -104, 15, 13, 9, 1.28, 0.4);
const hoodEar = 'M37 -98C27 -96 21 -86 25 -82C31 -82 36 -88 40 -93Z';

const LEGS = {
  // under the sheepskin: roots at its bottom edge
  stand: {
    far: [
      [[-44, -50, 8], [-50, -32, 6], [-50, -12, 5], [-46, -1, 5]],
      [[38, -50, 7], [42, -28, 5], [44, -8, 5], [50, -1, 5]],
    ],
    near: [
      [[-34, -48, 10], [-30, -32, 7], [-38, -14, 5.5], [-34, -1, 5.5]],
      [[28, -48, 8], [28, -26, 6], [28, -6, 5.5], [34, -1, 5.5]],
    ],
  },
  run: {
    far: [
      [[-42, -56, 8], [-58, -46, 6], [-74, -40, 5], [-84, -36, 5]],
      [[38, -54, 7], [56, -50, 5.5], [74, -48, 5], [82, -44, 5]],
    ],
    near: [
      [[-34, -54, 10], [-48, -36, 7], [-62, -26, 5.5], [-72, -22, 5.5]],
      [[30, -50, 8], [46, -38, 6], [60, -30, 5.5], [70, -28, 5.5]],
    ],
  },
};

export function wolf({ fleece = true, pose = 'stand', mood = 'sly', tail = 0 } = {}) {
  const legs = LEGS[pose];
  const far = legs.far.map(limb);
  const near = legs.near.map(limb);
  const paws = [...legs.far, ...legs.near].map((p) => {
    const [x, y] = p[p.length - 1];
    return `M${f(x - 2)} ${f(y)}l3 1`;
  });
  const tailT = `rotate(${tail} ${W_TAIL_ROOT[0]} ${W_TAIL_ROOT[1]})`;
  const tailD = transformPath(wTail, tailT);
  const lines = [...far, tailD];
  const fine = [transformPath(wTailFur, tailT), ...paws];
  const washes = [
    { c: PAL.slate, o: 0.5, d: far.map((d) => `${d}Z`).join('') },
    { c: PAL.slate, o: 0.6, d: `${tailD}Z` },
    { c: PAL.grey, o: 0.6, d: transformPath(wTailTip, tailT) },
    { c: PAL.slate, o: 0.55, d: near.map((d) => `${d}Z`).join('') },
  ];
  const whites = [];
  if (fleece) {
    lines.push(fleeceCoat, ...near);
    fine.push(fleeceCurls);
    whites.push(fleeceCoat);
  } else {
    lines.push(wBody, ...near);
    fine.push(wRibs, 'M-42 -70C-36 -74 -28 -72 -26 -66');
    washes.splice(1, 0, { c: PAL.slate, o: 0.6, d: wBodyWash });
    washes.push({ c: PAL.grey, o: 0.5, d: 'M34 -48C24 -44 14 -48 4 -54C14 -56 26 -54 34 -48Z' });
  }

  // the head
  const [ex, ey] = W_EYE;
  const hLines = [wHead];
  const hFine = [wMouth, wTeeth];
  const hWashes = [{ c: PAL.slate, o: 0.62, d: wHead }];
  const hWhites = [];
  const hFills = [wNose];
  const hGlints = [dot(91, -84.2, 0.8)];
  if (fleece) {
    hLines.push(fleeceHood, hoodEar);
    hFine.push('M42 -110c3 -3 6 -3 8 0M50 -100c2 -2 5 -2 6 0');
    hWashes.push({ c: PAL.grey, o: 0.85, d: hoodEar }, { c: PAL.rose, o: 0.5, d: 'M34 -95C29 -92 27 -88 28 -86C32 -87 35 -90 37 -93Z' });
    hWhites.push(fleeceHood);
  } else if (mood === 'scared') {
    hLines.push(wEarsBack);
    hWashes.push({ c: PAL.slate, o: 0.62, d: wEarsBack }, { c: PAL.rose, o: 0.55, d: wInnerBack });
  } else {
    hLines.push(wEars);
    hWashes.push({ c: PAL.slate, o: 0.62, d: wEars }, { c: PAL.rose, o: 0.55, d: wInner });
  }
  // his eye: yellow, half shut and sly, or wide with fright
  if (mood === 'scared') {
    hWhites.push(dot(ex + 1, ey, 4.6));
    hFine.push(dot(ex + 1, ey, 4.6), 'M58 -103C62 -107 68 -107 72 -103');
    hFills.push(dot(ex + 2.6, ey - 0.4, 1.7));
  } else {
    const eye = `M${ex - 4.5} ${ey}C${ex - 3} ${ey - 4} ${ex + 4} ${ey - 4} ${ex + 5} ${ey}C${ex + 2} ${ey + 2.6} ${ex - 2} ${ey + 2.6} ${ex - 4.5} ${ey}Z`;
    hWashes.push({ c: PAL.ochre, o: 1, d: eye });
    hFine.push(eye, `M${ex - 6} ${ey - 3.5}L${ex + 7} ${ey - 2}`);
    hFills.push(dot(ex + 1.6, ey - 0.6, 1.5));
  }
  hWhites.push(wTeeth);
  const head = { lines: hLines, fine: hFine, washes: hWashes, whites: hWhites, fills: hFills, glints: hGlints };
  // a big head, for a funny face that reads even when small
  return merge({ lines, fine, washes, whites }, place(head, `translate(${W_NECK[0]} ${W_NECK[1]}) scale(1.3) translate(${-W_NECK[0]} ${-W_NECK[1]})`));
}

/** The sheepskin on its own, pulled off and flapping (its hood end at the left, at 0,0; about 120 long). */
export function sheepskin() {
  const coat = wool(30, 0, 34, 15, 11, 1.25, 0.3);
  const tail = wool(70, 4, 12, 9, 7, 1.3, 0.5);
  const hood = wool(-4, -2, 13, 11, 8, 1.3, 0.2);
  const ear = 'M-12 6C-18 12 -16 18 -12 18C-9 16 -8 12 -8 8Z';
  // the empty, floppy legs of the skin
  const flaps = 'M12 14C10 20 10 26 13 28C16 28 19 22 20 15ZM46 14C46 20 48 26 51 27C54 26 55 20 54 13Z';
  return {
    lines: [flaps, tail, coat, hood, ear],
    fine: ['M14 -4c3 -3 6 -3 8 0M36 -8c3 -3 6 -3 8 0M44 4c3 -3 6 -3 8 0M22 6c3 -3 6 -3 8 0M-8 -4c2 -2 5 -2 6 0'],
    washes: [{ c: PAL.grey, o: 0.85, d: ear }, { c: PAL.ochre, o: 0.18, d: coat + hood + tail }],
    whites: [flaps, tail, coat, hood],
  };
}

// ---------------------------------------------------------------------------------------------
// Patch the sheepdog, side-on and facing left (between his feet at 0,0), about 110 long and 80
// tall: a white coat with black patches (a saddle on his back, black ears and a black patch round
// one eye), a long muzzle, a feathery tail held high. pose: 'tug' (leaning back on his hind legs,
// front legs braced forward, a growl in his throat). His mouth (where he holds things) is at D_MOUTH.
export const D_MOUTH = [-70, -58];
const dBody = 'M-34 -58C-26 -70 20 -70 36 -60C46 -54 46 -40 38 -34C20 -28 -18 -28 -30 -34C-40 -40 -42 -50 -34 -58Z';
const dSaddle = 'M-14 -66C0 -72 22 -70 34 -60C30 -52 14 -48 -4 -50C-12 -54 -16 -60 -14 -66Z';
const dHead = 'M-50 -64C-58 -72 -54 -88 -40 -90C-28 -92 -20 -82 -22 -72C-24 -62 -32 -58 -40 -58C-44 -58 -48 -60 -50 -64Z';
const dMuzzle = 'M-52 -80C-60 -78 -68 -74 -74 -68C-78 -62 -74 -56 -66 -56C-60 -56 -54 -59 -49 -62';
const dHeadWash = `${dHead}M-52 -80C-60 -78 -68 -74 -74 -68C-78 -62 -74 -56 -66 -56C-60 -56 -54 -59 -49 -62Z`;
const dEar = 'M-40 -88C-34 -97 -22 -95 -21 -86C-20 -78 -24 -71 -28 -68C-31 -76 -33 -83 -40 -88Z';
const dEyePatch = oval(-44, -78, 6.5, 6);
const D_EYE = [-45, -78];
const dNose = oval(-74, -66, 3.6, 3.2);
const dLegsFar = [limb([[-26, -36, 9], [-38, -20, 8], [-50, -4, 7], [-56, -1, 7]]), limb([[30, -36, 10], [26, -18, 8], [22, -1, 7]])];
const dLegsNear = [limb([[-18, -36, 10], [-30, -20, 9], [-42, -4, 8], [-48, -1, 8]]), limb([[22, -36, 11], [18, -18, 9], [12, -1, 8]])];
const dTail = limb([[40, -56, 8], [52, -66, 7], [58, -80, 5], [54, -92, 3]]);
const dTailFeather = 'M50 -62l5 4M55 -72l5 2M57 -82l5 0';
export function dog() {
  const legsFar = dLegsFar.map((d) => `${d}Z`).join('');
  const legsNear = dLegsNear.map((d) => `${d}Z`).join('');
  return {
    lines: [...dLegsFar, dTail, dBody, ...dLegsNear, dHead, dMuzzle, dEar],
    fine: [
      dSaddle,
      dTailFeather,
      'M-62 -58C-66 -58 -70 -60 -73 -62',
      'M-46 -1l0 -4M-42 -1l0 -4M8 -1l0 -4M12 -1l0 -4',
      // a growl, and teeth gripping
      'M-64 -58l1 3.5M-60 -58.5l1 3.5',
    ],
    washes: [
      { c: PAL.grey, o: 0.35, d: legsFar },
      { c: PAL.ink, o: 0.78, d: dSaddle + `${dTail}Z` },
      { c: PAL.grey, o: 0.2, d: dBody },
      { c: PAL.ink, o: 0.82, d: dEar + dEyePatch },
      { c: PAL.grey, o: 0.18, d: dHeadWash },
      { c: PAL.rose, o: 0.5, d: oval(-56, -64, 4, 2.5) },
    ],
    whites: [dot(D_EYE[0], D_EYE[1], 2.8)],
    fills: [dNose, dot(D_EYE[0] - 0.8, D_EYE[1], 1.7)],
    glints: [dot(-75.4, -67.4, 0.9), dot(D_EYE[0] - 1.4, D_EYE[1] - 0.8, 0.55)],
  };
}
