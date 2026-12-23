import { PAL, rng } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { apple, jug, loaf, pie, sausages } from '../lad-who-went-to-the-north-wind/characters.mjs';

// Why the Sea Is Salt: the little stone mill, the kind brother, the little grey men, the villagers,
// the sea captain and the things they carry, shared by the five pictures. Each is drawn once here and
// placed in each picture with a transform (place); flip with scale(-1 1). The build only draws files
// named <n>.mjs, so this file is not a picture. Standing people look at us with their feet at y = 0.

export { apple, at, compose, dot, f, jug, limb, loaf, merge, oval, pie, place, sausages };

// =============================================================================================
// THE LITTLE STONE MILL (base centre at 0,0), about 64 across and 66 tall to the top of its handle:
// two round grey millstones, one on the other, a wooden handle standing up from the top stone, a
// dark hole in its middle, and a little spout at our right where whatever it grinds comes out.
// MILL_SPOUT is the mouth of the spout.
// =============================================================================================
export const MILL_SPOUT = [45, -9];
const mLowTop = oval(0, -22, 30, 8);
const mLowSide = 'M-30 -22L-30 -5C-30 6 30 6 30 -5L30 -22';
const mUpTop = oval(0, -40, 25, 7);
const mUpSide = 'M-25 -40L-25 -27C-25 -19 25 -19 25 -27L25 -40';
const mHole = oval(0, -40, 6, 2.2);
const mHandle = limb([[15, -40, 6], [16, -60, 6]]);
const mKnob = oval(16, -62, 4.6, 3.6);
const mSpout = 'M28 -15L46 -12L45 -6L29 -7';
const mSpeckles = 'M-20 -10l2 1M-8 -6l2 0M10 -9l2 1M20 -4l1 1M-14 -30l2 1M6 -28l2 0M-4 -33l1 1';
// grooves round the edges of the stones
const mGrooves = 'M-22 -4l0 -12M-10 -1l0 -13M4 -1l0 -13M18 -3l0 -12M-17 -24l0 -8M-4 -22l0 -9M10 -22l0 -9';

/** The mill; turning adds little curved marks round the top stone to show it spinning. */
export function mill({ turning = true } = {}) {
  const spin = 'M-33 -46C-38 -40 -38 -32 -33 -27M34 -48C39 -42 39 -34 35 -29M-12 -54C-4 -57 4 -57 9 -55';
  return {
    lines: [mLowSide, mLowTop, mUpSide, mUpTop, mHandle, mKnob, mSpout],
    fine: [mSpeckles, mGrooves, ...(turning ? [spin] : [])],
    washes: [
      { c: PAL.grey, o: 0.95, d: `${mLowSide}Z${mUpSide}Z${mLowTop}${mUpTop}` },
      { c: PAL.slate, o: 0.35, d: `${mLowSide}Z${mUpSide}Z` },
      { c: PAL.terracotta, o: 0.85, d: `${mHandle}Z${mKnob}` },
      { c: PAL.grey, o: 0.9, d: `${mSpout}Z` },
    ],
    fills: [mHole],
  };
}

// =============================================================================================
// FACES AND ARMS
// =============================================================================================

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy' (open eyes, smile), 'wow' (eyes
 * wide, mouth an "o"), 'oh' (eyebrows up, worried "o"), 'laugh' (eyes shut, mouth wide open),
 * 'greedy' (eyes looking to our right, a wide grin).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 8} ${w} ${my + 8} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(`M${-ex - 3} ${ey}q3 -3.4 6 0M${ex - 3} ${ey}q3 -3.4 6 0`, mouth);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
    return { fine, fills, glints, washes };
  }
  const dx = mood === 'greedy' ? 1.3 : 0;
  const rr = mood === 'wow' || mood === 'oh' ? r + 0.4 : r;
  fills.push(dot(-ex + dx, ey, rr), dot(ex + dx, ey, rr));
  glints.push(dot(-ex + dx - 0.5, ey - 0.6, 0.55), dot(ex + dx - 0.5, ey - 0.6, 0.55));
  if (mood === 'wow') {
    fills.push(oval(0, my + 1.5, 2.6, 3.2));
    fine.push(`M${-ex - 3} ${ey - 6}q3 -3 6 0M${ex - 3} ${ey - 6}q3 -3 6 0`);
  } else if (mood === 'oh') {
    fills.push(oval(0, my + 1, 3.4, 4.2));
    fine.push(`M${-ex - 3} ${ey - 4}L${-ex + 3} ${ey - 6}M${ex + 3} ${ey - 4}L${ex - 3} ${ey - 6}`);
  } else if (mood === 'greedy') {
    const mouth = `M${-w - 1} ${my - 1}C${-w / 2} ${my + 1} ${w / 2} ${my + 1} ${w + 1} ${my - 1}C${w} ${my + 6} ${-w} ${my + 6} ${-w - 1} ${my - 1}Z`;
    fine.push(mouth);
    washes.push({ c: PAL.red, o: 0.6, d: mouth });
  } else fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  return { fine, fills, glints, washes };
}

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.75, hand = 4.6) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

