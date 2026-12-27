import { PAL, hatch, rng } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Hedley Kow: the characters and props shared by the five pictures. Each is drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture. Standing characters have their feet at y = 0.
export { at, compose, dot, f, limb, merge, oval, place };

// ---------------------------------------------------------------------------------------------
// The cheerful old woman's face (centre at 0,0): grey hair parted in the middle with a little bun on
// top, a big round rosy nose and rosy cheeks.
// mood: 'happy' (open eyes, big smile), 'wow' (eyes wide, mouth a small "o"), 'laugh' (eyes squeezed
// shut, mouth wide open), 'peep' / 'peepL' (looking down to the right / left, smiling).
const hFace = 'M-13.5 -2C-14.5 8 -7.5 14.5 0 14.5C7.5 14.5 14.5 8 13.5 -2';
const hHair = 'M-13.5 -2C-15.5 -12 -8 -17 0 -17C8 -17 15.5 -12 13.5 -2C11 -8 5 -11 0 -8C-5 -11 -11 -8 -13.5 -2Z';
const hBun = oval(0, -20, 7.5, 5.5);
const hFaceFill = `${hFace}C12 -6 5 -9 0 -7C-5 -9 -12 -6 -13.5 -2Z`;

function face(mood) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const ex = 5;
  const ey = 1;
  const my = 9.5;
  if (mood === 'laugh') {
    const mouth = `M-5 ${my - 1}C-4.5 ${my + 8} 4.5 ${my + 8} 5 ${my - 1}C2 ${my} -2 ${my} -5 ${my - 1}Z`;
    fine.push(`M${-ex - 3} ${ey + 1}q3 -3.6 6 0M${ex - 3} ${ey + 1}q3 -3.6 6 0`, mouth);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
  } else if (mood === 'wow') {
    whites.push(dot(-ex, ey, 3), dot(ex, ey, 3));
    fine.push(dot(-ex, ey, 3), dot(ex, ey, 3), `M${-ex - 3} ${ey - 6}q3 -3 6 -1M${ex - 3} ${ey - 7}q3 -2 6 1`);
    fills.push(dot(-ex, ey + 0.4, 1.4), dot(ex, ey + 0.4, 1.4), dot(0, my + 1.5, 2.2));
  } else {
    const dx = mood === 'peep' ? 1.2 : mood === 'peepL' ? -1.2 : 0;
    const dy = mood === 'peep' || mood === 'peepL' ? 0.6 : 0;
    fills.push(dot(-ex + dx, ey + dy, 1.7), dot(ex + dx, ey + dy, 1.7));
    glints.push(dot(-ex + dx - 0.5, ey + dy - 0.6, 0.5), dot(ex + dx - 0.5, ey + dy - 0.6, 0.5));
    fine.push(`M-4.5 ${my - 0.5}q4.5 5 9 0`);
  }
  return { fine, fills, glints, washes, whites };
}

export function womanHead({ mood = 'happy' } = {}) {
  const m = face(mood);
  return {
    lines: [hFace, hHair, hBun],
    fine: ['M-8 -13q-3 4 -3 8M8 -13q3 4 3 8M-3 -23q3 -2 6 0', 'M-11 4l-3 -1M11 4l3 -1', ...m.fine],
    washes: [
      { c: PAL.grey, o: 0.85, d: hHair + hBun },
      { c: PAL.rose, o: 0.3, d: hFaceFill },
      { c: PAL.rose, o: 0.9, d: dot(0, 5, 3.3) },
      { c: PAL.rose, o: 0.55, d: dot(-8.5, 7.5, 2.4) + dot(8.5, 7.5, 2.4) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: [...m.glints, dot(-0.9, 4, 0.8)],
  };
}

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.75) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, 4.4);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

