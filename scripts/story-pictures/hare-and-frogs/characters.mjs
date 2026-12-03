import { PAL } from '../lib.mjs';
import { dot, limb, oval } from '../stone-soup/characters.mjs';

// The Hare and the Frogs: the timid little hare and the leaping frogs, shared by the two pictures.
// Each is drawn once here and placed in each picture with a transform (place). The build only draws
// files named <n>.mjs, so this file is not a picture.

export { compose, place, merge, dot, oval, limb } from '../stone-soup/characters.mjs';

// ---------------------------------------------------------------------------------------------
// The little hare, sitting side-on and facing right (bottom centre at 0,0), about 80 long and 110
// tall: a round grey body with a big haunch, a fluffy cream tail, a rounded head with one big eye,
// a rosy nose, and two long ears with rosy insides.
const hBody = 'M8 -38C-6 -44 -26 -38 -34 -22C-40 -10 -34 0 -22 0L18 0C21 -10 20 -22 15 -32';
const hBodyFill = `${hBody}C14 -36 12 -38 8 -38Z`;
const hHaunch = 'M-25 -3C-31 -14 -24 -27 -10 -25C0 -23 4 -12 -1 -2';
const hFoot = 'M-4 0C2 -3 9 -3 13 0';
const hPaws = 'M11 -20C13 -12 13 -5 14 0M17 -18C19 -10 21 -4 23 0M12 0l6 0M20 0l6 0';
const hTail = 'M-34 -19C-44 -22 -46 -9 -36 -8';
const hTailFill = oval(-38, -14, 5.5, 5.5);
const hHead = 'M8 -48C8 -60 22 -65 32 -61C40 -58 45 -51 45 -45C43 -37 35 -33 25 -34C15 -35 8 -40 8 -48Z';
const hEars = [
  limb([[13, -57, 9], [9, -76, 11], [7, -95, 9], [8, -108, 5]]),
  limb([[19, -60, 9], [21, -79, 11], [24, -98, 9], [26, -110, 5]]),
];
const hInner = [
  limb([[11, -64, 3], [9, -78, 5], [8, -94, 4], [8.5, -102, 2]]),
  limb([[20, -66, 3], [21.5, -80, 5], [24, -96, 4], [25, -104, 2]]),
];
const H_EYE = [28, -50];
const hNose = oval(44, -46, 2.2, 1.8);
const hWhiskers = 'M42 -42l11 -3M42 -40l11 2M41 -38l9 5';
const hCheekMark = 'M17 -44C19 -40 23 -38 27 -38';

/**
 * The hare. mood: 'worried' (brow tilted up, wobbly mouth), 'surprised' (brow high, little round
 * mouth). look: the pupil's shift [dx, dy]. upper: only what shows above long grass (head, ears and
 * the top of her back), for peeping out. tremble: little shiver marks beside her ears.
 */
export function hare({ mood = 'worried', look = [1, 0], upper = false, tremble = false } = {}) {
  const [ex, ey] = H_EYE;
  const lines = [hHead, ...hEars];
  const fine = [hWhiskers, hCheekMark, hNose];
  const washes = [];
  if (upper) {
    lines.push('M8 -38C-2 -42 -14 -42 -23 -37C-27 -34 -30 -30 -31 -25', 'M15 -33C17 -30 18 -28 19 -25');
    washes.push({ c: PAL.grey, o: 0.6, d: 'M8 -38C-2 -42 -14 -42 -23 -37C-27 -34 -30 -30 -31 -22L19 -22C18 -30 16 -32 15 -33Z' });
  } else {
    lines.push(hBody, hTail);
    fine.push(hHaunch, hFoot, hPaws);
    washes.push({ c: PAL.grey, o: 0.6, d: hBodyFill });
  }
  washes.push(
    { c: PAL.grey, o: 0.6, d: hHead },
    { c: PAL.grey, o: 0.6, d: hEars.map((d) => `${d}Z`).join('') },
    { c: PAL.rose, o: 0.6, d: hInner.map((d) => `${d}Z`).join('') },
    { c: PAL.rose, o: 0.85, d: hNose },
    { c: PAL.rose, o: 0.4, d: oval(34, -40, 4, 2.6) },
  );
  const whites = [dot(ex, ey, 5.2), ...(upper ? [] : [hTailFill, 'M-6 -4C4 -6 12 -6 16 -3C12 -1 0 -1 -6 -4Z'])];
  fine.push(dot(ex, ey, 5.2));
  if (mood === 'surprised') {
    fine.push('M23 -60C26 -62 31 -62 34 -59', `M37 -37C37 -39 40 -39 40 -37C40 -35 37 -35 37 -37Z`);
  } else {
    fine.push('M23 -57L33 -60.5', 'M35 -37q1.5 -1.4 3 0q1.5 1.4 3 0');
  }
  if (tremble) {
    fine.push('M-3 -100q-3 4 0 8q3 4 0 8M-9 -96q-3 4 0 8', 'M35 -106q3 4 0 8q3 4 0 8M41 -102q3 4 0 8');
  }
  return {
    lines,
    fine,
    washes,
    whites,
    fills: [dot(ex + look[0], ey + look[1], 2.6)],
    glints: [dot(ex + look[0] - 0.9, ey + look[1] - 1, 0.8)],
  };
}

