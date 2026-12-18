import { PAL, transformPath } from '../lib.mjs';
import { dot, f, limb, oval } from '../stone-soup/characters.mjs';

// The Tale of Mr. Jeremy Fisher: Mr. Jeremy (a frog in an ochre mackintosh and shiny slate galoshes),
// his lily-leaf boat, his rod and basket, and his two friends, the tortoise and the newt. Each is
// drawn once here and placed in each picture with a transform (place). The build only draws files
// named <n>.mjs, so this file is not a picture.

export { compose, place, at, merge, dot, oval, limb } from '../stone-soup/characters.mjs';

// ---------------------------------------------------------------------------------------------
// Mr. Jeremy, sitting and facing us, seat at (0, 0), about 66 tall: a wide green frog head with two
// eye bumps on top and a big grin, an ochre mackintosh with a pointed collar and two buttons, long
// green legs folded out to each side ending in shiny galoshes, and two sleeved arms (one pose each).
// The leaf's own wash can be cut out behind his coat (leafBoat's hole) so the coat stays ochre.
const J_EYES = [[-6.5, -60], [6.5, -60]];
const J_EYE_R = 4;
const jHead = 'M-18 -44C-21 -52 -16 -58 -11 -58C-10 -65 -2 -65 -2 -59Q0 -58 2 -59C2 -65 10 -65 11 -58C16 -58 21 -52 18 -44C12 -36 -12 -36 -18 -44Z';
const jSpots = dot(-14, -51, 1.2) + dot(15, -50, 1.1) + dot(-3, -53.5, 0.9);
const jCoat = 'M-9 -39C-16 -34 -18 -20 -20 -2C-8 1 8 1 20 -2C18 -20 16 -34 9 -39';
const jCoatFill = `${jCoat}C4 -37 -4 -37 -9 -39Z`;
// the coat as a polygon, close to its outline
const COAT_POLY = [[-9, -39], [-15, -32], [-18, -20], [-20, -2], [0, 0.5], [20, -2], [18, -20], [15, -32], [9, -39], [0, -37]];

/**
 * The part of Mr. Jeremy's coat below the line y = cut (in his own units), as path data: a hole to
 * cut (fill-rule evenodd) out of a wash such as the pond, so his mackintosh stays ochre in front of it.
 */
