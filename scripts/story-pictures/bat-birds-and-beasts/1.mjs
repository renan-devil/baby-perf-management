import { PAL, hatch, transformPath, tufts } from '../lib.mjs';

// The Bat, the Birds and the Beasts, 1 (cover): a little Bat hangs upside down from a branch, between
// the big Eagle on one side and the big Bear on the other, who both reach out to him: "Come with us!"
// The three characters are drawn here once and exported, so picture 2 places the same shapes with
// transforms. The Eagle faces right and the Bear faces left, both with their feet at y = 0.

const f = (n) => Math.round(n * 10) / 10;

/** A round or oval dot (eye, pupil, glint) as path data. */
export const dot = (x, y, r, ry = r) => `M${f(x - r)} ${f(y)}a${r} ${ry} 0 1 0 ${f(2 * r)} 0a${r} ${ry} 0 1 0 ${f(-2 * r)} 0Z`;

/** A smooth limb (arm, leg) along a centreline of [x, y, width] points, open at the root. */
export function limb(pts) {
  const n = pts.length;
  const side = (s) =>
    pts.map(([x, y, w], i) => {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(n - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return [x - (s * (b[1] - a[1]) * w) / 2 / l, y + (s * (b[0] - a[0]) * w) / 2 / l];
    });
  const curve = (P) =>
    P.slice(1)
      .map((p2, j) => {
        const p0 = P[Math.max(0, j - 1)];
        const p1 = P[j];
        const p3 = P[Math.min(P.length - 1, j + 2)];
        return `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
      })
      .join('');
  const L = side(1);
  const R = side(-1).reverse();
  const [ex, ey, ew] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const k = (ew * 0.66) / Math.hypot(ex - px, ey - py);
  const cap = `C${f(L[n - 1][0] + (ex - px) * k)} ${f(L[n - 1][1] + (ey - py) * k)} ${f(R[0][0] + (ex - px) * k)} ${f(R[0][1] + (ey - py) * k)} ${f(R[0][0])} ${f(R[0][1])}`;
  return `M${f(L[0][0])} ${f(L[0][1])}${curve(L)}${cap}${curve(R)}`;
}

// A character: { lines: [d], fine: [d], washes: [{c, o, d, rule?}], whites: [d], fills: [d], glints: [d] }.
const tr = (d, t) => (t ? transformPath(d, t) : d);
const KEYS = ['lines', 'fine', 'washes', 'whites', 'fills', 'glints'];

/** Places a character with an SVG transform string (applied to the coordinates themselves). */
export function place(ch, t) {
  return Object.fromEntries(KEYS.map((k) => [k, (ch[k] ?? []).map((v) => (k === 'washes' ? { ...v, d: tr(v.d, t) } : tr(v, t)))]));
}

export const merge = (...chs) => Object.fromEntries(KEYS.map((k) => [k, chs.flatMap((c) => c[k] ?? [])]));

/** Joins placed characters with the scene's own shapes into the drawing that svg() takes. */
export function compose({ title, seed, washes = [], whites = '', lines = [], fine = [], once = '', fills = '', glints = '', parts = [] }) {
  const all = (k) => parts.flatMap((p) => p[k]);
  const pathTags = (list) => list.map((d) => `<path d="${d}"/>`).join('');
  return {
    title,
    seed,
    washes: [...washes, ...all('washes')],
    whites: [whites, ...all('whites')].filter(Boolean).join(''),
    lines: pathTags([...lines, ...all('lines')]),
    fine: pathTags([...fine, ...all('fine')]),
    once,
    fills: fills + pathTags(all('fills')),
    glints: glints + pathTags(all('glints')),
  };
}

// ---------------------------------------------------------------------------------------------
// The little Bat's head (centre 0, 0, upright): a round brown-grey face, two very big pointed ears,
// big shiny eyes, rosy cheeks and a smile with two tiny teeth. mood: 'smile' or 'sad'.
const batFur = [
  { c: PAL.grey, o: 0.85 },
  { c: PAL.terracotta, o: 0.35 },
];
const bhHead = dot(0, 0, 13, 12);
const bhEars = 'M-10 -6C-18 -14 -22 -28 -17 -35C-10 -29 -5 -20 -2 -12M10 -6C18 -14 22 -28 17 -35C10 -29 5 -20 2 -12';
const bhEarFill = 'M-10 -6C-18 -14 -22 -28 -17 -35C-10 -29 -5 -20 -2 -12ZM10 -6C18 -14 22 -28 17 -35C10 -29 5 -20 2 -12Z';
const bhInner = 'M-11 -11C-15 -17 -17 -24 -16 -29C-12 -25 -9 -19 -7 -14ZM11 -11C15 -17 17 -24 16 -29C12 -25 9 -19 7 -14Z';

export function batHead({ mood = 'smile' } = {}, t) {
  const sad = mood === 'sad';
  const eyes = [dot(-5, -2, 3.8), dot(5, -2, 3.8)];
  const look = sad ? [0.4, 1.2] : [0.6, 0.4];
  return place(
    {
      lines: [bhEars, bhHead],
      fine: [
        'M-1.6 3.2l1.6 1.4l1.6 -1.4',
        sad ? 'M-4 9q4 -3.4 8 0' : 'M-5.5 6.5q5.5 4.5 11 0',
        ...(sad ? ['M-9 -5.5l5 -2.2M9 -5.5l-5 -2.2'] : ['M-3.4 7.8l0.8 2.2l0.9 -1.8M2 7.8l0.9 1.8l0.8 -2.2']),
      ],
      washes: [
        ...batFur.map((w) => ({ ...w, d: bhHead + bhEarFill })),
        { c: PAL.rose, o: 0.75, d: bhInner },
        { c: PAL.rose, o: 0.6, d: dot(-8.5, 4.5, 2.6, 2) + dot(8.5, 4.5, 2.6, 2) },
      ],
      whites: eyes,
      fills: [dot(-5 + look[0], -2 + look[1], 2.3), dot(5 + look[0], -2 + look[1], 2.3)],
      glints: [dot(-5.6 + look[0], -2.9 + look[1], 0.8), dot(4.4 + look[0], -2.9 + look[1], 0.8)],
    },
    t,
  );
}

// The Bat hanging upside down (his feet hooked over the branch at 0, 0): his wings folded round him
// like a little cloak, his pale tummy showing, his head at the bottom, the right way down.
const hbCloak = 'M-4 8C-10 12 -20 22 -22 36C-23 46 -18 53 -10 55C-4 52 4 52 10 55C18 53 23 46 22 36C20 22 10 12 4 8Z';
const hbFolds = 'M-5 11C-12 22 -13 38 -9 53M5 11C12 22 13 38 9 53M-4 10C-14 20 -19 34 -19 46M4 10C14 20 19 34 19 46';
// the little thumb claws at the wrists, by his head
const hbThumbs = 'M-19 50C-23 52 -24 56 -21 58M19 50C23 52 24 56 21 58';
const hbTummy = 'M-4 14C-8 24 -8 40 -5 51C0 50 4 50 6 50C8 40 7 24 4 14Z';
const hbLegs = 'M-4 1L-5 9M4 1L5 9';
const hbToes = 'M-4 1C-6 -4 -2 -6 -1 -2M4 1C2 -4 6 -6 7 -2';

export function hangingBat() {
  return merge(
    {
      lines: [hbCloak, hbLegs],
      fine: [hbFolds, hbToes, hbThumbs],
      washes: [
        ...batFur.map((w) => ({ ...w, d: hbCloak })),
        { c: PAL.slate, o: 0.35, d: hbCloak },
        { c: PAL.ochre, o: 0.55, d: hbTummy },
      ],
    },
    batHead({ mood: 'smile' }, 'translate(0 62) rotate(172)'),
  );
}

// The Bat flying (centre of his body at 0, 0): both wings spread wide, with scalloped edges and
// finger bones, the same head on top.
const fbBody = dot(0, 5, 8.5, 11.5);
const fbWingL = 'M-6 -2C-16 -12 -32 -20 -50 -16C-52 -10 -51 -3 -48 3C-42 -1 -37 0 -35 6C-29 2 -23 4 -21 11C-16 8 -11 9 -7 12';
const fbWingR = transformPath(fbWingL, 'scale(-1 1)');
const fbBones = 'M-8 -2L-28 -14L-50 -16M-28 -14L-48 3M-28 -14L-35 6M-28 -14L-21 11M8 -2L28 -14L50 -16M28 -14L48 3M28 -14L35 6M28 -14L21 11';
const fbFeet = 'M-3 16l-1 5M3 16l1 5';

export function flyingBat({ mood = 'sad' } = {}) {
  const wings = `${fbWingL}Z${fbWingR}Z`;
  return merge(
    {
      lines: [fbWingL, fbWingR, fbBody, fbFeet],
      fine: [fbBones],
      washes: [
        ...batFur.map((w) => ({ ...w, d: wings + fbBody })),
        { c: PAL.slate, o: 0.45, d: wings },
        { c: PAL.ochre, o: 0.5, d: dot(0, 7, 4.5, 7.5) },
      ],
    },
    batHead({ mood }, 'translate(0 -12)'),
  );
}

// ---------------------------------------------------------------------------------------------
// The Eagle (feet at 0, 0, facing right): a big brown body, a white feathery head with a curved
// yellow beak, yellow legs and claws, and one great wing held out in front of him. mood: 'look'
// (eye open) or 'happy' (eye shut in a smile). wing: a transform that turns the wing about his
// shoulder (EAGLE_SHOULDER).
export const EAGLE_SHOULDER = [0, -92];
const eBody = 'M-4 -112C-28 -112 -44 -88 -44 -62C-44 -36 -30 -18 -6 -16C18 -16 32 -32 32 -58C32 -86 20 -110 -4 -112Z';
const eTail = 'M-34 -34L-60 -6L-50 -9L-52 2L-40 -10L-36 0L-26 -20';
const eHead =
  'M-16 -110C-22 -128 -10 -148 10 -148C26 -148 36 -134 31 -118L27 -107L21 -112L16 -103L10 -110L4 -101L-2 -109L-8 -101L-12 -110Z';
const eBeak = 'M28 -134C40 -137 48 -129 48 -118C48 -111 43 -109 41 -114C39 -118 35 -121 29 -121';
const eBeakFill = `${eBeak}C27 -125 27 -130 28 -134Z`;
const eMouth = 'M30 -124C34 -123 38 -121 41 -116';
const eHeadMarks = 'M-6 -132c4 -2 8 -2 12 0M-10 -120c3 -2 6 -2 9 0';
const eLegs = [limb([[-14, -22, 7], [-14, -10, 6], [-14, -3, 6]]), limb([[8, -22, 7], [8, -10, 6], [8, -3, 6]])];
const eClaws = 'M-25 0C-21 -4 -17 -5 -14 -3C-10 -5 -6 -4 -3 0M-14 -3L-15 1M-3 0L-6 -6M-3 3l2 -2M-25 3l-2 -2M-3 0C1 -4 5 -5 8 -3C12 -5 16 -4 19 0M8 -3L7 1M19 0L16 -6M19 3l2 -2';
const eBodyMarks = 'M-30 -76c4 3 8 3 12 0M-34 -58c4 3 8 3 12 0M-20 -44c4 3 8 3 12 0M8 -48c4 3 8 3 12 0';
// the wing held out, its long tip feathers spread like fingers
const eWing =
  'M-8 -98C12 -106 38 -110 58 -110C64 -119 73 -121 75 -115L72 -108C79 -115 88 -115 88 -109L81 -102C88 -105 96 -103 95 -97L83 -94C89 -92 93 -87 89 -83L77 -86C58 -80 32 -74 8 -70C-8 -68 -16 -82 -8 -98Z';
const eWingMarks = 'M10 -96C30 -100 46 -101 60 -100M12 -84C30 -88 46 -90 62 -91M20 -76l4 -6M34 -79l4 -6M48 -82l4 -6';
/** Where the tip of the held-out wing is (before turning). */
export const EAGLE_TIP = [92, -94];

export function eagle({ mood = 'look', wing = '' } = {}) {
  // the wing hangs a little below his head (6 lower than drawn), then turns by `wing`
  const w = (d) => transformPath(d, `${wing} translate(0 6)`);
  const brown = (d, dark = 0) => [
    { c: PAL.terracotta, o: 0.6, d },
    { c: PAL.slate, o: 0.45 + dark, d },
    ...(dark ? [{ c: PAL.ink, o: 0.18, d }] : []),
  ];
  const eye = [16, -133];
  const happy = mood === 'happy';
  return {
    lines: [eTail, eBody, ...eLegs, w(eWing), eHead, eBeak],
    fine: [
      eClaws,
      eBodyMarks,
      eHeadMarks,
      eMouth,
      w(eWingMarks),
      happy ? 'M11 -132q5 -5 10 0' : dot(...eye, 4.2),
      'M9 -141q7 -5 14 -1',
    ],
    washes: [
      ...brown(`${eTail}Z`, 0.15),
      ...brown(eBody),
      { c: PAL.ochre, o: 0.85, d: eLegs.join('Z') + 'Z' },
      { c: PAL.grey, o: 0.25, d: eHead },
      { c: PAL.ochre, o: 0.9, d: eBeakFill },
      ...brown(w(eWing)),
    ],
    whites: [eHead, ...(happy ? [] : [dot(...eye, 4.2)])],
    fills: happy ? [] : [dot(eye[0] + 1, eye[1] + 0.4, 2.4)],
    glints: happy ? [] : [dot(eye[0] + 0.3, eye[1] - 0.6, 0.8)],
  };
}

// ---------------------------------------------------------------------------------------------
// The Bear (feet at 0, 0, standing up tall and seen from the front, turned a little to the left):
// big, round and brown, with small round ears, a pale snout and tummy, and one arm held out to the
// left. mood: 'look' or 'happy'. arm: a transform that turns the held-out arm about his shoulder.
export const BEAR_SHOULDER = [-38, -106];
const brHead = dot(-4, -150, 31, 28);
const brEars = [dot(-29, -172, 10.5), dot(20, -174, 10.5)];
const brEarsIn = [dot(-29, -172, 5.5), dot(20, -174, 5.5)];
const brSnout = dot(-10, -139, 14, 10.5);
const brNose = dot(-12, -145, 5.5, 3.8);
const brBody = 'M-26 -126C-52 -116 -60 -76 -56 -48C-52 -26 -36 -16 0 -16C36 -16 52 -26 56 -48C60 -76 52 -116 26 -126';
const brTummy = dot(-3, -66, 28, 34);
const brLegs = [limb([[-26, -32, 30], [-28, -16, 28], [-29, -4, 27]]), limb([[24, -32, 30], [26, -16, 28], [27, -4, 27]])];
const brToes = 'M-38 -2l0 -5M-30 -1l0 -5M-22 -2l0 -5M18 -2l0 -5M26 -1l0 -5M34 -2l0 -5';
const brArmOut = limb([[-36, -108, 25], [-62, -114, 22], [-86, -122, 20], [-100, -126, 20]]);
const brPaw = dot(-102, -126, 6, 7.5);
const brClaws = 'M-112 -132l-4 -2M-113 -126l-5 0M-112 -120l-4 2';
const brArmIn = limb([[38, -106, 25], [50, -84, 22], [42, -66, 20], [26, -62, 20]]);
const brFur = 'M-50 -88l-4 -2M-52 -66l-4 0M46 -40l4 -1M-44 -150l-4 -2M34 -148l4 -2M-6 -178l0 -4';
/** Where the held-out paw is (before turning). */
export const BEAR_PAW = [-104, -126];

export function bear({ mood = 'look', arm = '' } = {}) {
  const a = (d) => (arm ? transformPath(d, arm) : d);
  const furFill = `${brBody}Z${brLegs.join('Z')}Z${brArmIn}Z${brHead}${brEars.join('')}`;
  const eyes = [
    [-20, -157],
    [4, -158],
  ];
  const happy = mood === 'happy';
  const brown = (d) => [
    { c: PAL.terracotta, o: 0.78, d },
    { c: PAL.slate, o: 0.32, d },
  ];
  return {
    lines: [...brEars, brBody, ...brLegs, a(brArmOut), brArmIn, brHead, brSnout],
    fine: [
      ...brEarsIn,
      brToes,
      brFur,
      a(brClaws),
      a(brPaw),
      'M-12 -141L-12 -135M-20 -134q8 6 16 0',
      ...(happy ? eyes.map(([x, y]) => `M${x - 4.5} ${y + 1}q4.5 -5 9 0`) : []),
    ],
    washes: [
      ...brown(furFill),
      ...brown(a(`${brArmOut}Z`)),
      { c: PAL.ochre, o: 0.45, d: brTummy },
      { c: PAL.ochre, o: 0.65, d: brSnout },
      { c: PAL.ochre, o: 0.7, d: a(brPaw) },
      { c: PAL.rose, o: 0.7, d: brEarsIn.join('') },
    ],
    whites: [],
    fills: [brNose, ...(happy ? [] : eyes.map(([x, y]) => dot(x, y, 2.8)))],
    glints: [dot(-14, -146.5, 1.1), ...(happy ? [] : eyes.map(([x, y]) => dot(x - 0.8, y - 1, 0.9)))],
  };
}

// ---------------------------------------------------------------------------------------------
// The scene: a tree on the left whose long branch reaches across the top; the Bat hangs from it in
// the middle, the Eagle stands below on the left and the Bear on the right.
const ET = 'translate(72 262) scale(1.1)';
const BT = 'translate(342 262) scale(0.96)';
const BATT = 'translate(204 52) scale(1.45)';

const trunk = 'M8 262C14 210 10 150 16 96M36 262C30 210 34 150 32 104M8 262C16 266 30 266 36 262';
const crown =
  'M6 96C-6 80 4 56 22 54C26 32 54 24 70 38C88 32 104 48 98 66C110 80 98 100 80 98C68 108 46 106 36 100C22 108 10 106 6 96Z';
const branch = 'M60 84C100 72 150 56 204 51C236 48 258 46 280 40';
const branchUnder = 'M70 94C110 82 160 62 204 57C228 55 252 52 274 46';
const branchFill = 'M60 84C100 72 150 56 204 51C236 48 258 46 280 40L274 46C252 52 228 55 204 57C160 62 110 82 70 94Z';
const leaves = 'M278 40C282 30 294 28 300 32C296 40 286 44 278 40ZM264 46C264 36 274 30 282 32C280 40 272 46 264 46Z';
const ground = 'M0 262C60 259 140 264 220 261C290 259 350 263 400 260';
// little "come here!" wiggles by the wing tip and the paw
const callMarks = 'M180 140c4 -3 8 -3 10 1M184 150c4 -2 7 -1 9 2M218 120c-3 -4 -7 -5 -10 -2M216 110c-3 -3 -6 -3 -9 -1';

export default compose({
  title: 'The Bat, the Birds and the Beasts',
  seed: 4401,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 262C60 259 140 264 220 261C290 259 350 263 400 260L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.55, d: 'M10 262C16 210 12 150 18 96L32 104C32 150 28 210 34 262Z' },
    { c: PAL.ochre, o: 0.6, d: branchFill },
    { c: PAL.terracotta, o: 0.25, d: branchFill },
    { c: PAL.green, o: 0.7, d: crown },
    { c: PAL.green, o: 0.75, d: leaves },
  ],
  lines: [trunk, crown, branch, branchUnder, ground],
  fine: [
    leaves,
    'M18 200c3 6 3 12 0 18M24 150c-3 6 -3 12 0 16M22 70c6 -6 14 -6 18 0M54 52c6 -6 14 -6 18 0',
    'M120 72c6 -1 10 -4 14 -8M238 50c4 0 8 -2 12 -4',
    callMarks,
    hatch(30, 284, 380, 286, 10, 6, 160, 6),
    tufts([[48, 262], [150, 262], [226, 261], [392, 260]], 9, 8),
  ],
  parts: [place(eagle({ wing: `rotate(-7 ${EAGLE_SHOULDER[0]} ${EAGLE_SHOULDER[1]})` }), ET), place(hangingBat(), BATT), place(bear(), BT)],
});