// The old woman (feet at 0,0, facing us), about 140 tall: a long blue dress with patches, a white
// apron, and (shawl: true) her red knitted shawl round her shoulders, knotted in front. Head at
// (0, -112); arms from the shoulders at (±15, -90), hands at the last point of each arm.
export const W_HEAD = [0, -112];
export const W_ARMS = {
  /** hands clasped in front of her chest: "Well! Look at that!" */
  clasp: [
    [[-15, -90, 8.5], [-25, -78, 8], [-17, -67, 8], [-5, -70, 8]],
    [[15, -90, 8.5], [25, -78, 8], [17, -67, 8], [5, -70, 8]],
  ],
  /** left hand on her cheek, right hand holding something up and out to the right (hand at 56, -104) */
  lid: [
    [[-15, -90, 8.5], [-27, -84, 8], [-24, -100, 8], [-14, -104, 8]],
    [[15, -90, 8.5], [30, -92, 8], [44, -98, 8], [56, -104, 8]],
  ],
  /** walking right, the left hand reaching back low (hand at -58, -62) */
  pull: [
    [[-15, -90, 8.5], [-30, -80, 8], [-44, -70, 8], [-58, -62, 8]],
    [[15, -90, 8.5], [23, -78, 8], [29, -66, 8], [35, -58, 8]],
  ],
  /** left hand low holding something (hand at -36, -56), right hand on her hip */
  hold: [
    [[-15, -90, 8.5], [-25, -78, 8], [-31, -66, 8], [-36, -56, 8]],
    [[15, -90, 8.5], [28, -82, 8], [31, -70, 8], [21, -64, 8]],
  ],
  /** both hands on her tummy, laughing */
  laugh: [
    [[-15, -90, 8.5], [-27, -78, 8], [-24, -64, 8], [-11, -60, 8]],
    [[15, -90, 8.5], [27, -78, 8], [24, -64, 8], [11, -60, 8]],
  ],
};

const wDress = 'M-14 -94C-24 -90 -28 -78 -28 -66C-30 -44 -33 -22 -35 -4C-14 0 14 0 35 -4C33 -22 30 -44 28 -66C28 -78 24 -90 14 -94';
const wDressFill = `${wDress}C8 -97 -8 -97 -14 -94Z`;
const wApron = 'M-16 -62C-18 -42 -20 -22 -20 -7C-7 -5 7 -5 20 -7C20 -22 18 -42 16 -62C6 -59 -6 -59 -16 -62Z';
const wShawl = 'M-17 -95C-29 -90 -32 -78 -30 -62C-17 -60 -7 -52 0 -44C7 -52 17 -60 30 -62C32 -78 29 -90 17 -95C9 -91 -9 -91 -17 -95Z';
const wShawlTassels = 'M-28 -61l-1 5M-22 -59l-1 5M-16 -56l-1 5M-10 -52l0 5M-4 -47l0 5M4 -47l0 5M10 -52l0 5M16 -56l1 5M22 -59l1 5M28 -61l1 5';
// with the shawl on, the dress and apron show only below it, so the shawl keeps its colour
const wDressLow = 'M-30 -62C-17 -60 -7 -52 0 -44C7 -52 17 -60 30 -62L29.6 -50C30.5 -36 33 -22 35 -4C14 0 -14 0 -35 -4C-33 -22 -30.5 -36 -29.6 -50Z';
const wApronLow = 'M-16 -57C-10 -54 -4 -49 0 -44C4 -49 10 -54 16 -57C18 -40 20 -22 20 -7C7 -5 -7 -5 -20 -7C-20 -22 -18 -40 -16 -57Z';
const wApronLowLine = 'M-16 -57C-18 -40 -20 -22 -20 -7C-7 -5 7 -5 20 -7C20 -22 18 -40 16 -57';
const wPatch = 'M24 -30L31 -31L32 -22L25 -21Z';

/** feet: 'stand' (side by side) or 'walk' (stepping to the right, the back heel up) */
function feet(kind) {
  if (kind === 'walk') {
    return 'M-16 -6C-22 -10 -26 -6 -22 -2L-11 1L-9 -4M10 -3C16 -3 22 -2 22 2L8 2L6 -3';
  }
  return 'M-12 -3C-18 -3 -19 2 -14 2L-4 2L-4 -3M12 -3C18 -3 19 2 14 2L4 2L4 -3';
}

