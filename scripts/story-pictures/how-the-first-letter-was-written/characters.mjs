import { PAL, hatch, rng, transformPath } from '../lib.mjs';
import { at, dot, f, limb, merge, oval, place } from '../peter-rabbit/characters.mjs';

// How the First Letter Was Written: the characters and things shared by the ten pictures, drawn once
// here and placed in each picture with a transform (place). The build only draws files named <n>.mjs,
// so this file is not a picture. Every person faces right with the feet (or the seat) on y = 0; flip
// with scale(-1 1).
//   Tegumai (Daddy): big and shaggy, a dark bushy beard, a grey bear-skin tunic.
//   Taffy: small, a wild golden mop of hair, a little terracotta fur dress.
//   Teshumai (Mummy): long auburn hair, an ochre spotted dress, a necklace of white shells.
//   The Stranger: short black hair with a red and a blue feather, a green tunic, a bag on his back.

export { at, compose, dot, f, limb, merge, oval, place } from '../peter-rabbit/characters.mjs';

const closed = (d) => `${d}Z`;
const wash = (c, o, d, rule) => (rule ? { c, o, d, rule } : { c, o, d });
const SKIN = PAL.rose;
const spots = (list) => list.map(([x, y], i) => oval(x, y, 3 + (i % 2), 2 + (i % 3) * 0.5)).join('');

// ---------------------------------------------------------------------------------------------
// Heads: centre 0,0, facing right (nose at x ≈ 15). The face's outline is drawn only where the hair
// does not cover it. eyes: 'open', 'wide' (horror), 'shut' (laughing), 'down' (looking down).
// mouth: 'smile', 'laugh', 'gasp', 'oh', 'tongue', 'flat'.
const faceFull =
  'M-12 -1C-12 -11 -6 -16 1 -16C8 -16 12.5 -11 12.5 -5C12.5 -2 15 0.5 15.5 3C15 4.2 13 4 12.8 5C12.5 10.5 8 14 1 14C-6 14 -12 8 -12 -1Z';
const faceFront = 'M8.5 -13.5C11.5 -11 12.5 -8 12.5 -5C12.5 -2 15 0.5 15.5 3C15 4.2 13 4 12.8 5C12.5 10.5 8 14 1 14C-4 14 -8 12 -10 8';
// the back of the head, from the back of the jaw over the crown to the hairline
const crown = 'C-12.5 3 -12.5 -9 -6 -14C-2 -16.5 4 -16.5 8.5 -13.5';
const ear = 'M-3 -3c-4 -1 -5 6 0 5';

/** A ragged outline along an arc (centre cx,cy; radius r) from angle a0 to a1 (degrees), n tufts. */
function ragged(cx, cy, rx, ry, a0, a1, n, depth, seed, spiky = false) {
  const r = rng(seed);
  const pt = (a, k) => [cx + Math.cos((a * Math.PI) / 180) * rx * k, cy + Math.sin((a * Math.PI) / 180) * ry * k];
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + 0.5)) / n;
    const b = a0 + ((a1 - a0) * (i + 1)) / n;
    const tip = pt(a + (r() - 0.5) * 6, 1 + depth * (0.7 + r() * 0.6));
    const end = pt(b, 1);
    d += spiky ? `L${f(tip[0])} ${f(tip[1])}L${f(end[0])} ${f(end[1])}` : `Q${f(tip[0])} ${f(tip[1])} ${f(end[0])} ${f(end[1])}`;
  }
  return d;
}

function eyesOf(kind) {
  if (kind === 'shut') return { fine: ['M3 -2.5q3 -3.6 6 0'] };
  if (kind === 'wide')
    return {
      whites: [oval(6, -3, 3.4, 4)],
      fine: [oval(6, -3, 3.4, 4), 'M2.5 -10q4 -3 7.5 -0.5'],
      fills: [dot(7, -3, 1.3)],
    };
  if (kind === 'down') return { fine: ['M3 -3.5q3 1.8 6 0'], fills: [dot(6.5, -1.6, 1.4)] };
  return { fine: ['M2.5 -7.5q3 -1.8 6.5 0'], fills: [dot(6, -3, 1.8)], glints: [dot(5.4, -3.6, 0.5)] };
}