export function coatHole(cut = -100) {
  const out = [];
  COAT_POLY.forEach((p, i) => {
    const q = COAT_POLY[(i + 1) % COAT_POLY.length];
    if (p[1] >= cut) out.push(p);
    if ((p[1] - cut) * (q[1] - cut) < 0) out.push([p[0] + ((q[0] - p[0]) * (cut - p[1])) / (q[1] - p[1]), cut]);
  });
  return `M${out.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
}
const jCollar = 'M-10 -39L-3 -28L0 -37L3 -28L10 -39';
const jSeams = 'M0 -36L0 -1M-15 -10q2 4 1 8M15 -14q-1 5 1 11';
export const J_SHOULDERS = [[-12, -33], [12, -33]];

/** A shiny galosh, ankle at (0, 0), toe pointing right (mirror it with scale(-1 1)). */
const galosh = 'M-4.5 -5C-5.5 -1 -5.5 2 -2 3L12 3C16 3 16 -2 11 -2.5C7 -3 5 -4.5 3.5 -6.5C1 -7.5 -2.5 -7 -4.5 -5Z';
const galoshGlint = oval(6, -0.3, 3.4, 0.9);

/** Faces: 'calm' (eyes open, looking at look, grin), 'wow' (wide eyes, round open mouth), 'ouch'
 * (eyes squeezed shut, mouth a wobbly open line), 'happy' (eyes shut with joy, big open grin). */
function face(mood, look) {
  const fine = [];
  const fills = [];
  const glints = [];
  const whites = [];
  const washes = [];
  const [lx, ly] = look;
  for (const [x, y] of J_EYES) {
    whites.push(dot(x, y, J_EYE_R));
    fine.push(dot(x, y, J_EYE_R));
    const k = Math.sign(x);
    if (mood === 'ouch') fine.push(`M${x + k * 2.6} ${y - 1.8}L${x - k * 2} ${y}L${x + k * 2.6} ${y + 1.8}`);
    else if (mood === 'happy') fine.push(`M${x - 2.8} ${y + 1}q2.8 -3.6 5.6 0`);
    else {
      const r = mood === 'wow' ? 1.5 : 2.1;
      fills.push(dot(x + lx, y + ly, r));
      glints.push(dot(x + lx - 0.6, y + ly - 0.7, 0.55));
    }
  }
  if (mood === 'wow') {
    const m = oval(0, -43.5, 3.6, 3.4);
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.8, d: m });
  } else if (mood === 'ouch') {
    const m = 'M-9 -45C-6 -42 -3 -46 0 -43C3 -46 6 -42 9 -45C6 -39 -6 -39 -9 -45Z';
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.75, d: m });
  } else if (mood === 'happy') {
    const m = 'M-12 -46C-6 -46 6 -46 12 -46C8 -36 -8 -36 -12 -46Z';
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.75, d: m }, { c: PAL.rose, o: 0.8, d: oval(0, -41, 4, 1.6) });
  } else {
    fine.push('M-12 -46C-6 -40 6 -40 12 -46');
  }
  return { fine, fills, glints, whites, washes };
}

// Arm and leg centrelines ([x, y, width]) for each pose. Arms start at the shoulders, legs at the
// hips under the coat; each leg ends at the ankle, where the galosh goes (turned by its angle).
export const J_POSES = {
  // sitting, knees folded out, both hands forward on the rod (held up and to the right)
  fish: {
    arms: [
      [[-12, -33, 7], [-10, -22, 6.5], [2, -20, 6]],
      [[12, -33, 7], [20, -26, 6.5], [24, -32, 6]],
    ],
    legs: [
      [[-18, -6, 8], [-33, -20, 6.5], [-37, -4, 5]],
      [[18, -6, 8], [33, -20, 6.5], [37, -4, 5]],
    ],
    feet: [[-37, -2, 180], [37, -2, 0]],
  },
  // standing, both hands on a long pole that goes down into the water on his right
  paddle: {
    arms: [
      [[-12, -33, 7], [4, -27, 6.5], [23, -32, 6]],
      [[12, -33, 7], [24, -26, 6.5], [32, -17, 6]],
    ],
    legs: [
      [[-12, -4, 8], [-18, 6, 6.5], [-14, 16, 5]],
      [[12, -4, 8], [20, 6, 6.5], [16, 16, 5]],
    ],
    feet: [[-14, 18, 180], [16, 18, 0]],
  },
  // jumping in fright: arms flung up, knees pulled up high
  jump: {
    arms: [
      [[-12, -33, 7], [-22, -42, 6.5], [-26, -56, 6]],
      [[12, -33, 7], [22, -42, 6.5], [26, -56, 6]],
    ],
    legs: [
      [[-16, -6, 8], [-30, -22, 6.5], [-36, -10, 5]],
      [[16, -6, 8], [30, -22, 6.5], [36, -10, 5]],
    ],
    feet: [[-36, -8, 200], [36, -8, -20]],
  },
  // tumbling: arms and legs flung wide
  tumble: {
    arms: [
      [[-12, -33, 7], [-24, -36, 6.5], [-34, -46, 6]],
      [[12, -33, 7], [24, -30, 6.5], [36, -34, 6]],
    ],
    legs: [
      [[-14, -4, 8], [-24, 6, 6.5], [-36, 8, 5]],
      [[14, -4, 8], [22, 8, 6.5], [32, 16, 5]],
    ],
    feet: [[-36, 10, 180], [32, 18, 20]],
  },
};

/**
 * Mr. Jeremy. pose: a key of J_POSES (or { arms, legs, feet }); mood: see face(); look: where the
 * pupils turn; upper: true draws only what shows above a table edge at y = -14 (no legs, coat cut).
 */
export function jeremy({ pose = 'fish', mood = 'calm', look = [1.2, 0], upper = false, arms } = {}) {
  const p = typeof pose === 'string' ? J_POSES[pose] : pose;
  const fc = face(mood, look);
  const coat = upper ? 'M-9 -39C-16 -34 -17 -24 -18 -14M9 -39C16 -34 17 -24 18 -14' : jCoat;
  const coatFill = upper ? 'M-9 -39C-16 -34 -17 -24 -18 -14L18 -14C17 -24 16 -34 9 -39C4 -37 -4 -37 -9 -39Z' : jCoatFill;
  const out = {
    lines: [coat, jHead],
    fine: [jCollar, upper ? 'M0 -36L0 -14' : jSeams, ...fc.fine],
    washes: [
      { c: PAL.ochre, o: 0.85, d: coatFill },
      { c: PAL.green, o: 0.85, d: jHead },
      { c: PAL.green, o: 0.6, d: jSpots },
      { c: PAL.ochre, o: 0.35, d: oval(0, -42, 10, 3.5) },
      { c: PAL.rose, o: 0.7, d: dot(-14, -46, 2) + dot(14, -46, 2) },
      ...fc.washes,
    ],
    whites: fc.whites,
    fills: [dot(0, -22, 1.5), dot(0, -12, 1.5), dot(-2, -52, 0.6), dot(2, -52, 0.6), ...fc.fills],
    glints: fc.glints,
  };
  for (const a of arms ?? p.arms) {
    const d = limb(a);
    const [hx, hy] = a[a.length - 1];
    const hand = dot(hx, hy, 3.6);
    out.lines.push(d);
    out.fine.push(hand);
    out.washes.push({ c: PAL.ochre, o: 0.85, d: `${d}Z` }, { c: PAL.green, o: 0.9, d: hand });
  }
  if (!upper) {
    p.legs.forEach((l, i) => {
      const d = limb(l);
      out.lines.push(d);
      out.washes.push({ c: PAL.green, o: 0.85, d: `${d}Z` });
      // the galosh at the ankle, turned by the foot's angle (pointing left when turned past 90 degrees)
      const [fx, fy, ang] = p.feet[i];
      const t = `translate(${fx} ${fy}) rotate(${ang})${Math.abs(ang) > 90 ? ' scale(1 -1)' : ''}`;
      const g = transformPath(galosh, t);
      out.lines.push(g);
      out.washes.push({ c: PAL.slate, o: 0.95, d: g }, { c: PAL.ink, o: 0.3, d: g });
      out.glints.push(transformPath(galoshGlint, t));
    });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// The lily-leaf boat: a big round leaf seen from the side, centred at (0, 0), w wide, with its notch
// at the front and veins fanning out from the middle; the rim curls up a little.
export function leafBoat(w = 140, hole = '') {
  const r = w / 2;
  const h = w * 0.15;
  // the round top of the leaf, with a narrow notch cut in at the front
  const n = r * 0.07;
  const top = `M${f(n)} ${f(h)}C${f(r * 0.55)} ${f(h)} ${r} ${f(h * 0.55)} ${r} 0C${r} ${f(-h * 0.55)} ${f(r * 0.55)} ${-h} 0 ${-h}C${f(-r * 0.55)} ${-h} ${-r} ${f(-h * 0.55)} ${-r} 0C${-r} ${f(h * 0.55)} ${f(-r * 0.55)} ${f(h)} ${f(-n)} ${f(h)}L0 ${f(h * 0.25)}Z`;
  // the curled-up rim, a thin band along the front edge
  const curl = `M${-r} 0C${f(-r * 0.98)} ${f(h * 0.85)} ${f(-r * 0.55)} ${f(h * 1.28)} ${f(-n)} ${f(h * 1.25)}M${f(n)} ${f(h * 1.25)}C${f(r * 0.55)} ${f(h * 1.28)} ${f(r * 0.98)} ${f(h * 0.85)} ${r} 0`;
  const curlFill = `M${-r} 0C${f(-r * 0.98)} ${f(h * 0.85)} ${f(-r * 0.55)} ${f(h * 1.28)} ${f(-n)} ${f(h * 1.25)}L${f(-n)} ${f(h)}C${f(-r * 0.55)} ${f(h)} ${-r} ${f(h * 0.55)} ${-r} 0ZM${f(n)} ${f(h * 1.25)}C${f(r * 0.55)} ${f(h * 1.28)} ${f(r * 0.98)} ${f(h * 0.85)} ${r} 0C${r} ${f(h * 0.55)} ${f(r * 0.55)} ${f(h)} ${f(n)} ${f(h)}Z`;
  const veins = [
    [-0.8, 0.25], [-0.75, -0.45], [-0.35, -0.85], [0.3, -0.85], [0.75, -0.45], [0.8, 0.25],
  ]
    .map(([kx, ky]) => `M${f(r * kx * 0.45)} ${f(h * 0.25 + (h * ky - h * 0.25) * 0.45)}L${f(r * kx)} ${f(h * ky)}`)
    .join('');
  return {
    lines: [top, curl],
    fine: [veins],
    washes: [
      { c: PAL.green, o: 0.75, d: top + hole, rule: 'evenodd' },
      { c: PAL.green, o: 0.9, d: curlFill },
      { c: PAL.ochre, o: 0.25, d: top + hole, rule: 'evenodd' },
    ],
  };
}

/** A little wicker fishing basket with a lid and a strap, bottom centre at (0, 0), about 20 wide. */
export function basket() {
  const box = 'M-10 -14L10 -14L9 0L-9 0Z';
  const lid = 'M-11 -14C-11 -18 11 -18 11 -14Z';
  return {
    lines: [box, lid],
    fine: ['M-9.5 -9L9.5 -9M-9.2 -4.5L9.2 -4.5M-5 -14L-4.5 0M0 -14L0 0M5 -14L4.5 0', 'M-9 -15C-8 -28 8 -28 9 -15'],
    washes: [{ c: PAL.ochre, o: 0.8, d: box + lid }, { c: PAL.terracotta, o: 0.35, d: box }],
  };
}

/** The little red float on the water, at (0, 0): red below, white top, a stub of a stick. */
export function float() {
  const body = oval(0, 0, 3.6, 4.6);
  return {
    fine: [body, 'M0 -4.6L0 -8', 'M-3.5 -0.5L3.5 -0.5'],
    washes: [{ c: PAL.red, o: 0.9, d: 'M-3.6 -0.5C-3.6 2 -2 4.6 0 4.6C2 4.6 3.6 2 3.6 -0.5Z' }],
  };
}

// ---------------------------------------------------------------------------------------------
// Mr. Alderman Ptolemy Tortoise, seen from the side facing right, bottom of the shell at y = -14
// (he sits behind a table edge at y = -14, so only his top shows): a high ochre-and-terracotta
// shell with plates, a wrinkly grey-green neck and a kind old head with a little smile.
export function tortoise() {
  const shell = 'M-30 -14C-30 -40 -14 -52 4 -52C20 -52 30 -40 30 -14';
  const shellFill = `${shell}Z`;
  const plates = 'M-18 -14L-14 -32L4 -38L20 -32L22 -14M-14 -32L-22 -42M4 -38L4 -51M20 -32L26 -40';
  const neck = 'M22 -26C30 -32 34 -40 38 -44M26 -16C34 -22 40 -30 46 -34';
  const head = 'M36 -42C36 -52 50 -54 54 -46C57 -40 54 -34 46 -33C42 -33 37 -36 36 -42Z';
  return {
    lines: [shell, head, neck],
    fine: [plates, 'M44 -38q4 3 8 0', 'M30 -30l3 3M34 -36l3 2', 'M-26 -14L28 -14'],
    washes: [
      { c: PAL.ochre, o: 0.8, d: shellFill },
      { c: PAL.terracotta, o: 0.4, d: 'M-14 -32L4 -38L20 -32L22 -14L-18 -14Z' },
      { c: PAL.green, o: 0.55, d: `${head}M22 -26C30 -32 34 -40 38 -44L46 -34C40 -30 34 -22 26 -16Z` },
      { c: PAL.grey, o: 0.5, d: 'M22 -26C30 -32 34 -40 38 -44L46 -34C40 -30 34 -22 26 -16Z' },
      { c: PAL.rose, o: 0.6, d: dot(48, -39, 1.8) },
    ],
    fills: [dot(47, -45.5, 1.6)],
    glints: [dot(46.5, -46.1, 0.45)],
  };
}

// Sir Isaac Newton, the newt, upright and facing left, behind a table edge at y = -14: a long flat
// green head with a blunt snout, two bright eyes on top, a wide smile, a speckled ochre throat and
// a black waistcoat with gold edging and gold buttons.
export function newt() {
  const body = 'M-10 -14C-11 -26 -10 -34 -7 -42M10 -14C11 -26 11 -36 9 -44';
  const head = 'M-7 -42C-18 -42 -30 -44 -32 -50C-33 -56 -24 -60 -14 -61C-4 -62 6 -60 10 -54C12 -50 11 -46 9 -44C4 -41 -2 -41 -7 -42Z';
  const vest = 'M-10 -14C-11 -24 -10 -32 -8 -38L0 -26L8 -39C10 -32 11 -24 10 -14Z';
  const smile = 'M-31 -50C-22 -46 -12 -46 -4 -49';
  const bumps = 'M-22 -59C-22 -64 -14 -64 -14 -60M-10 -61C-10 -66 -2 -66 -2 -60';
  const buttons = dot(3, -24, 1.7) + dot(4, -17, 1.7);
  return {
    lines: [body, head],
    fine: [vest, smile, bumps, buttons],
    washes: [
      { c: PAL.green, o: 0.8, d: `${head}${bumps}Z` },
      { c: PAL.ochre, o: 0.75, d: 'M-10 -14C-11 -26 -10 -34 -7 -42L9 -44C11 -36 11 -26 10 -14Z' },
      { c: PAL.terracotta, o: 0.7, d: dot(-6, -36, 1) + dot(3, -40, 1) + dot(-20, -55, 1) + dot(2, -55, 1.1) },
      { c: PAL.ink, o: 0.85, d: vest + buttons, rule: 'evenodd' },
      { c: PAL.ochre, o: 1, d: buttons },
      { c: PAL.ochre, o: 0.95, d: 'M-8 -38L0 -26L8 -39L8.8 -36.5L0 -23.5L-8.8 -35.5Z' },
      { c: PAL.rose, o: 0.6, d: dot(-24, -49, 2) },
    ],
    whites: [dot(-18, -60, 2.8), dot(-6, -61, 2.8)],
    fills: [dot(-18.8, -60, 1.5), dot(-6.8, -61, 1.5)],
    glints: [dot(-19.3, -60.6, 0.45), dot(-7.3, -61.6, 0.45)],
  };
}
