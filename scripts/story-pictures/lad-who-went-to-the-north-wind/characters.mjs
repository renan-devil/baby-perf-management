import { PAL, rng } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Lad who went to the North Wind: the Lad, the North Wind, the greedy innkeeper, the ram, the
// magic tablecloth, the stick and the little things they carry, shared by the five pictures. Each is
// drawn once here and placed in each picture with a transform (place); flip with scale(-1 1). The
// build only draws files named <n>.mjs, so this file is not a picture. Standing characters have
// their feet at y = 0.

export { at, compose, dot, f, limb, merge, oval, place };

/** A bumpy closed loop around (cx, cy): a cloud, a fleece, a beard. */
export function bumps(cx, cy, rx, ry, n, bump, seed) {
  const r = rng(seed);
  const pt = (a, k) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const [x, y] = pt(a, 1 + (r() - 0.5) * 0.06);
    if (i === 0) d += `M${f(x)} ${f(y)}`;
    else {
      const [qx, qy] = pt(((i - 0.5) / n) * Math.PI * 2, 1 + bump * (0.8 + r() * 0.5));
      d += `Q${f(qx)} ${f(qy)} ${f(x)} ${f(y)}`;
    }
  }
  return `${d}Z`;
}

/** A hand-drawn spiral curl of radius r around (cx, cy), turning `turns` times (for fleece and horns). */
export function curl(cx, cy, r, turns = 1.4, start = 0, dir = 1) {
  const steps = Math.round(turns * 8);
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const a = start + dir * (i / 8) * Math.PI * 2;
    const k = r * (1 - (i / steps) * 0.75);
    const [x, y] = [cx + Math.cos(a) * k, cy + Math.sin(a) * k];
    d += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`;
  }
  return d;
}

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy' (open eyes, smile), 'wow' (eyes wide,
 * mouth an "o"), 'oh' (eyebrows up, worried "o"), 'sleep' (eyes shut, a little smile), 'laugh' (eyes
 * shut, mouth wide open), 'grin' (open eyes, a wide toothy grin), 'sly' (eyes looking to our right, a
 * crooked smile).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  if (mood === 'sleep') {
    fine.push(shut(false), `M${-w + 2} ${my}q${w - 2} 3 ${2 * w - 4} 0`);
  } else if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 10} ${w} ${my + 10} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(shut(true), mouth);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
  } else {
    const dx = mood === 'sly' ? 1.4 : 0;
    const rr = mood === 'wow' || mood === 'oh' ? r + 0.4 : r;
    fills.push(dot(-ex + dx, ey, rr), dot(ex + dx, ey, rr));
    glints.push(dot(-ex + dx - 0.5, ey - 0.6, 0.55), dot(ex + dx - 0.5, ey - 0.6, 0.55));
    if (mood === 'wow') {
      fills.push(oval(0, my + 1.5, 2.6, 3.2));
      fine.push(`M${-ex - 3} ${ey - 6}q3 -3 6 0M${ex - 3} ${ey - 6}q3 -3 6 0`);
    } else if (mood === 'oh') {
      fills.push(oval(0, my + 0.5, 1.8, 2.2));
      fine.push(`M${-ex - 3} ${ey - 4}L${-ex + 3} ${ey - 6}M${ex + 3} ${ey - 4}L${ex - 3} ${ey - 6}`);
    } else if (mood === 'grin') {
      const mouth = `M${-w - 1} ${my - 1}C${-w / 2} ${my + 1} ${w / 2} ${my + 1} ${w + 1} ${my - 1}C${w} ${my + 6} ${-w} ${my + 6} ${-w - 1} ${my - 1}Z`;
      fine.push(mouth);
      washes.push({ c: PAL.red, o: 0.6, d: mouth });
    } else if (mood === 'sly') fine.push(`M${-w + 1} ${my + 1}q${w} 3 ${2 * w} -2`, `M${-ex - 3} ${ey - 4}L${-ex + 3} ${ey - 3}M${ex + 3} ${ey - 5}L${ex - 3} ${ey - 3}`);
    else fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.7, hand = 4.4) {
  const d = limb(pts);
  if (!hand) return { lines: [d], washes: [{ c: sleeve, o, d: `${d}Z` }] };
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

/** The angle (degrees) of the last segment of a limb, for turning a boot along it. */
const endAngle = (pts) => {
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
};

// =============================================================================================
// THE LAD (feet at 0,0, facing us), about 136 tall to the bobble of his cap: shaggy fair hair poking
// out in tufts, a red knitted cap with a ribbed band and a bobble, rosy cheeks, a short slate-blue
// jacket with a turned-down collar, brown trousers and dark boots. Head (centre of the face) at
// L_HEAD; arms are two limb centrelines from the shoulders (±12,-88), legs two from the hips (±7,-46).
// =============================================================================================
export const L_HEAD = [0, -106];
const lFace = oval(0, 4, 13, 15);
const lCap = 'M-14 -8C-15 -20 -7 -26 1 -26C10 -26 16 -19 14 -8Z';
const lBand = 'M-16 -9C-6 -12 6 -12 16 -9L16 -2C6 -5 -6 -5 -16 -2Z';
const lBobble = oval(4, -29, 5, 4.5);
const lHair =
  'M-15 -3C-21 -1 -22 5 -17 8C-21 11 -17 17 -12 13L-11 3ZM15 -3C21 -1 22 5 17 8C21 11 17 17 12 13L11 3ZM-12 -4L-9 2L-6 -1L-3 3L0 -1L3 3L6 -1L9 2L12 -4Z';

export function ladHead({ mood = 'happy' } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 7.5, my: 15, r: 1.8, w: 5 });
  return {
    lines: [lFace, lCap, lBand, lBobble],
    fine: [
      lHair,
      'M-10 -8l0 5M-5 -9l0 5M0 -9.5l0 5M5 -9l0 5M10 -8l0 5',
      'M-6 -19q4 -3 8 -1',
      'M0 9.5c2 1.3 2 2.7 -0.5 2.9',
      ...m.fine,
    ],
    washes: [
      { c: PAL.rose, o: 0.3, d: lFace },
      { c: PAL.ochre, o: 0.75, d: lHair },
      { c: PAL.red, o: 0.85, d: lCap + lBand + lBobble },
      { c: PAL.rose, o: 0.65, d: dot(-8.5, 13, 2.5) + dot(8.5, 13, 2.5) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

export const L_ARMS = {
  down: [
    [[-12, -88, 8], [-18, -72, 7], [-20, -56, 7]],
    [[12, -88, 8], [18, -72, 7], [20, -56, 7]],
  ],
  // our left hand clutching his cap, our right arm held out (the bowl in it), on the cover
  capBowl: [
    [[-12, -88, 8], [-28, -98, 7], [-21, -118, 7]],
    [[12, -88, 8], [26, -80, 7], [40, -84, 7]],
  ],
  // both hands up beside his face, palms out: amazed
  hands: [
    [[-12, -88, 8], [-28, -86, 7], [-30, -108, 7]],
    [[12, -88, 8], [28, -86, 7], [30, -108, 7]],
  ],
  // our left arm thrown up in a cheer, our right arm down holding a coin out
  cheer: [
    [[-12, -90, 8], [-26, -108, 7], [-30, -132, 7]],
    [[12, -88, 8], [24, -74, 7], [34, -62, 7]],
  ],
  // arms folded across his chest (the hands tucked out of sight)
  crossed: [
    [[-12, -88, 8], [-20, -70, 7], [-2, -66, 7], [15, -70, 7]],
    [[12, -88, 8], [20, -74, 7], [2, -77, 7], [-15, -78, 7]],
  ],
};
export const L_LEGS = {
  stand: [
    [[-7, -46, 10], [-9, -24, 9.5], [-10, -6, 8.5]],
    [[7, -46, 10], [9, -24, 9.5], [10, -6, 8.5]],
  ],
  // feet planted wide, bracing against the wind
  brace: [
    [[-7, -46, 10], [-14, -24, 9.5], [-22, -6, 8.5]],
    [[7, -46, 10], [14, -24, 9.5], [20, -6, 8.5]],
  ],
};
const lJacket = 'M-12 -92C-18 -80 -20 -62 -21 -44C-8 -41 8 -41 21 -44C20 -62 18 -80 12 -92C4 -95 -4 -95 -12 -92Z';
const lCollar = 'M-11 -92L-3 -82L0 -90L3 -82L11 -92C4 -95 -4 -95 -11 -92Z';
const lBoot = 'M-4.5 -3L-5 5C-1 7 7 7 10 5C11 1 7 -1 4.5 -2Z';

export function lad({ mood = 'happy', tilt = 0, arms = L_ARMS.down, legs = L_LEGS.stand, toes = [-1, 1] } = {}) {
  const legParts = legs.map((l, i) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const b = place({ lines: [lBoot] }, `translate(${x} ${y}) rotate(${endAngle(l) - 90}) scale(${toes[i]} 1)`).lines[0];
    return {
      lines: [d, b],
      washes: [
        { c: PAL.terracotta, o: 0.6, d: `${d}Z` },
        { c: PAL.ink, o: 0.15, d: `${d}Z` },
        { c: PAL.ink, o: 0.55, d: b },
      ],
    };
  });
  const body = {
    lines: [lJacket],
    fine: [lCollar, 'M0 -84L0 -43', dot(-3, -76, 1.1), dot(-3, -64, 1.1), dot(-3, -52, 1.1), 'M-16 -54l8 0M8 -54l8 0'],
    washes: [{ c: PAL.slate, o: 0.75, d: lJacket }],
    whites: [lCollar],
  };
  const armParts = arms.map((a) => arm(a, PAL.slate, 0.75, arms === L_ARMS.crossed ? 0 : 4.4));
  const head = place(ladHead({ mood }), `translate(${L_HEAD[0]} ${L_HEAD[1]}) rotate(${tilt})`);
  return merge(...legParts, body, ...armParts, head);
}

// =============================================================================================
// THE NORTH WIND (centre of the face at 0,0), about 120 across: a big round face with puffed-out
// rosy cheeks, bushy frowning eyebrows, squeezed eyes and pursed lips blowing to our right, in a
// mane and beard of grey-white cloud. WIND_MOUTH is where the lips are.
// =============================================================================================
export const WIND_MOUTH = [22, 18];
export function northWind() {
  const cloud = bumps(-2, 0, 58, 54, 15, 0.2, 7);
  const face =
    'M-30 -6C-34 -30 -14 -42 4 -42C24 -42 40 -28 38 -8C50 0 50 22 34 28C24 40 -16 40 -26 28C-42 22 -44 0 -30 -6Z';
  const lips = oval(22, 18, 6.5, 5.5);
  const hole = oval(23, 18, 2.6, 2.2);
  const nose = 'M6 -6C2 -2 2 6 8 7C12 8 14 4 12 0';
  const brows = 'M-26 -18C-22 -30 -10 -32 -2 -22C-10 -24 -18 -22 -26 -18ZM10 -22C18 -32 30 -30 34 -18C28 -22 18 -24 10 -22Z';
  const eyes = 'M-20 -12l5 2.5l-5 2.5M-6 -12l-5 2.5l5 2.5M12 -12l5 2.5l-5 2.5M26 -12l-5 2.5l5 2.5';
  const cheeks = 'M-20 4q-5 9 1 16M36 4q5 9 -1 16';
  const wisps = 'M-50 -24q8 -4 12 2M-52 10q8 -2 10 6M-36 44q6 -6 12 -2M-20 -50q6 6 2 12M14 -52q2 8 -4 12M44 -38q-2 8 -8 8M50 36q-8 -2 -8 -10';
  return {
    lines: [cloud, face, lips],
    fine: [nose, brows, eyes, cheeks, wisps, 'M2 30q6 3 12 0'],
    washes: [
      { c: PAL.slate, o: 0.35, d: cloud + face, rule: 'evenodd' },
      { c: PAL.sky, o: 0.45, d: cloud + face, rule: 'evenodd' },
      { c: PAL.rose, o: 0.35, d: face },
      { c: PAL.rose, o: 0.7, d: oval(-28, 12, 12, 11) + oval(38, 12, 11, 11) },
      { c: PAL.grey, o: 0.9, d: brows },
      { c: PAL.red, o: 0.7, d: lips },
    ],
    fills: [hole],
  };
}

// =============================================================================================
// THE INNKEEPER (feet at 0,0, facing us), about 130 tall: round and bald with grey tufts over his
// ears, a big drooping moustache, a red nose, a terracotta shirt over a big belly, a long white apron
// tied at his waist, grey trousers and black shoes. Head at I_HEAD; arms from the shoulders (±17,-80);
// legs from the hips (±9,-28).
// =============================================================================================
export const I_HEAD = [0, -100];
const iFace = 'M-16 2C-17 -14 -9 -22 0 -22C9 -22 17 -14 16 2C16 14 9 19 0 19C-9 19 -16 14 -16 2Z';
const iTufts = 'M-16 -2C-22 -4 -23 4 -19 6C-23 9 -19 14 -15 10ZM16 -2C22 -4 23 4 19 6C23 9 19 14 15 10Z';
const iMoustache = 'M0 5C-6 2 -14 3 -18 9C-20 13 -22 14 -25 12C-22 18 -12 16 -6 11C-3 9 -1 9 0 9C1 9 3 9 6 11C12 16 22 18 25 12C22 14 20 13 18 9C14 3 6 2 0 5Z';
const iNose = oval(0, 1, 4.5, 4.2);

export function innHead({ mood = 'sly' } = {}) {
  const m = faceMarks({ mood, ex: 6, ey: -5, my: 13, r: 1.8, w: 5 });
  return {
    lines: [iFace, iMoustache],
    fine: [iTufts, iNose, 'M-6 -17q4 -3 9 -2', 'M-17 -1q-3 2 -1 6M17 -1q3 2 1 6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.45, d: iFace },
      { c: PAL.grey, o: 0.85, d: iTufts },
      { c: PAL.grey, o: 0.95, d: iMoustache },
      { c: PAL.slate, o: 0.3, d: iMoustache },
      { c: PAL.red, o: 0.6, d: iNose },
      ...m.washes,
    ],
    whites: [dot(-5, -16, 2.2)],
    fills: m.fills,
    glints: m.glints,
  };
}

export const I_ARMS = {
  down: [
    [[-17, -80, 9], [-27, -64, 8], [-28, -48, 8]],
    [[17, -80, 9], [27, -64, 8], [28, -48, 8]],
  ],
  // our left arm raised, holding a candle up; our right arm clamping a bundle against his side
  sneak: [
    [[-17, -80, 9], [-32, -74, 8], [-34, -96, 8]],
    [[17, -80, 9], [32, -66, 8], [22, -52, 8]],
  ],
  // our left arm holding the folded cloth out to our left; our right hand clutching his belly
  giveBack: [
    [[-17, -80, 9], [-32, -70, 8], [-48, -70, 8]],
    [[17, -80, 9], [28, -62, 8], [12, -50, 8]],
  ],
};
export const I_LEGS = {
  stand: [
    [[-9, -28, 11], [-10, -14, 10], [-11, -4, 9]],
    [[9, -28, 11], [10, -14, 10], [11, -4, 9]],
  ],
  // tiptoeing: our right leg lifted with the knee bent
  tiptoe: [
    [[-9, -28, 11], [-11, -14, 10], [-9, -4, 9]],
    [[9, -28, 11], [22, -20, 10], [24, -8, 9]],
  ],
  // knees knocking, wobbling with laughter
  wobble: [
    [[-9, -28, 11], [-3, -15, 10], [-13, -4, 9]],
    [[9, -28, 11], [3, -15, 10], [13, -4, 9]],
  ],
};
const iBody = 'M-15 -84C-30 -80 -36 -56 -30 -34C-26 -24 -14 -22 0 -22C14 -22 26 -24 30 -34C36 -56 30 -80 15 -84C6 -88 -6 -88 -15 -84Z';
const iApron = 'M-16 -62C-6 -60 6 -60 16 -62L20 -24C8 -20 -8 -20 -20 -24Z';
const iBib = 'M-10 -80L10 -80L13 -62L-13 -62Z';
const iShoe = 'M-5 -3C-12 -3 -14 4 -9 5L7 5C9 2 6 -2 3 -3Z';

export function innkeeper({ mood = 'sly', tilt = 0, arms = I_ARMS.down, legs = I_LEGS.stand, toes = [-1, 1] } = {}) {
  const legParts = legs.map((l, i) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const s = place({ lines: [iShoe] }, `translate(${x} ${y}) rotate(${endAngle(l) - 90}) scale(${toes[i]} 1)`).lines[0];
    return { lines: [d, s], washes: [{ c: PAL.grey, o: 0.8, d: `${d}Z` }, { c: PAL.ink, o: 0.7, d: s }] };
  });
  const body = {
    lines: [iBody],
    fine: [iApron, iBib, 'M-16 -62C-22 -60 -26 -62 -28 -66M16 -62C22 -60 26 -64 26 -68', 'M-8 -50q2 12 0 22M8 -50q-2 12 0 22'],
    washes: [{ c: PAL.terracotta, o: 0.7, d: iBody + iApron + iBib, rule: 'evenodd' }],
  };
  const armParts = arms.map((a) => arm(a, PAL.terracotta, 0.7, 5));
  const head = place(innHead({ mood }), `translate(${I_HEAD[0]} ${I_HEAD[1]}) rotate(${tilt})`);
  return merge(...legParts, body, ...armParts, head);
}

// =============================================================================================
// THE RAM (feet at 0,0, facing our left), about 100 long and 80 tall: a big curly cream fleece,
// a long grey face with drooping ears and a dark eye, two curling ochre horns and four thin legs.
// =============================================================================================
export function ram() {
  const fleece = bumps(4, -46, 42, 24, 16, 0.18, 11);
  const curls = (() => {
    const r = rng(5);
    const out = [];
    for (const [x, y] of [[-16, -54], [0, -60], [18, -56], [-6, -40], [12, -38], [30, -46], [-22, -38], [24, -64]]) {
      out.push(curl(x + (r() - 0.5) * 3, y + (r() - 0.5) * 3, 4 + r() * 1.5, 1.2, r() * 6));
    }
    return out.join('');
  })();
  const face = 'M-30 -60C-40 -66 -54 -62 -58 -50C-62 -38 -60 -28 -54 -24C-48 -20 -40 -24 -38 -32C-36 -40 -28 -50 -30 -60Z';
  const horn = oval(-28, -56, 11, 11);
  const hornCurl = curl(-28, -56, 8.5, 1.5, 3.4, 1);
  const ear = 'M-38 -44C-32 -40 -24 -38 -20 -40C-24 -44 -32 -46 -38 -46';
  const legs = ['M-22 -26L-24 0', 'M-12 -24L-11 0', 'M20 -24L22 0', 'M32 -28L34 0'].map((d) => {
    const [, x0, y0, x1, y1] = d.match(/M(-?\d+) (-?\d+)L(-?\d+) (-?\d+)/).map(Number);
    return limb([[x0, y0, 6], [x1, y1, 5]]);
  });
  const tail = bumps(48, -48, 6, 6, 6, 0.3, 3);
  return {
    lines: [fleece, face, horn, ...legs, tail],
    fine: [curls, ear, hornCurl, 'M-58 -32q3 3 7 1', 'M-56 -38c2 0 3 -1 3 -3'],
    washes: [
      { c: PAL.grey, o: 0.28, d: fleece + tail },
      { c: PAL.ochre, o: 0.18, d: fleece },
      { c: PAL.grey, o: 0.85, d: face + ear },
      { c: PAL.slate, o: 0.5, d: legs.map((l) => `${l}Z`).join('') },
      { c: PAL.ochre, o: 0.9, d: horn },
    ],
    fills: [dot(-48, -48, 2.1)],
    glints: [dot(-48.6, -48.6, 0.6)],
  };
}

// =============================================================================================
// THINGS
// =============================================================================================

/** The wooden flour bowl (centre of the rim at 0,0), about 30 across. */
export function bowl() {
  const rim = oval(0, 0, 15, 4);
  const b = 'M-15 0C-14 12 14 12 15 0';
  return {
    lines: [rim, b],
    fine: ['M-9 7q9 3 18 0'],
    washes: [{ c: PAL.terracotta, o: 0.75, d: `${b}C10 3 -10 3 -15 0Z` }, { c: PAL.ochre, o: 0.6, d: rim }],
  };
}

/**
 * The magic tablecloth spread flat on the ground, seen from the front: corners at (±w, 0) behind
 * and (±(w+20), h) in front. White with a red check border and a fringe.
 */
export function tablecloth(w = 80, h = 46) {
  const W = w + 20;
  const out = `M${-w} 0L${w} 0L${W} ${h}L${-W} ${h}Z`;
  const k = 6; // border width
  const iw = w - 8;
  const iW = W - 12;
  const inner = `M${-iw} ${k}L${iw} ${k}L${iW} ${h - k}L${-iW} ${h - k}Z`;
  const border = `${out}${inner}`;
  // faint red checks woven into the white middle, as washes so the food sits on top of them
  let checks = '';
  for (let i = -4; i <= 4; i++) {
    const t = i / 4.6;
    checks += `M${f(t * iw - 2)} ${k}L${f(t * iw + 2)} ${k}L${f(t * iW + 2.6)} ${h - k}L${f(t * iW - 2.6)} ${h - k}Z`;
  }
  for (const y of [h * 0.36, h * 0.66]) {
    const half = iw + ((iW - iw) * (y - k)) / (h - 2 * k);
    checks += `M${f(-half)} ${f(y - 2)}L${f(half)} ${f(y - 2)}L${f(half + 1)} ${f(y + 2)}L${f(-half - 1)} ${f(y + 2)}Z`;
  }
  let fringe = '';
  for (let i = -9; i <= 9; i++) {
    const x = (i / 9.4) * W;
    fringe += `M${f(x)} ${h}l${f(i * 0.2)} 5`;
  }
  return {
    lines: [out],
    fine: [inner, fringe],
    washes: [{ c: PAL.red, o: 0.75, d: border, rule: 'evenodd' }, { c: PAL.red, o: 0.3, d: checks }],
  };
}

/** The tablecloth rolled into a bundle (centre at 0,0), about 40 long: white with red check stripes. */
export function clothRoll() {
  const roll = 'M-20 -8C-10 -12 10 -12 20 -8C24 -4 24 4 20 8C10 12 -10 12 -20 8C-24 4 -24 -4 -20 -8Z';
  const end = oval(-20, 0, 4, 8);
  const flap = 'M20 8C24 14 22 20 16 24L10 20C14 16 16 12 14 10';
  const stripes = 'M-12 -10.5L-12 10.5M-4 -11L-4 11M4 -11L4 11M12 -10.5L12 10.5M-20 -2L20 -2M-20 3L20 3';
  return {
    lines: [roll, flap],
    fine: [end],
    once: [stripes, 'M14 14l6 3M12 18l5 3'],
    washes: [
      { c: PAL.red, o: 0.7, d: 'M-14 -10.5L-10 -10.5L-10 10.5L-14 10.5ZM2 -11L6 -11L6 11L2 11ZM-21 -4L21 -4L21 1L-21 1Z' },
      { c: PAL.red, o: 0.5, d: 'M20 8C24 14 22 20 16 24L10 20C14 16 16 12 14 10Z' },
    ],
  };
}

/** The tablecloth folded and hanging from a hand at (0,0): about 40 across, 46 long, with red checks. */
export function clothHanging() {
  const c = 'M-18 0C-6 -3 6 -3 18 0C20 14 22 30 22 44C8 47 -8 47 -22 44C-22 30 -20 14 -18 0Z';
  const folds = 'M-8 4C-6 18 -10 30 -8 44M8 4C10 18 6 30 9 44';
  // red checks, as washes: three stripes down and three across
  let checks = '';
  for (const x of [-12, 0, 12]) checks += `M${x - 2.5} 0L${x + 2.5} 0L${x * 1.2 + 2.5} 45L${x * 1.2 - 2.5} 45Z`;
  for (const y of [10, 23, 36]) checks += `M-${19 + y / 16} ${y - 2.5}L${19 + y / 16} ${y - 2.5}L${19 + y / 16} ${y + 2.5}L-${19 + y / 16} ${y + 2.5}Z`;
  return {
    lines: [c],
    fine: [folds, 'M-20 45l-1 4M-13 46l0 4M-6 46l0 4M1 46l0 4M8 46l0 4M15 46l0 4M21 45l1 4'],
    washes: [
      { c: PAL.red, o: 0.15, d: c },
      { c: PAL.red, o: 0.5, d: checks },
    ],
  };
}

/** The magic stick (centre at 0,0), along y from -55 to 55: a knobbly walking stick with a crook. */
export function stick() {
  const s = limb([[0, 55, 5], [1, 10, 5.5], [-1, -30, 5.5], [0, -46, 6], [8, -56, 6], [16, -50, 5.5], [15, -42, 5]]);
  return {
    lines: [s],
    fine: ['M1 20l4 -4M-1 -12l-4 -3M0 40l3 2'],
    washes: [{ c: PAL.terracotta, o: 0.8, d: `${s}Z` }, { c: PAL.ochre, o: 0.4, d: `${s}Z` }],
  };
}

/** A gold coin at (x, y) of radius r; tipped (0..1) squashes it towards edge-on. */
export function coin(x, y, r = 5, tipped = 0) {
  const ry = r * (1 - tipped * 0.7);
  const o = oval(x, y, r, ry);
  return {
    lines: [o],
    fine: tipped < 0.5 ? [oval(x, y, r * 0.55, ry * 0.55)] : [],
    washes: [{ c: PAL.ochre, o: 0.95, d: o }],
    glints: [dot(x - r * 0.35, y - ry * 0.35, Math.max(0.6, r * 0.18))],
  };
}

/** A round loaf of bread (base centre at 0,0), about 34 across. */
export function loaf() {
  const b = 'M-17 0C-19 -10 -10 -18 0 -18C10 -18 19 -10 17 0Z';
  return { lines: [b], fine: ['M-8 -14l4 6M0 -16l3 7M8 -13l3 6'], washes: [{ c: PAL.ochre, o: 0.85, d: b }, { c: PAL.terracotta, o: 0.3, d: b }] };
}

/** A pie in its dish (base centre at 0,0), about 36 across, with a lattice top. */
export function pie() {
  const dish = 'M-18 -8L-14 0L14 0L18 -8Z';
  const top = oval(0, -9, 18, 5);
  return {
    lines: [dish, top],
    fine: ['M-10 -13L-4 -5M-2 -14L4 -5M6 -13L10 -7M-14 -9L14 -9'],
    washes: [{ c: PAL.slate, o: 0.6, d: dish }, { c: PAL.ochre, o: 0.85, d: top }, { c: PAL.terracotta, o: 0.4, d: top }],
  };
}

/** A round jug (base centre at 0,0), about 32 tall, with a spout and handle. */
export function jug() {
  const body = 'M-9 0C-15 -6 -15 -18 -8 -24L-8 -30L8 -30L9 -24C15 -18 15 -6 9 0Z';
  return {
    lines: [body, 'M8 -30L15 -34L11 -26', 'M-11 -22C-19 -22 -19 -8 -12 -7'],
    fine: ['M-8 -24L9 -24'],
    washes: [{ c: PAL.sky, o: 0.75, d: body }, { c: PAL.slate, o: 0.35, d: body }],
  };
}

/** A string of sausages lying in a curve, starting at (0,0) and going right. */
export function sausages() {
  const s = [];
  const pts = [[0, 0, 10], [12, -4, 10], [24, -3, 10]];
  for (const [x, y] of pts) s.push(`M${x} ${y}C${x} ${y - 4} ${x + 10} ${y - 5} ${x + 11} ${y - 1}C${x + 12} ${y + 3} ${x + 1} ${y + 4} ${x} ${y}Z`);
  return { lines: s, fine: ['M11 -2.5l1.5 -1M23 -3.5l1.5 0'], washes: [{ c: PAL.terracotta, o: 0.85, d: s.join('') }] };
}

/** A red apple (base centre at 0,0), about 12 across. */
export function apple() {
  const a = 'M0 -10C-6 -13 -8 -5 -6 -1C-4 2 4 2 6 -1C8 -5 6 -13 0 -10Z';
  return { lines: [a], fine: ['M0 -10l1 -4M1 -13c3 -2 5 -1 5 0'], washes: [{ c: PAL.red, o: 0.8, d: a }] };
}
