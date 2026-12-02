import { PAL, parseTransform, transformPath } from '../lib.mjs';

// The Tale of Jemima Puddle-Duck: the characters shared by the five pictures, drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture.

export const f = (n) => Math.round(n * 10) / 10;

/** A round dot as path data. */
export const dot = (x, y, r) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;

/** An ellipse as path data (no arcs, so it can be squashed by any transform). */
export const oval = (x, y, rx, ry) =>
  `M${f(x - rx)} ${f(y)}C${f(x - rx)} ${f(y - ry * 0.55)} ${f(x - rx * 0.55)} ${f(y - ry)} ${f(x)} ${f(y - ry)}C${f(x + rx * 0.55)} ${f(y - ry)} ${f(x + rx)} ${f(y - ry * 0.55)} ${f(x + rx)} ${f(y)}C${f(x + rx)} ${f(y + ry * 0.55)} ${f(x + rx * 0.55)} ${f(y + ry)} ${f(x)} ${f(y + ry)}C${f(x - rx * 0.55)} ${f(y + ry)} ${f(x - rx)} ${f(y + ry * 0.55)} ${f(x - rx)} ${f(y)}Z`;

/** A smooth limb (arm, leg, tail) along a centreline of [x, y, width] points, open at the root. */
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

// A drawing part: { lines, fine, once, washes: [{c, o, d}], whites, fills, glints }, each a list.
const KEYS = ['lines', 'fine', 'once', 'washes', 'whites', 'fills', 'glints'];
const tr = (d, t) => (t ? transformPath(d, t) : d);

/** Places a part with an SVG transform string (applied to the coordinates themselves). */
export function place(part, t) {
  const out = {};
  for (const k of KEYS) out[k] = (part[k] ?? []).map((v) => (k === 'washes' ? { ...v, d: tr(v.d, t) } : tr(v, t)));
  return out;
}

/** Puts several parts together into one. */
export const merge = (...parts) => {
  const out = Object.fromEntries(KEYS.map((k) => [k, []]));
  for (const p of parts) for (const k of KEYS) out[k].push(...(p[k] ?? []));
  return out;
};

/** Joins placed parts with the scene's own shapes into the drawing that svg() takes. */
export function compose({ title, seed, washes = [], whites = '', lines = [], fine = [], once = '', parts = [] }) {
  const all = (k) => parts.flatMap((p) => p[k] ?? []);
  const tags = (list) => list.filter(Boolean).map((d) => `<path d="${d}"/>`).join('');
  return {
    title,
    seed,
    washes: [...washes, ...all('washes')],
    whites: [whites, ...all('whites')].filter(Boolean).join(''),
    lines: tags([...lines, ...all('lines')]),
    fine: tags([...fine, ...all('fine')]),
    once: once + tags(all('once')),
    fills: tags(all('fills')),
    glints: tags(all('glints')),
  };
}

/** Where the point (x, y) of a part ends up once placed with the transform t. */
export function at(t, x, y) {
  const m = parseTransform(t);
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
}

// ---------------------------------------------------------------------------------------------
// Jemima's head (centre 0,0, facing right): a round white head with a long yellow bill, inside a
// sky-blue poke bonnet tied under her chin with a ribbon bow.
// mood: 'plain', 'happy' (shut, smiling eye), 'proud' (shut eye, bill up), 'puzzled' (raised brow).
const jHead = oval(0, 0, 12, 11);
const jBill = 'M9 -5C17 -7 26 -4 28 1C23 5 15 5 9 3';
const jBillLine = 'M11 -0.5L25 0.5';
const jBonnet = 'M-12 10C-20 -2 -17 -19 -1 -22C11 -24 21 -16 18 -6C14 -9 9 -10 5 -10C-3 -10 -7 -3 -6 5C-6 8 -8 10 -12 10Z';
const jBrim = 'M18 -6C16 -2 12 0 8 -1';
const jRibbon = 'M-6 6C-2 11 4 12 8 10';
const jBow = 'M8 10c5 -4 9 -1 6 3c-2 2 -5 0 -6 -3c1 5 -1 9 -4 8M8 10l-1 8M8 10l4 7';
const jBowWash = 'M8 10c5 -4 9 -1 6 3c-2 2 -5 0 -6 -3c1 5 -1 9 -4 8Z';

