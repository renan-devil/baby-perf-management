import { PAL, hatch } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// How the Leopard Got His Spots: the Leopard, the Giraffe, the Zebra and the Man, shared by the five
// pictures. Each is drawn once here and placed in each picture with a transform (place). The build
// only draws files named <n>.mjs, so this file is not a picture. Every animal faces right with its
// feet (or belly) on y = 0; flip it with scale(-1 1).

export { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

const wash = (c, o, d) => ({ c, o, d });
const closed = (d) => `${d}Z`;

/** Five dots close together, the print of five fingertips dipped in berry juice: a leopard's rosette. */
export function rosette(x, y, s = 1, turn = 0) {
  const pts = [200, 245, 290, 335, 105].map((a) => ((a + turn) * Math.PI) / 180);
  return pts.map((a) => dot(x + Math.cos(a) * 4.4 * s, y + Math.sin(a) * 4.4 * s, 1.75 * s)).join('');
}

// ---------------------------------------------------------------------------------------------
// The Leopard, lying down (belly on y = 0, facing right), about 190 long: sandy-yellow from his nose
// to the tip of his tail, his chin resting above his front paws, his face turned to us.
//   spots: 'none' | 'some' (the back half done: tail, haunch and back, as far as x = 12) | 'all'
//   head: 'up' (head raised) | 'flat' (lying low, chin on his paws, almost hidden)
//   mood: 'open' | 'peer' (looking right) | 'sniff' (eyes shut, nose up) | 'happy' (eyes shut, big smile)
//         | 'look' (looking round at his back)
//   tail: 'curl' (curling up behind him) | 'hang' (hanging down, as from a branch)
const lBody =
  'M-72 -6C-80 -20 -70 -38 -48 -40C-20 -43 14 -42 34 -45C50 -47 62 -36 62 -22C62 -12 56 -4 48 -2C20 0 -40 1 -62 0C-68 0 -71 -3 -72 -6Z';
const lHaunch = 'M-62 -8C-64 -28 -40 -36 -30 -22C-26 -14 -27 -6 -30 0';
const lHindPaw = 'M-30 0L-6 0C1 0 1 -9 -6 -9L-18 -9';
const lHindPawFill = 'M-30 0L-6 0C1 0 1 -9 -6 -9L-28 -10Z';
const lLegFar = [[56, -20, 12], [72, -13, 10.5], [88, -11, 10]];
const lLegNear = [[54, -10, 12], [76, -6, 11], [96, -5, 10.5]];
const lTails = {
  curl: [[-66, -12, 10], [-88, -10, 9], [-106, -18, 8], [-114, -34, 7], [-108, -48, 6.5]],
  hang: [[-66, -12, 10], [-80, -2, 9], [-86, 18, 8], [-84, 40, 7], [-76, 58, 6.5]],
};
const lHead = 'M-21 2C-22 -11 -12 -18 0 -18C12 -18 22 -11 21 2C20 13 11 18 0 18C-11 18 -20 13 -21 2Z';
const lEars = 'M-16 -10C-22 -16 -20 -25 -12 -23C-9 -22 -7 -19 -7 -16M16 -10C22 -16 20 -25 12 -23C9 -22 7 -19 7 -16';
const lEarsFill = 'M-16 -10C-22 -16 -20 -25 -12 -23C-9 -22 -7 -19 -7 -16ZM16 -10C22 -16 20 -25 12 -23C9 -22 7 -19 7 -16Z';
const lMuzzle = 'M-10 8C-10 2 -2 1 0 4C2 1 10 2 10 8C10 14 -10 14 -10 8Z';
const lNose = 'M-3.6 3L3.6 3L0 7Z';
const lWhiskers = 'M-9 9l-13 -2M-9 12l-12 3M9 9l13 -2M9 12l12 3';
// rosettes: [x, y, size, turn] on the body (back half first), the legs and the head
const BODY_SPOTS = [
  [-58, -28, 1, 0], [-46, -14, 1, 40], [-40, -32, 1, 20], [-22, -34, 1.05, -10], [-28, -18, 1, 60], [-10, -22, 1, 10],
  [-6, -36, 1, 30], [10, -36, 1, -20], [6, -12, 0.9, 50], [-16, -8, 0.85, 0],
  [26, -36, 1, 10], [24, -20, 1, -30], [42, -36, 1, 20], [44, -20, 0.95, 40], [56, -28, 0.85, 0],
  [62, -11, 0.75, 0], [80, -9, 0.75, 30], [-14, -4, 0.7, 20],
];
const HEAD_SPOTS = [dot(-6, -12, 1.5), dot(0, -14.5, 1.5), dot(6, -12, 1.5), dot(-14, -3, 1.3), dot(14, -3, 1.3), dot(-12, -9, 1.2), dot(12, -9, 1.2)];

function leopardHead({ mood, spotted }) {
  const fine = [lWhiskers, lNose];
  const fills = [];
  const glints = [];
  const whites = [lMuzzle];
  const washes = [wash(PAL.ochre, 0.62, `${lHead}${lEarsFill}`), wash(PAL.rose, 0.6, dot(-13, -18, 2.6) + dot(13, -18, 2.6)), wash(PAL.rose, 0.9, lNose)];
  if (mood === 'happy' || mood === 'sniff') {
    fine.push('M-12 -4q5 -5 10 0M2 -4q5 -5 10 0');
  } else {
    const dx = mood === 'peer' ? 1.6 : mood === 'look' ? -1.8 : 0;
    const dy = mood === 'look' ? 0.6 : 0;
    for (const x of [-7, 7]) {
      whites.push(oval(x, -4, 4, 3.6));
      fine.push(oval(x, -4, 4, 3.6));
      fills.push(dot(x + dx, -4 + dy, 2));
      glints.push(dot(x + dx - 0.6, -4.7 + dy, 0.6));
    }
    if (mood === 'peer') fine.push('M-12 -11q4 -3 9 -1M3 -12q5 -2 9 1');
  }
  if (mood === 'happy') {
    const mouth = 'M-7 10C-6 18 6 18 7 10C3 12 -3 12 -7 10Z';
    fine.push('M0 7L0 10', mouth);
    washes.push(wash(PAL.red, 0.75, mouth));
  } else if (mood === 'sniff') {
    fine.push('M0 7L0 10M-4 12q4 -2 8 0', 'M-3 -1q-2 -3 0 -5M3 -1q2 -3 0 -5');
  } else {
    fine.push('M0 7L0 9.5M-5 11Q-2.5 13.5 0 10M0 10Q2.5 13.5 5 11');
  }
  if (spotted) fills.push(...HEAD_SPOTS);
  return { lines: [lHead, lEars], fine, whites, washes, fills, glints };
}

const L_HEAD = { up: 'translate(70 -50)', flat: 'translate(76 -26) scale(0.96)' };

export function leopard({ spots = 'none', head = 'up', mood = 'open', tail = 'curl', headT } = {}) {
  const T = lTails[tail];
  const tailD = limb(T);
  const far = limb(lLegFar);
  const near = limb(lLegNear);
  const fur = (d, o = 0.62) => wash(PAL.ochre, o, d);
  const toes = 'M90 -6l0 -4M94 -5l0 -4M82 -12l0 -4M86 -12l0 -4M-6 -1l0 -4M-11 -1l0 -4';
  const back = { lines: [tailD, far], washes: [fur(closed(tailD)), fur(closed(far), 0.55)] };
  const body = { lines: [lBody, lHaunch, lHindPaw], fine: [], washes: [fur(lBody), fur(lHindPawFill)], whites: [] };
  const front = { lines: [near], fine: [toes], washes: [fur(closed(near))] };
  const fills = [];
  if (spots !== 'none') {
    const list = spots === 'all' ? BODY_SPOTS : BODY_SPOTS.filter(([x]) => x <= 12);
    for (const [x, y, s, t] of list) fills.push(rosette(x, y, s, t));
    // the tail: rosettes along it, then rings and a dark tip
    for (let i = 0; i < T.length - 1; i++) {
      const [ax, ay] = T[i];
      const [bx, by] = T[i + 1];
      fills.push(i < 2 ? rosette((ax + bx) / 2, (ay + by) / 2, 0.7, i * 50) : dot((ax + bx) / 2, (ay + by) / 2, 2.6));
    }
    const [tx, ty] = T[T.length - 1];
    fills.push(dot(tx, ty, 3.6));
  }
  const parts = [back, body, { fills }, front];
  const h = place(leopardHead({ mood, spotted: spots === 'all' }), headT ?? L_HEAD[head]);
  return merge(...parts, h);
}

// ---------------------------------------------------------------------------------------------
// The Giraffe (hooves at y = 0, facing right), about 250 tall: a long neck, two knobbly horns, a
// tufted tail. coat: 'plain' (sandy-yellow) | 'blotchy' (big brown patches, like leaf shadows).
// step: 0 standing, 1 walking. neck: the head's turn in degrees (negative looks up).
const gBody = 'M-48 -150C-30 -164 28 -166 44 -154C56 -146 56 -124 44 -118C20 -110 -26 -110 -44 -118C-56 -124 -58 -142 -48 -150Z';
const gNeckPts = [[34, -154, 28], [44, -180, 19], [56, -208, 14], [64, -228, 12]];
const gTail = 'M-50 -146C-60 -132 -62 -116 -60 -100';
const gTuft = 'M-60 -100C-66 -94 -64 -86 -59 -84C-55 -88 -54 -95 -60 -100Z';
const gHead = 'M-14 -10C-8 -16 6 -14 16 -7C26 0 32 4 30 10C28 15 18 14 8 12C-4 10 -14 6 -16 0C-17 -4 -16 -8 -14 -10Z';
const gHorns = 'M-6 -12L-5 -24M-12 -9L-15 -21';
const gEar = 'M-14 -6C-21 -12 -28 -10 -30 -6C-26 -2 -20 -2 -15 -2';
const gPatch = (x, y, s) =>
  `M${f(x)} ${f(y)}C${f(x + 6 * s)} ${f(y - 5 * s)} ${f(x + 13 * s)} ${f(y - 2 * s)} ${f(x + 12 * s)} ${f(y + 5 * s)}C${f(x + 11 * s)} ${f(y + 11 * s)} ${f(x + 3 * s)} ${f(y + 12 * s)} ${f(x - 1 * s)} ${f(y + 7 * s)}C${f(x - 3 * s)} ${f(y + 4 * s)} ${f(x - 2 * s)} ${f(y + 1 * s)} ${f(x)} ${f(y)}Z`;
const G_PATCHES = [
  [-40, -150, 1.4], [-18, -156, 1.5], [6, -156, 1.4], [26, -152, 1.3], [-34, -132, 1.3], [-10, -136, 1.4], [14, -134, 1.3], [36, -134, 1.1],
  [-22, -122, 0.9], [2, -122, 0.9], [32, -168, 1.1], [40, -190, 0.9], [50, -210, 0.7], [-52, -140, 0.8],
];

export function giraffe({ coat = 'plain', step = 0, neck = 0, mood = 'open' } = {}) {
  const lean = step ? [8, -6, -6, 8] : [-3, 2, -2, 3];
  const legAt = (x, l) => limb([[x, -122, 12], [x + l * 0.5, -62, 8.5], [x + l, -2, 8]]);
  const legs = [-38, -24, 26, 38].map((x, i) => legAt(x, lean[i]));
  const hooves = [-38, -24, 26, 38].map((x, i) => `M${f(x + lean[i] - 6)} 0l11 0`).join('');
  const neckD = limb(gNeckPts);
  const coatC = PAL.ochre;
  const back = { lines: [legs[0], legs[2]], washes: [wash(coatC, 0.5, closed(legs[0]) + closed(legs[2]))], fine: [] };
  const body = {
    lines: [gBody, neckD, gTail, gTuft],
    fine: [hatch(20, -158, 57, -228, 9, 8, -158, 3, 0.3)],
    washes: [wash(coatC, 0.62, gBody), wash(coatC, 0.62, closed(neckD)), wash(PAL.terracotta, 0.7, gTuft), wash(PAL.terracotta, 0.6, 'M20 -158L35 -184L50 -211L58 -230L63 -228L55 -208L40 -180L28 -156Z')],
  };
  const front = { lines: [legs[1], legs[3]], fine: [hooves], washes: [wash(coatC, 0.62, closed(legs[1]) + closed(legs[3]))] };
  if (coat === 'blotchy') {
    const p = G_PATCHES.map(([x, y, s]) => gPatch(x, y, s)).join('');
    const legP = [-24, 38].map((x, i) => gPatch(x + [-1, 1][i] - 4, -100, 0.6) + gPatch(x + [-1, 1][i] - 3, -70, 0.5)).join('');
    body.washes.push(wash(PAL.terracotta, 0.75, p), wash(PAL.grey, 0.5, p));
    front.washes.push(wash(PAL.terracotta, 0.7, legP), wash(PAL.grey, 0.45, legP));
  }
  const eyeFills = mood === 'shut' ? [] : [dot(4, -4, 2.3)];
  const head = {
    lines: [gHead, gHorns, gEar],
    fine: ['M18 10Q24 13 28 8', 'M25 2l3 -1', ...(mood === 'shut' ? ['M1 -4q3 3 6 0'] : [])],
    washes: [wash(coatC, 0.62, `${gHead}${gEar}Z`), ...(coat === 'blotchy' ? [wash(PAL.terracotta, 0.7, gPatch(-8, -6, 0.6))] : [])],
    fills: [...eyeFills, dot(-5, -24, 3), dot(-15, -21, 3)],
    glints: mood === 'shut' ? [] : [dot(3.3, -4.7, 0.7)],
  };
  return merge(back, body, front, place(head, `translate(68 -236) rotate(${neck})`));
}

// ---------------------------------------------------------------------------------------------
// The Zebra (hooves at y = 0, facing right), about 140 tall: a little horse with a short upright mane.
// coat: 'plain' (sandy-yellow) | 'striped' (long black stripes, like the shadows of branches).
// step: 0 standing, 1 walking. headTurn: degrees about the neck's base (positive = nose down).
const zBody = 'M-46 -84C-34 -94 20 -94 34 -88C46 -82 48 -62 40 -54C20 -46 -24 -46 -40 -54C-50 -60 -54 -76 -46 -84Z';
const zNeck = 'M22 -88C30 -106 40 -120 50 -128L66 -114C58 -100 52 -84 42 -62';
const zNeckFill = 'M22 -88C30 -106 40 -120 50 -128L66 -114C58 -100 52 -84 42 -62Z';
const zHead = 'M46 -128C54 -136 66 -130 72 -120L88 -102C94 -96 90 -86 82 -86C76 -86 72 -90 66 -94L50 -108C44 -114 42 -122 46 -128Z';
const zEars = 'M50 -129L47 -144L57 -132M57 -131L60 -145L64 -128';
const zTail = 'M-48 -80C-56 -68 -58 -54 -56 -40';
const zTuft = 'M-56 -40C-62 -34 -60 -24 -55 -22C-51 -26 -50 -34 -56 -40Z';
const zMuzzle = 'M80 -101C86 -102 92 -98 91 -93C90 -88 86 -86 82 -86C78 -86 75 -89 74 -92Z';
// stripes: short wedges inside the body, neck, legs and head
const wedge = (x, y1, y2, w, bend = 4) => `M${f(x)} ${f(y1)}Q${f(x + bend)} ${f((y1 + y2) / 2)} ${f(x + 1)} ${f(y2)}L${f(x + w)} ${f(y2 - 1)}Q${f(x + w + bend)} ${f((y1 + y2) / 2)} ${f(x + w)} ${f(y1)}Z`;
const Z_STRIPES = [
  wedge(-40, -82, -58, 5, 3), wedge(-28, -88, -52, 6), wedge(-14, -90, -50, 6), wedge(0, -90, -50, 6), wedge(14, -90, -51, 6), wedge(27, -88, -54, 5.5, -3),
  // neck: slanted bands
  'M28 -96L46 -84L48 -78L30 -90Z', 'M34 -108L54 -98L55 -92L36 -102Z', 'M40 -118L59 -110L60 -104L43 -112Z',
  // head
  'M54 -122L62 -128L64 -124L57 -118Z', 'M60 -114L70 -120L72 -116L63 -110Z',
];
export function zebra({ coat = 'plain', step = 0, headTurn = 0, mood = 'open' } = {}) {
  const lean = step ? [8, -6, -6, 8] : [-2, 2, -2, 2];
  const xs = [-36, -24, 24, 34];
  const legs = xs.map((x, i) => limb([[x, -56, 10], [x + lean[i] * 0.5, -28, 7.5], [x + lean[i], -2, 7]]));
  const hooves = xs.map((x, i) => `M${f(x + lean[i] - 5)} 0l10 0`).join('');
  const base = coat === 'striped' ? 0.28 : 0.62;
  const C = PAL.ochre;
  const back = { lines: [legs[0], legs[2]], washes: [wash(C, base * 0.85, closed(legs[0]) + closed(legs[2]))] };
  const body = {
    lines: [zBody, zTail, zTuft],
    washes: [wash(C, base, zBody), wash(PAL.terracotta, 0.6, zTuft)],
  };
  const front = { lines: [legs[1], legs[3]], fine: [hooves], washes: [wash(C, base, closed(legs[1]) + closed(legs[3]))] };
  const eye = [62, -116];
  const head = {
    lines: [zNeck, zHead, zEars],
    fine: [
      hatch(24, -94, 50, -132, 8, 7, -140, 5, 0.3),
      'M83 -90q4 1 7 -2',
      ...(mood === 'shut' ? [`M${eye[0] - 3} ${eye[1]}q3 3 6 0`] : [`M${eye[0] - 4} ${eye[1] - 6}l8 -1`]),
    ],
    washes: [wash(C, base, zNeckFill + zHead + closed(zEars)), wash(PAL.terracotta, 0.55, 'M22 -92L48 -132L54 -128L28 -88Z')],
    fills: mood === 'shut' ? [dot(86, -94, 1.2)] : [dot(...eye, 2.3), dot(86, -94, 1.2)],
    glints: mood === 'shut' ? [] : [dot(eye[0] - 0.7, eye[1] - 0.7, 0.7)],
  };
  if (coat === 'striped') {
    body.washes.push(wash(PAL.ink, 0.72, Z_STRIPES.slice(0, 6).join('')));
    head.washes.push(wash(PAL.ink, 0.72, Z_STRIPES.slice(6).join('')), wash(PAL.ink, 0.6, 'M24 -92L48 -132L54 -128L28 -88Z'), wash(PAL.slate, 0.5, zMuzzle));
    const legBands = xs
      .map((x, i) => [-44, -34, -24, -14].map((y) => { const k = (y + 56) / 54; const cx = x + lean[i] * k; return `M${f(cx - 4)} ${y}L${f(cx + 4)} ${y - 2}L${f(cx + 4)} ${y + 2}L${f(cx - 4)} ${y + 4}Z`; }).join(''))
      .join('');
    front.washes.push(wash(PAL.ink, 0.6, legBands));
  }
  const placed = headTurn ? place(head, `rotate(${headTurn} 34 -76)`) : head;
  return merge(back, body, placed, front);
}

// ---------------------------------------------------------------------------------------------
// The Man, the Leopard's friend (feet at y = 0, turned to the right), about 185 tall: warm brown skin,
// short curly black hair, a kind smile, a plain sky-blue tunic tied with a rope belt, bare feet.
// arms: two limb centrelines from the shoulders (-15, -130) and (15, -130); a round hand at each end.
//   upper: a height (say -90): draws him only above it, open at the bottom, for kneeling behind something.
//   inky: true dips the near hand's fingertips in dark berry juice.
const SKIN = (d, o = 1) => [wash(PAL.terracotta, 0.62 * o, d), wash(PAL.grey, 0.45 * o, d)];
const mFace = 'M-13 -2C-14 -12 -7 -17 1 -17C9 -17 14 -11 14 -3C14 1 16 3 16 6C15 7 13 7 13 8C12 13 8 16 1 16C-6 16 -12 10 -13 -2Z';
const mHair = 'M-14 -2C-17 -13 -9 -21 2 -20C10 -20 16 -15 14 -8C10 -11 4 -12 0 -10C-3 -6 -6 -2 -10 3C-13 2 -14 0 -14 -2Z';
const mCurls = 'M-8 -15q2 -2 3 0M-1 -18q2 -2 3 0M6 -17q2 -2 3 0M-12 -9q2 -2 3 0M-11 -3q2 -2 3 0M10 -13q2 -1 2 1';
export function manHead() {
  return {
    lines: [mFace, mHair],
    fine: [mCurls, 'M2 -7.5q3 -2 6.5 0', 'M-7 -1c-3 -1 -4 4 0 4', 'M4 8q4 3 8 -0.5'],
    washes: [...SKIN(mFace), wash(PAL.ink, 0.7, mHair), wash(PAL.rose, 0.45, dot(5, 4, 2.6))],
    fills: [dot(6, -3, 1.8)],
    glints: [dot(5.4, -3.6, 0.5)],
  };
}
export const M_ARMS = {
  down: [
    [[-15, -130, 10], [-20, -104, 9], [-21, -80, 8.5]],
    [[15, -130, 10], [20, -104, 9], [21, -80, 8.5]],
  ],
  // the near hand flat over his eyes, shading them as he peers; the other arm down
  peer: [
    [[-15, -130, 10], [-20, -104, 9], [-21, -80, 8.5]],
    [[15, -130, 10], [36, -142, 9], [19, -164, 8.5]],
  ],
  // reaching forward and down to dab the Leopard's back; the other hand holds the bowl of berry juice
  dab: [
    [[-15, -130, 10], [-4, -110, 9], [8, -114, 8.5]],
    [[15, -130, 10], [36, -112, 9], [54, -94, 8.5]],
  ],
};
const mTunic = 'M-15 -138C-6 -142 8 -142 16 -138C22 -120 24 -90 26 -62C10 -58 -10 -58 -24 -62C-22 -90 -20 -120 -15 -138Z';
const mBelt = 'M-21 -98C-6 -94 10 -94 23 -98';
function manArm(pts, inky, visor) {
  const d = limb(pts);
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const [ux, uy] = [(x - px) / l, (y - py) / l];
  const h = visor ? oval(x + 3, y, 8, 3.6) : dot(x, y, 5.2);
  const out = { lines: [d], fine: [h], washes: [...SKIN(`${d}Z`), ...SKIN(h)], fills: [] };
  if (inky) {
    // five dark fingertips, close together at the front of the hand
    const tips = [-4, -2, 0, 2, 4].map((k) => dot(x + ux * 5.6 - uy * k * 1.05, y + uy * 5.6 + ux * k * 1.05, 1.3)).join('');
    out.washes.push(wash(PAL.slate, 0.9, tips), wash(PAL.red, 0.6, tips));
  }
  return out;
}
/** A little wooden bowl of dark berry juice, its rim centred on (0, 0). */
export function bowl() {
  const b = 'M-12 0C-12 9 -6 13 0 13C6 13 12 9 12 0Z';
  const juice = oval(0, 0, 12, 3);
  return {
    lines: [b, juice],
    fine: ['M-6 7q6 3 12 0'],
    washes: [wash(PAL.terracotta, 0.6, b), wash(PAL.ochre, 0.4, b), wash(PAL.slate, 0.9, juice), wash(PAL.red, 0.6, juice)],
    fills: [dot(-4, -5, 2.2), dot(2, -6, 2.2), dot(-1, -9, 2)],
  };
}
export function man({ arms = M_ARMS.down, upper = 0, inky = false, holdBowl = false, visor = false } = {}) {
  const tunic = upper ? `M-15 -138C-6 -142 8 -142 16 -138C20 -124 22 -108 23 ${upper}L-21 ${upper}C-20 -110 -18 -124 -15 -138Z` : mTunic;
  const tunicLine = upper ? `M-21 ${upper}C-20 -110 -18 -124 -15 -138C-6 -142 8 -142 16 -138C20 -124 22 -108 23 ${upper}` : mTunic;
  const body = {
    lines: [tunicLine],
    fine: [mBelt, 'M-6 -138C-2 -132 4 -132 8 -138', ...(upper ? [] : ['M2 -92l-3 10M6 -93l2 9'])],
    washes: [wash(PAL.sky, 0.65, tunic), wash(PAL.ochre, 0.85, 'M-21 -98C-6 -94 10 -94 23 -98L23 -94C10 -90 -6 -90 -21 -94Z')],
  };
  const parts = [];
  if (!upper) {
    const legs = [
      [[-9, -62, 11], [-10, -34, 9.5], [-10, -6, 8.5]],
      [[9, -62, 11], [10, -34, 9.5], [10, -6, 8.5]],
    ].map((pts) => limb(pts));
    const feet = 'M-16 -6C-18 0 -10 1 -3 0C-1 -2 -3 -6 -6 -7M4 -6C2 0 12 1 18 0C20 -2 17 -6 14 -7';
    parts.push({ lines: [...legs, feet], washes: [...SKIN(legs.map(closed).join('')), ...SKIN(feet)] });
  }
  const neck = 'M-5 -136L-4 -146L6 -146L6 -136Z';
  parts.push({ washes: SKIN(neck), fine: ['M-4 -146L-5 -137M6 -146L6 -137'] });
  const [farArm, nearArm] = arms;
  const head = place(manHead(), 'translate(1 -158) scale(1.15)');
  const extra = [];
  if (holdBowl) {
    const [bx, by] = farArm[farArm.length - 1];
    extra.push(place(bowl(), `translate(${bx + 2} ${by - 2})`));
  }
  return merge(manArm(farArm), ...parts, body, head, ...extra, manArm(nearArm, inky, visor));
}

// ---------------------------------------------------------------------------------------------
// The forest: a tree trunk from y1 (top) to y2 (ground) around x, w wide. gaps: [[top, bottom]]
// stretches left out, where something stands in front of it.
export function trunk(x, w, y1, y2, { gaps = [], lean = 0, c = PAL.slate, o = 0.55 } = {}) {
  const runs = [];
  let top = y1;
  for (const [a, b] of [...gaps].sort((p, q) => p[0] - q[0])) {
    if (a > top) runs.push([top, a]);
    top = Math.max(top, b);
  }
  if (top < y2) runs.push([top, y2]);
  const xAt = (y) => x + lean * ((y2 - y) / (y2 - y1));
  const lines = [];
  const washes = [];
  for (const [a, b] of runs) {
    const m = (a + b) / 2;
    lines.push(`M${f(xAt(a) - w / 2)} ${f(a)}Q${f(xAt(m) - w / 2 - 2)} ${f(m)} ${f(xAt(b) - w / 2)} ${f(b)}M${f(xAt(a) + w / 2)} ${f(a)}Q${f(xAt(m) + w / 2 + 2)} ${f(m)} ${f(xAt(b) + w / 2)} ${f(b)}`);
    washes.push(wash(c, o, `M${f(xAt(a) - w / 2)} ${f(a)}L${f(xAt(b) - w / 2)} ${f(b)}L${f(xAt(b) + w / 2)} ${f(b)}L${f(xAt(a) + w / 2)} ${f(a)}Z`));
  }
  return { lines, washes };
}
