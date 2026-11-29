import { PAL, transformPath } from '../lib.mjs';

// The Sing-Song of Old Man Kangaroo: the two characters shared by all the pictures, drawn once here
// and placed in each picture with a transform. The build only draws files named <n>.mjs, so this
// file is not a picture. Both characters face right with their feet at y = 0; flip with scale(-1 1).
//
// Kangaroo keeps the same woolly grey head (ears, face, colour) all through the story. Only his
// body changes: oldKangaroo() is how he began (four short legs, all the same size, and a tail like
// a piece of string), newKangaroo() is how he ends up (long strong back legs and a big thick tail).
// The same Yellow-Dog Dingo runs after him in pictures 3 to 5.

export const f = (n) => Math.round(n * 10) / 10;

/** Where point (x, y) lands under transform t. */
export const at = (t, x, y) => transformPath(`M${x} ${y}`, t).slice(2).split(' ').map(Number);

/** A round dot (eye, pupil, glint, nose) as path data. */
export const dot = (x, y, r, ry = r) => `M${f(x - r)} ${f(y)}a${r} ${ry} 0 1 0 ${f(2 * r)} 0a${r} ${ry} 0 1 0 ${f(-2 * r)} 0Z`;

/** A smooth limb (leg, arm, tail, ear) along a centreline of [x, y, width] points, open at the root. */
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

/** A leg of length len from (x, y) at angle a (degrees from straight down, positive = forwards). */
const leg = (x, y, a, len, w) => {
  const r = (a * Math.PI) / 180;
  const p = (t, wd) => [f(x + Math.sin(r) * len * t), f(y + Math.cos(r) * len * t), wd];
  return limb([p(0, w), p(0.5, w * 0.92), p(1, w * 0.85)]);
};

/**
 * A woolly outline: little bumps between the points of a closed outline (given clockwise on the
 * picture), each pushed outwards, so the fleece looks soft and curly.
 */
export function wool(points, bump = 3) {
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    const l = Math.hypot(x2 - x1, y2 - y1);
    const cx = (x1 + x2) / 2 + ((y2 - y1) / l) * bump * 2;
    const cy = (y1 + y2) / 2 - ((x2 - x1) / l) * bump * 2;
    d += `Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}`;
  }
  return d + 'Z';
}

/** Points round an ellipse, clockwise on the picture. */
const ellipse = (cx, cy, rx, ry, n, from = 0) =>
  Array.from({ length: n }, (_, i) => {
    const t = ((from + (i / n) * 360) * Math.PI) / 180;
    return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
  });

/** Little woolly curls at the given points. */
const curls = (pts) => pts.map(([x, y]) => `M${x} ${y}q2 -3.5 4.5 -0.5q1 2 -1.5 2.5`).join('');

const tr = (d, t) => (t ? transformPath(d, t) : d);

/** Places a character with an SVG transform string (applied to the coordinates themselves). */
export function place(ch, t) {
  return {
    lines: (ch.lines ?? []).map((d) => tr(d, t)),
    fine: (ch.fine ?? []).map((d) => tr(d, t)),
    washes: (ch.washes ?? []).map((w) => ({ ...w, d: tr(w.d, t) })),
    whites: (ch.whites ?? []).map((d) => tr(d, t)),
    fills: (ch.fills ?? []).map((d) => tr(d, t)),
    glints: (ch.glints ?? []).map((d) => tr(d, t)),
  };
}

/** Joins two placed parts (a body and its head) into one character. */
const join = (...ps) => Object.fromEntries(['lines', 'fine', 'washes', 'whites', 'fills', 'glints'].map((k) => [k, ps.flatMap((p) => p[k] ?? [])]));