function mouthOf(kind) {
  if (kind === 'laugh') return { fills: ['M3.5 6.5Q8.5 15 13 6Q8.5 8 3.5 6.5Z'] };
  if (kind === 'gasp') return { fills: [oval(9, 8.5, 2.4, 3.4)] };
  if (kind === 'oh') return { fills: [oval(9, 8.5, 1.5, 1.8)] };
  if (kind === 'flat') return { fine: ['M5 8.5l6 -0.5'] };
  if (kind === 'tongue') return { fine: ['M4.5 8q3.5 1.5 7 -0.5'], washes: [wash(PAL.red, 0.75, oval(11.5, 9, 2, 1.6))], once: [oval(11.5, 9, 2, 1.6)] };
  return { fine: ['M4.5 7.5q3.5 2.8 7 -0.5'] };
}

/** A face (skin, ear, eyes, mouth and cheek) without hair. */
function face({ eyes = 'open', mouth = 'smile', cheek = true } = {}) {
  return merge(
    { lines: [faceFront], fine: [ear], washes: [wash(SKIN, 0.45, faceFull)] },
    cheek ? { washes: [wash(PAL.rose, 0.55, dot(5, 3.5, 2.6))] } : {},
    eyesOf(eyes),
    mouthOf(mouth),
  );
}

// Daddy's hair: a shaggy dark mop, and a big bushy beard down onto his chest.
const dHair = `M8.5 -13.5${ragged(0, -2, 15, 16.5, -58, -232, 9, 0.22, 4)}L-10 8${crown}Z`;
const dFringe = 'M8.5 -13.5C5 -10 1 -12 -2 -9C-4 -12 -8 -10 -9 -7';
const dBeard = `M-9 3C-8 5 -6 6 -3 6C0 4 3 4 5 5.5C7 4.5 10 4.5 13 5C14.5 7 14.5 9 13.5 11${ragged(1, 11, 13, 13, 50, 165, 6, 0.32, 9, true)}C-11.5 8 -10.5 5 -9 3Z`;
export function daddyHead({ eyes = 'open', mouth = 'smile' } = {}) {
  const m = mouthOf(mouth);
  return merge(
    face({ eyes, mouth: 'none', cheek: false }),
    {
      lines: [closed(dHair), closed(dBeard)],
      fine: [dFringe, hatch(-8, -10, -10, 4, 3, 6, 100, 5), hatch(0, 12, 8, 18, 3, 6, 80, 6)],
      washes: [
        wash(PAL.slate, 0.9, closed(dHair)),
        wash(PAL.terracotta, 0.5, closed(dHair)),
        wash(PAL.slate, 0.85, closed(dBeard)),
        wash(PAL.terracotta, 0.45, closed(dBeard)),
        wash(PAL.rose, 0.5, dot(6, 2, 2.4)),
      ],
    },
    // the mouth sits in the beard; a smile is a paper gap with an ink line
    mouth === 'smile' ? { whites: ['M4 6.5Q8.5 11 13 6Q8.5 8.5 4 6.5Z'], fine: ['M4 6.5Q8.5 11 13 6'] } : m,
  );
}

// Taffy's hair: a wild golden mop sticking out all round, with a fringe.
const tHair = `M9.5 -12.5${ragged(-1, -3, 16, 17, -50, -235, 11, 0.38, 21, true)}L-10 8${crown.replace('8.5 -13.5', '9.5 -12.5')}Z`;
const tFringe = 'M9.5 -12.5L7 -8L4.5 -12L1.5 -8L-1 -12.5L-4 -8.5L-7 -13C-3 -16.5 4 -16.5 9.5 -12.5Z';
export function taffyHead({ eyes = 'open', mouth = 'smile' } = {}) {
  return merge(face({ eyes, mouth }), {
    lines: [closed(tHair)],
    fine: [tFringe, 'M-6 -20l-3 -6M2 -21l1 -6M-14 -8l-6 -2'],
    washes: [wash(PAL.ochre, 0.85, closed(tHair) + tFringe), wash(PAL.terracotta, 0.3, closed(tHair) + tFringe)],
  });
}