export function oldWoman({ mood = 'happy', tilt = 0, arms = W_ARMS.clasp, shawl = false, step = 'stand' } = {}) {
  const ft = feet(step);
  // the apron is a hole in the dress's wash, so it stays paper-white under her hands
  const dress = shawl ? wDressLow + wApronLow : wDressFill + wApron;
  const body = {
    lines: [wDress, ft, shawl ? wApronLowLine : wApron],
    fine: ['M-24 -40q-1 12 -3 26M24 -46q1 14 2 30', shawl ? '' : 'M-16 -62q-4 -4 -10 -2M16 -62q4 -4 10 -2', 'M-8 -30q8 3 16 0', wPatch, 'M25 -26l6 0M28 -30l0 8'],
    washes: [
      { c: PAL.sky, o: 0.8, d: dress, rule: 'evenodd' },
      { c: PAL.slate, o: 0.3, d: dress, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.8, d: wPatch },
      { c: PAL.slate, o: 0.75, d: `${ft}Z` },
    ],
  };
  const sh = shawl
    ? {
        lines: [wShawl],
        fine: [wShawlTassels, 'M-22 -86q5 10 3 20M22 -86q-5 10 -3 20', 'M-5 -80l5 6l5 -6M-4 -72l-3 8M4 -72l3 8'],
        washes: [{ c: PAL.red, o: 0.72, d: wShawl }],
      }
    : { fine: ['M-6 -93q6 4 12 0'] };
  const parts = arms.map((a) => (shawl ? arm(a, PAL.red, 0.4) : arm(a, PAL.sky)));
  const head = place(womanHead({ mood }), `translate(${W_HEAD[0]} ${W_HEAD[1]}) rotate(${tilt}) scale(1.15)`);
  return merge(body, sh, ...parts, head);
}

// ---------------------------------------------------------------------------------------------
// The big, black, round pot (bottom at 0,0), about 110 wide, on three stubby feet, with two little
// ears. Its mouth is the ellipse at (0, -84). inside: 'shut' (the lid on) or 'gold' (no lid,
// heaped with gold coins).
export const POT_MOUTH = [0, -84];
const pBody = 'M-46 -84C-58 -72 -62 -46 -54 -28C-46 -12 -26 -6 0 -6C26 -6 46 -12 54 -28C62 -46 58 -72 46 -84';
export function pot({ inside = 'shut' } = {}) {
  const outer = oval(0, -84, 46, 11);
  const legs = [limb([[-30, -12, 8], [-33, -1, 7]]), limb([[30, -12, 8], [33, -1, 7]]), limb([[0, -7, 8], [0, 0, 7]])];
  const ears = 'M-51 -74C-62 -76 -64 -64 -56 -60M51 -74C62 -76 64 -64 56 -60';
  const dark = `${pBody}C46 -78 26 -73 0 -73C-26 -73 -46 -78 -46 -84Z`;
  const lines = [pBody, ...legs, ears, outer];
  const fine = ['M-42 -40q-1 12 5 20M42 -44q3 12 -2 20'];
  const washes = [
    { c: PAL.slate, o: 0.9, d: dark },
    { c: PAL.ink, o: 0.55, d: dark },
    { c: PAL.slate, o: 0.9, d: legs.map((d) => `${d}Z`).join('') },
    { c: PAL.ink, o: 0.5, d: legs.map((d) => `${d}Z`).join('') },
  ];
  const glints = ['M-42 -66C-47 -54 -46 -42 -41 -32C-43 -44 -43 -56 -38 -68Z'];
  const parts = [];
  if (inside === 'shut') {
    const lid = 'M-44 -84C-40 -100 -20 -106 0 -106C20 -106 40 -100 44 -84';
    const lidFill = `${lid}C40 -78 -40 -78 -44 -84Z`;
    const knob = 'M-7 -105C-8 -112 -4 -115 0 -115C4 -115 8 -112 7 -105';
    lines.push(lid, knob);
    washes.push({ c: PAL.slate, o: 0.9, d: lidFill + `${knob}Z` }, { c: PAL.ink, o: 0.5, d: lidFill + `${knob}Z` });
    glints.push('M-30 -94C-24 -100 -14 -102 -6 -102C-14 -100 -22 -98 -30 -94Z');
  } else {
    // the heap of gold hides the back of the rim
    const heap = 'M-42 -84C-46 -98 -36 -108 -26 -106C-20 -120 -6 -126 2 -124C14 -126 24 -118 26 -108C38 -110 46 -98 42 -84C24 -78 -24 -78 -42 -84Z';
    washes.push({ c: PAL.ochre, o: 0.95, d: heap }, { c: PAL.terracotta, o: 0.2, d: heap });
    parts.push({ lines: [heap] });
    const coins = [
      [-26, -92], [-12, -96], [4, -94], [20, -93], [33, -90], [-18, -106], [-2, -110], [14, -106], [-6, -119], [8, -118], [-34, -85], [-16, -84], [2, -83], [20, -83], [36, -84],
    ];
    const cs = coins.map(([x, y]) => oval(x, y, 5.5, 2.6)).join('');
    fine.push(cs);
    washes.push({ c: PAL.ochre, o: 0.6, d: cs });
    parts.push({ glints: coins.slice(0, 10).map(([x, y]) => dot(x - 2, y - 1, 0.9)) });
  }
  return merge({ lines, fine, washes, glints }, ...parts);
}

