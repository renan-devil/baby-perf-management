import { PAL, transformPath } from '../lib.mjs';
import { KID_HEAD, at, compose, dot, f, gretel, limb, merge, oval, place } from '../hansel-and-gretel/characters.mjs';

// Five Peas from a Pod: the shapes shared by the five pictures, drawn once here and placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. The people come from other stories: the boy is Peter (The Boy Who Cried Wolf), the little
// girl is Gretel and her mother is the mother from Hansel and Gretel; the bed is Grandmother's bed
// from Little Red Riding Hood.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;

// =============================================================================================
// A PEA (centre at 0,0, radius r): a round green pea with two dot eyes and a little smile.
// look: [dx, dy] moves the eyes (and the smile a little) to look that way. mood: 'smile', 'wow'
// (round mouth), 'sleep' (eyes shut, cosy smile). cut: the pea is hidden below y = cut (it sits
// inside the pod or the crack), so only the arc above it is drawn.
// =============================================================================================
export function pea({ r = 10, look = [0, 0], mood = 'smile', cut = null } = {}) {
  let body = dot(0, 0, r);
  if (cut !== null && cut < r) {
    const x = Math.sqrt(r * r - cut * cut);
    body = `M${f(-x)} ${f(cut)}A${r} ${r} 0 ${cut > 0 ? 1 : 0} 1 ${f(x)} ${f(cut)}Z`;
  }
  const [lx, ly] = look;
  const ex = r * 0.34;
  const ey = -r * 0.12 + ly;
  const er = Math.max(0.9, r * 0.11);
  const my = r * 0.28 + ly * 0.5;
  const mw = r * 0.26;
  const fine = [body];
  const fills = [];
  const glints = [];
  if (mood === 'sleep') {
    fine.push(`M${f(-ex - er * 1.6 + lx)} ${f(ey)}q${f(er * 1.6)} ${f(er * 1.4)} ${f(er * 3.2)} 0M${f(ex - er * 1.6 + lx)} ${f(ey)}q${f(er * 1.6)} ${f(er * 1.4)} ${f(er * 3.2)} 0`);
  } else {
    fills.push(dot(-ex + lx, ey, er), dot(ex + lx, ey, er));
  }
  if (mood === 'wow') fills.push(oval(lx * 0.5, my + r * 0.05, r * 0.1, r * 0.13));
  else fine.push(`M${f(-mw + lx * 0.5)} ${f(my)}q${f(mw)} ${f(mw * 0.9)} ${f(mw * 2)} 0`);
  glints.push(dot(-r * 0.45, -r * 0.5, r * 0.16));
  return {
    fine,
    washes: [
      { c: PAL.green, o: 0.9, d: body },
      { c: PAL.ochre, o: 0.18, d: body },
      { c: PAL.rose, o: 0.55, d: dot(-ex - r * 0.18 + lx, my - r * 0.05, r * 0.12) + dot(ex + r * 0.18 + lx, my - r * 0.05, r * 0.12) },
    ],
    fills,
    glints,
  };
}

// =============================================================================================
// THE OPEN POD (centre at 0,0), about 250 long, lying on its side and split open along the top:
// the inside of the back half shows (pale green), the front lip (deep green) hides the bottoms of
// the peas. A little stalk and calyx at the left end, a curly tip at the right. POD_PEAS: where
// the five peas sit, with POD_CUT the height of the lip under each one (pea coordinates).
// =============================================================================================
const podBack = 'M-118 -2C-86 -64 84 -66 124 -8';
const podLip = 'M-118 -2C-70 6 70 6 124 -8';
const podBottom = 'M124 -8C96 34 -80 40 -118 -2';
export const POD_PEAS = [-80, -40, 0, 40, 80].map((x, i) => [x, i === 0 || i === 4 ? -10 : -13]);
export const POD_CUT = [11, 14, 16, 14, 11];
export const POD_R = 19;
export function pod() {
  const inside = `${podBack}C70 6 -70 6 -118 -2Z`;
  const front = `${podLip}${podBottom.replace('M124 -8', '')}Z`;
  const calyx = 'M-116 -2C-122 -14 -132 -16 -140 -12C-134 -6 -124 -3 -116 -2ZM-116 -2C-124 4 -132 10 -141 8C-134 1 -125 -2 -116 -2Z';
  const tip = 'M124 -8C134 -14 138 -24 132 -30C128 -34 122 -30 126 -26';
  return {
    lines: [podBack, podLip, podBottom, calyx],
    fine: [tip, 'M-90 18C-40 30 40 30 96 12'],
    washes: [
      { c: PAL.green, o: 0.35, d: inside },
      { c: PAL.ochre, o: 0.15, d: inside },
      { c: PAL.green, o: 0.95, d: front },
      { c: PAL.green, o: 0.5, d: front },
      { c: PAL.slate, o: 0.3, d: front },
      { c: PAL.green, o: 0.95, d: calyx },
    ],
  };
}