/** Joins placed characters with the scene's own shapes into the drawing that svg() takes. */
export function compose({ title, seed, washes = [], after = [], whites = '', lines = [], fine = [], once = '', fills = '', glints = '', parts = [] }) {
  const all = (k) => parts.flatMap((p) => p[k]);
  const pathTags = (list) => list.map((d) => `<path d="${d}"/>`).join('');
  return {
    title,
    seed,
    washes: [...washes, ...all('washes'), ...after],
    whites: [whites, ...all('whites')].filter(Boolean).join(''),
    lines: pathTags([...lines, ...all('lines')]),
    fine: pathTags([...fine, ...all('fine')]),
    once,
    fills: fills + pathTags(all('fills')),
    glints: glints + pathTags(all('glints')),
  };
}

// ---------------------------------------------------------------------------------------------
// Kangaroo's head, the same in every picture: origin where the neck joins, long soft snout to the
// right, two tall ears, a woolly tuft between them.
const kHead = 'M-6 -6C-4 -16 6 -22 18 -21C28 -20 36 -13 44 -9C50 -6 50 2 45 4C38 7 28 8 18 9C8 10 -2 8 -6 2';
const kEarBack = 'M0 -16C-8 -28 -10 -42 -5 -49C3 -45 9 -32 8 -20';
const kEarFront = 'M8 -20C9 -33 15 -46 22 -48C27 -40 23 -29 16 -20';
const kInnerEars = 'M1 -20C-3 -28 -4 -38 -3 -43C2 -38 5 -30 5 -22ZM11 -22C12 -31 16 -40 20 -42C22 -36 19 -28 14 -22Z';
const kTuft = 'M4 -20q1 -6 5 -3q2 -6 6 -1';
const kMouth = 'M33 5Q39 7 44 3';
const kSmile = 'M30 4Q38 9 45 3';
const kCheek = dot(29, -1, 4);
const kEye = dot(24, -10, 4, 4.4);

/**
 * Kangaroo's head. eye: 'open' (bright), 'proud' (shut, very pleased with himself) or 'tired'
 * (droopy lid). smile: a big pleased smile instead of the little mouth.
 */
/**
 * Kangaroo's scruff: from a point on the top of his back (top) up to the back of his head, wherever
 * headT puts it, with a wash that fills the gap down to a point inside the chest (front).
 */
function neck(headT, top, front) {
  const [hx, hy] = at(headT, -6, -6);
  const [bx, by] = at(headT, -6, 2);
  return {
    line: `M${top[0]} ${top[1]}Q${f((top[0] + hx) / 2)} ${f(Math.min(top[1], hy) - 2)} ${f(hx)} ${f(hy)}`,
    wash: `M${top[0]} ${top[1] + 2}L${f(hx)} ${f(hy)}L${f(bx + 4)} ${f(by + 2)}L${front[0]} ${front[1]}Z`,
  };
}

export function kangarooHead({ eye = 'open', smile = false } = {}) {
  const fine = [kTuft, smile ? kSmile : kMouth];
  const washes = [
    { c: PAL.grey, o: 0.68, d: kHead + 'Z' + kEarBack + 'Z' + kEarFront + 'Z' },
    { c: PAL.rose, o: 0.6, d: kInnerEars },
    { c: PAL.rose, o: 0.5, d: kCheek },
  ];
  const whites = [];
  const fills = [dot(46.5, -3, 2.6)];
  const glints = [];
  if (eye === 'open') {
    fine.push(kEye, 'M19 -17q5 -3 10 0');
    whites.push(kEye);
    fills.push(dot(25, -9.5, 2.3));
    glints.push(dot(25.7, -10.4, 0.8));
  } else if (eye === 'proud') {
    fine.push('M19 -10q5 -4 10 0M28 -10l2 -2M19 -17q5 -4 10 -1');
  } else {
    // tired: a heavy lid over the top half, the pupil peeping out below
    const lid = 'M20 -10C20 -15 28 -15 28 -10Z';
    fine.push(kEye, 'M19.5 -10L28.5 -10', 'M18 -15q5 1 11 4');
    whites.push(kEye);
    washes.push({ c: PAL.slate, o: 0.45, d: lid });
    fills.push(dot(24.5, -7.6, 1.9));
    glints.push(dot(25.1, -8.3, 0.6));
  }
  return { lines: [kHead, kEarBack, kEarFront], fine, washes, whites, fills, glints };
}

