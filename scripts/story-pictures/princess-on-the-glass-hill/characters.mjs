import { PAL, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { sparkle } from '../hans-in-luck/characters.mjs';

// The Princess on the Glass Hill: Espen (the Ash-Lad), his eldest brother, the Princess, the horse
// (copper, silver or gold, with its armour on its back or a knight in that armour riding it), the
// glass hill, the little barn and the golden apples, shared by the ten pictures. Each is drawn once
// here and placed in each picture with a transform (place); flip with scale(-1 1). The build only
// draws files named <n>.mjs, so this file is not a picture. Standing characters have their feet at
// y = 0; the horse has its hooves at y = 0 and faces right.

export { at, compose, dot, f, limb, merge, oval, place, sparkle };

const Z = (d) => `${d}Z`;

/** Golden sparkles at [x, y, size] points: ink outline and an ochre wash. */
export function sparkles(list, c = PAL.ochre) {
  const d = list.map(([x, y, s]) => sparkle(x, y, s)).join('');
  return { fine: [d], washes: [{ c, o: 0.95, d }] };
}

/** Shake marks: little bracket-shaped strokes beside a shaking thing, centred on (x, y), side ±1. */
export function shake(x, y, side = 1, h = 30) {
  const s = side;
  return `M${f(x)} ${f(y - h / 2)}q${f(6 * s)} ${f(h / 2)} 0 ${f(h)}M${f(x + 9 * s)} ${f(y - h * 0.38)}q${f(6 * s)} ${f(h * 0.38)} 0 ${f(h * 0.76)}M${f(x + 18 * s)} ${f(y - h * 0.24)}q${f(5 * s)} ${f(h * 0.24)} 0 ${f(h * 0.48)}`;
}

/** Speed lines behind something moving: n short strokes ending near (x, y), along angle a (deg). */
export function speed(x, y, a, n = 3, len = 22, gap = 9) {
  const r = (a * Math.PI) / 180;
  const [dx, dy] = [Math.cos(r), Math.sin(r)];
  const [nx, ny] = [-dy, dx];
  let d = '';
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap;
    const l = len * (i % 2 ? 0.7 : 1);
    const sx = x + nx * o;
    const sy = y + ny * o;
    d += `M${f(sx)} ${f(sy)}l${f(-dx * l)} ${f(-dy * l)}`;
  }
  return d;
}

// =============================================================================================
// A GOLDEN APPLE (centre 0,0, radius r): round, with a little stem, a green leaf and a shine.
// =============================================================================================
export function apple(r = 6) {
  const body = `M0 ${f(-r * 0.7)}C${f(r * 0.6)} ${f(-r * 1.15)} ${f(r * 1.1)} ${f(-r * 0.6)} ${f(r)} ${f(0)}C${f(r * 0.95)} ${f(r * 0.7)} ${f(r * 0.5)} ${f(r)} 0 ${f(r * 0.9)}C${f(-r * 0.5)} ${f(r)} ${f(-r * 0.95)} ${f(r * 0.7)} ${f(-r)} 0C${f(-r * 1.1)} ${f(-r * 0.6)} ${f(-r * 0.6)} ${f(-r * 1.15)} 0 ${f(-r * 0.7)}Z`;
  const stem = `M0 ${f(-r * 0.7)}l${f(r * 0.15)} ${f(-r * 0.5)}`;
  const leaf = `M${f(r * 0.12)} ${f(-r * 1.0)}C${f(r * 0.5)} ${f(-r * 1.5)} ${f(r * 1.0)} ${f(-r * 1.4)} ${f(r * 1.1)} ${f(-r * 1.2)}C${f(r * 0.8)} ${f(-r * 0.9)} ${f(r * 0.4)} ${f(-r * 0.9)} ${f(r * 0.12)} ${f(-r * 1.0)}Z`;
  return {
    lines: [body],
    fine: [stem, leaf],
    washes: [
      { c: PAL.ochre, o: 1, d: body },
      { c: PAL.terracotta, o: 0.12, d: `M${f(r * 0.2)} ${f(r * 0.9)}C${f(r * 0.8)} ${f(r * 0.6)} ${f(r)} ${f(0)} ${f(r * 0.9)} ${f(-r * 0.4)}C${f(r * 0.4)} ${f(r * 0.1)} 0 ${f(r * 0.5)} ${f(r * 0.2)} ${f(r * 0.9)}Z` },
      { c: PAL.green, o: 0.9, d: leaf },
    ],
    glints: [oval(-r * 0.4, -r * 0.3, r * 0.22, r * 0.32)],
  };
}

// =============================================================================================
// FACES: eyes at (±ex, ey), mouth at my. mood: 'happy' (open eyes, smile), 'laugh' (eyes squeezed
// shut, mouth open), 'wow' (eyes wide, little "o" mouth, eyebrows up), 'scared' (eyes wide, big
// open mouth, eyebrows up), 'brave' (eyes open, a tight little smile, eyebrows set), 'gentle' (eyes
// shut in a smile). look: [dx, dy] moves the pupils.
// =============================================================================================
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 5, look = [0, 0] }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const [lx, ly] = look;
  const shut = `M${-ex - 3} ${ey}q3 -3.4 6 0M${ex - 3} ${ey}q3 -3.4 6 0`;
  if (mood === 'laugh' || mood === 'gentle') {
    fine.push(shut);
    if (mood === 'laugh') {
      const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 9} ${w} ${my + 9} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
      fine.push(mouth);
      washes.push({ c: PAL.red, o: 0.75, d: mouth });
    } else fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
    return { fine, fills, glints, washes, whites };
  }
  const big = mood === 'wow' || mood === 'scared';
  const rr = big ? r + 0.4 : r;
  if (big) {
    // round eye whites with the pupils inside
    const wr = r + 2;
    fine.push(dot(-ex, ey, wr), dot(ex, ey, wr));
    whites.push(dot(-ex, ey, wr) + dot(ex, ey, wr));
  }
  fills.push(dot(-ex + lx, ey + ly, rr), dot(ex + lx, ey + ly, rr));
  glints.push(dot(-ex + lx - 0.5, ey + ly - 0.6, 0.55), dot(ex + lx - 0.5, ey + ly - 0.6, 0.55));
  if (mood === 'wow') {
    fills.push(oval(0, my + 1.5, 2.2, 2.8));
    fine.push(`M${-ex - 3} ${ey - 6.5}q3 -2.5 6 0M${ex - 3} ${ey - 6.5}q3 -2.5 6 0`);
  } else if (mood === 'scared') {
    const mouth = oval(0, my + 2.5, 4.2, 4.6);
    fine.push(mouth, `M${-ex - 3.5} ${ey - 7.5}l6 -2M${ex + 3.5} ${ey - 7.5}l-6 -2`);
    washes.push({ c: PAL.red, o: 0.8, d: mouth }, { c: PAL.ink, o: 0.3, d: mouth });
  } else if (mood === 'brave') {
    fine.push(`M${-ex - 3} ${ey - 5}l6 1M${ex + 3} ${ey - 5}l-6 1`, `M${-w + 1} ${my + 0.5}q${w - 1} 3 ${2 * w - 2} 0`);
  } else fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  return { fine, fills, glints, washes, whites };
}

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.55, hand = 4.4, handC = PAL.rose) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: Z(d) }, { c: handC, o: handC === PAL.rose ? 0.6 : 0.95, d: h }] };
}

