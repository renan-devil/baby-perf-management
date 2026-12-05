import { PAL, rng, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Rapunzel: Rapunzel (rose dress, sky sash, long golden plait, a little rose in her hair), the Prince
// (red tunic, slate hose, little golden crown), the Enchantress (big black pointed hat, long nose,
// slate cloak), the husband, the prince's chestnut horse and the tall grey stone tower, shared by the
// ten pictures. Each is drawn once here and placed in each picture with a transform (place). The
// build only draws files named <n>.mjs, so this file is not a picture. Standing characters have their
// feet at y = 0 and look at us.

export { compose, place, merge, at, dot, oval, limb } from '../stone-soup/characters.mjs';

/** An arm along pts ([x, y, width] from the shoulder) with a round hand at its end. */
export function arm(pts, sleeve, o = 0.62, hand = 4.2, skin = PAL.rose) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: skin, o: 0.55, d: h }] };
}

/** A leg along pts with a little boot at its end, turned along the leg (toe to the side s). */
export function leg(pts, hose, boot = PAL.terracotta, s = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const deg = (Math.atan2(y - py, x - px) * 180) / Math.PI;
  const b = transformPath(oval(s * 2.5, 0, 6.5, 3.8), `translate(${x} ${y}) rotate(${f(deg - 90)})`);
  return { lines: [d, b], washes: [{ c: hose, o: 0.6, d: `${d}Z` }, { c: boot, o: 0.8, d: b }] };
}

/** Eyes, brows and mouth around a face centred at (0,0). */
export function face(mood = 'happy', ex = 4.5, my = 6) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const eyes = (r = 1.8) => {
    fills.push(dot(-ex, 0, r), dot(ex, 0, r));
    glints.push(dot(-ex - 0.5, -0.6, 0.55), dot(ex - 0.5, -0.6, 0.55));
  };
  const smile = `M-4.5 ${my - 0.5}q4.5 4.5 9 0`;
  if (mood === 'happy') {
    eyes();
    fine.push(smile);
  }
  if (mood === 'joy') {
    eyes(2);
    fine.push(`M-5.5 ${my - 1}q5.5 6 11 0`, `M${-ex - 3} -5q3 -2.5 6 0M${ex - 3} -5q3 -2.5 6 0`);
  }
  if (mood === 'kind') fine.push(`M${-ex - 3} 0q3 -3 6 0M${ex - 3} 0q3 -3 6 0`, smile);
  if (mood === 'sing') {
    fine.push(`M${-ex - 3} 0q3 -3 6 0M${ex - 3} 0q3 -3 6 0`, oval(0, my + 1, 2.6, 3));
    washes.push({ c: PAL.red, o: 0.6, d: oval(0, my + 1, 2.6, 3) });
  }
  if (mood === 'surprised' || mood === 'oops') {
    eyes(2);
    fine.push(oval(0, my + 1.5, 2.4, 2.8), `M${-ex - 3} -6q3 -2.5 6 0M${ex - 3} -6q3 -2.5 6 0`);
  }
  if (mood === 'closed') fine.push(`M${-ex - 3} 0.5q3 2 6 0M${ex - 3} 0.5q3 2 6 0`, `M-3 ${my + 1}q3 1.2 6 0`, `M${-ex - 3} -6q3 -2.5 6 -0.5M${ex - 3} -6.5q3 -2 6 0.5`);
  if (mood === 'look') {
    eyes();
    fine.push(`M-3 ${my}q3 2.5 6 0`);
  }
  return { fine, fills, glints, washes };
}

const cheeks = (x = 6.5, y = 5, r = 2.3) => ({ c: PAL.rose, o: 0.7, d: dot(-x, y, r) + dot(x, y, r) });

/** A little five-petal flower (centre at x,y). */
export function flower(x, y, r = 3, c = PAL.rose) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    petals += dot(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.75);
  }
  return { fine: [petals], washes: [{ c, o: 0.8, d: petals }, { c: PAL.ochre, o: 0.9, d: dot(x, y, r * 0.55) }] };
}

// ---------------------------------------------------------------------------------------------
// Rapunzel's head (centre of the face at 0,0). hair 'long': golden hair down behind her shoulders
// (the plait comes out of it on her left, at R_PLAIT); 'short': the bob she has once it is cut.
export const R_PLAIT = [11, 12];
const rFace = oval(0, 0, 11.5, 12);
const rHairLong = 'M-12 4C-14 -8 -8 -16 0 -16C8 -16 14 -8 12 4C14 10 15 16 13 20C11 14 10 6 10 0C7 -3 4 -6 1 -11C-1 -6 -6 -3 -10 0C-10 6 -11 14 -13 20C-15 16 -14 10 -12 4Z';
const rHairShort = 'M-13 9C-16 -6 -8 -16 0 -16C8 -16 16 -6 13 9C11 10 9 7 10 0C7 -3 4 -6 1 -11C-1 -6 -6 -3 -10 0C-9 7 -11 10 -13 9Z';
const rStrands = 'M-4 -13C-7 -10 -9 -6 -10 -1M4 -13C7 -10 9 -6 10 -1';