/** The lid alone (centre of its rim at 0,0), as it is lifted off the pot. */
export function lid() {
  const top = 'M-44 0C-40 -16 -20 -22 0 -22C20 -22 40 -16 44 0';
  const rim = 'M-44 0C-40 6 40 6 44 0';
  const fill = `${top}C40 6 -40 6 -44 0Z`;
  const knob = 'M-7 -21C-8 -28 -4 -31 0 -31C4 -31 8 -28 7 -21';
  return {
    lines: [top, rim, knob],
    washes: [{ c: PAL.slate, o: 0.9, d: fill + `${knob}Z` }, { c: PAL.ink, o: 0.5, d: fill + `${knob}Z` }],
    glints: ['M-30 -10C-24 -16 -14 -18 -6 -18C-14 -16 -22 -14 -30 -10Z'],
  };
}

// ---------------------------------------------------------------------------------------------
// Sparkles: little four-pointed twinkle stars (centre x, y, size s).
export function twinkle(x, y, s = 8) {
  const d = `M${f(x)} ${f(y - s)}Q${f(x + s * 0.18)} ${f(y - s * 0.18)} ${f(x + s)} ${f(y)}Q${f(x + s * 0.18)} ${f(y + s * 0.18)} ${f(x)} ${f(y + s)}Q${f(x - s * 0.18)} ${f(y + s * 0.18)} ${f(x - s)} ${f(y)}Q${f(x - s * 0.18)} ${f(y - s * 0.18)} ${f(x)} ${f(y - s)}Z`;
  return { fine: [d], washes: [{ c: PAL.ochre, o: 0.9, d }] };
}