/** The angle (degrees) of the last segment of a limb, for turning a boot along it. */
const endAngle = (pts) => {
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
};

// =============================================================================================
// THE LADS (feet at 0,0, facing us), about 132 tall: ESPEN, the Ash-Lad, with tousled brown hair,
// ash smudges on his cheek and forehead and on his plain grey coat (tied with a bit of rope), slate
// trousers and terracotta boots; and his ELDEST BROTHER, the same build but bigger (place him with a
// larger scale), with black hair and a red tunic. Head at L_HEAD; arms are limb centrelines from the
// shoulders (±12,-90), legs from the hips (±7,-42). armour: Espen's golden armour instead of his coat.
// =============================================================================================
export const L_HEAD = [0, -108];
const lFace = oval(0, 0, 13, 14);
const lHair =
  'M-14 0C-18 -6 -17 -14 -12 -17C-15 -22 -9 -26 -4 -22C-2 -28 6 -28 6 -22C11 -26 17 -21 13 -16C18 -12 17 -4 14 0C12 -6 8 -9 3 -7C0 -10 -4 -10 -6 -7C-9 -9 -12 -6 -14 0Z';
const lHairStrands = 'M-8 -13l3 4M0 -15l1 5M7 -14l-1 5M1 -25q2 -6 7 -8';
const ash = `${oval(-7, -8, 3.2, 1.6)}${oval(8.5, 7, 2.8, 1.7)}`;

function ladHead({ mood = 'happy', look = [0, 0], hair = PAL.terracotta, dark = 0.3, smudges = true } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 1, my: 7, r: 1.9, w: 5, look });
  return {
    lines: [lFace, lHair],
    fine: [lHairStrands, 'M0 2c2 1.5 2 3.4 -0.5 3.6', 'M-13 2q-3 2 -1 5M13 2q3 2 1 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: lFace },
      { c: hair, o: 0.8, d: lHair },
      { c: PAL.ink, o: dark, d: lHair },
      { c: PAL.rose, o: 0.6, d: dot(-8.5, 6, 2.5) + dot(8.5, 6, 2.5) },
      ...(smudges ? [{ c: PAL.slate, o: 0.8, d: ash }] : []),
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

export const L_ARMS = {
  down: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [19, -74, 7], [21, -58, 7]],
  ],
  // our right arm held out, open hand up, offering bread; our left arm down
  offer: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [28, -82, 7], [48, -84, 7]],
  ],
  // both arms flung up (running away in fright)
  up: [
    [[-12, -92, 8], [-26, -104, 7], [-32, -124, 7]],
    [[12, -92, 8], [26, -104, 7], [32, -124, 7]],
  ],
  // both arms out to the sides, a hand on each horse's nose
  pat: [
    [[-12, -90, 8], [-28, -92, 7], [-44, -98, 7]],
    [[12, -90, 8], [28, -92, 7], [44, -98, 7]],
  ],
  // holding on tight to a post on our right
  hold: [
    [[-12, -90, 8], [2, -80, 7], [22, -84, 7]],
    [[12, -90, 8], [20, -76, 7], [24, -66, 7]],
  ],
  // our left arm flung up and back (throwing off the coat), our right arm held out with the apples
  fling: [
    [[-12, -92, 8], [-28, -100, 7], [-38, -116, 7]],
    [[12, -90, 8], [28, -84, 7], [42, -86, 7]],
  ],
};
export const L_LEGS = {
  stand: [
    [[-7, -42, 10.5], [-9, -24, 9.5], [-10, -6, 8.5]],
    [[7, -42, 10.5], [9, -24, 9.5], [10, -6, 8.5]],
  ],
  // running, to our left
  run: [
    [[-7, -42, 10.5], [-22, -30, 9.5], [-30, -16, 8.5]],
    [[7, -42, 10.5], [12, -22, 9.5], [6, -6, 8.5]],
  ],
  // sitting: knees up, feet in front
  sit: [
    [[-7, -42, 10.5], [-18, -50, 9.5], [-22, -30, 8.5]],
    [[7, -42, 10.5], [18, -50, 9.5], [22, -30, 8.5]],
  ],
};
const lCoat = 'M-12 -93C-17 -80 -19 -56 -21 -34C-8 -31 8 -31 21 -34C19 -56 17 -80 12 -93C4 -96 -4 -96 -12 -93Z';
const lCoatSit = 'M-12 -93C-17 -80 -19 -62 -19 -46C-8 -43 8 -43 19 -46C19 -62 17 -80 12 -93C4 -96 -4 -96 -12 -93Z';
const lPlate = 'M-12 -93C-16 -80 -17 -60 -16 -44L16 -44C17 -60 16 -80 12 -93C4 -96 -4 -96 -12 -93Z';
const lBoot = 'M-4.5 -3L-5 5C-1 7 7 7 10 5C11 1 7 -1 4.5 -2Z';

/**
 * A lad. who: 'espen' (grey coat, ash) or 'brother' (red tunic, black hair). armour: Espen's shining
 * golden armour instead of the coat. toes: which way each boot points (±1).
 */