// ---------------------------------------------------------------------------------------------
// The old Kangaroo: a woolly grey barrel on four short legs, all the same size, with a thin tail
// like a piece of string. legs = [hind far, hind near, fore far, fore near] angles in degrees
// (0 = straight down, positive = swung forwards), or [angle, dx, dy] to move a leg's root. headT places the head in body coordinates.
const oldBody = ellipse(0, -34, 36, 18, 24, 8);
const oldBodyLine = wool(oldBody, 1.6);
const oldCurls = curls([[-20, -40], [-6, -46], [10, -40], [-12, -30], [4, -28], [18, -32], [-26, -28]]);

export function oldKangaroo({ legs = [0, 0, 0, 0], headT = 'translate(30 -48) rotate(-6)', eye = 'open', smile = false, tail = 'wavy' } = {}) {
  // each leg is an angle, or [angle, dx, dy] to move its root along the body (a paw lifted high)
  const [hf, hn, ff, fn] = legs.map((l) => (Array.isArray(l) ? l : [l, 0, 0]));
  const lg = (x, y, [a, dx, dy], w) => leg(x + dx, y + dy, a, 22, w);
  const far = [lg(-12, -24, hf, 11), lg(26, -26, ff, 11)];
  const near = [lg(-24, -24, hn, 12), lg(14, -24, fn, 12)];
  const tailLine = {
    wavy: 'M-35 -38C-46 -42 -50 -30 -58 -32C-66 -34 -66 -44 -72 -46C-76 -47 -79 -45 -80 -42',
    // streaming out behind him as he runs
    flying: 'M-35 -40C-44 -48 -50 -58 -58 -58C-66 -58 -66 -50 -72 -52C-76 -53 -78 -58 -78 -62',
  }[tail];
  const nk = neck(headT, [8, -51], [30, -40]);
  const body = {
    lines: [...far, ...near, oldBodyLine, nk.line],
    fine: [oldCurls, tailLine],
    washes: [
      { c: PAL.grey, o: 0.55, d: far.join('Z') + 'Z' },
      { c: PAL.slate, o: 0.18, d: far.join('Z') + 'Z' },
      { c: PAL.grey, o: 0.6, d: oldBodyLine + nk.wash },
      // each leg in its own wash, so where they overlap the body they do not cancel it out
      ...near.map((l) => ({ c: PAL.grey, o: 0.6, d: l + 'Z' })),
    ],
  };
  return join(body, place(kangarooHead({ eye, smile }), headT));
}

// ---------------------------------------------------------------------------------------------
// The new Kangaroo: the same woolly grey body, now pear-shaped and upright, with long strong back
// legs, little forearms and a big thick tail. pose: 'stand' (sitting up on his tail like a stool)
// or 'leap' (back legs and tail stretched out behind).
const newBody = [
  [14, -100], [22, -92], [24, -80], [24, -68], [22, -56], [18, -44], [12, -34], [2, -26], [-10, -22], [-22, -24],
  [-30, -32], [-32, -44], [-30, -56], [-24, -68], [-16, -80], [-8, -92], [2, -100],
];
const newBodyLine = wool(newBody, 1.6);
const newCurls = curls([[-18, -46], [-6, -58], [6, -48], [-20, -34], [-4, -36], [8, -72], [-8, -76], [12, -86]]);

