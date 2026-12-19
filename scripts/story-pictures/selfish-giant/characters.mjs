import { PAL, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Selfish Giant: the Giant (young and old), the children, the tiny little boy, the peach tree,
// the high wall with its noticeboard, the North Wind, birds, star flowers and snowflakes, drawn
// once here and placed in each picture with a transform (place); flip with scale(-1 1). The build
// only draws files named <n>.mjs, so this file is not a picture. Standing characters have their
// feet at y = 0 and look at us.

export { at, compose, dot, limb, merge, oval, place };

const Z = (d) => `${d}Z`;

/** A scalloped cloud-like outline round (cx, cy): n bumps, bulging by k. */
export function bumpy(cx, cy, rx, ry, n = 9, k = 1.25, start = -90) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = ((i / n) * 360 + start) * (Math.PI / 180);
    const [x, y] = [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
    if (i === 0) d += `M${f(x)} ${f(y)}`;
    else {
      const m = a - Math.PI / n;
      d += `Q${f(cx + Math.cos(m) * rx * k)} ${f(cy + Math.sin(m) * ry * k)} ${f(x)} ${f(y)}`;
    }
  }
  return `${d}Z`;
}

/** An arm (limb along pts) in a sleeve of colour c, with a round hand of radius r. */
function arm(pts, c, o, r) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.75) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [{ c, o, d: Z(d) }, { c: PAL.rose, o: 0.6, d: h }] };
}

