import { PAL, rays, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { cow } from '../hans-in-luck/characters.mjs';

// Tom Thumb: Tom, his father and mother, the brown horse and its cart, the two strangers, the two
// robbers, the cook, the cow (the cow of Hans in Luck), the fat wolf and the snail shell, shared by
// the ten pictures. Each is drawn once here and placed in each picture with a transform (place).
// The build only draws files named <n>.mjs, so this file is not a picture. Standing characters have
// their feet at y = 0 and look at us.

export { at, compose, cow, dot, merge, oval, place };

const closed = (list) => list.map((d) => `${d}Z`).join('');

/** Sound or shout marks: short strokes fanning out from (x, y) towards angle a (degrees). */
export function shout(x, y, a = 0, r1 = 6, r2 = 16, n = 3, spread = 50) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const t = ((a - spread / 2 + (spread * i) / Math.max(1, n - 1)) * Math.PI) / 180;
    d += `M${f(x + Math.cos(t) * r1)} ${f(y + Math.sin(t) * r1)}L${f(x + Math.cos(t) * r2)} ${f(y + Math.sin(t) * r2)}`;
  }
  return d;
}

/** Burst rays (a sneeze, a fright) around (cx, cy). */
export const burst = (cx, cy, r1, r2, n, seed = 3, offset = 0) => rays(cx, cy, r1, r2, n, seed, offset);

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.6, hand = 4.4) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

// =============================================================================================
// FACES (head centre at 0,0, a face of radius 14; place with scale(r / 14)). mood: 'happy' (open
// eyes, a smile), 'wow' (eyes wide, mouth an "o", eyebrows up), 'grin' (a sly toothy grin), 'shout'
// (mouth wide open), 'sleep' (eyes shut, a little smile), 'cross'. look: -1 .. 1 moves the eyes,
// nose and mouth towards our left or right.
// =============================================================================================
function face({ mood = 'happy', look = 0, nose = 'small', cheeks = true } = {}) {
  const lx = look * 3.5;
  const ex = 5;
  const ey = -1;
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  if (mood === 'sleep') {
    fine.push(`M${-ex - 3 + lx} ${ey}q3 3 6 0M${ex - 3 + lx} ${ey}q3 3 6 0`, `M${-3 + lx} 7q3 2.5 6 0`);
  } else {
    const r = mood === 'wow' ? 2.3 : 1.9;
    fills.push(dot(-ex + lx * 1.2, ey, r), dot(ex + lx * 1.2, ey, r));
    glints.push(dot(-ex + lx * 1.2 - 0.6, ey - 0.7, 0.6), dot(ex + lx * 1.2 - 0.6, ey - 0.7, 0.6));
    if (mood === 'wow') {
      fills.push(oval(lx, 8, 2.2, 3));
      fine.push(`M${-ex - 3 + lx} ${ey - 6}q3 -3 6 0M${ex - 3 + lx} ${ey - 6}q3 -3 6 0`);
    } else if (mood === 'grin') {
      const m = `M${-7 + lx} 5C${-4 + lx} 11 ${4 + lx} 11 ${7 + lx} 5C${3 + lx} 6.5 ${-3 + lx} 6.5 ${-7 + lx} 5Z`;
      fine.push(m, `M${-3 + lx} 6.3l0.4 2.6M${lx} 6.6l0 3M${3 + lx} 6.3l-0.4 2.6`, `M${-ex - 3 + lx} ${ey - 4}L${-ex + 3 + lx} ${ey - 2.5}M${ex + 3 + lx} ${ey - 4}L${ex - 3 + lx} ${ey - 2.5}`);
      whites.push(m);
    } else if (mood === 'shout') {
      const m = `M${-5 + lx} 5C${-5 + lx} 15 ${5 + lx} 15 ${5 + lx} 5C${2 + lx} 4 ${-2 + lx} 4 ${-5 + lx} 5Z`;
      fine.push(m);
      washes.push({ c: PAL.red, o: 0.8, d: m });
    } else if (mood === 'cross') {
      fine.push(`M${-ex - 3 + lx} ${ey - 5}L${-ex + 3 + lx} ${ey - 3}M${ex + 3 + lx} ${ey - 5}L${ex - 3 + lx} ${ey - 3}`, `M${-4 + lx} 8q4 -3 8 0`);
    } else fine.push(`M${-5 + lx} 6q5 5 10 0`);
  }
  if (nose === 'long') fine.push(`M${lx} 0C${2 + lx * 2} 3 ${4 + lx * 2} 5 ${2 + lx * 2} 6`);
  else fine.push(`M${lx} 1.5c1.8 1.2 1.8 3 -0.6 3.2`);
  if (cheeks) washes.push({ c: PAL.rose, o: 0.6, d: dot(-8.5 + lx, 4.5, 2.6) + dot(8.5 + lx, 4.5, 2.6) });
  return { fine, fills, glints, washes, whites };
}

// =============================================================================================
// PEOPLE: one builder for every grown-up. Arms are limb centrelines from the shoulders (±shW, sh),
// given as offsets for the right arm (+x; the left arm is the mirror image); legs run from the hips
// (±hipW, hip) to the ground. A garment hides the legs above its hem.
// =============================================================================================
const ARM = {
  down: [[0, 0], [4, 22], [6, 44]],
  hip: [[0, 0], [16, 20], [6, 38]],
  out: [[0, 0], [20, 6], [42, 8]],
  up: [[0, 0], [8, -22], [12, -46]],
  wave: [[0, 0], [20, -4], [26, -34]],
  // the hand held up in front at shoulder height (a candle, a little boy)
  hold: [[0, 0], [16, 18], [22, -4]],
  // reaching forward and down (a stick)
  reach: [[0, 0], [18, 18], [36, 32]],
  // an open hand held out in front, palm up, at waist height
  offer: [[0, 0], [12, 24], [32, 26]],
  // the hand up at the shoulder, holding a sack slung behind
  carry: [[0, 0], [14, 18], [6, -6]],
  // running: swinging back and forth
  swingF: [[0, 0], [16, 14], [30, 2]],
  swingB: [[0, 0], [10, 22], [26, 34]],
  // creeping: hands up in front, fingers ready
  creep: [[0, 0], [20, 12], [34, -2]],
};
const LEG = {
  stand: [[0, 0], [2, 32], [3, 62]],
  walkF: [[0, 0], [8, 32], [16, 62]],
  walkB: [[0, 0], [-4, 32], [-8, 62]],
  runF: [[0, 0], [18, 22], [28, 40]],
  runB: [[0, 0], [-6, 32], [-16, 60]],
  creep: [[0, 0], [16, 26], [20, 60]],
};
const mirror = (pts) => pts.map(([x, y, w]) => [-x, y, w]);

