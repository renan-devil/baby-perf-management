import { PAL } from '../lib.mjs';
import { dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Wolf and the Seven Little Kids: Mother Goat, a little kid, the silly grey wolf, his sack, the
// basket and the scissors, shared by the five pictures. Each is drawn once here and placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. Standing characters have their feet at y = 0; the goats look at us, the wolf looks right.

export { compose, place, merge, at, dot, oval, limb } from '../stone-soup/characters.mjs';

const mirror = (d) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, x, y) => `${-x} ${y}`);

/** A limb with a little dark hoof at its end (goats' arms). */
function hoofArm(pts, c, o) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const r = pts[pts.length - 1][2] * 0.5;
  return { lines: [d], washes: [{ c, o, d: `${d}Z` }], fills: [oval(x, y, r, r * 0.9)] };
}

// ---------------------------------------------------------------- a little kid (about 72 high)
const kHead = 'M-11 -57C-12 -67 -6 -71 0 -71C6 -71 12 -67 11 -57C10 -48 6 -40 0 -39C-6 -40 -10 -48 -11 -57Z';
const kEarL = 'M-10 -62C-16 -65 -21 -64 -23 -60C-19 -57 -14 -57 -10 -58';
const kEars = kEarL + mirror(kEarL);
const kInnerEars = 'M-12 -61C-15 -62 -18 -62 -20 -60C-17 -59 -15 -59 -12 -59Z' + mirror('M-12 -61C-15 -62 -18 -62 -20 -60C-17 -59 -15 -59 -12 -59Z');
const kHornL = 'M-5 -70C-6 -74 -5 -77 -2 -78C-3 -75 -2 -73 -2 -71Z';
const kHorns = kHornL + mirror(kHornL);
const kTuft = 'M-3 -70C-2 -73 0 -74 1 -72M0 -71C1 -74 3 -74 4 -72';
const kBody = 'M-8 -40C-14 -34 -15 -18 -12 -7C-6 -4 6 -4 12 -7C15 -18 14 -34 8 -40';
const kLegs = 'M-6 -6L-6 -2M6 -6L6 -2';
const kHooves = 'M-10 0L-3 0L-4 -3L-9 -3ZM10 0L3 0L4 -3L9 -3Z';
const kTail = 'M-12 -12C-17 -14 -18 -9 -14 -8';
export const K_HEAD = [0, -55];
export const K_ARMS = {
  down: [[[-8, -36, 6], [-12, -28, 5.5], [-14, -20, 5]], [[8, -36, 6], [12, -28, 5.5], [14, -20, 5]]],
  wave: [[[-8, -36, 6], [-12, -28, 5.5], [-14, -20, 5]], [[8, -36, 6], [15, -43, 5.5], [19, -52, 5], [20, -59, 5]]],
  up: [[[-8, -36, 6], [-16, -44, 5.5], [-21, -56, 5], [-23, -68, 5]], [[8, -36, 6], [16, -44, 5.5], [21, -56, 5], [23, -68, 5]]],
  shh: [[[-8, -36, 6], [-12, -28, 5.5], [-14, -20, 5]], [[8, -36, 6], [14, -40, 5.5], [9, -46, 5], [3, -46, 5]]],
  hold: [[[-8, -36, 6], [-14, -36, 5.5], [-20, -40, 5]], [[8, -36, 6], [14, -36, 5.5], [20, -40, 5]]],
};