export function lad({ who = 'espen', mood = 'happy', look = [0, 0], tilt = 0, arms = L_ARMS.down, legs = L_LEGS.stand, armour = false, toes = [-1, 1] } = {}) {
  const espen = who === 'espen';
  const gold = armour;
  const legC = gold ? PAL.ochre : PAL.slate;
  const sit = legs === L_LEGS.sit;
  const legParts = legs.map((l, i) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const b = place({ lines: [lBoot] }, `translate(${x} ${y}) rotate(${endAngle(l) - 90}) scale(${toes[i]} 1)`).lines[0];
    return {
      lines: [d, b],
      washes: [{ c: legC, o: gold ? 0.9 : 0.7, d: Z(d) }, { c: PAL.terracotta, o: 0.8, d: b }, { c: PAL.ink, o: 0.3, d: b }],
    };
  });
  let body;
  if (gold) {
    body = {
      lines: [lPlate],
      fine: ['M0 -92L0 -46', 'M-16 -60C-6 -56 6 -56 16 -60', 'M-16 -50C-6 -47 6 -47 16 -50', 'M-9 -86C-4 -82 4 -82 9 -86', dot(-6, -74, 1.1), dot(6, -74, 1.1)],
      washes: [
        { c: PAL.ochre, o: 1, d: lPlate },
        { c: PAL.terracotta, o: 0.3, d: 'M4 -92C12 -88 15 -70 15 -46L6 -46C8 -64 8 -80 4 -92Z' },
      ],
      glints: ['M-10 -86C-12 -76 -12 -64 -11 -54L-8 -54C-9 -64 -9 -76 -7 -86Z'],
    };
  } else {
    const coat = sit ? lCoatSit : lCoat;
    const coatC = espen ? PAL.grey : PAL.red;
    const bottom = sit ? -46 : -34;
    body = {
      lines: [coat],
      fine: [
        `M0 -92L0 ${bottom + 3}`,
        dot(-3.5, -80, 1.1),
        dot(-3.5, -68, 1.1),
        espen ? 'M-18 -58C-6 -55 6 -55 18 -58M2 -56l-3 9M2 -56l5 8' : 'M-18 -58C-6 -55 6 -55 18 -58',
        ...(espen && !sit ? ['M8 -48l9 -1M9 -42l8 0', 'M-14 -40q2 3 1 6'] : []),
      ],
      washes: [
        { c: coatC, o: espen ? 0.75 : 0.62, d: coat },
        { c: espen ? PAL.ochre : PAL.slate, o: espen ? 0.8 : 0.7, d: 'M-18 -59C-6 -56 6 -56 18 -59L18 -55C6 -52 -6 -52 -18 -55Z' },
        ...(espen ? [{ c: PAL.slate, o: 0.6, d: `${oval(-9, -76, 3, 2)}${oval(11, -66, 2.4, 1.6)}${oval(-6, -44, 3.2, 1.8)}` }] : []),
      ],
    };
  }
  const sleeve = gold ? PAL.ochre : espen ? PAL.grey : PAL.red;
  const armParts = arms.map((a) => arm(a, sleeve, gold ? 1 : espen ? 0.75 : 0.62));
  const head = place(
    ladHead({ mood, look, hair: espen ? PAL.terracotta : PAL.slate, dark: espen ? 0.3 : 0.6, smudges: espen }),
    `translate(${L_HEAD[0]} ${L_HEAD[1]}) rotate(${tilt})`,
  );
  return merge(...legParts, body, ...armParts, head);
}

/** Espen's old grey coat, flung off and flying (centre 0,0, about 70 wide), its sleeves flapping. */
export function greyCoat() {
  const d = 'M-14 -24C-6 -20 6 -20 14 -24C18 -8 22 8 26 24C10 28 -10 28 -26 24C-22 8 -18 -8 -14 -24Z';
  const sleeves = [limb([[-12, -22, 10], [-28, -14, 9], [-40, -2, 8]]), limb([[12, -22, 10], [28, -26, 9], [42, -22, 8]])];
  const collar = 'M-14 -24L0 -8L14 -24';
  return {
    lines: [...sleeves, d],
    fine: [collar, 'M0 -8L0 26', dot(-4, 0, 1.2), dot(-4, 12, 1.2), 'M-24 6C-10 9 10 9 24 6'],
    washes: [
      { c: PAL.grey, o: 0.78, d: d + sleeves.map(Z).join('') },
      { c: PAL.ochre, o: 0.8, d: 'M-24 5C-10 8 10 8 24 5L24 9C10 12 -10 12 -24 9Z' },
      { c: PAL.slate, o: 0.65, d: oval(12, 14, 3.4, 2) + oval(-12, -6, 3, 1.8) + oval(-30, -10, 2.4, 1.5) },
    ],
  };
}

// =============================================================================================
// THE PRINCESS (feet at 0,0, facing us): long golden hair, a little golden crown with red jewels,
// rosy cheeks, a rose gown with a sky-blue sash. sit: sitting on the ground with her skirt spread
// round her (the seat at 0,0) and the golden apples in her lap (apples: how many). Head at P_HEAD
// (or P_HEAD_SIT); arms from the shoulders (±10,-86) standing, (±10,-64) sitting.
// =============================================================================================
export const P_HEAD = [0, -104];
export const P_HEAD_SIT = [0, -82];
const pFace = 'M-12.5 -1C-13 8 -6 13 0 13C6 13 13 8 12.5 -1';
const pFaceFill = `${pFace}C10 -7 6 -9 0 -8C-6 -9 -10 -7 -12.5 -1Z`;
const pHair =
  'M-13 2C-16 -12 -8 -19 0 -19C8 -19 16 -12 13 2C15 10 17 18 15 26C11 24 10 14 11 4C10 -4 6 -8 0 -8C-6 -8 -10 -4 -11 4C-10 14 -11 24 -15 26C-17 18 -15 10 -13 2Z';
const pCrown = 'M-8 -16L-10 -28L-4 -21L0 -30L4 -21L10 -28L8 -16C3 -18 -3 -18 -8 -16Z';
const pJewels = `${dot(0, -21, 1.4)}${dot(-6, -19, 1)}${dot(6, -19, 1)}`;