/** Cuts a limb centreline where it first passes below y (the hem of a coat), keeping the rest. */
function cutBelow(pts, y) {
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0, w0] = pts[i - 1];
    const [x1, y1, w1] = pts[i];
    if (y0 < y && y1 >= y) {
      const t = (y - y0) / (y1 - y0);
      return [[x0 + (x1 - x0) * t, y, w0 + (w1 - w0) * t], ...pts.slice(i).filter((p) => p[1] > y + 2)];
    }
  }
  return pts;
}

/**
 * sk: { hip, sh, shW, hipW, armK, legK, armW, legW }; head: a part placed with its centre at headAt;
 * garment: a part (body clothes) with its hem at y = hem; arms ['down', 'wave'] (our left, our right)
 * or explicit centreline offsets; legs likewise. lean (degrees) turns everything above the hips (or
 * above the hem, for a coat or a dress).
 */
function figure({ sk, head, headAt, garment, hem, arms = ['down', 'down'], legs = ['stand', 'stand'], sleeve, sleeveO = 0.6, trouser, boot = PAL.terracotta, lean = 0, front = null, shoes = 'boot' }) {
  const legParts = legs.map((l, i) => {
    const side = i === 0 ? -1 : 1;
    const raw = (typeof l === 'string' ? (side < 0 ? mirror(LEG[l]) : LEG[l]) : l).map(([x, y], j, a) => [
      side * sk.hipW + x,
      sk.hip + y * sk.legK,
      sk.legW * (1 - (0.25 * j) / (a.length - 1)),
    ]);
    const [fx, fy] = raw[raw.length - 1];
    const shoe = oval(fx + side * 3, fy - 1, 7, 4.4);
    const pts = hem != null ? cutBelow(raw, hem) : raw;
    const out = { lines: [shoe], washes: [{ c: boot, o: 0.85, d: shoe }, { c: PAL.ink, o: 0.35, d: shoe }] };
    if (pts.length >= 2 && shoes === 'boot') {
      const d = limb(pts);
      out.lines.unshift(d);
      out.washes.unshift({ c: trouser, o: 0.7, d: `${d}Z` });
    }
    return out;
  });
  const armParts = arms.map((a, i) => {
    const side = i === 0 ? -1 : 1;
    const pts = (typeof a === 'string' ? (side < 0 ? mirror(ARM[a]) : ARM[a]) : a).map(([x, y], j, arr) => [
      side * sk.shW + x * sk.armK,
      sk.sh + y * sk.armK,
      sk.armW * (1 - (0.2 * j) / (arr.length - 1)),
    ]);
    return arm(pts, sleeve, sleeveO, sk.armW * 0.6);
  });
  // a long garment bends at its hem (as if at the knees), so the legs below it stay joined on
  const L = `rotate(${lean} 0 ${hem != null && hem > sk.hip ? hem : sk.hip})`;
  const upper = merge(armParts[0], garment, front ?? {}, armParts[1], place(head, `translate(${headAt[0]} ${headAt[1]})`));
  return merge(...legParts, place(upper, L));
}

// The places where hands end up (for things held), in the figure's own coordinates before lean.
function handAt(sk, a, side) {
  const p = ARM[a] ?? a;
  const [x, y] = p[p.length - 1];
  return [side * sk.shW + side * x * sk.armK, sk.sh + y * sk.armK];
}

// ---------------------------------------------------------------------------------------------
// THE FATHER (feet at 0,0), about 160 tall to his hat: a farmer with a short brown beard, a slate
// felt hat, a long ochre smock over slate trousers, and brown boots.
const FA = { hip: -62, sh: -110, shW: 15, hipW: 8, armK: 1, legK: 1, armW: 10, legW: 12 };
export const FATHER_HEAD = [0, -130];
export const fatherHand = (a = 'offer', side = 1) => handAt(FA, a, side);
export function fatherHead({ mood = 'happy', look = 0 } = {}) {
  const r = 15;
  const fc = oval(0, 0, r, r + 1);
  const beard = 'M-14 2C-14 16 -6 22 0 22C6 22 14 16 14 2C10 10 6 12 0 12C-6 12 -10 10 -14 2Z';
  const hatCrown = 'M-12 -12C-12 -24 -6 -28 0 -28C6 -28 12 -24 12 -12Z';
  const hatBrim = 'M-24 -11C-14 -16 14 -16 24 -11C18 -7 -18 -7 -24 -11Z';
  const fm = place(face({ mood, look }), `scale(${r / 14})`);
  return merge(
    {
      lines: [fc, beard, hatCrown, hatBrim],
      fine: ['M-11 -14l22 0', 'M-15 -6c-3 0 -4 4 -1 6M15 -6c3 0 4 4 1 6'],
      washes: [
        { c: PAL.rose, o: 0.3, d: fc },
        { c: PAL.terracotta, o: 0.85, d: beard },
        { c: PAL.ink, o: 0.25, d: beard },
        { c: PAL.slate, o: 0.9, d: hatCrown + hatBrim },
      ],
    },
    fm,
  );
}
export function father({ mood = 'happy', look = 0, arms = ['down', 'down'], legs = ['stand', 'stand'], lean = 0, front = null } = {}) {
  const smock = 'M-15 -113C-22 -100 -26 -76 -30 -44C-14 -40 14 -40 30 -44C26 -76 22 -100 15 -113C6 -117 -6 -117 -15 -113Z';
  const garment = {
    lines: [smock],
    fine: ['M-10 -112C-8 -104 8 -104 10 -112', 'M-6 -104l0 10M0 -103l0 12M6 -104l0 10', 'M-27 -60C-10 -56 10 -56 27 -60'],
    washes: [{ c: PAL.ochre, o: 0.75, d: smock }],
  };
  return figure({ sk: FA, head: fatherHead({ mood, look }), headAt: FATHER_HEAD, garment, hem: -44, arms, legs, sleeve: PAL.ochre, sleeveO: 0.75, trouser: PAL.slate, lean, front });
}

