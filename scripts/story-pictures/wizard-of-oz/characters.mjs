import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { heart, sparkles, star5, tear, twinkle } from '../cinderella/characters.mjs';

// The Wonderful Wizard of Oz: Dorothy, Toto, the Scarecrow, the Tin Woodman, the Lion, and the
// people they meet, shared by the ten pictures. Each is drawn once here and placed in each picture
// with a transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
// Standing characters have their feet at y = 0 and face us; their eyes look left or right
// (look: -1, 0 or 1). Original designs from L. Frank Baum's book: Dorothy's shoes are silver.

export { at, compose, dot, f, heart, limb, merge, oval, place, sparkles, star5, tear, twinkle };

const Z = (d) => `${d}Z`;
const SKIN = { c: PAL.rose, o: 0.32 };
const HAND = { c: PAL.rose, o: 0.5 };

/** A limb along pts ending in a round hand (r = hand); fills: the washes of the limb. */
export function arm(pts, fills, { hand = 3.4, handFill = HAND, bezier = false } = {}) {
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.7, (hand * 0.9) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[pts.length - 1][2]]]);
  const h = bezier ? oval(x, y, hand, hand) : dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [...fills.map((w) => ({ ...w, d: Z(d) })), ...(handFill ? [{ ...handFill, d: h }] : [])] };
}

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my, w its half width. mood: happy (round eyes, smile),
 * smile (eyes shut in a pleased curve, smile), laugh (eyes shut, open mouth), wow (wide eyes, "o"
 * mouth), worried (wide eyes, brows up, wobbly mouth), cross (brows down, a firm mouth), sad (eyes
 * shut, brows up, down-turned mouth), talk (round eyes, open smile), kiss (eyes shut, a little
 * pucker), stuck (wide eyes, mouth pressed shut: rusted).
 */
