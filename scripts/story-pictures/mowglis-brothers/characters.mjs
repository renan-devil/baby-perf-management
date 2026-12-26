import { PAL, hatch, rays, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { jackal } from '../tiger-brahmin-and-jackal/characters.mjs';

// Mowgli's Brothers: Mowgli (a baby, then a little boy), Mother Wolf, Father Wolf, old Akela, Tabaqui
// the jackal, Shere Khan the tiger, Baloo the bear, Bagheera the panther, the cave mouth and the moon,
// shared by the ten pictures. Each is drawn once here and placed in each picture with a transform
// (place). The build only draws files named <n>.mjs, so this file is not a picture. Animals stand with
// their feet on y = 0 and face right (+x); flip them with scale(-1 1).
//   Tabaqui is the little jackal of The Tiger, the Brahmin and the Jackal.

export { at, compose, dot, f, limb, merge, oval, place };

const wash = (c, o, d, rule) => (rule ? { c, o, d, rule } : { c, o, d: solid(d) });
const closed = (d) => `${d}Z`;
const mirror = (d) => transformPath(d, 'scale(-1 1)');

/**
 * Turns every closed shape of a wash the same way round (clockwise), so that overlapping parts of one
 * wash (a leg on a body, a paw on a leg) add up instead of cancelling into white holes.
 */
export function solid(...ds) {
  return orient(ds.join(''), true);
}

/** The same shapes all turned clockwise (cw) or all anticlockwise: an anticlockwise shape cuts a hole. */
export function orient(d, cw = true) {
  const abs = transformPath(d, [1, 0, 0, 1, 0, 0]);
  const tokens = abs.match(/[A-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) ?? [];
  const subs = [];
  let cur = null;
  for (let i = 0; i < tokens.length; ) {
    const c = tokens[i++];
    const n = { M: 2, L: 2, C: 6, Q: 4, A: 7, Z: 0 }[c];
    if (n === undefined) throw new Error(`solid: unsupported command ${c}`);
    const v = tokens.slice(i, i + n).map(Number);
    i += n;
    if (c === 'M') subs.push((cur = { start: v, segs: [] }));
    else if (c !== 'Z') cur.segs.push({ c, v });
  }
  return subs
    .map(({ start, segs }) => {
      const pts = [start, ...segs.flatMap(({ c, v }) => (c === 'A' ? [v.slice(5)] : Array.from({ length: v.length / 2 }, (_, k) => v.slice(2 * k, 2 * k + 2))))];
      let area = 0;
      for (let k = 0; k < pts.length; k++) {
        const [x0, y0] = pts[k];
        const [x1, y1] = pts[(k + 1) % pts.length];
        area += x0 * y1 - x1 * y0;
      }
      let out = segs;
      let first = start;
      if (cw ? area < 0 : area > 0) {
        const ends = [start, ...segs.map(({ c, v }) => (c === 'A' ? v.slice(5) : v.slice(-2)))];
        first = ends[ends.length - 1];
        out = segs
          .map(({ c, v }, k) => {
            const p = ends[k];
            if (c === 'L') return { c, v: p };
            if (c === 'C') return { c, v: [v[2], v[3], v[0], v[1], ...p] };
            if (c === 'Q') return { c, v: [v[0], v[1], ...p] };
            return { c, v: [v[0], v[1], v[2], v[3], 1 - v[4], ...p] };
          })
          .reverse();
      }
      return `M${first.map(f).join(' ')}${out.map(({ c, v }) => c + v.map(f).join(' ')).join('')}Z`;
    })
    .join('');
}

// =============================================================================================
// THE WOLVES. One wolf, three coats:
//   father: the biggest, darker slate-grey, with a dark saddle on his back and a shaggy ruff;
//   mother: soft warm grey, a cream throat and muzzle, green eyes and an eyelash;
//   akela:  old and pale, with a cream muzzle and chest and bushy white eyebrows.
// =============================================================================================
const COATS = {
  father: { fur: [[PAL.slate, 0.5], [PAL.grey, 0.55]], pale: false, saddle: true },
  mother: { fur: [[PAL.grey, 0.72], [PAL.ochre, 0.16]], pale: true, saddle: false },
  akela: { fur: [[PAL.grey, 0.42]], pale: true, saddle: false },
};
const furWashes = (who, d) => COATS[who].fur.map(([c, o]) => wash(c, o, d));

// The head in profile, facing right, about 60 long; (0,0) is the back of the head, where it meets the neck.
const wHead =
  'M-8 -10C-6 -22 4 -28 14 -27C22 -26 26 -20 30 -17C38 -14 48 -13 53 -12C58 -11 58 -4 54 -2C46 2 36 4 28 6C20 9 8 13 -2 10C-8 8 -10 -2 -8 -10Z';
const wEarBack = 'M-5 -17C-9 -27 -9 -37 -6 -45C1 -39 5 -31 5 -24';
const wEarFront = 'M5 -24C5 -33 9 -41 13 -48C19 -40 21 -32 19 -25';
const wEarIn = 'M9 -27C9 -33 11 -39 13 -42C16 -37 17 -32 16 -27Z';
const wNose = 'M50 -12C55 -14 59 -11 58 -7C57 -4 53 -4 51 -6Z';
const wMuzzle = 'M31 -5C40 -3 48 -3 54 -2C46 2 36 4 28 6C22 6 23 -2 31 -5Z';
const wRuff = 'M-6 5l-7 3l5 2l-6 5l8 -1l-2 5l7 -4';
export const W_EYE = [20, -16];

/**
 * A wolf's head. mood: 'calm' | 'smile' (eyes shut, smiling) | 'wow' (eyes wide, mouth open)
 * | 'growl' (frowning, teeth showing) | 'glare' (narrowed eyes, teeth) | 'tender' (eyes shut, a soft smile)
 */
export function wolfHead({ who = 'mother', mood = 'calm', look = 0 } = {}) {
  const coat = COATS[who];
  const [ex, ey] = W_EYE;
  const fine = [wNose];
  const fills = [wNose];
  const glints = [];
  const whites = [];
  const washes = [...furWashes(who, `${wHead}${wEarBack}Z${wEarFront}Z`), wash(PAL.rose, 0.7, wEarIn)];
  if (coat.pale) whites.push(wMuzzle);
  const lines = [wEarBack, wHead, wEarFront];
  const smile = 'M54 -2C47 1 39 1 33 -1q-3 -1 -4 -4';
  const teeth = 'M49 -1.5l-1.4 3.6l-1.4 -3.3l-1.4 3.6l-1.4 -3.6l-1.4 3.3l-1.4 -3.6';
  const openEye = (r = 2.4) => {
    fills.push(dot(ex + look, ey, r));
    glints.push(dot(ex + look - 0.7, ey - 0.8, 0.7));
  };
  if (mood === 'calm') {
    openEye();
    fine.push(smile, 'M15 -22q5 -2.5 10 0');
  } else if (mood === 'smile' || mood === 'tender') {
    fine.push(mood === 'smile' ? 'M16 -15q4 -4.5 8 0' : 'M16 -16q4 3.5 8 0', smile);
  } else if (mood === 'wow') {
    const e = oval(ex, ey, 4.6, 5.2);
    whites.push(e);
    fine.push(e, 'M13 -26q7 -4 14 -1');
    openEye(2.5);
    const mouth = 'M54 -3C47 0 39 0 32 -2C37 8 48 9 54 -3Z';
    fine.push(mouth);
    washes.push(wash(PAL.red, 0.75, mouth));
  } else {
    // growl / glare: a frown, wrinkles on the snout, the lip lifted over a row of little teeth
    const lip = 'M54 -3C46 -1 38 -1 30 -3';
    fine.push(lip, teeth, 'M38 -16q2 -2.5 4 0M42 -15q2 -2.5 4 0');
    whites.push(`${teeth}Z`);
    if (mood === 'glare') {
      const e = 'M15 -16C17 -19 23 -19 26 -16C23 -13 17 -13 15 -16Z';
      whites.push(e);
      washes.push(wash(PAL.green, 0.85, oval(ex + 1.5, -16, 2.6, 2.4)));
      fine.push(e, 'M12 -21L27 -18');
      fills.push(dot(ex + 1.5, -16, 1.3));
    } else {
      openEye();
      fine.push('M12 -23L27 -18');
    }
  }
  if (who === 'mother') {
    // green eyes and one curly eyelash
    if (mood === 'calm' || mood === 'wow') washes.push(wash(PAL.green, 0.8, dot(ex, ey, 3.4)));
    fine.push('M16 -18q-3 -1 -4 -4');
  }
  if (who === 'father') fine.push(wRuff, 'M-8 -4l-6 1l5 3');
  if (who === 'akela') {
    const brow = 'M12 -21C14 -27 22 -28 28 -22C24 -24 18 -24 12 -21Z';
    whites.push(brow);
    fine.push(brow, 'M40 -2l14 4M40 0l12 7', 'M-6 4l-6 3l5 2l-5 5l7 -1');
  }
  return { lines, fine, whites, washes, fills, glints };
}

// Wolf legs: [x, y, width] centrelines from the body down to the paw, and the paw at the end.
const paw = (pts, len = 8) => {
  const [x, y] = pts[pts.length - 1];
  return oval(x + 3, y + 1, len, 4.6);
};
function legSet(list) {
  const legs = list.map(limb);
  const paws = list.map((p) => paw(p));
  return { legs, paws, fill: legs.map(closed).join('') + paws.join('') };
}

// Standing (side view, facing right), about 150 long and 150 tall to the ear tips.
const stBody =
  'M-58 -74C-36 -86 10 -88 34 -86C44 -96 52 -102 60 -102L74 -86C70 -74 66 -62 64 -54C62 -44 56 -40 46 -40C20 -38 -24 -38 -52 -42C-68 -46 -72 -66 -58 -74Z';
const stBack = 'M-52 -42C-68 -46 -72 -66 -58 -74C-36 -86 10 -88 34 -86C44 -96 52 -102 60 -102M74 -86C70 -74 66 -62 64 -54C62 -46 58 -42 52 -41';
const stBelly = 'M-26 -40C-6 -38 14 -38 30 -40';
const stChest = 'M60 -98C70 -86 70 -66 63 -50C57 -62 56 -82 60 -98Z';
const stSaddle = 'M-50 -72C-30 -84 10 -86 30 -84C20 -74 -20 -70 -48 -62Z';
const stLegs = {
  stand: [
    [[-50, -48, 20], [-56, -24, 13], [-52, -6, 10]],
    [[-34, -46, 18], [-30, -24, 12], [-32, -6, 10]],
    [[38, -46, 16], [36, -22, 11], [36, -6, 10]],
    [[54, -46, 16], [58, -22, 11], [60, -6, 10]],
  ],
  // crouched, ready to spring: legs bent, the chest low
  crouch: [
    [[-50, -46, 20], [-62, -22, 13], [-50, -6, 10]],
    [[-34, -44, 18], [-44, -22, 12], [-32, -6, 10]],
    [[38, -44, 16], [50, -24, 11], [44, -6, 10]],
    [[54, -44, 16], [68, -24, 11], [62, -6, 10]],
  ],
};
const stTail = {
  down: [[-62, -64, 12], [-80, -58, 16], [-92, -42, 16], [-96, -26, 10]],
  up: [[-62, -66, 12], [-82, -72, 16], [-96, -86, 15], [-104, -100, 9]],
};
export const W_STAND_HEAD = [58, -98];

// Sitting up (side view, facing right), about 155 tall to the ear tips.
const siBody = 'M28 -112C10 -100 -12 -84 -30 -64C-46 -48 -52 -24 -46 -8C-42 -2 -34 0 -26 0L30 0C34 -20 38 -50 42 -76C44 -90 46 -100 44 -110';
const siBodyFill = `${siBody}C40 -114 32 -114 28 -112Z`;
const siHaunch = 'M-8 -2C-40 -4 -44 -44 -18 -48C-4 -50 4 -36 2 -22';
const siChest = 'M42 -108C48 -90 44 -64 38 -48C32 -62 34 -90 42 -108Z';
const siSaddle = 'M24 -108C8 -96 -14 -80 -30 -62C-20 -64 0 -78 30 -96Z';
const siLegs = [
  [[24, -60, 15], [24, -30, 11], [24, -6, 10]],
  [[38, -60, 15], [40, -30, 11], [42, -6, 10]],
];
const siTail = [[-44, -12, 12], [-62, -8, 15], [-80, -4, 14], [-94, -4, 9]];
export const W_SIT_HEAD = [24, -110];

// Lying down like a sphinx (side view, facing right), head up, front paws out: about 200 long.
const lyBody = 'M-70 0C-84 0 -86 -26 -70 -36C-50 -48 -4 -50 20 -46C30 -56 40 -62 48 -62L60 -46C58 -32 52 -16 46 0Z';
const lyHaunch = 'M-30 -1C-60 -2 -62 -36 -38 -40C-24 -42 -16 -30 -18 -16';
const lyChest = 'M50 -58C58 -46 56 -26 50 -12C44 -24 44 -44 50 -58Z';
const lyLegs = [
  [[30, -14, 15], [54, -8, 11], [72, -6, 10]],
  [[40, -8, 14], [62, -3, 11], [82, -3, 10]],
];
const lyTail = [[-72, -22, 10], [-92, -12, 14], [-110, -6, 12], [-124, -5, 8]];
export const W_LIE_HEAD = [46, -60];

/**
 * A wolf. who: 'father' | 'mother' | 'akela'. pose: 'stand' | 'crouch' | 'sit' | 'lie'.
 * tail: 'down' | 'up' (standing only). head: an extra transform for the head about its neck
 * (e.g. 'rotate(10)' to lower it), mood and look: see wolfHead.
 */
export function wolf({ who = 'mother', pose = 'sit', mood = 'calm', look = 0, head = '', tail = 'down' } = {}) {
  const coat = COATS[who];
  let body;
  let neck;
  if (pose === 'stand' || pose === 'crouch') {
    const L = legSet(stLegs[pose]);
    const t = limb(stTail[tail]);
    const fur = `${stBody}${L.fill}${t}Z`;
    body = {
      lines: [L.legs[0], L.legs[2], t, stBack, stBelly, L.legs[1], L.legs[3], ...L.paws],
      fine: ['M-20 -84l4 -4l2 4M0 -86l4 -4l2 4', 'M-82 -50l-5 3M-88 -38l-5 2'],
      washes: [...furWashes(who, fur), wash(PAL.ink, 0.25, oval(stTail[tail][3][0], stTail[tail][3][1], 6, 6))],
      whites: coat.pale ? [stChest] : [],
    };
    if (coat.saddle) body.washes.push(wash(PAL.ink, 0.22, stSaddle));
    neck = pose === 'crouch' ? `translate(${W_STAND_HEAD[0] + 4} ${W_STAND_HEAD[1] + 12})` : `translate(${W_STAND_HEAD.join(' ')})`;
  } else if (pose === 'sit') {
    const L = legSet(siLegs);
    const t = limb(siTail);
    const foot = oval(-2, -4, 14, 5);
    const fur = `${siBodyFill}${L.fill}${t}Z${foot}`;
    body = {
      lines: [t, siBody, siHaunch, foot, ...L.legs, ...L.paws],
      fine: ['M-14 -60l-4 -4l5 -1', 'M-80 -14l-3 -4M-66 -16l-2 -4'],
      washes: [...furWashes(who, fur), wash(PAL.ink, 0.25, oval(-90, -6, 6, 5))],
      whites: coat.pale ? [siChest] : [],
    };
    if (coat.saddle) body.washes.push(wash(PAL.ink, 0.22, siSaddle));
    neck = `translate(${W_SIT_HEAD.join(' ')})`;
  } else {
    const L = legSet(lyLegs);
    const t = limb(lyTail);
    const foot = oval(-14, -4, 13, 4.6);
    const fur = `${lyBody}${L.fill}${t}Z${foot}`;
    body = {
      lines: [t, lyBody, lyHaunch, foot, ...L.legs, ...L.paws],
      fine: ['M-40 -46l4 -4l2 4M-10 -48l4 -4l2 4', 'M-100 -16l-3 -4'],
      washes: [...furWashes(who, fur), wash(PAL.ink, 0.2, oval(-120, -6, 6, 5))],
      whites: coat.pale ? [lyChest] : [],
    };
    neck = `translate(${W_LIE_HEAD.join(' ')})`;
  }
  return merge(body, place(wolfHead({ who, mood, look }), `${neck} ${head}`));
}

// =============================================================================================
// MOWGLI, seen from the front (feet at y = 0): brown skin, a mop of black hair.
//   baby: a chubby toddler with no clothes on, a big head (about 78 tall);
//   boy: a little boy with a red loincloth (about 100 tall).
// arms: [left, right] centrelines from the shoulders, ending at the hands. legs: [left, right] from the hips.
// =============================================================================================
const SKIN = (d, k = 1) => [wash(PAL.terracotta, 0.6 * k, d), wash(PAL.ochre, 0.42 * k, d), wash(PAL.slate, 0.1 * k, d)];

const mFace = oval(0, 0, 14, 14.5);
const mHair =
  'M-15 0C-19 -12 -12 -21 -2 -21C2 -24 8 -22 9 -19C16 -17 19 -9 15 0C14 -6 11 -9 8 -10C4 -6 -2 -8 -4 -11C-8 -8 -12 -6 -15 0Z';
const mEars = 'M-14 -2q-5 0 -4 5q1 3 4 2M14 -2q5 0 4 5q-1 3 -4 2';

/**
 * Mowgli's face. mood: 'happy' | 'laugh' (eyes shut, mouth wide open) | 'wow' | 'shout' (brave, mouth
 * open) | 'tears' (eyes shut, a little smile, a tear) | 'joy' (eyes shut, big smile).
 * look / lookY: where his eyes look.
 */
export function mowgliHead({ mood = 'happy', look = 0, lookY = 0 } = {}) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [...SKIN(`${mFace}${mEars}`, 0.85)];
  const eyes = (r = 2.1) => {
    for (const x of [-5.5, 5.5]) {
      fills.push(dot(x + look, 1 + lookY, r));
      glints.push(dot(x + look - 0.6, 0.3 + lookY, 0.6));
    }
  };
  const shut = (up) => `M-8.5 1q3 ${up ? -3.4 : 3} 6 0M2.5 1q3 ${up ? -3.4 : 3} 6 0`;
  if (mood === 'laugh' || mood === 'shout') {
    const mouth = mood === 'laugh' ? 'M-6 6C-5 15 5 15 6 6C2 7.5 -2 7.5 -6 6Z' : oval(0, 9, 4, 4.4);
    if (mood === 'laugh') fine.push(shut(true));
    else {
      eyes();
      fine.push('M-9 -4L-3 -2.5M9 -4L3 -2.5');
    }
    fine.push(mouth);
    washes.push(wash(PAL.red, 0.8, mouth));
  } else if (mood === 'tears' || mood === 'joy') {
    fine.push(shut(mood === 'joy'), mood === 'joy' ? 'M-5 7q5 5 10 0' : 'M-3.5 8q3.5 2.5 7 0');
    if (mood === 'tears') {
      const tear = 'M8 5C10 8 10 10 8.5 11C7 10 7 8 8 5Z';
      fine.push(tear);
      washes.push(wash(PAL.sky, 0.9, tear));
    }
  } else if (mood === 'wow') {
    eyes(2.3);
    fills.push(dot(0, 9, 2.2));
  } else {
    eyes();
    fine.push('M-5 7q5 4.5 10 0');
  }
  washes.push(wash(PAL.rose, 0.55, dot(-8, 6, 2.4) + dot(8, 6, 2.4)), wash(PAL.ink, 0.85, mHair));
  return { lines: [mFace, mHair], fine: [mEars, ...fine], washes, fills, glints };
}

export const M_ARMS = {
  down: [
    [[-12, -58, 8], [-17, -46, 7], [-19, -35, 6.5]],
    [[12, -58, 8], [17, -46, 7], [19, -35, 6.5]],
  ],
};
export const M_LEGS = {
  stand: [
    [[-7, -28, 10], [-8, -14, 8.5], [-8, -3, 8]],
    [[7, -28, 10], [8, -14, 8.5], [8, -3, 8]],
  ],
  // sitting on the ground, the knees bent out to the sides and the feet together in front
  sit: [
    [[-8, -26, 10], [-24, -18, 9], [-10, -6, 8]],
    [[8, -26, 10], [24, -18, 9], [10, -6, 8]],
  ],
};
export const M_HEAD = [0, -78];
export const MB_HEAD = [0, -60];

/** Mowgli's arm or leg: a brown limb with a round hand (or a foot) at its end. */
function mLimb(pts, end) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const [px] = pts[pts.length - 2];
  const tip = end === 'foot' ? oval(x + (x - px > 0 ? 2.5 : x - px < 0 ? -2.5 : 0), y + 1.5, 6.5, 3.6) : oval(x, y, 4.4, 4.4);
  return { lines: [d], fine: [tip], washes: SKIN(`${d}Z${tip}`) };
}