// Mummy's hair: long and auburn, falling down her back, with a curl over the forehead.
const mHair = `M9 -13C4 -20 -8 -21 -14 -13C-19 -6 -18 6 -17 18C-16 30 -19 40 -16 48C-12 51 -8 48 -7 42C-6 32 -8 20 -7 10L-10 8${crown.replace('8.5 -13.5', '9 -13')}Z`;
const mStrands = 'M-12 -6C-14 6 -12 24 -13 40M-9 14C-10 24 -10 32 -11 42';
export function mummyHead({ eyes = 'open', mouth = 'smile' } = {}) {
  return merge(face({ eyes, mouth }), {
    lines: [mHair],
    fine: [mStrands, 'M9 -13C6 -9 2 -10 0 -12', 'M1.5 -8.5q3 -1.6 6 0.5'],
    washes: [wash(PAL.terracotta, 0.85, mHair), wash(PAL.slate, 0.35, mHair)],
  });
}

// The Stranger's hair: short and black, with a red and a blue feather standing up at the back.
// mud: a lumpy hedgehog of sticky mud all over his head instead (and no feathers).
const sHair = `M9 -13C6 -22 -8 -24 -14 -16C-18 -10 -18 2 -14 9L-10 8${crown.replace('8.5 -13.5', '9 -13')}Z`;
const sFringe = 'M9 -13C7 -9 3 -9 1 -11C-1 -8 -4 -8 -6 -11C-6 -15 3 -17 9 -13Z';
const feather = (x, y, len, ang) => {
  const t = `translate(${x} ${y}) rotate(${ang})`;
  const vane = `M0 0C-5 ${-len * 0.3} -5 ${-len * 0.8} 0 ${-len}C5 ${-len * 0.8} 5 ${-len * 0.3} 0 0Z`;
  const rib = `M0 2L0 -${len * 0.95}`;
  const notches = `M0 -${len * 0.5}l4 -3M0 -${len * 0.35}l-4 -3`;
  return { vane: transformPath(vane, t), rib: transformPath(rib, t), notches: transformPath(notches, t) };
};
const F1 = feather(-8, -12, 24, -28);
const F2 = feather(-4, -14, 20, -6);
const mudHead = `M12 -8${ragged(0, -3, 16, 17, -30, -228, 13, 0.36, 33, true)}L-10 8C-12 0 -11 -6 -6 -8C-1 -10 6 -10 12 -8Z`;
const mudDrips = `${oval(3, -8, 2.2, 3.2)}${oval(-3, -8, 1.8, 2.6)}${oval(-11, 4, 1.8, 3)}`;
export function strangerHead({ eyes = 'open', mouth = 'smile', mud = false } = {}) {
  if (mud)
    return merge(face({ eyes, mouth }), {
      lines: [mudHead],
      fine: [mudDrips, hatch(-10, -16, 4, -18, 4, 5, 60, 13)],
      washes: [wash(PAL.terracotta, 0.8, mudHead + mudDrips), wash(PAL.slate, 0.55, mudHead + mudDrips), wash(PAL.terracotta, 0.4, oval(-2, 4, 4, 3))],
      once: ['M14 -8l3 -1M16 -4l3 0'],
    });
  return merge(
    {
      lines: [F1.vane, F2.vane],
      fine: [F1.rib, F2.rib, F1.notches, F2.notches],
      washes: [wash(PAL.red, 0.8, F1.vane), wash(PAL.sky, 0.85, F2.vane)],
    },
    face({ eyes, mouth }),
    { lines: [sHair], fine: [sFringe], washes: [wash(PAL.slate, 0.95, sHair + sFringe), wash(PAL.ink, 0.25, sHair + sFringe)] },
  );
}