export function jemimaHead({ mood = 'plain' } = {}) {
  const fine = [jBillLine, jBrim, jRibbon, jBow, 'M-10 -12c3 2 5 6 4 10'];
  const fills = [];
  const glints = [];
  if (mood === 'plain' || mood === 'puzzled') {
    fills.push(dot(3.5, -2.5, 2.2));
    glints.push(dot(2.9, -3.2, 0.7));
    if (mood === 'puzzled') fine.push('M0 -8q4 -3 7 0');
  } else {
    fine.push('M0.5 -2q3 -3.5 6 0');
  }
  return {
    lines: [jHead, jBill, jBonnet],
    fine,
    washes: [
      { c: PAL.grey, o: 0.18, d: 'M-10 6C-4 12 6 12 10 6C4 9 -4 9 -10 6Z' },
      { c: PAL.ochre, o: 0.9, d: `${jBill}Z` },
      { c: PAL.terracotta, o: 0.3, d: `${jBill}Z` },
      { c: PAL.sky, o: 0.85, d: jBonnet + jBowWash },
      { c: PAL.slate, o: 0.15, d: jBonnet },
    ],
    fills,
    glints,
  };
}

// Jemima (body centre 0,0, facing right, feet at y = 38): a plump white duck with a long neck, a
// rose-pink shawl over her shoulders with a fringed point, and yellow webbed feet. Her head sits at
// JEMIMA_HEAD, turned by `tilt` degrees. pose: 'stand', 'sit' (no legs, on a nest), 'fly'.
export const JEMIMA_HEAD = [33, -62];
const jBody =
  'M27 -53C24 -42 20 -30 14 -22C4 -18 -10 -15 -22 -15C-32 -15 -38 -19 -46 -31C-43 -22 -42 -14 -41 -4C-39 10 -24 22 0 22C24 22 40 12 40 -6C40 -18 38 -34 41 -51';
const jShade = 'M-38 4C-30 16 -12 21 6 20C24 19 36 10 39 -4C34 8 20 14 2 14C-16 14 -30 10 -38 4Z';
const jShawl = 'M14 -24C4 -19 -12 -16 -26 -16C-20 -4 -10 6 0 11C8 1 22 -11 40 -22C40 -28 39 -33 38 -36C30 -29 22 -26 14 -24Z';
const jFringe = 'M-24 -12l-3 4M-20 -6l-3 4M-15 0l-3 4M-10 5l-2 4M-4 9l-1 4M1 11l0 4M6 6l2 4M12 1l2 4M18 -4l2 3M24 -9l3 3M30 -14l3 3M36 -18l3 2';
const jWingTips = 'M-38 -10C-30 -2 -22 2 -14 4M-34 -16C-28 -9 -22 -5 -16 -3';
const jLegs = 'M-6 21L-8 31M8 21L8 31';
const jFeet = 'M-8 31C-12 33 -17 36 -17 38L3 38C1 35 -4 32 -6 31ZM8 31C4 33 0 36 0 38L20 38C18 35 13 32 10 31Z';
const jToes = 'M-12 38l3 -4M-6 38l1 -4M5 38l3 -4M11 38l1 -4';

// Wings for flying: the far wing raised behind her, the near one spread up over her back.
const jWingNear = 'M-16 -14C-28 -32 -34 -58 -26 -84C-20 -74 -14 -70 -10 -66C-6 -76 2 -76 4 -66C10 -70 16 -64 12 -56C17 -50 13 -43 6 -41C7 -33 3 -26 -2 -20';
const jWingNearFeathers = 'M-26 -84C-24 -62 -18 -42 -10 -24M-10 -66C-8 -54 -6 -44 -2 -34M4 -66C3 -56 3 -48 4 -42';
const jWingFar = 'M-26 -16C-44 -24 -62 -42 -70 -64C-60 -58 -52 -56 -47 -57C-50 -64 -44 -69 -37 -62C-35 -69 -26 -69 -24 -60C-18 -48 -14 -32 -12 -20';
// her shawl streaming out behind her in the wind
const jShawlFly = 'M14 -24C2 -32 -18 -26 -36 -34C-48 -40 -60 -36 -70 -44C-66 -30 -56 -20 -42 -18C-26 -14 -10 -10 4 -12C10 -16 12 -20 14 -24Z';
const jFringeFly = 'M-70 -44l-6 1M-66 -36l-6 2M-60 -28l-5 4M-52 -22l-3 5M-42 -18l-2 5M-32 -16l-1 5';
const jFeetFly = 'M-30 14C-38 16 -46 18 -52 16C-50 22 -40 22 -32 20ZM-22 18C-28 22 -34 26 -40 26C-36 30 -28 28 -22 24Z';