// ---------------------------------------------------------------------------------------------
// The treasure tied up in the red shawl (bottom centre at 0,0), about 80 wide: the lump sits in the
// shawl, whose corners are knotted at the front right (34, -22); the long end of the shawl runs from
// the knot to the point `to` (her hand), when given. kind: 'silver' or 'stone'.
export const KNOT = [36, -24];
export function bundle({ kind = 'stone', to = null } = {}) {
  const lump =
    kind === 'silver'
      ? 'M-34 -18C-40 -34 -26 -50 -10 -50C-2 -58 18 -56 24 -46C36 -44 40 -30 34 -18Z'
      : 'M-34 -18C-40 -36 -24 -56 0 -56C24 -56 40 -36 34 -18Z';
  const cloth = 'M-40 -24C-42 -8 -26 1 0 1C26 1 42 -8 40 -24C30 -16 18 -13 0 -13C-18 -13 -30 -16 -40 -24Z';
  const tassels = 'M-30 -4l-2 5M-20 0l-1 5M-10 1l0 5M0 1l0 5M10 1l0 5M20 0l1 5M30 -4l2 5';
  const knot = oval(KNOT[0], KNOT[1], 6, 5);
  const ears = `M${KNOT[0] + 2} ${KNOT[1] - 4}l4 -10l5 7M${KNOT[0] + 4} ${KNOT[1] + 3}l9 5`;
  const lines = [lump, cloth];
  const fine = [tassels, 'M-28 -10q12 4 24 3M8 -8q10 -1 20 -6', ears];
  const washes = [];
  const glints = [];
  if (kind === 'silver') {
    washes.push({ c: PAL.sky, o: 0.75, d: lump }, { c: PAL.slate, o: 0.25, d: lump });
    glints.push('M-26 -30C-26 -40 -18 -46 -10 -46C-16 -42 -20 -36 -21 -28Z', 'M10 -50C16 -51 21 -49 24 -44C19 -46 14 -46 10 -50Z', 'M20 -28C24 -30 28 -32 29 -36C30 -30 26 -27 20 -28Z');
    fine.push('M-4 -42q6 6 4 16M12 -30q8 -2 14 2');
  } else {
    washes.push({ c: PAL.grey, o: 0.95, d: lump }, { c: PAL.slate, o: 0.35, d: lump });
    fine.push('M-14 -38q4 -2 6 2M10 -44q3 2 2 5M18 -30l-5 4');
    glints.push('M-22 -36C-20 -44 -12 -50 -4 -50C-12 -46 -16 -42 -18 -34Z');
  }
  washes.push({ c: PAL.red, o: 0.8, d: cloth + knot });
  lines.push(knot);
  if (to) {
    const [tx, ty] = to;
    const mx = (KNOT[0] + tx) / 2;
    const my = Math.max(KNOT[1], ty) + 6;
    const tail = limb([[KNOT[0] + 4, KNOT[1], 6], [mx, my, 6], [tx, ty, 6]]);
    lines.push(tail);
    washes.push({ c: PAL.red, o: 0.8, d: `${tail}Z` });
  }
  return { lines, fine, washes, glints };
}

/** The empty red shawl lying crumpled on the ground (centre bottom 0,0), about 70 wide. */
export function shawlOnGround() {
  const d = 'M-36 0C-38 -6 -30 -12 -20 -10C-14 -16 -2 -14 4 -10C12 -16 26 -14 30 -8C38 -8 40 -2 36 0Z';
  return {
    lines: [d],
    fine: ['M-22 -4q8 -4 16 0M8 -6q8 -2 14 2', 'M-30 0l-2 5M-18 1l-1 5M-6 1l0 5M6 1l0 5M18 1l1 5M30 0l2 5'],
    washes: [{ c: PAL.red, o: 0.8, d }],
  };
}

