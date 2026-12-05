import { PAL } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Crab and Its Mother: Mother Crab and Little Crab, shared by the two pictures. Both are the
// same red crab, seen from the front with her feet at y = 0 and her middle at x = 0: a wide round
// shell, two eyes on stalks, eight thin legs and two big claws. Mother Crab has eyelashes and is
// drawn bigger; Little Crab is the same crab placed smaller. The build only draws files named
// <n>.mjs, so this file is not a picture.

export { compose, place, merge, dot, oval } from '../stone-soup/characters.mjs';

const shell = 'M-44 -30C-44 -50 -24 -62 0 -62C24 -62 44 -50 44 -30C44 -16 26 -10 0 -10C-26 -10 -44 -16 -44 -30Z';
const shellMarks = 'M-28 -48c3 -3 6 -3 8 0M20 -48c3 -3 6 -3 8 0M-4 -55c3 -2 5 -2 8 0M-34 -26c2 2 4 3 6 3M28 -23c2 0 4 -1 6 -3';
const shellShine = 'M-30 -46C-24 -54 -12 -57 -4 -57C-12 -54 -22 -50 -30 -46Z';
const STALK = [
  [-13, -60, -16, -76],
  [13, -60, 16, -76],
];
const EYE_R = 7;

// A claw, pointing along +x from its wrist at (0,0): a round palm, a big upper jaw and a lower jaw.
const clawD =
  'M-2 -6C2 -16 14 -19 22 -13C30 -12 37 -7 39 1C33 -2 27 -2 22 0C27 3 32 6 33 11C26 15 16 15 9 12C1 10 -4 3 -2 -6Z';
const clawTeeth = 'M27 -6l2 3M32 -4l1 3M25 6l2 -3';

/** An arm from the shoulder through [x, y] points, ending in a claw turned to follow the last bit. */
function arm(pts, { open = 0 } = {}) {
  const d = limb(pts.map(([x, y], i) => [x, y, i === 0 ? 8 : 6]));
  const [wx, wy] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const a = (Math.atan2(wy - py, wx - px) * 180) / Math.PI;
  const t = `translate(${f(wx)} ${f(wy)}) rotate(${f(a + open)})`;
  const claw = place({ lines: [clawD], fine: [clawTeeth], washes: [{ c: PAL.red, o: 0.78, d: clawD }] }, t);
  return merge({ lines: [d], washes: [{ c: PAL.terracotta, o: 0.7, d: `${d}Z` }] }, claw);
}

/** Arm poses, as shoulder → elbow → wrist points (x for her right side, mirrored for the left). */
export const ARMS = {
  up: [[34, -44], [52, -66], [56, -92]], // claw raised high
  wave: [[34, -44], [58, -62], [70, -86]], // claw up and out
  point: [[36, -40], [60, -50], [84, -52]], // claw pointing straight out sideways
  hip: [[36, -34], [60, -24], [48, -12]], // claw resting on her hip
  flail: [[34, -42], [62, -54], [74, -78]], // flung up and out
};

/** The eight legs. walk: four a side, spread out, with a lifted foot or two for a scuttle. */
function legs(pose) {
  const out = [];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      let pts;
      if (pose === 'tangle') {
        // legs crossed over each other, one tied in a loop, one kicked up: all in a tangle
        const all = [
          [[32, -26, 5.5], [54, -44, 4], [72, -22, 3], [64, 0, 2.5]],
          [[34, -22, 5.5], [52, -8, 4], [70, -32, 3], [86, -38, 2.5]],
          [[36, -18, 5.5], [58, -10, 4], [74, -4, 3.5], [80, -18, 3], [66, -22, 3], [62, -8, 3], [82, 2, 2.5]],
          [[38, -14, 5.5], [48, 0, 4], [38, 8, 3], [24, 8, 2.5]],
        ];
        // the other side is a mirror, with its legs swapped round so the two sides differ a little
        pts = s > 0 ? all[i] : all[[1, 0, 3, 2][i]].map(([x, y, w]) => [-x, y, w]);
      } else {
        const lift = pose === 'walk' && (i + (s > 0 ? 0 : 1)) % 2 === 0 ? 8 : 0;
        pts = [
          [s * (32 + i * 3), -24 + i * 3, 5.5],
          [s * (48 + i * 10), -42 + i * 6 - lift / 2, 4],
          [s * (52 + i * 13), -lift, 2.5],
        ];
      }
      out.push(limb(pts));
    }
  }
  return out;
}