export function jemima({ pose = 'stand', mood = 'plain', tilt = 0 } = {}) {
  const head = place(jemimaHead({ mood }), `translate(${JEMIMA_HEAD[0]} ${JEMIMA_HEAD[1]}) rotate(${tilt} 0 8)`);
  const fly = pose === 'fly';
  const shawl = fly ? jShawlFly : jShawl;
  const body = {
    lines: [jBody, shawl],
    fine: [fly ? jFringeFly : jFringe, fly ? '' : jWingTips],
    washes: [
      { c: PAL.grey, o: 0.28, d: jShade },
      { c: PAL.rose, o: 0.75, d: shawl },
      { c: PAL.red, o: 0.12, d: shawl },
    ],
    whites: [],
  };
  const legs =
    pose === 'stand'
      ? { lines: [jLegs, jFeet], fine: [jToes], washes: [{ c: PAL.ochre, o: 0.9, d: jFeet }, { c: PAL.terracotta, o: 0.3, d: jFeet }] }
      : fly
        ? { lines: [jFeetFly], washes: [{ c: PAL.ochre, o: 0.9, d: jFeetFly }] }
        : {};
  if (!fly) return merge(legs, body, head);
  const far = { lines: [jWingFar], washes: [{ c: PAL.grey, o: 0.22, d: `${jWingFar}Z` }] };
  const near = {
    lines: [jWingNear],
    fine: [jWingNearFeathers],
    washes: [{ c: PAL.grey, o: 0.2, d: `${jWingNear}Z` }],
    whites: [`${jWingNear}Z`],
  };
  return merge(far, legs, body, head, near);
}

// ---------------------------------------------------------------------------------------------
// The gentleman fox (sitting, facing left; the seat under him at 0,0): sandy fur, black pointed
// ears, sandy cheek whiskers, a slate-blue jacket with tails and a red cravat, black stockinged feet,
// and his long bushy tail tucked under him, hanging down behind his seat.
// Head (centre 0,0, facing left). mood: 'sly' (half-shut eye, smirk), 'lick' (tongue out).
const fHead = 'M12 4C14 -6 8 -14 -2 -14C-10 -14 -16 -10 -22 -6C-28 -3 -34 -1 -37 2C-35 6 -28 7 -20 8C-12 10 -2 12 6 10C10 9 12 7 12 4Z';
const fEars = 'M-9 -12L-13 -33L2 -14ZM2 -14L9 -35L12 -5Z';
const fMuzzle = 'M-35 5C-24 10 -10 12 4 11C-4 7 -20 5 -35 5Z';
const fRuff = 'M7 7C13 12 19 12 24 7C21 13 17 17 9 15C13 17 15 21 12 23C8 20 4 16 4 12Z';
const fBrow = 'M-15 -10q5 -3 10 -1';
export function foxHead({ mood = 'sly' } = {}) {
  const fine = [fRuff, fBrow, 'M-31 4l-10 3M-31 6l-9 7M-30 2l-10 -1', 'M-4 -8c3 2 4 5 3 8'];
  const fills = [fEars, dot(-37, 1.5, 2.6)];
  const washes = [
    { c: PAL.ochre, o: 0.75, d: fHead },
    { c: PAL.terracotta, o: 0.45, d: fHead },
    { c: PAL.ochre, o: 0.9, d: fRuff },
  ];
  // the sly eye: a heavy lid over a pupil
  fine.push('M-14 -5C-11 -8 -6 -8 -3 -5');
  fills.push('M-13 -5.2C-12 -2.6 -6 -2.6 -4.2 -5.2Z');
  if (mood === 'lick') {
    fine.push('M-35 5C-28 8 -22 8 -16 5');
    washes.push({ c: PAL.rose, o: 0.95, d: 'M-27 7C-27 12 -21 13 -20 7Z' });
    fine.push('M-27 7C-27 12 -21 13 -20 7');
  } else {
    fine.push('M-35 5C-28 7 -20 7 -15 4q3 -1 4 -4');
  }
  return { lines: [fHead], fine, washes, whites: [fMuzzle], fills };
}

