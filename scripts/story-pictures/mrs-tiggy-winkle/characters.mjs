import { PAL, parseTransform, transformPath } from '../lib.mjs';

// The Tale of Mrs. Tiggy-winkle: the characters shared by the five pictures, drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture.

export const f = (n) => Math.round(n * 10) / 10;

/** A round dot as path data. */
export const dot = (x, y, r) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;

/** An ellipse as path data (no arcs, so it can be squashed by any transform). */
export const oval = (x, y, rx, ry) =>
  `M${f(x - rx)} ${f(y)}C${f(x - rx)} ${f(y - ry * 0.55)} ${f(x - rx * 0.55)} ${f(y - ry)} ${f(x)} ${f(y - ry)}C${f(x + rx * 0.55)} ${f(y - ry)} ${f(x + rx)} ${f(y - ry * 0.55)} ${f(x + rx)} ${f(y)}C${f(x + rx)} ${f(y + ry * 0.55)} ${f(x + rx * 0.55)} ${f(y + ry)} ${f(x)} ${f(y + ry)}C${f(x - rx * 0.55)} ${f(y + ry)} ${f(x - rx)} ${f(y + ry * 0.55)} ${f(x - rx)} ${f(y)}Z`;

/** An ellipse with a scalloped (frilly) edge of n bumps, as path data. */
export function frilly(cx, cy, rx, ry, n, bump = 0.16) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const p = [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
    if (i === 0) d += `M${f(p[0])} ${f(p[1])}`;
    else {
      const m = a - Math.PI / n;
      d += `Q${f(cx + Math.cos(m) * rx * (1 + bump))} ${f(cy + Math.sin(m) * ry * (1 + bump))} ${f(p[0])} ${f(p[1])}`;
    }
  }
  return `${d}Z`;
}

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
// Lucie (feet at 0,0, facing right, about 100 tall): a little girl with chestnut hair in two bunches
// tied with red ribbons, a sky-blue dress under a white pinafore, and black shoes.
const lFace = oval(0, 0, 12, 13);
const lHair = 'M-13 5C-17 -8 -10 -17 0 -17C9 -17 14 -11 13 -3C9 -8 3 -10 -1 -7C-4 -4 -6 0 -7 4C-9 6 -11 6 -13 5Z';
const lBunchBack = 'M-12 1C-21 -1 -25 8 -21 13C-18 16 -13 12 -12 7Z';
const lBunchFront = 'M11 -2C18 -3 20 5 16 9C14 10 12 7 12 3Z';
const lRibbons = dot(-12, 3, 2.6) + dot(12, 0, 2.3);
export function lucieHead({ mood = 'happy' } = {}) {
  const fine = ['M12.5 2q2.2 1.2 0 2.6', lHair, lBunchBack, lBunchFront];
  const fills = [];
  const glints = [];
  if (mood === 'surprised') {
    fills.push(dot(3, -1, 1.7), dot(9, -1, 1.6), oval(6, 7, 1.8, 2.2));
    fine.push('M0 -6q3 -2 5 0M7 -6q3 -2 5 0');
  } else {
    fills.push(dot(3, -1, 1.6), dot(9, -1, 1.5));
    fine.push('M3 6.5q3 2.5 6 0');
  }
  glints.push(dot(2.5, -1.6, 0.5), dot(8.5, -1.6, 0.5));
  return {
    lines: [lFace],
    fine,
    washes: [
      { c: PAL.rose, o: 0.3, d: lFace },
      { c: PAL.rose, o: 0.7, d: dot(8, 4.5, 2.6) },
      { c: PAL.terracotta, o: 0.75, d: lHair + lBunchBack + lBunchFront },
      { c: PAL.red, o: 0.85, d: lRibbons },
    ],
    fills,
    glints,
  };
}

export const LUCIE_HEAD = [1, -83];
const lDress = 'M-9 -70C-14 -60 -20 -40 -23 -26C-8 -23 8 -23 23 -26C20 -40 14 -60 9 -70C4 -72 -4 -72 -9 -70Z';
const lPinafore = 'M-6 -62L8 -62L9 -50C13 -42 16 -34 18 -27C7 -25 -5 -25 -15 -27C-13 -34 -10 -42 -7 -50Z';
const lStraps = 'M-6 -62L-8 -70M8 -62L9 -70';
const lFrill = 'M-15 -27q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0';
// Sitting, her skirt and pinafore come forward over her lap to her knees
const lDressSit = 'M-9 -70C-14 -60 -17 -44 -17 -32C-17 -24 -13 -20 -6 -20L26 -20C30 -22 30 -29 26 -32L12 -38C12 -52 12 -62 9 -70C4 -72 -4 -72 -9 -70Z';
const lPinaforeSit = 'M-6 -62L8 -62L9 -41L23 -33C26 -30 26 -25 23 -23L-3 -23C-8 -27 -8 -38 -7 -48Z';