// ---------------------------------------------------------------------------------------------
// THE MOTHER (feet at 0,0), about 150 tall: ochre hair in a bun, a long rose dress, a white apron,
// a little red kerchief at her neck.
const MO = { hip: -62, sh: -106, shW: 13, hipW: 7, armK: 0.95, legK: 1, armW: 9, legW: 10 };
export const MOTHER_HEAD = [0, -126];
export const motherHand = (a = 'offer', side = 1) => handAt(MO, a, side);
export function motherHead({ mood = 'happy', look = 0 } = {}) {
  const r = 14;
  const fc = oval(0, 0, r, r + 1);
  const hair = 'M-15 4C-18 -10 -10 -17 0 -17C10 -17 18 -10 15 4C13 -4 8 -9 0 -9C-8 -9 -13 -4 -15 4Z';
  const bun = oval(0, -20, 8, 6.5);
  return merge(
    {
      lines: [fc, hair, bun],
      fine: ['M-4 -21c3 2 6 2 8 0', 'M-8 -12c4 -3 8 -3 12 -1'],
      washes: [
        { c: PAL.rose, o: 0.3, d: fc },
        { c: PAL.ochre, o: 0.85, d: hair + bun },
      ],
    },
    face({ mood, look }),
  );
}
export function mother({ mood = 'happy', look = 0, arms = ['down', 'down'], lean = 0, front = null } = {}) {
  const dress = 'M-13 -109C-18 -96 -18 -80 -16 -66C-24 -48 -30 -24 -32 -6C-12 -2 12 -2 32 -6C30 -24 24 -48 16 -66C18 -80 18 -96 13 -109C5 -112 -5 -112 -13 -109Z';
  const apron = 'M-13 -70C-17 -50 -20 -30 -20 -12C-7 -9 7 -9 20 -12C20 -30 17 -50 13 -70C4 -68 -4 -68 -13 -70Z';
  const scarf = 'M-8 -110C-4 -106 4 -106 8 -110L3 -101L0 -96L-3 -101Z';
  const garment = {
    lines: [dress],
    fine: [apron, scarf, 'M-13 -70C-18 -72 -20 -70 -19 -66M13 -70C18 -72 20 -70 19 -66'],
    washes: [
      { c: PAL.rose, o: 0.8, d: dress },
      { c: PAL.terracotta, o: 0.25, d: dress },
      { c: PAL.red, o: 0.8, d: scarf },
    ],
    whites: [apron],
  };
  return figure({ sk: MO, head: motherHead({ mood, look }), headAt: MOTHER_HEAD, garment, hem: -6, arms, legs: ['stand', 'stand'], sleeve: PAL.rose, sleeveO: 0.8, trouser: PAL.rose, boot: PAL.ink, lean, front, shoes: 'shoe' });
}

// ---------------------------------------------------------------------------------------------
// THE TWO STRANGERS (feet at 0,0), about 190 tall: tall thin men in long coats with long noses.
//   who: 'hat' wears a slate coat and a wide-brimmed black hat (Tom rides on its brim, at
//   STRANGER_BRIM, just right of his hat's crown); 'bowler' wears a terracotta coat, a red scarf and
//   a little round black bowler hat.
const ST = { hip: -80, sh: -140, shW: 12, hipW: 6, armK: 1.15, legK: 1.25, armW: 8, legW: 9 };
export const STRANGER_HEAD = [0, -158];
export const STRANGER_BRIM = [28, -170];
export const strangerHand = (a = 'reach', side = 1) => handAt(ST, a, side);
export const STRANGER_BEND = [0, -34];
export function strangerHead(who = 'hat', { mood = 'wow', look = 0 } = {}) {
  const r = 13;
  const fc = oval(0, 0, r - 1, r + 2);
  const parts = [face({ mood, look, nose: 'long', cheeks: false })];
  if (who === 'hat') {
    const crown = 'M-11 -12C-12 -26 -8 -30 0 -30C8 -30 12 -26 11 -12Z';
    const brim = 'M-34 -11C-24 -18 24 -18 34 -11C26 -6 -26 -6 -34 -11Z';
    parts.push({
      lines: [fc, crown, brim],
      fine: ['M-11 -16C-4 -18 4 -18 11 -16', 'M-6 13c3 2 9 2 12 0'],
      washes: [
        { c: PAL.rose, o: 0.25, d: fc },
        { c: PAL.ink, o: 0.72, d: crown + brim },
        { c: PAL.red, o: 0.6, d: 'M-11 -16C-4 -18 4 -18 11 -16L11 -13C4 -14 -4 -14 -11 -13Z' },
      ],
    });
  } else {
    const bowler = 'M-13 -10C-14 -24 -8 -28 0 -28C8 -28 14 -24 13 -10Z';
    const rim = 'M-18 -10C-10 -13 10 -13 18 -10C12 -7 -12 -7 -18 -10Z';
    const tache = 'M-8 6C-5 3 -2 4 0 5C2 4 5 3 8 6C5 7 2 7 0 6C-2 7 -5 7 -8 6Z';
    parts.push({
      lines: [fc, bowler, rim],
      fine: [tache],
      washes: [
        { c: PAL.rose, o: 0.25, d: fc },
        { c: PAL.ink, o: 0.72, d: bowler + rim },
        { c: PAL.terracotta, o: 0.9, d: tache },
      ],
    });
  }
  return place(merge(...parts), 'translate(0 0)');
}
export function stranger(who = 'hat', { mood = 'wow', look = 0, arms = ['down', 'down'], legs = ['stand', 'stand'], lean = 0, front = null } = {}) {
  const coat = 'M-12 -143C-16 -120 -18 -80 -22 -34C-8 -30 8 -30 22 -34C18 -80 16 -120 12 -143C4 -146 -4 -146 -12 -143Z';
  const lapels = 'M-6 -142L0 -124L6 -142M0 -124L0 -36';
  const colour = who === 'hat' ? PAL.slate : PAL.terracotta;
  const garment = {
    lines: [coat],
    fine: [lapels, dot(3.5, -112, 1.2), dot(3.5, -96, 1.2), dot(3.5, -80, 1.2), 'M-14 -86l7 0M14 -86l-7 0'],
    washes: [{ c: colour, o: 0.75, d: coat }],
  };
  if (who === 'bowler') {
    const scarf = 'M-9 -144C-4 -140 4 -140 9 -144L7 -136C2 -134 -2 -134 -7 -136ZM2 -136L-4 -112L2 -112L6 -135Z';
    garment.lines.push(scarf);
    garment.washes.push({ c: PAL.red, o: 0.85, d: scarf });
  }
  return figure({ sk: ST, head: strangerHead(who, { mood, look }), headAt: STRANGER_HEAD, garment, hem: -34, arms, legs, sleeve: colour, sleeveO: 0.75, trouser: PAL.grey, boot: PAL.ink, lean, front });
}