// ---------------------------------------------------------------------------------------------
// Bodies. A person is built around the hips (0,0) in torso units, then lifted so the feet (or the
// seat) are on y = 0. arms: [back, front] limb centrelines from the shoulders (null leaves one out);
// legs: 'stand', 'walk', 'sit' (on the ground, legs forward), 'kneel', 'wade' (cut off by water).
// lean tips the upper body forward about the hips. Each person returns a part, plus `hands`: where
// its hands are in its own coordinates (feet at 0,0), so pictures can put things in them.

function arm(pts, tint = SKIN) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const hand = dot(x, y, pts[pts.length - 1][2] * 0.65);
  return { lines: [d], fine: [hand], washes: [wash(tint, 0.45, closed(d)), wash(SKIN, 0.5, hand)] };
}
const footAt = (x, y, s = 1) =>
  `M${f(x - 4 * s)} ${f(y - 5 * s)}C${f(x - 5 * s)} ${f(y - 1 * s)} ${f(x - 5 * s)} ${f(y + 1 * s)} ${f(x - 3 * s)} ${f(y + 1 * s)}L${f(x + 9 * s)} ${f(y + 1 * s)}C${f(x + 10 * s)} ${f(y - 2 * s)} ${f(x + 6 * s)} ${f(y - 4 * s)} ${f(x + 2 * s)} ${f(y - 5 * s)}Z`;
function leg(pts, foot = true, s = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const ft = foot ? footAt(x, y + 3 * s, s) : '';
  return { lines: [d, ft], washes: [wash(SKIN, 0.45, closed(d)), ft ? wash(SKIN, 0.55, ft) : null].filter(Boolean) };
}

/** Leg centrelines for a body with leg length L and leg width w, hips at 0,0. */
function legsFor(kind, L, w) {
  const s = L / 54;
  if (kind === 'walk')
    return [
      leg([[-3, 0, w], [-9, L * 0.5, w * 0.88], [-16, L * 0.9, w * 0.76]], true, s),
      leg([[4, 0, w], [11, L * 0.48, w * 0.88], [15, L * 0.9, w * 0.76]], true, s),
    ];
  if (kind === 'sit')
    return [
      leg([[4, -4, w], [L * 0.42, -L * 0.52, w * 0.9], [L * 0.7, -6 * s, w * 0.78]], true, s),
      leg([[8, -2, w], [L * 0.52, -L * 0.46, w * 0.9], [L * 0.84, -6 * s, w * 0.78]], true, s),
    ];
  if (kind === 'kneel')
    return [
      leg([[0, 0, w], [6, L * 0.52, w * 0.9], [-L * 0.36, L * 0.56, w * 0.75]], false, s),
      leg([[5, 0, w], [12, L * 0.5, w * 0.9], [-L * 0.28, L * 0.56, w * 0.75]], false, s),
    ];
  if (kind === 'wade')
    return [leg([[-5, 0, w], [-6, L * 0.3, w * 0.9]], false, s), leg([[5, 0, w], [6, L * 0.3, w * 0.9]], false, s)];
  return [leg([[-5, 0, w], [-6, L * 0.5, w * 0.88], [-6, L * 0.9, w * 0.76]], true, s), leg([[5, 0, w], [6, L * 0.5, w * 0.88], [7, L * 0.9, w * 0.76]], true, s)];
}
/** How far the hips are above the feet (or the seat), for each kind of legs. */
const hipHeight = (kind, L) => (kind === 'sit' ? L * 0.16 : kind === 'kneel' ? L * 0.6 : L);

/** A jagged fur hem from (x0,y) to (x1,y), points down by depth. */
function hem(x0, x1, y, n, depth) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = x0 + ((x1 - x0) * (i + 0.5)) / n;
    const b = x0 + ((x1 - x0) * (i + 1)) / n;
    d += `L${f(a)} ${f(y + depth)}L${f(b)} ${f(y)}`;
  }
  return d;
}

/**
 * A person's body. spec: { L (leg length), legW, armW, tw (half torso width), th (torso height),
 * skirt (length below the hips), dress: [colour washes], dressFine, headPart, headAt, headScale }.
 */