export function princessHead({ mood = 'happy', look = [0, 0] } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 7, r: 1.7, w: 4, look });
  return {
    lines: [pFace, pHair, pCrown],
    fine: ['M-4 -12q2 3 1 5M3 -13q1 3 0 5', 'M0.5 2c1.6 1.2 1.6 2.4 -0.5 2.8', 'M-13 6q-2 6 0 12M13 6q2 6 0 12', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: pFaceFill },
      { c: PAL.ochre, o: 0.85, d: pHair },
      { c: PAL.ochre, o: 1, d: pCrown },
      { c: PAL.terracotta, o: 0.3, d: pCrown },
      { c: PAL.red, o: 0.9, d: pJewels },
      { c: PAL.rose, o: 0.75, d: dot(-7.5, 6, 2.4) + dot(7.5, 6, 2.4) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: [...m.glints, 'M-6 -26l1 6M5 -26l-1 6'],
  };
}

export const P_ARMS = {
  // standing: hands clasped together in front (clapping)
  clap: [
    [[-10, -86, 6.5], [-17, -72, 6], [-4, -70, 6]],
    [[10, -86, 6.5], [17, -72, 6], [4, -70, 6]],
  ],
  down: [
    [[-10, -86, 6.5], [-16, -72, 6], [-18, -58, 6]],
    [[10, -86, 6.5], [16, -72, 6], [18, -58, 6]],
  ],
  // sitting: both hands resting in her lap by the apples
  lap: [
    [[-10, -64, 6.5], [-18, -48, 6], [-20, -32, 6]],
    [[10, -64, 6.5], [18, -48, 6], [20, -32, 6]],
  ],
  // sitting: our left arm reaching out and up, holding out an apple; the other in her lap
  give: [
    [[-10, -64, 6.5], [-28, -80, 6], [-48, -104, 6]],
    [[10, -64, 6.5], [18, -48, 6], [20, -32, 6]],
  ],
  // sitting: our left arm held out low, palm open (she has just let an apple roll)
  roll: [
    [[-10, -64, 6.5], [-24, -54, 6], [-38, -48, 6]],
    [[10, -64, 6.5], [18, -48, 6], [20, -32, 6]],
  ],
};
/** Where her hand is at the end of an arm. */
export const handOf = (arms, i) => arms[i][arms[i].length - 1];

const LAP = [[-10, -24], [10, -24], [0, -30]];

export function princess({ mood = 'happy', look = [0, 0], sit = false, arms, apples = 0, tilt = 0 } = {}) {
  const a = arms ?? (sit ? P_ARMS.lap : P_ARMS.down);
  const dy = sit ? 22 : 0;
  const bodice = transformPath('M-10 -90C-12 -80 -12 -72 -10 -64L10 -64C12 -72 12 -80 10 -90C4 -93 -4 -93 -10 -90Z', `translate(0 ${dy})`);
  const sash = transformPath('M-11 -67L11 -67L11 -61L-11 -61Z', `translate(0 ${dy})`);
  const collar = transformPath('M-8 -90C-5 -85 5 -85 8 -90C4 -92 -4 -92 -8 -90Z', `translate(0 ${dy})`);
  const skirt = sit
    ? 'M-11 -40C-24 -34 -42 -18 -44 0C-14 4 14 4 44 0C42 -18 24 -34 11 -40Z'
    : 'M-11 -62C-17 -44 -25 -22 -32 -2C-12 2 12 2 32 -2C25 -22 17 -44 11 -62Z';
  const frill = sit ? 'M-40 -4q4 3 8 0q4 3 8 0M24 -4q4 3 8 0q4 3 8 0' : 'M-28 -6q4 3 8 0q4 3 8 0M4 -6q4 3 8 0q4 3 8 0';
  const folds = sit ? 'M-20 -22q-4 10 -6 20M22 -20q4 10 6 18' : 'M-8 -40q-4 16 -8 32M8 -40q4 16 8 32';
  const body = {
    lines: [skirt, bodice],
    fine: [frill, folds, sash, collar],
    washes: [
      { c: PAL.rose, o: 0.78, d: skirt + bodice },
      { c: PAL.red, o: 0.18, d: skirt },
      { c: PAL.sky, o: 0.95, d: sash },
    ],
    whites: [collar],
  };
  const armParts = a.map((pts) => arm(pts, PAL.rose, 0.78, 3.8));
  const head = place(princessHead({ mood, look }), `translate(${(sit ? P_HEAD_SIT : P_HEAD)[0]} ${(sit ? P_HEAD_SIT : P_HEAD)[1]}) rotate(${tilt})`);
  const lap = LAP.slice(0, apples).map(([x, y]) => place(apple(6), `translate(${x} ${y})`));
  return merge(body, ...lap, ...armParts, head);
}

// =============================================================================================
// THE HORSE (hooves on y = 0, facing right), about 190 long and 170 tall. metal: 'copper', 'silver'
// or 'gold' (the coat takes the colour of its metal), or 'dark' / 'white' for the other knights'
// horses. pose: 'stand', 'climb' (galloping up, a front hoof raised), 'slide' (sitting back on its
// haunches, front legs braced), 'sit' (bumped down on its bottom, legs out). head: 'up', 'down' (head
// low), 'sniff' (head forward, sniffing a hand), 'bow' (head bowed low), 'reach' (stretched forward
// and up, climbing). gear: 'saddle', 'armour'
// (a saddle with the folded armour tied on it), 'rider' (a knight in armour of the same metal).
// arm: the knight's arm, 'reins', 'reach' (straight up), 'take' (forward, to take an apple), 'flail'.
// =============================================================================================
export const METAL = {
  copper: { coat: [[PAL.terracotta, 0.8], [PAL.ochre, 0.25]], mane: [[PAL.terracotta, 0.9], [PAL.ink, 0.35]], plate: [[PAL.terracotta, 0.85], [PAL.ochre, 0.45]] },
  silver: { coat: [[PAL.grey, 0.32], [PAL.sky, 0.28]], mane: [[PAL.grey, 0.35], [PAL.sky, 0.3]], plate: [[PAL.sky, 0.55], [PAL.grey, 0.45]] },
  gold: { coat: [[PAL.ochre, 0.95], [PAL.terracotta, 0.1]], mane: [[PAL.ochre, 0.9], [PAL.terracotta, 0.6]], plate: [[PAL.ochre, 1], [PAL.terracotta, 0.2]] },
  dark: { coat: [[PAL.slate, 0.75], [PAL.ink, 0.15]], mane: [[PAL.ink, 0.7]], plate: [[PAL.grey, 0.75], [PAL.slate, 0.35]] },
  white: { coat: [[PAL.grey, 0.22]], mane: [[PAL.grey, 0.6], [PAL.slate, 0.25]], plate: [[PAL.grey, 0.75], [PAL.slate, 0.35]] },
};
const wash = (pairs, d) => pairs.map(([c, o]) => ({ c, o, d }));

