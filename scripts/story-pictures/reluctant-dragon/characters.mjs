import { PAL, rng, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Reluctant Dragon: the big gentle dragon, the Boy, Saint George and his tall white horse, the
// shepherd and a few villagers, shared by the ten pictures. Each is drawn once here and placed in each
// picture with a transform (place); flip with scale(-1 1). The build only draws files named <n>.mjs,
// so this file is not a picture. Standing people have their feet at y = 0 and look at us; the dragon
// and the horse face right with their feet at y = 0.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;
const wash = (pairs, d) => pairs.map(([c, o]) => ({ c, o, d }));

// =============================================================================================
// SMALL THINGS: moon, night and dusk skies, smoke puffs, music notes, purr marks, a cottage.
// =============================================================================================

/** A round full moon (centre 0,0, radius r) with soft shading. */
export function moon(r = 16) {
  const d = dot(0, 0, r);
  return {
    fine: [d],
    washes: [
      { c: PAL.ochre, o: 0.4, d },
      { c: PAL.grey, o: 0.35, d: `${oval(-r * 0.3, -r * 0.2, r * 0.25, r * 0.2)}${oval(r * 0.35, r * 0.3, r * 0.18, r * 0.15)}` },
    ],
  };
}

/** A sky wash over the top of the picture down to a soft, wavy edge at about y = b (night: slate and sky blue). */
export function sky(b = 160, pairs = [[PAL.slate, 0.28], [PAL.sky, 0.3]]) {
  const d = `M-10 -10L410 -10L410 ${b - 14}C360 ${b + 6} 300 ${b - 10} 240 ${b + 2}C180 ${b + 12} 120 ${b - 8} 60 ${b + 4}C30 ${b + 10} 10 ${b} -10 ${b - 6}Z`;
  return wash(pairs, d);
}

/** A little four-pointed star at (x, y). */
export const star = (x, y, s) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}`;

/** A bumpy, round puff of smoke or cloud (centre cx, cy), n bumps. */
export function puffPath(cx, cy, rx, ry, n = 7, seed = 3) {
  const r = rng(seed);
  const step = (2 * Math.PI) / n;
  const pt = (a, s = 1) => [cx + Math.cos(a) * rx * s, cy + Math.sin(a) * ry * s];
  const angles = Array.from({ length: n }, (_, i) => i * step + (r() - 0.5) * step * 0.3);
  let d = `M${pt(angles[0]).map(f).join(' ')}`;
  for (let i = 0; i < n; i++) {
    const a0 = angles[i];
    const a1 = i + 1 < n ? angles[i + 1] : angles[0] + 2 * Math.PI;
    const s = 1.32 + r() * 0.16;
    const c1 = pt(a0 + (a1 - a0) * 0.1, s);
    const c2 = pt(a1 - (a1 - a0) * 0.1, s);
    d += `C${[...c1, ...c2, ...pt(a1)].map(f).join(' ')}`;
  }
  return Z(d);
}

/** A soft grey puff of smoke (paper-white inside, a grey wash, an ink outline). */
export function puff(cx, cy, rx, ry = rx * 0.8, seed = 3, o = 0.4) {
  const d = puffPath(cx, cy, rx, ry, rx > 14 ? 8 : 6, seed);
  return { fine: [d], washes: [{ c: PAL.grey, o, d }], whites: [d] };
}

/** A music note (head at x, y), h tall, drawn as paths: an inked stem and flag, a solid ink head. */
export function note(x, y, h = 16, tilt = -14) {
  const t = `translate(${x} ${y}) rotate(${tilt})`;
  return {
    lines: [transformPath(`M3.6 0L3.6 ${-h}q5 3 7 9`, t)],
    fills: [transformPath(oval(0, 0, 4.4, 3.3), t)],
  };
}

/** Purring marks: a few short wavy lines (from x, y, going up and to the right). */
export const purr = (x, y) => `M${x} ${y}q3 -4 6 0t6 0M${x + 4} ${y - 9}q3 -4 6 0t6 0t6 0M${x} ${y - 18}q3 -4 6 0t6 0`;

/** Little lines of joy or noise round a point. */
export function burst(x, y, r1, r2, from, to, n) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = ((from + ((to - from) * i) / Math.max(1, n - 1)) * Math.PI) / 180;
    d += `M${f(x + Math.cos(a) * r1)} ${f(y + Math.sin(a) * r1)}L${f(x + Math.cos(a) * r2)} ${f(y + Math.sin(a) * r2)}`;
  }
  return d;
}

/** A small cottage (bottom middle at 0,0), about 110 wide: cream walls, a thatched ochre roof, a door and a window. */
export function cottage() {
  const walls = 'M-46 0L-46 -56L46 -56L46 0Z';
  const roof = 'M-58 -52C-40 -78 -22 -98 -4 -106C18 -98 40 -78 60 -52C30 -58 -30 -58 -58 -52Z';
  const door = 'M-8 0L-8 -30C-8 -38 8 -38 8 -30L8 0Z';
  const win = 'M20 -42L36 -42L36 -28L20 -28Z';
  const chimney = 'M24 -92L24 -112L36 -112L36 -80';
  return {
    lines: [walls, roof, door, chimney],
    fine: [win, 'M28 -42L28 -28M20 -35L36 -35', 'M-30 -66l8 -8M-14 -78l8 -8M10 -76l10 -8M30 -64l8 -6', 'M-36 -20q4 -3 8 0'],
    washes: [
      { c: PAL.grey, o: 0.18, d: walls },
      { c: PAL.ochre, o: 0.75, d: roof },
      { c: PAL.terracotta, o: 0.22, d: roof },
      { c: PAL.terracotta, o: 0.7, d: door },
      { c: PAL.sky, o: 0.5, d: win },
      { c: PAL.red, o: 0.45, d: 'M24 -92L24 -112L36 -112L36 -84Z' },
    ],
  };
}

// =============================================================================================
// FACES for the people: eyes at (±ex, ey), mouth at my. mood: 'happy', 'shut' (beaming), 'wow',
// 'shout' (eyes open, mouth wide open), 'scared' (eyes wide, brows up, mouth open). look: [dx, dy].
// =============================================================================================
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4.5, look = [0, 0] }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const [lx, ly] = look;
  const eyes = (rr = r) => {
    fills.push(dot(-ex + lx, ey + ly, rr), dot(ex + lx, ey + ly, rr));
    glints.push(dot(-ex + lx - 0.5, ey + ly - 0.6, rr * 0.3), dot(ex + lx - 0.5, ey + ly - 0.6, rr * 0.3));
  };
  if (mood === 'shut') {
    fine.push(`M${-ex - 3} ${ey}q3 -3.4 6 0M${ex - 3} ${ey}q3 -3.4 6 0`, `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'shout' || mood === 'scared') {
    eyes(mood === 'scared' ? r + 0.4 : r);
    if (mood === 'scared') fine.push(`M${-ex - 3} ${ey - 5}q3 -2.4 6 0M${ex - 3} ${ey - 5}q3 -2.4 6 0`);
    const m = `M${-w + 0.5} ${my - 1}C${-w + 1} ${my + 6} ${w - 1} ${my + 6} ${w - 0.5} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w + 0.5} ${my - 1}Z`;
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.8, d: m });
  } else if (mood === 'wow') {
    eyes(r + 0.4);
    fills.push(oval(0, my + 1.5, 2, 2.6));
  } else {
    eyes();
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

/** An arm along pts in a sleeve of colour(s), with a round hand (colour hc) of radius r. */
function arm(pts, sleeve, r = 3.6, hc = [[PAL.rose, 0.6]]) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.75) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [...wash(sleeve, Z(d)), ...wash(hc, h)] };
}