// ---------------------------------------------------------------------------------------------
// THE TWO ROBBERS (feet at 0,0), about 130 tall: stocky, with black masks over their eyes, flat caps
// and stubbly chins; who: 'grey' (a grey cap, a slate-and-white striped jersey) or 'red' (a red cap,
// a green jersey). sack: a lumpy sack slung over the shoulder (empty-handed when running away).
const RB = { hip: -50, sh: -94, shW: 17, hipW: 8, armK: 0.95, legK: 0.8, armW: 10, legW: 11 };
export const ROBBER_HEAD = [0, -114];
export function robberHead(who = 'grey', { mood = 'grin', look = 0 } = {}) {
  const r = 15;
  const fc = oval(0, 0, r, r);
  const cap = 'M-15 -6C-16 -18 -8 -22 2 -22C12 -22 17 -16 16 -6C6 -9 -6 -9 -15 -6Z';
  const peak = 'M4 -8C10 -10 20 -10 24 -6C18 -3 10 -4 4 -5Z';
  const mask = 'M-15 -6C-6 -4 6 -4 15 -6L15 3C6 1 -6 1 -15 3Z';
  const stubble = 'M-9 10l0.5 0M-6 13l0.5 0M-2 14l0.5 0M2 14l0.5 0M6 13l0.5 0M9 10l0.5 0M-4 11l0.5 0M4 11l0.5 0';
  const fm = face({ mood, look, cheeks: false });
  // the eyes peer out of holes in the mask
  const holes = dot(-5 + look * 4.2, -1, 3.2) + dot(5 + look * 4.2, -1, 3.2);
  return merge(
    {
      lines: [fc, cap, peak, mask],
      fine: [stubble],
      washes: [
        { c: PAL.rose, o: 0.3, d: fc },
        { c: who === 'grey' ? PAL.grey : PAL.red, o: 0.85, d: cap + peak },
        { c: PAL.ink, o: 0.85, d: mask },
      ],
      whites: [holes],
    },
    fm,
  );
}
export function sack() {
  const d = 'M-14 -4C-24 -10 -24 -30 -12 -38C-6 -42 6 -42 12 -36C22 -28 22 -8 12 -2C4 2 -6 2 -14 -4Z';
  const neck = 'M6 -38C10 -44 14 -48 18 -46C16 -42 12 -38 10 -36Z';
  return { lines: [d, neck], fine: ['M-4 -30c4 4 2 12 -2 16', 'M4 -40l4 4'], washes: [{ c: PAL.ochre, o: 0.55, d }, { c: PAL.grey, o: 0.5, d: d + neck }] };
}
export function robber(who = 'grey', { mood = 'grin', look = 0, arms = ['creep', 'creep'], legs = ['creep', 'creep'], lean = 0, withSack = false } = {}) {
  const jersey = 'M-17 -96C-24 -84 -24 -64 -20 -46C-8 -42 8 -42 20 -46C24 -64 24 -84 17 -96C6 -100 -6 -100 -17 -96Z';
  const stripes = who === 'grey' ? 'M-22 -84C-8 -80 8 -80 22 -84M-23 -72C-8 -68 8 -68 23 -72M-22 -60C-8 -56 8 -56 22 -60' : 'M-8 -96l0 6M8 -96l0 6';
  const garment = {
    lines: [jersey],
    fine: [stripes],
    washes: [{ c: who === 'grey' ? PAL.slate : PAL.green, o: who === 'grey' ? 0.55 : 0.8, d: jersey }],
  };
  const fig = figure({ sk: RB, head: robberHead(who, { mood, look }), headAt: ROBBER_HEAD, garment, hem: -46, arms, legs, sleeve: who === 'grey' ? PAL.slate : PAL.green, sleeveO: 0.6, trouser: PAL.ink, boot: PAL.ink, lean });
  if (!withSack) return fig;
  return merge(place(sack(), `rotate(${lean} 0 ${RB.hip}) translate(30 -70) rotate(16) scale(1.1)`), fig);
}

