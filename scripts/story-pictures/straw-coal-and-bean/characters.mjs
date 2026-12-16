import { PAL, rays } from '../lib.mjs';
import { compose, dot, limb, oval, place } from '../stone-soup/characters.mjs';

// The Straw, the Coal and the Bean: the three friends, shared by the two pictures. Each is drawn
// once here and placed in each picture with a transform (place). They stand with their feet at
// y = 0, face us and walk to the right. The build only draws files named <n>.mjs, so this file is
// not a picture.

export { compose, dot, limb, oval, place };

const hand = (x, y) => dot(x, y, 2.3);

/** Stick arms and legs: lines from the body to little round hands, legs ending in short feet. */
function sticks(arms, legs) {
  const lines = [];
  const fine = [];
  for (const [x0, y0, x1, y1] of arms) {
    lines.push(`M${x0} ${y0}L${x1} ${y1}`);
    fine.push(hand(x1, y1));
  }
  for (const [x0, y0, x1, y1, fx] of legs) lines.push(`M${x0} ${y0}L${x1} ${y1}l${fx} 0`);
  return { lines, fine };
}

/** Eyes (dots, looking dx to the side) and a mouth: 'smile', or 'oh' (a small round "o"). */
function face({ ex1, ex2, ey, r, dx, mx, my, w, mouth = 'smile' }) {
  const fills = [dot(ex1 + dx, ey, r), dot(ex2 + dx, ey, r)];
  const glints = [dot(ex1 + dx - r * 0.35, ey - r * 0.4, r * 0.3), dot(ex2 + dx - r * 0.35, ey - r * 0.4, r * 0.3)];
  const fine = [];
  if (mouth === 'oh') fills.push(oval(mx, my + 1, w * 0.35, w * 0.45));
  else fine.push(`M${mx - w} ${my}q${w} ${w * 0.8} ${2 * w} 0`);
  return { fills, glints, fine };
}

// ---------------------------------------------------------------------------------------------
// The Straw: a thin golden stalk with two little joints and a frayed tip like a tuft of hair.
const STALK = 'M-6 -22C-7.5 -60 -7.5 -92 -6.5 -116M6 -22C7.5 -60 7.5 -92 6.5 -116M-6 -22C-2 -20 2 -20 6 -22M-6.5 -116C-2 -118 2 -118 6.5 -116';
const STALK_FILL = 'M-6 -22C-7.5 -60 -7.5 -92 -6.5 -116C-2 -118 2 -118 6.5 -116C7.5 -92 7.5 -60 6 -22C2 -20 -2 -20 -6 -22Z';
const TIPS = 'M-5.5 -116.5l-5 -10M-2 -117.5l-1.5 -12M2 -117.5l1.5 -12.5M5.5 -116.5l5 -9.5';
const JOINTS = 'M-7 -46q7 2.6 14 0M-7.3 -76q7.3 2.6 14.6 0';
const STREAKS = 'M-2.4 -28C-2.8 -50 -2.8 -68 -2.6 -84M2.6 -30C2.9 -48 2.9 -62 2.8 -70';

/**
 * The Straw. pose 'walk' (striding to the right, arms swinging) or 'stretch' (legs together, arms
 * straight up over her head: lying down, she reaches across the brook). mouth 'smile' or 'oh'.
 */
export function straw({ pose = 'walk', look = 1, mouth = 'smile' } = {}) {
  const walk = pose === 'walk';
  const limbs = walk
    ? sticks(
        [[-6.8, -70, -17, -52], [6.8, -70, 17, -56]],
        [[-3, -21, -11, 0, 6], [3, -21, 11, -1, 6]],
      )
    : sticks(
        [[-5.5, -104, -9, -140], [5.5, -104, 9, -140]],
        [[-2.5, -21, -3, 0, 6], [2.5, -21, 3.5, 0, 6]],
      );
  const f = face({ ex1: -3, ex2: 3, ey: -102, r: 1.6, dx: look, mx: look * 0.6, my: -95.5, w: 2.6, mouth });
  return {
    lines: [STALK, ...limbs.lines],
    fine: [TIPS, JOINTS, STREAKS, ...limbs.fine, ...f.fine],
    washes: [
      { c: PAL.ochre, o: 0.85, d: STALK_FILL },
      { c: PAL.rose, o: 0.6, d: dot(-4.6, -97, 1.4) + dot(4.6, -97, 1.4) },
    ],
    fills: f.fills,
    glints: f.glints,
  };
}