const fJacket = 'M-14 -58C-22 -44 -22 -20 -18 0C-6 4 10 4 20 0C22 -20 18 -44 10 -58C4 -62 -8 -62 -14 -58Z';
const fTails = 'M14 -2C19 4 21 10 19 17C15 15 11 10 9 3';
const fLapel = 'M-14 -58L-8 -36L-2 -58M10 -58L2 -40';
const fCravat = 'M-10 -60C-14 -54 -10 -48 -5 -49C-1 -52 -3 -58 -10 -60Z';
const fButtons = dot(-15, -30, 1.8) + dot(-16, -18, 1.8);
const fTail = 'M16 -2C34 -6 46 8 44 28C42 42 32 48 24 46C28 36 28 22 16 10Z';
const fTailTip = 'M24 46C32 48 42 42 44 30C40 36 34 40 26 40Z';
export const FOX_HEAD = [-6, -73];
export const FOX_ARMS = {
  // holding the newspaper open in front of his chest
  paper: [
    [[-6, -54, 9], [-14, -42, 8], [-20, -34, 7]],
    [[4, -54, 9], [-4, -36, 8], [-14, -26, 7]],
  ],
  // pointing down at the eggs with one paw, the other paw up, counting
  count: [
    [[-8, -54, 9], [-24, -45, 8], [-42, -33, 7]],
    [[2, -52, 9], [-10, -40, 8], [-17, -55, 7]],
  ],
};
export function fox({ arms = 'paper', mood = 'sly', head = 'rotate(-6)', newspaper = arms === 'paper' } = {}) {
  const A = FOX_ARMS[arms];
  const fur = (d) => [
    { c: PAL.ochre, o: 0.75, d },
    { c: PAL.terracotta, o: 0.45, d },
  ];
  const legs = [
    // the near leg crossed elegantly over the other, its foot dangling in the air
    [[2, -8, 16], [-18, -12, 14], [-30, -14, 11], [-38, 0, 9], [-44, 12, 8]],
    [[8, -4, 16], [-12, -2, 13], [-22, 0, 10], [-23, 18, 9], [-23, 28, 8]],
  ].map((l) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const foot = `M${x + 4} ${y - 4}C${x - 4} ${y - 4} ${x - 12} ${y} ${x - 12} ${y + 4}L${x + 5} ${y + 4}Z`;
    return { lines: [d], washes: fur(`${d}Z`), fills: [foot] };
  });
  const armParts = A.map((a) => {
    const d = limb(a);
    const [x, y] = a[a.length - 1];
    const paw = dot(x, y, 4);
    return { lines: [d], fine: [paw], washes: [{ c: PAL.slate, o: 0.7, d: `${d}Z` }, ...fur(paw)] };
  });
  const tail = { lines: [fTail], washes: fur(fTail), whites: [fTailTip] };
  const body = {
    lines: [fJacket, fTails],
    fine: [fLapel, fButtons, 'M-18 -6l8 1'],
    washes: [
      { c: PAL.slate, o: 0.7, d: fJacket + fTails + 'Z' },
      { c: PAL.sky, o: 0.25, d: fJacket },
      { c: PAL.red, o: 0.85, d: fCravat },
      { c: PAL.ochre, o: 0.9, d: fButtons },
    ],
  };
  const cravat = { fine: [fCravat] };
  const h = place(foxHead({ mood }), `translate(${FOX_HEAD[0]} ${FOX_HEAD[1]}) ${head}`);
  // the far arm goes behind him, unless it is raised in front of his chest (counting)
  const parts = arms === 'count' ? [tail, legs[1], legs[0], body, cravat, h, armParts[1]] : [tail, legs[1], legs[0], armParts[1], body, cravat, h];
  if (newspaper) {
    const sheet = 'M-60 -50L-18 -45L-16 -6L-58 -11Z';
    const fold = 'M-39 -47L-37 -8';
    let print = '';
    for (let i = 0; i < 5; i++) print += `M-55 ${-42 + i * 6}l12 1.5M-34 ${-39 + i * 6}l12 1.5`;
    parts.push({
      lines: [sheet],
      fine: [fold],
      once: [print],
      washes: [
        { c: PAL.paper, o: 1, d: sheet },
        { c: PAL.grey, o: 0.25, d: sheet },
      ],
    });
  }
  parts.push(armParts[0]);
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
// Kep the collie (sitting, facing left, paws at 0,0): a black dog with a white blaze down his face,
// a white ruff and chest, white paws and a white tail tip. Head at KEP_HEAD, turned by `tilt`.
const kHead = 'M14 -2C14 -12 6 -18 -4 -18C-12 -18 -17 -13 -23 -7C-29 -3 -34 -1 -35 3C-33 7 -25 8 -17 8C-7 10 5 10 11 6C13 4 14 2 14 -2Z';
const kBlaze = 'M-5 -18C-7 -10 -12 -4 -20 -2C-27 0 -32 1 -35 3C-31 8 -19 8 -9 7C-5 1 -2 -10 -5 -18Z';
// semi-erect collie ears, their tips folded forward
const kEars = 'M-1 -16C-1 -25 -6 -31 -13 -29C-13 -25 -10 -20 -8 -17ZM6 -14C9 -22 7 -29 0 -29C0 -25 1 -20 2 -15Z';
export function kepHead({ mood = 'puzzled' } = {}) {
  const fine = ['M-35 4C-29 6 -22 6 -18 4', 'M-20 -12q5 -4 9 -1'];
  if (mood === 'puzzled') fine.push('M-14 -15q4 -4 8 -2');
  return {
    lines: [kHead, kEars],
    fine,
    washes: [
      { c: PAL.slate, o: 0.9, d: kHead + kEars },
      { c: PAL.ink, o: 0.6, d: kHead + kEars },
    ],
    whites: [kBlaze],
    fills: [dot(-35, 2, 2.5), dot(-12, -7, 2.2)],
    glints: [dot(-12.6, -7.7, 0.7)],
  };
}
const kBody = 'M-14 -62C-22 -42 -23 -20 -20 0L22 0C34 -2 38 -14 32 -26C26 -36 14 -40 6 -50C2 -56 -4 -64 -14 -62Z';
const kChest = 'M-14 -62C-24 -42 -24 -20 -20 0L-2 0C-6 -16 -4 -34 0 -50C-4 -58 -8 -62 -14 -62Z';
const kLegs = 'M-16 -26L-17 0M-7 -24L-7 0';
const kHaunch = 'M20 -6C10 -12 8 -24 14 -32';
const kPaws = 'M-24 0C-24 -4 -18 -5 -15 -3L-14 1L-24 1ZM-12 0C-12 -4 -6 -5 -3 -3L-2 1L-12 1ZM14 0C14 -4 22 -4 24 0Z';
// his tail curled round in front of his paws
const kTail = 'M30 -12C40 -2 36 6 22 7C10 8 -8 8 -26 6C-22 2 -12 1 2 1C16 1 26 -2 24 -8';
const kTailTip = 'M-12 2C-18 2 -22 3 -26 6C-20 8 -14 8 -10 8Z';
export const KEP_HEAD = [-10, -70];
export function kep({ tilt = -14, mood = 'puzzled' } = {}) {
  const head = place(kepHead({ mood }), `translate(${KEP_HEAD[0]} ${KEP_HEAD[1]}) rotate(${tilt} 0 6)`);
  const body = {
    lines: [kBody, kTail],
    fine: [kLegs, kHaunch, kPaws, 'M-12 -50l-4 4M-8 -44l-5 4M-6 -36l-5 3'],
    washes: [
      { c: PAL.slate, o: 0.9, d: kBody + kTail + 'Z' },
      { c: PAL.ink, o: 0.6, d: kBody + kTail + 'Z' },
    ],
    whites: [kChest, kPaws, kTailTip],
  };
  return merge(body, head);
}