// ---------------------------------------------------------------------------------------------
// THE COOK (feet at 0,0), about 150 tall: a plump woman in a long white nightgown and a white
// nightcap with a red bobble, holding up a candle (its flame at the end of her right arm, COOK_FLAME).
const CK = { hip: -60, sh: -104, shW: 16, hipW: 8, armK: 0.95, legK: 1, armW: 11, legW: 10 };
export const COOK_HEAD = [0, -124];
export const cookHand = (a = 'hold', side = 1) => handAt(CK, a, side);
export function candle() {
  const dish = 'M-10 0C-10 4 10 4 10 0C6 -2 -6 -2 -10 0Z';
  const stick = 'M-3 -1L-3 -18L3 -18L3 -1Z';
  const flame = 'M0 -30C-4 -26 -4 -22 0 -20C4 -22 4 -26 0 -30Z';
  return {
    lines: [dish, stick],
    fine: [flame, 'M0 -18l0 -2', 'M10 1C16 2 16 -4 11 -3'],
    washes: [
      { c: PAL.ochre, o: 0.9, d: dish },
      { c: PAL.red, o: 0.8, d: flame },
      { c: PAL.ochre, o: 1, d: flame },
    ],
    whites: [stick],
  };
}
export function cook({ mood = 'wow', look = 0, arms = ['out', 'hold'] } = {}) {
  const r = 15;
  const fc = oval(0, 0, r, r);
  const cap = 'M-17 2C-20 -12 -12 -22 0 -22C10 -22 18 -14 20 -6C26 -10 32 -6 34 2C30 0 26 0 22 4C20 0 18 -2 16 -4C10 -8 -10 -8 -17 2Z';
  const frill = 'M-17 2C-15 -2 -12 2 -10 -2C-8 2 -5 -2 -3 1';
  const head = merge(
    { lines: [fc, cap], fine: [frill, dot(36, 4, 4)], washes: [{ c: PAL.rose, o: 0.32, d: fc }, { c: PAL.red, o: 0.9, d: dot(36, 4, 4) }], whites: [cap] },
    face({ mood, look }),
  );
  const gown = 'M-16 -107C-24 -90 -26 -70 -24 -60C-30 -40 -34 -22 -36 -6C-12 -1 12 -1 36 -6C34 -22 30 -40 24 -60C26 -70 24 -90 16 -107C6 -111 -6 -111 -16 -107Z';
  const garment = {
    lines: [gown],
    fine: ['M-8 -106C-4 -100 4 -100 8 -106', 'M-30 -14C-10 -10 10 -10 30 -14', 'M-10 -60l2 30M10 -60l-2 30'],
    washes: [{ c: PAL.sky, o: 0.3, d: gown }],
  };
  const fig = figure({ sk: CK, head, headAt: COOK_HEAD, garment, hem: -6, arms, legs: ['stand', 'stand'], sleeve: PAL.sky, sleeveO: 0.3, trouser: PAL.rose, boot: PAL.terracotta, shoes: 'shoe' });
  const [hx, hy] = handAt(CK, arms[1], 1);
  return merge(fig, place(candle(), `translate(${hx} ${hy - 2})`));
}

// =============================================================================================
// TOM THUMB (feet at 0,0, facing us), 60 tall at scale 1 (placed much smaller beside the others): a
// big round head with bright eyes, a pointed red cap whose tip flops over to our right, a green
// jacket with a belt, slate breeches and terracotta boots. Head at TOM_HEAD; shoulders at (±7,-25).
//   arms: [left, right] from TOM_ARMS (call: right hand cupped at his mouth, left arm out).
//   legs: from TOM_LEGS. upper: draws only from the waist up (inside an ear, a shell, a hand).
//   glow: a soft ochre halo behind him, so he stands out when he is tiny. thin: all ink thinner,
//   for when he is placed very small.
// =============================================================================================
export const TOM_HEAD = [0, -38];
export const TOM_ARMS = {
  down: [[[-7, -25, 5], [-9, -18, 4.5], [-10, -12, 4]], [[7, -25, 5], [9, -18, 4.5], [10, -12, 4]]],
  call: [[[-7, -25, 5], [-15, -26, 4.5], [-22, -30, 4]], [[7, -25, 5], [12, -26, 4.5], [8, -33, 4]]],
  wave: [[[-7, -25, 5], [-9, -18, 4.5], [-10, -12, 4]], [[7, -25, 5], [14, -32, 4.5], [16, -44, 4]]],
  out: [[[-7, -25, 5], [-15, -30, 4.5], [-23, -36, 4]], [[7, -25, 5], [15, -30, 4.5], [23, -36, 4]]],
  // hands up beside his head, holding the rim he peeps over
  peep: [[[-7, -25, 5], [-14, -24, 4.5], [-15, -32, 4]], [[7, -25, 5], [14, -24, 4.5], [15, -32, 4]]],
  // both hands cupped at his mouth, shouting
  shout: [[[-7, -25, 5], [-12, -24, 4.5], [-8, -33, 4]], [[7, -25, 5], [12, -24, 4.5], [8, -33, 4]]],
  // sleeping: arms folded in front
  fold: [[[-7, -25, 5], [-9, -17, 4.5], [2, -17, 4]], [[7, -25, 5], [9, -17, 4.5], [-2, -16, 4]]],
};
export const TOM_LEGS = {
  stand: [[[-4, -10, 6], [-4, -5, 5.5], [-4, -1, 5]], [[4, -10, 6], [4, -5, 5.5], [4, -1, 5]]],
  // sitting with his legs dangling in front
  sit: [[[-4, -10, 6], [-6, -5, 5.5], [-7, 0, 5]], [[4, -10, 6], [6, -5, 5.5], [7, 0, 5]]],
  // flying: kicking out behind
  fly: [[[-4, -10, 6], [-10, -5, 5.5], [-15, -3, 5]], [[4, -10, 6], [9, -3, 5.5], [12, 2, 5]]],
  run: [[[-4, -10, 6], [-9, -6, 5.5], [-12, -1, 5]], [[4, -10, 6], [7, -5, 5.5], [11, -2, 5]]],
};
export function tom({ mood = 'happy', look = 0, arms = TOM_ARMS.down, legs = TOM_LEGS.stand, upper = false, glow = false, thin = false } = {}) {
  const head = oval(0, 0, 11, 11.5);
  const cap = 'M-12 -3C-13 -14 -8 -22 0 -24C6 -28 12 -30 18 -26C22 -22 22 -16 19 -12C17 -16 14 -18 12 -16C13 -12 13 -6 12 -3C4 -7 -4 -7 -12 -3Z';
  const bobble = dot(19.5, -11, 2.6);
  const hair = 'M-11 -2C-9 2 -7 -1 -5 1M11 -2C9 2 7 -1 5 1';
  const m = place(face({ mood, look }), 'scale(0.72)');
  const headPart = merge(
    {
      lines: [head, cap],
      fine: [hair, bobble, 'M-12 -3C-4 -7 4 -7 12 -3'],
      washes: [
        { c: PAL.rose, o: 0.3, d: head },
        { c: PAL.red, o: 0.92, d: cap + bobble },
        { c: PAL.terracotta, o: 0.7, d: 'M-11 -3C-9 2 -7 -1 -5 1L-5 -4ZM11 -3C9 2 7 -1 5 1L5 -4Z' },
      ],
    },
    m,
  );
  const jacket = 'M-7 -27C-10 -22 -11 -16 -11 -9C-4 -7 4 -7 11 -9C11 -16 10 -22 7 -27C3 -29 -3 -29 -7 -27Z';
  const belt = 'M-11 -13C-4 -11 4 -11 11 -13L11 -10C4 -8 -4 -8 -11 -10Z';
  const body = { lines: [jacket], fine: ['M0 -27L0 -13', dot(0, -21, 0.7)], washes: [{ c: PAL.green, o: 0.95, d: jacket }, { c: PAL.ink, o: 0.75, d: belt }] };
  const armParts = arms.map((a) => arm(a, PAL.green, 0.95, 2.6));
  const legParts = upper
    ? []
    : legs.map((l) => {
        const d = limb(l);
        const [x, y] = l[l.length - 1];
        const b = oval(x + (x < 0 ? -1.5 : 1.5), y, 4, 2.6);
        return { lines: [d, b], washes: [{ c: PAL.slate, o: 0.8, d: `${d}Z` }, { c: PAL.terracotta, o: 0.95, d: b }, { c: PAL.ink, o: 0.3, d: b }] };
      });
  const parts = [];
  if (glow) parts.push({ washes: [{ c: PAL.ochre, o: 0.45, d: oval(0, -30, 30, 34) }] });
  parts.push(...legParts, body, ...armParts, place(headPart, `translate(${TOM_HEAD[0]} ${TOM_HEAD[1]})`));
  const out = merge(...parts);
  if (thin) {
    out.fine = [...out.lines, ...out.fine];
    out.lines = [];
  }
  return out;
}