// =============================================================================================
// THE PEA PLANT: a leaf (base at 0,0, pointing right, length len), a curly tendril and a stem.
// =============================================================================================
export function leaf(len = 30, w = 0.45) {
  const h = len * w;
  const d = `M0 0C${f(len * 0.25)} ${f(-h)} ${f(len * 0.75)} ${f(-h)} ${len} 0C${f(len * 0.75)} ${f(h)} ${f(len * 0.25)} ${f(h)} 0 0Z`;
  return {
    lines: [d],
    fine: [`M${f(len * 0.1)} 0L${f(len * 0.8)} 0`],
    washes: [{ c: PAL.green, o: 0.85, d }],
  };
}

/** A curly tendril from (0,0): a short reach, then a little spiral (dir 1 curls clockwise). */
export function tendril(s = 1, dir = 1) {
  const k = (v) => f(v * s);
  const y = (v) => f(v * s * dir);
  return {
    fine: [`M0 0C${k(6)} ${y(-2)} ${k(12)} ${y(-8)} ${k(14)} ${y(-14)}C${k(16)} ${y(-21)} ${k(10)} ${y(-24)} ${k(7)} ${y(-20)}C${k(5)} ${y(-17)} ${k(8)} ${y(-14)} ${k(10)} ${y(-16)}`],
  };
}

/** A pea flower (centre at 0,0), about 26 wide: a big pink-and-white upper petal, two side wings. */
export function flower(s = 1) {
  const k = (v) => f(v * s);
  const banner = `M0 ${k(4)}C${k(-14)} ${k(2)} ${k(-15)} ${k(-14)} ${k(-6)} ${k(-15)}C${k(-3)} ${k(-15)} ${k(-1)} ${k(-12)} 0 ${k(-10)}C${k(1)} ${k(-12)} ${k(3)} ${k(-15)} ${k(6)} ${k(-15)}C${k(15)} ${k(-14)} ${k(14)} ${k(2)} 0 ${k(4)}Z`;
  const wings = `M0 ${k(4)}C${k(-10)} ${k(4)} ${k(-12)} ${k(12)} ${k(-4)} ${k(12)}C${k(-1)} ${k(12)} 0 ${k(8)} 0 ${k(4)}ZM0 ${k(4)}C${k(10)} ${k(4)} ${k(12)} ${k(12)} ${k(4)} ${k(12)}C${k(1)} ${k(12)} 0 ${k(8)} 0 ${k(4)}Z`;
  const sepals = `M0 ${k(8)}L${k(-3)} ${k(16)}M0 ${k(8)}L${k(3)} ${k(16)}`;
  return {
    lines: [banner],
    fine: [wings, sepals, `M0 ${k(-8)}L0 ${k(0)}M${k(-5)} ${k(-10)}q${k(1)} ${k(5)} ${k(3)} ${k(8)}M${k(5)} ${k(-10)}q${k(-1)} ${k(5)} ${k(-3)} ${k(8)}`],
    washes: [
      { c: PAL.rose, o: 0.9, d: banner },
      { c: PAL.red, o: 0.25, d: `M0 ${k(4)}C${k(-8)} ${k(2)} ${k(-8)} ${k(-8)} 0 ${k(-9)}C${k(8)} ${k(-8)} ${k(8)} ${k(2)} 0 ${k(4)}Z` },
      { c: PAL.green, o: 0.8, d: `M0 ${k(8)}L${k(-3)} ${k(16)}L${k(3)} ${k(16)}Z` },
    ],
    whites: [wings],
  };
}

