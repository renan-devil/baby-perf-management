import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { heart, sparkles, tear, twinkle } from '../cinderella/characters.mjs';

// Pinocchio: the puppet and Geppetto, shared by the ten pictures, drawn once here and placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. Standing characters have their feet at y = 0 and face us; their eyes look left or right
// (look: -1, 0 or 1).

export { at, compose, dot, f, heart, limb, merge, oval, place, sparkles, tear, twinkle };

const Z = (d) => `${d}Z`;
const WOOD = { c: PAL.ochre, o: 0.62 };
const SKIN = { c: PAL.rose, o: 0.32 };

/** A limb along pts ending in a round hand (or no hand); the washes fill the limb. */
function arm(pts, fills, { hand = 3.4, handFill = WOOD } = {}) {
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.7, (hand * 0.9) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[pts.length - 1][2]]]);
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [...fills.map((w) => ({ ...w, d: Z(d) })), { ...handFill, d: h }] };
}

/** A point part-way (t) along the segment a→b. */
const lerp = (a, b, t) => [f(a[0] + (b[0] - a[0]) * t), f(a[1] + (b[1] - a[1]) * t)];

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: happy (round eyes, smile), laugh (eyes shut
 * in a happy curve, open mouth), wow (wide eyes, "o" mouth), worried (wide eyes, brows up, wobbly
 * mouth), sad (eyes shut, brows up), sleep (eyes shut), talk (round eyes, open smile).
 */