const hBody = 'M-56 -86C-58 -100 -44 -108 -18 -106C8 -104 26 -108 40 -102C54 -94 56 -76 50 -66C42 -58 18 -60 -4 -60C-30 -60 -48 -60 -54 -70C-57 -74 -57 -80 -56 -86Z';
// The head, around the poll (top of the head, between the ears) at 0,0, the muzzle down and forward.
const hHead = 'M-8 -2C-4 -12 10 -12 16 -4C24 6 32 16 35 24C37 31 32 36 25 34C17 32 10 26 4 20C-2 14 -11 6 -8 -2Z';
const hEar = 'M-4 -6L-6 -20L5 -9';
const hPlate = 'M2 -9C10 -11 18 -4 24 6L28 16L20 19C14 10 8 4 -1 0Z';
const H_EYE = [7, 1];
const H_MOUTH = [30, 30];
const HEADS = { up: [62, -150, 0], down: [86, -104, 26], sniff: [74, -138, 12], bow: [90, -98, 40], reach: [72, -150, -22] };

const LEGS = {
  stand: [
    [[38, -66, 13], [40, -34, 11], [40, -6, 9]],
    [[24, -64, 13], [24, -34, 11], [24, -6, 9]],
    [[-44, -68, 15], [-50, -38, 12], [-46, -6, 9]],
    [[-30, -64, 14], [-28, -34, 11], [-28, -6, 9]],
  ],
  climb: [
    [[40, -68, 13], [60, -56, 11], [68, -38, 9]],
    [[26, -64, 13], [42, -36, 11], [52, -6, 9]],
    [[-44, -68, 15], [-58, -40, 12], [-72, -10, 9]],
    [[-30, -64, 14], [-32, -34, 11], [-36, -6, 9]],
  ],
  slide: [
    [[40, -68, 13], [58, -40, 11], [72, -8, 9]],
    [[26, -64, 13], [44, -36, 11], [56, -6, 9]],
    [[-44, -68, 15], [-30, -36, 12], [-4, -12, 9]],
    [[-30, -64, 14], [-14, -36, 11], [10, -10, 9]],
  ],
  // (the whole horse is then tipped back onto its bottom: see horse())
  sit: [
    [[40, -68, 13], [62, -66, 11], [86, -76, 9]],
    [[26, -64, 13], [50, -54, 11], [74, -60, 9]],
    [[-44, -68, 15], [-18, -62, 12], [6, -64, 9]],
    [[-30, -64, 14], [-4, -56, 11], [20, -58, 9]],
  ],
};

/** The poll of the horse's head (where the neck ends) and the head's transform, for a head pose. */
export function horseHeadT(head = 'up') {
  const [x, y, r] = HEADS[head];
  return `translate(${x} ${y}) rotate(${r})`;
}
/** Where the horse's mouth is, in the horse's own coordinates. */
export const horseMouth = (head = 'up') => at(H_MOUTH[0], H_MOUTH[1], horseHeadT(head));

export function horse({ metal = 'copper', pose = 'stand', head = 'up', gear = 'saddle', arm: knightArm = 'reins', mood = 'happy' } = {}) {
  const M = METAL[metal];
  const ht = horseHeadT(head);
  const [px, py] = HEADS[head];
  // the neck, from the shoulders to the back of the head
  const throat = at(4, 18, ht);
  const neckTop = `M30 -104C${f(36)} ${f(-124)} ${f(px - 20)} ${f(py + 2)} ${f(px - 6)} ${f(py - 2)}`;
  const neckFront = `M${f(throat[0])} ${f(throat[1])}C${f(throat[0] - 4)} ${f(throat[1] + 22)} 58 -86 52 -70`;
  const neckFill = `${neckTop}L${f(throat[0])} ${f(throat[1])}C${f(throat[0] - 4)} ${f(throat[1] + 22)} 58 -86 52 -70L30 -96Z`;
  const maneD = `M28 -100C30 -118 ${f(px - 28)} ${f(py - 4)} ${f(px - 8)} ${f(py - 6)}L${f(px - 6)} ${f(py + 2)}C${f(px - 18)} ${f(py + 8)} ${f(px - 26)} ${f(py + 16)} ${f(px - 32)} ${f(py + 22)}C${f(px - 34)} ${f(py + 28)} ${f(px - 40)} ${f(py + 32)} 34 -96Z`;
  const tail =
    pose === 'sit'
      ? 'M-56 -84C-74 -86 -90 -76 -98 -60C-90 -62 -84 -60 -82 -58C-88 -50 -90 -42 -92 -34C-80 -42 -68 -58 -54 -74Z'
      : 'M-56 -90C-72 -96 -86 -84 -92 -62C-86 -68 -80 -68 -78 -66C-82 -52 -80 -40 -76 -32C-70 -46 -64 -66 -54 -80Z';
  const legs = LEGS[pose].map((l) => limb(l));
  const hoofD = LEGS[pose].map((l) => {
    const [x, y] = l[l.length - 1];
    const a = endAngle(l) - 90;
    return transformPath(oval(0, 3, 6.4, 4.8), `translate(${x} ${y}) rotate(${a})`);
  });
  const headD = transformPath(hHead, ht);
  const earD = transformPath(hEar, ht);
  const plateD = transformPath(hPlate, ht);
  const eye = at(H_EYE[0], H_EYE[1], ht);
  const nostril = at(31, 26, ht);
  const mouthLine = transformPath('M24 31q4 1 8 -1', ht);
  const coat = `${hBody}Z${neckFill}${headD}${legs.map(Z).join('')}${earD}Z`;
  const armoured = gear !== 'saddle' || metal === 'copper' || metal === 'silver' || metal === 'gold';
  const parts = [
    {
      lines: [tail, ...legs, hBody, neckTop, neckFront, headD, earD],
      fine: [...hoofD, mouthLine, 'M-44 -70q16 6 36 6', ...(armoured ? [plateD] : [])],
      washes: [
        ...wash(M.coat, coat),
        ...wash(M.mane, `${maneD}${tail}`),
        { c: PAL.slate, o: 0.85, d: hoofD.join('') },
        ...(armoured ? wash(M.plate, plateD) : []),
      ],
      whites: [],
      fills: [dot(eye[0], eye[1], 2.5), oval(nostril[0], nostril[1], 1.3, 1.8)],
      glints: [dot(eye[0] - 0.7, eye[1] - 0.9, 0.8)],
    },
    { lines: [maneD], fine: [transformPath('M-2 -14l-4 -6M4 -15l-2 -7', ht)] },
  ];
  // the saddle and its cloth
  const cloth = 'M-26 -106C-26 -96 -24 -86 -20 -80L16 -80C20 -86 22 -96 20 -104C6 -108 -12 -108 -26 -106Z';
  const saddle = 'M-24 -106C-28 -116 -22 -120 -16 -114C-8 -110 4 -110 10 -114C16 -120 22 -114 18 -106C6 -102 -12 -102 -24 -106Z';
  const girth = 'M-4 -104L-2 -62';
  const clothC = metal === 'dark' ? PAL.green : metal === 'white' ? PAL.red : PAL.red;
  parts.push({
    lines: [cloth, saddle],
    fine: [girth, 'M-22 -86l36 0'],
    washes: [{ c: clothC, o: 0.75, d: cloth }, ...wash(M.plate, saddle), { c: PAL.ink, o: 0.12, d: saddle }],
  });
  if (gear === 'armour') parts.push(place(packedArmour(metal), 'translate(-4 -112)'));
  if (gear === 'rider') parts.push(knight({ metal, arm: knightArm, mood, mouth: horseMouth(head) }));
  // sitting: tipped back about its bottom and set down on the ground
  return pose === 'sit' ? place(merge(...parts), 'translate(0 58) rotate(-14 -50 -60)') : merge(...parts);
}

