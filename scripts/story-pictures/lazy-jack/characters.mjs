import { PAL, rays } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Lazy Jack: Jack and his mother, shared by the five pictures. Each is drawn once here and placed in
// each picture with a transform (place); flip with scale(-1 1). The build only draws files named
// <n>.mjs, so this file is not a picture. Standing characters have their feet at y = 0.

export { at, compose, dot, f, limb, merge, oval, place };

/** Little burst marks (a scratch, a splash, a laugh) around (cx, cy). */
export const burst = (cx, cy, r1, r2, n, seed = 3, offset = 0) => rays(cx, cy, r1, r2, n, seed, offset);

/** The angle (degrees) of the last segment of a limb, for turning a boot along it. */
const endAngle = (pts) => {
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
};

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy' (open eyes, smile), 'lazy' (eyes
 * shut, a contented smile), 'ouch' (eyes squeezed shut, mouth open and wobbly), 'strain' (eyes
 * squeezed shut, teeth gritted), 'cross' (eyebrows down, mouth open shouting), 'laugh' (eyes shut,
 * mouth wide open).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  const squeeze = `M${-ex - 3} ${ey - 2.5}l5 2.5l-5 2.5M${ex + 3} ${ey - 2.5}l-5 2.5l5 2.5`;
  if (mood === 'lazy') {
    fine.push(shut(false), `M${-w + 1} ${my}q${w - 1} 4 ${2 * w - 2} 0`);
  } else if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 9} ${w} ${my + 9} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(shut(true), mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'ouch') {
    const mouth = `M${-w} ${my + 1}q${w / 2} -3 ${w} 0q${w / 2} -3 ${w} 0C${w} ${my + 7} ${-w} ${my + 7} ${-w} ${my + 1}Z`;
    fine.push(squeeze, mouth);
    washes.push({ c: PAL.red, o: 0.7, d: mouth });
  } else if (mood === 'strain') {
    const mouth = `M${-w} ${my - 1}L${w} ${my - 1}L${w - 1} ${my + 3}L${-w + 1} ${my + 3}Z`;
    fine.push(squeeze, mouth, `M${-w + 3} ${my - 1}l0 4M0 ${my - 1}l0 4M${w - 3} ${my - 1}l0 4`);
  } else {
    fills.push(dot(-ex, ey, r), dot(ex, ey, r));
    glints.push(dot(-ex - 0.5, ey - 0.6, 0.55), dot(ex - 0.5, ey - 0.6, 0.55));
    if (mood === 'cross') {
      const mouth = oval(0, my + 2, 3.2, 3);
      fine.push(`M${-ex - 4} ${ey - 6}L${-ex + 3} ${ey - 3}M${ex + 4} ${ey - 6}L${ex - 3} ${ey - 3}`);
      fills.push(mouth);
    } else fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.6, hand = 4.4) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

// =============================================================================================
// JACK (feet at 0,0, facing us), about 136 tall to the tips of his hair: a gangly boy with a mop
// of straw-yellow hair sticking up in spikes, rosy cheeks, a too-big sky-blue coat with an ochre
// patch on one side and a big pocket on the other (our right), brown trousers and slate boots.
// Head at J_HEAD; arms are two limb centrelines from the shoulders (±12,-90), legs two from the
// hips (±7,-36).
// =============================================================================================
export const J_HEAD = [0, -108];
const jFace = oval(0, 0, 13, 14);
const jHair =
  'M-14 0C-20 -3 -20 -11 -15 -14C-19 -19 -14 -25 -8 -21C-7 -28 1 -29 2 -23C6 -29 14 -26 12 -19C18 -20 20 -14 16 -11C21 -7 19 -1 14 0C12 -6 8 -9 4 -8C1 -11 -5 -11 -8 -7C-10 -6 -12 -4 -14 0Z';
const jHairStrands = 'M-9 -14q3 -3 6 -2M2 -15q3 -2 6 0M1 -27C2 -33 7 -35 10 -33';