/**
 * Eyes and mouth of the people: eyes at (±ex, ey), mouth at my. mood: 'happy', 'wow' (eyes wide,
 * mouth a small "o"), 'sad' (brows up, mouth down), 'laugh' (eyes squeezed, mouth open), 'shut'
 * (beaming, eyes closed), 'peep' / 'peepL' (looking right / left), 'up' (sad, looking up to the right).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4.5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  const eyes = (dx = 0, dy = 0, rr = r) => {
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.5, ey + dy - 0.6, 0.55), dot(ex + dx - 0.5, ey + dy - 0.6, 0.55));
  };
  if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 8} ${w} ${my + 8} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(shut(true), mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'shut') {
    fine.push(shut(true), `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'wow') {
    eyes(0, 0, r + 0.5);
    fills.push(oval(0, my + 1.5, 2.2, 2.8));
  } else if (mood === 'sad' || mood === 'up') {
    eyes(mood === 'up' ? 1 : 0, mood === 'up' ? -1.3 : 0.4);
    fine.push(`M${-ex - 3} ${ey - 4}L${-ex + 3} ${ey - 6}M${ex + 3} ${ey - 4}L${ex - 3} ${ey - 6}`, `M${-w + 1} ${my + 2}q${w - 1} -3.5 ${2 * w - 2} 0`);
  } else {
    const dx = mood === 'peep' ? 1.3 : mood === 'peepL' ? -1.3 : 0;
    eyes(dx);
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

// =============================================================================================
// THE GIANT (feet at 0,0), about 270 tall: a big round face with a big bushy beard down over his
// chest, a wild mop of hair, bushy brows and a round rosy nose; a sky-blue tunic with an ochre
// belt, grey trousers and big brown boots. Head at GT_HEAD (the face is about 64 wide), arms from
// the shoulders (±52,-170). old: the same giant, bald now, with white tufts and a white beard. seated: sitting
// (upper body GT_SEAT lower, big round knees). upper: no legs. blanket: only his head and a big
// blanket wrapped round his shoulders, down to y = -54 (at the window). mood: 'grumpy',
// 'shout' (brows down, mouth open), 'sad' (brows up, small frown), 'kind' (soft smile), 'beam'
// (eyes closed, big smile), 'wow' (eyes wide, mouth "o").
// =============================================================================================
export const GT_HEAD = [0, -214];
export const GT_SEAT = 44;
export const GT_ARMS = {
  down: [
    [[-52, -170, 24], [-64, -138, 22], [-68, -106, 21]],
    [[52, -170, 24], [64, -138, 22], [68, -106, 21]],
  ],
};
const BEARD = [
  { c: PAL.terracotta, o: 0.8 },
  { c: PAL.ochre, o: 0.55 },
];
const WHITE = [{ c: PAL.grey, o: 0.18 }];
// head pieces (centre of the face at 0,0)
const gtHairline = 'M-31 -8C-24 -30 24 -30 31 -8';
const gtCheeks = 'M31 -8C28 4 24 10 18 12C10 8 -10 8 -18 12C-24 10 -28 4 -31 -8';
const gtSkin = `M-31 -8C-24 -30 24 -30 31 -8${gtCheeks.slice(6)}Z`;
const gtBeardOut = 'M-31 -8C-35 2 -36 14 -34 24C-32 40 -18 54 0 64C18 54 32 40 34 24C36 14 35 2 31 -8';
const gtBeard = `${gtBeardOut}${gtCheeks.slice(6)}Z`;
const gtHair = 'M-31 -8C-42 -4 -52 -16 -45 -26C-54 -36 -44 -50 -33 -45C-32 -60 -13 -63 -6 -54C0 -67 22 -65 24 -52C36 -59 51 -47 43 -36C53 -28 49 -12 38 -12C40 -8 36 -6 31 -8C24 -30 -24 -30 -31 -8Z';
const gtCurls = 'M-40 -28q6 -2 8 4M-24 -50q6 0 6 6M6 -54q4 4 2 9M32 -42q-6 0 -7 6M-44 -16q4 -1 6 3M38 -24q-4 0 -6 4';
const gtBeardCurls = 'M-24 18q4 6 2 12M-14 30q3 6 0 12M14 30q-3 6 0 12M24 18q-4 6 -2 12M-4 44q4 5 0 10M6 46q-2 4 0 7';
const gtTache = 'M0 13C-6 9 -15 9 -21 14C-24 17 -25 21 -22 21C-17 17 -10 17 -4 19C-2 19 0 17 0 15C0 17 2 19 4 19C10 17 17 17 22 21C25 21 24 17 21 14C15 9 6 9 0 13Z';
export function giantHead({ mood = 'grumpy', old = false } = {}) {
  const hairW = old ? WHITE : BEARD;
  const browGrump = 'M-24 -19C-18 -23 -9 -21 -2 -12C-9 -12 -18 -13 -24 -14Z';
  const browKind = 'M-22 -14C-18 -22 -9 -22 -4 -16C-10 -16 -16 -15 -22 -14Z';
  const browSad = 'M-22 -12C-16 -13 -9 -17 -4 -22C-6 -16 -13 -11 -22 -9Z';
  const browL = mood === 'grumpy' || mood === 'shout' ? browGrump : mood === 'sad' ? browSad : browKind;
  const brows = browL + transformPath(browL, 'scale(-1 1)');
  const nose = oval(0, 3, 8, 7);
  // when he is old, his mop of hair has thinned to two white tufts and a few wisps on a bald dome
  const dome = 'M-31 -8C-34 -40 -16 -52 0 -52C16 -52 34 -40 31 -8';
  const oldSkin = `${dome}${gtCheeks.slice(6)}Z`;
  const oldTufts = 'M-31 -8C-42 -4 -50 -14 -45 -24C-51 -34 -42 -44 -33 -38C-31 -32 -31 -18 -31 -8ZM31 -8C42 -4 50 -14 45 -24C51 -34 42 -44 33 -38C31 -32 31 -18 31 -8Z';
  const wisps = 'M-6 -52C-10 -60 -4 -66 2 -62M2 -52C4 -60 10 -62 12 -58';
  const out = {
    lines: old ? [dome, oldTufts, gtBeardOut, nose] : [gtHair, gtBeardOut, nose],
    fine: old ? [wisps, gtBeardCurls, gtTache, brows, 'M-12 -38q6 -3 10 0'] : [gtCurls, gtBeardCurls, gtTache, brows, gtHairline],
    washes: [
      { c: PAL.rose, o: 0.38, d: old ? oldSkin : gtSkin },
      ...hairW.map((w) => ({ ...w, d: (old ? oldTufts : gtHair) + gtBeard })),
      ...hairW.map((w) => ({ ...w, d: brows + gtTache })),
      { c: PAL.rose, o: 0.95, d: nose },
      { c: PAL.red, o: 0.3, d: nose },
      { c: PAL.rose, o: 0.7, d: dot(-19, 2, 4.5) + dot(19, 2, 4.5) },
    ],
    whites: old ? [gtTache] : [],
    fills: [],
    glints: [dot(-3, 0, 1.5)],
    once: [],
  };
  if (old) out.fine.push('M-26 -2q3 2 6 1M26 -2q-3 2 -6 1');
  const eyes = (dy = 0) => {
    out.fills.push(dot(-11, -4 + dy, 3.3), dot(11, -4 + dy, 3.3));
    out.glints.push(dot(-12.2, -5.2 + dy, 1.1), dot(9.8, -5.2 + dy, 1.1));
  };
  if (mood === 'beam') {
    out.fine.push('M-15 -4q4 -4 8 0M7 -4q4 -4 8 0');
    const m = 'M-9 22C-8 30 8 30 9 22C4 24 -4 24 -9 22Z';
    out.fine.push(m);
    out.washes.push({ c: PAL.red, o: 0.8, d: m });
  } else if (mood === 'shout') {
    eyes();
    const m = oval(0, 27, 7, 6.5);
    out.fine.push(m);
    out.washes.push({ c: PAL.red, o: 0.85, d: m });
  } else if (mood === 'wow') {
    out.whites.push(dot(-11, -5, 5), dot(11, -5, 5));
    out.fine.push(dot(-11, -5, 5), dot(11, -5, 5));
    out.fills.push(dot(-11, -4, 2.4), dot(11, -4, 2.4));
    const m = oval(0, 26, 4, 4.5);
    out.fine.push(m);
    out.washes.push({ c: PAL.red, o: 0.8, d: m });
  } else if (mood === 'sad') {
    eyes(1);
    out.fine.push('M-6 28q6 -5 12 0');
  } else if (mood === 'kind') {
    eyes();
    const m = 'M-8 23C-6 30 6 30 8 23C4 25 -4 25 -8 23Z';
    out.fine.push(m);
    out.washes.push({ c: PAL.red, o: 0.75, d: m });
  } else {
    eyes();
    out.fine.push('M-7 27q7 -4 14 0');
  }
  return out;
}
export function giant({ mood = 'grumpy', old = false, tilt = 0, arms = GT_ARMS.down, seated = false, upper = false, blanket = false } = {}) {
  const headT = `translate(${GT_HEAD[0]} ${GT_HEAD[1]}) rotate(${tilt}) scale(1.12)`;
  // the tunic stops where the beard begins, so the beard keeps its own colour
  const beardBottom = transformPath('M34 24C32 40 18 54 0 64C-18 54 -32 40 -34 24', headT);
  const [, rx, ry] = beardBottom.split(' ');
  const [lx, ly] = beardBottom.split(' ').slice(-2);
  const sides =
    `M${lx} ${ly}C-44 -184 -58 -172 -60 -150C-64 -120 -66 -86 -64 -54` +
    'C-30 -48 30 -48 64 -54C66 -86 64 -120 60 -150' +
    `C58 -172 44 -184 ${rx} ${ry}`;
  const tunicFill = `${sides}${beardBottom.slice(beardBottom.indexOf('C'))}Z`;
  const belt = 'M-62 -112C-30 -104 30 -104 62 -112L62 -98C30 -90 -30 -90 -62 -98Z';
  const buckle = 'M-8 -109L8 -109L8 -93L-8 -93Z';
  if (blanket) {
    // wrapped up to the beard in a big red blanket with ochre stripes, his two hands holding it shut
    const wrap =
      `M${lx} ${ly}C-56 -196 -80 -178 -82 -146C-84 -116 -82 -86 -80 -54` +
      'C-30 -48 30 -48 80 -54C82 -86 84 -116 82 -146' +
      `C80 -178 56 -196 ${rx} ${ry}`;
    const wrapFill = `${wrap}${beardBottom.slice(beardBottom.indexOf('C'))}Z`;
    const stripes = 'M-80 -96C-60 -92 -36 -92 -14 -96M-81 -84C-60 -80 -36 -80 -14 -84M14 -100C36 -96 60 -96 80 -100M14 -88C36 -84 60 -84 80 -88';
    const stripeFill = 'M-80 -96C-60 -92 -36 -92 -14 -96L-14 -84C-36 -80 -60 -80 -81 -84ZM14 -100C36 -96 60 -96 80 -100L80 -88C60 -84 36 -84 14 -88Z';
    const hands = dot(-12, -120, 13) + dot(13, -118, 13);
    return merge(
      {
        lines: [wrap],
        fine: [stripes, 'M-2 -140C2 -116 -2 -84 2 -56', 'M-60 -170q-6 20 -4 40M58 -166q8 24 4 44', hands],
        washes: [
          { c: PAL.red, o: 0.72, rule: 'evenodd', d: wrapFill + hands },
          { c: PAL.terracotta, o: 0.25, rule: 'evenodd', d: wrapFill + hands },
          { c: PAL.ochre, o: 0.9, d: stripeFill },
          { c: PAL.rose, o: 0.75, d: hands },
        ],
      },
      place(giantHead({ mood, old }), headT),
    );
  }
  const upperParts = merge(
    {
      lines: [sides, belt],
      fine: [buckle, 'M-40 -80q2 10 0 20M36 -86q-2 12 0 26M-44 -140q4 8 2 16'],
      washes: [
        { c: PAL.sky, o: 0.7, d: tunicFill },
        { c: PAL.slate, o: 0.22, d: tunicFill },
        { c: PAL.ochre, o: 0.9, d: belt },
        { c: PAL.terracotta, o: 0.35, d: belt },
      ],
      whites: [buckle],
    },
    ...arms.map((a) => arm(a, PAL.sky, 0.7, 13)),
    place(giantHead({ mood, old }), headT),
  );
  const TR = [{ c: PAL.grey, o: 0.6 }, { c: PAL.slate, o: 0.3 }];
  const BOOT = [{ c: PAL.terracotta, o: 0.8 }, { c: PAL.grey, o: 0.45 }];
  let lower;
  if (seated) {
    const knees = oval(-32, -24, 29, 14) + oval(32, -24, 29, 14);
    const shins = 'M-50 -14L-48 -6L-14 -6L-14 -14ZM50 -14L48 -6L14 -6L14 -14Z';
    const boots = 'M-50 -8C-52 -4 -58 -2 -62 0C-66 4 -62 8 -52 8L-10 8L-12 -8ZM50 -8C52 -4 58 -2 62 0C66 4 62 8 52 8L10 8L12 -8Z';
    lower = {
      lines: [boots, knees],
      washes: [...TR.map((w) => ({ ...w, d: knees + shins })), ...BOOT.map((w) => ({ ...w, d: boots }))],
    };
  } else {
    const trousers = 'M-56 -54C-56 -40 -54 -26 -52 -14L-10 -14L-6 -48L6 -48L10 -14L52 -14C54 -26 56 -40 56 -54';
    const boots = 'M-52 -14C-54 -6 -58 -2 -64 0C-68 4 -64 8 -54 8L-8 8L-10 -14ZM52 -14C54 -6 58 -2 64 0C68 4 64 8 54 8L8 8L10 -14Z';
    lower = {
      lines: [trousers, boots],
      washes: [...TR.map((w) => ({ ...w, d: Z(trousers) })), ...BOOT.map((w) => ({ ...w, d: boots }))],
    };
  }
  return merge(upper ? {} : lower, seated ? place(upperParts, `translate(0 ${GT_SEAT})`) : upperParts);
}

// =============================================================================================
// THE CHILDREN (feet at 0,0), about 92 tall: a big round head (radius 13) at CH_HEAD, arms from
// the shoulders (±10,-52), legs from the hips (±7,-20) ending in shoes. kind: 'girl' (ochre hair
// in bunches with red bows, a red dress), 'boy' (short terracotta hair, a green shirt, slate
// shorts), 'bob' (dark slate bob, an ochre dress), 'tiny' (the tiny little boy: golden curls, a
// long white smock, bare feet; draw him smaller with scale(0.75)).
// =============================================================================================
export const CH_HEAD = [0, -70];
export const CH_ARMS = {
  down: [
    [[-10, -52, 6.5], [-14, -42, 6], [-16, -32, 6]],
    [[10, -52, 6.5], [14, -42, 6], [16, -32, 6]],
  ],
  up: [
    [[-10, -52, 6.5], [-18, -62, 6], [-22, -76, 6]],
    [[10, -52, 6.5], [18, -62, 6], [22, -76, 6]],
  ],
};
export const CH_LEGS = {
  stand: [
    [[-7, -20, 6], [-7, -4, 5.5]],
    [[7, -20, 6], [7, -4, 5.5]],
  ],
  // running to the right: one leg kicked back, the other reaching forward
  run: [
    [[-6, -20, 6], [-14, -12, 5.5], [-24, -10, 5.5]],
    [[6, -20, 6], [14, -12, 5.5], [14, -2, 5.5]],
  ],
  // sitting on a branch at y = -16, legs dangling
  sit: [
    [[-7, -20, 6], [-9, -12, 5.5], [-9, 0, 5.5]],
    [[7, -20, 6], [10, -12, 5.5], [12, -2, 5.5]],
  ],
};
const faceLine = 'M-12.6 -2C-13 8 -6 14 0 14C6 14 13 8 12.6 -2';
const faceFill = `${faceLine}C11 -8 6 -10 0 -8C-5 -10 -10 -8 -12.6 -2Z`;
const HAIR = {
  girl: {
    d: 'M-13 -1C-15 -13 -8 -19 0 -19C8 -19 15 -13 13 -1C11 -8 6 -10 0 -8C-5 -10 -10 -8 -13 -1Z',
    extra: ['M-12 -6C-21 -11 -27 -2 -24 6C-22 11 -16 9 -13 2Z', 'M12 -6C21 -11 27 -2 24 6C22 11 16 9 13 2Z'],
    c: [{ c: PAL.ochre, o: 0.9 }],
    bows: true,
  },
  boy: {
    d: 'M-13 -1C-15 -13 -8 -19 0 -19C8 -19 15 -13 13 -1C12 -6 8 -9 4 -8L1 -12L-2 -8C-7 -9 -11 -6 -13 -1Z',
    extra: ['M-4 -19l-2 -5M1 -19l1 -6M6 -18l3 -4'],
    c: [{ c: PAL.terracotta, o: 0.85 }],
  },
  bob: {
    d: 'M-14 6C-17 -10 -10 -19 0 -19C10 -19 17 -10 14 6C12 6 11 0 11 -6C6 -9 -6 -9 -11 -6C-11 0 -12 6 -14 6Z',
    extra: [],
    c: [{ c: PAL.slate, o: 0.8 }, { c: PAL.terracotta, o: 0.25 }],
  },
  tiny: {
    d: bumpy(0, -10, 14.5, 10, 9, 1.3, 200).replace(/Z$/, ''),
    extra: [],
    c: [{ c: PAL.ochre, o: 0.95 }],
  },
};
export function childHead({ kind = 'girl', mood = 'happy' } = {}) {
  const h = HAIR[kind];
  const hair = kind === 'tiny' ? `${h.d}Z` : h.d;
  const m = faceMarks({ mood, ex: 4.5, ey: 0, my: 7, r: 1.7, w: 4 });
  const fill = kind === 'tiny' ? oval(0, 1, 12.6, 13) : faceFill;
  const out = {
    lines: kind === 'tiny' ? [faceLine, hair] : [faceLine, hair, ...h.extra.filter((d) => d.endsWith('Z'))],
    fine: [...h.extra.filter((d) => !d.endsWith('Z')), 'M0.5 2c1.6 1.2 1.6 2.4 -0.5 2.8', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: fill },
      ...h.c.map((w) => ({ ...w, d: hair + h.extra.filter((d) => d.endsWith('Z')).join('') })),
      { c: PAL.rose, o: 0.7, d: dot(-7.5, 5, 2.4) + dot(7.5, 5, 2.4) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
  if (h.bows) {
    const bows = dot(-13, -5, 2.6) + dot(13, -5, 2.6);
    out.fine.push(bows);
    out.washes.push({ c: PAL.red, o: 0.9, d: bows });
  }
  return out;
}
export function child({ kind = 'girl', mood = 'happy', tilt = 0, arms = CH_ARMS.down, legs = CH_LEGS.stand } = {}) {
  const lines = [];
  const fine = [];
  const washes = [];
  const whites = [];
  let sleeve;
  let legC = [{ c: PAL.rose, o: 0.4 }];
  if (kind === 'boy') {
    const shirt = 'M-7 -58C-13 -56 -15 -50 -15 -44L-15 -28L15 -28L15 -44C15 -50 13 -56 7 -58Z';
    const shorts = 'M-15 -29L-16 -18L-2 -18L0 -24L2 -18L16 -18L15 -29Z';
    lines.push(shirt, shorts);
    fine.push('M0 -56L0 -30', dot(-3, -48, 1) + dot(-3, -40, 1));
    washes.push({ c: PAL.green, o: 0.8, d: shirt }, { c: PAL.slate, o: 0.7, d: shorts });
    sleeve = [PAL.green, 0.8];
  } else if (kind === 'tiny') {
    const smock = 'M-7 -58C-13 -56 -15 -50 -15 -44C-17 -34 -18 -24 -19 -14C-8 -11 8 -11 19 -14C18 -24 17 -34 15 -44C15 -50 13 -56 7 -58Z';
    lines.push(smock);
    fine.push('M-6 -57q6 4 12 0', 'M-6 -30q1 8 0 14M7 -34q1 10 0 18');
    washes.push({ c: PAL.ochre, o: 0.12, d: smock });
    whites.push(smock);
    sleeve = [PAL.ochre, 0.12];
  } else {
    const dress = 'M-7 -58C-13 -56 -15 -50 -15 -44C-17 -34 -19 -26 -21 -16C-8 -13 8 -13 21 -16C19 -26 17 -34 15 -44C15 -50 13 -56 7 -58Z';
    const collar = 'M-8 -58C-6 -51 -1 -51 0 -55C1 -51 6 -51 8 -58C4 -59 -4 -59 -8 -58Z';
    const c = kind === 'bob' ? PAL.ochre : PAL.red;
    lines.push(dress);
    fine.push(collar);
    whites.push(collar);
    washes.push({ c, o: 0.72, d: dress });
    sleeve = [c, 0.72];
  }
  // legs and shoes (the tiny boy is barefoot)
  const legParts = legs.map((pts) => {
    const d = limb(pts);
    const n = pts.length;
    const [x, y] = pts[n - 1];
    const [px, py] = pts[n - 2];
    const dir = x - px > 3 ? 1 : x - px < -3 ? -1 : pts[0][0] < 0 ? -1 : 1;
    const run = Math.abs(y - py) < 4;
    const s = run ? oval(x + dir * 3, y, 5, 4.5) : oval(x + dir * 2.5, y + 2, 6.5, 3.8);
    const foot = kind === 'tiny' ? [{ c: PAL.rose, o: 0.6, d: s }] : [{ c: PAL.slate, o: 0.85, d: s }];
    return { lines: [d, s], washes: [...legC.map((w) => ({ ...w, d: Z(d) })), ...foot] };
  });
  const armParts = arms.map((a) => arm(a, sleeve[0], sleeve[1], 3.8));
  const head = place(childHead({ kind, mood }), `translate(${CH_HEAD[0]} ${CH_HEAD[1]}) rotate(${tilt})`);
  return merge(...legParts, { lines, fine, washes, whites }, ...armParts, head);
}

// =============================================================================================
// THE PEACH TREE (foot of the trunk at 0,0), about 220 tall and 220 wide: a stout twisting trunk
// splitting into five branches. bloom: 'pink' (clumps of pink and white blossom), 'bare' (bare
// branches with snow along their tops), 'white' (white blossom, golden branches and silver
// peaches), 'none' (bare, no snow). clumps: [x, y, rx, ry] of the blossom clumps, to leave room
// for children in the branches. TREE_SEATS: points on the top of the branches where a child can sit.
// =============================================================================================
export const TREE_SEATS = { left: [-60, -134], right: [54, -128] };
const trunk = 'M-18 0C-12 -30 -16 -60 -10 -88C-18 -104 -40 -116 -60 -128C-74 -136 -88 -140 -100 -146C-96 -150 -86 -148 -76 -144C-58 -136 -40 -126 -24 -114C-20 -126 -14 -140 -10 -150C-16 -168 -24 -184 -30 -198C-26 -200 -20 -192 -14 -180C-8 -168 -4 -160 -2 -154C2 -168 8 -186 14 -200C18 -200 16 -186 10 -168C8 -158 6 -150 6 -140C16 -126 34 -118 54 -126C70 -132 84 -140 96 -150C100 -146 92 -138 80 -130C60 -118 40 -108 14 -104C12 -96 12 -90 12 -84C16 -56 14 -26 20 0';
const twigs = 'M-60 -128C-64 -140 -62 -150 -56 -158M-24 -114C-34 -128 -44 -134 -54 -138M44 -116C50 -128 50 -140 46 -150M70 -134C76 -146 84 -152 92 -154M-30 -198l-8 -6M14 -200l6 -8';
const roots = 'M-18 0C-26 2 -32 4 -38 3M20 0C28 2 34 4 40 3';
const bark = 'M-4 -20q2 12 -1 24M4 -60q-2 10 1 22';
const snowTops = [
  'M-102 -146C-96 -154 -84 -156 -74 -150C-58 -142 -40 -132 -26 -120C-22 -124 -30 -132 -40 -138C-56 -148 -72 -158 -88 -160C-96 -160 -102 -154 -102 -146Z',
  'M98 -150C100 -158 92 -162 82 -158C70 -152 58 -144 50 -140C36 -134 22 -134 10 -140C12 -134 22 -128 36 -127C50 -127 62 -134 74 -142C84 -148 92 -150 98 -150Z',
  'M-32 -198C-34 -206 -26 -206 -22 -198C-18 -190 -14 -180 -11 -170C-16 -176 -22 -186 -32 -198ZM12 -202C14 -208 20 -206 18 -198C16 -188 12 -176 9 -166C8 -176 9 -190 12 -202Z',
  'M-42 -1C-38 -8 -28 -10 -18 -8L20 -8C30 -10 40 -8 44 -1C30 2 -30 2 -42 -1Z',
];
const CLUMPS = [
  [-84, -158, 34, 26],
  [-44, -180, 36, 30],
  [0, -206, 38, 30],
  [46, -180, 36, 30],
  [88, -158, 34, 26],
  [-26, -140, 24, 18],
  [28, -146, 26, 18],
];
/** A five-petalled flower (centre 0,0) of radius r, as an outline. */
export function blossom(r) {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    const [x, y] = [Math.cos(a) * r, Math.sin(a) * r];
    const [l, rr] = [a - 0.5, a + 0.5];
    d += `M0 0C${f(Math.cos(l) * r * 1.1)} ${f(Math.sin(l) * r * 1.1)} ${f(x + Math.cos(l) * r * 0.2)} ${f(y + Math.sin(l) * r * 0.2)} ${f(x)} ${f(y)}C${f(x + Math.cos(rr) * r * 0.2)} ${f(y + Math.sin(rr) * r * 0.2)} ${f(Math.cos(rr) * r * 1.1)} ${f(Math.sin(rr) * r * 1.1)} 0 0Z`;
  }
  return d;
}
export function peachTree({ bloom = 'pink', skip = [], clumps: CL = CLUMPS } = {}) {
  const lines = [trunk];
  const fine = [twigs, roots, bark];
  const washes = [];
  const whites = [];
  const glints = [];
  const golden = bloom === 'white';
  // golden branches for the last picture; the Frost paints the bare trees silver
  const bark1 = golden ? { c: PAL.ochre, o: 0.95 } : bloom === 'bare' ? { c: PAL.grey, o: 0.75 } : { c: PAL.terracotta, o: 0.7 };
  const bark2 = golden ? { c: PAL.ochre, o: 0.5 } : bloom === 'bare' ? { c: PAL.sky, o: 0.45 } : { c: PAL.grey, o: 0.45 };
  washes.push({ ...bark1, d: Z(trunk) }, { ...bark2, d: Z(trunk) });
  if (bloom === 'bare') {
    whites.push(...snowTops);
    fine.push(...snowTops);
  }
  if (bloom === 'pink' || bloom === 'white') {
    const clumps = CL.filter((_, i) => !skip.includes(i)).map(([x, y, rx, ry], i) => bumpy(x, y, rx, ry, 8, 1.22, i * 17));
    fine.push(...clumps);
    if (bloom === 'pink') washes.push({ c: PAL.rose, o: 0.62, d: clumps.join('') });
    else washes.push({ c: PAL.sky, o: 0.12, d: clumps.join('') });
    // little flowers dotted over the clumps
    const spots = [];
    CL.forEach(([x, y, rx, ry], i) => {
      if (skip.includes(i)) return;
      spots.push([x - rx * 0.45, y - ry * 0.2], [x + rx * 0.4, y + ry * 0.1], [x, y - ry * 0.55], [x - rx * 0.05, y + ry * 0.45]);
    });
    const flowers = spots.map(([x, y], i) => transformPath(blossom(4.6), `translate(${f(x)} ${f(y)}) rotate(${i * 23})`));
    fine.push(...flowers.slice(0, 22));
    if (bloom === 'pink') whites.push(...flowers.filter((_, i) => i % 2 === 0));
    else whites.push(...flowers);
    if (bloom === 'pink') washes.push({ c: PAL.red, o: 0.3, d: spots.map(([x, y]) => dot(x, y, 1.6)).join('') });
    else washes.push({ c: PAL.ochre, o: 0.9, d: spots.map(([x, y]) => dot(x, y, 1.6)).join('') });
    if (golden) {
      // silver peaches hanging under the clumps
      const fruit = [[-70, -140], [-30, -156], [12, -184], [56, -158], [96, -142], [-50, -190]].map(([x, y]) => oval(x, y, 6, 6.5));
      lines.push(...fruit);
      washes.push({ c: PAL.grey, o: 0.45, d: fruit.join('') }, { c: PAL.sky, o: 0.3, d: fruit.join('') });
      glints.push(...[[-70, -140], [-30, -156], [12, -184], [56, -158], [96, -142], [-50, -190]].map(([x, y]) => dot(x - 2.5, y - 2.5, 1.6)));
    }
  }
  return { lines, fine, washes, whites, glints };
}