const endAngle = (pts) => {
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
};

// =============================================================================================
// PEOPLE (feet at 0,0, facing us), about 135 tall: the face's centre at HEAD, arms from the
// shoulders (±12,-88), legs from the hips (±7,-46). Each person has a head (hair, hat, beard), a
// coat colour and trousers. upper: only the top half, for standing behind a table (the coat stops at
// y = -44, so a table top drawn there hides the rest).
// =============================================================================================
export const HEAD = [0, -114];
const face = oval(0, 4, 13, 15);

export const ARMS = {
  down: [
    [[-12, -88, 8], [-18, -72, 7], [-20, -56, 7]],
    [[12, -88, 8], [18, -72, 7], [20, -56, 7]],
  ],
  // both hands up beside his face: amazed
  hands: [
    [[-12, -88, 8], [-28, -86, 7], [-30, -108, 7]],
    [[12, -88, 8], [28, -86, 7], [30, -108, 7]],
  ],
  // both arms thrown up high: "Help! Enough!"
  up: [
    [[-12, -90, 8], [-28, -106, 7], [-36, -132, 7]],
    [[12, -90, 8], [28, -106, 7], [36, -132, 7]],
  ],
  // our left arm held out and down to our left (holding something out at about (-40, -54)); our right arm down
  give: [
    [[-12, -88, 8], [-26, -72, 7], [-40, -54, 7]],
    [[12, -88, 8], [18, -72, 7], [20, -56, 7]],
  ],
  // our right arm raised (holding a loaf up at about (34, -128)); our left hand on the table
  raise: [
    [[-12, -88, 8], [-22, -70, 7], [-20, -50, 7]],
    [[12, -88, 8], [28, -100, 7], [34, -126, 7]],
  ],
  // both hands down on the table in front, a little apart
  table: [
    [[-12, -88, 8], [-22, -70, 7], [-16, -50, 7]],
    [[12, -88, 8], [22, -70, 7], [16, -50, 7]],
  ],
};
export const LEGS = {
  stand: [
    [[-7, -46, 10], [-9, -24, 9.5], [-10, -6, 8.5]],
    [[7, -46, 10], [9, -24, 9.5], [10, -6, 8.5]],
  ],
  // buried in salt up to the knees: the legs stop at y = -24, where the salt is drawn
  buried: [
    [[-7, -46, 10], [-8, -34, 9.5], [-9, -22, 9.5]],
    [[7, -46, 10], [8, -34, 9.5], [9, -22, 9.5]],
  ],
};
const coatPath = 'M-12 -92C-18 -80 -20 -62 -21 -44C-8 -41 8 -41 21 -44C20 -62 18 -80 12 -92C4 -95 -4 -95 -12 -92Z';
const collar = 'M-11 -92L-3 -82L0 -90L3 -82L11 -92C4 -95 -4 -95 -11 -92Z';
const boot = 'M-4.5 -3L-5 5C-1 7 7 7 10 5C11 1 7 -1 4.5 -2Z';

function person({ head, coat, trousers = PAL.terracotta, arms = ARMS.down, legs = LEGS.stand, upper = false, tilt = 0, extra = {} }) {
  const legParts =
    upper
      ? []
      : legs.map((l, i) => {
          const d = limb(l);
          const [x, y] = l[l.length - 1];
          const out = { lines: [d], washes: [{ c: trousers, o: 0.6, d: `${d}Z` }, { c: PAL.ink, o: 0.15, d: `${d}Z` }] };
          if (legs !== LEGS.buried) {
            const b = place({ lines: [boot] }, `translate(${x} ${y}) rotate(${endAngle(l) - 90}) scale(${i ? 1 : -1} 1)`).lines[0];
            out.lines.push(b);
            out.washes.push({ c: PAL.ink, o: 0.55, d: b });
          }
          return out;
        });
  const body = {
    lines: [coatPath],
    fine: [collar, 'M0 -84L0 -43', dot(-3, -76, 1.1), dot(-3, -64, 1.1), dot(-3, -52, 1.1)],
    washes: [{ c: coat, o: 0.75, d: coatPath }],
    whites: [collar],
  };
  const armParts = arms.map((a) => arm(a, coat));
  return merge(...legParts, body, extra, ...armParts, place(head, `translate(${HEAD[0]} ${HEAD[1]}) rotate(${tilt})`));
}