export function jackHead({ mood = 'happy' } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 1, my: 7, r: 1.9, w: 5.5 });
  return {
    lines: [jFace, jHair],
    fine: [jHairStrands, 'M0 2c2 1.5 2 3.4 -0.5 3.6', 'M-13 2q-3 1 -1 5M13 2q3 1 1 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: jFace },
      { c: PAL.ochre, o: 0.95, d: jHair },
      { c: PAL.rose, o: 0.65, d: dot(-8.5, 6, 2.6) + dot(8.5, 6, 2.6) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

export const J_ARMS = {
  down: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [19, -74, 7], [21, -58, 7]],
  ],
  // hands folded behind his head (lying in the sun)
  pillow: [
    [[-12, -90, 8], [-27, -100, 7], [-17, -114, 7]],
    [[12, -90, 8], [27, -100, 7], [17, -114, 7]],
  ],
  // walking along, arms swinging: our left arm back, our right arm up in a cheerful wave
  swing: [
    [[-12, -90, 8], [-22, -76, 7], [-30, -64, 7]],
    [[12, -90, 8], [21, -106, 7], [22, -126, 7]],
  ],
  // both arms up, holding something above his head
  up: [
    [[-12, -92, 8], [-25, -108, 7], [-27, -128, 7]],
    [[12, -92, 8], [25, -108, 7], [27, -128, 7]],
  ],
  // both arms stretched up high, holding something well above his head
  high: [
    [[-12, -92, 8], [-26, -114, 7], [-29, -140, 7]],
    [[12, -92, 8], [26, -114, 7], [29, -140, 7]],
  ],
  // our left arm reaching back (pulling a string), our right arm swinging forward
  pull: [
    [[-12, -90, 8], [-24, -78, 7], [-36, -70, 7]],
    [[12, -90, 8], [18, -76, 7], [22, -62, 7]],
  ],
};
export const J_LEGS = {
  stand: [
    [[-7, -36, 10], [-9, -20, 9.5], [-10, -6, 8.5]],
    [[7, -36, 10], [9, -20, 9.5], [10, -6, 8.5]],
  ],
  walk: [
    [[-7, -36, 10], [-12, -20, 9.5], [-18, -6, 8.5]],
    [[7, -36, 10], [12, -20, 9.5], [16, -6, 8.5]],
  ],
  // lying on his back: our right knee up (to +x, which is "up" once he is turned to lie down)
  knee: [
    [[-7, -36, 10], [-8, -20, 9.5], [-9, -6, 8.5]],
    [[7, -36, 10], [26, -26, 9.5], [16, -8, 8.5]],
  ],
  // knees out, wobbling under a heavy load
  wobble: [
    [[-7, -36, 10], [-17, -20, 9.5], [-14, -6, 8.5]],
    [[7, -36, 10], [17, -20, 9.5], [14, -6, 8.5]],
  ],
};
const jCoat = 'M-12 -93C-17 -78 -19 -56 -21 -34C-8 -31 8 -31 21 -34C19 -56 17 -78 12 -93C4 -96 -4 -96 -12 -93Z';
const jLapels = 'M-7 -94L0 -78L7 -94M0 -78L0 -33';
const jPocket = 'M5 -58L17 -59L18 -45C14 -42 8 -42 5 -44Z';
const jPatch = 'M-16 -72L-8 -73L-8 -63L-16 -62Z';
const jBoot = 'M-4.5 -3L-5 5C-1 7 7 7 10 5C11 1 7 -1 4.5 -2Z';
export const J_POCKET = [11, -52];

export function jack({ mood = 'happy', tilt = 0, arms = J_ARMS.down, legs = J_LEGS.stand, toes = [-1, 1] } = {}) {
  const legParts = legs.map((l, i) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const b = place({ lines: [jBoot] }, `translate(${x} ${y}) rotate(${endAngle(l) - 90}) scale(${toes[i]} 1)`).lines[0];
    return {
      lines: [d, b],
      washes: [
        { c: PAL.terracotta, o: 0.7, d: `${d}Z` },
        { c: PAL.ink, o: 0.12, d: `${d}Z` },
        { c: PAL.slate, o: 0.9, d: b },
      ],
    };
  });
  const body = {
    lines: [jCoat],
    fine: [jLapels, jPocket, jPatch, 'M-15 -70l5 0M-15 -66l5 0', dot(-3, -70, 1.1), dot(-3, -58, 1.1), dot(-3, -46, 1.1)],
    washes: [
      { c: PAL.sky, o: 0.85, d: jCoat },
      { c: PAL.slate, o: 0.25, d: jPocket },
      { c: PAL.ochre, o: 0.9, d: jPatch },
    ],
    whites: ['M-7 -94L0 -80L7 -94C3 -95 -3 -95 -7 -94Z'],
  };
  const armParts = arms.map((a) => arm(a, PAL.sky, 0.85));
  const head = place(jackHead({ mood }), `translate(${J_HEAD[0]} ${J_HEAD[1]}) rotate(${tilt})`);
  return merge(...legParts, body, ...armParts, head);
}