/** A little white kid. mouth: 'smile' | 'open'; body: false draws just the head (peeping). */
export function kid({ arms = K_ARMS.down, mouth = 'smile', body = true, look = 0, pop = false } = {}) {
  const head = {
    whites: pop ? [`${kHead}${kEars}`] : [],
    lines: [kHead, kEars],
    fine: [kHorns, kTuft, mouth === 'smile' ? 'M-3 -45Q0 -42 3 -45' : '', 'M-2 -49l0.5 0.6M2 -49l-0.5 0.6'].filter(Boolean),
    washes: [
      { c: PAL.grey, o: 0.28, d: `${kHead}${kEars}` },
      { c: PAL.rose, o: 0.6, d: kInnerEars },
      { c: PAL.rose, o: 0.35, d: dot(-7, -50, 2.6) + dot(7, -50, 2.6) },
      { c: PAL.ochre, o: 0.6, d: kHorns },
    ],
    fills: [dot(-4.5 + look, -57, 1.8), dot(4.5 + look, -57, 1.8)],
    glints: [dot(-5 + look, -57.6, 0.5), dot(4 + look, -57.6, 0.5)],
  };
  if (mouth === 'open') {
    const m = oval(0, -45, 3, 3.6);
    head.fine.push(m);
    head.washes.push({ c: PAL.red, o: 0.8, d: m });
  }
  if (!body) return head;
  const [l, r] = arms;
  return merge(
    {
      lines: [kBody, kLegs],
      fine: [kTail],
      washes: [{ c: PAL.grey, o: 0.28, d: `${kBody}C4 -42 -4 -42 -8 -40Z` }],
      fills: [kHooves],
      whites: pop ? [`${kBody}C4 -42 -4 -42 -8 -40Z`, `${limb(l)}Z`, `${limb(r)}Z`] : [],
    },
    hoofArm(l, PAL.grey, 0.3),
    hoofArm(r, PAL.grey, 0.3),
    head,
  );
}

// ---------------------------------------------------------------- Mother Goat (about 170 high)
const mHead = 'M-15 -140C-16 -153 -8 -158 0 -158C8 -158 16 -153 15 -140C14 -126 8 -113 0 -111C-8 -113 -14 -126 -15 -140Z';
const mEarL = 'M-14 -146C-22 -150 -30 -148 -33 -143C-27 -139 -20 -140 -14 -141';
const mEars = mEarL + mirror(mEarL);
const mInner = 'M-16 -145C-21 -146 -26 -146 -29 -144C-25 -142 -21 -142 -16 -143Z';
const mInnerEars = mInner + mirror(mInner);
const mHornL = 'M-7 -156C-10 -165 -16 -171 -23 -171C-19 -167 -15 -161 -12 -154Z';
const mHorns = mHornL + mirror(mHornL);
const mBeard = 'M-3 -112L0 -104L3 -112';
const mFace = 'M-4 -120Q0 -116 4 -120M-3 -125l1 1M3 -125l-1 1M-9 -143Q-6 -146 -3 -143M3 -143Q6 -146 9 -143';
const mDress = 'M-11 -110C-24 -102 -28 -64 -32 -12C-12 -7 12 -7 32 -12C28 -64 24 -102 11 -110';
const mApron = 'M-15 -76C-17 -54 -19 -32 -21 -13C-8 -10 8 -10 21 -13C19 -32 17 -54 15 -76C5 -73 -5 -73 -15 -76Z';
const mApronMarks = 'M-15 -76L-20 -70M-15 -76L-22 -79M-6 -46C-3 -44 3 -44 6 -46';
const mLegs = 'M-10 -9L-10 -4M10 -9L10 -4';
const mHooves = 'M-15 0L-6 0L-7 -4L-14 -4ZM15 0L6 0L7 -4L14 -4Z';
const mScarf = 'M-11 -110C-6 -104 6 -104 11 -110L12 -102C6 -96 -6 -96 -12 -102Z';
export const M_ARMS = {
  // waving goodbye with her right arm, the basket hanging from her left
  goodbye: [[[-12, -102, 10], [-22, -88, 9], [-30, -72, 8], [-34, -62, 7]], [[12, -102, 10], [26, -112, 9], [38, -126, 8], [44, -142, 7]]],
  // both hooves out in front, holding the big scissors up
  scissors: [[[-12, -102, 10], [-24, -98, 9], [-34, -94, 8], [-40, -90, 7]], [[12, -102, 10], [20, -90, 9], [24, -78, 8], [24, -70, 7]]],
};
export const M_HANDS = { goodbye: [[-34, -62], [44, -142]], scissors: [[-40, -90], [24, -70]] };