function person(spec, { legs = 'stand', arms = [null, null], lean = 0, headTilt = 0, front = null, back = null } = {}) {
  const { L, legW, armW, tw, th, skirt } = spec;
  const k = legs === 'sit' ? 'sit' : 'stand';
  const top = `M${-tw} ${-th + 4}C${-tw + 2} ${-th - 2} ${tw - 2} ${-th - 3} ${tw} ${-th + 3}C${tw + 2} ${-th * 0.55} ${tw + 1} ${-th * 0.25} ${tw + 1} 0`;
  const dressD =
    k === 'sit'
      ? `${top}C${tw + 4} ${-L * 0.12} ${L * 0.2} ${-L * 0.3} ${L * 0.3} ${-L * 0.36}L${L * 0.36} ${-L * 0.22}L${L * 0.28} ${-L * 0.18}L${L * 0.34} ${-L * 0.06}L${L * 0.26} ${-L * 0.02}L${L * 0.26} 2${hem(L * 0.26, -tw - 1, 2, 6, 4)}C${-tw - 2} ${-th * 0.3} ${-tw - 2} ${-th * 0.6} ${-tw} ${-th + 4}Z`
      : `${top}C${tw + 3} ${skirt * 0.4} ${tw + 4} ${skirt * 0.7} ${tw + 5} ${skirt}${hem(tw + 5, -tw - 5, skirt, 5, 5)}C${-tw - 4} ${skirt * 0.6} ${-tw - 2} ${skirt * 0.2} ${-tw - 1} 0C${-tw - 2} ${-th * 0.3} ${-tw - 2} ${-th * 0.6} ${-tw} ${-th + 4}Z`;
  const up = (part) => (lean ? place(part, `rotate(${lean})`) : part);
  const neck = up({ washes: [wash(SKIN, 0.45, `M-3 ${-th}L-3 ${-th - 8}L5 ${-th - 8}L5 ${-th}Z`)] });
  const headPart = up(place(spec.head, `translate(${spec.headAt[0]} ${spec.headAt[1]}) rotate(${headTilt}) scale(${spec.headScale})`));
  const body = up({
    lines: [dressD],
    fine: spec.dressFine(k),
    washes: spec.dress(dressD, k),
    whites: spec.dressWhites ?? [],
    once: spec.dressOnce ?? [],
  });
  const armPart = (a) => (a ? [up(arm(a.map(([x, y, w]) => [x, y, w ?? armW])))] : []);
  const hy = -hipHeight(legs, L);
  const inner = merge(...armPart(arms[0]), back ? up(back) : {}, ...legsFor(legs, L, legW), neck, body, headPart, ...armPart(arms[1]), front ? up(front) : {});
  const out = place(inner, `translate(0 ${hy})`);
  const rot = (p) => at(`translate(0 ${hy}) rotate(${lean})`, p[0], p[1]);
  out.hands = arms.map((a) => (a ? rot(a[a.length - 1]) : null));
  return out;
}

/** Scales a person (and its hands) about its feet. */
function scaled(p, s) {
  const out = place(p, `scale(${s})`);
  out.hands = p.hands.map((h) => (h ? [h[0] * s, h[1] * s] : null));
  return out;
}

// Daddy: big, in a grey bear-skin tunic over one shoulder, a rope belt.
const DADDY = {
  L: 54,
  legW: 11,
  armW: 10.5,
  tw: 15,
  th: 58,
  skirt: 20,
  headAt: [3, -81],
  headScale: 1.3,
  dress: (d) => [wash(PAL.grey, 0.7, d), wash(PAL.ochre, 0.28, d), wash(PAL.slate, 0.35, spots([[-6, -40], [7, -22], [-8, -12]]))],
  dressFine: (k) => [
    'M-14 -58L14 -30',
    k === 'sit' ? 'M-15 -6C-4 -3 6 -3 16 -6' : 'M-16 -6C-4 -2 6 -2 16 -6',
    hatch(-12, -50, 10, -14, 6, 6, 110, 41),
  ],
};
export function daddy({ eyes = 'open', mouth = 'smile', ...pose } = {}) {
  return scaled(person({ ...DADDY, head: daddyHead({ eyes, mouth }) }, pose), 1.18);
}
/** Daddy's arm presets (back, front) from the shoulders near (-6,-54) and (6,-54). */
export const DADDY_ARMS = {
  down: [null, [[4, -52], [6, -30], [8, -10, 8.5]]],
  shoulder: [null, [[4, -52], [16, -40], [10, -60, 8.5]]],
};