// =============================================================================================
// JACK'S MOTHER (feet at 0,0, facing us), about 136 tall: grey hair in a bun, a long rose dress, a
// white apron, her left fist on her hip (our left) and her right arm (our right) raised, shaking a
// broom. mood: 'cross' (shouting) or 'happy'.
// =============================================================================================
const mFace = oval(0, 0, 12, 13);
const mHair = 'M-12 -2C-15 -11 -9 -16 0 -16C9 -16 15 -11 12 -2C10 -7 5 -10 0 -9C-5 -10 -10 -7 -12 -2Z';
const mBun = oval(0, -20, 7, 6);
const mDress = 'M-11 -101C-17 -78 -24 -40 -28 -6C-10 -3 10 -3 28 -6C24 -40 17 -78 11 -101C4 -104 -4 -104 -11 -101Z';
const mApron = 'M-11 -78L11 -78L16 -12C6 -10 -6 -10 -16 -12Z';
export const M_HEAD = [0, -118];
export const M_HAND = [34, -134];

export function mother({ mood = 'cross', tilt = 0 } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 0, my: 6.5, r: 1.7, w: 4.5 });
  const head = place(
    {
      lines: [mFace, mHair, mBun],
      fine: ['M0 1c2 1.5 2 3.2 -0.5 3.4', 'M-4 -20q4 -3 8 0', ...m.fine],
      washes: [
        { c: PAL.rose, o: 0.3, d: mFace },
        { c: PAL.grey, o: 0.9, d: mHair + mBun },
        { c: PAL.rose, o: 0.7, d: dot(-7.5, 5.5, 2.4) + dot(7.5, 5.5, 2.4) },
        ...m.washes,
      ],
      fills: m.fills,
      glints: m.glints,
    },
    `translate(${M_HEAD[0]} ${M_HEAD[1]}) rotate(${tilt})`,
  );
  const shoes = `${oval(-9, -3, 6, 3.5)}${oval(9, -3, 6, 3.5)}`;
  const body = {
    lines: [mDress, shoes],
    fine: [mApron, 'M-11 -78C-14 -76 -18 -76 -20 -78M11 -78C14 -76 17 -75 18 -77', 'M-6 -98C-3 -94 3 -94 6 -98', 'M-20 -40q2 10 0 20M20 -44q-2 10 0 20'],
    washes: [
      { c: PAL.rose, o: 0.85, d: mDress },
      { c: PAL.slate, o: 0.9, d: shoes },
    ],
    whites: [mApron],
  };
  // fist on hip (our left): elbow out; broom arm (our right) raised
  const hip = arm([[-11, -98, 8], [-26, -82, 7], [-14, -66, 7]], PAL.rose, 0.85, 4.2);
  const raised = arm([[11, -98, 8], [24, -112, 7], [M_HAND[0], M_HAND[1], 7]], PAL.rose, 0.85, 4.2);
  return merge(body, hip, raised, head);
}

/** The broom, from the end of its handle (0,0) along +y to its bristles, about 120 long. */
export function broom() {
  const handle = limb([[0, 0, 4.4], [0, 86, 4.4]]);
  const head = 'M-3 84L3 84L14 118C4 122 -4 122 -14 118Z';
  return {
    lines: [handle, head],
    fine: ['M-4 92L-9 116M0 92L0 118M4 92L9 116', 'M-5 90L5 90'],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: `${handle}Z` },
      { c: PAL.ochre, o: 0.95, d: head },
    ],
  };
}

/** The milk jug (base centre at 0,0), about 30 tall: a round grey-blue jug with a spout and handle. */
export function jug() {
  const body = 'M-9 0C-15 -6 -15 -18 -8 -24L-8 -30L8 -30L9 -24C15 -18 15 -6 9 0Z';
  const spout = 'M8 -30L15 -34L11 -26';
  const handle = 'M-11 -22C-19 -22 -19 -8 -12 -7';
  return {
    lines: [body, spout, handle],
    fine: ['M-8 -24L9 -24'],
    washes: [
      { c: PAL.slate, o: 0.6, d: body },
      { c: PAL.sky, o: 0.5, d: body },
    ],
    whites: ['M-6 -27L6 -27L6 -29L-6 -29Z'],
  };
}