export function faceMarks({ mood = 'happy', ex, ey, my, w = 4, look = 0, up = 0, r = 1.7, rw = 3 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const dx = look * 1.2;
  const dy = -up * 1.2;
  const pupils = (rr) => {
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.45, ey + dy - 0.55, rr * 0.3), dot(ex + dx - 0.45, ey + dy - 0.55, rr * 0.3));
  };
  const wide = (rr) => {
    whites.push(dot(-ex, ey, rw), dot(ex, ey, rw));
    fine.push(dot(-ex, ey, rw), dot(ex, ey, rw));
    pupils(rr);
  };
  const openMouth = (h) => {
    const m = `M${-w} ${my}C${-w * 0.7} ${my + h} ${w * 0.7} ${my + h} ${w} ${my}C${w * 0.5} ${my + 1} ${-w * 0.5} ${my + 1} ${-w} ${my}Z`;
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.75, d: m });
  };
  const shut = (upward) => `M${-ex - 3} ${ey + (upward ? 1 : 0)}q3 ${upward ? -3.4 : 2.6} 6 0M${ex - 3} ${ey + (upward ? 1 : 0)}q3 ${upward ? -3.4 : 2.6} 6 0`;
  if (mood === 'smile') fine.push(shut(true), `M${-w} ${my - 0.5}q${w} 4.6 ${2 * w} 0`);
  else if (mood === 'laugh') {
    fine.push(shut(true));
    openMouth(6);
  } else if (mood === 'kiss') {
    fine.push(shut(false));
    const o = oval(w * 0.4, my + 0.6, 1.5, 1.7);
    fine.push(o);
    washes.push({ c: PAL.red, o: 0.7, d: o });
  } else if (mood === 'sad') {
    fine.push(shut(false), `M${-ex - 3.5} ${ey - 4}L${-ex + 3} ${ey - 6}M${ex + 3.5} ${ey - 4}L${ex - 3} ${ey - 6}`, `M${-w * 0.8} ${my + 2}q${w * 0.8} -3.4 ${w * 1.6} 0`);
  } else if (mood === 'wow' || mood === 'worried' || mood === 'stuck') {
    wide(r * 0.9);
    if (mood === 'worried') {
      fine.push(`M${-ex - 4} ${ey - rw - 2}l7 -2.6M${ex + 4} ${ey - rw - 2}l-7 -2.6`);
      fine.push(`M${-w + 1} ${my + 1}q${(w - 1) / 2} -2.5 ${w - 1} 0q${(w - 1) / 2} 2.5 ${w - 1} 0`);
    } else if (mood === 'stuck') {
      fine.push(`M${-ex - 3} ${ey - rw - 2.4}q3 -2.4 6 0M${ex - 3} ${ey - rw - 2.4}q3 -2.4 6 0`, `M${-w} ${my + 1}L${w} ${my + 1}`);
    } else {
      fine.push(`M${-ex - 3} ${ey - rw - 2.4}q3 -2.4 6 0M${ex - 3} ${ey - rw - 2.4}q3 -2.4 6 0`);
      const o = oval(0, my + 2, 2.4, 3);
      fine.push(o);
      washes.push({ c: PAL.red, o: 0.8, d: o });
    }
  } else if (mood === 'cross') {
    pupils(r);
    fine.push(`M${-ex - 3.5} ${ey - 5.5}L${-ex + 3} ${ey - 3.6}M${ex + 3.5} ${ey - 5.5}L${ex - 3} ${ey - 3.6}`, `M${-w * 0.7} ${my + 1}q${w * 0.7} -1.4 ${w * 1.4} 0`);
  } else if (mood === 'talk') {
    pupils(r);
    openMouth(5);
  } else {
    pupils(r);
    fine.push(`M${-w} ${my}q${w} 4.6 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes, whites };
}

// =============================================================================================
// DOROTHY (feet at 0,0), about 108 tall: a little girl with brown hair parted in the middle in two
// plaits tied with sky-blue ribbons, rosy cheeks; a blue-and-white checked (gingham) dress with a
// round white collar and short white puffed sleeves; bare legs and the SILVER SHOES, grey with
// paper glints. Head at D_HEAD; arms from the shoulders (±11,-75).
// =============================================================================================
export const D_HEAD = [0, -92];
export const D_ARMS = {
  down: [
    [[-11, -75, 5], [-15, -64, 4.6], [-17, -53, 4.4]],
    [[11, -75, 5], [15, -64, 4.6], [17, -53, 4.4]],
  ],
};
export const D_LEGS = {
  stand: [
    [[-6, -26, 5.2], [-6, -14, 4.8], [-6, -4, 4.6]],
    [[6, -26, 5.2], [6, -14, 4.8], [6, -4, 4.6]],
  ],
  walk: [
    [[-5, -26, 5.2], [-9, -14, 4.8], [-14, -5, 4.6]],
    [[5, -26, 5.2], [8, -14, 4.8], [12, -4, 4.6]],
  ],
};
const HAIR = [
  { c: PAL.terracotta, o: 0.85 },
  { c: PAL.slate, o: 0.55 },
];
export function dorothyHead({ mood = 'happy', look = 0, up = 0 } = {}) {
  const face = 'M-11.6 -2C-12 9 -6.4 13.6 0 13.6C6.4 13.6 12 9 11.6 -2';
  const faceFill = `${face}C10 -8 6 -9.5 0 -8C-6 -9.5 -10 -8 -11.6 -2Z`;
  const top = 'M-12.6 2C-14.4 -11 -8 -16.5 0 -16.5C8 -16.5 14.4 -11 12.6 2C11 -4 8 -8 1 -9.4L0 -7.6L-1 -9.4C-8 -8 -11 -4 -12.6 2Z';
  const plaitL = limb([[-11.5, -3, 6.4], [-14, 7, 5.6], [-15, 17, 4.6]]);
  const plaitR = limb([[11.5, -3, 6.4], [14, 7, 5.6], [15, 17, 4.6]]);
  const weave = 'M-15.5 1l4 2M-16 6l4.4 2M-16.6 11l4 2M15.5 1l-4 2M16 6l-4.4 2M16.6 11l-4 2';
  const bowL = 'M-15 19L-20.5 16L-20 23ZM-15 19L-9.5 16L-10 23Z';
  const bowR = 'M15 19L9.5 16L10 23ZM15 19L20.5 16L20 23Z';
  const tips = 'M-17 21q2 5 1 8M-13 21q-1 5 0 8M13 21q-1 5 0 8M17 21q2 5 1 8';
  const m = faceMarks({ mood, ex: 4.5, ey: 0.5, my: 7.4, r: 1.7, w: 3.4, look, up, rw: 2.8 });
  return {
    lines: [face, top, Z(plaitL), Z(plaitR)],
    fine: [weave, bowL, bowR, tips, 'M-5 -13q1 3 0 5M4 -13q-1 3 0 5', 'M0.4 2.6c1.5 1.1 1.5 2.3 -0.5 2.6', ...m.fine],
    washes: [
      { ...SKIN, d: faceFill },
      ...HAIR.map((h) => ({ ...h, d: `${top}${Z(plaitL)}${Z(plaitR)}${tips}` })),
      { c: PAL.sky, o: 1, d: bowL + bowR },
      { c: PAL.rose, o: 0.7, d: dot(-7.8, 5, 2.3) + dot(7.8, 5, 2.3) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

/** The dress's half width at height y (the bodice, then the flared skirt down to the hem at -26). */
const dressHW = (y) => (y < -60 ? 11 : 11 + ((y + 60) / 34) * 14);
/** Blue-and-white gingham: sky stripes across and down the dress; where they cross, darker. */
function gingham() {
  const step = 5.2;
  const band = 2.4;
  let h = '';
  let v = '';
  for (let y = -77; y + band < -27; y += step) {
    const a = f(dressHW(y) - 1);
    h += `M${-a} ${f(y)}L${a} ${f(y)}L${f(dressHW(y + band) - 1)} ${f(y + band)}L${-f(dressHW(y + band) - 1)} ${f(y + band)}Z`;
  }
  for (let x = -25; x < 25; x += step) {
    const m = Math.max(Math.abs(x), Math.abs(x + band)) + 1;
    let top = -78;
    while (top < -27 && dressHW(top) < m) top += 0.5;
    if (top > -32) continue;
    v += `M${f(x)} ${f(top)}L${f(x + band)} ${f(top)}L${f(x + band)} -27.5L${f(x)} -27.5Z`;
  }
  return [
    { c: PAL.sky, o: 0.55, d: h },
    { c: PAL.sky, o: 0.55, d: v },
  ];
}

/** A silver shoe, ankle at (0,0), toe to the right (flip with scale(-1 1)). */
export function silverShoe({ shine = false } = {}) {
  const d = 'M-4.5 -3C-6 1.5 -4.5 4 -0.5 4L9 4C12.5 4 12.5 -0.6 9 -1.6C6 -2.6 3 -3.6 -4.5 -3Z';
  return {
    lines: [d],
    fine: ['M-3 -2.6L5 -1.6', ...(shine ? [twinkle(14, -6, 3.4)] : [])],
    washes: [
      { c: PAL.grey, o: 0.95, d },
      { c: PAL.slate, o: 0.35, d },
    ],
    glints: ['M0 1C3 0.4 6 0.4 8.5 0.8C6 1.6 3 1.6 0 1Z', dot(9.6, 0.4, 0.7)],
  };
}

export function dorothy({ mood = 'happy', look = 0, up = 0, tilt = 0, arms = D_ARMS.down, legs = D_LEGS.stand, shine = false, noArms = false } = {}) {
  const parts = [];
  for (const [i, l] of legs.entries()) {
    const d = limb(l);
    parts.push({ lines: [d], washes: [{ ...SKIN, o: 0.4, d: Z(d) }] });
    const [x, y] = l[l.length - 1];
    const [px, py] = l[l.length - 2];
    const s = Math.abs(x - px) < 1.5 ? (i ? 1 : -1) : Math.sign(x - px);
    const rot = Math.abs(x - px) < 1.5 ? 0 : f(((Math.atan2(y - py, x - px) * 180) / Math.PI - (s > 0 ? 0 : 180)) * 0.25 - 12 * s);
    parts.push(place(silverShoe({ shine: shine && i === 1 }), `translate(${x} ${y}) rotate(${rot}) scale(${s} 1)`));
  }
  const dress = 'M-9 -79C-12 -78 -12 -72 -11 -60C-15 -50 -21 -38 -25 -26C-9 -23 9 -23 25 -26C21 -38 15 -50 11 -60C12 -72 12 -78 9 -79C4 -80.5 -4 -80.5 -9 -79Z';
  const collar = 'M-8.5 -79.5C-7 -74 -2 -73.6 0 -76.6C2 -73.6 7 -74 8.5 -79.5C4 -81 -4 -81 -8.5 -79.5Z';
  parts.push({
    lines: [dress],
    fine: [collar, 'M-16 -44q-2 8 -4 14M16 -44q2 8 4 14'],
    washes: [{ c: PAL.sky, o: 0.22, d: dress }, ...gingham()],
    whites: [collar],
  });
  const neck = 'M-2.4 -81L2.4 -81L2.4 -78L-2.4 -78Z';
  parts.push({ washes: [{ ...SKIN, d: neck }] });
  if (!noArms) for (const a of arms) parts.push(dorothyArm(a));
  parts.push(place(dorothyHead({ mood, look, up }), `translate(${D_HEAD[0]} ${D_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}
/** One of Dorothy's arms (centreline from the shoulder), with its white puffed sleeve. */
export function dorothyArm(a) {
  const sl = oval(a[0][0] + Math.sign(a[0][0]) * 1.4, a[0][1] + 0.6, 5.4, 4.4);
  return merge(arm(a, [{ ...SKIN, o: 0.4 }], { hand: 3.3 }), { fine: [sl], whites: [sl] });
}

/** Dorothy's little basket, handle up, bottom centre at (0,0), about 22 wide. */
export function basket() {
  const b = 'M-11 -12L11 -12L9 0L-9 0Z';
  const handle = 'M-8 -12C-8 -26 8 -26 8 -12';
  const cloth = 'M-11 -12C-6 -16 2 -15 6 -17C8 -15 10 -14 11 -12Z';
  return {
    lines: [b, handle],
    fine: [cloth, 'M-10 -7L10 -7M-6 -12L-5 0M0 -12L0 0M6 -12L5 0'],
    washes: [
      { c: PAL.ochre, o: 0.8, d: b },
      { c: PAL.red, o: 0.55, d: cloth },
    ],
  };
}

// =============================================================================================
// TOTO (feet at 0,0, facing right), about 40 long: a small black dog with floppy ears, a stubby
// tail up, bright eyes with a white rim and a shiny nose. mood: happy, bark (mouth open), scared
// (tail down, ears back, eyes wide).
// =============================================================================================
export function toto({ mood = 'happy' } = {}) {
  const body = 'M-15 -11C-17 -20 -8 -23 2 -22C11 -21 14 -16 13 -10C12 -5 6 -4 0 -4C-8 -4 -14 -6 -15 -11Z';
  const head =
    mood === 'bark'
      ? 'M7 -33C13 -36 19 -35 21 -31L27 -30.4C29 -28 27 -26 25 -26.4L18 -24L25 -20.6C26 -17 21 -16 16 -17C10 -15 5 -18 5 -24C5 -28 5 -31 7 -33Z'
      : 'M7 -33C13 -36 19 -33 20 -28C23 -27 26 -25 25 -21C23 -18 18 -18 15 -19C10 -17 5 -19 5 -25C5 -28 5 -31 7 -33Z';
  const ear = mood === 'scared' ? 'M9 -31C4 -32 -1 -29 0 -26C3 -25 7 -27 9 -31Z' : 'M9 -32C5 -34 2 -30 3 -24C5 -22 8 -25 9 -32Z';
  const tail = mood === 'scared' ? limb([[-14, -12, 4], [-19, -9, 3], [-21, -4, 2.4]]) : limb([[-14, -13, 4], [-18, -19, 3.2], [-18, -26, 2.4]]);
  const legs = [
    limb([[-10, -8, 4.2], [-11, -1, 3.8]]),
    limb([[-5, -7, 4.2], [-4, -1, 3.8]]),
    limb([[5, -7, 4.2], [6, -1, 3.8]]),
    limb([[10, -9, 4.2], [11, -1, 3.8]]),
  ];
  const paws = [oval(-11, 0, 3, 1.6), oval(-4, 0, 3, 1.6), oval(6.5, 0, 3, 1.6), oval(11.5, 0, 3, 1.6)];
  const all = [body, head, ear, Z(tail), ...legs.map(Z), ...paws].join('');
  const ex = 14;
  const ey = -28;
  const big = mood === 'scared';
  const eye = dot(ex, ey, big ? 2.8 : 2.3);
  const fine = [eye, 'M-6 -20q3 2 6 0M2 -14q3 2 6 0'];
  const washes = [
    { c: PAL.ink, o: 0.72, d: all },
    { c: PAL.slate, o: 0.5, d: all },
  ];
  if (mood === 'bark') {
    const mouth = 'M25 -26.4L18 -24L25 -20.6Z';
    washes.push({ c: PAL.red, o: 0.9, d: mouth });
  } else fine.push('M24 -20q-3 1 -5 -1');
  return {
    lines: [body, head, ear, tail, ...legs, ...paws],
    fine,
    washes,
    whites: [eye],
    fills: [dot(ex + (big ? 0.4 : 0.6), ey, big ? 1.5 : 1.5), dot(mood === 'bark' ? 27 : 25, mood === 'bark' ? -29.4 : -22.5, 1.9)],
    glints: [dot(ex + 0.1, ey - 0.6, 0.5), 'M-6 -19q4 -2 8 -1q-4 0 -8 1Z'],
  };
}
/** Toto's head alone (for a window or a hug), the middle of his head at (0,0), facing right. */
export function totoHead({ mood = 'happy' } = {}) {
  const t = toto({ mood });
  // keep his head, ear, eye and nose: the second and third outlines, and the marks near the face
  return place({ lines: t.lines.slice(1, 3), fine: t.fine.filter((d, i) => i !== 1), washes: t.washes.map((w) => ({ ...w, d: (w.d.match(/M[^M]*/g) ?? []).filter((_, i) => i === 1 || i === 2 || w.c === PAL.red).join('') })), whites: t.whites, fills: t.fills, glints: t.glints.slice(0, 1) }, 'translate(-14 26)');
}
/** "Woof" marks: three little curved lines fanning out to the right of (0,0). */
export const woof = (s = 1) => `M0 ${-6 * s}q${5 * s} ${-3 * s} ${9 * s} ${-6 * s}M${1 * s} 0l${10 * s} 0M0 ${6 * s}q${5 * s} ${3 * s} ${9 * s} ${6 * s}`;

// =============================================================================================
// THE SCARECROW (feet at 0,0), about 140 tall with his hat: a round sack head with a painted face
// (round painted eyes, a terracotta painted nose, a stitched smile), an old floppy slate pointed hat
// leaning to the side, straw poking out at his neck, wrists and ankles; a patched green coat tied
// with a rope belt, sky trousers and terracotta boots. Arms from the shoulders (±16,-94), ending
// in tufts of straw. Head at S_HEAD.
// =============================================================================================
export const S_HEAD = [0, -110];
export const S_ARMS = {
  down: [
    [[-16, -94, 8], [-22, -80, 7.5], [-25, -66, 7]],
    [[16, -94, 8], [22, -80, 7.5], [25, -66, 7]],
  ],
  out: [
    [[-16, -94, 8], [-32, -94, 7.5], [-48, -96, 7]],
    [[16, -94, 8], [32, -94, 7.5], [48, -96, 7]],
  ],
};
export const S_LEGS = {
  stand: [
    [[-8, -50, 10], [-9, -30, 9], [-9, -10, 8.5]],
    [[8, -50, 10], [9, -30, 9], [9, -10, 8.5]],
  ],
  dangle: [
    [[-8, -50, 10], [-12, -30, 9], [-12, -10, 8.5]],
    [[8, -50, 10], [11, -30, 9], [16, -12, 8.5]],
  ],
};
const STRAW = { c: PAL.ochre, o: 0.85 };
/** A tuft of straw at (x, y), fanning out in direction a (degrees), size s. */
export function straw(x, y, a, s = 1) {
  let d = '';
  let w = '';
  const n = 5;
  for (let i = 0; i < n; i++) {
    const t = ((a + (i - (n - 1) / 2) * 16) * Math.PI) / 180;
    const l = s * (7 + ((i * 7) % 4));
    d += `M${f(x)} ${f(y)}l${f(Math.cos(t) * l)} ${f(Math.sin(t) * l)}`;
  }
  const t1 = ((a - 34) * Math.PI) / 180;
  const t2 = ((a + 34) * Math.PI) / 180;
  w = `M${f(x)} ${f(y)}L${f(x + Math.cos(t1) * 8 * s)} ${f(y + Math.sin(t1) * 8 * s)}L${f(x + Math.cos(t2) * 8 * s)} ${f(y + Math.sin(t2) * 8 * s)}Z`;
  return { fine: [d], washes: [{ ...STRAW, d: w }] };
}
export function scarecrowHead({ mood = 'happy', look = 0, up = 0 } = {}) {
  const head = 'M-13 -4C-14 -13 -8 -16 0 -16C8 -16 14 -13 13 -4C13 6 8 12.6 0 12.6C-8 12.6 -13 6 -13 -4Z';
  const brim = 'M-23 -11C-14 -17 14 -17 23 -11C15 -7 -15 -7 -23 -11Z';
  const crown = 'M-12 -13C-11 -25 -6 -35 5 -41C9 -43 13 -41 13 -37C9 -37 7 -31 8 -25C9 -20 11 -16 12 -13C4 -15 -4 -15 -12 -13Z';
  const m = faceMarks({ mood, ex: 5.2, ey: -2.5, my: 6.2, w: 5.4, look, up, r: 2, rw: 3.2 });
  const nose = 'M0 -0.6L-2.4 3.4L2.4 3.4Z';
  const stitches = mood === 'happy' || mood === 'smile' ? 'M-3.6 7l-0.4 2.4M0 7.8l0 2.4M3.6 7l0.4 2.4' : '';
  const sackLines = 'M-9 -12q1 6 0 12M9 -12q-1 7 1 14M-4 9q2 2 4 1';
  const neck = straw(0, 12, 90, 0.9);
  return merge(neck, {
    lines: [head, brim, crown],
    fine: [nose, stitches, sackLines, 'M-6 -38q4 3 8 1', 'M-14 -10q6 1 9 -1', ...m.fine].filter(Boolean),
    once: ['M-12 -2l2 0M-12 3l2 0M11 -1l2 0'],
    washes: [
      { c: PAL.ochre, o: 0.32, d: head },
      { c: PAL.grey, o: 0.35, d: head },
      { c: PAL.slate, o: 0.82, d: `${brim}${crown}` },
      { c: PAL.terracotta, o: 0.9, d: nose },
      { c: PAL.rose, o: 0.55, d: dot(-8.6, 3.6, 2.3) + dot(8.6, 3.6, 2.3) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  });
}
export function scarecrow({ mood = 'happy', look = 0, up = 0, tilt = 0, arms = S_ARMS.down, legs = S_LEGS.stand } = {}) {
  const parts = [];
  for (const [i, l] of legs.entries()) {
    const d = limb(l);
    parts.push({ lines: [d], washes: [{ c: PAL.sky, o: 0.8, d: Z(d) }, { c: PAL.slate, o: 0.2, d: Z(d) }] });
    const [x, y] = l[l.length - 1];
    const [px] = l[l.length - 2];
    const s = Math.abs(x - px) < 2 ? (i ? 1 : -1) : Math.sign(x - px);
    parts.push(straw(x, y - 1, 90 - s * 40, 0.8));
    const boot = 'M-5 -2C-7 3 -6 6 -2 6L11 6C15 6 15 1 11 0C7 -1 4 -2 -5 -2Z';
    parts.push(place({ lines: [boot], washes: [{ c: PAL.terracotta, o: 0.85, d: boot }] }, `translate(${x} ${y + 2}) scale(${s * 0.9} 0.9)`));
  }
  const coat = 'M-14 -98C-20 -96 -22 -88 -22 -78L-24 -46C-10 -43 10 -43 24 -46L22 -78C22 -88 20 -96 14 -98C6 -100 -6 -100 -14 -98Z';
  const patch = 'M5 -78L15 -79L16 -68L6 -67Z';
  const patch2 = 'M-18 -58L-10 -58L-10 -50L-18 -50Z';
  const belt = 'M-23 -60C-8 -57 8 -57 23 -60';
  parts.push({
    lines: [coat],
    fine: [patch, patch2, belt, 'M-22 -61.4C-8 -58.4 8 -58.4 22 -61.4', 'M2 -59l-3 9M4 -59l3 8', dot(0, -86, 1.6), dot(0, -74, 1.6)],
    once: ['M6 -76l2 0M6 -71l2 0M14 -77l1 0M-17 -56l2 0M-12 -52l2 0'],
    washes: [
      { c: PAL.green, o: 0.75, d: coat },
      { c: PAL.terracotta, o: 0.75, d: patch },
      { c: PAL.sky, o: 0.9, d: patch2 },
      { c: PAL.ochre, o: 0.9, d: 'M-23 -60C-8 -57 8 -57 23 -60L22 -61.4C8 -58.4 -8 -58.4 -22 -61.4Z' },
    ],
  });
  parts.push(straw(-14, -46, 110, 0.8), straw(14, -46, 70, 0.8));
  for (const a of arms) {
    const [x, y] = a[a.length - 1];
    const [px, py] = a[a.length - 2];
    parts.push(arm(a, [{ c: PAL.green, o: 0.75 }], { hand: 0.1, handFill: null }));
    parts.push(straw(x, y, (Math.atan2(y - py, x - px) * 180) / Math.PI, 0.9));
  }
  parts.push(place(scarecrowHead({ mood, look, up }), `translate(${S_HEAD[0]} ${S_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

// =============================================================================================
// THE TIN WOODMAN (feet at 0,0), about 150 tall with his funnel hat: all of grey tin with pale
// glints and little rivets; a cylinder head with a funnel on top, round eyes, a little cone nose and
// a hinged jaw; a big cylinder body, tube arms and legs with rings at the joints, round mitten hands
// and rounded tin boots. Head at T_HEAD; arms from the shoulders (±17,-96). heart: the red silk
// heart on his chest. rust: rusty patches at the joints.
// =============================================================================================
export const T_HEAD = [0, -121];
export const T_ARMS = {
  down: [
    [[-18, -95, 8], [-23, -80, 7.5], [-25, -64, 7.5]],
    [[18, -95, 8], [23, -80, 7.5], [25, -64, 7.5]],
  ],
};
export const T_LEGS = {
  stand: [
    [[-8, -54, 10], [-9, -30, 9.5], [-9, -8, 9]],
    [[8, -54, 10], [9, -30, 9.5], [9, -8, 9]],
  ],
};
const TIN = [
  { c: PAL.grey, o: 0.62 },
  { c: PAL.sky, o: 0.22 },
];
const RUST = { c: PAL.terracotta, o: 0.7 };
export function tinHead({ mood = 'happy', look = 0, up = 0, rust = false } = {}) {
  const cyl = 'M-11 -11L-11 9C-11 13.6 11 13.6 11 9L11 -11';
  const lid = oval(0, -11, 11, 3.2);
  const funnel = 'M-9.5 -13.4L-2.2 -26L-2.2 -37L2.2 -37L2.2 -26L9.5 -13.4';
  const funnelFill = 'M-9.5 -13.4L-2.2 -26L-2.2 -37L2.2 -37L2.2 -26L9.5 -13.4C5 -14.4 -5 -14.4 -9.5 -13.4Z';
  const m = faceMarks({ mood, ex: 4.6, ey: -3.4, my: 6.4, w: 4.2, look, up, r: 1.8, rw: 3 });
  const nose = 'M0 -1L-2.2 3.4L2.2 3.4Z';
  return {
    lines: [cyl, lid, funnel],
    fine: [nose, 'M-2.2 -26L2.2 -26', 'M-11 9.4C-6 11 6 11 11 9.4', ...m.fine],
    once: ['M-8 -6l0 0.1M8 -6l0 0.1M-8 4l0 0.1M8 4l0 0.1'],
    washes: [...TIN.map((t) => ({ ...t, d: `${cyl}Z${lid}${funnelFill}` })), ...(rust ? [{ ...RUST, d: oval(-9, 9, 3, 2) + oval(6, 10, 3, 2) }] : []), ...m.washes],
    whites: m.whites,
    fills: [...m.fills, dot(-8.6, -7, 0.8), dot(8.6, -7, 0.8)],
    glints: [...m.glints, 'M-8 -8L-7 -8L-7 5L-8 5Z', 'M-1 -34L0 -34L0 -28L-1 -28Z'],
  };
}
export function tinman({ mood = 'happy', look = 0, up = 0, tilt = 0, arms = T_ARMS.down, legs = T_LEGS.stand, heart: withHeart = false, rust = false } = {}) {
  const parts = [];
  for (const [i, l] of legs.entries()) {
    const d = limb(l);
    const knee = limb([[l[1][0] - (l[1][0] - l[0][0]) * 0.12, l[1][1] - (l[1][1] - l[0][1]) * 0.12, l[1][2] + 2.6], [l[1][0] + (l[2][0] - l[1][0]) * 0.12, l[1][1] + (l[2][1] - l[1][1]) * 0.12, l[1][2] + 2.6]]);
    parts.push({ lines: [d], fine: [Z(knee)], washes: TIN.map((t) => ({ ...t, d: Z(d) })) });
    if (rust) parts.push({ washes: [{ ...RUST, d: Z(knee) }] });
    const [x, y] = l[l.length - 1];
    const [px] = l[l.length - 2];
    const s = Math.abs(x - px) < 2 ? (i ? 1 : -1) : Math.sign(x - px);
    const boot = 'M-6 -4C-8 3 -6 6 -2 6L11 6C16 6 16 0 11 -1C7 -2 4 -4 -6 -4Z';
    parts.push(place({ lines: [boot], washes: TIN.map((t) => ({ ...t, d: boot })) }, `translate(${x} ${y}) scale(${s * 0.95} 0.95)`));
  }
  const body = 'M-19 -98L-19 -58C-19 -51.6 19 -51.6 19 -58L19 -98';
  const top = oval(0, -98, 19, 4.6);
  const seam = 'M-19 -76C-8 -71.6 8 -71.6 19 -76';
  parts.push({
    lines: [body, top],
    fine: [seam],
    once: ['M-15 -73.5l0 0.1M-9 -72.4l0 0.1M-3 -72l0 0.1M3 -72l0 0.1M9 -72.4l0 0.1M15 -73.5l0 0.1'],
    washes: TIN.map((t) => ({ ...t, d: `${body}Z${top}` })),
    glints: ['M-14 -92L-12 -92L-12 -62L-14 -62Z'],
  });
  if (withHeart) {
    const h = heart(4, -84, 6.4);
    parts.push({ fine: [h], washes: [{ c: PAL.red, o: 0.9, d: h }], glints: [dot(1.4, -86.6, 1)] });
  }
  const neck = 'M-3.4 -108L-3.4 -101M3.4 -108L3.4 -101';
  parts.push({ fine: [neck], washes: TIN.map((t) => ({ ...t, d: 'M-3.4 -108L3.4 -108L3.4 -101L-3.4 -101Z' })) });
  if (rust) parts.push({ washes: [{ ...RUST, d: 'M-3.4 -108L3.4 -108L3.4 -101L-3.4 -101Z' }] });
  for (const a of arms) {
    parts.push(arm(a, TIN, { hand: 5, handFill: TIN[0] }));
    const e = a[1];
    const ring = oval(e[0], e[1], 5.2, 5.2);
    parts.push({ fine: [ring], washes: rust ? [{ ...RUST, d: ring }] : [] });
  }
  parts.push(place(tinHead({ mood, look, up, rust }), `translate(${T_HEAD[0]} ${T_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}
/** The Tin Woodman's axe: the handle from (0,0) up to (0,-len), the blade at the top on the right. */
export function axe(len = 70) {
  const handle = limb([[0, 0, 4.4], [0, -len + 2, 4.4]]);
  const blade = `M1 ${-len + 2}L16 ${-len - 4}C19 ${-len + 4} 19 ${-len + 12} 16 ${-len + 18}L1 ${-len + 12}Z`;
  return {
    lines: [handle, blade],
    washes: [
      { c: PAL.ochre, o: 0.85, d: Z(handle) },
      { c: PAL.terracotta, o: 0.3, d: Z(handle) },
      ...TIN.map((t) => ({ ...t, d: blade })),
      { c: PAL.slate, o: 0.25, d: blade },
    ],
    glints: [`M14 ${-len - 1}L15.5 ${-len - 1}L15.5 ${-len + 14}L14 ${-len + 14}Z`],
  };
}
/** An oil-can, spout tip at (0,0) pointing up-left, body below-right, about 30 long. */
export function oilCan() {
  const can = 'M8 27L12 13C14 9 22 9 24 13L28 27C24 30 12 30 8 27Z';
  const spout = 'M0 0L14 13L16 11L1.4 -1.6Z';
  const handle = 'M25.4 15C34 13 35 25 27.4 25';
  return {
    lines: [can, spout, handle],
    fine: [oval(18, 10, 3, 1.6), 'M9 24C14 26 22 26 27 24'],
    washes: [...TIN.map((t) => ({ ...t, d: can + spout })), { c: PAL.slate, o: 0.25, d: can }],
    glints: ['M13 16L14.4 16L13.4 25L12 25Z'],
  };
}
/** A drop of oil (or water) falling, tip at (x, y). */
export const drop = (x, y, s = 1) => tear(x, y, s);

// =============================================================================================
// THE LION (standing on all fours at y = 0, facing right, his face turned to us), about 170 long
// and 120 tall: a tawny ochre body, a big shaggy terracotta-and-ochre mane, a round gentle face
// with big soft eyes, a rose nose on a pale muzzle, little round ears, and a tail with a tuft.
// Head at L_HEAD. mood: happy, roar (huge open mouth, but round surprised eyes), cry (eyes shut,
// tears), sad, wow, smile. tail: 'up' or 'down'.
// =============================================================================================
export const L_HEAD = [46, -100];
export function lionHead({ mood = 'happy', look = 0, up = 0 } = {}) {
  // the mane: a shaggy scalloped ring of tufts
  let mane = '';
  const n = 16;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const r = 34 + (i % 2 ? 0 : 3);
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r * 0.95 + 2;
    if (i === 0) mane += `M${f(x)} ${f(y)}`;
    else {
      const am = ((i - 0.5) / n) * Math.PI * 2 - Math.PI / 2;
      mane += `Q${f(Math.cos(am) * (r + 8))} ${f(Math.sin(am) * (r + 8) * 0.95 + 2)} ${f(x)} ${f(y)}`;
    }
  }
  mane += 'Z';
  const face = 'M-19 -4C-20 -17 -11 -22 0 -22C11 -22 20 -17 19 -4C19 9 12 19 0 19.6C-12 19 -19 9 -19 -4Z';
  const ears = oval(-15, -19, 5.6, 5.4) + oval(15, -19, 5.6, 5.4);
  const innerEars = oval(-15, -19, 2.6, 2.6) + oval(15, -19, 2.6, 2.6);
  const roar = mood === 'roar';
  const muzzle = 'M-9 7C-10 2 -3 0 0 2.4C3 0 10 2 9 7C8.6 11 3 12.6 0 10.6C-3 12.6 -8.6 11 -9 7Z';
  const nose = 'M-4.4 1.4C-3 0 3 0 4.4 1.4C3.6 3.8 1.6 5 0 5.6C-1.6 5 -3.6 3.8 -4.4 1.4Z';
  const m = faceMarks({ mood: roar ? 'wow' : mood, ex: 7.4, ey: -7, my: 14, w: 4, look, up, r: 2.2, rw: 3.8 });
  const fine = [innerEars, nose, 'M0 5.6L0 10.6', 'M-5 6.4l0 0.1M-6.6 8.6l0 0.1M5 6.4l0 0.1M6.6 8.6l0 0.1', 'M-10 6l-9 -2M-10 8.4l-9 2M10 6l9 -2M10 8.4l9 2'];
  const washes = [];
  const whites = [muzzle];
  if (roar) {
    // the mouth wide open below the muzzle, with two little white fangs
    const mouth = 'M-10 9C-12 24 -6 31 0 31C6 31 12 24 10 9C6 12.6 3 13 0 11.6C-3 13 -6 12.6 -10 9Z';
    const fangs = 'M-6 11.6L-4.6 16L-3.2 12.2ZM6 11.6L4.6 16L3.2 12.2Z';
    fine.push(mouth, fangs, 'M-5 26q5 -4 10 0');
    washes.push({ c: PAL.red, o: 0.85, d: mouth });
    whites.push(fangs);
    // only the eyes of the "wow" face, no "o" mouth
    m.fine = m.fine.filter((d) => !d.includes('C'));
    m.washes = [];
  } else {
    m.fine = m.fine.map((d) => d);
    if (mood === 'cry') {
      const tears = [tear(-9, -4, 1), tear(9, -4, 1), tear(-12, 6, 0.9), tear(12, 8, 0.9)].join('');
      fine.push(tears);
      washes.push({ c: PAL.sky, o: 1, d: tears });
    }
  }
  const cry = mood === 'cry' ? faceMarks({ mood: 'sad', ex: 7.4, ey: -7, my: 13, w: 4 }) : null;
  const marks = cry ?? m;
  return {
    lines: [mane, face, ears],
    fine: [...fine, ...marks.fine, 'M-26 -20q4 4 4 10M26 -20q-4 4 -4 10M-28 8q5 2 8 7M28 8q-5 2 -8 7M-8 -28q2 -3 6 -3M4 -30q3 -1 6 1'],
    washes: [
      { c: PAL.terracotta, o: 0.75, d: `${mane}${face}`, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.7, d: `${mane}${face}`, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.6, d: face + ears },
      { c: PAL.rose, o: 0.75, d: innerEars },
      { c: PAL.rose, o: 0.95, d: nose },
      { c: PAL.ochre, o: 0.2, d: muzzle },
      ...washes,
      ...marks.washes,
    ],
    whites: [...whites, ...marks.whites],
    fills: marks.fills,
    glints: [...marks.glints, dot(-1.6, 1.8, 0.8)],
  };
}
export function lion({ mood = 'happy', look = 0, up = 0, tilt = 0, tail = 'up', legs } = {}) {
  // the body's outline stops where the mane covers it (the chest, under the head)
  const body = 'M10 -94C-8 -97 -40 -98 -54 -90C-66 -84 -66 -62 -60 -50C-56 -44 -50 -43 -44 -43C-20 -41 10 -41 30 -44C34 -46 36 -50 36 -56';
  const bodyFill = 'M10 -94C-8 -97 -40 -98 -54 -90C-66 -84 -66 -62 -60 -50C-56 -44 -50 -43 -44 -43C-20 -41 10 -41 30 -44C40 -48 50 -60 48 -74C46 -90 30 -94 10 -94Z';
  const L = legs ?? [
    [[-46, -60, 24], [-52, -30, 16], [-52, -6, 14]],
    [[-28, -56, 20], [-30, -28, 15], [-30, -6, 14]],
    [[16, -56, 20], [16, -28, 15], [16, -6, 14]],
    [[34, -60, 22], [36, -28, 16], [36, -6, 14]],
  ];
  const parts = [];
  const legPaths = L.map((l) => limb(l));
  const paws = L.map((l) => {
    const [x, y] = l[l.length - 1];
    return `M${x - 9} ${y + 6}C${x - 10} ${y - 3} ${x + 11} ${y - 4} ${x + 12} ${y + 6}Z`;
  });
  const toes = L.map((l) => {
    const [x, y] = l[l.length - 1];
    return `M${x - 1} ${y + 2}l0 4M${x + 4} ${y + 2}l0 4`;
  });
  const tailPath =
    tail === 'up'
      ? limb([[-60, -74, 4.5], [-80, -84, 4], [-86, -104, 3.6], [-80, -118, 3.2]])
      : tail === 'wipe'
        ? limb([[-62, -70, 4.5], [-80, -60, 4], [-72, -40, 3.6], [-60, -34, 3.2]])
        : limb([[-62, -66, 4.5], [-78, -56, 4], [-84, -36, 3.6], [-82, -22, 3.2]]);
  const tuftAt = tail === 'up' ? [-79, -122] : tail === 'wipe' ? [-56, -32] : [-82, -16];
  const tuft = `M${tuftAt[0] - 6} ${tuftAt[1] + 2}C${tuftAt[0] - 8} ${tuftAt[1] - 8} ${tuftAt[0] + 6} ${tuftAt[1] - 10} ${tuftAt[0] + 6} ${tuftAt[1] - 1}C${tuftAt[0] + 6} ${tuftAt[1] + 6} ${tuftAt[0] - 4} ${tuftAt[1] + 8} ${tuftAt[0] - 6} ${tuftAt[1] + 2}Z`;
  const coat = `${bodyFill}${legPaths.map(Z).join('')}${paws.join('')}${Z(tailPath)}`;
  parts.push({
    lines: [body, ...legPaths, ...paws, tailPath, tuft],
    fine: [...toes, 'M-40 -80q10 -4 20 0M-20 -60q8 -3 14 1', 'M-46 -44q-6 6 -8 10'],
    washes: [
      { c: PAL.ochre, o: 0.78, d: coat },
      { c: PAL.terracotta, o: 0.2, d: coat },
      { c: PAL.terracotta, o: 0.85, d: tuft },
    ],
    glints: [],
  });
  parts.push(place(lionHead({ mood, look, up }), `translate(${L_HEAD[0]} ${L_HEAD[1]}) rotate(${tilt}) scale(1.15)`));
  return merge(...parts);
}

// =============================================================================================
// THE GOOD WITCH OF THE NORTH (feet at 0,0), about 125 tall with her hat: a small, kind old lady
// with white curly hair, a tall white pointed hat with a gold star, and a long white gown with
// little gold stars. Head at GW_HEAD; arms from the shoulders (±12,-80).
// =============================================================================================
export const GW_HEAD = [0, -94];
export function goodWitchHead({ mood = 'smile', look = 0 } = {}) {
  const face = oval(0, 0, 11, 12.4);
  const curlsL = 'M-10 -8C-15 -8 -16 -3 -13 -1C-17 1 -16 6 -12 6C-14 9 -11 12 -8 10';
  const curlsR = 'M10 -8C15 -8 16 -3 13 -1C17 1 16 6 12 6C14 9 11 12 8 10';
  const brim = 'M-17 -8C-8 -12 8 -12 17 -8C9 -5 -9 -5 -17 -8Z';
  const hat = 'M-10 -10L-2 -42C-1 -44 1 -44 2 -42L10 -10C4 -11.4 -4 -11.4 -10 -10Z';
  const star = star5(0, -22, 4);
  const m = faceMarks({ mood, ex: 4.4, ey: 0, my: 6.6, w: 3.4, look, r: 1.6, rw: 2.6 });
  const wrinkles = 'M-9 2q1 2 0 4M9 2q-1 2 0 4';
  return {
    lines: [face, brim, hat],
    fine: [curlsL, curlsR, star, wrinkles, 'M0.4 1.6c1.5 1.1 1.5 2.3 -0.5 2.6', ...m.fine],
    washes: [
      { ...SKIN, d: face },
      { c: PAL.sky, o: 0.18, d: brim + hat },
      { c: PAL.grey, o: 0.25, d: brim + hat + `${curlsL}Z${curlsR}Z` },
      { c: PAL.ochre, o: 0.95, d: star },
      { c: PAL.rose, o: 0.65, d: dot(-7.4, 4.6, 2.2) + dot(7.4, 4.6, 2.2) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export function goodWitch({ mood = 'smile', look = 0, tilt = 0, arms, bend = 0, reach = 0 } = {}) {
  const gown = 'M-9 -82C-15 -80 -17 -72 -17 -62C-19 -42 -23 -20 -28 -2C-10 2 10 2 28 -2C23 -20 19 -42 17 -62C17 -72 15 -80 9 -82C4 -84 -4 -84 -9 -82Z';
  const stars = [[-10, -50], [8, -38], [-14, -22], [12, -14], [0, -64], [-2, -10], [14, -58], [-6, -32]].map(([x, y]) => star5(x, y, 2.4)).join('');
  const A = arms ?? [
    [[-12, -78, 7], [-18, -64, 6.4], [-20, -52, 6.2]],
    [[12, -78, 7], [18, -64, 6.4], [20, -52, 6.2]],
  ];
  const parts = [
    {
      lines: [gown],
      fine: [stars, 'M-6 -60q-6 26 -14 56M6 -60q6 26 14 56'],
      washes: [
        { c: PAL.sky, o: 0.16, d: gown },
        { c: PAL.grey, o: 0.18, d: gown },
        { c: PAL.ochre, o: 0.95, d: stars },
      ],
    },
    ...A.map((a) => arm(a, [{ c: PAL.sky, o: 0.16 }, { c: PAL.grey, o: 0.2 }], { hand: 3.4, bezier: true })),
  ];
  // bend: she bends forward to the right, her feet staying on the ground (her body is slanted)
  const body = place(merge(...parts), `matrix(1 0 ${-bend} 1 0 0)`);
  // reach: her head stretches out further to the right, on a little neck
  const hx = GW_HEAD[0] - bend * GW_HEAD[1] + reach;
  const neck = reach ? [`M${f(-bend * -82 - 3)} -80L${f(hx - 4)} ${GW_HEAD[1] + 10}M${f(-bend * -82 + 3)} -82L${f(hx + 3)} ${GW_HEAD[1] + 11}`] : [];
  const neckFill = reach ? [{ ...SKIN, d: `M${f(-bend * -82 - 3)} -80L${f(hx - 4)} ${GW_HEAD[1] + 10}L${f(hx + 3)} ${GW_HEAD[1] + 11}L${f(-bend * -82 + 3)} -82Z` }] : [];
  return merge(body, { fine: neck, washes: neckFill }, place(goodWitchHead({ mood, look }), `translate(${hx} ${GW_HEAD[1]}) rotate(${tilt})`));
}

// =============================================================================================
// A MUNCHKIN (feet at 0,0), about 90 tall with his hat: a funny little man with a round rosy face,
// a white beard (beard: true), a sky-blue hat with a tall rounded pointed crown and a wide brim
// with little gold bells hanging all round it, a sky-blue coat and terracotta boots.
// Head at MU_HEAD; arms from the shoulders (±10,-44).
// =============================================================================================
export const MU_HEAD = [0, -56];
export function munchkin({ mood = 'happy', look = 0, tilt = 0, beard = true, arms } = {}) {
  const face = oval(0, 0, 9.4, 10);
  const brim = 'M-20 -8C-12 -13 12 -13 20 -8C12 -4 -12 -4 -20 -8Z';
  const crown = 'M-9 -10C-8 -22 -4 -34 0 -38C4 -34 8 -22 9 -10C4 -11.4 -4 -11.4 -9 -10Z';
  const bells = [-17, -9, 0, 9, 17].map((x) => dot(x, -4 + Math.abs(x) * -0.05, 1.8)).join('');
  const strings = [-17, -9, 0, 9, 17].map((x) => `M${x} -7.4l0 1.6`).join('');
  const beardD = 'M-8 4C-9 12 -4 18 0 19C4 18 9 12 8 4C5 7 -5 7 -8 4Z';
  const m = faceMarks({ mood, ex: 3.8, ey: 0, my: beard ? 4.4 : 5.4, w: 2.8, look, r: 1.5, rw: 2.4 });
  const head = {
    lines: [face, brim, crown],
    fine: [bells, strings, ...(beard ? [beardD] : []), 'M0.3 1c1.4 1 1.4 2.2 -0.4 2.4', ...m.fine],
    washes: [
      { ...SKIN, d: face },
      { c: PAL.sky, o: 0.95, d: brim + crown },
      { c: PAL.ochre, o: 1, d: bells },
      { c: PAL.rose, o: 0.65, d: dot(-6.2, 3.6, 2) + dot(6.2, 3.6, 2) },
      ...(beard ? [{ c: PAL.grey, o: 0.2, d: beardD }] : []),
      ...m.washes,
    ],
    whites: [...(beard ? [beardD] : []), ...m.whites],
    fills: m.fills,
    glints: [...m.glints, dot(-0.6, -4.6, 0.6)],
  };
  const coat = 'M-8 -46C-12 -45 -14 -40 -14 -34L-16 -16C-6 -14 6 -14 16 -16L14 -34C14 -40 12 -45 8 -46C4 -47.4 -4 -47.4 -8 -46Z';
  const legs = [limb([[-5, -16, 6], [-5, -4, 5.6]]), limb([[5, -16, 6], [5, -4, 5.6]])];
  const boots = 'M-4 -5C-12 -5 -14 1 -9 1L-1 1L-1 -5ZM4 -5C12 -5 14 1 9 1L1 1L1 -5Z';
  const A = arms ?? [
    [[-10, -44, 6], [-14, -34, 5.4], [-16, -24, 5.2]],
    [[10, -44, 6], [14, -34, 5.4], [16, -24, 5.2]],
  ];
  return merge(
    {
      lines: [coat, ...legs, boots],
      fine: ['M0 -44L0 -16', dot(-3, -36, 1.2), dot(-3, -28, 1.2), 'M-15 -20C-6 -18 6 -18 15 -20'],
      washes: [
        { c: PAL.sky, o: 0.85, d: coat },
        { c: PAL.slate, o: 0.6, d: legs.map(Z).join('') },
        { c: PAL.terracotta, o: 0.85, d: boots },
      ],
    },
    ...A.map((a) => arm(a, [{ c: PAL.sky, o: 0.85 }], { hand: 3 })),
    place(head, `translate(${MU_HEAD[0]} ${MU_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THE WIZARD (feet at 0,0), about 120 tall: a little old man with a shiny bald head, tufts of
// grey hair above his big ears, a round rosy nose, blushing cheeks and a kind smile; a slate
// tailcoat over an ochre waistcoat, a red bow tie, grey striped trousers and slate shoes.
// Head at W_HEAD; arms from the shoulders (±15,-84).
// =============================================================================================
export const W_HEAD = [0, -100];
export function wizard({ mood = 'happy', look = 0, tilt = 0, arms } = {}) {
  const headD = 'M-13 -2C-14 -14 -8 -20 0 -20C8 -20 14 -14 13 -2C13 9 8 15 0 15C-8 15 -13 9 -13 -2Z';
  const ears = 'M-13 -4C-18 -6 -19 4 -13 5M13 -4C18 -6 19 4 13 5';
  const tufts = 'M-12 -11C-17 -13 -19 -8 -16 -6C-19 -4 -18 0 -14 -1M12 -11C17 -13 19 -8 16 -6C19 -4 18 0 14 -1';
  const nose = oval(0, 2.4, 3, 2.6);
  const m = faceMarks({ mood, ex: 5.2, ey: -3, my: 8.4, w: 3.6, look, r: 1.6, rw: 2.6 });
  const head = {
    lines: [headD],
    fine: [ears, tufts, nose, 'M-8 -8.6q3 -2 6 -0.4M8 -8.6q-3 -2 -6 -0.4', ...m.fine],
    washes: [
      { ...SKIN, d: headD },
      { c: PAL.grey, o: 0.8, d: `${tufts}Z` },
      { c: PAL.rose, o: 0.9, d: nose },
      { c: PAL.rose, o: 0.8, d: dot(-8.4, 4.4, 3) + dot(8.4, 4.4, 3) },
      { c: PAL.rose, o: 0.4, d: ears },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: [...m.glints, 'M-6 -16C-3 -18 2 -18 4 -17C1 -16.4 -3 -16 -6 -16Z'],
  };
  const coat = 'M-10 -86C-16 -85 -19 -80 -19 -72L-21 -40L-26 -26L-10 -34L-6 -40L6 -40L10 -34L26 -26L21 -40L19 -72C19 -80 16 -85 10 -86C5 -87.4 -5 -87.4 -10 -86Z';
  const vest = 'M-7 -84L0 -74L7 -84L8 -44L-8 -44Z';
  const bow = 'M0 -84L-7 -88L-7 -80ZM0 -84L7 -88L7 -80Z';
  const legs = [limb([[-7, -42, 10], [-7, -20, 9], [-7, -5, 8.6]]), limb([[7, -42, 10], [7, -20, 9], [7, -5, 8.6]])];
  const shoes = 'M-3 -5C-14 -5 -16 2 -10 2L-2 2ZM3 -5C14 -5 16 2 10 2L2 2Z';
  const A = arms ?? [
    [[-15, -82, 8], [-20, -68, 7.4], [-22, -54, 7]],
    [[15, -82, 8], [20, -68, 7.4], [22, -54, 7]],
  ];
  return merge(
    {
      lines: [...legs, shoes, coat],
      fine: [vest, bow, dot(0, -64, 1.3), dot(0, -56, 1.3), dot(0, -48, 1.3), 'M-9 -38l0 32M-4 -40l0 34M4 -40l0 34M9 -38l0 32'],
      washes: [
        { c: PAL.grey, o: 0.55, d: legs.map(Z).join('') },
        { c: PAL.slate, o: 0.9, d: shoes },
        { c: PAL.slate, o: 0.75, d: coat },
        { c: PAL.ochre, o: 0.9, d: vest },
        { c: PAL.red, o: 0.9, d: bow },
      ],
    },
    ...A.map((a) => arm(a, [{ c: PAL.slate, o: 0.75 }], { hand: 4 })),
    place(head, `translate(${W_HEAD[0]} ${W_HEAD[1]}) rotate(${tilt})`),
  );
}

/** Green spectacles over a pair of eyes at (±ex, ey), lens radius r: green rings joined by a bridge. */
export function greenSpecs(ex, ey, r = 3.8) {
  const lenses = dot(-ex, ey, r) + dot(ex, ey, r);
  return {
    fine: [lenses, `M${-ex + r} ${ey}q${ex - r} -2 ${2 * (ex - r)} 0`, `M${-ex - r} ${ey - 0.6}l-3 -1.4M${ex + r} ${ey - 0.6}l3 -1.4`],
    washes: [{ c: PAL.green, o: 0.85, d: lenses }],
  };
}

/**
 * A yellow brick road along the cubic curve p = [P0, P1, P2, P3] (near end first), half width w[0]
 * at the near end narrowing to w[1] far away: its two edges, rows of bricks across it and the
 * joints between them, staggered. holes: ellipses [x, y, rx, ry] left unpainted and without bricks (so
 * that silver shoes or a black dog standing there keep their own colours).
 */
export function brickRoad({ p, w, rows = 14, cols = 3, power = 0.75, holes = [] }) {
  const inHole = (a, b) => {
    const [x, y] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return holes.some(([hx, hy, rx, ry]) => ((x - hx) / (rx + 3)) ** 2 + ((y - hy) / (ry + 3)) ** 2 < 1);
  };
  const seg = (a, b) => (inHole(a, b) ? '' : `M${a.map(f).join(' ')}L${b.map(f).join(' ')}`);
  const B = (t) => {
    const u = 1 - t;
    const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((i) => k.reduce((s, c, j) => s + c * p[j][i], 0));
  };
  const side = (t, s) => {
    const [x, y] = B(t);
    const [x2, y2] = B(Math.min(1, t + 0.01));
    const [x1, y1] = B(Math.max(0, t - 0.01));
    const l = Math.hypot(x2 - x1, y2 - y1);
    const ww = w[0] + (w[1] - w[0]) * t;
    return [x - (s * (y2 - y1) * ww) / l, y + (s * (x2 - x1) * ww) / l];
  };
  const pt = (t, s) => side(t, s).map(f).join(' ');
  const steps = 40;
  const edge = (s) => Array.from({ length: steps + 1 }, (_, i) => `${i ? 'L' : 'M'}${pt(i / steps, s)}`).join('');
  const fill = `${edge(1)}${Array.from({ length: steps + 1 }, (_, i) => `L${pt(1 - i / steps, -1)}`).join('')}Z${holes.map(([x, y, rx, ry]) => oval(x, y, rx, ry)).join('')}`;
  const T = Array.from({ length: rows + 1 }, (_, k) => (k / rows) ** power);
  let bricks = '';
  T.forEach((t, k) => {
    if (k && k < rows) {
      // a row line, in short pieces so that the holes can be skipped
      for (let i = 0; i < 8; i++) bricks += seg(side(t, 0.94 - (i * 1.88) / 8), side(t, 0.94 - ((i + 1) * 1.88) / 8));
    }
    if (k === rows) return;
    const t2 = T[k + 1];
    for (let j = 1; j <= cols; j++) {
      const s = 1 - (2 * (j - (k % 2 ? 0.5 : 0))) / (cols + 0.5);
      if (s <= -0.95 || s >= 0.95) continue;
      bricks += seg(side(t + (t2 - t) * 0.1, s), side(t2 - (t2 - t) * 0.1, s));
    }
  });
  return {
    lines: [edge(1), edge(-1)],
    fine: [bricks],
    washes: [
      { c: PAL.ochre, o: 0.95, d: fill, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.3, d: fill, rule: 'evenodd' },
    ],
  };
}
