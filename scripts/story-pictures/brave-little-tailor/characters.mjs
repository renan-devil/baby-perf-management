import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Brave Little Tailor: the tailor, the big goofy giant, the king, a soldier, the princess, the
// unicorn and the small things of the story (flies, bread and jam, cheese, the little bird, the
// oak, the bucket, the bed), drawn once here and placed in each picture with a transform (place);
// flip with scale(-1 1). The build only draws files named <n>.mjs, so this file is not a picture.
// Standing characters have their feet at y = 0 and look at us.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;

/** An arm (limb along pts) in a sleeve of colour c, with a round hand of radius r. */
function arm(pts, c, o, r, hand = PAL.rose) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.75) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [{ c, o, d: Z(d) }, { c: hand, o: 0.6, d: h }] };
}

/** A leg (limb along pts) in trousers, with a shoe at the foot pointing to dir (-1 left, 1 right). */
function leg(pts, trousers, shoe, dir, size = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const s = oval(x + dir * 3 * size, y + 4 * size, 7 * size, 4.2 * size);
  return { lines: [d, s], washes: [...trousers.map((w) => ({ ...w, d: Z(d) })), ...shoe.map((w) => ({ ...w, d: s }))] };
}

/**
 * Eyes and mouth of the people: eyes at (±ex, ey), mouth at my. mood: 'happy', 'wow' (eyes wide,
 * mouth "o", brows up), 'laugh', 'shut' (beaming, eyes closed), 'sleep' (eyes closed, small mouth),
 * 'whistle' (eyes closed, lips pursed), 'peep' / 'peepL' (looking right / left), 'fierce' (brows
 * down, grinning), 'proud' (eyes closed, chin up, big smile).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4.5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  const eyes = (dx = 0, rr = r) => {
    fills.push(dot(-ex + dx, ey, rr), dot(ex + dx, ey, rr));
    glints.push(dot(-ex + dx - 0.5, ey - 0.6, 0.55), dot(ex + dx - 0.5, ey - 0.6, 0.55));
  };
  const grin = `M${-w - 1} ${my - 1}C${-w} ${my + 6.5} ${w} ${my + 6.5} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
  if (mood === 'laugh' || mood === 'proud') {
    fine.push(shut(true), grin);
    washes.push({ c: PAL.red, o: 0.75, d: grin });
  } else if (mood === 'shut') {
    fine.push(shut(true), `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'sleep') {
    fine.push(shut(false), `M-2 ${my + 1}q2 1.5 4 0`);
  } else if (mood === 'whistle') {
    fine.push(shut(true));
    const m = oval(2.5, my + 1, 1.8, 2);
    fills.push(m);
  } else if (mood === 'wow' || mood === 'wowL') {
    eyes(mood === 'wowL' ? -1.2 : 0, r + 0.5);
    fine.push(`M${-ex - 3} ${ey - 5}q3 -2.4 6 0M${ex - 3} ${ey - 5}q3 -2.4 6 0`);
    fills.push(oval(0, my + 1.5, 2.4, 3));
  } else if (mood === 'fierce') {
    eyes(1);
    fine.push(`M${-ex - 3.5} ${ey - 6}L${-ex + 3} ${ey - 3.5}M${ex + 3.5} ${ey - 6}L${ex - 3} ${ey - 3.5}`, grin);
    washes.push({ c: PAL.red, o: 0.75, d: grin });
  } else {
    const dx = mood === 'peep' ? 1.3 : mood === 'peepL' ? -1.3 : 0;
    eyes(dx);
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

/** A fly (centre of its body at x, y): a round ink body and two little sky wings. */
export function fly(x, y, s = 1, { flat = false } = {}) {
  const wings = flat
    ? oval(x - 2.6 * s, y - 0.2 * s, 2.2 * s, 1.1 * s) + oval(x + 2.6 * s, y - 0.2 * s, 2.2 * s, 1.1 * s)
    : oval(x - 1.9 * s, y - 2.2 * s, 1.5 * s, 2 * s) + oval(x + 1.9 * s, y - 2.2 * s, 1.5 * s, 2 * s);
  return { fine: [wings], washes: [{ c: PAL.sky, o: 0.6, d: wings }], fills: [oval(x, y, 1.9 * s, 1.5 * s)] };
}

/** A fly's loop-the-loop flight path from dx to the left (or right, dx > 0) ending at (x, y): dashed, for once. */
export function buzz(x, y, dx = -30, s = 1) {
  const k = dx * s;
  const u = Math.sign(dx) * s;
  return `M${f(x + k)} ${f(y + 10 * s)}C${f(x + k * 0.7)} ${f(y - 4 * s)} ${f(x + k * 0.25)} ${f(y + 16 * s)} ${f(x + k * 0.4)} ${f(y + 3 * s)}C${f(x + k * 0.5)} ${f(y - 7 * s)} ${f(x + 4 * u)} ${f(y - 4 * s)} ${f(x + 2 * u)} ${f(y)}`;
}