/** Tom as a tiny figure (for a dot in a distant ear): a red cap, a pink face, a green body. */
export function tomDot() {
  const cap = 'M-4 -9C-4 -14 0 -16 4 -15C3 -13 3 -11 4 -9Z';
  const head = dot(0, -7, 3.4);
  const body = 'M-3.5 -4L3.5 -4L4 2L-4 2Z';
  return {
    fine: [head, cap, body],
    washes: [{ c: PAL.red, o: 1, d: cap }, { c: PAL.rose, o: 0.5, d: head }, { c: PAL.green, o: 1, d: body }],
  };
}

// =============================================================================================
// THE HORSE (hooves on y = 0), walking to the right: a big brown horse with a dark mane and tail,
// a white blaze and a red bridle and collar. About 190 tall and 200 long. Its head is drawn on its
// own (horseHead, origin at the cheek), so the cover can show it close up. Tom rides in its near
// ear, whose hollow is at HEAD_EAR (head coordinates) or HORSE_EAR (horse coordinates).
// =============================================================================================
export const HEAD_EAR = [-6, -46];
const earT = (k) => `translate(-7 -26) scale(${k}) translate(7 26)`;
/** Where the ear's hollow is when the ear is drawn k times bigger (horseHead({ ear: k })). */
export const headEar = (k = 1) => at(...HEAD_EAR, earT(k));
const H_HEAD_T = 'translate(106 -196) rotate(4) scale(1.3)';
const BODY_EAR = 0.75;
export function horseHead({ earOpen = false, ear: k = BODY_EAR } = {}) {
  const head = 'M-14 -30C2 -30 16 -18 30 -2C38 6 46 12 48 22C50 34 42 40 34 38C26 36 20 30 12 28C2 30 -12 28 -20 18C-26 8 -26 -6 -24 -16C-22 -24 -18 -30 -14 -30Z';
  const cheek = 'M-2 24C-16 18 -16 0 -4 -4';
  // the far ear behind, the near ear in front (a big cup, its hollow facing us)
  const farEar = 'M-24 -22C-36 -32 -38 -48 -34 -58C-26 -50 -20 -40 -16 -28Z';
  const ear = transformPath('M-18 -26C-24 -40 -18 -60 -6 -72C6 -60 10 -40 4 -26C-2 -22 -12 -22 -18 -26Z', earT(k));
  const earIn = transformPath('M-13 -30C-17 -42 -13 -56 -6 -64C1 -56 4 -42 0 -30C-4 -28 -9 -28 -13 -30Z', earT(k));
  const blaze = 'M2 -24C8 -16 18 -6 28 4C34 10 40 16 42 20C38 22 34 18 30 14C22 6 12 -4 0 -16Z';
  const forelock = 'M-2 -28C4 -24 6 -18 4 -12C2 -16 0 -18 -2 -18C-2 -22 -4 -24 -6 -26Z';
  const nostril = oval(42, 24, 2, 3);
  const mouth = 'M46 33C42 35 38 35 34 33';
  // the red bridle: a band across the brow and one round the nose, joined by a cheek strap
  const brow = 'M-20 -18C-10 -22 2 -22 10 -18L8 -13C0 -17 -10 -17 -18 -13Z';
  const nose = 'M26 -6L32 -2L24 34L18 31Z';
  const strap = 'M-16 -14L-11 -15L1 25L-4 26ZM-2 22C6 24 14 26 22 30L21 34C12 30 4 28 -3 26Z';
  return {
    lines: [farEar, head, ear],
    fine: [earIn, cheek, nostril, mouth, forelock, blaze, brow, nose, strap],
    washes: [
      { c: PAL.terracotta, o: 0.78, d: head + farEar },
      { c: PAL.ink, o: 0.16, d: head + farEar },
      // with earOpen (Tom inside), the hollow is left pale so he shows up clearly
      { c: PAL.terracotta, o: 0.78, d: earOpen ? ear + earIn : ear, rule: 'evenodd' },
      { c: PAL.ink, o: 0.16, d: earOpen ? ear + earIn : ear, rule: 'evenodd' },
      { c: PAL.ink, o: 0.3, d: farEar },
      { c: PAL.rose, o: earOpen ? 0.3 : 0.7, d: earIn },
      { c: PAL.ink, o: earOpen ? 0 : 0.25, d: earIn },
      { c: PAL.ink, o: 0.6, d: forelock },
      { c: PAL.red, o: 0.75, d: brow + nose + strap },
    ],
    whites: [blaze],
    fills: [dot(8, -8, 2.8), nostril],
    glints: [dot(7.2, -9, 0.9)],
  };
}
export const HORSE_EAR = at(...headEar(BODY_EAR), H_HEAD_T);
export function horse() {
  // drawn in a shallow frame, then stretched down into a deep barrel on shorter, sturdier legs
  const T = 'translate(0 -70) scale(1 1.3) translate(0 78)';
  const tp = (d) => transformPath(d, T);
  const body = tp('M-74 -112C-76 -128 -58 -134 -28 -132C2 -130 26 -134 42 -128C58 -120 60 -98 52 -86C42 -76 16 -78 -10 -78C-38 -78 -60 -78 -70 -90C-74 -96 -74 -104 -74 -112Z');
  const neck = 'M34 -146C48 -170 60 -192 74 -210M86 -164C80 -136 66 -112 56 -96';
  const neckWash = 'M34 -146C48 -170 60 -192 74 -210L90 -196L86 -164C80 -136 66 -112 56 -96L36 -110Z';
  const mane = 'M76 -218C60 -208 48 -190 40 -174C36 -164 32 -154 28 -144C36 -146 40 -154 42 -160C46 -154 50 -162 52 -170C56 -166 58 -174 60 -182C64 -180 66 -188 68 -196C72 -194 74 -204 76 -210Z';
  const tail = tp('M-72 -118C-86 -112 -92 -94 -92 -64C-86 -72 -82 -76 -80 -70C-80 -86 -76 -102 -70 -110Z');
  const legPts = [
    [[30, -84, 18], [34, -44, 14], [38, -8, 12]],
    [[46, -86, 19], [52, -48, 14], [46, -22, 12], [54, -16, 12]],
    [[-56, -88, 21], [-62, -44, 14], [-58, -8, 12]],
    [[-42, -86, 21], [-34, -44, 14], [-30, -8, 12]],
  ];
  const legs = legPts.map((p) => limb(p));
  const hooves = legPts.map((p) => {
    const [x, y] = p[p.length - 1];
    return oval(x + 1, y + 3, 8, 5);
  });
  const collar = 'M40 -158C54 -162 66 -146 68 -124C70 -110 66 -102 58 -104C56 -122 50 -138 34 -148Z';
  const band = tp('M-10 -132L2 -132L4 -78L-8 -78Z');
  const h = place(horseHead(), H_HEAD_T);
  return merge(
    {
      lines: [tail, legs[0], legs[2], body, neck, legs[1], legs[3], mane, collar, band],
      fine: [...hooves, tp('M-54 -96q16 10 40 10')],
      washes: [
        { c: PAL.terracotta, o: 0.78, d: closed(legs) },
        { c: PAL.ink, o: 0.16, d: closed(legs) },
        { c: PAL.terracotta, o: 0.78, d: `${body}Z${neckWash}` },
        { c: PAL.ink, o: 0.16, d: `${body}Z${neckWash}` },
        { c: PAL.ink, o: 0.18, d: closed([legs[0], legs[2]]) },
        { c: PAL.ink, o: 0.55, d: `${mane}${tail}` },
        { c: PAL.slate, o: 0.6, d: `${mane}${tail}` },
        { c: PAL.slate, o: 0.9, d: hooves.join('') },
        { c: PAL.red, o: 0.85, d: collar + band },
        { c: PAL.ochre, o: 0.5, d: collar },
      ],
    },
    h,
  );
}