// =============================================================================================
// THE ATTIC WINDOW (the front edge of the sill at 0,0): a small wooden window, 88 wide and 100
// tall, with four sky-blue panes, above a thick old sill (104 wide) with a crack in it, at CRACK,
// where the last little pea lands. open: the window is wide open (the left casement swung out).
// =============================================================================================
export const CRACK = [19, -3];
const wOuter = 'M-44 -112L44 -112L44 -12L-44 -12Z';
const wInner = 'M-36 -104L36 -104L36 -18L-36 -18Z';
const sillTop = 'M-50 -12L50 -12L56 0L-56 0Z';
const sillFront = 'M-56 0L56 0L56 9L-56 9Z';
// the crack: a dark, jagged gap across the top of the sill, filled with a little earth and moss
const crackGap = 'M2 -2L8 -4L13 -3L25 -3L30 -4.5L36 -2L30 -1L20 -0.6L10 -1Z';
export function atticWindow({ open = false, crack = true, hole = '' } = {}) {
  const lines = [sillTop, sillFront];
  const fine = ['M-48 4C-20 3 10 5 50 4', 'M-40 -6C-28 -7 -12 -5 0 -6'];
  const washes = [
    { c: PAL.terracotta, o: 0.65, d: `${sillTop}${hole}${sillFront}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: `${sillTop}${hole}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.3, d: sillFront },
  ];
  if (crack) {
    lines.push(crackGap);
    fine.push('M36 -2L44 -1M2 -2L-6 1');
    washes.push({ c: PAL.ink, o: 0.3, d: crackGap }, { c: PAL.terracotta, o: 0.5, d: crackGap });
  }
  if (open) {
    // the left casement swings out to the left; the right one is pushed right back against the wall
    const leftCase = 'M-44 -112L-62 -104L-62 -6L-44 -12';
    lines.push(wOuter, leftCase);
    fine.push('M-53 -104L-53 -10');
    washes.push({ c: PAL.sky, o: 0.45, d: wOuter }, { c: PAL.ochre, o: 0.75, d: Z(leftCase) }, { c: PAL.sky, o: 0.35, d: 'M-60 -100L-55 -102L-55 -12L-60 -10Z' });
  } else {
    lines.push(wOuter, wInner);
    fine.push('M0 -104L0 -18M-36 -61L36 -61');
    washes.push({ c: PAL.ochre, o: 0.75, d: `${wOuter}${wInner}`, rule: 'evenodd' }, { c: PAL.sky, o: 0.55, d: wInner });
  }
  return { lines, fine, washes };
}

/** A little moss growing in the crack on either side of the pea: two green cushions. */
export function moss() {
  const tuftL = 'M5 -2C5 -6 9 -8 14 -4Z';
  const tuftR = 'M24 -4C28 -8 32 -7 33 -2Z';
  return {
    fine: [`${tuftL}${tuftR}`, 'M7 -3q-1 -4 -4 -5M10 -4q0 -4 2 -6M29 -4q1 -4 4 -5M31 -3q2 -3 5 -3'],
    washes: [{ c: PAL.green, o: 0.95, d: `${tuftL}${tuftR}` }],
  };
}

/**
 * The pea plant that grows from the crack (its foot at 0,0) and climbs up a string to y = -h.
 * flower: [x, y] for the pink-and-white flower (or null); the plant takes up about 50 to each side.
 */
export function plant({ h = 100, flowerAt = null, flowerScale = 1 } = {}) {
  const string = `M0 0L2 ${-h}`;
  const stem = `M0 0C-10 ${f(-h * 0.2)} 10 ${f(-h * 0.4)} 0 ${f(-h * 0.6)}C-8 ${f(-h * 0.75)} 6 ${f(-h * 0.88)} 2 ${f(-h * 0.98)}`;
  const leaves = [
    place(leaf(26), `translate(2 ${f(-h * 0.16)}) rotate(-20)`),
    place(leaf(24), `translate(-2 ${f(-h * 0.3)}) rotate(200)`),
    place(leaf(22), `translate(2 ${f(-h * 0.5)}) rotate(-30)`),
    place(leaf(20), `translate(-4 ${f(-h * 0.66)}) rotate(205)`),
    place(leaf(16), `translate(0 ${f(-h * 0.84)}) rotate(-35)`),
  ];
  const tendrils = [
    place(tendril(1, 1), `translate(-4 ${f(-h * 0.42)}) scale(-1 1)`),
    place(tendril(0.9, 1), `translate(4 ${f(-h * 0.72)})`),
    place(tendril(0.8, 1), `translate(2 ${f(-h * 0.96)}) scale(-1 1)`),
  ];
  const parts = [{ fine: [string], lines: [stem], washes: [{ c: PAL.green, o: 0.9, d: `${stem}L3 ${f(-h * 0.98)}C7 ${f(-h * 0.88)} -5 ${f(-h * 0.75)} 3 ${f(-h * 0.6)}C13 ${f(-h * 0.4)} -7 ${f(-h * 0.2)} 3 0Z` }] }, ...leaves, ...tendrils];
  if (flowerAt) {
    // a little stalk from the stem out to the flower
    const [fx, fy] = flowerAt;
    const base = fy + 15 * flowerScale;
    const sy = Math.min(-8, base + 14);
    parts.push({ lines: [`M1 ${f(sy)}C${f(fx * 0.4)} ${f(sy - 6)} ${f(fx * 0.8)} ${f(base + 4)} ${f(fx)} ${f(base)}`] });
    parts.push(place(flower(flowerScale), `translate(${fx} ${fy})`));
  }
  return merge(...parts);
}