// ---------------------------------------------------------------------------------------------
// A little green frog in mid-leap (centre of the body at 0,0, facing right, nose at about 16,-2),
// about 50 long: a pointed body with a cream belly, a bump with a round eye on top, front legs
// reaching forward and long back legs stretched out behind. Rotate it to dive.
const fBody = 'M-12 -3C-10 -11 2 -13 10 -9C14 -7 17 -4 17 -1C14 3 4 6 -4 5C-10 4 -13 1 -12 -3Z';
const fBelly = 'M-9 3C-2 6 8 4 14 1C8 2 0 2 -9 3Z';
const fEye = [6, -10];
const fLegs = [
  limb([[-9, 1, 6], [-20, 4, 5], [-31, 6, 3.5], [-37, 7, 3]]),
  limb([[-8, -3, 5], [-19, -5, 4], [-29, -5, 3], [-35, -4, 3]]),
  limb([[10, 2, 3.5], [17, 5, 3], [22, 6, 2.5]]),
];
const fToes = 'M-37 7l-4 -2M-37 7l-4.5 1.5M-37 7l-3 3.5M-35 -4l-4 -2M-35 -4l-4.5 1M22 6l3 -2M22 6l3.5 1M22 6l2 3';

export function leapingFrog({ look = [0.7, -0.2] } = {}) {
  const [ex, ey] = fEye;
  return {
    lines: [fBody, ...fLegs],
    fine: [fToes, dot(ex, ey, 3), 'M13 -2q2 1 4 0'],
    washes: [
      { c: PAL.green, o: 0.85, d: fBody },
      { c: PAL.green, o: 0.75, d: fLegs.map((d) => `${d}Z`).join('') },
      { c: PAL.ochre, o: 0.45, d: fBelly },
      { c: PAL.green, o: 0.6, d: dot(-4, -6, 1.3) + dot(2, -8, 1) },
      { c: PAL.rose, o: 0.6, d: dot(11, -4, 1.6) },
    ],
    whites: [dot(ex, ey, 3)],
    fills: [dot(ex + look[0], ey + look[1], 1.6)],
    glints: [dot(ex + look[0] - 0.5, ey + look[1] - 0.6, 0.45)],
  };
}

// ---------------------------------------------------------------------------------------------
// A splash where something dropped into the water (centre of the water's surface at 0,0): a crown
// of drops flying up, flying droplets and two rings of ripples.
export function splash(s = 1) {
  const up = [-70, -50, -30, 30, 50, 70].map((a) => {
    const r = (a * Math.PI) / 180;
    const x = Math.sin(r);
    const y = -Math.cos(r);
    return `M${(x * 6 * s).toFixed(1)} ${(y * 4 * s).toFixed(1)}L${(x * 15 * s).toFixed(1)} ${(y * 16 * s).toFixed(1)}`;
  });
  const drops = dot(-12 * s, -22 * s, 1.6 * s) + dot(2 * s, -26 * s, 1.8 * s) + dot(14 * s, -21 * s, 1.5 * s);
  const rings = oval(0, 0, 18 * s, 4 * s) + `M${-30 * s} ${3 * s}C${-20 * s} ${8 * s} ${20 * s} ${8 * s} ${30 * s} ${3 * s}`;
  return {
    lines: [],
    fine: [up.join(''), drops, rings],
    washes: [{ c: PAL.sky, o: 0.8, d: drops + oval(0, 0, 18 * s, 4 * s) }],
  };
}