// THE CART (its wheel on y = 0, the front of its box at x = 0): a two-wheeled wooden farm cart with an
// empty seat plank and two shafts reaching forward (to the horse's collar, SHAFT_TIP, about 150 on).
export const SHAFT_TIP = [150, -118];
export function cart() {
  const box = 'M-130 -96L0 -96L-4 -54L-126 -54Z';
  const planks = 'M-128 -82L-2 -82M-127 -68L-3 -68M-90 -96L-90 -54M-44 -96L-44 -54';
  const seat = 'M-24 -110L4 -110L4 -104L-24 -104ZM-20 -104L-20 -96M0 -104L0 -96';
  const wheel = oval(-66, -42, 42, 42);
  const hub = oval(-66, -42, 7, 7);
  let spokes = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    spokes += `M${f(-66 + Math.cos(a) * 7)} ${f(-42 + Math.sin(a) * 7)}L${f(-66 + Math.cos(a) * 40)} ${f(-42 + Math.sin(a) * 40)}`;
  }
  const shaft = `M-4 -76L${SHAFT_TIP[0]} ${SHAFT_TIP[1]}`;
  return {
    lines: [box, wheel, hub, seat, shaft],
    fine: [planks, spokes, oval(-66, -42, 36, 36)],
    washes: [
      { c: PAL.ochre, o: 0.75, d: box + seat },
      { c: PAL.terracotta, o: 0.3, d: box },
      { c: PAL.terracotta, o: 0.6, d: wheel },
      { c: PAL.ink, o: 0.35, d: hub },
    ],
    whites: [oval(-66, -42, 34, 34)],
  };
}