/** The hand at the end of an arm centreline. */
export const handOf = (pts) => pts[pts.length - 1].slice(0, 2);

export function mowgli({ baby = false, arms = M_ARMS.down, legs = M_LEGS.stand, mood = 'happy', look = 0, lookY = 0, tilt = 0 } = {}) {
  const parts = [];
  if (baby) {
    const torso = 'M-12 -48C-19 -44 -20 -30 -17 -22C-15 -17 -10 -15 -6 -15L6 -15C10 -15 15 -17 17 -22C20 -30 19 -44 12 -48C6 -50 -6 -50 -12 -48Z';
    parts.push(
      ...legs.map((l) => mLimb(l, 'foot')),
      { lines: [torso], fine: [dot(0, -26, 0.9), 'M-6 -16q6 3 12 0'], washes: SKIN(torso) },
      ...arms.map((a) => mLimb(a)),
      place(mowgliHead({ mood, look, lookY }), `translate(${MB_HEAD.join(' ')}) rotate(${tilt}) scale(1.08)`),
    );
  } else {
    const torso = 'M-12 -64C-16 -60 -17 -50 -16 -40C-15 -34 -14 -30 -13 -26L13 -26C14 -30 15 -34 16 -40C17 -50 16 -60 12 -64C6 -66 -6 -66 -12 -64Z';
    const cloth = 'M-14.5 -32C-6 -29 6 -29 14.5 -32L14.5 -24C9 -22 5 -19 3 -14L-3 -14C-5 -19 -9 -22 -14.5 -24Z';
    parts.push(
      ...legs.map((l) => mLimb(l, 'foot')),
      { lines: [torso, cloth], fine: ['M-5 -30l1 8M5 -30l-1 8'], washes: [...SKIN(torso), wash(PAL.red, 0.9, cloth), wash(PAL.terracotta, 0.35, cloth)] },
      ...arms.map((a) => mLimb(a)),
      place(mowgliHead({ mood, look, lookY }), `translate(${M_HEAD.join(' ')}) rotate(${tilt})`),
    );
  }
  return merge(...parts);
}