export function rapunzelHead({ mood = 'happy', hair = 'long' } = {}) {
  const h = hair === 'long' ? rHairLong : rHairShort;
  return merge(
    {
      lines: [rFace],
      fine: [h, rStrands],
      washes: [{ c: PAL.ochre, o: 0.85, d: h }, { c: PAL.rose, o: 0.28, d: rFace }, cheeks()],
    },
    face(mood),
    flower(-10, -12, 2.6, PAL.red),
  );
}

// Rapunzel standing (feet at 0,0), about 120 tall, head at (0, -92).
export const R_HEAD = [0, -92];
const rDress = 'M-10 -80C-17 -70 -24 -40 -30 -6C-10 -1 10 -1 30 -6C24 -40 17 -70 10 -80';
const rSash = 'M-14 -62C-5 -58 5 -58 14 -62L14 -56C5 -52 -5 -52 -14 -56Z';
const rFeet = [oval(-9, -2, 5.5, 3), oval(9, -2, 5.5, 3)];
export const R_ARMS = {
  down: [
    [[-11, -76, 7], [-18, -60, 6.5], [-21, -44, 6]],
    [[11, -76, 7], [18, -60, 6.5], [21, -44, 6]],
  ],
};

export function rapunzel({ mood = 'happy', hair = 'long', arms = R_ARMS.down, tilt = 0 } = {}) {
  return merge(
    {
      lines: [rDress, ...rFeet],
      fine: [rSash, 'M-6 -52C-10 -36 -12 -22 -15 -6M6 -52C10 -36 12 -22 15 -6'],
      washes: [
        { c: PAL.rose, o: 0.6, d: `${rDress}C4 -82 -4 -82 -10 -80Z` },
        { c: PAL.sky, o: 0.85, d: rSash },
        { c: PAL.terracotta, o: 0.7, d: rFeet.join('') },
      ],
    },
    ...arms.map((a) => arm(a, PAL.rose, 0.55)),
    place(rapunzelHead({ mood, hair }), `translate(${R_HEAD[0]} ${R_HEAD[1]}) rotate(${tilt})`),
  );
}

// Rapunzel sitting on her stool (feet at 0,0), head at (0, -74).
export const RS_HEAD = [0, -74];
const rsDress = 'M-10 -62C-18 -52 -28 -30 -34 -8C-12 -3 12 -3 34 -8C28 -30 18 -52 10 -62';
const rsSash = 'M-14 -46C-5 -42 5 -42 14 -46L15 -40C5 -36 -5 -36 -15 -40Z';
export function rapunzelSitting({ mood = 'happy', hair = 'long', arms, tilt = 0 } = {}) {
  return merge(
    {
      lines: [rsDress, oval(-9, -2, 5.5, 3), oval(9, -2, 5.5, 3), 'M-28 -6L-30 0M28 -6L30 0'],
      fine: [rsSash],
      washes: [
        { c: PAL.rose, o: 0.6, d: `${rsDress}C4 -64 -4 -64 -10 -62Z` },
        { c: PAL.sky, o: 0.85, d: rsSash },
        { c: PAL.terracotta, o: 0.7, d: oval(-9, -2, 5.5, 3) + oval(9, -2, 5.5, 3) },
        { c: PAL.ochre, o: 0.6, d: 'M-30 -7L-31 0L-27 0L-26 -6ZM30 -7L31 0L27 0L26 -6Z' },
      ],
    },
    ...arms.map((a) => arm(a, PAL.rose, 0.55)),
    place(rapunzelHead({ mood, hair }), `translate(${RS_HEAD[0]} ${RS_HEAD[1]}) rotate(${tilt})`),
  );
}