// =============================================================================================
// THE TAILOR (feet at 0,0), about 125 tall: a red stocking cap that flops to the right with an
// ochre tassel, a yellow tape measure round his neck, a white shirt and a sky-blue waistcoat, slate
// trousers and terracotta shoes. belt: the wide terracotta belt with seven flies and stitched
// "letters" (from picture 2 on). Head at TA_HEAD; arms are two limb centrelines from the shoulders
// (±16,-84); legs two { pts, dir } from the hips (±8,-46). TA_LEGS.cross sits cross-legged.
// =============================================================================================
export const TA_HEAD = [0, -103];
export const TA_ARMS = {
  down: [
    [[-16, -84, 8], [-20, -71, 7.5], [-22, -58, 7]],
    [[16, -84, 8], [20, -71, 7.5], [22, -58, 7]],
  ],
};
export const TA_LEGS = {
  stand: [
    { pts: [[-8, -46, 10], [-9, -27, 9.5], [-10, -8, 9]], dir: -1 },
    { pts: [[8, -46, 10], [9, -27, 9.5], [10, -8, 9]], dir: 1 },
  ],
  cross: [
    { pts: [[8, -46, 11], [26, -40, 10.5], [16, -31, 9.5], [-6, -29, 9]], dir: -1 },
    { pts: [[-8, -46, 11], [-26, -40, 10.5], [-16, -31, 9.5], [6, -29, 9]], dir: 1 },
  ],
};
export function tailorHead({ mood = 'happy' } = {}) {
  const face = 'M-12.5 -6C-13 9 -7 17 0 17C7 17 13 9 12.5 -6';
  const faceFill = `${face}C10 -12 -10 -12 -12.5 -6Z`;
  const cap = 'M-14 -5C-15 -15 -8 -22 2 -22C13 -22 21 -17 27 -7C29 -3 30 1 28 5C25 2 21 -2 15 -5C5 -9 -5 -9 -14 -5Z';
  const band = 'M-14.5 -5C-5 -10 6 -10 15.5 -5L15 -1C6 -5 -5 -5 -14 -1Z';
  const tassel = oval(29, 7, 3.6, 3.6);
  const m = faceMarks({ mood, ex: 4.6, ey: 2.5, my: 9, w: 3.6 });
  return {
    lines: [face, cap],
    fine: [band, tassel, 'M-12.6 0q-4.5 0 -3 6M12.6 0q4.5 0 3 6', 'M0.5 5c1.8 1.3 1.8 2.8 -0.6 3.2', 'M-14 -1q-3 2 -2 5M14 -1q3 2 2 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: faceFill },
      { c: PAL.red, o: 0.8, d: cap },
      { c: PAL.ochre, o: 0.9, d: band + tassel },
      { c: PAL.rose, o: 0.6, d: dot(-8, 8, 2.3) + dot(8, 8, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

/** The wide belt with seven flies and stitched squiggles, from x0 to x1 at height y (centre). */
export function flyBelt(x0 = -18.8, x1 = 18.8, y = -49, h = 12, bend = 3) {
  const top = `M${x0} ${y - h / 2}C${f(x0 / 3)} ${y - h / 2 + bend} ${f(x1 / 3)} ${y - h / 2 + bend} ${x1} ${y - h / 2}`;
  const band = `${top}L${x1} ${y + h / 2}C${f(x1 / 3)} ${y + h / 2 + bend} ${f(x0 / 3)} ${y + h / 2 + bend} ${x0} ${y + h / 2}Z`;
  const flies = [];
  const stitch = [];
  for (let i = 0; i < 7; i++) {
    const x = x0 + ((i + 0.5) / 7) * (x1 - x0);
    const t = (x - (x0 + x1) / 2) / ((x1 - x0) / 2);
    const yy = y + bend * 0.75 * (1 - t * t) + h * 0.1;
    flies.push(fly(x, yy, Math.min(h / 11, (x1 - x0) / 7 / 7)));
  }
  // stitched rows above and below the flies: little dashes
  const n = 12;
  for (let i = 0; i < n - 1; i++) {
    const x = x0 + ((i + 0.6) / n) * (x1 - x0);
    const t = (x - (x0 + x1) / 2) / ((x1 - x0) / 2);
    for (const e of [-1, 1]) {
      const yy = y + e * (h / 2 - h * 0.14) + bend * 0.75 * (1 - t * t);
      stitch.push(`M${f(x)} ${f(yy)}l${f(((x1 - x0) / n) * 0.45)} 0`);
    }
  }
  const buckle = `M${f(x1 - h * 0.6)} ${y - h * 0.55}l${f(h * 0.9)} 0l0 ${f(h * 1.1)}l${f(-h * 0.9)} 0Z`;
  return merge(
    {
      lines: [band],
      fine: [buckle],
      once: [stitch.join('')],
      washes: [
        { c: PAL.ochre, o: 0.7, d: band },
        { c: PAL.terracotta, o: 0.35, d: band },
        { c: PAL.grey, o: 0.9, d: buckle },
      ],
    },
    ...flies,
  );
}

export function tailor({ mood = 'happy', tilt = 0, arms = TA_ARMS.down, legs = TA_LEGS.stand, belt = true } = {}) {
  const body = 'M-8 -89C-16 -87 -19 -79 -19 -69C-19 -61 -19 -53 -18.5 -44C-6 -41 6 -41 18.5 -44C19 -53 19 -61 19 -69C19 -79 16 -87 8 -89';
  const bodyFill = `${body}C4 -91 -4 -91 -8 -89Z`;
  const shirt = 'M-7 -89L0 -70L7 -89C3 -90 -3 -90 -7 -89Z';
  const tapeL = limb([[-6, -89, 3.6], [-9, -78, 3.6], [-11, -64, 3.6]]);
  const tapeR = limb([[6, -89, 3.6], [9, -77, 3.6], [10, -66, 3.6]]);
  const ticks = 'M-8.4 -84l2 0.4M-9.3 -79l2 0.3M-10 -74l2 0.2M-10.6 -69l2 0.1M7.4 -84l2 -0.4M8.4 -79l2 -0.3M9 -74l2 -0.2';
  const legParts = legs.map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.6 }, { c: PAL.grey, o: 0.3 }], [{ c: PAL.terracotta, o: 0.85 }, { c: PAL.grey, o: 0.35 }], l.dir));
  return merge(
    ...legParts,
    {
      lines: [body, shirt],
      fine: [tapeL, tapeR],
      once: [ticks],
      washes: [
        { c: PAL.sky, o: 0.85, d: bodyFill },
        { c: PAL.ochre, o: 0.95, d: Z(tapeL) + Z(tapeR) },
      ],
      whites: [shirt],
      fills: [dot(0, -62, 1.4), dot(0, -55, 1.4)],
    },
    belt ? flyBelt() : { fine: ['M-18.6 -50C-6 -47 6 -47 18.6 -50'] },
    ...arms.map((a) => arm(a, PAL.sky, 0.85, 4.3)),
    place(tailorHead({ mood }), `translate(${TA_HEAD[0]} ${TA_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THE GIANT (feet at 0,0), about 340 tall, big but goofy: a huge round head with three tufts of
// grey hair, big ears, a round red nose, tiny eyes, bushy slate brows and a shaggy grey beard; a
// patched sack tunic (colour c: terracotta, or green for the second giant) with a rope belt, bare
// arms and legs, big brown boots. Head at GI_HEAD (radius about 42); arms from the shoulders
// (±62,-224). mood: 'grin', 'wow' (eyes wide, mouth "o"), 'strain' (eyes squeezed, teeth),
// 'sleep' (eyes shut, mouth open), 'cross'.
// =============================================================================================
export const GI_HEAD = [0, -282];
export const GI_ARMS = {
  down: [
    [[-62, -222, 28], [-74, -180, 25], [-78, -136, 24]],
    [[62, -222, 28], [74, -180, 25], [78, -136, 24]],
  ],
};
export const GI_LEGS = {
  stand: [
    [[-30, -100, 34], [-32, -54, 30], [-34, -14, 28]],
    [[30, -100, 34], [32, -54, 30], [34, -14, 28]],
  ],
};
const SLATE = [
  { c: PAL.grey, o: 0.75 },
  { c: PAL.slate, o: 0.35 },
];
const greyHair = (d) => SLATE.map((w) => ({ ...w, d }));
export function giantHead({ mood = 'grin' } = {}) {
  const face = oval(0, 0, 40, 42);
  const ears = 'M-39 -8C-54 -14 -56 14 -38 12M39 -8C54 -14 56 14 38 12';
  const hair = 'M-24 -34C-32 -48 -20 -58 -12 -46C-10 -60 8 -62 6 -46C14 -58 30 -52 22 -34C12 -40 -12 -40 -24 -34Z';
  const beard = 'M-38 10C-40 32 -28 56 -12 64C-8 58 -4 66 0 60C4 68 10 58 13 64C30 56 40 32 38 10C30 24 18 28 0 28C-18 28 -30 24 -38 10Z';
  const beardMarks = 'M-24 40q2 6 -1 12M-10 46q2 6 0 10M10 46q-2 6 0 10M24 40q-2 6 1 12M-30 26q2 6 0 10M30 26q-2 6 0 10';
  const browL = mood === 'cross' ? 'M-30 -22C-22 -26 -12 -22 -5 -14C-14 -15 -24 -16 -30 -18Z' : 'M-30 -18C-24 -30 -10 -30 -4 -20C-12 -22 -22 -21 -30 -16Z';
  const brows = browL + place({ lines: [browL] }, 'scale(-1 1)').lines[0];
  const nose = oval(0, 2, 12, 11);
  const out = {
    lines: [face, ears, nose, beard],
    fine: [hair, brows, beardMarks],
    washes: [
      { c: PAL.rose, o: 0.35, d: face },
      { c: PAL.rose, o: 0.5, d: 'M-39 -8C-54 -14 -56 14 -38 12ZM39 -8C54 -14 56 14 38 12Z' },
      ...greyHair(hair + beard),
      { c: PAL.slate, o: 0.8, d: brows },
      { c: PAL.rose, o: 0.95, d: nose },
      { c: PAL.red, o: 0.4, d: nose },
      { c: PAL.rose, o: 0.7, d: dot(-24, 10, 6) + dot(24, 10, 6) },
    ],
    whites: [],
    fills: [],
    glints: [dot(-4, -2, 2)],
  };
  if (mood === 'sleep') {
    out.fine.push('M-21 -6q6 5 12 0M9 -6q6 5 12 0');
    const m = oval(0, 21, 7, 5);
    out.fine.push(m);
    out.fills.push(m);
  } else if (mood === 'wow' || mood === 'wowUp' || mood === 'wowL') {
    const [px, py] = mood === 'wowUp' ? [-2, -4] : mood === 'wowL' ? [-3, 0] : [0, 0];
    out.whites.push(oval(-15, -8, 7, 8), oval(15, -8, 7, 8));
    out.fine.push(oval(-15, -8, 7, 8), oval(15, -8, 7, 8));
    out.fills.push(dot(-14 + px, -7 + py, 3), dot(14 + px, -7 + py, 3));
    out.glints.push(dot(-15 + px, -8.5 + py, 1), dot(13 + px, -8.5 + py, 1));
    const m = oval(0, 21, 6, 6);
    out.fine.push(m);
    out.washes.push({ c: PAL.red, o: 0.85, d: m });
  } else if (mood === 'strain') {
    out.fine.push('M-22 -12L-11 -7L-22 -3M22 -12L11 -7L22 -3');
    const m = 'M-14 16C-8 22 8 22 14 16L14 24C8 28 -8 28 -14 24Z';
    out.whites.push(m);
    out.fine.push(m, 'M-14 20C-8 25 8 25 14 20M-5 18l0 9M5 18l0 9');
    out.washes.push({ c: PAL.red, o: 0.45, d: dot(-24, 10, 9) + dot(24, 10, 9) });
  } else {
    out.fills.push(dot(-15, -7, 3.2), dot(15, -7, 3.2));
    out.glints.push(dot(-16, -8, 1.1), dot(14, -8, 1.1));
    if (mood === 'cross') out.fine.push('M-10 21q10 -5 20 0');
    else {
      const m = 'M-15 16C-10 28 10 28 15 16C8 19 -8 19 -15 16Z';
      out.fine.push(m);
      out.washes.push({ c: PAL.red, o: 0.8, d: m });
      out.whites.push('M-6 18.4L-5.5 22L-1 22L-1.5 18.9Z');
    }
  }
  return out;
}
export function giant({ mood = 'grin', tilt = 0, arms = GI_ARMS.down, legs = GI_LEGS.stand, c = PAL.terracotta, lower = true } = {}) {
  const tunic = 'M-30 -236C-56 -232 -72 -216 -74 -190C-78 -160 -78 -130 -72 -96C-40 -88 40 -88 72 -96C78 -130 78 -160 74 -190C72 -216 56 -232 30 -236';
  const tunicFill = `${tunic}C14 -240 -14 -240 -30 -236Z`;
  const patch = 'M24 -132L48 -134L49 -110L25 -108Z';
  const rope = 'M-76 -146C-40 -136 40 -136 76 -146L76 -138C40 -128 -40 -128 -76 -138Z';
  const knot = 'M-8 -136q-8 14 -4 30M-2 -136q4 14 10 26';
  const upper = merge(
    {
      lines: [tunic, rope],
      fine: [patch, knot, 'M-40 -200q8 -6 16 -2M30 -176q6 6 4 14M-36 -116q8 6 18 2'],
      once: ['M24 -128l-4 0M24 -116l-4 0M49 -128l4 0M49 -116l4 0'],
      washes: [
        { c, o: 0.7, d: tunicFill },
        { c: PAL.ochre, o: 0.85, d: patch },
        { c: PAL.ochre, o: 0.8, d: rope },
        { c: PAL.grey, o: 0.4, d: rope },
      ],
    },
    ...arms.map((a) => arm(a, PAL.rose, 0.7, 17)),
    place(giantHead({ mood }), `translate(${GI_HEAD[0]} ${GI_HEAD[1]}) rotate(${tilt})`),
  );
  if (!lower) return upper;
  const legParts = legs.map((pts, i) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const s = oval(x + (i ? 10 : -10), y + 6, 28, 15);
    return { lines: [d, s], washes: [{ c: PAL.rose, o: 0.7, d: Z(d) }, { c: PAL.terracotta, o: 0.6, d: s }, { c: PAL.slate, o: 0.45, d: s }] };
  });
  return merge(...legParts, upper);
}

// =============================================================================================
// THE KING (feet at 0,0), about 140 tall: a gold crown, a fluffy white beard, a long red robe with
// a white fur trim (ink spots), a round tummy. Head at K_HEAD, arms from (±17,-98).
// =============================================================================================
export const K_HEAD = [0, -118];
export const K_ARMS = {
  down: [
    [[-17, -98, 9], [-24, -84, 8.5], [-26, -70, 8]],
    [[17, -98, 9], [24, -84, 8.5], [26, -70, 8]],
  ],
};
export function kingHead({ mood = 'happy' } = {}) {
  const face = 'M-12.5 -4C-13 8 -7 14 0 14C7 14 13 8 12.5 -4C10 -11 -10 -11 -12.5 -4Z';
  const crown = 'M-12 -8L-14 -26L-7 -18L0 -30L7 -18L14 -26L12 -8C4 -10 -4 -10 -12 -8Z';
  const beard = 'M-13 2C-16 14 -10 26 0 30C10 26 16 14 13 2C10 10 4 12 0 12C-4 12 -10 10 -13 2Z';
  const tache = 'M0 7C-4 5 -9 6 -11 9C-7 9 -3 10 0 9C3 10 7 9 11 9C9 6 4 5 0 7Z';
  const m = faceMarks({ mood, ex: 4.6, ey: -1, my: 13, w: 3 });
  return {
    lines: [face, crown, beard],
    fine: [tache, 'M-12.6 -2q-4.5 0 -3 6M12.6 -2q4.5 0 3 6', 'M0.5 1c1.8 1.3 1.8 2.8 -0.6 3.2', 'M-6 18q1 4 0 6M6 18q-1 4 0 6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.ochre, o: 0.95, d: crown },
      { c: PAL.grey, o: 0.3, d: beard + tache },
      { c: PAL.rose, o: 0.6, d: dot(-8, 4, 2.3) + dot(8, 4, 2.3) },
    ],
    whites: [beard],
    fills: [...m.fills, dot(0, -30, 1.8), dot(-14, -26, 1.5), dot(14, -26, 1.5)],
    glints: m.glints,
  };
}
export function king({ mood = 'happy', tilt = 0, arms = K_ARMS.down } = {}) {
  const robe = 'M-10 -106C-22 -104 -26 -94 -27 -80C-30 -56 -34 -28 -38 -2C-12 2 12 2 38 -2C34 -28 30 -56 27 -80C26 -94 22 -104 10 -106';
  const robeFill = `${robe}C5 -109 -5 -109 -10 -106Z`;
  const fur = 'M-4 -106L-4 -1L4 -1L4 -106ZM-38 -2C-12 2 12 2 38 -2L39 -10C12 -6 -12 -6 -39 -10Z';
  const spots = 'M0 -90l0 2M0 -70l0 2M0 -50l0 2M0 -30l0 2M-28 -5l0 2M-14 -3l0 2M14 -3l0 2M28 -5l0 2';
  const shoes = 'M-18 -1C-26 -1 -26 5 -20 5L-6 5L-6 -1ZM18 -1C26 -1 26 5 20 5L6 5L6 -1Z';
  return merge(
    {
      lines: [shoes, robe, fur],
      fine: ['M-26 -62q12 6 22 0M26 -62q-12 6 -22 0'],
      once: [spots],
      washes: [
        { c: PAL.red, o: 0.75, d: robeFill },
        { c: PAL.terracotta, o: 0.3, d: robeFill },
        { c: PAL.slate, o: 0.6, d: shoes },
      ],
      whites: [fur],
    },
    ...arms.map((a) => arm(a, PAL.red, 0.75, 4.8)),
    place(kingHead({ mood }), `translate(${K_HEAD[0]} ${K_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// A SOLDIER (feet at 0,0), about 150 tall with his tall hat: a slate shako with a red plume, a
// sky-blue jacket with ochre buttons, slate trousers and a long spear in his right hand (x = 26).
// =============================================================================================
export function soldier({ mood = 'wow', tilt = 0 } = {}) {
  const head = merge(place(tailorHeadless({ mood }), `translate(0 -104) rotate(${tilt})`));
  const coat = 'M-8 -89C-16 -87 -18 -79 -18 -69C-18 -60 -18 -52 -17 -42C-6 -39 6 -39 17 -42C18 -52 18 -60 18 -69C18 -79 16 -87 8 -89';
  const coatFill = `${coat}C4 -91 -4 -91 -8 -89Z`;
  const spear = 'M27 -14L27 -160';
  const tip = 'M27 -160L22 -164L27 -180L32 -164Z';
  const legs = TA_LEGS.stand.map((l) => leg(l.pts.map(([x, y, w]) => [x, y + 3, w]), [{ c: PAL.slate, o: 0.7 }], [{ c: PAL.slate, o: 0.9 }], l.dir));
  return merge(
    ...legs,
    {
      lines: [coat, spear, tip],
      fine: ['M0 -88L0 -40', 'M-17 -48C-6 -45 6 -45 17 -48'],
      washes: [
        { c: PAL.sky, o: 0.9, d: coatFill },
        { c: PAL.slate, o: 0.25, d: coatFill },
        { c: PAL.grey, o: 0.8, d: tip },
      ],
      fills: [],
    },
    { washes: [{ c: PAL.ochre, o: 0.95, d: dot(-5, -80, 1.8) + dot(-5, -68, 1.8) + dot(-5, -56, 1.8) + dot(5, -80, 1.8) + dot(5, -68, 1.8) + dot(5, -56, 1.8) }], fine: [dot(-5, -80, 1.8) + dot(-5, -68, 1.8) + dot(-5, -56, 1.8) + dot(5, -80, 1.8) + dot(5, -68, 1.8) + dot(5, -56, 1.8)] },
    arm([[-16, -84, 8], [-20, -70, 7.5], [-21, -56, 7]], PAL.sky, 0.9, 4.3),
    arm([[16, -84, 8], [24, -74, 7.5], [27, -64, 7]], PAL.sky, 0.9, 4.3),
    head,
  );
}
/** The soldier's head: the tailor's face without the cap, under a tall slate shako with a plume. */
function tailorHeadless({ mood }) {
  const face = 'M-12.5 -6C-13 7 -7 14 0 14C7 14 13 7 12.5 -6C10 -12 -10 -12 -12.5 -6Z';
  const shako = 'M-13 -5L-11 -32L11 -32L13 -5C5 -7 -5 -7 -13 -5Z';
  const brim = 'M-14 -5C-5 -8 5 -8 14 -5L13 0C5 -2 -5 -2 -13 0Z';
  const plume = 'M2 -32C-2 -42 2 -48 6 -50C8 -44 8 -38 4 -32Z';
  const m = faceMarks({ mood, ex: 4.6, ey: 2.5, my: 8.5, w: 4 });
  return {
    lines: [face, shako],
    fine: [brim, plume, 'M-12.6 1q-4.5 0 -3 6M12.6 1q4.5 0 3 6', 'M0.5 4c1.8 1.3 1.8 2.8 -0.6 3.2', 'M-6 10q6 -3 12 0', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.slate, o: 0.85, d: shako + brim },
      { c: PAL.red, o: 0.9, d: plume },
      { c: PAL.ochre, o: 0.95, d: dot(0, -20, 3) },
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

// =============================================================================================
// THE PRINCESS (feet at 0,0), about 125 tall: long ochre hair, a little gold crown, a rose dress
// that swirls out. Head at P_HEAD, arms from (±15,-90).
// =============================================================================================
export const P_HEAD = [0, -106];
export function princess({ mood = 'laugh', tilt = 0, arms, swirl = 1 } = {}) {
  const face = 'M-11.5 -4C-12 7 -7 13 0 13C7 13 12 7 11.5 -4C10 -10 -10 -10 -11.5 -4Z';
  const hair = 'M-12 4C-14 -10 -8 -17 0 -17C8 -17 14 -10 12 4C14 14 16 26 13 34C8 30 12 14 10 2C8 -6 4 -9 0 -9C-4 -9 -8 -6 -10 2C-12 14 -8 30 -13 34C-16 26 -14 14 -12 4Z';
  const crown = 'M-7 -15L-8 -25L-4 -19L0 -27L4 -19L8 -25L7 -15C3 -16 -3 -16 -7 -15Z';
  const m = faceMarks({ mood, ex: 4.2, ey: -0.5, my: 6.5, w: 3.6 });
  const head = {
    lines: [face, hair],
    fine: [crown, 'M0.4 1.5c1.4 1 1.4 2.2 -0.5 2.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.ochre, o: 0.9, d: hair },
      { c: PAL.ochre, o: 0.95, d: crown },
      { c: PAL.rose, o: 0.6, d: dot(-7, 4, 2.2) + dot(7, 4, 2.2) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
  const s = swirl;
  const dress = `M-8 -94C-15 -92 -17 -84 -17 -74C-17 -66 -16 -60 -14 -56C-24 -40 ${-34 * s} -20 ${-44 * s} -2C${-30 * s} 4 -14 0 -2 4C12 0 ${26 * s} 4 ${40 * s} -4C${32 * s} -22 22 -40 14 -56C16 -60 17 -66 17 -74C17 -84 15 -92 8 -94`;
  const dressFill = `${dress}C4 -96 -4 -96 -8 -94Z`;
  const ARMS = arms ?? [
    [[-15, -88, 7], [-20, -76, 6.5], [-22, -64, 6]],
    [[15, -88, 7], [20, -76, 6.5], [22, -64, 6]],
  ];
  return merge(
    {
      lines: [dress, 'M-8 3l-2 -6M6 3l2 -6'],
      fine: ['M-14 -56C-4 -53 4 -53 14 -56', `M-6 -40q${-6 * s} 18 ${-14 * s} 34M6 -40q${6 * s} 16 ${12 * s} 32`],
      washes: [
        { c: PAL.rose, o: 0.85, d: dressFill },
        { c: PAL.red, o: 0.2, d: dressFill },
      ],
    },
    ...ARMS.map((a) => arm(a, PAL.rose, 0.85, 4)),
    place(head, `translate(${P_HEAD[0]} ${P_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THINGS
// =============================================================================================

/** A slice of bread with purple-red jam (centre at 0,0), about 40 wide. */
export function breadAndJam() {
  const crust = 'M-20 6C-22 -4 -18 -12 -10 -12C-8 -18 8 -18 10 -12C18 -12 22 -4 20 6C10 9 -10 9 -20 6Z';
  const jam = 'M-15 2C-16 -4 -13 -8 -7 -8C-5 -12 5 -12 7 -8C13 -8 16 -4 15 2C12 5 4 3 0 6C-4 3 -12 5 -15 2Z';
  return {
    lines: [crust],
    fine: [jam, 'M-6 -5q2 -2 4 0'],
    washes: [
      { c: PAL.ochre, o: 0.7, d: crust },
      { c: PAL.terracotta, o: 0.35, d: crust },
      { c: PAL.red, o: 0.75, d: jam },
      { c: PAL.slate, o: 0.35, d: jam },
    ],
    glints: [oval(-5, -4, 2.4, 1.2)],
  };
}

/** A plate (centre at 0,0), about 56 wide. */
export function plate() {
  const d = oval(0, 0, 28, 7);
  return { lines: [d], fine: ['M-20 0C-10 4 10 4 20 0'], washes: [{ c: PAL.sky, o: 0.35, d }] };
}

/** A round soft cheese (centre at 0,0), about 30 wide, white with ochre rind and holes. */
export function cheese(squeeze = 0) {
  const s = squeeze;
  const d = `M-15 0C-15 ${-10 + s * 4} -8 -14 0 ${-14 + s * 4}C8 -14 15 ${-10 + s * 4} 15 0C15 10 8 ${14 - s * 4} 0 ${14 - s * 4}C-8 14 -15 10 -15 0Z`;
  return {
    lines: [d],
    fine: [oval(-5, -3, 2.5, 2), oval(5, 4, 2, 1.8), oval(4, -6, 1.5, 1.3)],
    washes: [{ c: PAL.ochre, o: 0.55, d }],
  };
}

/** A grey stone (centre at 0,0), about 36 wide. */
export function stone(r = 18) {
  const k = r / 18;
  const d = `M${-18 * k} ${2 * k}C${-19 * k} ${-10 * k} ${-8 * k} ${-16 * k} ${2 * k} ${-15 * k}C${14 * k} ${-14 * k} ${20 * k} ${-6 * k} ${18 * k} ${4 * k}C${16 * k} ${14 * k} ${4 * k} ${17 * k} ${-6 * k} ${15 * k}C${-14 * k} ${13 * k} ${-18 * k} ${9 * k} ${-18 * k} ${2 * k}Z`;
  return { lines: [d], fine: [`M${-8 * k} ${-6 * k}q${4 * k} ${-3 * k} ${8 * k} ${-2 * k}`], washes: [{ c: PAL.grey, o: 0.8, d }, { c: PAL.slate, o: 0.3, d }] };
}

/** Water drops (each pointing up), at the given [x, y, size] points. */
export function drops(list, c = PAL.sky) {
  const d = list.map(([x, y, s]) => `M${f(x)} ${f(y - 4 * s)}C${f(x + 3 * s)} ${f(y - s)} ${f(x + 3 * s)} ${f(y + 2 * s)} ${f(x)} ${f(y + 2 * s)}C${f(x - 3 * s)} ${f(y + 2 * s)} ${f(x - 3 * s)} ${f(y - s)} ${f(x)} ${f(y - 4 * s)}Z`).join('');
  return { fine: [d], washes: [{ c, o: 0.9, d }] };
}

/** The little bird (body centre at 0,0, flying right), about 36 wide: ochre-brown, wings up. */
export function bird({ wings = 'up' } = {}) {
  const body = 'M-14 0C-12 -8 -2 -10 6 -8C10 -14 18 -14 20 -8C22 -5 21 -2 18 0C14 6 2 8 -6 6L-18 10L-16 2Z';
  const wing = wings === 'up' ? 'M-4 -6C-8 -18 -6 -28 2 -34C2 -26 6 -18 8 -8Z' : 'M-4 -4C-10 4 -10 12 -2 18C0 10 4 4 8 -2Z';
  const beak = 'M20 -9L27 -7L20 -5Z';
  return {
    lines: [body, wing],
    fine: [beak, 'M-2 -2q4 3 8 1'],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: body + wing },
      { c: PAL.grey, o: 0.35, d: body + wing },
      { c: PAL.ochre, o: 0.9, d: beak },
      { c: PAL.rose, o: 0.5, d: 'M6 -2C10 2 14 0 17 -2C14 -4 10 -4 6 -2Z' },
    ],
    fills: [dot(14, -9, 1.8)],
    glints: [dot(13.5, -9.6, 0.6)],
  };
}

/** A soft round cloud centred at (cx, cy). */
export function cloud(cx, cy, rx, ry, n = 7) {
  let d = `M${f(cx - rx)} ${f(cy)}`;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (i / n) * Math.PI;
    const a1 = Math.PI + ((i + 1) / n) * Math.PI;
    const x1 = cx + Math.cos(a1) * rx;
    const y1 = cy + Math.sin(a1) * ry;
    const am = (a0 + a1) / 2;
    d += `Q${f(cx + Math.cos(am) * rx * 1.3)} ${f(cy + Math.sin(am) * ry * 1.45)} ${f(x1)} ${f(y1)}`;
  }
  d += `C${f(cx + rx * 0.8)} ${f(cy + ry * 0.45)} ${f(cx - rx * 0.8)} ${f(cy + ry * 0.45)} ${f(cx - rx)} ${f(cy)}Z`;
  return d;
}

/** A leafy oak (trunk base at 0,0); the trunk is h long, the crown above it is about 165 wide and 125 tall. */
export function oak({ h = 130, roots = true, nuts = true } = {}) {
  const trunk = `M-14 0C-12 ${-h * 0.3} -14 ${-h * 0.7} -10 ${-h}L10 ${-h}C14 ${-h * 0.7} 12 ${-h * 0.3} 14 0`;
  const y = -h - 30;
  const branches = `M-6 ${y + 40}C-20 ${y + 20} -40 ${y + 10} -58 ${y + 10}M4 ${y + 36}C18 ${y + 14} 36 ${y + 4} 56 ${y + 4}M0 ${y + 30}C0 ${y + 10} -4 ${y - 10} -2 ${y - 30}`;
  const crown = cloud(0, y, 82, 62, 9);
  const acorns = dot(-40, y + 10, 3) + dot(30, y - 10, 3) + dot(50, y + 20, 3) + dot(-20, y - 30, 3);
  return {
    lines: [trunk, crown, ...(roots ? ['M-14 0C-18 4 -26 4 -30 6M14 0C18 4 26 4 30 6'] : [`M-14 0C-14 -6 14 -6 14 0C14 6 -14 6 -14 0Z`])],
    fine: [branches, `M-4 ${-h * 0.3}q3 6 0 12M4 ${-h * 0.6}q-3 6 0 12`, `M-40 ${y - 30}q6 -4 12 0M20 ${y - 40}q6 -4 12 0M-60 ${y}q6 -4 12 0M48 ${y - 10}q6 -4 12 0M-10 ${y + 40}q6 -4 12 0`, ...(roots ? [] : ['M-7 0C-7 -3 7 -3 7 0C7 3 -7 3 -7 0'])],
    washes: [
      { c: PAL.green, o: 0.85, d: crown },
      { c: PAL.ochre, o: 0.2, d: crown },
      { c: PAL.terracotta, o: 0.55, d: `${trunk}Z` },
      { c: PAL.grey, o: 0.5, d: `${trunk}Z` },
      ...(nuts ? [{ c: PAL.ochre, o: 0.9, d: acorns }] : []),
      ...(roots ? [] : [{ c: PAL.ochre, o: 0.7, d: 'M-14 0C-14 -6 14 -6 14 0C14 6 -14 6 -14 0Z' }]),
    ],
  };
}

/** A musical note (head at x, y) as path data, for fine; fill its head with oval. */
export function note(x, y, s = 1) {
  return `M${f(x + 3 * s)} ${f(y)}L${f(x + 3 * s)} ${f(y - 16 * s)}q${f(5 * s)} ${f(3 * s)} ${f(7 * s)} ${f(8 * s)}`;
}

/** A wooden bucket (bottom centre at 0,0), about 40 tall; tip it with rotate. */
export function bucket() {
  const tub = 'M-18 -40L-14 0L14 0L18 -40Z';
  const rim = oval(0, -40, 18, 5);
  return {
    lines: [tub, rim, 'M-18 -40C-18 -62 18 -62 18 -40'],
    fine: ['M-16.5 -26L16.5 -26M-15 -10L15 -10'],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: tub },
      { c: PAL.grey, o: 0.4, d: tub },
      { c: PAL.sky, o: 0.8, d: rim },
    ],
  };
}

/** The unicorn (feet at 0,0, facing right), about 150 tall; the horn's tip at UNI_HORN. */
export const UNI_HORN = [128, -146];
export function unicorn() {
  const body = 'M-70 -60C-74 -84 -50 -96 -20 -94C6 -92 30 -96 46 -92C56 -104 66 -118 78 -126C92 -124 102 -116 108 -108C112 -100 108 -94 100 -96C92 -98 84 -100 76 -94C70 -86 64 -72 58 -62C52 -50 30 -46 10 -46C-20 -46 -52 -44 -70 -60Z';
  const horn = 'M92 -122L128 -146L96 -114Z';
  const hornLines = 'M100 -125l4 5M108 -130l4 5M116 -136l3 4';
  const mane = 'M76 -126C66 -132 54 -124 50 -114C44 -106 40 -98 44 -92C50 -100 56 -108 62 -114C66 -106 70 -100 72 -96C74 -108 76 -118 76 -126Z';
  const tail = 'M-70 -70C-86 -72 -96 -60 -94 -44C-92 -32 -100 -24 -104 -20C-90 -20 -80 -30 -80 -44C-80 -54 -76 -62 -70 -64Z';
  const ear = 'M82 -126L80 -140L90 -128Z';
  const legs = [
    [[-52, -54, 12], [-56, -28, 10], [-58, -4, 9]],
    [[-36, -50, 12], [-32, -26, 10], [-30, -4, 9]],
    [[30, -52, 12], [26, -28, 10], [24, -4, 9]],
    [[48, -56, 12], [56, -30, 10], [60, -6, 9]],
  ].map((p) => limb(p));
  const hooves = oval(-58, -2, 6, 3) + oval(-30, -2, 6, 3) + oval(24, -2, 6, 3) + oval(60, -4, 6, 3);
  return {
    lines: [...legs, body, horn, tail, ear, mane],
    fine: [hornLines, 'M94 -104q4 3 8 0', 'M-10 -66q6 4 12 0'],
    washes: [
      { c: PAL.grey, o: 0.22, d: body + legs.map(Z).join('') },
      { c: PAL.sky, o: 0.18, d: body },
      { c: PAL.ochre, o: 0.95, d: horn },
      { c: PAL.rose, o: 0.7, d: mane + tail },
      { c: PAL.sky, o: 0.5, d: mane + tail },
      { c: PAL.slate, o: 0.7, d: hooves },
      { c: PAL.rose, o: 0.6, d: dot(100, -101, 3) },
    ],
    fills: [dot(86, -112, 2.4), hooves],
    glints: [dot(85.3, -112.8, 0.8)],
  };
}

/** A big wooden bed (feet at 0,0), about 200 wide: headboard on the left, a lumpy pillow and quilt. */
export function bed() {
  const frame = 'M-100 0L-100 -96C-100 -108 -84 -112 -84 -98L-84 -50L96 -50L96 -70L106 -70L106 0';
  const legs = 'M-84 -50L-84 0M96 -50L96 0';
  const quilt = 'M-84 -50L-84 -64C-40 -72 40 -70 96 -64L96 -40C40 -36 -40 -36 -84 -40Z';
  const pillow = 'M-84 -66C-86 -80 -58 -82 -52 -70C-50 -64 -74 -62 -84 -66Z';
  return {
    lines: [frame, legs, quilt, pillow],
    fine: ['M-40 -68L-36 -40M10 -69L12 -38M56 -67L56 -40', 'M-60 -50L-60 -36'],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: 'M-100 0L-100 -96C-100 -108 -84 -112 -84 -98L-84 0ZM-84 -50L106 -50L106 0L96 0L96 -40L-84 -40ZM96 -70L106 -70L106 -50L96 -50Z' },
      { c: PAL.grey, o: 0.35, d: 'M-100 0L-100 -96C-100 -108 -84 -112 -84 -98L-84 0Z' },
      { c: PAL.sky, o: 0.6, d: quilt },
      { c: PAL.green, o: 0.3, d: 'M-40 -68L-36 -40L10 -38L10 -69ZM56 -67L56 -40L96 -40L96 -64Z' },
    ],
    whites: [pillow],
  };
}

/** A needle with a red thread trailing from its eye (the needle's tip at 0,0, pointing down). */
export function needle(len = 26, w = 1.4) {
  const n = `M0 0L${-w} ${-len + w}C${-w} ${-len - w * 0.6} ${w} ${-len - w * 0.6} ${w} ${-len + w}Z`;
  return {
    lines: [n],
    fine: [oval(0, -len + w * 1.6, w * 0.4, w * 1.1)],
    washes: [{ c: PAL.grey, o: 0.8, d: n }],
  };
}