// =============================================================================================
// TABAQUI, the sneaky little jackal (from The Tiger, the Brahmin and the Jackal), facing right,
// about 80 long. whine: adds a pleading eyebrow and little whine marks by his mouth.
// =============================================================================================
export function tabaqui({ whine = true } = {}) {
  const j = jackal({ pose: 'trot', mood: 'happy' });
  if (!whine) return j;
  return merge(j, { fine: ['M34 -71q4 -3 8 -1', 'M62 -60q4 -2 6 1M64 -54q5 0 7 3M62 -66q3 -3 7 -2'] });
}

// =============================================================================================
// SHERE KHAN, the big grumpy tiger: terracotta and ochre with ink stripes, a great square head,
// white cheeks and muzzle, heavy brows.
// =============================================================================================
const skHead =
  'M-34 -20C-36 -34 -20 -40 0 -40C20 -40 36 -34 34 -20C38 -10 42 0 40 8L48 12L38 16L42 24L26 26C16 34 8 36 0 36C-8 36 -16 34 -26 26L-42 24L-38 16L-48 12L-40 8C-42 0 -38 -10 -34 -20Z';
const skEarL = 'M-26 -34C-36 -40 -38 -52 -28 -54C-21 -55 -16 -49 -14 -40';
const skEarInL = 'M-25 -38C-31 -42 -32 -49 -27 -50C-23 -50 -20 -46 -19 -41Z';
const skCheeks = 'M-36 8C-30 22 -14 30 0 30C14 30 30 22 36 8C26 15 14 16 0 13C-14 16 -26 15 -36 8Z';
const skMuzzle = 'M-17 12C-19 3 -8 -1 0 3C8 -1 19 3 17 12C15 21 -15 21 -17 12Z';
const skNose = 'M-7 1.5L7 1.5C7 6 2.5 8.5 0 8.5C-2.5 8.5 -7 6 -7 1.5Z';
const skWhiskers = 'M-15 11l-19 -3M-15 14l-19 3M15 11l19 -3M15 14l19 3';
const skStripeHalf =
  'M-16 -38Q-14 -30 -8 -26Q-10 -32 -10 -39Z' +
  'M-28 -26Q-21 -24 -17 -18Q-24 -20 -30 -19Z' +
  'M-42 4Q-34 2 -27 0Q-34 7 -41 9Z' +
  'M-40 16Q-32 15 -25 11Q-32 19 -38 20Z';