export const LUCIE_POSES = {
  stand: {
    lean: '',
    head: 'rotate(0)',
    arms: [
      [[-8, -66, 6], [-12, -54, 5], [-13, -44, 5]],
      [[8, -66, 6], [12, -54, 5], [14, -44, 5]],
    ],
    legs: [
      [[-5, -25, 6], [-6, -12, 5], [-6, -3, 5]],
      [[5, -25, 6], [5, -12, 5], [5, -3, 5]],
    ],
  },
  // striding up a slope to the right, leaning in, arms swinging
  climb: {
    lean: 'rotate(12 0 -25)',
    head: 'rotate(-6)',
    arms: [
      [[-8, -66, 6], [-16, -56, 5], [-21, -48, 5]],
      [[8, -66, 6], [15, -56, 5], [22, -54, 5]],
    ],
    legs: [
      [[-4, -25, 6], [-10, -12, 5], [-14, -3, 5]],
      [[5, -25, 6], [14, -20, 5], [16, -10, 5]],
    ],
  },
  // sitting on a stool (seat at y = -24), a teacup held up in both hands
  sit: {
    lean: '',
    dress: 'sit',
    head: 'rotate(4)',
    arms: [
      [[-8, -66, 6], [-2, -52, 5], [12, -54, 5]],
      [[8, -66, 6], [12, -54, 5], [18, -58, 5]],
    ],
    legs: [
      [[16, -23, 6], [16, -12, 5], [15, -3, 5]],
      [[23, -23, 6], [24, -12, 5], [24, -3, 5]],
    ],
  },
  // looking back and waving, one hand up
  wave: {
    lean: '',
    head: 'rotate(-6)',
    arms: [
      [[-8, -66, 6], [-12, -54, 5], [-14, -44, 5]],
      [[8, -66, 6], [17, -76, 5], [22, -90, 5]],
    ],
    legs: [
      [[-5, -25, 6], [-7, -12, 5], [-8, -3, 5]],
      [[5, -25, 6], [6, -12, 5], [7, -3, 5]],
    ],
  },
};

export function lucie({ pose = 'stand', mood = 'happy' } = {}) {
  const P = LUCIE_POSES[pose];
  const legs = P.legs.map((l) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const shoe = oval(x + 2.5, y + 0.5, 5.5, 3);
    return { lines: [d], washes: [{ c: PAL.slate, o: 0.35, d: `${d}Z` }], fills: [shoe] };
  });
  const arms = P.arms.map((a) => {
    const d = limb(a);
    const [x, y] = a[a.length - 1];
    const hand = dot(x, y + 1, 3.6);
    return {
      lines: [d],
      fine: [hand],
      washes: [
        { c: PAL.sky, o: 0.8, d: `${d}Z` },
        { c: PAL.rose, o: 0.4, d: hand },
      ],
    };
  });
  const [dress, pina] = P.dress === 'sit' ? [lDressSit, lPinaforeSit] : [lDress, lPinafore];
  const body = {
    lines: [dress],
    fine: [pina, lStraps, ...(P.dress === 'sit' ? [] : [lFrill])],
    // the pinafore is left as white paper inside the blue dress
    washes: [
      { c: PAL.sky, o: 0.8, d: dress + pina, rule: 'evenodd' },
      { c: PAL.slate, o: 0.15, d: dress + pina, rule: 'evenodd' },
    ],
  };
  const head = place(lucieHead({ mood }), `translate(${LUCIE_HEAD[0]} ${LUCIE_HEAD[1]}) ${P.head}`);
  const upper = merge(arms[0], body, head, arms[1]);
  return merge(...legs, P.lean ? place(upper, P.lean) : upper);
}

// ---------------------------------------------------------------------------------------------
// Mrs. Tiggy-winkle (feet at 0,0, facing right, about 90 tall): very short and very round, in a
// red-and-cream striped gown under a white apron, with a big white frilly cap. Under the cap her
// face is brown, with a long pointed snout, a black nose and a bright bead of an eye, and a few
// prickles stick out at the back of her neck.