// ---------------------------------------------------------------------------------------------
// THE KIND BROTHER: a thin young man with a mop of brown hair, rosy cheeks, a green coat with a
// big ochre patch on it, and brown trousers.
const bHair =
  'M-15 4C-19 -8 -12 -20 0 -20C12 -20 19 -8 15 4L12 -4L9 0L6 -6L2 -2L-2 -7L-5 -2L-9 -6L-11 0L-13 -4Z';
const bCurls = 'M-2 -20q1 -7 7 -8M2 -20q-4 -5 -9 -4M-9 -13q3 -2 6 0M4 -14q3 -2 6 0';

export function brotherHead({ mood = 'happy' } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 6, my: 13 });
  return {
    lines: [face, bHair],
    fine: [bCurls, 'M0 8c2 1.3 2 2.7 -0.5 2.9', 'M-14 3q-3 1 -2 5M14 3q3 1 2 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.terracotta, o: 0.8, d: bHair },
      { c: PAL.ink, o: 0.15, d: bHair },
      { c: PAL.rose, o: 0.65, d: dot(-8.5, 12, 2.5) + dot(8.5, 12, 2.5) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

const patch = 'M5 -66L16 -67L16 -55L6 -54Z';
export function brother({ mood = 'happy', arms = ARMS.down, upper = false, tilt = 0 } = {}) {
  return person({
    head: brotherHead({ mood }),
    coat: PAL.green,
    arms,
    upper,
    tilt,
    extra: { fine: [patch, 'M7 -64l2 2M12 -64l2 2M8 -58l2 2'], washes: [{ c: PAL.ochre, o: 0.9, d: patch }] },
  });
}

// ---------------------------------------------------------------------------------------------
// A VILLAGE WOMAN: a red headscarf tied under her chin, ochre hair peeping out, a sky-blue dress.
const wScarf = 'M-16 6C-20 -10 -10 -22 0 -22C10 -22 20 -10 16 6C14 0 12 -6 8 -8C2 -11 -2 -11 -8 -8C-12 -6 -14 0 -16 6Z';
const wFringe = 'M-8 -8C-4 -5 4 -5 8 -8C5 -10 -5 -10 -8 -8Z';
export function woman({ mood = 'laugh', arms = ARMS.table, upper = true } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 6, my: 13 });
  const head = {
    lines: [face, wScarf],
    fine: [wFringe, 'M14 8l6 12l-8 -4', 'M0 8c2 1.3 2 2.7 -0.5 2.9', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.red, o: 0.85, d: `${wScarf}M14 8l6 12l-8 -4Z` },
      { c: PAL.ochre, o: 0.85, d: wFringe },
      { c: PAL.rose, o: 0.65, d: dot(-8.5, 12, 2.5) + dot(8.5, 12, 2.5) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
  return person({ head, coat: PAL.sky, arms, upper });
}

// ---------------------------------------------------------------------------------------------
// A VILLAGE CHILD: two ochre plaits sticking out, a rose dress (drawn as a person, placed smaller).
const cHair = 'M-14 2C-16 -12 -8 -20 0 -20C8 -20 16 -12 14 2C10 -4 6 -8 0 -8C-6 -8 -10 -4 -14 2Z';
const cPlaits = [limb([[-12, 0, 6], [-22, 8, 6], [-28, 18, 5]]), limb([[12, 0, 6], [22, 8, 6], [28, 18, 5]])];
export function child({ mood = 'wow', arms = ARMS.table, upper = true } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 6, my: 13 });
  const head = {
    lines: [face, cHair, ...cPlaits],
    fine: ['M-27 16l4 -3M27 16l-4 -3', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.ochre, o: 0.9, d: `${cHair}${cPlaits[0]}Z${cPlaits[1]}Z` },
      { c: PAL.rose, o: 0.65, d: dot(-8.5, 12, 2.5) + dot(8.5, 12, 2.5) },
      ...m.washes,
    ],
    whites: [],
    fills: [...m.fills, dot(-27, 17, 2.4), dot(27, 17, 2.4)],
    glints: m.glints,
  };
  return person({ head, coat: PAL.rose, arms, upper });
}