const skStripes = `M-5 -40L0 -27L5 -40Z${skStripeHalf}${mirror(skStripeHalf)}`;
const TIGER_FUR = (d) => [wash(PAL.terracotta, 0.78, d), wash(PAL.ochre, 0.45, d)];

/**
 * Shere Khan's head from the front (centre 0,0), about 90 wide. mood: 'cross' (heavy frowning brows,
 * a sulky down-turned mouth) | 'scared' (eyes popping, brows up, mouth a round "yowl", ears flat).
 * look: how far his pupils slide right.
 */
export function shereKhanHead({ mood = 'cross', look = 0 } = {}) {
  const earL = mood === 'scared' ? transformPath(skEarL, 'rotate(-28 -18 -38)') : skEarL;
  const earIn = mood === 'scared' ? transformPath(skEarInL, 'rotate(-28 -18 -38)') : skEarInL;
  const ears = `${earL}${mirror(earL)}`;
  const fine = [skWhiskers, skNose];
  const whites = [skCheeks, skMuzzle];
  const washes = [...TIGER_FUR(`${skHead}${earL}Z${mirror(earL)}Z`), wash(PAL.rose, 0.8, `${earIn}${mirror(earIn)}`), wash(PAL.rose, 0.95, skNose)];
  const fills = [skStripes, dot(-8, 11, 0.8), dot(-11, 14, 0.8), dot(8, 11, 0.8), dot(11, 14, 0.8)];
  const glints = [];
  const eye = (x, r) => {
    const e = oval(x, -9, 6.5, r);
    fine.push(e);
    whites.push(e);
    washes.push(wash(PAL.ochre, 0.75, e));
    return e;
  };
  if (mood === 'scared') {
    for (const x of [-12, 12]) {
      eye(x, 7.5);
      fills.push(dot(x + look, -9, 3));
      glints.push(dot(x + look - 1, -10.4, 1));
    }
    const mouth = oval(0, 19, 5, 6);
    fine.push('M-20 -21Q-13 -25 -5 -22M20 -21Q13 -25 5 -22', 'M0 8.5L0 13', mouth);
    washes.push(wash(PAL.red, 0.85, mouth));
  } else {
    for (const x of [-12, 12]) {
      eye(x, 6);
      // a heavy cross upper lid: only the lower part of the eye shows
      whites.push(`M${x - 6.5} -9C${x - 6.5} -15 ${x + 6.5} -15 ${x + 6.5} -9Z`);
      fills.push(dot(x + look, -7, 2.6));
      glints.push(dot(x + look - 0.8, -7.8, 0.7));
    }
    fine.push('M-22 -15L-5 -10M22 -15L5 -10', 'M-18.5 -9L-5.5 -9M5.5 -9L18.5 -9', 'M0 8.5L0 13M-8 19Q0 12 8 19', 'M-4 -18l2 3M4 -18l-2 3');
  }
  return { lines: [skHead, ears], fine, whites, washes, fills, glints };
}