// The folded armour tied on the saddle (its bottom middle at 0,0): a breastplate lying on its side and
// a helmet with a red plume, tied on with a strap.
function packedArmour(metal) {
  const M = METAL[metal];
  // the breastplate, lying on the saddle, and the helmet on its side beside it, visor to the front
  const plate = 'M-24 0C-26 -10 -20 -17 -8 -17C4 -17 10 -11 10 0Z';
  const helm = transformPath('M-12 4C-14 -10 -8 -17 0 -17C8 -17 14 -10 13 2L13 12C6 15 -6 15 -12 12Z', 'translate(18 -12) rotate(80) scale(0.85)');
  const slit = transformPath('M1 -3L13 -3L13 0.5L1 0.5Z', 'translate(18 -12) rotate(80) scale(0.85)');
  const plume = 'M8 -20C0 -28 -14 -30 -22 -24C-14 -22 -4 -20 4 -14Z';
  return {
    lines: [plate, helm],
    fine: ['M-16 -15C-12 -8 -12 -4 -14 0M-2 -17C0 -10 0 -4 -2 0', 'M-24 -6L26 -8', plume],
    washes: [...wash(M.plate, plate + helm), { c: PAL.red, o: 0.85, d: plume }],
    fills: [slit],
    glints: ['M-16 -13C-18 -9 -18 -5 -17 -2L-15 -3C-16 -6 -16 -9 -14 -12Z'],
  };
}

// The knight riding the horse (in the horse's coordinates, sitting in the saddle), all in the armour
// of the metal: a helmet with its visor closed and a red plume, a breastplate, an armoured leg with
// its foot in the stirrup. arm: 'reins' (holding the reins down to the horse's mouth), 'reach' (one
// arm reaching up and forward to take an apple), 'flail' (both arms up, tumbling).
export const K_HEAD = [2, -168];
export const K_REACH = [42, -196];
/** Where the knight's hand is when he reaches forward to take something (arm: 'take'). */
export const K_TAKE = [92, -148];
function knight({ metal, arm: a = 'reins', mouth, ground = false }) {
  const M = METAL[metal];
  const chest = 'M-14 -108C-17 -124 -14 -140 -8 -150C0 -154 10 -152 14 -146C17 -134 15 -120 12 -108Z';
  const skirt = 'M-16 -112C-6 -114 6 -114 14 -112L16 -100C4 -98 -8 -98 -20 -100Z';
  // riding: the leg bent down to the stirrup; on the ground: both legs stuck straight out in front
  const leg = ground ? limb([[0, -106, 13], [22, -104, 11], [42, -104, 10]]) : limb([[0, -104, 13], [20, -100, 11], [20, -76, 10]]);
  const foot = ground ? 'M40 -110C46 -112 50 -108 50 -100C46 -98 42 -98 40 -99Z' : 'M14 -78C14 -70 18 -68 30 -70C30 -76 26 -78 22 -78Z';
  const stirrup = ground ? '' : 'M16 -70L18 -64L30 -64L30 -70';
  const helm = transformPath('M-12 4C-14 -10 -8 -17 0 -17C8 -17 14 -10 13 2L13 12C6 15 -6 15 -12 12Z', `translate(${K_HEAD[0]} ${K_HEAD[1]})`);
  const slit = transformPath('M1 -3L13 -3L13 0.5L1 0.5Z', `translate(${K_HEAD[0]} ${K_HEAD[1]})`);
  const crest = transformPath('M-6 -15C-2 -18 4 -18 8 -14', `translate(${K_HEAD[0]} ${K_HEAD[1]})`);
  const plume = transformPath('M-2 -16C-8 -30 -22 -34 -32 -26C-22 -24 -14 -20 -8 -13Z', `translate(${K_HEAD[0]} ${K_HEAD[1]})`);
  const holes = transformPath(`${dot(8, 5, 0.9)}${dot(4, 7, 0.9)}${dot(8, 9, 0.9)}`, `translate(${K_HEAD[0]} ${K_HEAD[1]})`);
  const arms = [];
  if (a === 'reach') arms.push([[6, -146, 10], [24, -168, 9], [K_REACH[0], K_REACH[1], 8.5]]);
  else if (a === 'take') arms.push([[6, -146, 10], [30, -148, 9], [60, -150, 8.5], [K_TAKE[0], K_TAKE[1], 8.5]]);
  else if (a === 'flail') {
    arms.push([[6, -146, 10], [20, -164, 9], [26, -186, 8.5]], [[-6, -146, 10], [-22, -160, 9], [-30, -180, 8.5]]);
  } else arms.push([[6, -146, 10], [20, -128, 9], [34, -122, 8.5]]);
  const armParts = arms.map((p) => {
    const d = limb(p);
    const [x, y] = p[p.length - 1];
    const g = dot(x, y, 5.4);
    return { lines: [d], fine: [g], washes: [...wash(M.plate, Z(d) + g)] };
  });
  const reins =
    a === 'reins' && mouth ? `M34 -122C${f((34 + mouth[0]) / 2)} ${f(Math.max(-122, mouth[1]) + 8)} ${f(mouth[0] - 8)} ${f(mouth[1] + 4)} ${f(mouth[0])} ${f(mouth[1])}` : '';
  return merge(
    {
      lines: [leg, chest, skirt, helm],
      fine: [foot, ...(stirrup ? [stirrup] : []), crest, plume, 'M-2 -150C-2 -136 0 -122 0 -112', 'M-12 -130C-4 -128 6 -128 14 -130', ...(reins ? [reins] : [])],
      washes: [...wash(M.plate, Z(leg) + foot + chest + skirt + helm), { c: PAL.red, o: 0.88, d: plume }],
      fills: [slit, holes],
      glints: ['M-9 -142C-11 -132 -11 -122 -10 -114L-7 -114C-8 -122 -8 -132 -6 -142Z', transformPath('M-8 -8C-9 -4 -9 0 -8 4L-6 4C-7 0 -7 -4 -6 -8Z', `translate(${K_HEAD[0]} ${K_HEAD[1]})`)],
    },
    ...armParts,
  );
}