// ---------------------------------------------------------------------------------------------
// A fluffy yellow duckling swimming (waterline centre 0,0, facing right).
const dBody = 'M-12 0C-14 -6 -10 -11 -2 -11C2 -11 4 -12 5 -14C4 -20 9 -24 13 -23C18 -22 20 -17 17 -13C16 -11 14 -10 12 -9C15 -6 14 -1 11 0';
/** The duckling's outline, to leave out of a water wash. */
export const DUCKLING_SHAPE = `${dBody}Z`;
const dBill = 'M18 -17C22 -17 25 -15 25 -14C22 -13 20 -13 17 -13Z';
export function duckling({ flip = false } = {}) {
  const part = {
    lines: [dBody],
    fine: [dBill, 'M10 -24l-1 -4M12 -24l1 -4M-13 -4l-4 -3', 'M-6 -7c3 -2 7 -2 10 0'],
    washes: [
      { c: PAL.ochre, o: 0.75, d: `${dBody}Z` },
      { c: PAL.terracotta, o: 0.8, d: dBill },
    ],
    fills: [dot(13, -18, 1.5)],
  };
  return flip ? place(part, 'scale(-1 1)') : part;
}

/** A hen's or duck's egg (centre 0,0), lying a little on its side. */
export const egg = (x, y, s = 1, a = 0) => transformPath('M0 -7C5 -7 7 -1 7 2C7 6 4 8 0 8C-4 8 -7 6 -7 2C-7 -1 -5 -7 0 -7Z', `translate(${x} ${y}) rotate(${a}) scale(${s})`);