/**
 * Shere Khan squeezed into a narrow opening: his head from the front (centre 0,0) with his shoulders
 * and two big front paws below it, the paws on the ground at y = 74.
 */
export function shereKhanStuck({ look = 0 } = {}) {
  const legs = [limb([[-26, 30, 20], [-28, 52, 18], [-28, 68, 17]]), limb([[26, 30, 20], [28, 52, 18], [28, 68, 17]])];
  const paws = [oval(-30, 69, 15, 8), oval(30, 69, 15, 8)];
  const shoulders = 'M-38 40C-34 30 -28 26 -20 26M38 40C34 30 28 26 20 26';
  const fur = solid(...legs.map(closed), ...paws, 'M-40 48C-36 30 -24 22 0 22C24 22 36 30 40 48L40 62L-40 62Z');
  return merge(
    {
      lines: [shoulders, ...legs, ...paws],
      fine: ['M-36 75l0 -5M-29 76l0 -5M-22 75l0 -5M22 75l0 -5M29 76l0 -5M36 75l0 -5'],
      washes: TIGER_FUR(fur),
      fills: ['M-36 46l8 2l-8 2ZM-36 58l8 2l-8 2ZM36 46l-8 2l8 2ZM36 58l-8 2l8 2Z'],
    },
    shereKhanHead({ mood: 'cross', look }),
  );
}