/** Mother Goat in her blue dress and white apron. body: false draws just the head (peeping). */
export function mother({ arms = M_ARMS.goodbye, body = true, look = 0 } = {}) {
  const head = {
    lines: [mHead, mEars],
    fine: [mHorns, mBeard, mFace],
    washes: [
      { c: PAL.grey, o: 0.3, d: `${mHead}${mEars}` },
      { c: PAL.rose, o: 0.6, d: mInnerEars },
      { c: PAL.rose, o: 0.35, d: dot(-9, -124, 3.2) + dot(9, -124, 3.2) },
      { c: PAL.ochre, o: 0.6, d: mHorns },
    ],
    fills: [dot(-6 + look, -136, 2.2), dot(6 + look, -136, 2.2)],
    glints: [dot(-6.6 + look, -136.8, 0.6), dot(5.4 + look, -136.8, 0.6)],
  };
  if (!body) return head;
  const [l, r] = arms;
  return merge(
    {
      lines: [mDress, mLegs],
      fine: [mApron, mApronMarks, mScarf],
      washes: [
        { c: PAL.sky, o: 0.62, d: `${mDress}C5 -113 -5 -113 -11 -110Z` },
        { c: PAL.red, o: 0.7, d: mScarf },
      ],
      whites: [mApron],
      fills: [mHooves],
    },
    hoofArm(l, PAL.sky, 0.62),
    hoofArm(r, PAL.sky, 0.62),
    head,
  );
}

// ---------------------------------------------------------------- the wolf (about 160 high upright)
const wHead = 'M-20 4C-24 -8 -18 -20 -4 -21C6 -22 12 -18 18 -14C27 -11 37 -10 44 -10C50 -9 52 -3 48 1C41 8 25 12 10 14C-3 16 -15 12 -20 4Z';
const wEars = 'M-15 -16L-21 -41L-5 -21ZM-2 -21L3 -45L10 -18Z';
const wInnerEars = 'M-14 -21L-17 -35L-9 -22ZM0 -23L3 -38L6 -20Z';
const wNose = oval(47, -6, 4.6, 3.8);
const wCheek = 'M-20 6l-6 2M-18 10l-5 5M-13 13l-2 6';
const wEyeWhite = oval(7, -9, 6, 6.6);
/** The wolf's head, snout to the right (centre 0,0). eyes: 'open' | 'shut' | 'wide'; mouth: 'grin' | 'snore' | 'oops'. */
export function wolfHead({ eyes = 'open', mouth = 'grin' } = {}) {
  const p = {
    lines: [wHead, wEars],
    fine: [wCheek],
    washes: [
      { c: PAL.slate, o: 0.5, d: `${wHead}${wEars}` },
      { c: PAL.rose, o: 0.6, d: wInnerEars },
      { c: PAL.grey, o: 0.5, d: 'M18 3C28 3 40 3 47 1C42 7 26 11 12 12Z' },
    ],
    whites: [],
    fills: [wNose],
    glints: [dot(45.5, -7.4, 0.9)],
  };
  if (eyes === 'shut') p.fine.push('M1 -9Q7 -4 13 -9', 'M0 -16Q6 -19 12 -16');
  else {
    p.whites.push(wEyeWhite);
    p.fine.push(wEyeWhite, eyes === 'wide' ? 'M0 -19Q7 -24 14 -19' : 'M1 -18Q7 -21 13 -17');
    p.fills.push(eyes === 'wide' ? dot(7, -9, 1.8) : dot(9, -10, 2.4));
  }
  if (mouth === 'grin') {
    p.fine.push('M48 1C40 4 28 4 16 2', 'M16 2Q13 1 12 -2');
    const tongue = 'M30 4C32 10 37 12 39 7C38 5 35 4 30 4Z';
    p.fine.push(tongue);
    p.washes.push({ c: PAL.rose, o: 0.85, d: tongue });
  } else if (mouth === 'snore') {
    const m = oval(36, 5, 6, 4.5);
    p.fine.push(m);
    p.washes.push({ c: PAL.red, o: 0.7, d: m });
  } else {
    const m = oval(38, 5, 4.5, 5);
    p.fine.push(m);
    p.washes.push({ c: PAL.red, o: 0.7, d: m });
  }
  return p;
}