// =============================================================================================
// THE HIGH WALL: grey stones from x0 to x1, from the ground (y = 0) up to y = -h, with a row of
// coping stones on top. The noticeboard (centre 0,0): a wooden board about 90 x 60 with two nails
// and three rows of scribbled "words".
// =============================================================================================
export function wall(x0, x1, h, { seed = 1 } = {}) {
  const top = -h;
  const outline = `M${x0} 0L${x0} ${top}L${x1} ${top}L${x1} 0`;
  const cope = `M${x0 - 4} ${top}L${x1 + 4} ${top}L${x1 + 4} ${top + 10}L${x0 - 4} ${top + 10}Z`;
  let courses = '';
  let joints = '';
  let row = 0;
  for (let y = top + 10 + 24; y < -4; y += 24, row++) {
    courses += `M${x0} ${y}L${x1} ${y}`;
  }
  row = 0;
  for (let y = top + 10; y < -4; y += 24, row++) {
    const off = (row % 2) * 24 + ((seed * 7) % 13);
    for (let x = x0 + off + 10; x < x1 - 8; x += 48) joints += `M${x} ${y}L${x} ${Math.min(y + 24, 0)}`;
  }
  return {
    lines: [outline, cope],
    fine: [courses, joints],
    washes: [
      { c: PAL.grey, o: 0.7, d: `${outline}Z` },
      { c: PAL.slate, o: 0.25, d: `${outline}Z` },
      { c: PAL.slate, o: 0.45, d: cope },
    ],
  };
}
export function noticeboard() {
  const board = 'M-46 -30L46 -32L48 30L-46 32Z';
  const words = 'M-34 -16q4 -5 8 0t8 0t8 0M-6 -16l0 0M4 -16q4 -5 8 0t8 0t8 0M-34 0q4 -5 8 0t8 0t8 0t8 0t8 0t8 0t8 0M-34 16q4 -5 8 0t8 0t8 0M2 16q4 -5 8 0t8 0';
  return {
    lines: [board],
    fine: [words, dot(-40, -25, 1.6) + dot(41, -26, 1.6)],
    washes: [{ c: PAL.ochre, o: 0.75, d: board }, { c: PAL.terracotta, o: 0.3, d: board }],
  };
}