// Running away (side view, facing right; flip with scale(-1 1)), his tail tucked between his legs.
const skBody = 'M-72 -86C-50 -104 24 -106 52 -98C70 -92 80 -78 76 -64C72 -52 62 -46 50 -44C20 -40 -30 -40 -62 -44C-78 -48 -86 -70 -72 -86Z';
const skRunLegs = [
  [[-60, -54, 22], [-84, -36, 16], [-100, -12, 14]],
  [[-44, -50, 22], [-60, -30, 16], [-70, -6, 14]],
  [[50, -54, 20], [72, -40, 15], [92, -20, 14]],
  [[62, -52, 20], [88, -46, 15], [108, -36, 14]],
];
const skTail = [[-76, -64, 12], [-80, -42, 11], [-66, -22, 10], [-42, -16, 9], [-26, -22, 8]];
const skBodyStripes = [-52, -32, -12, 8, 28, 46]
  .map((x, i) => `M${x - 4} ${f(-100 + Math.abs(i - 2.5) * 0.8)}Q${x + 2} -86 ${x - 2} -70Q${x + 6} -84 ${x + 4} ${f(-101 + Math.abs(i - 2.5) * 0.8)}Z`)
  .join('');
export const SK_RUN_HEAD = [86, -98];

export function shereKhanRunning({ look = 0 } = {}) {
  const legs = skRunLegs.map(limb);
  const paws = skRunLegs.map(([, , [x, y]]) => oval(x + 4, y, 11, 6.5));
  const tail = limb(skTail);
  const fur = `${skBody}${legs.map(closed).join('')}${paws.join('')}${tail}Z`;
  const body = {
    lines: [legs[0], legs[2], skBody, tail, legs[1], legs[3], ...paws],
    fine: ['M-72 -50l9 -3M-70 -34l8 2M-54 -20l2 8', 'M-20 -41C0 -38 20 -38 36 -42'],
    washes: [...TIGER_FUR(fur), wash(PAL.ink, 0.85, oval(-27, -22, 6, 5))],
    whites: ['M-20 -42C0 -39 20 -39 36 -43C28 -50 -6 -52 -20 -48Z'],
    fills: [skBodyStripes, 'M-76 -36l10 2l-10 2ZM-52 -34l10 2l-10 2ZM64 -44l10 2l-10 2ZM76 -36l10 2l-10 2Z'],
  };
  return merge(body, place(shereKhanHead({ mood: 'scared', look }), `translate(${SK_RUN_HEAD.join(' ')}) rotate(8) scale(0.95)`));
}

// =============================================================================================
// BALOO, the big sleepy brown bear, standing up on his hind legs and seen from the front (feet at
// y = 0), about 200 tall. His right paw (+x) is raised as he speaks; his left rests on his tummy.
// =============================================================================================
const bBody = 'M-40 -148C-64 -128 -70 -72 -60 -40C-54 -20 -40 -14 0 -14C40 -14 54 -20 60 -40C70 -72 64 -128 40 -148';
const bBodyFill = `${bBody}C20 -158 -20 -158 -40 -148Z`;
const bTummy = oval(0, -66, 34, 40);
const bHead = oval(0, -162, 33, 29);
const bEars = oval(-27, -186, 11, 10) + oval(27, -186, 11, 10);
const bEarsIn = dot(-27, -186, 5) + dot(27, -186, 5);
const bMuzzle = oval(0, -150, 15, 11);
const bNose = oval(0, -156, 6.5, 4.5);
const bFeet = oval(-28, -6, 22, 10) + oval(28, -6, 22, 10);
const bLegs = [limb([[-28, -30, 30], [-28, -10, 28]]), limb([[28, -30, 30], [28, -10, 28]])];
const bArmUp = [[46, -132, 22], [68, -150, 18], [76, -178, 17]];
const bArmRest = [[-46, -132, 22], [-48, -100, 18], [-24, -88, 17]];
export const BALOO_PAW = [76, -178];

export function baloo() {
  const arms = [bArmUp, bArmRest].map(limb);
  const paws = [oval(76, -182, 11, 12), oval(-22, -88, 11, 10)];
  const pads = dot(76, -180, 4) + dot(70, -190, 2) + dot(76, -192, 2) + dot(82, -190, 2);
  const fur = `${bBodyFill}${bHead}${bEars}${bFeet}${bLegs.map(closed).join('')}${arms.map(closed).join('')}${paws.join('')}`;
  return {
    lines: [bEars, bBody, ...bLegs, bFeet, arms[0], paws[0], bHead, arms[1], paws[1]],
    fine: [bMuzzle, 'M-16 -168q6 4 12 0M4 -168q6 4 12 0', 'M-17 -174q6 -3 11 0M6 -174q6 -3 11 0', 'M0 -151.5L0 -146M-6 -144q6 5 12 0', 'M-38 -6l0 -5M-30 -4l0 -5M30 -4l0 -5M38 -6l0 -5', 'M-20 -40l3 -4M14 -50l3 -4M-6 -90l3 -4', 'M-38 -186l-4 -6M38 -186l4 -6'],
    washes: [
      wash(PAL.terracotta, 0.62, fur),
      wash(PAL.grey, 0.5, fur),
      wash(PAL.ochre, 0.45, `${bTummy}${bMuzzle}`),
      wash(PAL.ink, 0.35, bEarsIn),
      wash(PAL.rose, 0.6, dot(-20, -154, 4) + dot(20, -154, 4)),
      wash(PAL.ink, 0.5, pads),
    ],
    fills: [bNose],
  };
}