/** The big paw, from the wrist (0,0) pointing right. floury: white with flour, else black. */
const pawD = 'M0 -7C6 -10 16 -10 21 -6C26 -2 25 5 20 8C13 11 4 10 0 7Z';
const pawToes = 'M17 -8C20 -6 22 -4 22 -1M18 8C21 6 23 4 23 1M23 -4l3 -1M24 0l3 0M23 4l3 1';
export function paw({ floury = false } = {}) {
  return floury
    ? { lines: [pawD], fine: [pawToes], washes: [{ c: PAL.ink, o: 0.35, d: 'M0 -1C6 2 14 4 20 7C13 11 4 10 0 7Z' }], whites: [] }
    : { lines: [pawD], fine: [pawToes], washes: [{ c: PAL.ink, o: 0.85, d: pawD }] };
}

/** A wolf's arm along pts ending in a big paw. */
export function wolfArm(pts, { floury = false, size = 1 } = {}) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const a = (Math.atan2(y - py, x - px) * 180) / Math.PI;
  return merge({ lines: [d], washes: [{ c: PAL.slate, o: 0.5, d: `${d}Z` }] }, place(paw({ floury }), `translate(${x} ${y}) rotate(${Math.round(a)}) scale(${size})`));
}

const wTorso = 'M-14 -102C-28 -90 -30 -60 -26 -42C-22 -30 -10 -26 2 -26C14 -26 24 -32 26 -48C28 -70 20 -94 6 -104';
const wBelly = 'M8 -86C-2 -76 -4 -54 2 -42C8 -34 18 -38 21 -48C24 -62 22 -78 15 -88Z';
const wTail = 'M-25 -48C-40 -46 -54 -54 -62 -68C-56 -66 -54 -72 -48 -72C-46 -64 -40 -60 -28 -60';
const wTailTip = 'M-62 -68C-56 -66 -54 -72 -48 -72C-47 -68 -46 -66 -44 -64C-50 -62 -56 -64 -62 -68Z';
const wLegs = limb([[-12, -32, 14], [-13, -18, 12], [-13, -5, 11]]) + limb([[12, -32, 14], [14, -18, 12], [16, -5, 11]]);
const wFeet = 'M-22 0C-24 -6 -10 -8 -5 -4C-2 0 -6 2 -12 2C-18 2 -21 2 -22 0ZM6 0C4 -6 18 -8 24 -4C28 0 24 2 18 2C12 2 7 2 6 0Z';
export const W_HEAD = 'translate(4 -112)';
export const W_ARMS = {
  // reaching forward, paw held out
  reach: [[[-8, -94, 12], [2, -80, 11], [16, -78, 10], [30, -82, 9]], [[10, -96, 12], [26, -92, 11], [40, -90, 10], [52, -88, 9]]],
  flail: [[[-8, -94, 12], [-22, -104, 11], [-30, -118, 10], [-34, -132, 9]], [[10, -96, 12], [24, -106, 11], [34, -118, 10], [42, -128, 9]]],
};

/** The wolf standing on his hind legs. */
export function wolf({ arms = W_ARMS.reach, eyes = 'open', mouth = 'grin', floury = false } = {}) {
  const [l, r] = arms;
  return merge(
    wolfArm(l, { floury }),
    {
      lines: [wTorso, wLegs, wTail],
      fine: ['M-28 -56l-5 3M-27 -66l-5 2'],
      washes: [
        { c: PAL.slate, o: 0.5, d: `${wTorso}C0 -108 -8 -107 -14 -102Z${wLegs}Z${wTail}Z` },
        { c: PAL.ink, o: 0.8, d: wFeet + wTailTip },
      ],
      whites: [wBelly],
    },
    { lines: [wFeet], fine: [wBelly] },
    place(wolfHead({ eyes, mouth }), W_HEAD),
    wolfArm(r, { floury }),
  );
}