/** The sun (centre at 0,0), radius r, with a ring of short rays. */
export function sun(r = 22) {
  const d = dot(0, 0, r);
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.2;
    rays += `M${f(Math.cos(a) * (r + 6))} ${f(Math.sin(a) * (r + 6))}L${f(Math.cos(a) * (r + 15))} ${f(Math.sin(a) * (r + 15))}`;
  }
  return { lines: [d], fine: [rays], washes: [{ c: PAL.ochre, o: 0.9, d }, { c: PAL.ochre, o: 0.35, d: dot(0, 0, r + 12) }] };
}

// =============================================================================================
// THE LITTLE GIRL'S BED (bottom centre at 0,0), about 160 wide, seen from the side: a tall wooden
// headboard on the left, a low footboard on the right, a soft pillow and a sky-blue patchwork quilt
// pulled up to y = -54. The girl sits up in it with her waist at BED_WAIST (see sickGirl).
// =============================================================================================
const bedHead = 'M-80 0L-80 -112C-80 -122 -66 -122 -66 -112L-66 0';
const bedFoot = 'M66 0L66 -78C66 -86 80 -86 80 -78L80 0';
const bedRail = 'M-66 -26L66 -26M-66 -38L66 -38';
const bedPillow = 'M-64 -52C-68 -64 -62 -76 -48 -76C-36 -78 -24 -72 -22 -64C-20 -56 -26 -52 -34 -52Z';
const bedQuilt = 'M-56 -54C-20 -56 30 -56 64 -54L68 -18C30 -15 -10 -15 -58 -18C-62 -30 -60 -44 -56 -54Z';
export const BED_WAIST = [-30, -50];
export function bed() {
  return {
    lines: [bedHead, bedFoot, bedRail, bedPillow, bedQuilt],
    fine: ['M-2 -55L0 -17M34 -56L36 -16M-40 -36L66 -36', 'M-77 -100c2 -2.5 6 -2.5 8 0'],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: `${bedHead}Z${bedFoot}Z` },
      { c: PAL.ochre, o: 0.5, d: 'M-66 -38L66 -38L66 -26L-66 -26Z' },
      { c: PAL.grey, o: 0.18, d: bedPillow },
      { c: PAL.sky, o: 0.7, d: bedQuilt },
      { c: PAL.slate, o: 0.25, d: 'M-2 -55L34 -56L35 -36L-1 -36Z' },
    ],
  };
}

// =============================================================================================
// THE LITTLE GIRL (Gretel from Hansel and Gretel, feet at 0,0). sickGirl: pale and poorly, sitting
// up in bed (only the part above her waist, at y = -40): her rosy cheeks are gone and her face has
// a grey tinge. Same options as gretel (mood, tilt, arms).
// =============================================================================================
export function sickGirl({ mood = 'peepL', tilt = 0, arms } = {}) {
  const g = gretel({ mood, tilt, arms, upper: true });
  const t = `translate(${KID_HEAD[0]} ${KID_HEAD[1]}) rotate(${tilt})`;
  const cheeks = transformPath(dot(-8, 7, 2.3) + dot(8, 7, 2.3), t);
  return {
    ...g,
    washes: [...g.washes.filter((w) => w.d !== cheeks), { c: PAL.grey, o: 0.3, d: transformPath(oval(0, 3, 12.5, 11.5), t) }],
  };
}
export { gretel };