// ---------------------------------------------------------------------------------------------
// The Coal: a lumpy black lump glowing orange-red through its cracks, with a warm halo around it.
const COAL = 'M-30 -30C-34 -46 -24 -62 -8 -64C2 -70 18 -64 24 -56C34 -50 34 -34 30 -24C26 -14 10 -12 -2 -13C-16 -12 -28 -18 -30 -30Z';
const CRACKS = [
  [[-29, -44, 4], [-22, -47, 4.5], [-18, -54, 4]],
  [[6, -66, 4], [12, -57, 4.5], [24, -54, 4]],
  [[-24, -20, 4], [-16, -24, 4.5], [-12, -16, 4]],
  [[30, -32, 4], [22, -24, 4.5], [24, -16, 4]],
].map((p) => `${limb(p)}Z`);
const EYE_W = (x) => oval(x, -42, 4.4, 5.4);

/** The Coal. mood 'happy' (smiling, walking) or 'scared' (eyes wide, mouth "o", arms up, shaking). */
export function coal({ mood = 'happy', look = 1 } = {}) {
  const scared = mood === 'scared';
  const limbs = scared
    ? sticks(
        [[-27, -48, -42, -68], [27, -48, 42, -68]],
        [[-9, -14, -15, 0, -5], [9, -14, 15, 0, 5]],
      )
    : sticks(
        [[-30, -34, -40, -20], [31, -38, 42, -48]],
        [[-8, -14, -15, 0, 6], [8, -14, 14, -1, 6]],
      );
  const eyes = [EYE_W(-8), EYE_W(8)];
  const p = scared ? 1.7 : 2.3;
  const mouth = scared ? oval(0, -26, 3.4, 4.6) : 'M-8 -30C-6 -21 6 -21 8 -30C3 -28 -3 -28 -8 -30Z';
  const shake = scared ? 'M-12 -76l-2 -6M0 -78l0 -6M12 -76l2 -6' : '';
  return {
    lines: [COAL, ...limbs.lines],
    fine: [eyes.join(''), mouth, scared ? '' : rays(0, -40, 44, 52, 12, 7, 8), shake, ...limbs.fine].filter(Boolean),
    washes: [
      { c: PAL.ochre, o: 0.35, d: oval(0, -40, 46, 40) },
      { c: PAL.red, o: 0.8, d: COAL },
      { c: PAL.ochre, o: 0.55, d: COAL },
      { c: PAL.ink, o: 0.8, d: COAL + CRACKS.join(''), rule: 'evenodd' },
    ],
    whites: [...eyes, mouth],
    fills: [dot(-8 + look, -41, p), dot(8 + look, -41, p)],
    glints: [dot(-8.8 + look, -42, 0.6), dot(7.2 + look, -42, 0.6)],
  };
}

// ---------------------------------------------------------------------------------------------
// The Bean: a round green bean with a little dent on one side (where it hung in its pod).
const BEAN = 'M-4 -64C12 -66 22 -54 22 -38C22 -22 12 -12 -2 -12C-16 -12 -22 -22 -20 -32C-19 -38 -14 -40 -15 -46C-16 -56 -14 -63 -4 -64Z';
const DENT = 'M-14 -48C-12 -44 -12 -40 -16 -36';
const SHINE = 'M6 -58C12 -57 16 -53 17 -48';

/** The Bean. mouth 'smile' or 'oh'; arms 'walk' (swinging) or 'up' (standing, hands raised, watching). */
export function bean({ mouth = 'smile', arms = 'walk', look = 1 } = {}) {
  const limbs = sticks(
    arms === 'walk' ? [[-20, -30, -30, -18], [21, -32, 32, -42]] : [[-19, -30, -27, -46], [21, -32, 30, -48]],
    arms === 'walk' ? [[-6, -12, -13, 0, 6], [6, -12, 12, -1, 6]] : [[-6, -12, -9, 0, 6], [6, -12, 9, 0, 6]],
  );
  const f = face({ ex1: -3, ex2: 9, ey: -41, r: 1.9, dx: look, mx: 3 + look * 0.6, my: -32, w: 4.2, mouth });
  return {
    lines: [BEAN, ...limbs.lines],
    fine: [DENT, SHINE, ...limbs.fine, ...f.fine],
    washes: [
      { c: PAL.green, o: 0.85, d: BEAN },
      { c: PAL.rose, o: 0.55, d: dot(-6, -34, 2.4) + dot(14, -34, 2.4) },
    ],
    fills: f.fills,
    glints: f.glints,
  };
}