/** A knight sitting on the ground (his seat at 0,0), legs out in front, in the armour of metal. */
export function knightOnGround({ metal = 'dark', arm: a = 'flail' } = {}) {
  return place(knight({ metal, arm: a, ground: true }), 'translate(0 104)');
}

// =============================================================================================
// THE GLASS HILL: a tall, smooth, shining hill of glass, from its left foot (x0, base) up a steep,
// curving side to a small flat top (tx0..tx1 at ty), and down the other side to (x1, base). Pale
// sky-blue washes, white streaks of shine running down its sides, and a darker shadow on the right.
// foot: how high its sides bulge (lower: a gentle foot and a steeper top).
// =============================================================================================
const lerp = (a, b, t) => a + (b - a) * t;
function bez(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}
function hillCurves({ x0, x1, base, tx0, tx1, ty, foot = 0.45 }) {
  const left = [[x0, base], [lerp(x0, tx0, 0.4), lerp(base, ty, foot)], [lerp(x0, tx0, 0.8), ty + 4], [tx0, ty]];
  const right = [[tx1, ty], [lerp(x1, tx1, 0.8), ty + 4], [lerp(x1, tx1, 0.4), lerp(base, ty, foot)], [x1, base]];
  return { left, right };
}
const cstr = (c) => `C${c.slice(1).map((p) => `${f(p[0])} ${f(p[1])}`).join(' ')}`;

/** A point on the hill's left side, t from 0 (foot) to 1 (top), and the slope's angle there (deg). */
export function hillPoint(h, t) {
  const { left } = hillCurves(h);
  const p = bez(...left, t);
  const q = bez(...left, Math.min(1, t + 0.01));
  const r = bez(...left, Math.max(0, t - 0.01));
  return { x: p[0], y: p[1], angle: (Math.atan2(q[1] - r[1], q[0] - r[0]) * 180) / Math.PI };
}
/** The t on the left side at which the hill reaches height fraction k of its height. */
export function hillAtHeight(h, k) {
  let lo = 0;
  let hi = 1;
  const yk = h.base - (h.base - h.ty) * k;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (hillPoint(h, m).y > yk) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** The glass hill as seen from the meadow in pictures 6, 7 and 8, its left side climbing the picture. */
export const CLIMB_HILL = { x0: -40, x1: 560, base: 284, tx0: 282, tx1: 370, ty: 84, foot: 0.12 };

export function glassHill(h) {
  const { x0, x1, base, tx0, tx1, ty } = h;
  const { left, right } = hillCurves(h);
  const topC = `Q${f((tx0 + tx1) / 2)} ${f(ty - 7)} ${f(tx1)} ${f(ty)}`;
  const outline = `M${f(x0)} ${f(base)}${cstr(left)}${topC}${cstr(right)}`;
  const fill = `${outline}Z`;
  // shadow on the right side
  const mid = (tx0 + tx1) / 2;
  const sh = `M${f(tx1 - (tx1 - tx0) * 0.2)} ${f(ty + 1)}C${f(tx1 + 6)} ${f(ty + 30)} ${f(lerp(x1, tx1, 0.65))} ${f(lerp(base, ty, 0.4))} ${f(lerp(x1, tx1, 0.3))} ${f(base)}L${f(x1)} ${f(base)}${cstr([[x1, base], [lerp(x1, tx1, 0.4), lerp(base, ty, 0.45)], [lerp(x1, tx1, 0.8), ty + 4], [tx1, ty]])}Z`;
  // shine streaks: long thin slivers running down the hill, following its sides
  const streak = (t0, t1, side, inset, w) => {
    const curve = side === 'l' ? left : right;
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = lerp(t0, t1, i / 6);
      const p = bez(...curve, t);
      const towards = side === 'l' ? 1 : -1;
      const k = Math.sin((i / 6) * Math.PI);
      pts.push([p[0] + towards * (inset + w * k), p[1] + 2, p[0] + towards * inset, p[1]]);
    }
    const a = pts.map((p, i) => `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`).join('');
    const b = pts
      .slice()
      .reverse()
      .map((p) => `L${f(p[2])} ${f(p[3])}`)
      .join('');
    return `${a}${b}Z`;
  };
  const streaks = [
    streak(0.4, 0.97, 'l', 12, 9),
    streak(0.25, 0.85, 'l', 34, 6),
    streak(0.55, 0.95, 'l', 56, 4),
    streak(0.08, 0.6, 'r', 22, 6),
  ].join('');
  const glare = `M${f(mid - (tx1 - tx0) * 0.3)} ${f(ty + 6)}C${f(mid - 4)} ${f(ty + 3)} ${f(mid + 8)} ${f(ty + 4)} ${f(mid + (tx1 - tx0) * 0.25)} ${f(ty + 7)}C${f(mid + 4)} ${f(ty + 9)} ${f(mid - 6)} ${f(ty + 9)} ${f(mid - (tx1 - tx0) * 0.3)} ${f(ty + 6)}Z`;
  // a faint inner edge of the glass, following each side
  const inner = (curve, t0, t1, dx) => {
    let d = '';
    for (let i = 0; i <= 8; i++) {
      const p = bez(...curve, lerp(t0, t1, i / 8));
      d += `${i ? 'L' : 'M'}${f(p[0] + dx)} ${f(p[1] + 3)}`;
    }
    return d;
  };
  const reflect = [inner(left, 0.5, 0.9, 26), inner(right, 0.12, 0.45, -22)];
  return {
    lines: [outline],
    fine: [reflect.join('')],
    washes: [
      { c: PAL.sky, o: 0.5, d: fill },
      { c: PAL.sky, o: 0.35, d: sh },
      { c: PAL.slate, o: 0.18, d: sh },
    ],
    whites: [streaks, glare],
  };
}