// ---------------------------------------------------------------------------------------------
// The little garden gate (bottom centre 0,0), about 70 wide and 90 tall between two posts, with a
// picket fence running off to each side and a few flowers behind it.
export function gate({ left = 60, right = 60 } = {}) {
  const posts = 'M-44 0L-44 -96L-38 -101L-32 -96L-32 0ZM32 0L32 -96L38 -101L44 -96L44 0Z';
  const frame = 'M-28 -78L28 -78L28 -70L-28 -70ZM-28 -26L28 -26L28 -18L-28 -18Z';
  const slats = [-16, 0, 16].map((x) => `M${x - 3} -4L${x - 3} -84L${x} -88L${x + 3} -84L${x + 3} -4Z`).join('');
  const brace = 'M-24 -22L22 -72';
  const picket = (x) => `M${x - 4} 0L${x - 4} -60L${x} -66L${x + 4} -60L${x + 4} 0`;
  let pickets = '';
  for (let x = -54; x >= -44 - left; x -= 16) pickets += picket(x);
  for (let x = 54; x <= 44 + right; x += 16) pickets += picket(x);
  const rails = `M${-44 - left} -48L-44 -48M${-44 - left} -20L-44 -20M44 -48L${44 + right} -48M44 -20L${44 + right} -20`;
  const r = rng(11);
  const fx = [];
  for (let x = -52; x >= -44 - left; x -= 24) fx.push(x - r() * 8);
  for (let x = 54; x <= 44 + right; x += 24) fx.push(x + r() * 8);
  let stems = '';
  let heads = '';
  let centres = '';
  fx.forEach((x, i) => {
    const h = 74 + r() * 18;
    stems += `M${f(x)} -50q${i % 2 ? 2 : -2} ${f(-(h - 50) / 2)} 0 ${f(-(h - 50))}`;
    heads += dot(x, -h, 5);
    centres += dot(x, -h, 1.6);
  });
  const leaves = fx.map((x, i) => oval(x + (i % 2 ? 5 : -5), -62, 6, 3)).join('');
  return {
    lines: [posts, slats],
    fine: [frame, brace, pickets, rails, stems, heads, leaves],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: posts },
      { c: PAL.ochre, o: 0.55, d: slats + frame },
      { c: PAL.ochre, o: 0.35, d: pickets.replace(/M/g, 'ZM').slice(1) + 'Z' },
      { c: PAL.green, o: 0.7, d: leaves },
      { c: PAL.rose, o: 0.9, d: heads },
      { c: PAL.ochre, o: 0.9, d: centres },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The country lane at evening: a green verge with a sandy lane along it at height y, a low pinkish
// sky near the horizon and a setting sun at (sx, sy).
export function lane(y = 262, { sun = [340, 120] } = {}) {
  const line = `M0 ${y}C80 ${y - 4} 170 ${y + 2} 250 ${y - 2}C320 ${y - 5} 360 ${y} 400 ${y - 3}`;
  const fill = `M0 ${y - 4}C80 ${y - 8} 170 ${y - 2} 250 ${y - 6}C320 ${y - 9} 360 ${y - 4} 400 ${y - 7}L400 300L0 300Z`;
  const road = `M0 ${y + 8}C120 ${y + 4} 260 ${y + 10} 400 ${y + 6}L400 ${y + 26}C260 ${y + 30} 120 ${y + 24} 0 ${y + 28}Z`;
  const out = {
    lines: [line],
    fine: [hatch(14, y + 36, 390, y + 34, 10, 7, 168, 7), `M0 ${y + 8}C120 ${y + 4} 260 ${y + 10} 400 ${y + 6}`],
    washes: [
      { c: PAL.green, o: 0.42, d: fill },
      { c: PAL.ochre, o: 0.45, d: road },
    ],
  };
  if (sun) {
    const [sx, sy] = sun;
    const s = dot(sx, sy, 20);
    out.washes.unshift({ c: PAL.rose, o: 0.5, d: s }, { c: PAL.ochre, o: 0.6, d: s });
    out.fine.push(s.replace(/Z$/, ''));
    // two little birds flying home
    const by = Math.max(sy - 50, 40);
    out.fine.push(`M${sx - 78} ${by}q5 -5 9 0q4 -5 9 0M${sx - 54} ${by - 14}q4 -4 7 0q3 -4 7 0`);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// The Hedley Kow (hooves on the ground at y = 0, facing right), about 150 long: a shaggy, stone-grey,
// pony-like creature with two very long floppy ears, a long swishing tail with a shaggy tuft, a
// shaggy fringe all along its tummy and a wide laughing mouth. pose: 'kick' (galloping off with its
// back legs kicked up high behind) or 'stand'.

/** A shaggy fringe: a zigzag along the points [x, y] (pointing down by `len`). */
function shag(pts, len = 7) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    d += `L${f((ax + bx) / 2)} ${f((ay + by) / 2 + len)}L${f(bx)} ${f(by)}`;
  }
  return d;
}

export function kow({ pose = 'kick' } = {}) {
  // body: a round shaggy barrel from tail (-50) to chest (46), back at y -94, tummy at y -50 with a
  // shaggy fringe
  const tummy = [[44, -58], [34, -52], [24, -49], [14, -48], [4, -47], [-6, -47], [-16, -48], [-26, -50], [-36, -53], [-46, -60]];
  const back = 'M-46 -60C-60 -70 -58 -90 -44 -96C-24 -104 20 -102 38 -96C54 -90 56 -68 44 -58';
  const body = `${back}${shag(tummy, 9).replace(/^M[^L]+/, '')}`;
  const bodyFill = `${body}Z`;
  // neck and head, raised and stretched forward
  const neck = 'M30 -98C40 -114 50 -126 60 -134M48 -70C58 -86 70 -102 80 -110';
  const neckFill = 'M30 -98C40 -114 50 -126 60 -134L82 -112C70 -102 58 -86 48 -70Z';
  const head = 'M58 -128C62 -142 78 -148 90 -140C100 -134 110 -128 116 -122C122 -116 118 -106 110 -106C100 -106 90 -106 82 -108C72 -110 60 -118 58 -128Z';
  // laughing mouth, open wide along the bottom of the muzzle, with one big tooth
  const mouth = 'M88 -112C96 -108 108 -106 115 -110C113 -98 102 -93 94 -98C89 -101 87 -107 88 -112Z';
  const tooth = 'M101 -108L103 -102L106 -108Z';
  const eye = 'M78 -132q4.5 -5 9 0';
  const nostril = dot(112, -118, 1.7);
  // the ears: one long floppy ear hanging down by its neck, the other flapping up in the air
  const earDown = 'M64 -140C52 -146 38 -140 32 -124C28 -112 32 -102 39 -105C42 -116 50 -128 66 -132Z';
  const earUp = 'M74 -144C76 -160 70 -178 56 -186C52 -188 50 -183 53 -180C63 -172 68 -158 69 -142Z';
  const earIn = 'M60 -138C50 -138 42 -128 38 -112M72 -150C72 -162 66 -172 58 -180';
  // shaggy forelock and mane along the neck
  const mane = shag([[68, -144], [60, -136], [52, -126], [44, -114], [36, -102], [28, -94]], -9);
  const forelock = 'M74 -142l3 -10l3 9l5 -8l0 10';
  // shaggy chest
  const chest = shag([[48, -72], [47, -64], [44, -57]], 6);
  // long tail swishing up behind, with a shaggy tuft
  // long tail swishing up in a jolly curl over its back, with a shaggy tuft
  const tail = 'M-50 -90C-66 -104 -66 -128 -52 -142';
  const tuft = 'M-52 -142C-50 -154 -40 -160 -28 -156C-34 -152 -32 -150 -24 -146C-32 -144 -30 -140 -24 -134C-36 -134 -46 -136 -52 -142Z';
  let legs;
  let hooves;
  let feathers;
  if (pose === 'kick') {
    // front legs: one planted, one lifted and bent; back legs kicked up high behind
    legs = [
      limb([[30, -58, 13], [36, -30, 10], [38, -6, 9]]),
      limb([[16, -54, 12], [30, -38, 10], [22, -24, 9]]),
      limb([[-36, -60, 15], [-60, -60, 11], [-86, -64, 9]]),
      limb([[-44, -72, 15], [-68, -78, 11], [-92, -88, 9]]),
    ];
    hooves = [oval(39, -3, 7, 4.5), 'M15 -24L22 -17L27 -22L21 -29Z', 'M-88 -70L-96 -68L-95 -59L-87 -59Z', 'M-93 -95L-101 -91L-98 -83L-90 -85Z'];
    feathers = 'M32 -12l2 4l2 -4l2 4l2 -4l2 4M18 -28l1 4l3 -3l1 4M-82 -70l-2 4l2 2l-2 4M-87 -94l-2 4l3 1l-2 4';
  } else {
    legs = [
      limb([[32, -58, 13], [34, -30, 10], [34, -6, 9]]),
      limb([[18, -54, 12], [18, -30, 10], [18, -6, 9]]),
      limb([[-24, -54, 14], [-26, -30, 10], [-26, -6, 9]]),
      limb([[-38, -60, 14], [-40, -30, 10], [-40, -6, 9]]),
    ];
    hooves = [34, 18, -26, -40].map((x) => oval(x, -3, 6.5, 4));
    feathers = '';
  }
  const legFill = legs.map((d) => `${d}Z`).join('');
  const hoofFill = hooves.join('');
  const coat = bodyFill + neckFill + head + legFill;
  // tufty strokes in the coat
  const fur = [hatch(-36, -84, 30, -86, 7, 7, 70, 21), hatch(-30, -66, 30, -64, 6, 6, 75, 22)];
  const ch = {
    lines: [...legs, tail, body, neck, earUp, head, earDown],
    fine: [mouth, earIn, mane, forelock, chest, feathers, hoofFill, eye, 'M84 -124q5 -3 10 -1', ...fur],
    washes: [
      { c: PAL.grey, o: 0.95, d: coat },
      { c: PAL.slate, o: 0.25, d: coat },
      { c: PAL.slate, o: 0.8, d: `${mane}Z${tuft}` },
      { c: PAL.slate, o: 0.55, d: earUp },
      { c: PAL.slate, o: 0.45, d: earDown },
      { c: PAL.rose, o: 0.75, d: dot(82, -120, 4) },
      { c: PAL.rose, o: 0.6, d: 'M60 -134C50 -134 42 -124 38 -110C42 -118 50 -126 60 -130Z' },
      { c: PAL.red, o: 0.85, d: mouth },
      { c: PAL.slate, o: 0.95, d: hoofFill },
      { c: PAL.ink, o: 0.4, d: hoofFill },
    ],
    once: [tuft],
    whites: [tooth],
    fills: [nostril],
  };
  // kicking: the whole Kow tips forward over its planted front hoof, so its bottom is up high
  return pose === 'kick' ? place(ch, 'rotate(10 39 0)') : ch;
}

/** Speed lines and little dust puffs behind a galloping creature, ending at (x, y). */
export function whoosh(x, y, { speed = true } = {}) {
  const puff = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}C${f(cx - r)} ${f(cy - r)} ${f(cx - r * 0.2)} ${f(cy - r * 1.2)} ${f(cx + r * 0.2)} ${f(cy - r * 0.8)}C${f(cx + r)} ${f(cy - r * 1.1)} ${f(cx + r * 1.3)} ${f(cy - r * 0.2)} ${f(cx + r)} ${f(cy)}Z`;
  const puffs = puff(x - 14, y, 8) + puff(x - 34, y - 2, 6) + puff(x - 50, y, 4.5);
  return {
    fine: [puffs, speed ? `M${x - 20} ${y - 40}l-34 0M${x - 14} ${y - 60}l-30 0M${x - 24} ${y - 80}l-26 0` : ''],
    washes: [{ c: PAL.ochre, o: 0.4, d: puffs }],
  };
}

/** "Hee-hee-hee!": little laugh lines around a point (x, y), r away. */
export function hee(x, y, r = 16) {
  return {
    fine: [`M${x - r * 0.4} ${y - r}l-3 -8M${x + r * 0.3} ${y - r * 1.05}l3 -8M${x + r} ${y - r * 0.4}l8 -4M${x + r * 1.05} ${y + r * 0.3}l9 1`],
  };
}