// Taffy: small, a terracotta fur dress with ochre spots, bare arms and legs.
const TAFFY = {
  L: 30,
  legW: 7.5,
  armW: 6.5,
  tw: 10,
  th: 30,
  skirt: 9,
  headAt: [3, -47],
  headScale: 1.15,
  dress: (d) => [wash(PAL.terracotta, 0.68, d), wash(PAL.ochre, 0.7, spots([[-4, -20], [4, -10], [-6, 2]]))],
  dressFine: () => ['M-9 -29L10 -14'],
};
export function taffy({ eyes = 'open', mouth = 'smile', ...pose } = {}) {
  return person({ ...TAFFY, head: taffyHead({ eyes, mouth }) }, pose);
}

// Mummy: an ochre dress with terracotta spots and a necklace of white shells.
const shells = [[-9, -57], [-3.5, -54.5], [2, -53.5], [7.5, -54.5], [12.5, -57]].map(([x, y]) => oval(x, y, 2.7, 2.2)).join('');
const MUMMY = {
  L: 52,
  legW: 9,
  armW: 8,
  tw: 12,
  th: 56,
  skirt: 26,
  headAt: [3, -76],
  headScale: 1.12,
  dress: (d) => [wash(PAL.ochre, 0.66, d), wash(PAL.terracotta, 0.62, spots([[-5, -40], [6, -26], [-6, -14], [4, 8], [-8, 14]]))],
  dressFine: () => ['M-12 -10C-4 -7 4 -7 12 -10'],
  dressWhites: [shells],
  dressOnce: [shells],
};
export function mummy({ eyes = 'open', mouth = 'smile', ...pose } = {}) {
  return person({ ...MUMMY, head: mummyHead({ eyes, mouth }) }, pose);
}

// The Stranger: a green tunic with a zigzag band, a brown bag on his back on a strap.
// necklace: a shell necklace (the present at the end).
const sBag = 'M-14 -54C-24 -52 -28 -40 -26 -26C-24 -18 -16 -16 -12 -20';
const sBagWash = `${sBag}L-12 -50Z`;
const STRANGER = {
  L: 54,
  legW: 9,
  armW: 8,
  tw: 11,
  th: 56,
  skirt: 16,
  headAt: [3, -76],
  headScale: 1.12,
  dress: (d) => [wash(PAL.green, 0.72, d)],
  dressFine: () => ['M-12 -14l4 -4l4 4l4 -4l4 4l4 -4l4 4'],
};
export function stranger({ eyes = 'open', mouth = 'smile', mud = false, bag = true, necklace = false, ...pose } = {}) {
  const extra = {};
  if (bag) Object.assign(extra, { lines: [sBag], fine: ['M-12 -54L10 -24', 'M-24 -36c4 2 8 2 12 0'], washes: [wash(PAL.terracotta, 0.6, sBagWash), wash(PAL.ochre, 0.4, sBagWash)] });
  const spec = { ...STRANGER, head: strangerHead({ eyes, mouth, mud }) };
  if (necklace) {
    const n = transformPath(shells, 'translate(0 2)');
    Object.assign(spec, { dressWhites: [n], dressOnce: [n] });
  }
  return person(spec, { ...pose, back: bag ? extra : pose.back });
}

// ---------------------------------------------------------------------------------------------
// Things.

/** A fishing spear from (0,0) (butt) along +x, length len, with a stone point. */
export function spear(len = 130, { black = false } = {}) {
  const shaft = `M0 -1.8L${len} -1.8L${len} 1.8L0 1.8Z`;
  const tip = `M${len - 2} -4.5C${len + 8} -5 ${len + 16} -2 ${len + 22} 0C${len + 16} 2 ${len + 8} 5 ${len - 2} 4.5Z`;
  const bind = `M${len - 6} -3l4 6M${len - 2} -3l4 6`;
  const part = {
    lines: [shaft, tip],
    fine: [bind],
    washes: [wash(PAL.ochre, 0.7, shaft), wash(PAL.terracotta, 0.3, shaft), wash(PAL.grey, 0.75, tip), wash(PAL.slate, 0.35, tip)],
  };
  if (black) part.fills = [`M0 -2.6L${len * 0.55} -2.6L${len * 0.55} 2.6L0 2.6Z`];
  return part;
}