// Her face alone (centre 0,0, facing right): the very same snout as the plain hedgehog's.
export const hhFace = 'M-12 4C-14 -6 -8 -13 0 -13C8 -13 12 -8 16 -4C20 -2 25 -1 27 1C28 3 26 5 23 5C16 6 10 9 2 10C-6 11 -11 9 -12 4Z';
export const HH_NOSE = [26.5, 2.2];
export const HH_EYE = [8, -3];
// The part of her face that shows below the cap's brim
const hhFaceUnderCap = 'M11 -8.5C13 -7 14.5 -5.5 16 -4C20 -2 25 -1 27 1C28 3 26 5 23 5C16 6 10 9 2 10C-6 11 -11 9 -12 4C-12.4 2.6 -12.8 1.4 -13 0';
function hhFaceParts({ cap = false } = {}) {
  return {
    lines: [cap ? hhFaceUnderCap : hhFace],
    fine: ['M15 6q3 1.5 6 0'],
    washes: [
      { c: PAL.ochre, o: 0.55, d: hhFace },
      { c: PAL.terracotta, o: 0.35, d: hhFace },
      { c: PAL.rose, o: 0.6, d: dot(5, 4, 2.6) },
    ],
    fills: [dot(HH_NOSE[0], HH_NOSE[1], 2.4), dot(HH_EYE[0], HH_EYE[1], 2)],
    glints: [dot(HH_NOSE[0] - 0.7, HH_NOSE[1] - 0.8, 0.6), dot(HH_EYE[0] - 0.6, HH_EYE[1] - 0.7, 0.6)],
  };
}

// The cap: a big frilly white circle over the top and back of her head, with a puffed crown; her
// face peeps out below its brim. Painted white, it hides the face's wash where it covers it.
const CAP = [-10, -11, 16, 16];
const cap = frilly(...CAP, 18, 0.12);
const capCrown = 'M-18 -12C-20 -22 -12 -26 -6 -24M-2 -24C4 -23 6 -18 4 -13';
const prickles = 'M-16 0L-28 -2L-20 4L-30 9L-19 9L-25 16L-14 12L-16 20L-7 12Z';
export function tiggyHead() {
  return merge(
    { lines: [prickles], washes: [{ c: PAL.terracotta, o: 0.6, d: prickles }, { c: PAL.slate, o: 0.3, d: prickles }] },
    hhFaceParts({ cap: true }),
    {
      lines: [cap],
      fine: [capCrown, 'M-21 -3q12 6 25 -3'],
      whites: [cap],
      washes: [{ c: PAL.grey, o: 0.1, d: cap }],
    },
  );
}

export const TIGGY_HEAD = [4, -56];
const tGown = 'M-14 -46C-28 -42 -33 -24 -31 -10C-30 -3 -26 0 -20 0L20 0C26 0 30 -3 31 -10C33 -24 28 -42 14 -46C5 -49 -5 -49 -14 -46Z';
const tStripes = [-21, -11, -1, 9, 19].map((k) =>
  limb([
    [k * 0.6, -45, 3],
    [k * 1.2, -24, 4],
    [k * 1.1, -4, 3.5],
  ]),
);
const tApron = 'M-5 -32C-9 -22 -9 -10 -7 -4L19 -4C21 -12 20 -24 16 -32C10 -34 1 -34 -5 -32Z';
const tApronTies = 'M-5 -32L-18 -33M-18 -33l-4 -4M-18 -33l-4 4';
const tFeet = oval(-11, 0, 7, 3) + oval(13, 0, 7, 3);

export const TIGGY_ARMS = {
  down: [
    [[-22, -38, 8], [-28, -28, 7], [-29, -20, 6.5]],
    [[20, -38, 8], [27, -30, 7], [29, -22, 6.5]],
  ],
  // pressing the iron down on the table in front of her
  iron: [
    [[-22, -38, 8], [-28, -28, 7], [-29, -20, 6.5]],
    [[20, -38, 8], [30, -36, 7], [38, -38, 6.5]],
  ],
  // a teacup held up in front of her
  cup: [
    [[-22, -38, 8], [-28, -28, 7], [-29, -20, 6.5]],
    [[20, -38, 8], [29, -30, 7], [33, -38, 6.5]],
  ],
  // reaching up high (to the washing line)
  reach: [
    [[-22, -38, 8], [-28, -28, 7], [-29, -20, 6.5]],
    [[20, -38, 8], [28, -54, 7], [32, -72, 6.5]],
  ],
};