/** An onion (base centre 0,0) with a little sprout on top. */
export function onion() {
  const bulb = 'M0 -20C-3 -14 -12 -12 -12 -4C-12 2 -6 4 0 4C6 4 12 2 12 -4C12 -12 3 -14 0 -20Z';
  return {
    lines: [bulb],
    fine: ['M0 -20l-2 -6M0 -20l3 -5', 'M-4 -12C-7 -6 -6 0 -3 3M4 -12C7 -6 6 0 3 3', 'M-2 4l-1 3M2 4l1 3'],
    washes: [
      { c: PAL.ochre, o: 0.6, d: bulb },
      { c: PAL.terracotta, o: 0.45, d: bulb },
    ],
  };
}

/** A sprig of herbs (stem base at 0,0, pointing up). */
export function herbs() {
  const stems = 'M0 0C-2 -10 -6 -18 -12 -26M0 0C1 -10 2 -20 2 -30M0 0C3 -8 8 -16 14 -22';
  const leaves = 'M-6 -14c-6 -2 -8 -6 -6 -8c3 0 6 4 6 8ZM-10 -22c-6 -1 -8 -5 -6 -7c3 0 6 3 6 7ZM2 -18c-5 -3 -6 -7 -4 -9c3 1 4 5 4 9ZM2 -26c5 -3 6 -7 4 -9c-3 1 -4 5 -4 9ZM7 -12c6 -1 8 -5 6 -7c-3 0 -6 3 -6 7ZM11 -19c5 0 8 -3 7 -6c-3 0 -6 2 -7 6Z';
  return { fine: [stems, leaves], washes: [{ c: PAL.green, o: 0.85, d: leaves }] };
}

/** A small floating feather (centre 0,0). */
export const feather = (x, y, a = 0, s = 1) =>
  transformPath('M-8 2C-4 -3 4 -4 9 -2C4 1 -2 3 -8 2ZM-10 3L9 -2', `translate(${x} ${y}) rotate(${a}) scale(${s})`);

/** A puffy cloud outline (n bumps around an ellipse), e.g. to leave a hole of paper in a sky wash. */
export function puff(cx, cy, rx, ry, n = 12, bump = 1.25) {
  const pt = (a, k = 1) => [f(cx + Math.cos(a) * rx * k), f(cy + Math.sin(a) * ry * k)];
  let d = `M${pt(0).join(' ')}`;
  for (let i = 0; i < n; i++) {
    const a1 = ((i + 0.5) / n) * 2 * Math.PI;
    const a2 = ((i + 1) / n) * 2 * Math.PI;
    d += `Q${pt(a1, bump).join(' ')} ${pt(a2).join(' ')}`;
  }
  return `${d}Z`;
}