/** A spear broken in two: the butt end (0,0)→(len1,0) with a splintered end; the point piece separately. */
export function brokenSpear(len1 = 60) {
  const shaft = `M0 -1.8L${len1} -1.8L${len1 + 3} -4L${len1 + 4} -0.5L${len1 + 7} 1L${len1 + 3} 1.8L0 1.8Z`;
  return { lines: [shaft], washes: [wash(PAL.ochre, 0.7, shaft), wash(PAL.terracotta, 0.3, shaft)] };
}
/** The pointed half: splintered end at (0,0), point along +x. */
export function spearPoint(len = 50) {
  const shaft = `M0 -1.8L-3 -0.5L-6 -3L-4 1L0 1.8L${len} 1.8L${len} -1.8Z`;
  const tip = `M${len - 2} -4.5C${len + 8} -5 ${len + 16} -2 ${len + 22} 0C${len + 16} 2 ${len + 8} 5 ${len - 2} 4.5Z`;
  return {
    lines: [shaft, tip],
    fine: [`M${len - 6} -3l4 6M${len - 2} -3l4 6`],
    washes: [wash(PAL.ochre, 0.7, shaft), wash(PAL.terracotta, 0.3, shaft), wash(PAL.grey, 0.75, tip), wash(PAL.slate, 0.35, tip)],
  };
}

/** A little woven fishing basket, bottom centre at 0,0, handle on top. */
export function basket() {
  const body = 'M-13 -18C-13 -8 -10 -1 -7 0L7 0C10 -1 13 -8 13 -18C6 -20 -6 -20 -13 -18Z';
  return {
    lines: [body, 'M-11 -18C-10 -32 10 -32 11 -18'],
    fine: ['M-12 -12C-4 -10 4 -10 12 -12M-11 -6C-4 -4 4 -4 11 -6', 'M-6 -19l0 18M0 -19l0 19M6 -19l0 18'],
    washes: [wash(PAL.ochre, 0.75, body), wash(PAL.terracotta, 0.25, body)],
  };
}

/**
 * The piece of birch bark, centre 0,0, w × h, white with grey birch flecks. drawing: Taffy's scratched
 * picture on it, in a tiny version (for when someone holds it).
 */
export function bark(w = 40, h = 28, { drawing = true } = {}) {
  const x = w / 2;
  const y = h / 2;
  const d = `M${-x} ${-y + 1}C${-x / 2} ${-y - 1} ${x / 2} ${-y + 1} ${x} ${-y}L${x + 1} ${y}C${x / 2} ${y + 1} ${-x / 2} ${y - 1} ${-x} ${y + 1}Z`;
  const flecks = `M${-x + 3} ${-y + 4}l5 0M${x - 9} ${y - 3}l6 0M${-x + 4} ${y - 4}l4 0M${x - 6} ${-y + 4}l3 0`;
  const part = { lines: [d], once: [], washes: [wash(PAL.grey, 0.22, d)], whites: [d] };
  part.fine = [flecks];
  if (drawing) {
    const s = w / 40;
    // stick figures, very small: a man with a spear, a big spear, a girl with arms up, a cave
    const g = `${oval(-14, -5, 2.2, 2.2)}M-14 -3l0 6M-14 -1l4 -3M-14 3l-2 5M-14 3l2 5M-11 -4l3 8M-5 -6l12 0M4 -8l3 2l-3 2${oval(10, -2, 1.8, 1.8)}M10 0l0 4M10 1l-3 -3M10 1l3 -3M10 4l-2 4M10 4l2 4`;
    part.once.push(transformPath(g, `scale(${s})`));
  }
  return part;
}