/**
 * A crab. mother: with eyelashes. mood: 'cross' (frowning brows, a tight mouth), 'happy' (a smile),
 * 'oops' (eyes wide, mouth an "o"), 'giggle' (eyes squeezed shut, mouth wide open).
 * look: where the pupils turn [dx, dy]. legPose: 'stand', 'walk' or 'tangle'.
 * arms: [right, left] poses from ARMS (her right is on our left, so the left one is mirrored).
 */
export function crab({ mother = false, mood = 'happy', look = [0, 0], legPose = 'stand', arms = [ARMS.hip, ARMS.hip] } = {}) {
  const legPaths = legs(legPose);
  const body = {
    lines: [...legPaths, shell, ...STALK.map(([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`)],
    fine: [shellMarks],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: legPaths.map((d) => `${d}Z`).join('') },
      { c: PAL.red, o: 0.75, d: shell },
      { c: PAL.terracotta, o: 0.5, d: 'M-40 -24C-30 -14 30 -14 40 -24C30 -12 -30 -12 -40 -24Z' },
    ],
    whites: [shellShine],
  };
  const eyes = { lines: [], fine: [], whites: [], fills: [], glints: [] };
  for (const [, , x, y] of STALK) {
    const ey = y - EYE_R + 2;
    eyes.lines.push(dot(x, ey, EYE_R));
    if (mood === 'giggle') {
      eyes.whites.push(dot(x, ey, EYE_R));
      eyes.lines.push(`M${x - 4.5} ${ey + 1.5}q4.5 -6 9 0`);
    } else {
      eyes.whites.push(dot(x, ey, EYE_R));
      const r = mood === 'oops' ? 2.6 : 3.2;
      eyes.fills.push(dot(x + look[0], ey + look[1], r));
      eyes.glints.push(dot(x + look[0] - 0.9, ey + look[1] - 1, 0.9));
    }
    if (mother) {
      const sx = Math.sign(x);
      eyes.fine.push(`M${x + sx * 4} ${ey - 6}l${sx * 4} -4M${x} ${ey - 7}l0 -5M${x - sx * 4} ${ey - 6}l${-sx * 3} -4`);
    }
    if (mood === 'cross') eyes.fine.push(`M${x - Math.sign(x) * 9} ${ey - 15}L${x + Math.sign(x) * 6} ${ey - 10}`);
    if (mood === 'oops') eyes.fine.push(`M${x - 6} ${ey - 12}q6 -5 12 0`);
  }
  const face = { fine: [], washes: [], fills: [] };
  if (mood === 'cross') face.fine.push('M-8 -28q8 -3 16 0');
  else if (mood === 'happy') face.fine.push('M-10 -31q10 9 20 0');
  else if (mood === 'oops') {
    face.fine.push(oval(0, -28, 5, 6));
    face.washes.push({ c: PAL.ink, o: 0.6, d: oval(0, -28, 4, 5) });
  } else if (mood === 'giggle') {
    const m = 'M-13 -33C-11 -18 11 -18 13 -33C6 -30 -6 -30 -13 -33Z';
    face.fine.push(m);
    face.washes.push({ c: PAL.ink, o: 0.55, d: m }, { c: PAL.rose, o: 0.8, d: 'M-6 -24C-3 -21 3 -21 6 -24C3 -27 -3 -27 -6 -24Z' });
  }
  face.washes.push({ c: PAL.rose, o: 0.5, d: oval(-24, -32, 6, 4) + oval(24, -32, 6, 4) });
  const [right, left] = arms;
  return merge(body, place(arm(right), 'scale(-1 1)'), arm(left), eyes, face);
}