// =============================================================================================
// THE SNAIL SHELL (the middle of its bottom at 0,0, opening to our right, at SHELL_MOUTH): an empty
// spiral shell, ochre and terracotta, about 60 long and 46 tall.
// =============================================================================================
export const SHELL_MOUTH = [22, -20];
export function snailShell({ empty = true } = {}) {
  const shell = 'M30 -6C26 2 -10 4 -26 -6C-36 -16 -32 -38 -14 -44C4 -50 22 -40 26 -26C28 -20 30 -12 30 -6Z';
  const mouth = 'M14 -4C8 -10 10 -32 22 -34C30 -30 32 -12 28 -4C24 0 18 0 14 -4Z';
  const spiral = 'M-4 -22C-4 -28 4 -28 4 -22C4 -14 -10 -14 -10 -22C-10 -34 10 -34 12 -22';
  return {
    lines: [shell, mouth],
    fine: [spiral, 'M-24 -12C-12 -2 4 -2 12 -6'],
    washes: [
      { c: PAL.ochre, o: 0.8, d: shell },
      { c: PAL.terracotta, o: 0.5, d: 'M-4 -22C-4 -28 4 -28 4 -22C4 -14 -10 -14 -10 -22C-10 -34 10 -34 12 -22C14 -10 -2 -6 -14 -12C-24 -20 -18 -40 -2 -40C-22 -42 -30 -20 -18 -10C-6 0 18 -6 12 -22Z' },
      { c: PAL.ink, o: empty ? 0.7 : 0.3, d: mouth },
    ],
  };
}

// =============================================================================================
// THE FAT WOLF, stuck in the drain hole (the middle of the hole at 0,0): only his front half pokes
// out towards us: a grey head with big ears (Tom rides in the near one, WOLF_EAR, on our right), a
// yellow eye rolled in alarm, and a huge round tummy jammed in the hole, his front paws dangling.
// =============================================================================================
export const WOLF_EAR = [28, -70];
export function fatWolf() {
  const tummy = oval(0, 6, 46, 40);
  // a long-snouted grey head seen from the front, with shaggy cheeks
  const head = 'M-22 -52C-20 -66 -8 -72 2 -72C12 -72 24 -66 26 -52C32 -48 36 -40 30 -34C34 -30 30 -24 24 -24C20 -18 12 -16 2 -16C-8 -16 -16 -18 -20 -24C-26 -24 -30 -30 -26 -34C-32 -40 -28 -48 -22 -52Z';
  const snout = 'M-7 -40C-10 -28 -9 -14 2 -8C13 -14 14 -28 11 -40C8 -46 -4 -46 -7 -40Z';
  const earL = 'M-20 -58L-36 -96L-6 -70Z';
  const earR = 'M8 -70L50 -104L28 -54Z';
  const earLIn = 'M-20 -62L-30 -86L-11 -68Z';
  const earRIn = 'M13 -69L42 -93L27 -60Z';
  const pawL = limb([[-30, 22, 12], [-36, 44, 10], [-34, 58, 10]]);
  const pawR = limb([[30, 22, 12], [36, 44, 10], [34, 58, 10]]);
  const eye = (x) => oval(x, -48, 5, 5.4);
  // worried brows, tilted up in the middle
  const brows = 'M-18 -56L-6 -59M20 -56L8 -59';
  const mouth = 'M-4 -13C-2 -7 6 -7 8 -13C4 -11 0 -11 -4 -13Z';
  const fur = 'M-30 -8l-6 -2M30 -8l6 -2M-38 20l-6 2M38 20l6 2M-28 -36l-6 2M32 -36l6 2';
  return {
    lines: [tummy, pawL, pawR, earL, earR, head, snout],
    fine: [eye(-10), eye(12), brows, fur, mouth, 'M-40 52l3 4M-34 54l0 5M30 54l0 5M36 52l-2 4'],
    washes: [
      { c: PAL.slate, o: 0.62, d: tummy },
      { c: PAL.slate, o: 0.62, d: closed([pawL, pawR]) },
      { c: PAL.slate, o: 0.62, d: head + earL + earR },
      { c: PAL.grey, o: 0.55, d: oval(0, 12, 28, 24) },
      { c: PAL.grey, o: 0.6, d: snout },
      { c: PAL.rose, o: 0.6, d: earLIn + earRIn },
      { c: PAL.ochre, o: 1, d: eye(-10) + eye(12) },
      { c: PAL.red, o: 0.8, d: mouth },
    ],
    fills: [oval(2, -21, 4.5, 3.2), dot(-9, -47, 2), dot(13, -47, 2)],
    glints: [dot(1, -22, 1)],
  };
}

// =============================================================================================
// HAY: a loose heap of straw (the middle of its bottom at 0,0, w wide, h tall), and a wisp.
// =============================================================================================
export function hay(w = 120, h = 50) {
  const d = `M${-w / 2} 0C${-w / 2} ${-h * 0.6} ${-w / 4} ${-h} 0 ${-h}C${w / 4} ${-h} ${w / 2} ${-h * 0.6} ${w / 2} 0Z`;
  let straws = '';
  for (let i = 0; i < 14; i++) {
    const x = -w / 2 + 8 + ((w - 16) * i) / 13;
    const y = -h * 0.2 - ((i * 37) % 11) / 11 * h * 0.6;
    straws += `M${f(x)} ${f(y)}l${f(((i % 3) - 1) * 8 + 6)} ${f(-6 - (i % 4))}`;
  }
  return { lines: [d], fine: [straws], washes: [{ c: PAL.ochre, o: 0.75, d }] };
}