function faceMarks({ mood, ex, ey, my, w = 4, look = 0, up = 0, rw = 2.7, r = 1.4 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const dx = look * 1.1;
  const dy = -up * 1.1;
  const round = (rr = r, ww = rw) => {
    whites.push(dot(-ex, ey, ww), dot(ex, ey, ww));
    fine.push(dot(-ex, ey, ww), dot(ex, ey, ww));
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.4, ey + dy - 0.5, 0.45), dot(ex + dx - 0.4, ey + dy - 0.5, 0.45));
  };
  const openMouth = (h) => {
    const m = `M${-w} ${my}C${-w * 0.7} ${my + h} ${w * 0.7} ${my + h} ${w} ${my}C${w * 0.5} ${my + 1} ${-w * 0.5} ${my + 1} ${-w} ${my}Z`;
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.75, d: m });
  };
  if (mood === 'laugh') {
    fine.push(`M${-ex - 3} ${ey + 1}q3 -3.6 6 0M${ex - 3} ${ey + 1}q3 -3.6 6 0`);
    openMouth(6);
  } else if (mood === 'sleep' || mood === 'sad') {
    fine.push(`M${-ex - 3} ${ey}q3 2.6 6 0M${ex - 3} ${ey}q3 2.6 6 0`);
    if (mood === 'sad') {
      fine.push(`M${-ex - 3.5} ${ey - 4}L${-ex + 3} ${ey - 6}M${ex + 3.5} ${ey - 4}L${ex - 3} ${ey - 6}`, `M${-w * 0.7} ${my + 2}q${w * 0.7} -3 ${w * 1.4} 0`);
    } else fine.push(`M${-w * 0.5} ${my + 0.5}q${w * 0.5} 1.6 ${w} 0`);
  } else if (mood === 'wow' || mood === 'worried') {
    round(r, rw + 0.6);
    if (mood === 'worried') {
      fine.push(`M${-ex - 3.5} ${ey - 5}l6 -2.4M${ex + 3.5} ${ey - 5}l-6 -2.4`);
      fine.push(`M${-w + 1} ${my + 1}q${(w - 1) / 2} -2.5 ${w - 1} 0q${(w - 1) / 2} 2.5 ${w - 1} 0`);
    } else {
      fine.push(`M${-ex - 3} ${ey - 5.5}q3 -2.2 6 0M${ex - 3} ${ey - 5.5}q3 -2.2 6 0`);
      const o = oval(0, my + 2, 2.2, 2.8);
      fine.push(o);
      washes.push({ c: PAL.red, o: 0.8, d: o });
    }
  } else if (mood === 'talk') {
    round();
    openMouth(5);
  } else {
    round();
    fine.push(`M${-w} ${my}q${w} 4.6 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes, whites };
}

// =============================================================================================
// PINOCCHIO (feet at 0,0), about 130 tall with his cap: a wooden puppet with an ochre wood face
// and limbs, a ring of grain on his cheek, painted red cheeks, round eyes, a small pointed nose
// sticking out to the side he looks at, and a tall pointed red cap with a little red tassel; a
// short red jacket with a white collar and two ochre buttons, green short trousers, thin jointed
// wooden arms and legs (round joints at the elbows and knees) and terracotta clogs.
// Head at P_HEAD; arms from the shoulders (±11,-63); legs from the hips (±6,-33).
// nose: its length (12 normally; long when he tells a lie); dir: the side it points to (1 right).
// real: a real boy (rosy skin, a small round nose, no joints) in the very same cap and clothes.
// ears: donkey ears. upper: no legs.
// =============================================================================================
export const P_HEAD = [0, -84];
export const P_ARMS = {
  down: [
    [[-11, -63, 5.2], [-15, -52, 4.2], [-17, -41, 4.2]],
    [[11, -63, 5.2], [15, -52, 4.2], [17, -41, 4.2]],
  ],
  wave: [
    [[-11, -63, 5.2], [-22, -66, 4.2], [-27, -80, 4.2]],
    [[11, -63, 5.2], [22, -66, 4.2], [27, -80, 4.2]],
  ],
};
export const P_LEGS = {
  stand: [
    [[-6, -33, 5], [-7, -18, 4.4], [-7, -4, 4.4]],
    [[6, -33, 5], [7, -18, 4.4], [7, -4, 4.4]],
  ],
};
export function pinocchioHead({ mood = 'happy', look = 0, up = 0, nose = 12, dir = 1, real = false, ears = false } = {}) {
  const face = oval(0, 0, 11, 12);
  const m = faceMarks({ mood, ex: 4.4, ey: -1, my: 7, w: 3.6, look, up });
  const parts = [];
  if (ears) {
    // grey donkey ears, sprouting up through the cap
    const earL = 'M-10 -6C-20 -12 -33 -28 -38 -44C-29 -47 -15 -30 -5 -12Z';
    const earR = 'M10 -6C20 -12 33 -28 38 -44C29 -47 15 -30 5 -12Z';
    const inL = 'M-11 -11C-20 -18 -29 -30 -33 -41C-26 -39 -16 -28 -8 -14Z';
    const inR = 'M11 -11C20 -18 29 -30 33 -41C26 -39 16 -28 8 -14Z';
    parts.push({ lines: [earL, earR], fine: [inL, inR], washes: [{ c: PAL.grey, o: 0.95, d: earL + earR }, { c: PAL.rose, o: 0.6, d: inL + inR }] });
  }
  const earsSmall = 'M-10.6 -2C-14 -3 -14.6 4 -10.8 4M10.6 -2C14 -3 14.6 4 10.8 4';
  // a tall pointed cap, its tip leaning back, with a little tassel
  const cap = 'M-12.5 -4C-13 -16 -8 -30 7 -40C5 -28 9 -15 12.5 -4C5 -8 -5 -8 -12.5 -4Z';
  const tassel = dot(8, -41, 2.6);
  const hair = 'M-11.5 -4C-13 -1 -12.5 2 -11 3M11.5 -4C13 -1 12.5 2 11 3M-6 -6.5q1 3 3 3.4M-1 -7q1 3 3 3.3';
  const n = dir;
  const noseD = real ? `M${n * 0.6} 1.4q${n * 2.6} 2.6 0 4.6` : `M${n * 1.5} 1L${n * (4 + nose)} ${3 + Math.min(nose, 12) * 0.05}L${n * 1.5} 5.2`;
  parts.push({
    lines: [face, cap, earsSmall, ...(real ? [] : [noseD])],
    fine: [...(real ? [noseD] : []), hair, tassel, 'M-12 -5.2C-5 -9 5 -9 12 -5.2', ...m.fine, ...(real ? [] : ['M6 8c2 -1 3 -3 2.6 -5'])],
    washes: [
      { ...(real ? SKIN : WOOD), d: face },
      ...(real ? [] : [{ ...WOOD, d: Z(noseD) }]),
      { c: PAL.red, o: 0.88, d: cap + tassel },
      { c: real ? PAL.rose : PAL.red, o: real ? 0.6 : 0.45, d: dot(-7.4, 4.6, 2) + dot(7.4, 4.6, 2) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  });
  return merge(...parts);
}
export function pinocchio({ mood = 'happy', look = 0, up = 0, tilt = 0, arms = P_ARMS.down, legs = P_LEGS.stand, nose = 12, dir, real = false, ears = false, upper = false } = {}) {
  const parts = [];
  const limbFill = real ? [{ c: PAL.rose, o: 0.3 }] : [WOOD];
  const handFill = real ? { c: PAL.rose, o: 0.5 } : WOOD;
  if (!upper) {
    for (const [i, l] of legs.entries()) {
      const d = limb(l);
      parts.push({ lines: [d], washes: limbFill.map((w) => ({ ...w, d: Z(d) })) });
      if (!real) parts.push({ fine: [dot(l[1][0], l[1][1], 2)] });
      const [x, y] = l[l.length - 1];
      const [px] = l[l.length - 2];
      const s = Math.abs(x - px) < 1.5 ? (i ? 1 : -1) : Math.sign(x - px);
      const clog = `M-4 -3C-5 2 -3 4 1 4L10 4C14 4 14 -1 9 -2C6 -3 3 -4 -4 -3Z`;
      parts.push(place({ lines: [clog], washes: [{ c: PAL.terracotta, o: 0.85, d: clog }] }, `translate(${x} ${y}) scale(${s * 0.9} 0.9)`));
    }
    const shorts = 'M-13 -45L-14 -31C-10 -30 -4 -30 -1 -31L0 -37L1 -31C4 -30 10 -30 14 -31L13 -45Z';
    parts.push({ lines: [shorts], washes: [{ c: PAL.green, o: 0.85, d: shorts }] });
  }
  const jacket = 'M-11 -65C-15 -63 -15 -56 -14 -42C-5 -40 5 -40 14 -42C15 -56 15 -63 11 -65C5 -67 -5 -67 -11 -65Z';
  const collar = 'M-7 -66L-1.5 -60L0 -65L1.5 -60L7 -66C3 -67.5 -3 -67.5 -7 -66Z';
  const buttons = oval(0, -55, 1.5, 1.5) + oval(0, -48, 1.5, 1.5);
  parts.push({
    lines: [jacket],
    fine: [collar, buttons, 'M0 -60L0 -41'],
    washes: [{ c: PAL.red, o: 0.78, d: jacket }, { c: PAL.ochre, o: 1, d: buttons }],
    whites: [collar],
  });
  // the neck, a little wooden peg
  const neck = 'M-2.4 -70.5L-2.4 -65.6M2.4 -70.5L2.4 -65.6';
  parts.push({ fine: [neck], washes: [{ ...(real ? SKIN : WOOD), d: 'M-2.4 -71L2.4 -71L2.4 -65L-2.4 -65Z' }] });
  for (const a of arms) {
    parts.push(arm(a, limbFill, { hand: 3.3, handFill }));
    // the short red sleeve over the top of the arm
    const sl = limb([[a[0][0], a[0][1], a[0][2] + 1.8], [...lerp(a[0], a[1], 0.62), a[1][2] + 2.6]]);
    parts.push({ lines: [Z(sl)], washes: [{ c: PAL.red, o: 0.78, d: Z(sl) }] });
    if (!real) parts.push({ fine: [dot(a[1][0], a[1][1], 1.9)] });
  }
  parts.push(place(pinocchioHead({ mood, look, up, nose, dir: dir ?? (look < 0 ? -1 : 1), real, ears }), `translate(${P_HEAD[0]} ${P_HEAD[1]}) rotate(${tilt}) scale(1.25)`));
  return merge(...parts);
}

// =============================================================================================
// GEPPETTO (feet at 0,0), about 130 tall: a kind old carpenter, bald on top with a fringe of grey
// hair around the back of his head, round spectacles, a round rosy nose and a big white moustache;
// a white shirt with the sleeves rolled up, a slate waistcoat with ochre buttons, terracotta
// trousers and dark slate shoes. Head at G_HEAD; arms from the shoulders (±17,-94).
// legs: centrelines from the hips (default: standing); sit: sitting on a seat at y = -36 (his
// knees forward, feet at y = 0). upper: no legs.
// =============================================================================================
export const G_HEAD = [0, -110];
export const G_ARMS = {
  down: [
    [[-17, -94, 9], [-25, -80, 8], [-28, -66, 7.5], [-28, -60, 7.5]],
    [[17, -94, 9], [25, -80, 8], [28, -66, 7.5], [28, -60, 7.5]],
  ],
};
export const G_LEGS = {
  stand: [
    [[-8, -44, 10], [-8, -22, 9], [-8, -6, 8.5]],
    [[8, -44, 10], [8, -22, 9], [8, -6, 8.5]],
  ],
  sit: [
    [[-8, -40, 10], [8, -38, 9.5], [16, -36, 9], [16, -6, 8.5]],
    [[8, -40, 10], [22, -38, 9.5], [30, -36, 9], [30, -6, 8.5]],
  ],
};
const SHIRT = { c: PAL.sky, o: 0.2 };
export function geppettoHead({ mood = 'happy', look = 0, up = 0 } = {}) {
  const head = 'M-13 -2C-14 10 -8 17 0 17C8 17 14 10 13 -2C13 -15 8 -21 0 -21C-8 -21 -13 -15 -13 -2Z';
  // a fluffy grey fringe round the back of his bald head, above the ears
  const fringeL = 'M-11 -12C-16 -13 -19 -9 -17.4 -6C-20 -4 -19.6 0 -17 1C-19 3 -17.6 7 -14.4 6.4C-13.4 4 -13.2 0 -13 -4C-12.6 -7 -12 -10 -11 -12Z';
  const fringeR = 'M11 -12C16 -13 19 -9 17.4 -6C20 -4 19.6 0 17 1C19 3 17.6 7 14.4 6.4C13.4 4 13.2 0 13 -4C12.6 -7 12 -10 11 -12Z';
  const ears = 'M-13 -1C-16 -2 -16.6 5 -13 5M13 -1C16 -2 16.6 5 13 5';
  const tache = 'M-12 10C-9 5.5 -3 6 0 8C3 6 9 5.5 12 10C13 12 11 13.4 9 12C6 11 3 11 0 10.4C-3 11 -6 11 -9 12C-11 13.4 -13 12 -12 10Z';
  const brows = 'M-9 -7.4q3.4 -2.4 6.6 -0.4M9 -7.4q-3.4 -2.4 -6.6 -0.4';
  const nose = oval(0, 3.6, 2.8, 2.6);
  const specs = `${dot(-5.4, -1.6, 4.2)}${dot(5.4, -1.6, 4.2)}M-1.2 -2q1.2 -1.2 2.4 0M-9.6 -2.4L-12.8 -3.6M9.6 -2.4L12.8 -3.6`;
  const fine = [ears, brows, nose, specs, 'M-11 -12q2 -6 6 -7'];
  const fills = [];
  const glints = [];
  const washes = [];
  const dx = look * 1.1;
  const dy = -up * 1;
  if (mood === 'sleep' || mood === 'sad' || mood === 'laugh' || mood === 'smile') {
    const up2 = mood === 'laugh' || mood === 'smile';
    fine.push(`M-7.6 -1.4q2.2 ${up2 ? -2.4 : 2} 4.4 0M3.2 -1.4q2.2 ${up2 ? -2.4 : 2} 4.4 0`);
  } else {
    fills.push(dot(-5.4 + dx, -1.6 + dy, 1.5), dot(5.4 + dx, -1.6 + dy, 1.5));
    glints.push(dot(-5.8 + dx, -2.2 + dy, 0.45), dot(5 + dx, -2.2 + dy, 0.45));
  }
  if (mood === 'laugh' || mood === 'talk' || mood === 'wow') {
    const mouth = mood === 'wow' ? oval(0, 14.4, 2.2, 2.4) : 'M-4 12.4C-3 16.6 3 16.6 4 12.4Z';
    fine.push(mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'sad') fine.push('M-3 15q3 -2 6 0');
  else fine.push('M-3.4 13.6q3.4 2.4 6.8 0');
  return {
    lines: [head],
    fine: [fringeL, fringeR, tache, ...fine],
    washes: [
      { ...SKIN, d: head },
      { c: PAL.grey, o: 0.7, d: fringeL + fringeR },
      { c: PAL.grey, o: 0.22, d: tache },
      { c: PAL.rose, o: 0.85, d: nose },
      { c: PAL.rose, o: 0.45, d: dot(-9.5, 5, 2.4) + dot(9.5, 5, 2.4) },
      ...washes,
    ],
    whites: [tache, 'M-3 -17C1 -19 5 -18 7 -15C4 -16.4 0 -16.6 -3 -17Z'],
    fills,
    glints,
  };
}
export function geppetto({ mood = 'happy', look = 0, up = 0, tilt = 0, arms = G_ARMS.down, legs, sit = false, upper = false } = {}) {
  const parts = [];
  if (!upper) {
    const L = legs ?? (sit ? G_LEGS.sit : G_LEGS.stand);
    for (const [i, l] of L.entries()) {
      const d = limb(l);
      parts.push({ lines: [d], washes: [{ c: PAL.terracotta, o: 0.7, d: Z(d) }] });
      const [x, y] = l[l.length - 1];
      const [px] = l[l.length - 2];
      const s = Math.abs(x - px) < 2 ? (sit ? 1 : i ? 1 : -1) : Math.sign(x - px);
      const shoe = 'M-5 -3C-7 1 -6 4 -2 4L11 4C15 4 15 -1 11 -2C7 -3 4 -4 -5 -3Z';
      parts.push(place({ lines: [shoe], washes: [{ c: PAL.slate, o: 0.95, d: shoe }] }, `translate(${x} ${y + 2}) scale(${s * 0.9} 0.9)`));
    }
  }
  const hem = sit ? -38 : -42;
  const shirt = `M-12 -95C-18 -94 -21 -88 -21 -78C-21 -66 -20 -54 -19 ${hem}C-6 ${hem + 2} 6 ${hem + 2} 19 ${hem}C20 -54 21 -66 21 -78C21 -88 18 -94 12 -95C6 -97 -6 -97 -12 -95Z`;
  const vest = `M-13 -95C-18 -93 -20 -86 -20 -78C-20 -66 -19 -54 -18 ${hem - 1}L-4 ${hem + 1}L-4 -72L-8 -94ZM13 -95C18 -93 20 -86 20 -78C20 -66 19 -54 18 ${hem - 1}L4 ${hem + 1}L4 -72L8 -94Z`;
  const buttons = [-66, -57, -48].map((y) => oval(6.6, y, 1.5, 1.5)).join('');
  parts.push({
    lines: [shirt],
    fine: [vest, buttons, 'M-8 -94L-1 -86L8 -94'],
    washes: [{ ...SHIRT, d: shirt }, { c: PAL.slate, o: 0.85, d: vest }, { c: PAL.ochre, o: 1, d: buttons }],
  });
  for (const a of arms) {
    parts.push(arm(a, [SHIRT], { hand: 4.4, handFill: { c: PAL.rose, o: 0.5 } }));
    // the rolled-up sleeve: a band half-way down the arm
    const [p, q] = [lerp(a[1], a[2], 0.15), lerp(a[1], a[2], 0.55)];
    const band = limb([[...p, a[1][2] + 2], [...q, a[2][2] + 2]]);
    parts.push({ fine: [Z(band)], washes: [{ ...SHIRT, d: Z(band) }] });
  }
  parts.push(place(geppettoHead({ mood, look, up }), `translate(${G_HEAD[0]} ${G_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

/** A gold coin, face on, centre (0,0), radius r. */
export function coin(r = 4.5) {
  const d = oval(0, 0, r, r);
  return { fine: [d, oval(0, 0, r * 0.55, r * 0.55)], washes: [{ c: PAL.ochre, o: 0.95, d }], glints: [oval(-r * 0.4, -r * 0.4, r * 0.18, r * 0.18)] };
}

/** A little sleeping/sneezing spray of droplets and puffs around (x, y), direction dir (1 right). */
export function puffs(x, y, dir = 1, s = 1) {
  const d = [
    `M${f(x)} ${f(y)}l${f(dir * 16 * s)} ${f(-8 * s)}`,
    `M${f(x)} ${f(y + 4 * s)}l${f(dir * 20 * s)} 0`,
    `M${f(x)} ${f(y + 8 * s)}l${f(dir * 16 * s)} ${f(8 * s)}`,
  ].join('');
  return d;
}