export function newKangaroo({ pose = 'stand', headT = 'translate(12 -98) rotate(-8)', eye = 'open', smile = false } = {}) {
  const leap = pose === 'leap';
  const thigh = 'M-30 -54C-34 -36 -22 -24 -6 -26C4 -30 8 -44 0 -56';
  // every limb starts on the edge of the body, so no ink runs across his woolly middle
  const hind = leap
    ? limb([[-22, -26, 20], [-36, -14, 17], [-50, -4, 14], [-66, 8, 11], [-88, 20, 10]])
    : limb([[-20, -24, 18], [-24, -14, 16], [-24, -7, 13], [0, -6, 11], [28, -5, 9]]);
  const farHind = leap
    ? limb([[-8, -24, 16], [-22, -12, 14], [-38, 0, 11], [-54, 12, 9], [-72, 26, 8]])
    : limb([[-4, -24, 16], [-8, -14, 14], [-8, -7, 11], [12, -6, 9], [36, -6, 7]]);
  const tail = leap
    ? limb([[-30, -42, 22], [-48, -42, 19], [-70, -38, 13], [-92, -30, 8], [-112, -20, 4]])
    : limb([[-28, -32, 22], [-38, -16, 19], [-52, -5, 14], [-72, -1, 9], [-94, 0, 4]]);
  const arms = leap
    ? [limb([[21, -72, 8], [30, -66, 7], [38, -58, 5]]), limb([[22, -80, 7], [33, -76, 6], [41, -70, 5]])]
    : [limb([[21, -70, 8], [27, -62, 7], [31, -54, 5]]), limb([[22, -78, 7], [31, -70, 6], [35, -62, 5]])];
  const nk = neck(headT, [-2, -98], [16, -88]);
  const pouchLine = 'M8 -50C14 -48 18 -44 18 -40';
  const body = {
    lines: [farHind, tail, hind, newBodyLine, nk.line, arms[0], arms[1]],
    fine: [newCurls, thigh, pouchLine],
    washes: [
      { c: PAL.grey, o: 0.5, d: farHind + 'Z' + arms[1] + 'Z' },
      { c: PAL.slate, o: 0.25, d: farHind + 'Z' },
      { c: PAL.grey, o: 0.6, d: newBodyLine + nk.wash },
      { c: PAL.grey, o: 0.6, d: tail + 'Z' },
      { c: PAL.grey, o: 0.6, d: hind + 'Z' + arms[0] + 'Z' },
    ],
  };
  return join(body, place(kangarooHead({ eye, smile }), headT));
}

// ---------------------------------------------------------------------------------------------
// Yellow-Dog Dingo: a lean yellow-ochre dog with pointed ears, a pale muzzle and a big friendly grin.
const dHead = 'M-4 -6C-2 -16 8 -21 18 -19C24 -18 28 -15 34 -13L45 -11C50 -10 51 -4 47 -2C41 3 31 6 21 6C11 7 0 6 -4 2';
const dEars = 'M2 -14L1 -32L12 -19M11 -19L17 -34L23 -17';
const dInnerEars = 'M4 -17L4 -27L9 -20ZM14 -20L17 -29L20 -18Z';
const dGrin = 'M47 -2C42 2 33 2 24 -1q-3 -1 -4 -5';
const dTongue = 'M32 1C31 9 34 14 39 13C43 12 42 6 40 1Z';
const dMuzzle = 'M24 -1C33 2 42 2 47 -2C42 3 31 6 21 6C18 5 20 1 24 -1Z';
const dEye = dot(22, -11, 3.2, 3.5);

export function dingoHead({ eye = 'open', tongueOut = false } = {}) {
  const tongue = tongueOut ? 'M32 1C31 14 34 22 40 21C45 20 44 8 40 1Z' : dTongue;
  const fine = [dGrin, tongue, 'M17 -17q5 -3 10 1', ...(tongueOut ? ['M36 2l0 12'] : [])];
  const whites = [dMuzzle];
  const fills = [dot(48, -7, 2.4)];
  const glints = [];
  if (eye === 'open') {
    fine.push(dEye);
    whites.push(dEye);
    fills.push(dot(23, -10.5, 1.9));
    glints.push(dot(23.6, -11.3, 0.6));
  } else {
    fine.push('M18 -10q4 3 8 0');
  }
  return {
    lines: [dHead, dEars],
    fine,
    washes: [
      { c: PAL.ochre, o: 0.8, d: dHead + 'Z' + 'M2 -14L1 -32L12 -19ZM11 -19L17 -34L23 -17Z' },
      { c: PAL.terracotta, o: 0.45, d: dInnerEars },
      { c: PAL.rose, o: 0.9, d: tongue },
    ],
    whites,
    fills,
    glints,
  };
}