/** A leg along pts with a shoe (an oval pointing out, side dir = ±1) at the end. */
function leg(pts, cols, shoe, dir, s = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const b = oval(x + dir * 2.5 * s, y + 1, 6.5 * s, 4 * s);
  return { lines: [d, b], washes: [...wash(cols, Z(d)), ...wash(shoe, b)] };
}

// =============================================================================================
// THE BOY (feet at 0,0, facing us), about 98 tall: tousled brown hair, an ochre tunic with a
// terracotta rope belt, bare legs and little terracotta shoes. Head centre at B_HEAD; shoulders at
// (±11, -58); hips at (±6, -28). The same little figure, in other colours, makes the villagers and,
// bigger and bearded, the shepherd (person()).
// =============================================================================================
export const B_HEAD = [0, -74];
const bFace = oval(0, 0, 12.5, 13.5);
const bHair = 'M-13.5 -1C-16 -13 -8 -20 0 -20C8 -20 16 -13 13.5 -1C11 -6 8 -9 5 -6C3 -10 -3 -10 -5 -6C-8 -9 -11 -6 -13.5 -1Z';
const bTuft = 'M-1 -20q1 -6 6 -7M3 -19q4 -4 8 -3';
const HAIR = {
  brown: [[PAL.terracotta, 0.7], [PAL.grey, 0.6]],
  red: [[PAL.terracotta, 0.95]],
  fair: [[PAL.ochre, 0.9]],
  dark: [[PAL.slate, 0.7], [PAL.ink, 0.3]],
};

export function personHead({ mood = 'happy', look = [0, 0], hair = 'brown', beard = false, hat = false, bun = false } = {}) {
  const m = faceMarks({ mood, ex: 4.8, ey: 0, my: beard ? 6 : 7, look });
  const parts = [
    {
      lines: [bFace, bHair],
      fine: [bTuft, 'M0.5 2.5c1.6 1.2 1.6 2.4 -0.5 2.8', 'M-12.5 -1C-16 -2 -16 5 -12 5M12.5 -1C16 -2 16 5 12 5', ...m.fine],
      washes: [{ c: PAL.rose, o: 0.32, d: bFace }, ...wash(HAIR[hair], bHair), { c: PAL.rose, o: 0.7, d: dot(-7.5, 5.5, 2.4) + dot(7.5, 5.5, 2.4) }, ...m.washes],
      fills: m.fills,
      glints: m.glints,
    },
  ];
  if (bun) {
    const b = dot(0, -21, 6);
    parts.push({ lines: [b], washes: wash(HAIR[hair], b) });
  }
  if (beard) {
    const bd = 'M-12 2C-12 14 -6 20 0 20C6 20 12 14 12 2C8 8 4 9 0 9C-4 9 -8 8 -12 2Z';
    parts.push({ lines: [bd], fine: ['M-4 13q4 2 8 0'], washes: wash(HAIR[hair], bd) });
  }
  if (hat) parts.push(place(strawHat(), 'translate(0 -14)'));
  return merge(...parts);
}

/** A round straw hat (bottom middle of the crown at 0,0). */
export function strawHat() {
  const brim = 'M-24 0C-14 -6 14 -6 24 0C14 5 -14 5 -24 0Z';
  const crown = 'M-12 -1C-13 -12 -7 -16 0 -16C7 -16 13 -12 12 -1Z';
  return { lines: [brim, crown], fine: ['M-12 -4C-4 -6 4 -6 12 -4'], washes: [{ c: PAL.ochre, o: 0.85, d: brim + crown }, { c: PAL.red, o: 0.7, d: 'M-12.5 -5C-4 -7 4 -7 12.5 -5L12.3 -2C4 -4 -4 -4 -12.3 -2Z' }] };
}

export const B_ARMS = {
  down: [
    [[-11, -57, 7], [-15, -46, 6.5], [-17, -34, 6]],
    [[11, -57, 7], [15, -46, 6.5], [17, -34, 6]],
  ],
  // waving hello (his left hand, on our right, up)
  wave: [
    [[-11, -57, 7], [-15, -46, 6.5], [-17, -34, 6]],
    [[11, -57, 7], [22, -64, 6.5], [27, -80, 6]],
  ],
  // clapping: both hands together in front of his chest, a little to our right
  clap: [
    [[-11, -57, 7], [-10, -44, 6.5], [4, -50, 6]],
    [[11, -57, 7], [16, -46, 6.5], [7, -52, 6]],
  ],
  // both arms up, waving
  up: [
    [[-11, -57, 7], [-22, -66, 6.5], [-27, -82, 6]],
    [[11, -57, 7], [22, -66, 6.5], [27, -82, 6]],
  ],
  // holding a book open in his lap (sitting)
  book: [
    [[-11, -57, 7], [-16, -44, 6.5], [-12, -36, 6]],
    [[11, -57, 7], [16, -44, 6.5], [12, -36, 6]],
  ],
  // hands clasped happily under his chin
  clasp: [
    [[-11, -57, 7], [-12, -46, 6.5], [-2, -56, 6]],
    [[11, -57, 7], [12, -46, 6.5], [2, -56, 6]],
  ],
};
export const B_LEGS = {
  stand: [
    [[-6, -28, 7], [-6, -14, 6.5], [-6, -4, 6]],
    [[6, -28, 7], [6, -14, 6.5], [6, -4, 6]],
  ],
  // running to our right: legs apart, one knee up
  run: [
    [[-6, -28, 7], [-14, -16, 6.5], [-22, -6, 6]],
    [[6, -28, 7], [16, -22, 6.5], [18, -8, 6]],
  ],
  walk: [
    [[-6, -28, 7], [-9, -14, 6.5], [-11, -4, 6]],
    [[6, -28, 7], [10, -14, 6.5], [12, -4, 6]],
  ],
  // sitting on the ground (front view), knees up: the seat is at y = -26, so place him 24 lower than the ground
  sit: [
    [[-6, -30, 8], [-14, -38, 7.5], [-17, -30, 7], [-17, -18, 6]],
    [[6, -30, 8], [14, -38, 7.5], [17, -30, 7], [17, -18, 6]],
  ],
};
const B_TUNIC = 'M-11 -60C-15 -50 -17 -38 -19 -26C-6 -22 6 -22 19 -26C17 -38 15 -50 11 -60C5 -63 -5 -63 -11 -60Z';
const B_BELT = 'M-16.5 -41C-6 -38 6 -38 16.5 -41L17 -37C6 -34 -6 -34 -17 -37Z';
const TUNIC = {
  boy: [[PAL.ochre, 0.72]],
  green: [[PAL.green, 0.7]],
  rose: [[PAL.rose, 0.65]],
  sky: [[PAL.sky, 0.7]],
  red: [[PAL.red, 0.55]],
};