// =============================================================================================
// BAGHEERA, the black panther, walking along (side view, facing right, feet at y = 0), about 230
// long with his tail: a slate and ink-black coat, a long tail curling up at the tip, and a kind
// face turned towards us with golden eyes and a gentle smile.
//   rider: leaves a pale gap in his coat where Mowgli's legs hang over his side.
// =============================================================================================
const pBody = 'M-78 -60C-56 -76 30 -80 58 -70C72 -64 78 -52 74 -42C70 -34 60 -32 48 -32C14 -30 -36 -30 -64 -34C-82 -38 -88 -54 -78 -60Z';
const pLegs = [
  [[-66, -42, 20], [-74, -20, 13], [-68, -5, 11]],
  [[-48, -40, 19], [-44, -20, 12], [-48, -5, 11]],
  [[44, -42, 17], [40, -20, 12], [38, -5, 11]],
  [[62, -42, 17], [68, -20, 12], [70, -5, 11]],
];
const pTail = [[-80, -52, 11], [-108, -46, 10], [-132, -54, 9], [-142, -76, 8], [-134, -92, 7]];
const pHead = 'M-21 -3C-23 -14 -12 -20 0 -20C12 -20 23 -14 21 -3C21 8 12 15 0 15C-12 15 -21 8 -21 -3Z';
const pEarL = 'M-17 -11C-23 -17 -21 -26 -13 -26C-9 -26 -6 -22 -6 -18';
const pMuzzle = 'M-9 6C-10 -1 -3 -2 0 1C3 -2 10 -1 9 6C8 12 -8 12 -9 6Z';
const pNose = 'M-4 0.5L4 0.5C3.5 3.5 1 4.5 0 4.5C-1 4.5 -3.5 3.5 -4 0.5Z';
const pEyes = [-8, 8].map((x) => `M${x - 5.5} -5C${x - 3} -9.5 ${x + 3} -9.5 ${x + 5.5} -5C${x + 3} -1.5 ${x - 3} -1.5 ${x - 5.5} -5Z`);
const COAT = (d, k = 1) => [wash(PAL.slate, 0.85 * k, d), wash(PAL.ink, 0.38 * k, d)];
const COAT_HOLES = (d, k = 1) => [wash(PAL.slate, 0.85 * k, d, 'evenodd'), wash(PAL.ink, 0.38 * k, d, 'evenodd')];
export const P_HEAD = [92, -76];

/** Bagheera's head from the front (centre 0,0): round ears, golden eyes, a soft grey muzzle, a kind smile. */
export function bagheeraHead({ look = 0 } = {}) {
  const ears = `${pEarL}${mirror(pEarL)}`;
  const earsIn = dot(-14, -20, 3) + dot(14, -20, 3);
  return {
    lines: [pHead, ears],
    fine: [...pEyes, pMuzzle, 'M0 4.5L0 7M-4.5 9q4.5 3.5 9 0', 'M-9 7l-14 -2M-9 9l-14 2M9 7l14 -2M9 9l14 2', 'M-13 -11q5 -2.5 9 0M4 -11q5 -2.5 9 0'],
    washes: [
      ...COAT_HOLES(`${solid(pHead)}${solid(pMuzzle)}${pEyes.map((e) => solid(e)).join('')}`, 0.8),
      ...COAT(`${pEarL}Z${mirror(pEarL)}Z`),
      wash(PAL.grey, 0.75, pMuzzle),
      wash(PAL.slate, 0.3, pMuzzle),
      wash(PAL.ochre, 0.95, pEyes.join('')),
      wash(PAL.rose, 0.6, earsIn),
    ],
    fills: [pNose, dot(-8 + look, -5, 2), dot(8 + look, -5, 2)],
    glints: [dot(-8.7 + look, -5.8, 0.7), dot(7.3 + look, -5.8, 0.7)],
  };
}

export function bagheera({ rider = false, look = 0 } = {}) {
  const legs = pLegs.map(limb);
  const paws = pLegs.map(([, , [x, y]]) => oval(x + 3, y + 1, 10, 5));
  const tail = limb(pTail);
  const neck = 'M54 -71C62 -75 70 -80 76 -84L80 -62C78 -54 76 -48 74 -42';
  const fur = solid(pBody, ...legs.map(closed), ...paws, `${tail}Z`, `${neck}Z`);
  // where Mowgli's legs hang over his side: an empty patch in the coat
  const gap = solid('M-10 -73C0 -76 14 -76 19 -72C21 -62 23 -52 22 -44C17 -40 8 -40 3 -44C2 -52 3 -60 1 -63C-3 -64 -8 -66 -10 -73Z');
  const coat = rider ? [wash(PAL.slate, 0.85, `${fur}${orient(gap, false)}`, 'nonzero'), wash(PAL.ink, 0.38, `${fur}${orient(gap, false)}`, 'nonzero')] : COAT(fur);
  const back = rider
    ? 'M-64 -34C-82 -38 -88 -54 -78 -60C-66 -68 -48 -72 -34 -74M16 -75C32 -75 46 -73 56 -71'
    : 'M-64 -34C-82 -38 -88 -54 -78 -60C-56 -76 30 -80 56 -71';
  return merge(
    {
      lines: [legs[0], legs[2], tail, back, 'M74 -42C70 -34 60 -32 48 -32C14 -30 -36 -30 -64 -34', neck, legs[1], legs[3], ...paws],
      fine: ['M-70 -1l0 -4M-63 -1l0 -4M-50 -1l0 -4M-43 -1l0 -4M36 -1l0 -4M43 -1l0 -4M68 -1l0 -4M75 -1l0 -4', 'M-20 -62q20 -6 40 -2'],
      washes: coat,
    },
    place(bagheeraHead({ look }), `translate(${P_HEAD.join(' ')}) scale(1.1)`),
  );
}

// =============================================================================================
// THINGS AND PLACES
// =============================================================================================

/**
 * The wolves' cave mouth, drawn in picture coordinates with the ground at y = 262: a great arch of grey
 * rock round the edges of the picture, and the opening (lightly shaded) in the middle, where the
 * family sits. sky: the top corners are left open for the sky (the rock's outer edge).
 */