export function tiggy({ arms = 'down' } = {}) {
  const A = TIGGY_ARMS[arms].map((a) => {
    const d = limb(a);
    const [x, y] = a[a.length - 1];
    const [px, py] = a[a.length - 2];
    const l = Math.hypot(x - px, y - py);
    const hand = dot(x + ((x - px) / l) * 2.5, y + ((y - py) / l) * 2.5, 4);
    return {
      lines: [d],
      fine: [hand],
      washes: [
        { c: PAL.rose, o: 0.5, d: `${d}Z` },
        { c: PAL.red, o: 0.25, d: `${d}Z` },
        { c: PAL.terracotta, o: 0.85, d: hand },
      ],
    };
  });
  const body = {
    lines: [tGown],
    fine: [tApron, tApronTies],
    washes: [
      { c: PAL.rose, o: 0.25, d: tGown },
      { c: PAL.red, o: 0.55, d: tStripes.map((s) => `${s}Z`).join('') },
      { c: PAL.terracotta, o: 0.8, d: tFeet },
    ],
    whites: [tApron],
  };
  const feet = { fine: [tFeet] };
  const head = `translate(${TIGGY_HEAD[0]} ${TIGGY_HEAD[1]}) scale(1.2)`;
  return merge(A[0], feet, body, place(tiggyHead(), head), A[1]);
}

// ---------------------------------------------------------------------------------------------
// The plain hedgehog (centre of the body near 0,0, running to the right, about 60 long): no cap and
// no clothes, just a round brown back of prickles, her own pointed face, and little legs.
function spikyBack() {
  // prickly arc over the back from the tail (-28, 4) round to the neck (14, -10)
  const pts = [];
  const n = 15;
  for (let i = 0; i <= n * 2; i++) {
    const a = Math.PI + (i / (n * 2)) * Math.PI * 0.78;
    const r = i % 2 ? 1.28 : 1;
    pts.push([-6 + Math.cos(a) * 24 * r, 6 + Math.sin(a) * 18 * r]);
  }
  return `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`;
}
const hBack = spikyBack();
const hBackFill = `${hBack}C14 4 4 12 -8 12C-20 12 -30 10 -30 6Z`;
export function hedgehog() {
  const legs = [
    [[-18, 8, 6], [-26, 14, 5], [-30, 16, 4.5]],
    [[-4, 10, 6], [2, 16, 5], [8, 17, 4.5]],
  ].map((l) => {
    const d = limb(l);
    return { lines: [d], washes: [{ c: PAL.terracotta, o: 0.6, d: `${d}Z` }] };
  });
  const quills = 'M-20 -4l-6 -5M-10 -8l-3 -7M0 -6l2 -7M-14 2l-6 -3M-4 0l-2 -6';
  const face = place(hhFaceParts(), 'translate(16 0) rotate(8) scale(0.85)');
  return merge(
    ...legs,
    {
      lines: [hBack, 'M-30 6C-26 11 -16 13 -6 12'],
      fine: [quills],
      washes: [
        { c: PAL.terracotta, o: 0.6, d: hBackFill },
        { c: PAL.slate, o: 0.3, d: hBackFill },
        { c: PAL.ochre, o: 0.4, d: 'M-28 6C-22 12 -10 13 0 11C-8 8 -20 6 -28 6Z' },
      ],
    },
    face,
  );
}

// ---------------------------------------------------------------------------------------------
/** A teacup on its saucer (base centre 0,0), with a curl of steam. */
export function teacup({ steam = true } = {}) {
  const cup = 'M-6 -9C-6 -2 -4 0 0 0C4 0 6 -2 6 -9Z';
  const handle = 'M6 -7C10 -8 10 -3 5 -2.5';
  const saucer = 'M-10 0C-5 2 5 2 10 0';
  return {
    lines: [cup, saucer],
    fine: [handle, ...(steam ? ['M-1 -12c-3 -3 3 -5 0 -8c-2 -2 2 -4 1 -6'] : [])],
    whites: [cup],
    washes: [{ c: PAL.sky, o: 0.5, d: cup }],
  };
}

/** A flat iron (sole centre 0,0, pointing right), with its handle. */
export function flatIron() {
  const base = 'M-12 0L14 0C10 -6 2 -9 -12 -9Z';
  const handle = 'M-8 -9C-8 -17 6 -17 6 -9';
  return {
    lines: [base, handle],
    washes: [
      { c: PAL.slate, o: 0.75, d: base },
      { c: PAL.ochre, o: 0.7, d: 'M-8 -9C-8 -17 6 -17 6 -9L4 -9C4 -14 -6 -14 -6 -9Z' },
    ],
  };
}

/** A small white handkerchief (top centre 0,0), hanging from a peg or a hand. */
export function hanky(s = 14) {
  const d = `M${-s / 2} 0L${s / 2} 0L${s / 2 + 1} ${s}L${-s / 2 - 1} ${s}Z`;
  const hem = `M${-s / 2 + 2} ${s - 2}L${s / 2 - 1} ${s - 2}`;
  return { lines: [d], fine: [hem], whites: [d], washes: [{ c: PAL.sky, o: 0.12, d }] };
}