/**
 * A person: the Boy by default. arms / legs: centrelines; tilt: turns the head; tunic, hair: colours;
 * beard, hat, bun: for the shepherd and the villagers.
 */
export function person({ mood = 'happy', look = [0, 0], arms = B_ARMS.down, legs = B_LEGS.stand, tilt = 0, tunic = 'boy', hair = 'brown', beard = false, hat = false, bun = false, skirt = false } = {}) {
  const T = TUNIC[tunic];
  const parts = legs.map((pts, i) => leg(pts, [[PAL.rose, 0.4]], [[PAL.terracotta, 0.85]], i ? 1 : -1));
  const body = skirt ? 'M-11 -60C-15 -50 -17 -38 -22 -12C-8 -8 8 -8 22 -12C17 -38 15 -50 11 -60C5 -63 -5 -63 -11 -60Z' : B_TUNIC;
  parts.push({ lines: [body], fine: [B_BELT, 'M-6 -61C-3 -56 3 -56 6 -61'], washes: [...wash(T, body), { c: PAL.terracotta, o: 0.8, d: B_BELT }] });
  parts.push(...arms.map((a) => arm(a, T)));
  parts.push(place(personHead({ mood, look, hair, beard, hat, bun }), `translate(${B_HEAD[0]} ${B_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

/** The Boy's book (centre 0,0), open, about 30 wide: red covers, cream pages. */
export function book(open = true) {
  if (!open) {
    const d = 'M-10 -7L10 -7L10 7L-10 7Z';
    return { lines: [d], fine: ['M-7 -7L-7 7'], washes: [{ c: PAL.red, o: 0.8, d }] };
  }
  const cover = 'M-16 -8L0 -5L16 -8L16 6L0 9L-16 6Z';
  const pages = 'M-14 -9L0 -6L14 -9L14 4L0 7L-14 4Z';
  return {
    lines: [cover, 'M0 -6L0 9'],
    fine: [pages, 'M-11 -4L-3 -2.5M-11 -1L-3 0.5M3 -2.5L11 -4M3 0.5L11 -1'],
    washes: [{ c: PAL.red, o: 0.8, d: cover }],
    whites: [pages],
  };
}

// =============================================================================================
// THE DRAGON (faces right; feet, belly or back on y = 0). Blue-green scales (green and sky-blue
// washes), a pale ochre belly with plates, little teal spines along his back, two small wings, a
// long curly tail, little ochre horns and two big friendly eyes on top of a round snout. The body,
// neck and tail are one thick limb along a centreline (pose.spine, from the neck to the tail tip),
// so every pose is the same dragon. Moods of the head: 'happy', 'shut' (eyes closed, smiling),
// 'wink' (one eye open), 'yawn', 'roar' (mouth wide open, playful), 'laugh' (eyes shut, mouth open),
// 'sing', 'talk'.
// =============================================================================================
const SCALES = [[PAL.green, 0.62], [PAL.sky, 0.45]];
const SPINE_C = [[PAL.green, 0.7], [PAL.slate, 0.4]];
const BELLY_C = [[PAL.ochre, 0.5]];

const dHead = 'M-20 2C-23 -14 -12 -26 4 -26C14 -26 22 -20 28 -15C38 -14 50 -9 52 2C53 13 43 19 30 19C14 20 -2 20 -12 16C-18 12 -20 8 -20 2Z';
const dHeadTop = 'M-20 2C-23 -14 -12 -26 4 -26C14 -26 22 -20 28 -15C38 -14 50 -9 52 2C52.5 6 50 8 46 8';
const dHeadBack = 'M14 8C6 16 -4 18 -12 16C-18 12 -20 8 -20 2';
const dHeadOpenFill = 'M-20 2C-23 -14 -12 -26 4 -26C14 -26 22 -20 28 -15C38 -14 50 -9 52 2C52.5 6 50 8 46 8C36 10 24 10 14 8C6 16 -4 18 -12 16C-18 12 -20 8 -20 2Z';
const dHornA = 'M-10 -20C-16 -28 -22 -32 -30 -32C-26 -26 -22 -20 -18 -12Z';
const dHornB = 'M-2 -24C-4 -32 -8 -38 -14 -40C-12 -34 -10 -28 -8 -22Z';
const D_EYES = [[1, -23], [16, -21]];
const D_HS = 1.3; // the head is drawn a little bigger than its path numbers

function dragonHead({ mood = 'happy', look = [1.5, 0] } = {}) {
  const fine = [];
  const lines = [];
  const fills = [];
  const glints = [];
  const whites = [];
  const washes = [];
  const open = { yawn: 1.35, roar: 1.1, laugh: 0.9, sing: 0.55, talk: 0.45 }[mood];
  const eyeShapes = D_EYES.map(([x, y]) => oval(x, y, 6.6, 7.6));
  // the eyes: open (white, a big pupil) or shut (green lid, a curved line)
  const shut = mood === 'shut' || mood === 'yawn' || mood === 'sing' || mood === 'laugh' ? [true, true] : mood === 'wink' ? [true, false] : [false, false];
  D_EYES.forEach(([x, y], i) => {
    if (shut[i]) {
      washes.push(...wash(SCALES, eyeShapes[i]));
      if (mood === 'laugh') fine.push(`M${x - 5} ${y + 2}q5 -6 10 0`);
      else fine.push(mood === 'yawn' ? `M${x - 5} ${y + 1}q5 -3 10 0` : `M${x - 5} ${y}q5 4.5 10 0`, `M${x - 4} ${y + 3}l-2 2M${x} ${y + 4}l0 2.5M${x + 4} ${y + 3}l2 2`);
    } else {
      whites.push(eyeShapes[i]);
      fills.push(dot(x + look[0], y + look[1] + 0.5, 3.5));
      glints.push(dot(x + look[0] - 1.1, y + look[1] - 0.6, 1.2));
    }
  });
  if (!open) {
    lines.push(dHead);
    fine.push(mood === 'roar' ? '' : 'M20 9C28 14 40 14 48 8', 'M20 9q-3 -1 -3.5 -4.5');
    washes.push(...wash(SCALES, dHead));
  } else {
    const k = open;
    const j = (y) => f(8 + (y - 8) * k);
    const inner = `M14 8C24 10 36 10 46 8C47 12 47 ${j(16)} 48 ${j(20)}C50 ${j(26)} 48 ${j(32)} 40 ${j(32)}C28 ${j(32)} 18 ${j(22)} 14 8Z`;
    const jaw = `M10 7C10 ${j(24)} 24 ${j(38)} 41 ${j(38)}C52 ${j(37)} 55 ${j(28)} 52 ${j(20)}C51 ${j(14)} 49 10 46 8`;
    const tongue = `M22 ${j(24)}C28 ${j(30)} 38 ${j(32)} 44 ${j(28)}C40 ${j(21)} 30 ${j(19)} 22 ${j(24)}Z`;
    lines.push(dHeadTop, dHeadBack, jaw, inner);
    fine.push(tongue);
    washes.push(...wash(SCALES, dHeadOpenFill), ...wash(SCALES, `${jaw}C49 10 47 8 46 8L14 8Z${inner}`).map((w) => ({ ...w, rule: 'evenodd' })));
    washes.push({ c: PAL.red, o: 0.7, d: inner }, { c: PAL.ink, o: 0.25, d: inner }, { c: PAL.rose, o: 0.9, d: tongue });
  }
  // eyes drawn after the head outline so they sit on top of it
  lines.push(...eyeShapes);
  fine.push(dHornA, dHornB);
  washes.push({ c: PAL.ochre, o: 0.85, d: dHornA + dHornB }, { c: PAL.rose, o: 0.75, d: dot(20, 2, 5) });
  fills.push(oval(44, -6, 1.6, 2.2), oval(49, -4, 1.3, 1.9));
  return { lines, fine, fills, glints, whites, washes };
}

/** Samples the centreline pts at arc-length fraction t: point, width and the unit normal of limb's side 1. */
function sampleAt(pts, t) {
  const segs = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    segs.push(l);
    total += l;
  }
  const pos = (tt) => {
    let d = Math.max(0, Math.min(1, tt)) * total;
    let i = 0;
    while (i < segs.length - 1 && d > segs[i]) {
      d -= segs[i];
      i++;
    }
    const k = Math.min(1, d / segs[i]);
    const [ax, ay, aw] = pts[i];
    const [bx, by, bw] = pts[i + 1];
    return [ax + (bx - ax) * k, ay + (by - ay) * k, aw + (bw - aw) * k];
  };
  const [x, y, w] = pos(t);
  const a = pos(t - 0.03);
  const b = pos(t + 0.03);
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return { x, y, w, tx: (b[0] - a[0]) / l, ty: (b[1] - a[1]) / l, nx: -(b[1] - a[1]) / l, ny: (b[0] - a[0]) / l };
}

/** A dragon leg along pts: a thick scaly limb with a round paw and three claws. */
function dragonLeg(pts, far = false) {
  const d = limb(pts);
  const n = pts.length;
  const [x, y, w] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const [ux, uy] = [(x - px) / l, (y - py) / l];
  const pr = w * 0.62;
  const paw = dot(f(x), f(y), f(pr));
  let claws = '';
  for (const a of [-38, 0, 38]) {
    const r = (a * Math.PI) / 180;
    const cx = ux * Math.cos(r) - uy * Math.sin(r);
    const cy = ux * Math.sin(r) + uy * Math.cos(r);
    claws += `M${f(x + cx * pr * 0.85)} ${f(y + cy * pr * 0.85)}l${f(cx * 4)} ${f(cy * 4)}`;
  }
  const col = far ? [[PAL.green, 0.5], [PAL.sky, 0.4], [PAL.slate, 0.25]] : [[PAL.green, 0.45], [PAL.sky, 0.35]];
  return { lines: [d, paw], fine: [claws], washes: wash(col, `${Z(d)}${paw}`) };
}

/** A little wing (base at 0,0), pointing up and back (to the left), with three scalloped fingers. */
const WING = 'M0 0C-2 -16 -8 -30 -20 -40C-21 -32 -26 -28 -32 -27C-31 -21 -35 -15 -41 -13C-30 -6 -14 -2 0 0Z';
const WING_FINGERS = 'M-2 -4C-8 -16 -14 -30 -20 -40M-4 -2C-14 -12 -24 -22 -32 -27M-6 -1C-18 -6 -30 -10 -41 -13';
function wing(t, far = false) {
  const d = transformPath(WING, t);
  return {
    lines: [d],
    fine: [transformPath(WING_FINGERS, t)],
    washes: [{ c: PAL.sky, o: far ? 0.55 : 0.45 }, { c: PAL.slate, o: far ? 0.35 : 0.2 }, { c: PAL.green, o: 0.25 }].map((w) => ({ ...w, d })),
  };
}

/**
 * Dragon poses. head: [x, y, turn] of the head (its centre); spine: the body centreline from the
 * neck (under the head) to the tail tip, [x, y, width] points; back: which side of the spine is his
 * back (1 or -1); spines / belly: the stretch of the centreline (fractions) that carries the spines
 * and the pale belly; far / near: legs behind and in front of the body; wings: their transforms.
 */
export const D_POSES = {
  // lying on his tummy in the sun, head up, front paws stretched out before him
  lie: {
    head: [84, -112, 0],
    spine: [[70, -96, 32], [62, -74, 42], [44, -54, 68], [10, -46, 92], [-34, -44, 94], [-74, -36, 70], [-106, -22, 42], [-140, -12, 26], [-174, -10, 17], [-200, -16, 12], [-214, -32, 9], [-208, -48, 7], [-194, -50, 5], [-188, -40, 4]],
    back: 1,
    spines: [0.03, 0.6],
    belly: [0.06, 0.36],
    far: [[[40, -20, 22], [62, -14, 20], [90, -12, 17]], [[-74, -20, 26], [-60, -13, 22], [-42, -11, 17]]],
    near: [[[24, -24, 28], [50, -14, 22], [78, -11, 19]], [[-90, -28, 34], [-74, -13, 26], [-54, -11, 19]]],
    arms: [],
    wings: ['translate(-34 -84) rotate(6) scale(1.25)', 'translate(-14 -88) rotate(14) scale(1.25)'],
  },
  // lying with his chin down on his front paws (dozing, purring)
  doze: {
    head: [104, -36, 6],
    spine: [[80, -30, 28], [64, -42, 48], [42, -48, 72], [10, -46, 92], [-34, -44, 94], [-74, -36, 70], [-106, -22, 42], [-140, -12, 26], [-174, -10, 17], [-200, -16, 12], [-214, -32, 9], [-208, -48, 7], [-194, -50, 5], [-188, -40, 4]],
    back: 1,
    spines: [0.08, 0.6],
    belly: [0.1, 0.36],
    far: [[[40, -20, 22], [66, -14, 20], [100, -12, 17]], [[-74, -20, 26], [-60, -13, 22], [-42, -11, 17]]],
    near: [[[24, -24, 28], [54, -14, 22], [86, -11, 19]], [[-90, -28, 34], [-74, -13, 26], [-54, -11, 19]]],
    arms: [],
    wings: ['translate(-34 -84) rotate(6) scale(1.25)', 'translate(-14 -88) rotate(14) scale(1.25)'],
  },
  // sitting up on his haunches like a big cat, tail curled round on the ground
  sit: {
    head: [40, -196, 0],
    spine: [[27, -182, 32], [20, -164, 40], [14, -138, 60], [2, -102, 84], [-10, -66, 96], [-22, -40, 80], [-46, -14, 44], [-84, -10, 26], [-122, -10, 17], [-150, -16, 12], [-162, -32, 9], [-154, -46, 7], [-142, -44, 5], [-140, -34, 4]],
    back: 1,
    spines: [0.03, 0.4],
    belly: [0.07, 0.33],
    far: [[[-28, -46, 32], [-8, -22, 26], [12, -11, 17]]],
    near: [[[-18, -50, 40], [4, -26, 30], [28, -11, 19]]],
    arms: [[[14, -132, 22], [30, -112, 18], [36, -90, 16]]],
    wings: ['translate(-24 -132) rotate(-10) scale(1.25)', 'translate(-12 -140) rotate(2) scale(1.25)'],
  },
  // up on his hind legs, arms up, tail swishing high behind him (the pretend fight)
  rear: {
    head: [44, -228, -16],
    spine: [[30, -212, 32], [20, -192, 40], [12, -164, 60], [0, -128, 82], [-14, -92, 94], [-28, -66, 80], [-56, -50, 46], [-90, -48, 28], [-118, -60, 19], [-134, -82, 13], [-130, -104, 9], [-114, -110, 6], [-106, -100, 4]],
    back: 1,
    spines: [0.03, 0.44],
    belly: [0.07, 0.36],
    far: [[[-30, -68, 30], [-24, -36, 24], [-28, -11, 17]], [[6, -150, 20], [24, -170, 16], [28, -194, 14]]],
    near: [[[-8, -72, 34], [4, -38, 26], [12, -11, 19]]],
    arms: [[[16, -146, 22], [40, -160, 18], [52, -186, 16]]],
    wings: ['translate(-28 -150) rotate(-16) scale(1.25)', 'translate(-16 -158) rotate(-4) scale(1.25)'],
  },
  // flat on his back, paws in the air, head back on the grass, tail flopped out
  back: {
    head: [124, -44, -24],
    spine: [[106, -26, 30], [90, -30, 46], [64, -38, 70], [24, -46, 92], [-18, -46, 94], [-56, -36, 68], [-88, -22, 40], [-122, -12, 26], [-156, -10, 17], [-182, -16, 12], [-196, -32, 9], [-190, -48, 7], [-176, -50, 5], [-170, -40, 4]],
    back: -1,
    spines: [0.08, 0.56],
    belly: [0.14, 0.48],
    far: [[[52, -80, 22], [72, -100, 18], [86, -116, 16]], [[-46, -78, 26], [-64, -98, 20], [-80, -112, 16]]],
    near: [[[34, -80, 26], [40, -108, 21], [54, -130, 18]], [[-26, -80, 30], [-34, -108, 24], [-48, -128, 19]]],
    arms: [],
    wings: [],
  },
  // walking on all fours, head up
  walk: {
    head: [94, -150, -6],
    spine: [[80, -136, 32], [70, -114, 40], [50, -92, 64], [14, -82, 88], [-30, -80, 90], [-68, -72, 66], [-98, -58, 40], [-130, -46, 26], [-162, -42, 17], [-188, -48, 12], [-202, -64, 9], [-196, -80, 7], [-182, -82, 5], [-176, -72, 4]],
    back: 1,
    spines: [0.03, 0.6],
    belly: [0.06, 0.44],
    far: [[[36, -68, 24], [48, -38, 20], [54, -11, 17]], [[-48, -66, 28], [-62, -36, 22], [-70, -11, 17]]],
    near: [[[20, -66, 28], [14, -36, 22], [10, -11, 19]], [[-62, -64, 32], [-50, -34, 25], [-42, -11, 19]]],
    arms: [],
    wings: ['translate(-38 -116) rotate(4) scale(1.25)', 'translate(-18 -120) rotate(12) scale(1.25)'],
  },
};

/** The near front leg (arm) of the sitting dragon: 'down', 'poem' (paw raised), 'shake' (held out). */
export const D_ARMS = {
  down: { near: [[14, -132, 22], [30, -112, 18], [36, -90, 16]] },
  poem: { near: [[18, -128, 22], [50, -138, 18], [66, -168, 16]] },
  shake: { near: [[18, -128, 22], [48, -122, 18], [76, -124, 16]] },
};

/** The dragon. pose: a D_POSES key (or a pose object); mood: the head; arms: extra front legs (sit/rear). */
export function dragon({ pose = 'lie', mood = 'happy', look, near, far, arms, paws, head, blush = false } = {}) {
  const P = typeof pose === 'string' ? D_POSES[pose] : pose;
  if (paws) {
    far = [P.far[0]];
    arms = [D_ARMS[paws].near];
  }
  const [hx, hy, hr] = head ?? P.head;
  const ht = `translate(${hx} ${hy}) rotate(${hr}) scale(${D_HS})`;
  const S = P.spine;
  const body = limb(S);
  const parts = [];
  // far legs and far wing first
  for (const l of far ?? P.far) parts.push(dragonLeg(l, true));
  if (P.wings[0]) parts.push(wing(P.wings[0], true));
  // the belly band: a narrower strip on the belly side of the centreline
  const bs = -P.back;
  const bellyPts = [];
  const plates = [];
  const [b0, b1] = P.belly;
  for (let i = 0; i <= 12; i++) {
    const s = sampleAt(S, b0 + ((b1 - b0) * i) / 12);
    const off = s.w * 0.24;
    const bw = s.w * 0.46 * Math.sin(Math.PI * (0.08 + (0.84 * i) / 12)) ** 0.4;
    const cx = s.x + bs * s.nx * off;
    const cy = s.y + bs * s.ny * off;
    bellyPts.push([f(cx), f(cy), f(Math.max(4, bw))]);
    if (i > 0 && i < 12) plates.push(`M${f(cx - bs * s.nx * bw * 0.45)} ${f(cy - bs * s.ny * bw * 0.45)}L${f(cx + bs * s.nx * bw * 0.45)} ${f(cy + bs * s.ny * bw * 0.45)}`);
  }
  const belly = limb(bellyPts);
  // spines along the back
  const spines = [];
  const [s0, s1] = P.spines;
  const count = 9;
  for (let i = 0; i < count; i++) {
    const s = sampleAt(S, s0 + ((s1 - s0) * i) / (count - 1));
    const h = 5 + 5 * Math.sin((Math.PI * (i + 0.5)) / count);
    const bh = 3.6 + h * 0.25;
    const ox = s.x + P.back * s.nx * (s.w / 2 - 2.5);
    const oy = s.y + P.back * s.ny * (s.w / 2 - 2.5);
    const ax = s.x + P.back * s.nx * (s.w / 2 + h) + s.tx * h * 0.45;
    const ay = s.y + P.back * s.ny * (s.w / 2 + h) + s.ty * h * 0.45;
    spines.push(`M${f(ox - s.tx * bh)} ${f(oy - s.ty * bh)}Q${f(ax - s.tx * 2)} ${f(ay - s.ty * 2)} ${f(ax)} ${f(ay)}Q${f(ox + s.tx * bh * 0.4)} ${f(oy + s.ty * bh * 0.4)} ${f(ox + s.tx * bh)} ${f(oy + s.ty * bh)}`);
  }
  // a few scale marks: small arcs on the flank
  const scales = [];
  for (const [t, k] of [[0.18, 0.12], [0.26, -0.05], [0.34, 0.16], [0.42, 0.0], [0.3, 0.32], [0.5, 0.2], [0.58, 0.05], [0.68, 0.06], [0.22, 0.3]]) {
    const s = sampleAt(S, t);
    const x = s.x + P.back * s.nx * s.w * k;
    const y = s.y + P.back * s.ny * s.w * k;
    const r = Math.max(2.5, s.w * 0.06);
    scales.push(`M${f(x - s.tx * r)} ${f(y - s.ty * r)}q${f(s.tx * r - bs * s.nx * r * 1.4)} ${f(s.ty * r - bs * s.ny * r * 1.4)} ${f(2 * s.tx * r)} ${f(2 * s.ty * r)}`);
  }
  parts.push({
    lines: [body, ...spines.map(Z)],
    fine: [Z(belly).replace(/Z$/, ''), ...plates, ...scales],
    washes: [
      ...wash(SCALES, `${Z(body)}${Z(belly)}`).map((w) => ({ ...w, rule: 'evenodd' })),
      ...wash(BELLY_C, Z(belly)),
      ...wash(SPINE_C, spines.map(Z).join('')),
    ],
  });
  if (P.wings[1]) parts.push(wing(P.wings[1]));
  for (const l of near ?? P.near) parts.push(dragonLeg(l));
  for (const l of arms ?? P.arms) parts.push(dragonLeg(l));
  const hd = place(dragonHead({ mood, look }), ht);
  if (blush) hd.washes.push({ c: PAL.rose, o: 0.8, d: transformPath(dot(20, 2, 7), ht) });
  parts.push(hd);
  return merge(...parts);
}

/** Just the dragon's two big eyes (head coordinates, as in the head), peeping out of the dark: look: pupils. */
export function dragonEyes({ look = [2, 0.5] } = {}) {
  const shapes = D_EYES.map(([x, y]) => oval(x, y, 6.6, 7.6));
  return {
    lines: shapes,
    whites: shapes,
    fills: D_EYES.map(([x, y]) => dot(x + look[0], y + look[1] + 0.5, 3.5)),
    glints: D_EYES.map(([x, y]) => dot(x + look[0] - 1.1, y + look[1] - 0.6, 1.2)),
  };
}

/** Where a point of the dragon's head (head coordinates) lands, for a pose (nostrils at about (46, -5)). */
export function dragonHeadAt(x, y, pose = 'lie', head) {
  const [hx, hy, hr] = head ?? D_POSES[pose].head;
  return at(x, y, `translate(${hx} ${hy}) rotate(${hr}) scale(${D_HS})`);
}

// =============================================================================================
// SAINT GEORGE (feet at 0,0, facing us), about 150 tall: a kind face with rosy cheeks and a brown
// moustache under an open grey helmet with a red plume, shining grey-and-slate armour, a white
// tabard with a red cross. Head centre at G_HEAD; shoulders (±16, -108); hips (±8, -62). His long
// spear is drawn separately (spear()). georgeTop() is everything above the hips, for riding.
// =============================================================================================
export const G_HEAD = [0, -130];
const ARMOUR = [[PAL.grey, 0.62], [PAL.slate, 0.3]];
const gFace = oval(0, 1, 12, 13);
const gHelm = 'M-16 6C-18 -10 -10 -21 0 -21C10 -21 18 -10 16 6L16 14C14 16 11 16 10 12L10 -2C6 -6 -6 -6 -10 -2L-10 12C-11 16 -14 16 -16 14Z';
const gPlume = 'M1 -20C-1 -32 -12 -40 -24 -36C-16 -33 -9 -28 -5 -19Z';
const gTache = 'M0 7.5C-3 5.5 -8 6.5 -10 10C-6 10 -3 9.5 0 8.5C3 9.5 6 10 10 10C8 6.5 3 5.5 0 7.5Z';

function georgeHead({ mood = 'happy', look = [0, 0] } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 11, look, w: 3.5 });
  return {
    lines: [gFace, gHelm],
    fine: ['M0 -21L0 -26M-9 -12q9 -4 18 0', gPlume, gTache, 'M0.5 3.5c1.5 1 1.5 2.2 -0.5 2.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.32, d: gFace },
      ...wash(ARMOUR, gHelm),
      { c: PAL.red, o: 0.85, d: gPlume },
      { c: PAL.terracotta, o: 0.7, d: gTache },
      { c: PAL.grey, o: 0.5, d: gTache },
      { c: PAL.rose, o: 0.7, d: dot(-7.5, 6, 2.4) + dot(7.5, 6, 2.4) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: [...m.glints, 'M-13 0C-14 -6 -12 -12 -8 -16L-7 -14C-10 -11 -11 -6 -11 0Z'],
  };
}

export const G_ARMS = {
  // his right hand (on our left) holding the spear upright at his side, the other down
  spear: [
    [[-16, -106, 9.5], [-24, -90, 9], [-26, -76, 8.5]],
    [[16, -106, 9.5], [21, -90, 9], [23, -74, 8.5]],
  ],
  // spear in his right hand, left hand held out to our left... (shaking hands: arm out to our right)
  shake: [
    [[-16, -106, 9.5], [-24, -90, 9], [-26, -76, 8.5]],
    [[16, -106, 9.5], [32, -98, 9], [48, -96, 8.5]],
  ],
  // leading the horse: right hand back holding the reins, left hand on the spear over his shoulder
  lead: [
    [[-16, -106, 9.5], [-26, -96, 9], [-36, -92, 8.5]],
    [[16, -106, 9.5], [22, -92, 9], [20, -78, 8.5]],
  ],
  // riding: the right hand forward on the reins, the left holding the spear upright
  ride: [
    [[-16, -106, 9.5], [-20, -92, 9], [-12, -82, 8.5]],
    [[16, -106, 9.5], [28, -96, 9], [36, -100, 8.5]],
  ],
  // riding with the spear raised high in his left hand
  raise: [
    [[-16, -106, 9.5], [-20, -92, 9], [-12, -82, 8.5]],
    [[16, -106, 9.5], [28, -122, 9], [32, -142, 8.5]],
  ],
};
export const G_LEGS = {
  stand: [
    [[-8, -62, 11], [-9, -32, 10], [-9, -5, 9.5]],
    [[8, -62, 11], [9, -32, 10], [9, -5, 9.5]],
  ],
  walk: [
    [[-8, -62, 11], [-13, -32, 10], [-17, -5, 9.5]],
    [[8, -62, 11], [14, -32, 10], [19, -5, 9.5]],
  ],
};
const gTabard = 'M-14 -112C-18 -96 -20 -78 -22 -58C-8 -54 8 -54 22 -58C20 -78 18 -96 14 -112C8 -115 -8 -115 -14 -112Z';
const gCross = 'M-3 -111L3 -111L3 -96L18 -96L18.5 -89L3 -89L3 -57L-3 -57L-3 -89L-18.5 -89L-18 -96L-3 -96Z';
const gBelt = 'M-20 -72C-8 -69 8 -69 20 -72L20.5 -67C8 -64 -8 -64 -20.5 -67Z';
const gPauldrons = oval(-17, -107, 8, 6.5) + oval(17, -107, 8, 6.5);

/** Everything of Saint George above the hips (tabard, arms, head). */
export function georgeTop({ mood = 'happy', look = [0, 0], arms = G_ARMS.spear, tilt = 0 } = {}) {
  return merge(
    {
      lines: [gTabard],
      fine: [gCross, gBelt, 'M-7 -114C-4 -109 4 -109 7 -114'],
      washes: [{ c: PAL.grey, o: 0.12, d: gTabard }, { c: PAL.red, o: 0.85, d: gCross }, { c: PAL.ochre, o: 0.85, d: gBelt }],
    },
    ...arms.map((a) => arm(a, ARMOUR, 5, ARMOUR)),
    { lines: [gPauldrons], washes: wash(ARMOUR, gPauldrons), glints: ['M-22 -109c2 -3 5 -4 8 -4l0 2c-3 0 -5 1 -7 3ZM12 -109c2 -3 5 -4 8 -4l0 2c-3 0 -5 1 -7 3Z'] },
    place(georgeHead({ mood, look }), `translate(${G_HEAD[0]} ${G_HEAD[1]}) rotate(${tilt}) scale(1.15)`),
  );
}

/** Saint George standing or walking (his spear separately). */
export function george({ mood = 'happy', look = [0, 0], arms = G_ARMS.spear, legs = G_LEGS.stand, tilt = 0 } = {}) {
  const ls = legs.map((pts, i) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const dir = i ? 1 : -1;
    const boot = oval(x + dir * 3, y + 1, 8.5, 5);
    return { lines: [d, boot], fine: [`M${pts[1][0] - 5} ${pts[1][1]}l10 0`], washes: [...wash(ARMOUR, Z(d)), ...wash(ARMOUR, boot), { c: PAL.slate, o: 0.3, d: boot }] };
  });
  return merge(...ls, georgeTop({ mood, look, arms, tilt }));
}

/** Where Saint George's hand i (0: our left, 1: our right) is, for arms. */
export const handOf = (arms, i) => arms[i][arms[i].length - 1].slice(0, 2);

/**
 * The long spear, held at (x, y), pointing at angle a (degrees, 0 = right, -90 = up), with `up`
 * units above the hand and `down` below, and a little red pennant near the top flying to one side
 * (flag: 1 to our right of the shaft, -1 to our left, 0 for none).
 */
export function spear(x, y, a = -90, up = 120, down = 40, flag = 1) {
  const r = (a * Math.PI) / 180;
  const [ux, uy] = [Math.cos(r), Math.sin(r)];
  const tip = [x + ux * up, y + uy * up];
  const butt = [x - ux * down, y - uy * down];
  const shaft = limb([[f(butt[0]), f(butt[1]), 3.4], [f(tip[0]), f(tip[1]), 3.4]]);
  const t = `translate(${f(tip[0])} ${f(tip[1])}) rotate(${a + 90})`;
  const point = transformPath('M0 -14C4 -8 4 -2 2 2L-2 2C-4 -2 -4 -8 0 -14Z', t);
  const out = { lines: [shaft, point], fine: [], washes: [{ c: PAL.terracotta, o: 0.7, d: Z(shaft) }, ...wash(ARMOUR, point)] };
  if (flag) {
    const pd = transformPath('M2 6C14 4 22 8 32 6C26 12 22 14 30 20C20 22 12 18 2 22Z', `${t} scale(${flag} 1)`);
    out.fine.push(pd);
    out.washes.push({ c: PAL.red, o: 0.8, d: pd });
  }
  return out;
}

// =============================================================================================
// THE WHITE HORSE (hooves on y = 0, faces right), about 190 long and 175 tall at the ears: a
// paper-white coat with a soft grey shadow, a grey mane and tail, slate hooves, a red saddle cloth
// with an ochre edge. pose: 'stand', 'walk', 'gallop'. head: 'up', 'down' (bent, walking calmly).
// rider: Saint George in the saddle (riderArms: his arms; spearA: the angle of his spear).
// =============================================================================================
const COAT = [[PAL.grey, 0.16]];
const MANE = [[PAL.grey, 0.62], [PAL.slate, 0.2]];
const hBody = 'M-58 -96C-60 -112 -44 -118 -18 -116C8 -114 26 -118 40 -112C56 -104 58 -86 52 -76C44 -68 20 -70 -4 -70C-30 -70 -50 -70 -56 -80C-59 -84 -59 -90 -58 -96Z';
const hHead = 'M-8 -2C-4 -12 10 -12 16 -4C23 5 32 16 36 25C38 33 32 38 25 36C17 34 10 28 4 22C-2 16 -11 6 -8 -2Z';
const hEar = 'M-3 -7L-2 -22L7 -9';
const H_HEADS = { up: [66, -158, 0], down: [78, -142, 14], gallop: [80, -150, 18] };
const H_LEGS = {
  stand: [
    [[38, -76, 14], [40, -40, 11], [40, -6, 9.5]],
    [[24, -74, 14], [24, -40, 11], [24, -6, 9.5]],
    [[-44, -78, 16], [-50, -42, 12], [-46, -6, 9.5]],
    [[-30, -74, 15], [-28, -40, 11], [-28, -6, 9.5]],
  ],
  walk: [
    [[38, -76, 14], [52, -44, 11], [52, -14, 9.5]],
    [[24, -74, 14], [20, -40, 11], [14, -6, 9.5]],
    [[-44, -78, 16], [-56, -42, 12], [-58, -6, 9.5]],
    [[-30, -74, 15], [-22, -40, 11], [-16, -6, 9.5]],
  ],
  gallop: [
    [[38, -78, 14], [66, -66, 11], [82, -48, 9.5]],
    [[26, -74, 14], [50, -56, 11], [62, -40, 9.5]],
    [[-44, -80, 16], [-70, -52, 12], [-94, -36, 9.5]],
    [[-30, -76, 15], [-48, -46, 11], [-70, -26, 9.5]],
  ],
};

export function horse({ pose = 'stand', head = 'up', rider = false, riderArms = G_ARMS.ride, mood = 'happy', look = [0, 0], spearA = -90, spearUp = 130, flag = -1, reins = null } = {}) {
  const ht = (() => {
    const [x, y, r] = H_HEADS[head];
    return `translate(${x} ${y}) rotate(${r})`;
  })();
  const [px, py] = H_HEADS[head];
  const throat = at(4, 18, ht);
  const neckTop = `M30 -112C36 -132 ${f(px - 20)} ${f(py + 2)} ${f(px - 6)} ${f(py - 2)}`;
  const neckFront = `M${f(throat[0])} ${f(throat[1])}C${f(throat[0] - 4)} ${f(throat[1] + 22)} 58 -94 52 -78`;
  const neckFill = `${neckTop}L${f(throat[0])} ${f(throat[1])}C${f(throat[0] - 4)} ${f(throat[1] + 22)} 58 -94 52 -78L30 -104Z`;
  const maneD = `M28 -108C30 -126 ${f(px - 28)} ${f(py - 4)} ${f(px - 8)} ${f(py - 6)}L${f(px - 6)} ${f(py + 2)}C${f(px - 18)} ${f(py + 8)} ${f(px - 26)} ${f(py + 16)} ${f(px - 32)} ${f(py + 22)}C${f(px - 34)} ${f(py + 28)} ${f(px - 40)} ${f(py + 32)} 34 -104Z`;
  const tail =
    pose === 'gallop'
      ? 'M-58 -100C-76 -110 -96 -108 -112 -96C-104 -94 -100 -92 -98 -90C-108 -84 -114 -76 -116 -66C-98 -74 -80 -84 -56 -88Z'
      : 'M-58 -98C-74 -104 -88 -92 -94 -70C-88 -76 -82 -76 -80 -74C-84 -60 -82 -48 -78 -40C-72 -54 -66 -74 -56 -84Z';
  const L = H_LEGS[pose];
  const legs = L.map((l) => limb(l));
  const hooves = L.map((l) => {
    const [x, y] = l[l.length - 1];
    const [qx, qy] = l[l.length - 2];
    const a = (Math.atan2(y - qy, x - qx) * 180) / Math.PI - 90;
    return transformPath(oval(0, 3, 6.4, 4.8), `translate(${x} ${y}) rotate(${f(a)})`);
  });
  const headD = transformPath(hHead, ht);
  const earD = transformPath(hEar, ht);
  const eye = at(7, 1, ht);
  const nostril = at(31, 27, ht);
  const mouth = at(30, 31, ht);
  const coat = `${Z(hBody)}${neckFill}${headD}${legs.slice(0, 2).map(Z).join('')}${legs.slice(2).map(Z).join('')}${Z(earD)}`;
  const parts = [
    // far legs (1 and 3) a little greyer
    { lines: [legs[1], legs[3], hooves[1], hooves[3]], washes: [...wash([[PAL.grey, 0.3]], Z(legs[1]) + Z(legs[3])), { c: PAL.slate, o: 0.8, d: hooves[1] + hooves[3] }] },
    {
      lines: [tail, hBody, neckTop, neckFront, headD, earD],
      fine: [transformPath('M24 31q4 1 8 -1', ht), 'M-46 -76q16 6 36 6', 'M-72 -84q4 10 4 20M-66 -88q2 10 2 18'],
      washes: [...wash(COAT, coat), { c: PAL.grey, o: 0.25, d: 'M-56 -80C-50 -70 -30 -70 -4 -70C20 -70 44 -68 52 -76C50 -84 30 -82 0 -82C-24 -82 -44 -82 -56 -80Z' }, ...wash(MANE, `${maneD}${tail}`)],
      fills: [dot(eye[0], eye[1], 2.5), oval(nostril[0], nostril[1], 1.3, 1.8)],
      glints: [dot(eye[0] - 0.7, eye[1] - 0.9, 0.8)],
    },
    { lines: [maneD], fine: [transformPath('M-2 -14l-4 -6M4 -15l-2 -7', ht), transformPath('M-6 4C4 2 12 10 20 22', ht)] },
    { lines: [legs[0], legs[2], hooves[0], hooves[2]], washes: [...wash(COAT, Z(legs[0]) + Z(legs[2])), { c: PAL.slate, o: 0.8, d: hooves[0] + hooves[2] }] },
  ];
  // the saddle cloth and saddle
  const cloth = 'M-28 -116C-30 -104 -28 -92 -24 -84L16 -84C20 -92 22 -104 20 -114C6 -118 -12 -118 -28 -116Z';
  const saddle = 'M-26 -116C-30 -126 -24 -130 -18 -124C-10 -120 2 -120 8 -124C14 -130 20 -124 16 -116C4 -112 -14 -112 -26 -116Z';
  parts.push({
    lines: [cloth, saddle],
    fine: ['M-4 -114L-2 -70', 'M-24 -90l38 0'],
    washes: [{ c: PAL.red, o: 0.75, d: cloth }, { c: PAL.ochre, o: 0.85, d: 'M-24 -90L14 -90L16 -84L-24 -84Z' }, { c: PAL.terracotta, o: 0.8, d: saddle }],
  });
  // the reins from the mouth: to the rider's hand, or to a given point (led by hand)
  let reinEnd = reins;
  if (rider) {
    const R = 'translate(-6 -62)';
    const hand = at(...handOf(riderArms, 0), R);
    reinEnd = hand;
    const legD = limb([[4, -62, 12], [20, -56, 11], [22, -28, 10]]);
    const boot = oval(26, -24, 8.5, 5);
    parts.push(place({ lines: [legD, boot], washes: [...wash(ARMOUR, Z(legD)), ...wash(ARMOUR, boot)] }, R));
    parts.push(place(georgeTop({ mood, look, arms: riderArms }), R));
    const [sx, sy] = at(...handOf(riderArms, 1), R);
    parts.push(spear(sx, sy, spearA, spearUp, 30, flag));
  }
  if (reinEnd) {
    const [ex, ey] = reinEnd;
    parts.push({ fine: [`M${f(mouth[0])} ${f(mouth[1])}C${f((mouth[0] + ex) / 2)} ${f(Math.max(mouth[1], ey) + 10)} ${f(ex + 6)} ${f(ey + 4)} ${f(ex)} ${f(ey)}`] });
  }
  return merge(...parts);
}

/** Where the horse's mouth is, in its own coordinates, for a head pose. */
export function horseMouth(head = 'up') {
  const [x, y, r] = H_HEADS[head];
  return at(30, 31, `translate(${x} ${y}) rotate(${r})`);
}