/** The wolf asleep on his back, paws in the air, head to the left (origin on the ground below his middle). */
export function wolfAsleep() {
  const torso = 'M-40 -14C-42 -34 -22 -46 4 -46C30 -46 48 -36 50 -18C50 -6 36 0 6 0C-20 0 -38 -4 -40 -14Z';
  const belly = 'M-24 -40C-10 -48 18 -48 34 -38C22 -34 -8 -34 -24 -40Z';
  const legs = [
    [[-14, -42, 12], [-18, -58, 11], [-14, -70, 10]],
    [[2, -45, 12], [4, -62, 11], [10, -72, 10]],
    [[24, -44, 12], [26, -60, 11], [22, -72, 10]],
    [[38, -38, 12], [46, -52, 11], [50, -64, 10]],
  ];
  const tail = 'M48 -14C62 -14 74 -8 82 2C74 4 64 2 56 -4';
  const tailTip = 'M82 2C76 4 72 4 68 1C72 -2 76 -2 82 2Z';
  const parts = legs.map((pts) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const [px, py] = pts[pts.length - 2];
    const a = (Math.atan2(y - py, x - px) * 180) / Math.PI;
    return merge({ lines: [d], washes: [{ c: PAL.slate, o: 0.5, d: `${d}Z` }] }, place(paw(), `translate(${x} ${y}) rotate(${Math.round(a)}) scale(0.7)`));
  });
  return merge(
    ...parts,
    {
      lines: [torso, tail],
      fine: [belly],
      washes: [
        { c: PAL.slate, o: 0.5, d: `${torso}${tail}Z` },
        { c: PAL.ink, o: 0.8, d: tailTip },
      ],
      whites: [belly],
    },
    place(wolfHead({ eyes: 'shut', mouth: 'snore' }), 'translate(-50 -26) rotate(30) scale(-1 1)'),
  );
}

// ---------------------------------------------------------------- the sack, basket and scissors
const sackD = 'M-32 -4C-38 -24 -28 -46 -10 -50C-6 -54 -6 -58 -4 -60L4 -60C6 -58 6 -54 10 -50C28 -46 38 -24 32 -4C22 2 -22 2 -32 -4Z';
const sackTie = 'M-9 -51C-3 -48 3 -48 9 -51M-4 -60L-8 -67M0 -60L0 -68M4 -60L8 -67';
/** The wolf's sack (origin at the bottom), full of wriggling kids or of stones. */
export function sack({ kind = 'kids' } = {}) {
  const p = { lines: [sackD], fine: [sackTie], washes: [{ c: PAL.ochre, o: 0.6, d: sackD }] };
  if (kind === 'kids') p.fine.push('M-22 -30C-18 -38 -10 -38 -8 -30M6 -36C10 -42 18 -40 20 -32M-6 -16C-2 -22 6 -22 8 -16', 'M-40 -30l-6 -2M-40 -20l-7 1M40 -34l6 -3M42 -22l7 0');
  else p.fine.push('M-20 -22C-16 -28 -8 -28 -6 -22M4 -30C10 -34 18 -32 20 -24M-4 -10C0 -14 8 -14 10 -8', 'M-12 -48l2 4M-6 -49l1 4M0 -49l0 4M6 -49l-1 4M12 -48l-2 4');
  return p;
}

const bHandle = 'M-13 12C-13 -4 13 -4 13 12';
const bBody = 'M-17 12L-13 28C-6 31 6 31 13 28L17 12Z';
const bWeave = 'M-15 18L15 18M-14 24L14 24M-8 13L-6 30M0 13L0 31M8 13L6 30';
/** Mother Goat's basket, hung from the top of its handle (0,0). */
export function basket() {
  return { lines: [bHandle, bBody], fine: [bWeave], washes: [{ c: PAL.ochre, o: 0.65, d: bBody }] };
}

/** The big scissors, open, pivot at (0,0), blades to the right. */
export function scissors() {
  const blades = 'M0 0L34 -12L3 4ZM0 0L34 12L3 -4Z';
  const loops = oval(-11, -7, 7, 5) + oval(-11, 7, 7, 5);
  return {
    lines: [blades, loops, 'M0 0L-5 -4M0 0L-5 4'],
    washes: [{ c: PAL.slate, o: 0.45, d: blades }, { c: PAL.red, o: 0.6, d: loops }],
    fills: [dot(0, 0, 1.5)],
  };
}
