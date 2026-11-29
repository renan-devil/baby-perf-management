import { PAL, rng, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { heart, sparkles, star5, tear, twinkle } from '../cinderella/characters.mjs';

// Beauty and the Beast: the characters and props shared by the ten pictures, drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture. Standing characters have their feet at y = 0 and face us; their eyes look
// left or right (look).

export { at, compose, dot, f, heart, limb, merge, oval, place, sparkles, star5, tear, twinkle };

const Z = (d) => `${d}Z`;

/** A shaggy outline: an ellipse (cx, cy, rx, ry) with n soft bumps of height amp, closed. */
export function shag(cx, cy, rx, ry, n, amp, seed = 5, from = 0, to = 360) {
  const r = rng(seed);
  const full = to - from >= 360;
  const pts = [];
  const count = full ? n : n + 1;
  for (let i = 0; i < count; i++) {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, a]);
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const segs = full ? pts.length : pts.length - 1;
  for (let i = 0; i < segs; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    const am = (p[2] + q[2] + (full && i === pts.length - 1 ? 2 * Math.PI : 0)) / 2;
    const k = amp * (0.7 + r() * 0.6);
    const mx = cx + Math.cos(am) * (rx + k);
    const my = cy + Math.sin(am) * (ry + k);
    d += `Q${f(mx)} ${f(my)} ${f(q[0])} ${f(q[1])}`;
  }
  return full ? `${d}Z` : d;
}