// ---------------------------------------------------------------------------------------------
// THE SEA CAPTAIN: a big bushy grey beard, a red nose, a slate captain's cap with a black peak and
// a gold badge, a slate coat with gold buttons.
const kBeard = 'M-14 2C-18 14 -12 28 0 30C12 28 18 14 14 2C10 8 6 10 0 10C-6 10 -10 8 -14 2Z';
const kCap = 'M-15 -6C-17 -14 -12 -22 0 -23C12 -22 17 -14 15 -6Z';
const kPeak = 'M-16 -6C-6 -9 6 -9 18 -5C16 -1 6 -2 -2 -2C-10 -2 -15 -2 -16 -6Z';
const kBadge = oval(0, -14, 4, 3.4);
export function captain({ mood = 'oh', arms = ARMS.up, legs = LEGS.stand, upper = false } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 3, my: 11 });
  const head = {
    lines: [face, kBeard, kCap, kPeak],
    fine: [kBadge, 'M-8 18q2 4 0 8M8 18q-2 4 0 8M0 20l0 6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.35, d: face },
      { c: PAL.grey, o: 0.95, d: kBeard },
      { c: PAL.slate, o: 0.3, d: kBeard },
      { c: PAL.slate, o: 0.9, d: kCap },
      { c: PAL.ink, o: 0.75, d: kPeak },
      { c: PAL.ochre, o: 0.95, d: kBadge },
      { c: PAL.red, o: 0.7, d: oval(0, 6, 3.6, 3.2) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
  // the mouth sits in the beard: paint it over the grey
  const p = person({ head, coat: PAL.slate, arms, legs, upper, trousers: PAL.slate });
  p.washes.push({ c: PAL.ochre, o: 0.95, d: dot(-3, -76, 1.8) + dot(-3, -64, 1.8) + dot(-3, -52, 1.8) });
  return p;
}

// =============================================================================================
// A LITTLE GREY MAN (feet at 0,0, facing our right), about 76 tall to the tip of his hat: a long
// grey hood-like pointed hat flopping back, a round pink nose, a white beard, a grey coat down to his
// boots, and both arms reaching out to our right for the ham (hands at about (30, -36) and (30, -28)).
// =============================================================================================
const gHat = 'M-12 -46C-16 -58 -20 -70 -30 -78C-20 -78 -6 -70 4 -56C8 -52 10 -48 10 -46C2 -44 -6 -44 -12 -46Z';
const gFace = oval(0, -40, 11, 9);
const gBeard = 'M-10 -38C-14 -26 -8 -16 2 -14C10 -16 14 -26 10 -38C6 -34 -6 -34 -10 -38Z';
const gCoat = 'M-10 -30C-18 -20 -20 -8 -20 0L18 0C18 -8 16 -20 10 -30Z';
const gArms = [limb([[4, -26, 7], [16, -32, 6], [28, -36, 6]]), limb([[6, -22, 7], [18, -26, 6], [28, -28, 6]])];
const gBoots = 'M-12 0C-14 -4 -6 -5 -2 -2L-2 2L-14 2ZM6 0C6 -4 14 -4 18 -1L18 2L6 2Z';

export function greyMan({ mood = 'greedy' } = {}) {
  // the face marks go on top of the white beard (the mouth sits in it)
  const m = place(faceMarks({ mood, ex: 3.6, ey: -43, my: -35, r: 1.6, w: 3 }), 'translate(1 0)');
  return merge({
    lines: [gCoat, gHat, gFace, ...gArms, gBoots],
    fine: [gBeard, dot(30, -36, 3.6), dot(30, -28, 3.6)],
    washes: [
      { c: PAL.grey, o: 0.95, d: `${gCoat}${gHat}${gArms[0]}Z${gArms[1]}Z` },
      { c: PAL.slate, o: 0.45, d: `${gHat}` },
      { c: PAL.slate, o: 0.25, d: `${gCoat}${gArms[0]}Z${gArms[1]}Z` },
      { c: PAL.rose, o: 0.4, d: gFace },
      { c: PAL.rose, o: 0.85, d: oval(10, -38, 4, 3.4) + dot(30, -36, 3.6) + dot(30, -28, 3.6) },
      { c: PAL.ink, o: 0.6, d: gBoots },
    ],
    whites: [gBeard],
  }, m);
}

// =============================================================================================
// THINGS
// =============================================================================================

/** The ham (centre at 0,0), about 54 long: a plump pink-and-brown ham with a white bone to our right. */
export function ham() {
  const h = 'M-24 -2C-26 -16 -10 -22 6 -18C16 -15 20 -8 18 1C16 10 2 14 -10 12C-18 10 -23 6 -24 -2Z';
  const bone = limb([[16, -4, 6], [30, -10, 5]]);
  const knob = dot(31, -13, 3.6) + dot(33, -8, 3.6);
  return {
    lines: [h, bone],
    fine: [knob, 'M-16 -8q8 -6 18 -4M-14 2q10 -4 22 -2'],
    washes: [
      { c: PAL.terracotta, o: 0.85, d: h },
      { c: PAL.rose, o: 0.6, d: oval(10, -2, 8, 9) },
    ],
    whites: [`${bone}Z`, knob],
  };
}

/** A candle in a little holder (base centre at 0,0), about 36 tall with its flame. */
export function candle(h = 22) {
  const c = `M-4 0L-4 ${-h}L4 ${-h}L4 0Z`;
  const holder = 'M-9 0C-9 -3 9 -3 9 0C9 3 -9 3 -9 0Z';
  const flame = `M0 ${-h - 2}C-4 ${-h - 6} -3 ${-h - 11} 0 ${-h - 14}C3 ${-h - 11} 4 ${-h - 6} 0 ${-h - 2}Z`;
  return {
    lines: [c, holder],
    fine: [flame, `M0 ${-h}l0 -2`],
    washes: [
      { c: PAL.ochre, o: 0.35, d: dot(0, -h - 8, 12) },
      { c: PAL.ochre, o: 0.95, d: flame },
      { c: PAL.red, o: 0.4, d: flame },
      { c: PAL.slate, o: 0.5, d: holder },
    ],
    whites: [c],
  };
}

/** A round cake with pink icing (base centre at 0,0), about 30 across. */
export function cake() {
  const body = 'M-15 0L-15 -12C-15 -18 15 -18 15 -12L15 0C15 3 -15 3 -15 0Z';
  const icing = 'M-15 -12C-15 -18 15 -18 15 -12L15 -9C12 -6 10 -10 7 -7C4 -4 2 -9 -1 -7C-4 -4 -7 -9 -10 -6C-12 -4 -14 -7 -15 -9Z';
  return {
    lines: [body],
    fine: [icing],
    washes: [{ c: PAL.ochre, o: 0.75, d: body }, { c: PAL.rose, o: 0.9, d: icing }],
    fills: [dot(0, -18, 2.4)],
  };
}

/** A little wave crest line from x0 to x1 at y (n bumps). */
export function waves(x0, x1, y, n, h = 6) {
  const step = (x1 - x0) / n;
  let d = `M${f(x0)} ${f(y)}`;
  for (let i = 0; i < n; i++) d += `q${f(step / 2)} ${f(-h)} ${f(step)} 0`;
  return d;
}

/** Salt: a scatter of tiny grains (as fine marks) inside a box, deterministic. */
export function grains(x0, y0, x1, y1, n, seed) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0);
    const y = y0 + r() * (y1 - y0);
    d += `M${f(x)} ${f(y)}l${f(1 + r())} ${f(r() - 0.5)}`;
  }
  return d;
}

/** A fish (centre at 0,0, facing our right), about 44 long. */
export function fish(color = PAL.ochre) {
  const body = 'M-14 0C-8 -12 10 -14 22 0C10 14 -8 12 -14 0Z';
  const tail = 'M-12 0L-26 -10C-24 -4 -24 4 -26 10Z';
  const fin = 'M0 -10C4 -16 10 -16 12 -11';
  return {
    lines: [body, tail],
    fine: [fin, 'M10 -6C8 -2 8 2 10 6', 'M-2 -2l4 0M-6 3l4 0', 'M21 2q-2 1 -4 0'],
    washes: [{ c: color, o: 0.9, d: `${body}${tail}` }, { c: PAL.terracotta, o: 0.3, d: tail }],
    fills: [dot(15, -3, 2)],
    glints: [dot(14.5, -3.6, 0.6)],
  };
}