// =============================================================================================
// THE BARN (bottom middle at 0,0), about 120 wide and 116 tall: a little wooden barn seen from the
// front, plank walls, a slate roof, a big double door with cross braces and a hay loft window.
// =============================================================================================
export function barn() {
  const walls = 'M-50 0L-50 -66L0 -104L50 -66L50 0Z';
  const roof = 'M-62 -60L0 -116L62 -60L52 -58L0 -104L-52 -58Z';
  const door = 'M-22 0L-22 -48L22 -48L22 0';
  const loft = 'M-10 -66L-10 -84L10 -84L10 -66Z';
  let planks = '';
  for (const x of [-38, -28, 28, 38]) planks += `M${x} -4L${x} ${x < 0 ? -60 - (x + 50) * 0.76 + 8 : -60 - (50 - x) * 0.76 + 8}`;
  return {
    lines: [walls, roof, door],
    fine: [planks, 'M0 0L0 -48M-22 0L0 -48L22 0M-22 -48L0 0L22 -48', loft, 'M-10 -75L10 -75'],
    washes: [
      { c: PAL.terracotta, o: 0.62, d: walls },
      { c: PAL.ochre, o: 0.25, d: walls },
      { c: PAL.terracotta, o: 0.5, d: 'M-22 0L-22 -48L22 -48L22 0Z' },
      { c: PAL.ink, o: 0.15, d: 'M-22 0L-22 -48L22 -48L22 0Z' },
      { c: PAL.slate, o: 0.75, d: roof },
      { c: PAL.ochre, o: 0.95, d: loft },
    ],
  };
}

/** A round full moon (centre 0,0, radius r) with soft shading. */
export function moon(r = 16) {
  const d = dot(0, 0, r);
  return {
    fine: [d],
    washes: [
      { c: PAL.ochre, o: 0.35, d },
      { c: PAL.grey, o: 0.35, d: `${oval(-r * 0.3, -r * 0.2, r * 0.25, r * 0.2)}${oval(r * 0.35, r * 0.3, r * 0.18, r * 0.15)}` },
    ],
  };
}

/** A night-sky wash over the top of the picture, down to a soft, wavy edge at about y = bottom. */
export function nightSky(bottom = 160) {
  const b = bottom;
  const d = `M-10 -10L410 -10L410 ${b - 14}C360 ${b + 6} 300 ${b - 10} 240 ${b + 2}C180 ${b + 12} 120 ${b - 8} 60 ${b + 4}C30 ${b + 10} 10 ${b} -10 ${b - 6}Z`;
  return [
    { c: PAL.slate, o: 0.26, d },
    { c: PAL.sky, o: 0.28, d },
  ];
}

/** A small puffy cloud (centre 0,0, about 70 wide). */
export function cloud() {
  const d = 'M-34 8C-42 8 -42 -4 -32 -4C-32 -14 -18 -16 -12 -10C-8 -20 8 -20 12 -10C18 -16 32 -12 30 -2C40 -2 42 8 34 8Z';
  return { fine: [d], washes: [{ c: PAL.sky, o: 0.3, d }], whites: [d] };
}

/** A little head of someone in the crowd, peeking up from below (centre of the face at 0,0). */
export function crowdHead({ hair = PAL.slate, hat = null } = {}) {
  const face = oval(0, 0, 11, 12);
  const h = 'M-11 -2C-13 -12 -6 -16 0 -16C6 -16 13 -12 11 -2C8 -8 3 -9 0 -8C-4 -9 -8 -8 -11 -2Z';
  const shoulders = 'M-22 30C-20 18 -12 12 0 12C12 12 20 18 22 30';
  const capD = hat ? 'M-12 -6C-12 -18 12 -18 12 -6C6 -8 -6 -8 -12 -6Z' : '';
  const m = faceMarks({ mood: 'wow', ex: 4.2, ey: 0, my: 6, r: 1.4, w: 4, look: [0.6, -1.4] });
  return {
    lines: [face, shoulders, ...(capD ? [capD] : [h])],
    fine: m.fine,
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: hair, o: 0.75, d: h },
      ...(capD ? [{ c: hat, o: 0.85, d: capD }] : []),
      { c: hat ?? PAL.green, o: 0.55, d: `${shoulders}Z` },
      { c: PAL.rose, o: 0.55, d: dot(-7, 5, 2) + dot(7, 5, 2) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