/** An arm (limb along pts) with a round hand; sleeve: wash colours; cuff: a band of colour by the hand. */
function arm(pts, sleeve, { hand = 4.2, skin = { c: PAL.rose, o: 0.55 }, cuff, paw = false } = {}) {
  const [x, y] = pts[pts.length - 1];
  const [px, py, pw] = pts[pts.length - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.7, (hand * 0.9) / l);
  const ex = x - (x - px) * k;
  const ey = y - (y - py) * k;
  const d = limb([...pts.slice(0, -1), [f(ex), f(ey), pts[pts.length - 1][2]]]);
  const h = dot(x, y, hand);
  const out = { lines: [d], fine: [h], washes: [...sleeve.map((w) => ({ ...w, d: Z(d) })), ...(skin ? [{ ...skin, d: h }] : [])] };
  if (cuff) {
    const t = 0.32;
    const cx = ex - (ex - px) * t;
    const cy = ey - (ey - py) * t;
    const c = limb([[f(cx), f(cy), pw + 2.5], [f(ex), f(ey), pw + 2.5]]);
    out.fine.push(Z(c));
    out.washes.push({ ...cuff, d: Z(c) });
  }
  if (paw) {
    // claws: three little strokes on the far side of the paw
    const ux = (x - px) / l;
    const uy = (y - py) / l;
    for (const s of [-0.5, 0, 0.5]) {
      const bx = x + ux * hand * 0.7 - uy * hand * s;
      const by = y + uy * hand * 0.7 + ux * hand * s;
      out.fine.push(`M${f(bx)} ${f(by)}l${f(ux * 2.6)} ${f(uy * 2.6)}`);
    }
  }
  return out;
}

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. look: -1, 0 or 1; up: 1 or -1. mood: happy (dot
 * eyes, smile), smile (eyes shut in a pleased curve), sad (eyes shut, brows up, tears), worried (wide
 * eyes, brows up, wobbly mouth), wow (wide eyes, "o" mouth), sleep (eyes shut, a small calm mouth),
 * talk (dot eyes, a little open smile).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4, look = 0, up = 0, tears = true, mouth = true }) {
  const fine = [];
  const mfine = mouth ? fine : [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const dx = look * 1.3;
  const dy = -up * 1.5;
  const pupils = (rr) => {
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.5, ey + dy - 0.6, 0.5), dot(ex + dx - 0.5, ey + dy - 0.6, 0.5));
  };
  if (mood === 'smile') {
    fine.push(`M${-ex - 3} ${ey + 1}q3 -3.4 6 0M${ex - 3} ${ey + 1}q3 -3.4 6 0`);
    mfine.push(`M${-w} ${my - 0.5}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'sleep') {
    fine.push(`M${-ex - 3} ${ey}q3 2.6 6 0M${ex - 3} ${ey}q3 2.6 6 0`);
    mfine.push(`M${-w * 0.5} ${my + 0.5}q${w * 0.5} 1.6 ${w} 0`);
  } else if (mood === 'sad') {
    fine.push(`M${-ex - 3} ${ey - 0.5}q3 2.6 6 0M${ex - 3} ${ey - 0.5}q3 2.6 6 0`);
    fine.push(`M${-ex - 3.5} ${ey - 4}L${-ex + 3} ${ey - 6.5}M${ex + 3.5} ${ey - 4}L${ex - 3} ${ey - 6.5}`);
    mfine.push(`M${-w * 0.8} ${my + 2}q${w * 0.8} -3.5 ${w * 1.6} 0`);
    if (tears) {
      const t = [tear(-ex - 1, ey + 2.5, 0.8), tear(ex + 1, ey + 2.5, 0.8)].join('');
      fine.push(t);
      washes.push({ c: PAL.sky, o: 1, d: t });
    }
  } else if (mood === 'wow' || mood === 'worried') {
    const rw = 3.2;
    whites.push(dot(-ex, ey, rw), dot(ex, ey, rw));
    fine.push(dot(-ex, ey, rw), dot(ex, ey, rw));
    pupils(1.5);
    if (mood === 'worried') {
      fine.push(`M${-ex - 4} ${ey - 5}l7 -2.6M${ex + 4} ${ey - 5}l-7 -2.6`);
      mfine.push(`M${-w + 1} ${my + 1}q${(w - 1) / 2} -2.5 ${w - 1} 0q${(w - 1) / 2} 2.5 ${w - 1} 0`);
    } else {
      fine.push(`M${-ex - 3} ${ey - 6}q3 -2.4 6 0M${ex - 3} ${ey - 6}q3 -2.4 6 0`);
      const o = oval(0, my + 2, 2.4, 3);
      if (mouth) {
        fine.push(o);
        washes.push({ c: PAL.red, o: 0.8, d: o });
      }
    }
  } else if (mood === 'talk') {
    pupils(r);
    const m = `M${-w} ${my}C${-w * 0.6} ${my + 5} ${w * 0.6} ${my + 5} ${w} ${my}C${w * 0.5} ${my + 1} ${-w * 0.5} ${my + 1} ${-w} ${my}Z`;
    if (mouth) {
      fine.push(m);
      washes.push({ c: PAL.red, o: 0.7, d: m });
    }
  } else {
    pupils(r);
    mfine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes, whites };
}

// =============================================================================================
// BEAUTY (feet at 0,0), about 120 tall: a young girl with long dark-brown hair falling to her
// shoulders, a little red ribbon in it, rosy cheeks, and a simple sky-blue dress with long sleeves,
// a white collar and a slate sash. Head at B_HEAD; arms from the shoulders (±12,-80).
// The same drawing, with other colours, gives her two big sisters (dress, hair, ribbon).
// kneel: kneeling, her skirt spread on the ground (head 34 lower). upper: only the part above
// y = -48 (behind a table).
// =============================================================================================
export const B_HEAD = [0, -98];
export const B_ARMS = {
  down: [
    [[-12, -80, 7], [-17, -68, 6.5], [-20, -56, 6.5], [-20, -50, 6.5]],
    [[12, -80, 7], [17, -68, 6.5], [20, -56, 6.5], [20, -50, 6.5]],
  ],
  // waving with her right hand (on our left)
  wave: [
    [[-12, -80, 7], [-24, -84, 6.5], [-30, -98, 6.5], [-32, -106, 6.5]],
    [[12, -80, 7], [17, -68, 6.5], [20, -56, 6.5], [20, -50, 6.5]],
  ],
};
const DARK_HAIR = [
  { c: PAL.slate, o: 0.9 },
  { c: PAL.terracotta, o: 0.55 },
];
export function beautyHead({ mood = 'happy', look = 0, up = 0, hair = DARK_HAIR, ribbon = PAL.red, tears = true } = {}) {
  const face = 'M-12 -2C-12.4 9 -6.5 14 0 14C6.5 14 12.4 9 12 -2';
  const faceFill = `${face}C10 -8 6 -10 0 -8C-5 -10 -10 -8 -12 -2Z`;
  // hair: a cap with a side parting, and a long lock falling on each side of the face
  const cap = 'M-13 3C-16 -13 -9 -20 0 -20C9 -20 16 -13 13 3C11 -5 7 -9 2 -9C-2 -12 -9 -8 -13 3Z';
  const lockL = 'M-13 1C-18 9 -19 19 -16 27C-12 28 -9 26 -8 22C-11 17 -12.5 10 -12.4 4Z';
  const lockR = 'M13 1C18 9 19 19 16 27C12 28 9 26 8 22C11 17 12.5 10 12.4 4Z';
  const bow = 'M-12 -12C-18 -18 -21 -12 -16 -9C-20 -6 -16 -1 -12 -8Z';
  const m = faceMarks({ mood, ex: 4.6, ey: 0, my: 7, r: 1.7, w: 3.6, look, up, tears });
  return {
    lines: [face, cap, lockL, lockR, bow],
    fine: ['M2 -9q-1 -5 -3 -9', 'M-15 12q-1 6 0 10M15 12q1 6 0 10', 'M0.5 2.4c1.5 1.1 1.5 2.3 -0.5 2.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: faceFill },
      ...hair.map((h) => ({ ...h, d: `${cap}${lockL}${lockR}` })),
      { c: ribbon, o: 0.95, d: bow },
      { c: PAL.rose, o: mood === 'sad' ? 0.85 : 0.7, d: dot(-8, 5, 2.4) + dot(8, 5, 2.4) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export function beauty({ mood = 'happy', look = 0, up = 0, tilt = 0, arms = B_ARMS.down, kneel = false, upper = false, dress = PAL.sky, hair = DARK_HAIR, ribbon = PAL.red, sash = PAL.slate, tears = true } = {}) {
  const parts = [];
  const dy = kneel ? 34 : 0;
  const lift = (pts) => pts.map(([x, y, w]) => [x, y + dy, w]);
  const dressCol = [{ c: dress, o: 0.9 }];
  let body;
  if (upper) body = 'M-8 -84C-14 -82 -16 -76 -16 -68C-16 -62 -17 -54 -18 -48L18 -48C17 -54 16 -62 16 -68C16 -76 14 -82 8 -84';
  else if (kneel) body = 'M-8 -50C-14 -48 -16 -42 -16 -34C-16 -28 -18 -22 -22 -16C-32 -12 -40 -6 -42 -1C-20 3 20 3 42 -1C40 -6 32 -12 22 -16C18 -22 16 -28 16 -34C16 -42 14 -48 8 -50';
  else body = 'M-8 -84C-14 -82 -16 -76 -16 -68C-16 -60 -18 -50 -20 -40C-22 -28 -26 -16 -30 -6C-10 -1 10 -1 30 -6C26 -16 22 -28 20 -40C18 -50 16 -60 16 -68C16 -76 14 -82 8 -84';
  const fill = Z(body);
  const sashD = `M-16 ${-62 + dy}C-5 ${-59 + dy} 5 ${-59 + dy} 16 ${-62 + dy}L16.4 ${-56 + dy}C5 ${-53 + dy} -5 ${-53 + dy} -16.4 ${-56 + dy}Z`;
  const folds = kneel ? 'M-10 -14q-10 6 -20 12M0 -14l0 14M10 -14q10 6 20 12' : upper ? '' : 'M-8 -50q-6 20 -14 42M8 -50q6 20 14 42';
  if (!upper && !kneel) {
    const shoes = 'M-14 -4C-20 -4 -21 1 -17 1L-8 1L-8 -4ZM14 -4C20 -4 21 1 17 1L8 1L8 -4Z';
    parts.push({ lines: [shoes], washes: [{ c: PAL.slate, o: 0.85, d: shoes }] });
  }
  parts.push({
    lines: [body],
    fine: [folds, sashD].filter(Boolean),
    washes: [...dressCol.map((w) => ({ ...w, d: fill })), { c: sash, o: 0.85, d: sashD }],
  });
  parts.push(...arms.map((p) => arm(lift(p), dressCol, { hand: 3.8 })));
  const collar = `M-8 ${-84 + dy}C-6 ${-77 + dy} -1 ${-77 + dy} 0 ${-81 + dy}C1 ${-77 + dy} 6 ${-77 + dy} 8 ${-84 + dy}C4 ${-85 + dy} -4 ${-85 + dy} -8 ${-84 + dy}Z`;
  parts.push({ fine: [collar], whites: [collar] });
  parts.push(place(beautyHead({ mood, look, up, hair, ribbon, tears }), `translate(${B_HEAD[0]} ${B_HEAD[1] + dy}) rotate(${tilt})`));
  return merge(...parts);
}
/** The two big sisters: Beauty's drawing in grander colours. */
export const SISTERS = {
  rose: { dress: PAL.rose, hair: [{ c: PAL.ochre, o: 0.95 }], ribbon: PAL.green, sash: PAL.ochre },
  ochre: { dress: PAL.ochre, hair: [{ c: PAL.terracotta, o: 0.85 }], ribbon: PAL.sky, sash: PAL.red },
};

// =============================================================================================
// THE FATHER (feet at 0,0), about 132 tall: an old merchant with a big grey beard and moustache,
// bushy grey brows, a round rosy nose and a wide slate hat with a terracotta band; a long green coat
// with ochre buttons and a terracotta belt, slate breeches and terracotta boots. Head at F_HEAD;
// arms from the shoulders (±17,-94). hat: 'hat', 'none' or 'night' (a red nightcap, for bed).
// legs: centrelines of the legs from the hips, each ending in a boot (default: standing).
// upper: no legs (riding or sitting behind something).
// =============================================================================================
export const F_HEAD = [0, -112];
export const F_ARMS = {
  down: [
    [[-17, -94, 9], [-23, -80, 8.5], [-25, -66, 8.5], [-25, -60, 8.5]],
    [[17, -94, 9], [23, -80, 8.5], [25, -66, 8.5], [25, -60, 8.5]],
  ],
};
export function fatherHead({ mood = 'happy', look = 0, up = 0, hat = 'hat' } = {}) {
  const face = 'M-12 -4C-13 4 -12.5 8 -12 10M12 -4C13 4 12.5 8 12 10';
  const faceFill = 'M-12 -4C-13 4 -12.5 8 -12 10L12 10C12.5 8 13 4 12 -4C8 -9 -8 -9 -12 -4Z';
  const beard = 'M-12.5 2C-15 12 -11 22 0 27C11 22 15 12 12.5 2C10 8 6 10 0 9C-6 10 -10 8 -12.5 2Z';
  const tache = 'M-8 8C-5 4 -1 5 0 6.5C1 5 5 4 8 8C5 9.5 2 9 0 8C-2 9 -5 9.5 -8 8Z';
  const brows = 'M-9 -6q4 -3 7 -0.5M9 -6q-4 -3 -7 -0.5';
  const nose = oval(0, 3.4, 2.6, 2.4);
  // the beard and moustache hide his mouth
  const m = faceMarks({ mood, ex: 5, ey: -1, my: 12, r: 1.6, w: 3, look, up, mouth: false });
  const keep = m.fine;
  const parts = [
    {
      lines: [face, beard],
      fine: [tache, brows, nose, 'M-6 14q2 4 1 8M5 15q-1 4 0 7M0 16l0 6', ...keep],
      washes: [
        { c: PAL.rose, o: 0.32, d: faceFill },
        { c: PAL.grey, o: 0.9, d: `${beard}${tache}` },
        { c: PAL.rose, o: 0.85, d: nose },
        { c: PAL.rose, o: 0.5, d: dot(-8.5, 3.5, 2.3) + dot(8.5, 3.5, 2.3) },
        ...m.washes,
      ],
      whites: m.whites,
      fills: m.fills,
      glints: m.glints,
    },
  ];
  const tufts = 'M-12 -5C-17 -3 -17 3 -13.5 6M12 -5C17 -3 17 3 13.5 6';
  if (hat === 'hat') {
    const brim = 'M-25 -8C-20 -14 20 -14 25 -8C22 -4 -22 -4 -25 -8Z';
    const crown = 'M-13 -11C-14 -22 -9 -28 0 -28C9 -28 14 -22 13 -11';
    const band = 'M-13.2 -16C-5 -18 5 -18 13.2 -16L13 -11.5C5 -13.5 -5 -13.5 -13 -11.5Z';
    parts.push({
      lines: [brim, crown],
      fine: [tufts, band],
      washes: [
        { c: PAL.slate, o: 0.9, d: `${brim}${Z(crown)}` },
        { c: PAL.terracotta, o: 0.9, d: band },
        { c: PAL.grey, o: 0.9, d: 'M-12 -5C-17 -3 -17 3 -13.5 6L-12 -4ZM12 -5C17 -3 17 3 13.5 6L12 -4Z' },
      ],
    });
  } else if (hat === 'night') {
    const cap = 'M-14 -2C-16 -14 -8 -20 2 -20C10 -20 18 -24 26 -18C30 -15 28 -10 24 -12C20 -14 16 -12 14 -2C6 -5 -6 -5 -14 -2Z';
    const pom = dot(27, -14, 3.4);
    parts.push({ lines: [cap], fine: [pom, tufts], washes: [{ c: PAL.red, o: 0.8, d: cap }], whites: [pom] });
  } else {
    const top = 'M-12 -4C-12 -14 -6 -18 0 -18C6 -18 12 -14 12 -4';
    parts.push({ lines: [top], fine: [tufts, 'M-3 -18q1 -4 4 -5M2 -18q2 -3 5 -3'], washes: [{ c: PAL.rose, o: 0.3, d: Z(top) }, { c: PAL.grey, o: 0.9, d: 'M-12 -5C-17 -3 -17 3 -13.5 6L-12 -4ZM12 -5C17 -3 17 3 13.5 6L12 -4Z' }] });
  }
  return merge(...parts);
}
export const F_LEGS = {
  stand: [
    [[-9, -28, 10], [-9, -8, 9]],
    [[9, -28, 10], [9, -8, 9]],
  ],
};
/** A boot: ankle at (0,0), toe to the right (flip with scale(-1 1)). */
function boot() {
  const d = 'M-6 -10L-6 2L13 2C15 2 15 -3 10 -4L6 -5L6 -10Z';
  return { lines: [d], washes: [{ c: PAL.terracotta, o: 0.9, d }] };
}
export function father({ mood = 'happy', look = 0, up = 0, tilt = 0, arms = F_ARMS.down, legs = F_LEGS.stand, upper = false, hat = 'hat' } = {}) {
  const parts = [];
  if (!upper) {
    for (const [i, l] of legs.entries()) {
      const d = limb(l);
      parts.push({ lines: [d], washes: [{ c: PAL.slate, o: 0.7, d: Z(d) }] });
      const [x, y] = l[l.length - 1];
      const [px] = l[l.length - 2];
      const dir = Math.abs(x - px) < 2 ? (i ? 1 : -1) : Math.sign(x - px);
      parts.push(place(boot(), `translate(${x} ${y + 6}) scale(${dir * 0.75} 0.75)`));
    }
  }
  // the coat's neckline follows the bottom of the beard
  const coat = 'M-13 -98C-10 -92 -5 -86 0 -85C5 -86 10 -92 13 -98C22 -96 24 -86 24 -74C24 -60 25 -44 28 -26C10 -21 -10 -21 -28 -26C-25 -44 -24 -60 -24 -74C-24 -86 -22 -96 -13 -98Z';
  const belt = 'M-24.2 -62C-8 -58 8 -58 24.2 -62L24.4 -56C8 -52 -8 -52 -24.4 -56Z';
  const buttons = [-76, -68, -48, -38].map((y) => oval(0, y, 1.8, 1.8)).join('');
  parts.push({
    lines: [coat],
    fine: ['M0 -85L0 -23', belt, buttons, 'M-14 -46q-2 8 -6 16M14 -46q2 8 6 16'],
    washes: [
      { c: PAL.green, o: 0.85, d: coat },
      { c: PAL.terracotta, o: 0.9, d: belt },
      { c: PAL.ochre, o: 1, d: buttons },
    ],
  });
  parts.push(...arms.map((a) => arm(a, [{ c: PAL.green, o: 0.85 }], { hand: 4.4 })));
  parts.push(place(fatherHead({ mood, look, up, hat }), `translate(${F_HEAD[0]} ${F_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

// =============================================================================================
// THE BEAST (feet at 0,0), about 190 tall and broad: a great shaggy mane of ochre and terracotta
// fur all round his face, two small curled grey horns, a cream muzzle with a big dark nose, two
// little white tusks and kind round eyes under bushy brows; a fine red coat with ochre trim and
// buttons, a white cravat, slate breeches and big furry ochre feet and paws with little claws.
// Head at BT_HEAD; arms from the shoulders (±32,-122).
// mood: gentle, happy, roar (big wide eyes and an open mouth, not too fierce), sad, sleep.
// The prince wears the very same coat (beastCoat), smaller.
// =============================================================================================
export const BT_HEAD = [0, -152];
export const BT_ARMS = {
  down: [
    [[-32, -122, 15], [-41, -102, 14], [-44, -82, 13], [-44, -72, 13]],
    [[32, -122, 15], [41, -102, 14], [44, -82, 13], [44, -72, 13]],
  ],
};
const FUR = [
  { c: PAL.ochre, o: 0.95 },
  { c: PAL.terracotta, o: 0.55 },
];
export function beastHead({ mood = 'gentle', look = 0, up = 0 } = {}) {
  const mane = shag(0, 2, 33, 31, 15, 7, 11);
  const face = shag(0, 4, 20, 20, 11, 2.6, 4);
  const muzzle = 'M-13 10C-14 2 -7 -1 0 1C7 -1 14 2 13 10C12 18 6 21 0 21C-6 21 -12 18 -13 10Z';
  const hornL = 'M-15 -22C-24 -28 -28 -40 -22 -48C-20 -42 -16 -36 -8 -30Z';
  const hornR = 'M15 -22C24 -28 28 -40 22 -48C20 -42 16 -36 8 -30Z';
  const nose = 'M-6 4C-6 0.5 6 0.5 6 4C6 7 2 8.6 0 8.6C-2 8.6 -6 7 -6 4Z';
  const ex = 9;
  const ey = -5;
  const fine = ['M-15 -8q2 -4 0 -9M15 -8q-2 -4 0 -9M-26 -14q3 3 2 8M26 -14q-3 3 -2 8M-24 14q4 1 6 5M24 14q-4 1 -6 5M-6 -22q2 3 1 6M5 -22q-1 3 0 6'];
  const fills = [nose];
  const glints = [dot(-2.2, 3, 1.1)];
  const whites = [];
  const washes = [];
  const dx = look * 1.6;
  const dy = -up * 1.6;
  const eyes = (r, rw = 0) => {
    if (rw) {
      whites.push(dot(-ex, ey, rw), dot(ex, ey, rw));
      fine.push(dot(-ex, ey, rw), dot(ex, ey, rw));
    }
    fills.push(dot(-ex + dx, ey + dy, r), dot(ex + dx, ey + dy, r));
    glints.push(dot(-ex + dx - 0.7, ey + dy - 0.8, 0.7), dot(ex + dx - 0.7, ey + dy - 0.8, 0.7));
  };
  const tusks = 'M-6 15.5L-4.6 10.6L-3 15.4ZM6 15.5L4.6 10.6L3 15.4Z';
  if (mood === 'roar') {
    eyes(1.7, 4.2);
    fills.push(`M${-ex - 7} ${ey - 10}L${-ex + 5} ${ey - 6}L${-ex + 4.4} ${ey - 4}L${-ex - 7} ${ey - 7.6}ZM${ex + 7} ${ey - 10}L${ex - 5} ${ey - 6}L${ex - 4.4} ${ey - 4}L${ex + 7} ${ey - 7.6}Z`);
    const mouth = 'M-10 10.5C-11 25 11 25 10 10.5C5 13 -5 13 -10 10.5Z';
    const teeth = 'M-8 11.6L-6.2 16.4L-4.4 12.4ZM8 11.6L6.2 16.4L4.4 12.4Z';
    fine.push('M0 8.6L0 11.6', mouth, teeth);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
    whites.push(teeth);
  } else if (mood === 'sad' || mood === 'sleep') {
    fine.push(`M${-ex - 3.5} ${ey}q3.5 3 7 0M${ex - 3.5} ${ey}q3.5 3 7 0`);
    if (mood === 'sad') fine.push(`M${-ex - 4} ${ey - 5}L${-ex + 3} ${ey - 8}M${ex + 4} ${ey - 5}L${ex - 3} ${ey - 8}`);
    else fine.push(`M${-ex - 4} ${ey - 6}q4 -2 8 0M${ex - 4} ${ey - 6}q4 -2 8 0`);
    fine.push('M0 8.6L0 11.6M-6 14q6 -2.4 12 0', tusks);
    whites.push(tusks);
  } else {
    eyes(2.3, 3.7);
    fine.push(`M${-ex - 5} ${ey - 7}q5 -4 9 -1M${ex + 5} ${ey - 7}q-5 -4 -9 -1`);
    const smile = mood === 'happy' ? 'M0 8.6L0 11.6M-8 11.6q4 5 8 0q4 5 8 0' : 'M0 8.6L0 11.6M-7 12.4q3.5 3.4 7 -0.8q3.5 4.2 7 0.8';
    fine.push(smile, tusks);
    whites.push(tusks);
  }
  return {
    lines: [mane, hornL, hornR, muzzle],
    fine: [face, ...fine],
    washes: [
      ...FUR.map((w) => ({ ...w, d: `${mane}${face}`, rule: 'evenodd' })),
      { c: PAL.ochre, o: 0.75, d: `${face}${muzzle}`, rule: 'evenodd' },
      { c: PAL.rose, o: 0.3, d: muzzle },
      { c: PAL.grey, o: 0.8, d: `${hornL}${hornR}` },
      { c: PAL.rose, o: 0.45, d: dot(-15, 6, 3) + dot(15, 6, 3) },
      ...washes,
    ],
    whites,
    fills,
    glints,
  };
}
/** The fine red coat (Beast's size): neckline at the bottom of the mane, hem at y = -44. */
export function beastCoat({ upper = false } = {}) {
  if (upper) {
    // only the part above y = -66 (behind a table)
    const side = 'M38.6 -66L38 -96C38 -108 36 -116 30 -122C20 -116 10 -112 0 -112C-10 -112 -20 -116 -30 -122C-36 -116 -38 -108 -38 -96L-38.6 -66';
    const cravat = 'M-11 -113C-6 -110 6 -110 11 -113L6 -96C3 -98 -3 -98 -6 -96Z';
    const button = oval(0, -90, 2.4, 2.4) + oval(0, -76, 2.4, 2.4);
    return {
      lines: [side],
      fine: ['M-14 -113L-1 -86M14 -113L1 -86', cravat, 'M0 -86L0 -66', button],
      washes: [
        { c: PAL.red, o: 0.8, d: Z(side) },
        { c: PAL.ochre, o: 1, d: button },
      ],
      whites: [cravat],
    };
  }
  const coat = 'M-30 -122C-20 -116 -10 -112 0 -112C10 -112 20 -116 30 -122C36 -116 38 -108 38 -96C38 -80 40 -62 44 -44C14 -38 -14 -38 -44 -44C-40 -62 -38 -80 -38 -96C-38 -108 -36 -116 -30 -122Z';
  const trim = 'M-43.2 -50C-14 -44 14 -44 43.2 -50L44 -44C14 -38 -14 -38 -44 -44Z';
  const lapels = 'M-14 -113L0 -84L14 -113';
  const cravat = 'M-11 -113C-6 -110 6 -110 11 -113L6 -96C3 -98 -3 -98 -6 -96Z';
  const buttons = [-90, -78, -66, -55].map((y) => oval(0, y, 2.4, 2.4)).join('');
  return {
    lines: [coat],
    fine: [lapels, cravat, 'M0 -84L0 -42', buttons, trim, 'M-30 -70q-4 10 -8 20M30 -70q4 10 8 20'],
    washes: [
      { c: PAL.red, o: 0.8, d: coat },
      { c: PAL.ochre, o: 1, d: `${trim}${buttons}` },
    ],
    whites: [cravat],
  };
}
const SLEEVE = [{ c: PAL.red, o: 0.8 }];
const CUFF = { c: PAL.ochre, o: 1 };
export function beast({ mood = 'gentle', look = 0, up = 0, tilt = 0, arms = BT_ARMS.down, upper = false, bow = 0 } = {}) {
  const parts = [];
  if (!upper) {
    const legs = [limb([[-16, -44, 18], [-17, -10, 16]]), limb([[16, -44, 18], [17, -10, 16]])];
    const feet = 'M-32 0C-34 -9 -26 -13 -17 -12C-8 -12 -5 -6 -7 0ZM32 0C34 -9 26 -13 17 -12C8 -12 5 -6 7 0Z';
    parts.push({ lines: legs, washes: legs.map((d) => ({ c: PAL.slate, o: 0.75, d: Z(d) })) });
    parts.push({ lines: [feet], fine: ['M-27 0l-1 -3M-21 0l0 -3.4M-15 0l0 -3.4M-10 0l1 -3M27 0l1 -3M21 0l0 -3.4M15 0l0 -3.4M10 0l-1 -3'], washes: FUR.map((w) => ({ ...w, d: feet })) });
  }
  // bow: the body above the waist leans forward to our left by that many degrees (the legs stay)
  const top = merge(
    beastCoat({ upper }),
    ...arms.map((a) => arm(a, SLEEVE, { hand: 7.5, skin: FUR[0], cuff: CUFF, paw: true })),
    place(beastHead({ mood, look, up }), `translate(${BT_HEAD[0]} ${BT_HEAD[1]}) rotate(${tilt})`),
  );
  parts.push(bow ? place(top, `rotate(${-bow} 0 -46)`) : top);
  return merge(...parts);
}

// =============================================================================================
// THE PRINCE (feet at 0,0), about 140 tall: a young man with tousled ochre-and-terracotta hair (the
// colour of the Beast's fur), the same kind eyes, and the Beast's very coat: red with ochre trim and
// buttons and a white cravat; slate breeches and slate boots, and a little gold crown. Head at
// P_HEAD; arms from the shoulders (±20,-100).
// =============================================================================================
export const P_HEAD = [0, -124];
export const P_ARMS = {
  down: [
    [[-20, -100, 10], [-27, -86, 9.5], [-29, -72, 9.5], [-29, -66, 9.5]],
    [[20, -100, 10], [27, -86, 9.5], [29, -72, 9.5], [29, -66, 9.5]],
  ],
};
export function princeHead({ mood = 'happy', look = 0 } = {}) {
  const face = 'M-13 -2C-13.4 9 -7 15 0 15C7 15 13.4 9 13 -2';
  const faceFill = `${face}C10 -8 6 -10 0 -8C-5 -10 -10 -8 -13 -2Z`;
  const hair = 'M-15 4C-20 -4 -17 -12 -12 -16C-10 -22 -2 -24 2 -21C8 -24 16 -20 16 -13C20 -8 18 0 15 4C14 -3 11 -7 7 -7C4 -11 -3 -11 -6 -7C-10 -8 -13 -4 -15 4Z';
  const m = faceMarks({ mood, ex: 5, ey: 0, my: 7.5, r: 1.8, w: 4, look });
  // a little gold crown with three points, set on his hair
  const crown = 'M-9 -18L-11 -30L-5 -24L0 -33L5 -24L11 -30L9 -18C3 -20 -3 -20 -9 -18Z';
  return {
    lines: [face, hair, crown],
    fine: ['M-9 -15q-2 3 -1 6M8 -16q3 3 2 6M0 -20q1 4 -1 7', 'M0.5 2.4c1.5 1.1 1.5 2.3 -0.5 2.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.33, d: faceFill },
      ...FUR.map((w) => ({ ...w, d: hair })),
      { c: PAL.ochre, o: 1, d: crown },
      { c: PAL.red, o: 0.9, d: dot(0, -22.5, 1.8) },
      { c: PAL.rose, o: 0.6, d: dot(-8.5, 5.5, 2.4) + dot(8.5, 5.5, 2.4) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export function prince({ mood = 'happy', look = 0, tilt = 0, arms = P_ARMS.down } = {}) {
  const legs = [limb([[-10, -40, 11], [-10, -6, 10]]), limb([[10, -40, 11], [10, -6, 10]])];
  const boots = 'M-16 -18L-16 -2C-25 -2 -25 3 -19 3L-4 3L-4 -18ZM16 -18L16 -2C25 -2 25 3 19 3L4 3L4 -18Z';
  return merge(
    { lines: legs, washes: legs.map((d) => ({ c: PAL.slate, o: 0.6, d: Z(d) })) },
    { lines: [boots], washes: [{ c: PAL.slate, o: 0.95, d: boots }] },
    place(beastCoat(), 'translate(0 -2.6) scale(0.66 0.86)'),
    ...arms.map((a) => arm(a, SLEEVE, { hand: 4.6, cuff: CUFF })),
    place(princeHead({ mood, look }), `translate(${P_HEAD[0]} ${P_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THINGS
// =============================================================================================

const ROSE_BLOOM = 'M-8 -1C-9 -7 -5 -10 -2 -8C0 -11 4 -10 5 -8C8 -9 10 -5 8 -1C8 5 4 8 0 8C-4 8 -8 5 -8 -1Z';
/** A red rose: the bloom centred at (0,0), radius about 7, on a stem of length stem with one leaf. */
export function rose({ stem = 34, c = PAL.red, leaf = true } = {}) {
  const parts = [{ lines: [ROSE_BLOOM], fine: ['M-5 -3C-3 -7 3 -7 4 -3C4 0 0 1 -1 -2M-8 -1C-5 3 5 3 8 -1'], washes: [{ c, o: 0.9, d: ROSE_BLOOM }] }];
  if (stem) {
    const sepals = 'M-4 6.5L-8 11L-1 8.6ZM4 6.5L8 11L1 8.6Z';
    parts.push({ fine: [sepals], washes: [{ c: PAL.green, o: 0.95, d: sepals }] });
  }
  if (stem) {
    const s = `M0 7C1 ${f(7 + stem / 2)} -1 ${f(7 + stem * 0.7)} 0 ${f(7 + stem)}`;
    const lf = `M0 ${f(7 + stem * 0.45)}C6 ${f(stem * 0.3)} 12 ${f(stem * 0.35)} 13 ${f(stem * 0.3)}C11 ${f(stem * 0.5)} 6 ${f(stem * 0.55 + 4)} 0 ${f(7 + stem * 0.45)}Z`;
    parts.push({ fine: [s, ...(leaf ? [lf] : [])], washes: leaf ? [{ c: PAL.green, o: 0.9, d: lf }] : [] });
  }
  return merge(...parts);
}

/** A rose bush (base centre at 0,0), w wide and h tall, with roses [x, y, colour] dotted on it. */
export function roseBush(w = 80, h = 50, roses = [], seed = 7) {
  const bush = `${shag(0, -h / 2, w / 2, h / 2, 9, 5, seed, 180, 360)}C${w / 2 - 4} 2 ${-w / 2 + 4} 2 ${-w / 2} ${-h / 2}Z`;
  // the roses are cut out of the green, so their colour stays clear
  const holes = roses.map(([x, y, , s = 1]) => transformPath(ROSE_BLOOM, `translate(${x} ${y}) scale(${s})`)).join('');
  const parts = [{ lines: [bush], fine: [`M${-w / 4} ${-h / 2}q4 -4 8 -2M${w / 6} ${-h * 0.7}q4 -4 8 -2M${-w / 10} ${-h * 0.25}q4 -3 7 -1`], washes: [{ c: PAL.green, o: 0.8, d: `${bush}${holes}`, rule: 'evenodd' }] }];
  for (const [x, y, c = PAL.red, s = 1] of roses) parts.push(place(rose({ stem: 0, c }), `translate(${x} ${y}) scale(${s})`));
  return merge(...parts);
}

/**
 * The Beast's castle (base centre at 0,0), about 260 wide and 230 tall: a big keep with an arched
 * door, two round towers with pointed slate roofs and red flags, and windows; lit: the windows glow
 * ochre and the door stands open.
 */
export function castle({ lit = true, open = true } = {}) {
  const keep = 'M-70 0L-70 -120L-56 -120L-56 -132L-42 -132L-42 -120L-28 -120L-28 -132L-14 -132L-14 -120L0 -120L0 -132L14 -132L14 -120L28 -120L28 -132L42 -132L42 -120L56 -120L56 -132L70 -132L70 -120L70 0';
  const towerL = 'M-122 0L-122 -150L-74 -150L-74 0';
  const towerR = 'M122 0L122 -150L74 -150L74 0';
  const roofL = 'M-130 -150L-98 -222L-66 -150Z';
  const roofR = 'M130 -150L98 -222L66 -150Z';
  const flags = 'M-98 -222L-98 -240M-98 -240C-90 -244 -86 -236 -78 -238C-82 -232 -90 -230 -98 -232M98 -222L98 -240M98 -240C106 -244 110 -236 118 -238C114 -232 106 -230 98 -232';
  const flagFill = 'M-98 -240C-90 -244 -86 -236 -78 -238C-82 -232 -90 -230 -98 -232ZM98 -240C106 -244 110 -236 118 -238C114 -232 106 -230 98 -232Z';
  const door = 'M-22 0L-22 -40C-22 -56 -12 -64 0 -64C12 -64 22 -56 22 -40L22 0';
  const win = (x, y, w = 12, h = 20) => `M${x - w / 2} ${y}L${x - w / 2} ${y - h + w / 2}C${x - w / 2} ${y - h - w / 4} ${x + w / 2} ${y - h - w / 4} ${x + w / 2} ${y - h + w / 2}L${x + w / 2} ${y}Z`;
  const wins = [win(-98, -96), win(98, -96), win(-98, -40), win(98, -40), win(-40, -78), win(40, -78), win(0, -94, 14, 22)].join('');
  const stones = 'M-60 -20l10 0M-48 -50l10 0M44 -30l10 0M50 -60l10 0M-110 -120l10 0M100 -70l10 0M-108 -66l10 0M86 -126l10 0';
  const walls = `${Z(keep)}${Z(towerL)}${Z(towerR)}`;
  return {
    lines: [keep, towerL, towerR, roofL, roofR, door],
    fine: [flags, wins, stones, ...(open ? [] : ['M0 -64L0 0'])],
    washes: [
      { c: PAL.grey, o: 0.55, d: walls },
      { c: PAL.rose, o: 0.18, d: walls },
      { c: PAL.slate, o: 0.85, d: `${roofL}${roofR}` },
      { c: PAL.red, o: 0.85, d: flagFill },
      lit ? { c: PAL.ochre, o: 1, d: `${wins}${Z(door)}` } : { c: PAL.slate, o: 0.7, d: `${wins}${Z(door)}` },
    ],
  };
}

/** A lit candle: the base of the candlestick at (0,0), h tall, with a little flame and a glow. */
export function candle(h = 30) {
  const stick = `M-7 0C-7 -4 7 -4 7 0ZM-3 -3L-3 ${-h}L3 ${-h}L3 -3`;
  const flame = `M0 ${-h - 12}C-4 ${-h - 7} -4 ${-h - 2} 0 ${-h - 1}C4 ${-h - 2} 4 ${-h - 7} 0 ${-h - 12}Z`;
  return {
    lines: [stick],
    fine: [flame],
    washes: [
      { c: PAL.ochre, o: 0.3, d: dot(0, -h - 6, 13) },
      { c: PAL.ochre, o: 0.9, d: `M-7 0C-7 -4 7 -4 7 0Z` },
      { c: PAL.red, o: 0.5, d: flame },
      { c: PAL.ochre, o: 1, d: flame },
    ],
    whites: [`M-3 -3L-3 ${-h}L3 ${-h}L3 -3Z`],
  };
}

/** A brown horse (hooves on y = 0), facing right, about 165 long and 145 tall, walking, with a red saddle cloth; the rider sits at (0,-92). */
export function horse() {
  const body = 'M-50 -72C-52 -88 -30 -92 0 -90C26 -92 40 -92 48 -80C54 -66 44 -52 0 -52C-40 -52 -50 -58 -50 -72Z';
  const neck = 'M36 -88C42 -104 50 -116 60 -124M74 -110C64 -96 58 -82 52 -70';
  const head = 'M58 -126C62 -134 72 -134 78 -126C84 -118 90 -108 92 -100C93 -94 88 -90 82 -92C76 -94 70 -100 64 -104C58 -110 54 -118 58 -126Z';
  const ear = 'M62 -130L59 -143L68 -133';
  const mane = 'M62 -132C50 -126 42 -112 36 -94C40 -96 42 -100 44 -102C46 -98 48 -102 50 -108C52 -104 54 -110 56 -116C58 -114 60 -120 60 -126Z';
  const tail = 'M-50 -78C-62 -80 -70 -64 -70 -44C-64 -50 -60 -52 -58 -50C-58 -42 -56 -36 -54 -32C-52 -46 -50 -60 -48 -70Z';
  const legs = [
    limb([[40, -58, 11], [46, -30, 9], [50, -6, 8]]),
    limb([[26, -56, 11], [22, -30, 9], [18, -6, 8]]),
    limb([[-38, -58, 13], [-44, -32, 10], [-42, -6, 8]]),
    limb([[-24, -56, 12], [-20, -32, 9], [-24, -6, 8]]),
  ];
  const hooves = `${oval(51, -3, 5.5, 4)}${oval(18, -3, 5.5, 4)}${oval(-42, -3, 5.5, 4)}${oval(-24, -3, 5.5, 4)}`;
  const coat = `${body}${head}M36 -88C42 -104 50 -116 60 -124L74 -110C64 -96 58 -82 52 -70Z${legs.map(Z).join('')}${ear}Z`;
  const cloth = 'M-18 -91C-8 -93 10 -93 20 -91L18 -70C6 -68 -6 -68 -16 -70Z';
  const bridle = 'M64 -104L84 -96M66 -122L70 -104';
  return {
    lines: [tail, ...legs, body, neck, head, ear, mane],
    fine: [hooves, cloth, bridle, 'M86 -98q3 1 5 -1', 'M-16 -74l32 0'],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: coat },
      { c: PAL.ochre, o: 0.35, d: coat },
      { c: PAL.slate, o: 0.85, d: `${mane}${tail}${hooves}` },
      { c: PAL.red, o: 0.85, d: cloth },
    ],
    fills: [dot(70, -119, 2.3), oval(87, -95, 1.2, 1.6)],
    glints: [dot(69.4, -119.8, 0.7)],
  };
}

/** A cloud edge: scallops along an ellipse (cx, cy, rx, ry). */
export const cloud = (cx, cy, rx, ry, n = 18, amp = 9, seed = 3) => shag(cx, cy, rx, ry, n, amp, seed);

/** A snowflake: three little crossed strokes of size s at (x, y). */
export const flake = (x, y, s = 3) =>
  `M${f(x - s)} ${f(y)}L${f(x + s)} ${f(y)}M${f(x - s / 2)} ${f(y - s * 0.87)}L${f(x + s / 2)} ${f(y + s * 0.87)}M${f(x + s / 2)} ${f(y - s * 0.87)}L${f(x - s / 2)} ${f(y + s * 0.87)}`;