// =============================================================================================
// THE NORTH WIND (centre of his face at 0,0): a round cloudy face with puffed cheeks, wrapped in a
// grey fur hood, blowing to the right (his breath is drawn in each picture), about 130 wide.
// =============================================================================================
export function northWind() {
  const hood = bumpy(0, 0, 58, 50, 13, 1.18, 0);
  const face = 'M-30 -14C-34 -36 -14 -42 4 -40C26 -38 38 -22 36 -4C40 10 34 30 10 32C-12 34 -30 22 -32 6C-34 0 -32 -8 -30 -14Z';
  const cheeks = oval(26, 8, 12, 11);
  const lips = 'M40 4C46 0 50 6 46 10C50 14 44 18 40 14';
  const brows = 'M-14 -20q8 -6 14 0M10 -22q8 -6 14 0';
  const eyes = 'M-12 -10q5 3 10 0M12 -12q5 3 10 0';
  return {
    lines: [hood, face],
    fine: [cheeks, lips, brows, eyes, 'M-40 -30q6 -4 10 2M-48 6q6 -2 8 4M-36 34q6 0 8 -6M30 -40q4 4 2 8'],
    washes: [
      { c: PAL.grey, o: 0.75, rule: 'evenodd', d: hood + face },
      { c: PAL.slate, o: 0.3, rule: 'evenodd', d: hood + face },
      { c: PAL.sky, o: 0.45, d: face },
      { c: PAL.rose, o: 0.7, d: cheeks },
    ],
  };
}