/**
 * Yellow-Dog Dingo, facing right, feet at y = 0. pose: 'run' (stretched out at full gallop),
 * 'stand' or 'flop' (lying flat out, tired). headTurn tips his head up (negative) or down.
 */
export function dingo({ pose = 'run', eye = 'open', tongueOut = false, headTurn = 0 } = {}) {
  const flop = pose === 'flop';
  const by = flop ? -10 : -34;
  const bodyLine = `M${-30} ${by - 2}C${-16} ${by - 12} ${8} ${by - 12} ${22} ${by - 6}C${30} ${by - 2} ${30} ${by + 8} ${20} ${by + 10}C${4} ${by + 12} ${-18} ${by + 12} ${-28} ${by + 8}C${-34} ${by + 5} ${-34} ${by} ${-30} ${by - 2}Z`;
  let legs;
  let headT;
  let tail;
  if (pose === 'run') {
    legs = {
      far: [limb([[-18, by + 6, 9], [-34, by + 18, 7], [-48, by + 28, 6]]), limb([[14, by + 6, 8], [30, by + 16, 7], [44, by + 22, 6]])],
      near: [limb([[-24, by + 4, 10], [-40, by + 20, 7], [-56, by + 30, 6]]), limb([[18, by + 4, 9], [34, by + 18, 7], [50, by + 26, 6]])],
    };
    headT = `translate(22 ${by - 8}) rotate(4)`;
    tail = limb([[-30, by - 2, 7], [-44, by - 6, 9], [-58, by - 12, 8], [-68, by - 14, 4]]);
  } else if (pose === 'stand') {
    legs = {
      far: [leg(-16, by + 6, 2, 30, 8), leg(14, by + 6, -2, 30, 8)],
      near: [leg(-22, by + 6, -4, 30, 9), leg(20, by + 6, 4, 30, 9)],
    };
    headT = `translate(22 ${by - 8}) rotate(-4)`;
    tail = limb([[-30, by - 2, 7], [-42, by - 12, 9], [-48, by - 24, 8], [-46, by - 34, 4]]);
  } else {
    // flopped flat: only the near paws show, stretched out ahead and behind, chin on the ground
    legs = {
      far: [],
      near: [limb([[-24, by + 6, 10], [-44, by + 9, 8], [-62, by + 9, 7]]), limb([[16, by + 6, 9], [36, by + 9, 8], [56, by + 9, 7]])],
    };
    headT = `translate(24 ${by - 4}) rotate(8)`;
    tail = limb([[-30, by, 7], [-46, by + 4, 9], [-62, by + 6, 8], [-76, by + 8, 4]]);
  }
  const body = {
    lines: [...legs.far, tail, bodyLine, ...legs.near],
    fine: [`M${-10} ${by + 8}C${-4} ${by + 11} ${6} ${by + 11} ${12} ${by + 8}`],
    washes: [
      ...(legs.far.length
        ? [
            { c: PAL.ochre, o: 0.6, d: legs.far.join('Z') + 'Z' },
            { c: PAL.terracotta, o: 0.2, d: legs.far.join('Z') + 'Z' },
          ]
        : []),
      { c: PAL.ochre, o: 0.8, d: bodyLine },
      { c: PAL.ochre, o: 0.8, d: tail + 'Z' },
      ...legs.near.map((l) => ({ c: PAL.ochre, o: 0.8, d: l + 'Z' })),
      { c: PAL.terracotta, o: 0.3, d: `M-30 ${by - 2}C-16 ${by - 12} 8 ${by - 12} 22 ${by - 6}C8 ${by - 4} -16 ${by - 4} -30 ${by - 2}Z` },
    ],
  };
  return join(body, place(dingoHead({ eye, tongueOut }), `${headT} rotate(${headTurn})`));
}