/** A shark's tooth: a small white triangle with a point at (0,0) and its root up to the left. */
export function sharkTooth(s = 1) {
  const d = `M0 0L${-3 * s} ${-9 * s}L${4 * s} ${-8 * s}Z`;
  return { fine: [d], whites: [d] };
}

/** A simple tree: trunk from (0,0) up to h, round leafy crown. */
export function tree(h = 90, w = 16, seed = 1) {
  const t = w / 2;
  const top = -h + h * 0.15;
  const trunk = `M${-t - 3} 0C${-t} ${-h * 0.3} ${-t * 0.6} ${-h * 0.6} ${-t * 0.5} ${top}M${t + 3} 0C${t} ${-h * 0.3} ${t * 0.6} ${-h * 0.6} ${t * 0.5} ${top}`;
  const trunkWash = `M${-t - 3} 0C${-t} ${-h * 0.3} ${-t * 0.6} ${-h * 0.6} ${-t * 0.5} ${-h}L${t * 0.5} ${-h}C${t * 0.6} ${-h * 0.6} ${t} ${-h * 0.3} ${t + 3} 0Z`;
  const R = h * 0.42;
  const cy = -h - R * 0.35;
  const crownD = `M${f(-R)} ${f(cy)}${ragged(0, cy, R, R * 0.85, 180, -180, 11, 0.12, seed)}Z`;
  return {
    lines: [trunk, crownD],
    fine: [hatch(-t / 2, -8, -2, -h * 0.6, 4, 9, 95, seed)],
    washes: [wash(PAL.terracotta, 0.45, trunkWash), wash(PAL.slate, 0.3, trunkWash), wash(PAL.green, 0.7, crownD), wash(PAL.green, 0.3, oval(R * 0.25, -h - R * 0.55, R * 0.5, R * 0.35))],
  };
}

/** Little "hands on" marks: three short strokes fanning out from (x,y) in direction ang. */
export const burst = (x, y, ang, len = 8, spread = 34) =>
  [-spread, 0, spread]
    .map((a) => {
      const r = ((ang + a) * Math.PI) / 180;
      return `M${f(x + Math.cos(r) * 4)} ${f(y + Math.sin(r) * 4)}l${f(Math.cos(r) * len)} ${f(Math.sin(r) * len)}`;
    })
    .join('');

// The other cave-ladies (Mummy's friends): 'granny' has grey hair in a bun and a terracotta dress;
// 'friend' has a black bob and a green dress.
const grannyHair = `M9 -13C4 -20 -8 -21 -13 -13C-16 -8 -16 0 -12 6L-10 8${crown.replace('8.5 -13.5', '9 -13')}Z`;
const bun = oval(-6, -20, 7, 6);
const bob = `M9.5 -12C5 -21 -10 -22 -15 -12C-18 -4 -17 6 -14 12C-10 13 -6 11 -6 8L-10 8${crown.replace('8.5 -13.5', '9.5 -12')}Z`;
function ladyHead(variant, { eyes, mouth }) {
  const hair = variant === 'granny' ? [grannyHair, bun] : [bob];
  const c = variant === 'granny' ? PAL.grey : PAL.slate;
  return merge(face({ eyes, mouth }), {
    lines: hair,
    fine: variant === 'granny' ? ['M-6 -9C-2 -11 4 -12 9 -13', 'M-10 -21c3 2 6 2 9 0'] : ['M9.5 -12C5 -8 0 -9 -2 -12'],
    washes: [wash(c, 0.85, hair.join('')), wash(PAL.ochre, 0.15, hair.join(''))],
  });
}
export function caveLady({ variant = 'granny', eyes = 'open', mouth = 'smile', ...pose } = {}) {
  const dress = variant === 'granny' ? PAL.terracotta : PAL.green;
  const spec = {
    ...MUMMY,
    head: ladyHead(variant, { eyes, mouth }),
    dress: (d) => [wash(dress, 0.6, d), wash(PAL.ochre, 0.6, spots([[-4, -36], [6, -20], [-2, 10]]))],
    dressWhites: [],
    dressOnce: [],
  };
  return person(spec, pose);
}