export const CAVE_DOOR = 'M22 262C18 150 88 82 200 78C312 82 382 150 378 262';
const caveOuter = 'M-24 262C-28 120 40 22 190 12C250 8 300 20 336 46C376 76 420 150 424 262';
export function caveArch({ shade = 1 } = {}) {
  const rockD = `${caveOuter}Z${CAVE_DOOR}Z`;
  return {
    lines: [CAVE_DOOR, caveOuter],
    fine: [
      'M30 150l12 8l2 12M370 160l-10 12l2 12M120 46l8 10M262 36l-6 12M60 82l10 4',
      hatch(28, 230, 60, 120, 6, 8, 200, 3),
      hatch(342, 120, 372, 230, 6, 8, -20, 5),
      hatch(110, 92, 290, 90, 8, 6, 250, 7),
    ],
    washes: [wash(PAL.grey, 0.58, rockD, 'evenodd'), wash(PAL.slate, 0.2, rockD, 'evenodd'), wash(PAL.slate, 0.13 * shade, `${CAVE_DOOR}Z`)],
  };
}

/** A night sky: a soft slate wash (path d) with the moon cut out of it, the moon, and a few stars. */
export function nightSky(d, [mx, my], r = 20, stars = []) {
  const moon = oval(mx, my, r, r);
  return {
    washes: [wash(PAL.slate, 0.22, `${d}${moon}`, 'evenodd'), wash(PAL.sky, 0.18, `${d}${moon}`, 'evenodd'), wash(PAL.ochre, 0.3, moon)],
    lines: [moon],
    fine: [`M${mx - r * 0.35} ${my - r * 0.2}q${f(r * 0.15)} ${f(-r * 0.15)} ${f(r * 0.3)} 0M${mx + r * 0.2} ${my + r * 0.3}q${f(r * 0.12)} ${f(-r * 0.12)} ${f(r * 0.24)} 0`],
    once: stars.map(([x, y, s = 4]) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}`),
  };
}

/** A big jungle leaf from (0,0) pointing along +x, length len, with its midrib and veins. */
export function leaf(len = 40, w = 0.36) {
  const h = len * w;
  const d = `M0 0C${f(len * 0.2)} ${f(-h)} ${f(len * 0.7)} ${f(-h)} ${len} 0C${f(len * 0.7)} ${f(h)} ${f(len * 0.2)} ${f(h)} 0 0Z`;
  const veins = [0.3, 0.5, 0.7].map((t) => `M${f(len * t)} 0l${f(len * 0.12)} ${f(-h * 0.6)}M${f(len * t)} 0l${f(len * 0.12)} ${f(h * 0.6)}`).join('');
  return { lines: [d], fine: [`M0 0L${f(len * 0.92)} 0`, veins], washes: [wash(PAL.green, 0.75, d)] };
}

/** A bunch of leaves fanned out from (0,0): one per angle (degrees), length len. */
export function leaves(angles, len = 40) {
  return merge(...angles.map((a, i) => place(leaf(len * (0.85 + ((i * 37) % 30) / 100)), `rotate(${a})`)));
}

/** The little clay pot of glowing coals (base centre 0,0), about 34 wide, with its warm glow. */
export function firePot({ glow = true } = {}) {
  const pot = 'M-14 -26C-20 -20 -20 -6 -12 -1C-6 2 6 2 12 -1C20 -6 20 -20 14 -26Z';
  const rim = 'M-17 -26C-17 -30 17 -30 17 -26C17 -22 -17 -22 -17 -26Z';
  const coals = 'M-13 -27C-12 -34 -6 -36 -2 -33C1 -38 9 -37 10 -32C14 -32 15 -28 13 -27Z';
  const flame = 'M-6 -32C-8 -38 -4 -42 -3 -48C0 -43 2 -44 3 -49C7 -42 8 -36 5 -32Z';
  const part = {
    lines: [pot, rim],
    fine: [coals, flame, 'M-10 -14q10 4 20 0'],
    washes: [wash(PAL.terracotta, 0.8, `${pot}${rim}`), wash(PAL.ochre, 0.3, pot), wash(PAL.red, 0.85, coals), wash(PAL.ochre, 0.9, flame), wash(PAL.red, 0.5, flame)],
  };
  if (glow) {
    part.washes.unshift(wash(PAL.ochre, 0.3, oval(0, -32, 34, 30)));
    part.fine.push(rays(0, -34, 22, 32, 9, 4, -10));
  }
  return part;
}

/** The burning branch (held at 0,0), pointing up along -y, about 90 long, a flame at its top. */
export function burningBranch() {
  const stick = limb([[0, 12, 6], [0, -30, 5.5], [2, -62, 5]]);
  const twig = 'M0 -24l10 -10M1 -44l-8 -8';
  const flame = 'M-14 -60C-22 -74 -10 -84 -10 -98C-4 -90 -2 -94 2 -112C8 -96 12 -98 16 -104C22 -90 24 -74 14 -60C8 -56 -8 -56 -14 -60Z';
  const core = 'M-6 -62C-10 -70 -4 -76 -2 -84C1 -78 4 -78 6 -84C10 -74 10 -66 6 -62Z';
  return {
    lines: [stick, flame],
    fine: [twig, core, rays(2, -80, 30, 42, 10, 9, 0)],
    washes: [wash(PAL.ochre, 0.28, oval(2, -80, 44, 42)), wash(PAL.terracotta, 0.7, `${stick}Z`), wash(PAL.grey, 0.4, `${stick}Z`), wash(PAL.ochre, 0.9, flame), wash(PAL.red, 0.75, flame), wash(PAL.ochre, 0.9, core)],
    whites: [core],
  };
}

/** Grey rock: a rounded boulder outline, left foot at (0,0), width w and height h. */
export function rock(w = 120, h = 50) {
  const d = `M0 0C${f(-w * 0.04)} ${f(-h * 0.7)} ${f(w * 0.2)} ${-h} ${f(w * 0.48)} ${-h}C${f(w * 0.8)} ${-h} ${f(w * 1.04)} ${f(-h * 0.7)} ${w} 0`;
  return {
    lines: [d],
    fine: [`M${f(w * 0.2)} ${f(-h * 0.55)}l8 4M${f(w * 0.7)} ${f(-h * 0.7)}l-6 6l2 6`, hatch(w * 0.78, -h * 0.5, w * 0.95, -4, 4, 7, 200, 3)],
    washes: [wash(PAL.grey, 0.6, `${d}Z`), wash(PAL.slate, 0.2, `${d}Z`)],
  };
}