// Rapunzel at her window, seen from the waist up: the sill is at y = 0, head at (0, -34).
// arms 'sill' (folded on the sill) or 'sing' (hands clasped under her chin).
export const RB_HEAD = [0, -34];
export const RB_PLAIT = [R_PLAIT[0], R_PLAIT[1] - 34];
export function rapunzelBust({ mood = 'happy', arms = 'sill', tilt = 0 } = {}) {
  const a =
    arms === 'sill'
      ? [
          [[-13, -19, 6], [-16, -10, 5.5], [-12, -2, 5]],
          [[13, -19, 6], [16, -10, 5.5], [12, -2, 5]],
        ]
      : [
          [[-13, -19, 6], [-14, -10, 5.5], [-3, -14, 5]],
          [[13, -19, 6], [14, -10, 5.5], [3, -14, 5]],
        ];
  return merge(
    {
      lines: [],
      fine: ['M-9 -22C-4 -18 4 -18 9 -22', 'M-14 -6C-5 -3 5 -3 14 -6'],
      washes: [{ c: PAL.rose, o: 0.6, d: 'M-9 -22C-15 -18 -18 -9 -19 0L19 0C18 -9 15 -18 9 -22C4 -24 -4 -24 -9 -22Z' }],
    },
    ...a.map((p) => arm(p, PAL.rose, 0.55, 3.8)),
    place(rapunzelHead({ mood }), `translate(${RB_HEAD[0]} ${RB_HEAD[1]}) rotate(${tilt})`),
  );
}

/** Points along a cubic Bézier (for plaits and ropes). */
export function bez([x0, y0], [x1, y1], [x2, y2], [x3, y3], n = 16) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    out.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
  }
  return out;
}

