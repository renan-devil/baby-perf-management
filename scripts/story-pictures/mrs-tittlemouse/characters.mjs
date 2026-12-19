import { PAL, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval } from '../stone-soup/characters.mjs';

// The Tale of Mrs. Tittlemouse: Mrs. Tittlemouse (a tidy wood mouse in a blue dress, white apron and
// white cap), Mr. Jackson (a fat toad in a dripping mackintosh), Babbitty Bumble the bee, and the
// broom, mop and little cup. Each is drawn once here and placed in each picture with a transform
// (place). The build only draws files named <n>.mjs, so this file is not a picture.

export { at, compose, dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

const close = (list) => list.map((d) => `${d}Z`).join('');

/** A water drop (pointed at the top), centred at (x, y), s tall. */
export const drip = (x, y, s = 6) =>
  `M${f(x)} ${f(y - s * 0.6)}C${f(x + s * 0.12)} ${f(y - s * 0.25)} ${f(x + s * 0.4)} ${f(y)} ${f(x + s * 0.4)} ${f(y + s * 0.15)}C${f(x + s * 0.4)} ${f(y + s * 0.45)} ${f(x - s * 0.4)} ${f(y + s * 0.45)} ${f(x - s * 0.4)} ${f(y + s * 0.15)}C${f(x - s * 0.4)} ${f(y)} ${f(x - s * 0.12)} ${f(y - s * 0.25)} ${f(x)} ${f(y - s * 0.6)}Z`;

// ---------------------------------------------------------------------------------------------
// Mrs. Tittlemouse, seen from the side, facing right, feet at y = 0, about 104 tall to the ear tip:
// a pointed head with a big dark eye and long whiskers, a big round pink ear poking out of a white
// frilled cap, a sky-blue dress, a wide white apron with its bow at the back, and a long tail.
const COAT = [
  { c: PAL.ochre, o: 0.65 },
  { c: PAL.terracotta, o: 0.35 },
];
const tHead = 'M-14 -62C-16 -76 -4 -86 10 -84C20 -83 28 -76 36 -68C40 -65 43 -62 41 -59C38 -55 28 -54 16 -53C2 -52 -12 -54 -14 -62Z';
const tEar = 'M-2 -82C-14 -86 -16 -104 -2 -105C12 -106 16 -92 8 -84';
const tEarIn = 'M-1 -86C-9 -89 -9 -100 -1 -100C7 -100 9 -93 5 -88Z';
const tEarFar = 'M14 -83C15 -93 25 -95 27 -87C28 -83 26 -80 23 -78';
// the cap: a puffy white dome over the back of the head, with a frilled edge and a rose ribbon
const tCap = 'M-16 -64C-22 -72 -20 -84 -10 -88C-4 -90 2 -88 4 -84C6 -78 4 -70 -2 -64C-6 -61 -12 -61 -16 -64Z';
const tCapFrill = 'M4 -84q3 3 1 6q3 3 0 6q3 3 -1 5q2 3 -3 4';
const tCapRibbon = 'M-15 -66C-10 -68 -4 -68 0 -66';
const tBody = 'M-12 -54C-22 -44 -27 -24 -28 -4C-14 0 10 0 24 -4C22 -24 18 -44 10 -54';
const tApron = 'M-4 -50C8 -46 18 -32 22 -6C12 -2 -2 -2 -10 -4C-10 -20 -9 -36 -4 -50Z';
const tApronHem = 'M-10 -4q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0';
const tApronBow = 'M-8 -36C-14 -36 -20 -35 -24 -34M-24 -34c-6 -5 -9 1 -4 4M-24 -34c-4 6 2 7 4 3';
const tFeet = `${oval(8, -1.5, 7, 3)}${oval(-6, -1.5, 6, 2.8)}`;
const tTail = 'M-26 -8C-42 -4 -54 -10 -58 -22C-61 -31 -54 -36 -49 -31';
const T_EYE = [17, -70];

/** Arm poses as [x, y, width] points from the shoulder (near arm, far arm). */
export const T_ARMS = {
  down: [[[4, -46, 7], [12, -36, 6], [14, -28, 5.5]], [[-4, -48, 6.5], [-10, -38, 6], [-10, -30, 5.5]]],
  // both paws on a long handle (broom or mop) slanting down in front of her
  sweep: [[[4, -46, 7], [20, -36, 6], [39, -33, 5.5]], [[-2, -48, 6.5], [14, -52, 6], [31, -47, 5.5]]],
  // a paw raised to her chin in surprise
  wow: [[[4, -46, 7], [18, -40, 6], [24, -52, 5.5]], [[-4, -48, 6.5], [-10, -38, 6], [-10, -30, 5.5]]],
  // the near paw stretched out forward and up (handing something), the far one on her apron
  offer: [[[4, -46, 7], [30, -50, 6], [60, -58, 5.5]], [[-2, -48, 6.5], [8, -40, 6], [14, -34, 5.5]]],
};
/** Where the near and far paws end for each pose. */
export const tPaw = (arms) => T_ARMS[arms].map((pts) => pts[pts.length - 1].slice(0, 2));

function mouseFace(mood, look) {
  const [ex, ey] = T_EYE;
  const out = {
    fine: ['M38 -59l16 -5M38 -58l16 2M37 -57l12 7'],
    fills: [dot(41, -61, 2.6)],
    glints: [dot(40.2, -61.8, 0.7)],
    washes: [{ c: PAL.rose, o: 0.45, d: oval(22, -60, 4.5, 2.8) }],
    whites: [],
  };
  if (mood === 'wow') {
    const eye = dot(ex, ey, 4.2);
    out.whites.push(eye);
    out.fine.push(eye, 'M11 -78q6 -4 12 0');
    out.fills.push(dot(ex + 1.2, ey, 2.4));
    out.glints.push(dot(ex + 0.4, ey - 0.9, 0.8));
    const mouth = oval(31, -54.5, 2.2, 2);
    out.fine.push(mouth);
    out.washes.push({ c: PAL.red, o: 0.8, d: mouth });
  } else if (mood === 'tired') {
    // eyes drooping shut, a wobbly little mouth, a drop of sweat
    out.fine.push('M13 -70q4 2.5 8 0', 'M12 -75l10 1.5', 'M27 -55q2 -1.5 4 0q2 1.5 4 0');
    out.washes.push({ c: PAL.sky, o: 0.8, d: drip(4, -72, 7) });
    out.fine.push(drip(4, -72, 7));
  } else if (mood === 'busy') {
    // eyes down on the floor, a contented little smile
    out.fills.push(dot(ex + 1, ey + 1.2, 2.6));
    out.glints.push(dot(ex + 0.2, ey + 0.3, 0.8));
    out.fine.push('M12 -77q5 -2 10 0', 'M27 -55q4 2.5 8 0');
  } else {
    // happy: a bright eye looking at look, a wide smile
    out.fills.push(dot(ex + look[0], ey + look[1], 2.7));
    out.glints.push(dot(ex + look[0] - 0.8, ey + look[1] - 0.9, 0.85));
    out.fine.push('M26 -56q5 4 10 -1');
  }
  return out;
}

/**
 * Mrs. Tittlemouse. arms: a T_ARMS pose. mood: 'happy', 'busy', 'wow' or 'tired'. look: the pupil's
 * shift for 'happy'. tail: false hides the tail. upper: only what shows above y = -30 (for a window).
 */
export function tittlemouse({ arms = 'down', mood = 'happy', look = [1, 0], tail = true, upper = false } = {}) {
  const coatOf = (d) => COAT.map((w) => ({ ...w, d }));
  const [nearPts, farPts] = T_ARMS[arms];
  const near = limb(nearPts);
  const far = limb(farPts);
  const paw = (pts) => dot(pts[pts.length - 1][0], pts[pts.length - 1][1], 4.4);
  const paws = paw(nearPts) + paw(farPts);
  const sleeve = { c: PAL.sky, o: 0.85 };
  const body = upper ? 'M-12 -54C-18 -48 -22 -40 -24 -30M10 -54C14 -48 16 -40 17 -30' : tBody;
  const bodyFill = upper ? 'M-12 -54C-18 -48 -22 -40 -24 -30L17 -30C16 -40 14 -48 10 -54Z' : `${tBody}Z`;
  const apron = upper ? 'M-4 -50C4 -47 11 -40 15 -30L-8 -30C-8 -38 -7 -44 -4 -50Z' : tApron;
  const ch = {
    lines: [far, tEarFar, body, ...(tail && !upper ? [tTail] : []), tEar, tHead, tCap],
    fine: [paws, tCapFrill, tCapRibbon, ...(upper ? [] : [tFeet, tApronHem, tApronBow])],
    washes: [
      ...coatOf(`${tHead}${tEar}Z${tEarFar}Z`),
      { ...sleeve, d: close([far]) },
      // the dress, leaving the apron as bare paper (so a paw can still be painted over it)
      { c: PAL.sky, o: 0.8, d: `${bodyFill}${apron}`, rule: 'evenodd' },
      { c: PAL.slate, o: 0.3, d: upper ? 'M-12 -54C-18 -48 -22 -40 -24 -30L-14 -30C-14 -40 -10 -48 -6 -53Z' : 'M-12 -54C-22 -44 -27 -24 -28 -4C-24 -3 -20 -2 -16 -2C-18 -20 -14 -42 -6 -53Z' },
      { c: PAL.rose, o: 0.85, d: `${tEarIn}${paws}${upper ? '' : tFeet}` },
      { c: PAL.rose, o: 0.5, d: transformPath(tEarIn, 'translate(21 -86) scale(0.5) translate(1 93)') },
      { c: PAL.rose, o: 0.9, d: tCapRibbon + 'L0 -64C-4 -66 -10 -66 -15 -64Z' },
      ...(tail && !upper ? [{ c: PAL.rose, o: 0.35, d: limb([[-26, -8, 3], [-42, -5, 2.6], [-54, -12, 2.2], [-58, -22, 2], [-52, -33, 1.6]]) + 'Z' }] : []),
    ],
    whites: [tCap],
    fills: [],
    glints: [],
  };
  ch.lines.push(upper ? 'M-4 -50C-7 -44 -8 -38 -8 -30M-4 -50C4 -47 11 -40 15 -30' : tApron);
  // the near arm in front of the apron
  ch.lines.push(near);
  ch.washes.push({ ...sleeve, d: `${near}Z` });
  return merge(ch, mouseFace(mood, look));
}

/**
 * A party guest: another little wood mouse, only her head, facing right (the same head as Mrs.
 * Tittlemouse's, without the cap), in a paper party hat of the colour hat.
 */
export function guest({ hat = PAL.red } = {}) {
  const [ex, ey] = T_EYE;
  const hatD = 'M-6 -84L4 -110L14 -82Z';
  return {
    lines: [tEarFar, tEar, tHead, hatD],
    fine: ['M38 -59l12 -4M38 -58l12 2'],
    washes: [
      ...COAT.map((w) => ({ ...w, d: `${tHead}${tEar}Z${tEarFar}Z` })),
      { c: PAL.rose, o: 0.85, d: tEarIn },
      { c: hat, o: 0.85, d: hatD },
    ],
    whites: [],
    fills: [dot(41, -61, 2.6), dot(ex + 1, ey, 2.7)],
    glints: [dot(ex + 0.2, ey - 0.9, 0.85)],
  };
}

/**
 * A broom (or a mop) held in Mrs. Tittlemouse's sweep pose, in her own units: a long handle slanting
 * down through both paws, ending in a fan of bristles (or a floppy mop head) on the floor at about x = 70.
 */
export function broom({ mop = false } = {}) {
  const handle = 'M24 -56L60 -8';
  const handleFill = limb([[24, -56, 3.6], [60, -8, 3.6]]);
  if (mop) {
    const head = 'M54 -14C64 -16 76 -10 82 -2C78 2 70 2 62 1C54 2 46 2 44 -1C46 -6 48 -12 54 -14Z';
    const strands = 'M50 -6l-4 6M56 -6l-2 7M62 -6l1 7M68 -6l4 6M74 -6l6 5';
    return {
      lines: [handle, head],
      fine: [strands],
      washes: [{ c: PAL.terracotta, o: 0.7, d: `${handleFill}Z` }, { c: PAL.grey, o: 0.55, d: head }, { c: PAL.sky, o: 0.35, d: head }],
      whites: [],
    };
  }
  const head = 'M52 -18L64 -24L72 -14C70 -6 76 0 82 2L48 2C50 -4 54 -10 52 -18Z';
  const bind = 'M53 -16L66 -22';
  const bristles = 'M56 -10L54 2M61 -12L60 2M66 -14L67 2M70 -10L74 2';
  return {
    lines: [handle, head],
    fine: [bind, bristles],
    washes: [{ c: PAL.terracotta, o: 0.7, d: `${handleFill}Z` }, { c: PAL.ochre, o: 0.8, d: head }, { c: PAL.terracotta, o: 0.5, d: 'M52 -18L64 -24L66 -22L53 -16Z' }],
    whites: [],
  };
}

/** A tiny teacup with a saucer (bottom of the saucer at 0, 0), about 14 wide. */
export function cup() {
  const c = 'M-5 -9L5 -9C5 -4 3 -1 0 -1C-3 -1 -5 -4 -5 -9Z';
  const handle = 'M5 -7C8 -7 8 -3 4 -3';
  const saucer = 'M-8 -1C-4 1 4 1 8 -1';
  return {
    lines: [c],
    fine: [handle, saucer],
    washes: [{ c: PAL.rose, o: 0.7, d: c }, { c: PAL.ochre, o: 0.9, d: oval(0, -9, 5, 1.2) }],
    whites: [],
  };
}

// ---------------------------------------------------------------------------------------------
// Mr. Jackson, a large stout toad, sitting and facing us, seat at (0, 0), about 120 wide and 90
// tall: a wide warty brown head running straight into a fat body, two golden eyes on bumps on top,
// an enormous mouth, a slate-blue mackintosh with a pointed collar and two buttons, fat folded legs
// out to each side with webbed feet, and short arms (one pose each).
const jSkin = [
  { c: PAL.ochre, o: 0.7 },
  { c: PAL.terracotta, o: 0.3 },
  { c: PAL.green, o: 0.2 },
];
const jHead = 'M-46 -38C-54 -52 -50 -66 -38 -72C-38 -88 -16 -94 -10 -80C-4 -82 4 -82 10 -80C16 -94 38 -88 38 -72C50 -66 54 -52 46 -38C30 -30 -30 -30 -46 -38Z';
const J_EYES = [[-25, -77], [25, -77]];
const jWarts = dot(-40, -58, 2.4) + dot(-34, -66, 1.8) + dot(40, -59, 2.4) + dot(33, -66, 1.7) + dot(-44, -47, 1.8) + dot(44, -48, 1.9) + dot(-8, -70, 1.6) + dot(9, -68, 1.7) + dot(-16, -62, 1.4) + dot(17, -61, 1.5);
const jCoat = 'M-34 -38C-48 -30 -54 -16 -54 -2C-30 4 30 4 54 -2C54 -16 48 -30 34 -38';
const jCoatFill = `${jCoat}C20 -34 -20 -34 -34 -38Z`;
const jCollar = 'M-34 -38L-20 -22L-12 -35M12 -35L20 -22L34 -38';
const jSeams = 'M0 -34L0 -1M-40 -14q3 5 2 11M40 -14q-3 5 -2 11';
const jLegs = [
  'M-48 -14C-64 -16 -72 -6 -68 2C-62 6 -52 4 -46 -2',
  'M48 -14C64 -16 72 -6 68 2C62 6 52 4 46 -2',
];
const jFeet = [
  'M-66 2C-76 2 -84 4 -86 8C-80 8 -78 10 -74 8C-72 11 -66 11 -64 8C-60 9 -56 8 -56 5Z',
  'M66 2C76 2 84 4 86 8C80 8 78 10 74 8C72 11 66 11 64 8C60 9 56 8 56 5Z',
];

/** Arm centrelines ([x, y, width]) for each pose, from the shoulders. */
export const J_ARMS = {
  // hands folded on his round tummy
  rest: [[[-36, -32, 10], [-36, -18, 9], [-16, -14, 8]], [[36, -32, 10], [36, -18, 9], [16, -14, 8]]],
  // the near-left hand reaching up and out to his left (our left), to take something
  reach: [[[-36, -32, 10], [-66, -46, 9], [-94, -72, 8]], [[36, -32, 10], [36, -18, 9], [16, -14, 8]]],
  // elbows squeezed in against his sides, hands up by his chin
  squeeze: [[[-36, -32, 10], [-42, -16, 9], [-30, -30, 8]], [[36, -32, 10], [42, -16, 9], [30, -30, 8]]],
};
export const jHand = (arms) => J_ARMS[arms].map((pts) => pts[pts.length - 1].slice(0, 2));

function toadFace(mood, look) {
  const lines = [];
  const fine = [];
  const fills = [];
  const glints = [];
  const whites = [];
  const washes = [];
  for (const [x, y] of J_EYES) {
    const eye = dot(x, y, 8);
    if (mood === 'sniff') {
      // eyes shut in bliss: a lid and lashes
      fine.push(`M${x - 8} ${y}C${x - 6} ${y - 9} ${x + 6} ${y - 9} ${x + 8} ${y}`);
      lines.push(`M${x - 7} ${y}q7 5 14 0`);
      fine.push(`M${x - 5} ${y + 3}l-2 3M${x} ${y + 4}l0 3.5M${x + 5} ${y + 3}l2 3`);
    } else {
      // a big round eye with a gold rim, a wide flat pupil and a sleepy lid
      whites.push(eye);
      fine.push(eye, `M${x - 8} ${y - 2}C${x - 5} ${y - 6} ${x + 5} ${y - 6} ${x + 8} ${y - 2}`);
      fills.push(oval(x + look[0], y + look[1] + 1, 4.6, 2.6));
      glints.push(dot(x + look[0] - 2, y + look[1], 0.9));
    }
  }
  // nostrils
  fills.push(dot(-4, -60, 1), dot(4, -60, 1));
  if (mood === 'grin') {
    // mouth wide open: not one tooth in it
    const m = 'M-38 -50C-20 -48 20 -48 38 -50C28 -34 -28 -34 -38 -50Z';
    lines.push(m);
    washes.push({ c: PAL.red, o: 0.7, d: m }, { c: PAL.rose, o: 0.8, d: oval(0, -42, 12, 3) });
  } else if (mood === 'sniff') {
    lines.push('M-40 -50C-20 -44 20 -44 40 -50');
    fine.push('M-42 -53q2 3 4 2M42 -53q-2 3 -4 2');
    // sniff marks above his nose
    fine.push('M-10 -88q-4 -6 0 -12q4 -6 0 -12M0 -90q-4 -6 0 -12q4 -6 0 -12M10 -88q-4 -6 0 -12q4 -6 0 -12');
  } else {
    lines.push('M-40 -52C-22 -40 22 -40 40 -52');
    fine.push('M-42 -55q2 3 4 2M42 -55q-2 3 -4 2');
  }
  return { lines, fine, fills, glints, whites, washes };
}

/**
 * Mr. Jackson. arms: a J_ARMS pose. mood: 'smile', 'grin' (mouth wide open) or 'sniff' (eyes shut,
 * nose up). look: the pupils' shift. wet: drips falling from his coat and head.
 */
export function toad({ arms = 'rest', mood = 'smile', look = [0, 0], wet = false } = {}) {
  const fc = toadFace(mood, look);
  const skinOf = (d) => jSkin.map((w) => ({ ...w, d }));
  const out = {
    lines: [...jLegs, ...jFeet, jCoat, jHead, ...fc.lines],
    fine: [jCollar, jSeams, ...fc.fine],
    washes: [
      ...skinOf(`${jHead}${close(jLegs)}${jFeet.join('')}`),
      { c: PAL.terracotta, o: 0.7, d: jWarts },
      { c: PAL.ochre, o: 0.45, d: oval(0, -38, 18, 4) },
      { c: PAL.rose, o: 0.5, d: oval(-38, -46, 5, 3) + oval(38, -46, 5, 3) },
      { c: PAL.slate, o: 0.85, d: jCoatFill },
      { c: PAL.sky, o: 0.35, d: 'M-34 -38C-44 -32 -48 -22 -50 -10C-44 -10 -40 -20 -30 -34Z' },
      ...fc.washes,
    ],
    whites: [...fc.whites],
    fills: [dot(-7, -24, 2), dot(-7, -12, 2), ...fc.fills],
    glints: [...fc.glints],
  };
  for (const a of J_ARMS[arms]) {
    const [hx, hy] = a[a.length - 1];
    const [px, py] = a[a.length - 2];
    const k = 7 / Math.hypot(hx - px, hy - py);
    const d = limb([...a.slice(0, -1), [hx - (hx - px) * k, hy - (hy - py) * k, a[a.length - 1][2]]]);
    const hand = `M${hx - 6} ${hy - 1}C${hx - 8} ${hy - 6} ${hx + 2} ${hy - 9} ${hx + 6} ${hy - 4}C${hx + 9} ${hy - 1} ${hx + 6} ${hy + 5} ${hx + 1} ${hy + 4}C${hx - 3} ${hy + 5} ${hx - 6} ${hy + 3} ${hx - 6} ${hy - 1}Z`;
    out.lines.push(d);
    out.fine.push(hand);
    out.washes.push({ c: PAL.slate, o: 0.85, d: `${d}Z` }, ...skinOf(hand));
  }
  if (wet) {
    const drops = [drip(-50, 10, 7), drip(-30, 14, 6), drip(26, 12, 7), drip(52, 16, 6), drip(-54, -26, 6), drip(56, -30, 6), drip(-14, -92, 6), drip(16, -94, 6)];
    out.fine.push(...drops, 'M-20 -98l-2 -5M20 -100l2 -5');
    out.washes.push({ c: PAL.sky, o: 0.85, d: drops.join('') });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Babbitty Bumble, a fat bumble bee flying to the right, centre of her body at (0, 0), about 34 long:
// a round furry ochre body with ink stripes, a dark head with feelers, a little sting, and two
// see-through wings above her back. cross: a frowning brow.
export function bee({ cross = false } = {}) {
  const body = 'M-15 0C-15 -9 -6 -13 3 -12C11 -11 15 -6 15 0C15 7 9 11 0 11C-9 11 -15 7 -15 0Z';
  const stripes = 'M-7 -11C-10 -4 -10 5 -7 10M0 -12C-3 -4 -3 5 0 11M7 -11C4 -4 4 5 7 10';
  const head = dot(16, -1, 6.5);
  const sting = 'M-15 1L-21 2L-15 4';
  const wings = 'M-2 -10C-10 -24 -2 -30 4 -24C8 -20 6 -14 2 -10ZM4 -11C6 -26 16 -28 18 -20C19 -16 14 -12 8 -10Z';
  const feelers = 'M19 -6C20 -12 23 -14 26 -14M17 -7C17 -13 18 -16 20 -18';
  const legs = 'M-4 10l-2 5M2 11l0 5M8 9l2 5';
  return {
    lines: [body, head, wings],
    fine: [feelers, legs, sting, cross ? 'M15 -5l5 2' : ''].filter(Boolean),
    washes: [
      { c: PAL.ochre, o: 0.95, d: body },
      { c: PAL.ink, o: 0.75, d: limb([[-7, -11, 4], [-10, 0, 4.5], [-7, 10, 4]]) + 'Z' + limb([[7, -11, 4], [4, 0, 4.5], [7, 10, 4]]) + 'Z' + head },
      { c: PAL.sky, o: 0.45, d: wings },
    ],
    whites: [wings],
    fills: [],
    glints: [dot(18.5, -2.5, 1.3)],
    once: [stripes],
  };
}

/** Buzz marks: three little zigzags, starting at (0, 0) and running right, each about 12 long. */
export function buzz(n = 3) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(`M0 ${i * 7}l3 -3l3 3l3 -3l3 3`);
  return { lines: [], fine: [], once: [out.join('')], washes: [] };
}