// =============================================================================================
// Small things: a bird (centre 0,0, facing right, about 22 long; flying: wings up), a star flower
// (centre 0,0), a snowflake.
// =============================================================================================
export function bird({ c = PAL.sky, flying = false, sing = false } = {}) {
  const body = 'M-11 2C-10 -6 -2 -9 4 -8C9 -10 13 -7 13 -3C13 4 6 8 -2 8C-8 8 -12 6 -16 3C-14 3 -12 3 -11 2Z';
  const beak = sing ? 'M13 -5L19 -8L14 -3L19 -1L13 -2Z' : 'M13 -5L19 -3L13 -1Z';
  const wing = flying ? 'M-2 -4C-6 -16 -14 -20 -20 -20C-14 -12 -8 -6 -2 -2Z' : 'M-6 0C-2 -4 4 -3 6 1C2 4 -4 4 -6 0Z';
  return {
    lines: [body],
    fine: [beak, wing, flying ? '' : 'M-1 8l-1 4M3 8l0 4'].filter(Boolean),
    washes: [{ c, o: 0.85, d: body + (flying ? wing : '') }, { c: PAL.ochre, o: 0.95, d: beak }, { c: PAL.rose, o: 0.5, d: 'M2 2C6 6 10 4 12 0C8 2 4 2 2 2Z' }],
    fills: [dot(8, -4, 1.3)],
  };
}
export function starFlower(r = 6, c = PAL.paper) {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    const b = a + Math.PI / 5;
    d += `${i ? 'L' : 'M'}${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}L${f(Math.cos(b) * r * 0.42)} ${f(Math.sin(b) * r * 0.42)}`;
  }
  d += 'Z';
  const out = { fine: [d], washes: [{ c: PAL.ochre, o: 0.9, d: dot(0, 0, r * 0.25) }] };
  if (c === PAL.paper) out.whites = [d];
  else out.washes.unshift({ c, o: 0.8, d });
  return out;
}
export function snowflake(r = 4) {
  return { fine: [`M${-r} 0L${r} 0M${f(-r / 2)} ${f(-r * 0.87)}L${f(r / 2)} ${f(r * 0.87)}M${f(-r / 2)} ${f(r * 0.87)}L${f(r / 2)} ${f(-r * 0.87)}`] };
}