/** Rapunzel's golden plait along the points pts (from her head), w wide, with a sky bow and a tuft at its end. */
export function plait(pts, w = 7, { bow = true, tuft = true } = {}) {
  const n = pts.length;
  const outline = limb(pts.map(([x, y], i) => [x, y, w * (1 - (0.3 * i) / (n - 1))]));
  let marks = '';
  for (let i = 1; i < n - 1; i++) {
    const [x, y] = pts[i];
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i + 1];
    const l = Math.hypot(bx - ax, by - ay) || 1;
    const [tx, ty] = [(bx - ax) / l, (by - ay) / l];
    const hw = (w * (1 - (0.3 * i) / (n - 1))) / 2 - 0.6;
    const k = Math.min(2.6, hw * 0.8);
    marks += `M${f(x - ty * hw - tx * k)} ${f(y + tx * hw - ty * k)}L${f(x + tx * k * 0.3)} ${f(y + ty * k * 0.3)}L${f(x + ty * hw - tx * k)} ${f(y - tx * hw - ty * k)}`;
  }
  const out = { lines: [outline], fine: [marks], washes: [{ c: PAL.ochre, o: 0.85, d: `${outline}Z` }] };
  const [ex, ey] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(ex - px, ey - py);
  const [tx, ty] = [(ex - px) / l, (ey - py) / l];
  const pt = (s, t) => `${f(ex + tx * s - ty * t)} ${f(ey + ty * s + tx * t)}`;
  if (tuft) {
    const d = `M${pt(0, -2)}Q${pt(6, -4)} ${pt(10, -6)}M${pt(0, 0)}Q${pt(7, 0)} ${pt(11, 1)}M${pt(0, 2)}Q${pt(6, 4)} ${pt(9, 7)}`;
    out.fine.push(d);
    out.washes.push({ c: PAL.ochre, o: 0.8, d: `M${pt(0, -3)}L${pt(10, -6)}L${pt(11, 1)}L${pt(9, 7)}L${pt(0, 3)}Z` });
  }
  if (bow) {
    const b = `M${pt(-2, 0)}L${pt(-7, -8)}L${pt(2, -7)}ZM${pt(-2, 0)}L${pt(-7, 8)}L${pt(2, 7)}Z`;
    out.fine.push(b);
    out.washes.push({ c: PAL.sky, o: 0.9, d: b });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// The Prince's head (centre of the face at 0,0): chestnut hair, a little golden crown.
const pFace = oval(0, 0, 11, 12);
const pHair = 'M-12 1C-13 -10 -7 -15 0 -15C7 -15 13 -10 12 1C10 -4 8 -6 6 -8C3 -5 -2 -6 -4 -9C-6 -6 -9 -3 -12 1Z';
export const CROWN = 'M-8 -13L-10 -25L-4 -18L0 -27L4 -18L10 -25L8 -13Z';
export function princeHead({ mood = 'happy' } = {}) {
  return merge(
    {
      lines: [pFace, CROWN],
      fine: [pHair],
      washes: [
        { c: PAL.terracotta, o: 0.85, d: pHair },
        { c: PAL.rose, o: 0.28, d: pFace },
        cheeks(6, 5, 2),
        { c: PAL.ochre, o: 0.95, d: CROWN },
        { c: PAL.red, o: 0.9, d: dot(0, -17, 1.6) },
      ],
    },
    face(mood),
  );
}

// The Prince standing (feet at 0,0), about 128 tall, head at (0, -100): red tunic with an ochre belt,
// slate hose and terracotta boots.
export const P_HEAD = [0, -100];
const pTunic = 'M-12 -87C-18 -78 -21 -60 -23 -42C-8 -38 8 -38 23 -42C21 -60 18 -78 12 -87';
const pBelt = 'M-19 -62C-6 -59 6 -59 19 -62L19 -57C6 -54 -6 -54 -19 -57Z';
const pCollar = 'M-12 -87C-6 -82 6 -82 12 -87';
export const P_ARMS = {
  down: [
    [[-13, -83, 7.5], [-21, -66, 7], [-24, -50, 6.5]],
    [[13, -83, 7.5], [21, -66, 7], [24, -50, 6.5]],
  ],
  // reaching forward, feeling the way (both hands out in front, a little apart)
  feel: [
    [[-13, -83, 7.5], [-29, -80, 7], [-44, -70, 6.5]],
    [[13, -83, 7.5], [31, -88, 7], [48, -86, 6.5]],
  ],
};
export const P_LEGS = {
  stand: [
    [[-7, -42, 9], [-7, -22, 8.5], [-7, -5, 8]],
    [[7, -42, 9], [7, -22, 8.5], [7, -5, 8]],
  ],
  walk: [
    [[-7, -42, 9], [-11, -22, 8.5], [-15, -5, 8]],
    [[7, -42, 9], [10, -22, 8.5], [11, -5, 8]],
  ],
};

export function prince({ mood = 'happy', arms = P_ARMS.down, legs = P_LEGS.stand, tilt = 0, colours = {} } = {}) {
  const { tunic = PAL.red, hose = PAL.slate, head = princeHead({ mood }) } = colours;
  return merge(
    ...legs.map((l, i) => leg(l, hose, PAL.terracotta, i ? 1 : -1)),
    {
      lines: [pTunic],
      fine: [pBelt, pCollar],
      washes: [{ c: tunic, o: 0.7, d: `${pTunic}C4 -89 -4 -89 -12 -87Z` }, { c: PAL.ochre, o: 0.85, d: pBelt }],
    },
    ...arms.map((a) => arm(a, tunic, 0.7)),
    place(head, `translate(${P_HEAD[0]} ${P_HEAD[1]}) rotate(${tilt})`),
  );
}

// ---------------------------------------------------------------------------------------------
// The husband's head (centre at 0,0): dark tousled hair and a big moustache. He wears the Prince's
// shape of tunic, in green, with grey hose.
const hHair = 'M-12 0C-14 -10 -7 -15 0 -14C7 -15 14 -10 12 0C10 -6 8 -4 6 -8C4 -4 0 -6 -1 -9C-3 -5 -7 -5 -12 0Z';
const hTache = 'M0 3.5C-3 2 -7 3 -8 6C-5 5 -2 6 0 5C2 6 5 5 8 6C7 3 3 2 0 3.5Z';
export function husbandHead({ mood = 'surprised' } = {}) {
  const m = face(mood, 4.5, 8);
  return merge(
    {
      lines: [pFace],
      fine: [hHair, hTache],
      washes: [{ c: PAL.ink, o: 0.55, d: hHair }, { c: PAL.rose, o: 0.3, d: pFace }, { c: PAL.ink, o: 0.6, d: hTache }, cheeks(6.5, 4, 2)],
    },
    m,
  );
}
export const husband = (opts = {}) => prince({ ...opts, colours: { tunic: PAL.green, hose: PAL.grey, head: husbandHead({ mood: opts.mood }) } });

// ---------------------------------------------------------------------------------------------
// The Enchantress's head (centre of the face at 0,0): a long pointy nose, straggly grey hair and a
// big black pointed hat with a crooked tip. mood 'stern' or 'cross' (comic-cross, not frightening).
export const HAT = 'M-14 -13C-10 -30 -3 -46 6 -60C9 -64 14 -62 11 -57C5 -46 9 -28 14 -13Z';
export const BRIM = oval(0, -12, 28, 5.5);
const eFace = oval(0, 0, 11, 12);
const eNose = 'M1 -3C5 1 13 8 21 11C14 14 6 11 1 6';
const eHair = 'M-11 -6C-15 2 -16 12 -13 21M-10 -2C-17 6 -19 15 -18 22M11 -6C15 2 16 12 13 21M10 -2C17 6 19 15 18 22';
const eHairFill = 'M-11 -6C-15 2 -16 12 -13 21L-18 22C-19 15 -17 6 -11 -6ZM11 -6C15 2 16 12 13 21L18 22C19 15 17 6 11 -6Z';
export function enchantressHead({ mood = 'stern' } = {}) {
  const fine = [eHair, eNose];
  const fills = [dot(-5, -1, 1.8), dot(4, -1, 1.8)];
  if (mood === 'cross') fine.push('M-9 -8L-2 -5M9 -8L2 -5', 'M-7 8.5q1.5 -2 3 0q1.5 2 3 0q1.5 -2 3 0');
  else fine.push('M-9 -6.5L-2 -5.5M9 -6.5L2 -5.5', 'M-7 8.5L-1 8');
  return {
    lines: [eFace, HAT, BRIM],
    fine,
    fills,
    glints: [dot(-5.5, -1.6, 0.5), dot(3.5, -1.6, 0.5)],
    washes: [
      { c: PAL.grey, o: 0.6, d: eHairFill },
      { c: PAL.green, o: 0.18, d: eFace },
      { c: PAL.rose, o: 0.28, d: eFace },
      { c: PAL.rose, o: 0.55, d: `${eNose}Z` },
      { c: PAL.ink, o: 0.85, d: HAT + BRIM },
      { c: PAL.slate, o: 0.9, d: 'M-12.5 -17C-5 -15 5 -15 12.5 -17L12 -21C5 -19 -5 -19 -11.5 -21Z' },
    ],
  };
}

// The Enchantress standing (feet at 0,0), head at (0, -96): a long slate cloak down to the ground.
export const E_HEAD = [0, -96];
const eCloak = 'M-11 -84C-24 -62 -34 -32 -38 -4C-12 2 12 2 38 -4C34 -32 24 -62 11 -84';
export const E_ARMS = {
  hips: [
    [[-13, -80, 8], [-30, -64, 7.5], [-18, -50, 7]],
    [[13, -80, 8], [30, -64, 7.5], [18, -50, 7]],
  ],
};
export function enchantress({ mood = 'stern', arms = E_ARMS.hips, tilt = 0 } = {}) {
  return merge(
    {
      lines: [eCloak, 'M-14 -1C-14 3 -6 3 -4 1M14 -1C14 3 6 3 4 1'],
      fine: ['M-4 -80C-6 -56 -8 -30 -10 -2M4 -80C6 -56 8 -30 10 -2'],
      washes: [{ c: PAL.slate, o: 0.7, d: `${eCloak}C4 -86 -4 -86 -11 -84Z` }],
    },
    ...arms.map((a) => arm(a, PAL.slate, 0.7, 4.2)),
    place(enchantressHead({ mood }), `translate(${E_HEAD[0]} ${E_HEAD[1]}) rotate(${tilt})`),
  );
}

// ---------------------------------------------------------------------------------------------
// The tall stone tower (base centre at 0,0, h high): a narrow grey shaft (52 wide) with no door and no
// stairs, a wider round room at the top (76 wide) with one big arched window (centre TOWER_WIN(h), sill
// at WIN_SILL(h)), a slate cone roof and a red pennant. win: 'empty' (dark inside) or 'open' (paper
// inside: someone is at the window). clear: [x0, x1], a band of the shaft kept free of stones and ivy
// (where the plait hangs).
export const TOWER_WIN = (h) => [0, -h + 34];
export const WIN_SILL = (h) => [0, -h + 60];
export function tower({ h = 220, win = 'empty', seed = 5, ivy = true, clear = [99, 99], pennant = true } = {}) {
  const T = -h;
  const c0 = T + 86; // where the shaft meets the corbels
  const c1 = T + 70; // underside of the top room
  const [, wy] = TOWER_WIN(h);
  const sy = wy + 26;
  const shaftL = `M-26 0C-25.5 ${f(c0 * 0.5)} -24.5 ${f(c0 * 0.85)} -24 ${c0}L-38 ${c1}L-38 ${T}`;
  const shaftR = `M26 0C25.5 ${f(c0 * 0.5)} 24.5 ${f(c0 * 0.85)} 24 ${c0}L38 ${c1}L38 ${T}`;
  const outline = `M-26 0C-25.5 ${f(c0 * 0.5)} -24.5 ${f(c0 * 0.85)} -24 ${c0}L-38 ${c1}L-38 ${T}L38 ${T}L38 ${c1}L24 ${c0}C24.5 ${f(c0 * 0.85)} 25.5 ${f(c0 * 0.5)} 26 0Z`;
  const band = `M-38 ${c1}L38 ${c1}M-30 ${c1 + 8}l0 -8M-20 ${c1 + 4}l0 -4M20 ${c1 + 4}l0 -4M30 ${c1 + 8}l0 -8M-24 ${c0}L24 ${c0}`;
  const roof = `M-46 ${T}C-31 ${T - 16} -12 ${T - 38} 0 ${T - 56}C12 ${T - 38} 31 ${T - 16} 46 ${T}C16 ${T + 5} -16 ${T + 5} -46 ${T}Z`;
  const pole = `M0 ${T - 56}L0 ${T - 74}`;
  const flag = `M0 ${T - 74}C6 ${T - 78} 10 ${T - 70} 18 ${T - 72}C14 ${T - 66} 8 ${T - 64} 0 ${T - 63}Z`;
  const window = `M-19 ${sy}L-19 ${wy - 10}C-19 ${wy - 34} 19 ${wy - 34} 19 ${wy - 10}L19 ${sy}`;
  const winShape = `${window}Z`;
  const sill = `M-24 ${sy}L24 ${sy}L23 ${sy + 5}L-23 ${sy + 5}Z`;
  const r = rng(seed);
  let stones = '';
  for (let y = -12; y > c0 + 6; y -= 15) {
    for (let k = 0; k < 2; k++) {
      const x = -22 + k * 22 + r() * 8;
      const w = 8 + r() * 5;
      if (x + w > clear[0] && x < clear[1]) continue;
      stones += `M${f(x)} ${f(y)}q${f(w / 2)} ${f(-1 - r())} ${f(w)} 0l${f(r() - 0.5)} ${f(-8 - r() * 3)}`;
    }
  }
  for (const [x, y] of [[-34, T + 14], [26, T + 30], [-34, T + 46], [24, T + 58]]) stones += `M${x} ${y}q4 -1 8 0`;
  let tiles = '';
  for (let i = 1; i <= 3; i++) {
    const y = T - i * 13;
    const half = 42 * (1 - (i * 13) / 56);
    tiles += `M${f(-half)} ${y + 2}q${f(half)} 5 ${f(2 * half)} 0`;
  }
  const out = {
    lines: [shaftL, shaftR, roof, window, sill, ...(pennant ? [pole] : [])],
    fine: [band, stones, tiles, ...(pennant ? [flag] : [])],
    washes: [
      { c: PAL.grey, o: 0.55, d: `${outline}${winShape}`, rule: 'evenodd' },
      { c: PAL.slate, o: 0.75, d: roof },
      ...(pennant ? [{ c: PAL.red, o: 0.85, d: flag }] : []),
      { c: PAL.grey, o: 0.5, d: sill },
    ],
  };
  out.washes.push(win === 'empty' ? { c: PAL.slate, o: 0.85, d: winShape } : { c: PAL.ochre, o: 0.22, d: winShape });
  if (ivy) {
    const leaves = [[-24, -12], [-20, -26], [-26, -38], [-18, -50], [-23, -62], [18, -10], [22, -24], [17, -34]].filter(
      ([x]) => x + 6 < clear[0] || x - 2 > clear[1],
    );
    const stems = ['M-24 0C-20 -20 -26 -40 -20 -66', 'M22 0C18 -14 24 -26 20 -38'].filter((d, i) => (i ? 18 > clear[1] || 24 < clear[0] : -18 < clear[0] || -26 > clear[1]));
    const d = leaves.map(([x, y]) => `M${x} ${y}c-3 -4 2 -8 5 -5c3 3 -1 7 -5 5Z`).join('');
    out.fine.push(...stems, d);
    out.washes.push({ c: PAL.green, o: 0.8, d });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// A round leafy tree and a little fir (base at 0,0), for the forest.
export function tree(s = 1) {
  const crown = 'M-30 -52C-46 -58 -44 -88 -24 -92C-20 -112 12 -116 22 -98C42 -98 48 -70 32 -60C30 -46 10 -42 0 -48C-10 -42 -26 -44 -30 -52Z';
  const trunk = 'M-5 0C-4 -16 -5 -34 -4 -50M5 0C4 -16 5 -34 4 -50';
  const t = `scale(${s})`;
  return {
    lines: [transformPath(crown, t), transformPath(trunk, t)],
    fine: [transformPath(`M-14 -70c3 -4 8 -4 10 0M10 -82c3 -4 8 -4 10 0M-2 -60c3 -4 8 -4 10 0`, t)],
    washes: [
      { c: PAL.green, o: 0.65, d: transformPath(crown, t) },
      { c: PAL.terracotta, o: 0.55, d: transformPath('M-5 0C-4 -16 -5 -34 -4 -50L4 -50C5 -34 4 -16 5 0Z', t) },
    ],
  };
}
export function fir(s = 1) {
  const d = 'M0 -96L-14 -66L-7 -66L-22 -38L-12 -38L-28 -10L28 -10L12 -38L22 -38L7 -66L14 -66Z';
  const t = `scale(${s})`;
  return {
    lines: [transformPath(d, t), transformPath('M-3 -10L-3 0M3 -10L3 0', t)],
    washes: [{ c: PAL.green, o: 0.75, d: transformPath(d, t) }, { c: PAL.slate, o: 0.25, d: transformPath(d, t) }],
  };
}

// ---------------------------------------------------------------------------------------------
// The Prince's chestnut horse, seen from the side, facing left (hooves at y = 0, about 120 tall).
// The saddle top is at H_SADDLE.
export const H_SADDLE = [4, -80];
export const H_MOUTH = [-60, -84];
const hBody =
  'M38 -64C40 -77 26 -81 8 -79C-6 -79 -16 -81 -22 -87C-28 -97 -34 -107 -40 -111C-46 -113 -51 -109 -55 -102C-59 -96 -65 -90 -67 -86C-69 -81 -64 -77 -58 -79C-52 -81 -47 -83 -43 -84C-39 -78 -37 -70 -37 -62C-37 -50 -25 -44 -11 -44L20 -44C32 -44 38 -52 38 -64Z';
const hLegs = [
  [[-28, -50, 8], [-30, -26, 6.5], [-29, -3, 6]],
  [[-16, -48, 8], [-14, -26, 6.5], [-16, -3, 6]],
  [[18, -50, 9], [22, -28, 6.5], [20, -3, 6]],
  [[30, -52, 9], [33, -28, 6.5], [32, -3, 6]],
];
const hMane = 'M-40 -111C-34 -107 -28 -97 -22 -87C-17 -88 -15 -92 -17 -95C-13 -97 -19 -101 -21 -103C-17 -107 -23 -111 -27 -113C-25 -117 -32 -119 -36 -118C-38 -116 -40 -114 -40 -111Z';
const hTail = 'M37 -68C50 -68 56 -54 52 -36C48 -42 46 -48 44 -54C44 -46 42 -40 38 -36C40 -46 40 -56 37 -62Z';
const hSaddle = 'M-10 -78C-6 -86 14 -86 18 -78C12 -74 -4 -74 -10 -78Z';
const hCloth = 'M-12 -78L-14 -60L20 -60L18 -78';
export function horse() {
  const legs = hLegs.map((p) => limb(p));
  const hooves = hLegs.map((p) => {
    const [x, y] = p[p.length - 1];
    return `M${x - 4} ${y - 1}L${x + 4} ${y - 1}L${x + 4} ${y + 3}L${x - 4} ${y + 3}Z`;
  });
  return {
    lines: [hBody, ...legs, 'M-42 -110L-41 -121L-36 -110', hTail],
    fine: [hMane, hCloth, hSaddle, 'M-62 -86c2 -1 3 0 3 2', 'M-56 -98L-30 -86'],
    fills: [dot(-49, -100, 1.8), ...hooves],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: hBody + legs.map((d) => `${d}Z`).join('') },
      { c: PAL.ink, o: 0.55, d: hMane + hTail },
      { c: PAL.sky, o: 0.75, d: `${hCloth}Z` },
      { c: PAL.red, o: 0.8, d: hSaddle },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Little things: a songbird flying (centre 0,0, facing right), a music note, a skein of silk, the silk
// ladder, the Enchantress's huge scissors, a bramble bush, a crescent moon and a star.
export function bird(c = PAL.sky) {
  const body = 'M-8 1C-8 -5 -2 -7 3 -6C6 -9 11 -8 12 -4L16 -3L12 -1C11 4 4 6 -2 5C-5 5 -10 7 -14 5C-10 4 -9 3 -8 1Z';
  const wing = 'M-2 -4C-6 -14 0 -18 6 -16C4 -12 3 -8 3 -5';
  return { lines: [body], fine: [wing], fills: [dot(8.5, -5, 1)], washes: [{ c, o: 0.75, d: body + `${wing}Z` }] };
}
export const note = (x, y, s = 1) => {
  const t = `translate(${x} ${y}) scale(${s})`;
  return { fills: [transformPath('M-3 0C-3 -3 3 -3 3 -1C3 2 -3 3 -3 0Z', t)], fine: [transformPath('M2.6 -1L2.6 -14C5 -12 8 -10 8 -6', t)] };
};
export function skein(c = PAL.sky) {
  const loop = 'M-13 0C-13 -9 13 -9 13 0C13 9 -13 9 -13 0Z';
  const inner = 'M-7 0C-7 -3 7 -3 7 0C7 3 -7 3 -7 0Z';
  return {
    lines: [loop],
    fine: [inner, 'M-3 -7L1 7M1 -7L-3 7'],
    washes: [{ c, o: 0.85, d: loop + inner, rule: 'evenodd' }],
  };
}
/** The silk ladder: two rails along the point lists a and b, with a rung every step points. */
export function ladder(a, b, c = PAL.sky, step = 2) {
  const line = (p) => `M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`;
  let rungs = '';
  for (let i = 1; i < a.length; i += step) rungs += `M${f(a[i][0])} ${f(a[i][1])}L${f(b[i][0])} ${f(b[i][1])}`;
  const band = `${line(a)}L${[...b].reverse().map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
  return { lines: [line(a), line(b)], fine: [rungs], washes: [{ c, o: 0.4, d: band }] };
}
export function scissors(open = 16) {
  const blade = 'M4 -3.5C-18 -6 -44 -6 -66 -1C-44 3 -18 3.5 4 3.5Z';
  const loop = oval(22, 0, 10, 7);
  const handle = 'M4 -3L13 -3M4 3L13 3';
  const half = (a) => ({ b: transformPath(blade, `rotate(${a})`), h: transformPath(loop + handle, `rotate(${-a})`) });
  const u = half(-open / 2);
  const d = half(open / 2);
  return {
    lines: [u.b, d.b, u.h, d.h],
    fine: ['M-10 -2L-50 -3'],
    fills: [dot(0, 0, 2.4)],
    washes: [{ c: PAL.grey, o: 0.75, d: u.b + d.b }, { c: PAL.sky, o: 0.35, d: u.b + d.b }, { c: PAL.red, o: 0.85, d: transformPath(loop, `rotate(${open / 2})`) + transformPath(loop, `rotate(${-open / 2})`) }],
  };
}
export function bramble() {
  const blob = 'M-86 0C-102 -18 -94 -52 -62 -58C-52 -84 -10 -92 10 -76C34 -92 78 -78 80 -50C100 -38 98 -8 82 0Z';
  const r = rng(9);
  let thorns = '';
  const stems = 'M-70 -10C-60 -40 -30 -60 0 -66M-40 -4C-30 -30 10 -50 50 -56M20 -8C40 -28 60 -36 80 -30M-80 -30C-70 -46 -60 -52 -46 -54';
  for (let i = 0; i < 22; i++) {
    const x = -78 + r() * 150;
    const y = -8 - r() * 62;
    thorns += `M${f(x)} ${f(y)}l${f(3 + r() * 2)} ${f(-3 - r() * 2)}`;
  }
  const berries = [];
  for (const [x, y] of [[-60, -30], [-30, -56], [10, -40], [46, -60], [60, -22], [-10, -18], [30, -12], [-70, -44]]) berries.push(dot(x, y, 3.2), dot(x + 3, y + 2, 2.6));
  return merge(
    {
      lines: [blob],
      fine: [stems, thorns],
      fills: berries,
      washes: [{ c: PAL.green, o: 0.7, d: blob }, { c: PAL.slate, o: 0.18, d: blob }],
    },
    flower(-44, -62, 3.4, PAL.rose),
    flower(28, -72, 3.4, PAL.rose),
    flower(68, -42, 3.4, PAL.rose),
    flower(-82, -18, 3.2, PAL.rose),
  );
}
export const moon = (x, y, r = 12) => `M${x} ${y - r}C${x - r * 1.4} ${y - r * 0.6} ${x - r * 1.2} ${y + r} ${x + r * 0.4} ${y + r * 0.9}C${x - r * 0.5} ${y + r * 0.3} ${x - r * 0.6} ${y - r * 0.6} ${x} ${y - r}Z`;
export const star = (x, y, s = 4) => `M${x} ${y - s}L${x + s * 0.3} ${y - s * 0.3}L${x + s} ${y}L${x + s * 0.3} ${y + s * 0.3}L${x} ${y + s}L${x - s * 0.3} ${y + s * 0.3}L${x - s} ${y}L${x - s * 0.3} ${y - s * 0.3}Z`;

/** A head of lettuce (rapunzel), base centre at 0,0. */
export function lettuce(s = 1) {
  const t = `scale(${s})`;
  const d = 'M-12 0C-17 -6 -13 -15 -5 -14C-2 -20 8 -19 10 -12C17 -9 16 0 11 1C4 3 -6 3 -12 0Z';
  const veins = 'M-1 0C-2 -5 -2 -9 -4 -12M2 0C4 -4 5 -8 8 -11M-6 -1C-9 -4 -10 -7 -12 -8';
  return {
    lines: [transformPath(d, t)],
    fine: [transformPath(veins, t)],
    washes: [{ c: PAL.green, o: 0.8, d: transformPath(d, t) }],
  };
}
