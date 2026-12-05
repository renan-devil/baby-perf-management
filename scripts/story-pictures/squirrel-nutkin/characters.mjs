import { PAL, rng } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Tale of Squirrel Nutkin: Nutkin (and his look-alike brother and cousins), Old Brown the owl,
// his hollow oak and the twig raft, shared by the five pictures. Each is drawn once here and placed
// in each picture with a transform (place). The build only draws files named <n>.mjs, so this file
// is not a picture.

export { at, compose, dot, merge, oval, place } from '../stone-soup/characters.mjs';

// ---------------------------------------------------------------------------------------------
// A fluffy shape (a bushy tail, a tuft of fur) along a centreline of [x, y, width] points: smooth
// Catmull-Rom sides with a round tip, then a scalloped outline. Returns the ink (open at the root,
// which hides behind the body), the closed wash, and a few strokes of fur inside.
export function fluff(pts, { seed = 1, step = 17, bump = 3, hairs = 0 } = {}) {
  const r = rng(seed);
  // dense centreline
  const C = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < 12; k++) {
      const t = k / 12;
      const cr = (j) =>
        0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t * t * t);
      C.push([cr(0), cr(1), p1[2] + (p2[2] - p1[2]) * t]);
    }
  }
  C.push(pts[pts.length - 1]);
  const norm = (i) => {
    const a = C[Math.max(0, i - 1)];
    const b = C[Math.min(C.length - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  };
  const L = C.map(([x, y, w], i) => [x + (norm(i)[0] * w) / 2, y + (norm(i)[1] * w) / 2]);
  const R = C.map(([x, y, w], i) => [x - (norm(i)[0] * w) / 2, y - (norm(i)[1] * w) / 2]);
  // round tip from the left side to the right side
  const [ex, ey, ew] = C[C.length - 1];
  const [nx, ny] = norm(C.length - 1);
  const a0 = Math.atan2(ny, nx);
  const cap = [];
  for (let k = 1; k < 12; k++) {
    const a = a0 - (Math.PI * k) / 12;
    cap.push([ex + (Math.cos(a) * ew) / 2, ey + (Math.sin(a) * ew) / 2]);
  }
  // which way the cap turns decides which side is "outside"
  const poly = [...L, ...cap, ...R.reverse()];
  let area = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i];
    const [x2, y2] = poly[(i + 1) % poly.length];
    area += x1 * y2 - x2 * y1;
  }
  const out = area > 0 ? 1 : -1;
  // resample by arc length
  const S = [poly[0]];
  let acc = 0;
  for (let i = 1; i < poly.length; i++) {
    acc += Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]);
    if (acc >= step) {
      S.push(poly[i]);
      acc = 0;
    }
  }
  S.push(poly[poly.length - 1]);
  // round scallops, like little locks of fur
  let d = `M${f(S[0][0])} ${f(S[0][1])}`;
  for (let i = 1; i < S.length; i++) {
    const [x1, y1] = S[i - 1];
    const [x2, y2] = S[i];
    const l = Math.hypot(x2 - x1, y2 - y1) || 1;
    const h = bump * (0.75 + r() * 0.5) * Math.min(1, l / step) * 1.5;
    const nx = (out * (y2 - y1)) / l;
    const ny = (-out * (x2 - x1)) / l;
    const k = 0.3;
    d += `C${f(x1 + nx * h + (x2 - x1) * k)} ${f(y1 + ny * h + (y2 - y1) * k)} ${f(x2 + nx * h - (x2 - x1) * k)} ${f(y2 + ny * h - (y2 - y1) * k)} ${f(x2)} ${f(y2)}`;
  }
  // fur strokes along the centreline
  let fur = '';
  for (let k = 0; k < hairs; k++) {
    const i = Math.floor(((k + 0.5) / hairs) * (C.length - 14)) + 4;
    const [x, y, w] = C[i];
    const [px, py] = norm(i);
    const o = (r() - 0.5) * w * 0.55;
    const [bx, by] = C[Math.min(C.length - 1, i + 5)];
    const tx = bx - x;
    const ty = by - y;
    const sx = x + px * o;
    const sy = y + py * o;
    fur += `M${f(sx)} ${f(sy)}q${f(tx * 0.5 + px * 1.5)} ${f(ty * 0.5 + py * 1.5)} ${f(tx)} ${f(ty)}`;
  }
  return { line: d, wash: `${d}Z`, fur };
}

// ---------------------------------------------------------------------------------------------
// Nutkin, a little red squirrel, sitting up on his haunches and facing right, between his feet at
// 0,0: about 48 wide and 80 tall without his tail. His great bushy tail rises behind him and curls
// over at the top; his ears have tufts.
const sBody = 'M-13 -8C-19 -22 -15 -38 -3 -44C7 -48 16 -42 17 -30C18 -18 15 -8 9 -2';
const sHaunch = 'M-14 -12C-13 -24 4 -27 8 -14';
const sFoot = 'M-4 -1C4 -4 14 -3 20 -1C20 2 6 2 -6 1';
const sBelly = 'M9 -40C15 -32 15 -16 9 -6C5 -16 5 -30 9 -40Z';
const sBodyWash = `${sBody}L-6 1Z${sFoot}Z`;

// head (pivot at the neck, 4,-44), snout pointing right
const sHead = 'M-5 -52C-7 -64 5 -70 13 -66C19 -63 23 -58 26 -54C28 -51 26 -47 22 -46C14 -43 2 -42 -3 -46C-5 -48 -5 -50 -5 -52Z';
const sEars = ['M-1 -63L-4 -78L7 -66', 'M7 -67L11 -80L15 -64'];
const sTufts = 'M-4 -78l-4 -4M-4 -78l-1 -5M-4 -78l3 -4M11 -80l-2 -5M11 -80l2 -5M11 -80l4 -2';
const sInner = 'M0 -66L-2 -74L4 -67ZM9 -67L11 -75L13 -65Z';
const S_EYE = [12, -57];
const sNose = oval(25.5, -52, 2.4, 2);
const sCheek = 'M6 -49c-2 2-3 3-3 5';
export const S_PIVOT = [4, -44];
export const S_EYE_AT = S_EYE;
export const S_MOUTH = [21, -47];

function squirrelHead(mood) {
  const [ex, ey] = S_EYE;
  const fine = [sCheek, sInner, sTufts, 'M26 -50l7 -2M26 -49l7 2'];
  const h = { lines: [sHead, ...sEars], fine, washes: [], whites: [], fills: [sNose], glints: [], once: [] };
  if (mood === 'shut') {
    fine.push(`M${ex - 4} ${ey}Q${ex} ${ey + 3} ${ex + 4} ${ey}`, 'M18 -46Q21 -44 24 -46');
  } else if (mood === 'sing') {
    fine.push(`M${ex - 4} ${ey + 1}Q${ex} ${ey - 4} ${ex + 4} ${ey + 1}`);
    h.fills.push(oval(20, -45, 2.8, 3.2));
  } else {
    // open eye: 'happy' (a grin), 'wow' (wide, little "o"), 'back' (looking back, worried brow)
    const big = mood === 'wow' || mood === 'back';
    const rr = big ? 4.2 : 3.4;
    const look = mood === 'back' ? [-1.4, -0.4] : [1, 0];
    h.whites.push(dot(ex, ey, rr));
    fine.push(dot(ex, ey, rr));
    h.fills.push(dot(ex + look[0], ey + look[1], big ? 2 : 2.1));
    h.glints.push(dot(ex + look[0] + 0.6, ey + look[1] - 0.7, 0.6));
    if (mood === 'happy') fine.push('M16 -47Q20 -43 24 -47');
    else {
      h.fills.push(oval(20, -45.5, 1.7, 2));
      fine.push(`M${ex - 6} ${ey - 8}Q${ex} ${ey - 11} ${ex + 5} ${ey - 7}`);
    }
  }
  h.washes.push(
    { c: PAL.terracotta, o: 0.78, d: sHead + sEars.map((e) => `${e}Z`).join('') },
    { c: PAL.rose, o: 0.5, d: sInner },
    { c: PAL.rose, o: 0.45, d: oval(14, -50, 3, 2) },
  );
  return h;
}

// arms: from the shoulder, ending in a little paw
export const S_ARMS = {
  chest: [[9, -36, 6], [16, -32, 5], [21, -29, 4.6]],
  forward: [[9, -36, 6], [21, -36, 5], [32, -40, 4.6]],
  up: [[8, -37, 6], [18, -46, 5], [26, -58, 4.6]],
  sail: [[4, -38, 6], [-4, -46, 5], [-12, -54, 4.6]],
  bow: [[9, -36, 6], [16, -28, 5], [20, -20, 4.6]],
};

// tails: the root at the back of the body (-13,-14), rising behind him
export const S_TAILS = {
  full: [[-13, -14, 13], [-30, -18, 22], [-44, -36, 28], [-46, -62, 28], [-36, -82, 22], [-22, -90, 14], [-14, -84, 7]],
  sail: [[-12, -18, 13], [-24, -30, 22], [-30, -54, 30], [-26, -82, 32], [-12, -104, 26], [4, -112, 16], [12, -104, 7]],
  stub: [[-12, -12, 12], [-19, -17, 18], [-24, -24, 16]],
};

// A rough outline around a sitting squirrel with its tail up as a sail, to keep the lake's wash off him.
export const S_HULL_SAIL =
  'M-20 4L22 4C22 -12 20 -28 20 -40L32 -46L32 -56L22 -64L14 -82C20 -94 20 -110 10 -118C-2 -126 -16 -124 -24 -110C-38 -90 -42 -60 -38 -40C-32 -26 -24 -14 -20 4Z';

// The same for a sitting squirrel with his tail curled behind him.
export const S_HULL_SIT =
  'M-20 4L22 4C22 -12 20 -28 20 -40L32 -50L34 -62L22 -66L16 -86L-4 -86C-14 -96 -26 -102 -40 -96C-58 -86 -64 -56 -56 -34C-48 -18 -32 -12 -20 4Z';

/**
 * A squirrel. mood: 'happy' | 'sing' | 'shut' | 'wow' | 'back'; arms: a key of S_ARMS; tail: a key
 * of S_TAILS (or false); head: tilt of the head in degrees (+ nods down); body: 'sit' | 'run'.
 * tint: a slightly lighter wash for the cousins, so Nutkin stands out.
 */
export function squirrel({ mood = 'happy', arms = 'chest', tail = 'full', head = 0, body = 'sit', tint = 0.78, seed = 5, flipHead = false } = {}) {
  const parts = [];
  if (tail) {
    const t = fluff(S_TAILS[tail], { seed, hairs: tail === 'stub' ? 2 : 7, bump: tail === 'stub' ? 2.2 : 3.2, step: tail === 'stub' ? 9 : 17 });
    const tl = body === 'run' ? place({ lines: [t.line], fine: [t.fur], washes: [{ c: PAL.terracotta, o: tint, d: t.wash }, { c: PAL.red, o: 0.12, d: t.wash }] }, 'translate(-10 -12)') : { lines: [t.line], fine: [t.fur], washes: [{ c: PAL.terracotta, o: tint, d: t.wash }, { c: PAL.red, o: 0.12, d: t.wash }] };
    parts.push(tl);
  }
  const arm = limb(S_ARMS[arms]);
  const [px, py] = S_ARMS[arms][2];
  if (body === 'sit') {
    parts.push({
      lines: [sBody, sFoot, arm],
      fine: [sHaunch, 'M-10 -38l-2 4M-12 -30l-2 3', `M${px + 1} ${py - 1}l2 -1M${px + 1} ${py + 1}l2 1`],
      washes: [
        { c: PAL.terracotta, o: tint, d: sBodyWash },
        { c: PAL.terracotta, o: 0.5, d: `${arm}Z` },
      ],
      whites: [sBelly],
    });
  } else {
    // running: a long low body, hind legs kicked back, front paws reaching forward
    const rBody = 'M18 -36C10 -42 -8 -40 -18 -32C-26 -26 -24 -16 -16 -14C-4 -12 10 -16 18 -22';
    const hind = limb([[-14, -18, 13], [-26, -12, 8], [-38, -8, 6], [-46, -8, 5]]);
    const hindFar = limb([[-8, -16, 9], [-16, -8, 6], [-24, -2, 5], [-30, 0, 5]]);
    const fore = limb([[14, -24, 7], [24, -16, 5], [34, -10, 4.6], [40, -10, 4.6]]);
    const foreFar = limb([[10, -22, 6], [16, -12, 5], [20, -4, 4.4], [26, -2, 4.4]]);
    parts.push({
      lines: [rBody, hind, hindFar, fore, foreFar],
      fine: ['M-12 -30l-2 4M0 -36l-2 3'],
      washes: [
        { c: PAL.terracotta, o: tint, d: `${rBody}Z` },
        { c: PAL.terracotta, o: 0.6, d: `${hind}Z${fore}Z` },
        { c: PAL.terracotta, o: 0.5, d: `${hindFar}Z${foreFar}Z` },
      ],
      whites: ['M10 -20C2 -16 -6 -15 -12 -16C-4 -20 4 -21 10 -20Z'],
    });
  }
  let h = squirrelHead(mood);
  if (head) h = place(h, `rotate(${head} ${S_PIVOT[0]} ${S_PIVOT[1]})`);
  if (body === 'run') h = place(h, flipHead ? 'translate(38 10) scale(-1 1)' : 'translate(14 18)');
  return merge(...parts, h);
}

// ---------------------------------------------------------------------------------------------
// Old Brown, a big round owl facing us, between his feet at 0,0: about 100 wide and 136 tall to
// the tips of his ear tufts. A heart-shaped face with two big eyes, a little hooked beak, folded
// wings and a speckled chest.
const oBody = 'M-38 -10C-50 -40 -48 -90 -36 -110C-26 -126 26 -126 36 -110C48 -90 50 -40 38 -10C26 0 -26 0 -38 -10Z';
const oTufts = ['M-33 -114L-44 -137L-20 -121', 'M33 -114L44 -137L20 -121'];
const oFace = 'M0 -108C-10 -117 -35 -113 -35 -92C-35 -76 -16 -70 0 -76C16 -70 35 -76 35 -92C35 -113 10 -117 0 -108Z';
const oBeak = 'M-5 -84C-3 -80 -1 -74 0 -70C1 -74 3 -80 5 -84C2 -86 -2 -86 -5 -84Z';
const oWingsFolded = ['M-36 -84C-48 -58 -46 -30 -30 -8', 'M36 -84C48 -58 46 -30 30 -8'];
const oWingWash = 'M-38 -84C-50 -58 -48 -30 -36 -10C-44 -40 -46 -66 -38 -84ZM38 -84C50 -58 48 -30 36 -10C44 -40 46 -66 38 -84Z';
const oChest =
  'M-12 -60l3 3l3 -3M6 -60l3 3l3 -3M-20 -46l3 3l3 -3M-3 -46l3 3l3 -3M14 -46l3 3l3 -3M-12 -32l3 3l3 -3M6 -32l3 3l3 -3M-20 -18l3 3l3 -3M14 -18l3 3l3 -3M-3 -18l3 3l3 -3';
const oFeet = 'M-14 -4l-5 7M-14 -4l0 8M-14 -4l5 7M14 -4l-5 7M14 -4l0 8M14 -4l5 7';
// a rough outline around him (body and ear tufts), to keep the door's shadow off him
export const O_HULL = 'M-38 -10C-50 -40 -48 -90 -40 -108L-44 -137L-22 -122C-8 -126 8 -126 22 -122L44 -137L40 -108C48 -90 50 -40 38 -10C26 0 -26 0 -38 -10Z';
export const O_EYES = [[-15, -92], [15, -92]];
export const O_BEAK = [0, -72];
export const O_TOP = [0, -121];

// wings raised in a flap (from the shoulders, out and up)
const oFlapL = 'M-40 -76C-66 -84 -92 -104 -104 -130C-94 -128 -88 -120 -82 -118C-86 -128 -84 -138 -80 -144C-72 -128 -66 -120 -60 -116C-62 -124 -60 -132 -54 -138C-46 -118 -40 -104 -38 -90';
const oFlapR = 'M40 -76C66 -84 92 -104 104 -130C94 -128 88 -120 82 -118C86 -128 84 -138 80 -144C72 -128 66 -120 60 -116C62 -124 60 -132 54 -138C46 -118 40 -104 38 -90';

/**
 * Old Brown. eyes: 'shut' (asleep), 'half' (sleepy, half open), 'one' (one eye open), 'wide' (wide
 * awake, startled); wings: 'folded' | 'flap'; brows: true for a cross little frown; cut: path data
 * to keep out of his body's wash (something he holds in front of him); chest: false leaves the
 * middle of his chest plain.
 */
export function owl({ eyes = 'half', wings = 'folded', brows = false, cut = '', chest = true } = {}) {
  const fine = [chest ? oChest : 'M14 -46l3 3l3 -3M6 -32l3 3l3 -3M14 -18l3 3l3 -3M-24 -40l3 3l3 -3M-26 -22l3 3l3 -3', oFeet];
  const whites = [];
  const fills = [];
  const glints = [];
  const washes = [
    { c: PAL.ochre, o: 0.62, d: oBody + oFace + cut, rule: 'evenodd' },
    { c: PAL.grey, o: 0.45, d: oBody + oFace + cut, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.62, d: oTufts.map((t) => `${t}Z`).join('') },
    { c: PAL.grey, o: 0.45, d: oTufts.map((t) => `${t}Z`).join('') },
    { c: PAL.ochre, o: 0.3, d: oFace },
    { c: PAL.terracotta, o: 0.35, d: oWingWash },
    { c: PAL.ochre, o: 0.85, d: oBeak },
  ];
  for (const [i, [x, y]] of O_EYES.entries()) {
    const shut = eyes === 'shut' || (eyes === 'one' && i === 0);
    if (shut) {
      fine.push(`M${x - 9} ${y}Q${x} ${y + 6} ${x + 9} ${y}`, `M${x - 4} ${y + 3}l-1 3M${x + 3} ${y + 3}l1 3`);
    } else if (eyes === 'half') {
      fine.push(`M${x - 9} ${y - 1}L${x + 9} ${y - 1}`, `M${x - 9} ${y - 1}Q${x} ${y + 9} ${x + 9} ${y - 1}`);
      fills.push(`M${x - 4} ${y}L${x + 4} ${y}Q${x} ${y + 5} ${x - 4} ${y}Z`);
      washes.push({ c: PAL.ochre, o: 0.8, d: `M${x - 9} ${y - 1}L${x + 9} ${y - 1}Q${x} ${y + 9} ${x - 9} ${y - 1}Z` });
    } else {
      const rr = eyes === 'wide' ? 12 : 9;
      whites.push(dot(x, y, rr));
      fine.push(dot(x, y, rr));
      washes.push({ c: PAL.ochre, o: 0.75, d: dot(x, y, rr - 2) });
      const pr = eyes === 'wide' ? 3 : 4;
      const lx = eyes === 'one' ? -1.5 : 0;
      fills.push(dot(x + lx, y, pr));
      glints.push(dot(x + lx + 1, y - 1.2, 0.9));
      if (eyes === 'wide') fine.push(`M${x - 11} ${y - 18}Q${x} ${y - 24} ${x + 11} ${y - 18}`);
    }
  }
  if (brows) fine.push('M-26 -106L-6 -101M26 -106L6 -101');
  const lines = [oBody, ...oTufts, oFace, oBeak];
  if (wings === 'folded') lines.push(...oWingsFolded);
  else {
    lines.push(oFlapL, oFlapR, 'M-36 -84C-44 -60 -42 -34 -30 -8', 'M36 -84C44 -60 42 -34 30 -8');
    washes.push(
      { c: PAL.ochre, o: 0.55, d: `${oFlapL}Z${oFlapR}Z` },
      { c: PAL.terracotta, o: 0.3, d: `${oFlapL}Z${oFlapR}Z` },
      { c: PAL.grey, o: 0.35, d: `${oFlapL}Z${oFlapR}Z` },
    );
    fine.push('M-66 -104l-10 -14M-54 -96l-8 -14M66 -104l10 -14M54 -96l8 -14');
  }
  return { lines, fine, washes, whites, fills, glints };
}

/** The big red tuft of Nutkin's tail that Old Brown keeps, hanging from his beak (owl coordinates). */
const TUFT = [[0, -70, 8], [-5, -61, 24], [-9, -48, 34], [-8, -36, 24]];
export const O_TUFT_CUT = fluff(TUFT, { seed: 21, hairs: 6, bump: 4.5, step: 12 }).wash;
export function tuft() {
  const t = fluff(TUFT, { seed: 21, hairs: 6, bump: 4.5, step: 12 });
  return {
    lines: [t.line],
    // a few loose hairs drifting down from it
    fine: [t.fur, 'M-14 -24l-2 6M-6 -22l0 7M2 -24l2 6M-22 -14l-1 5M8 -12l1 5'],
    washes: [
      { c: PAL.terracotta, o: 0.78, d: t.wash },
      { c: PAL.red, o: 0.12, d: t.wash },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The hollow oak: a wide trunk standing on 0,0 (its base about 150 wide), with a round-topped door
// in it whose sill is at DOOR_SILL. Old Brown sits in the door.
export const DOOR_SILL = [0, -20];
const trunkL = 'M-75 0C-62 -20 -58 -70 -60 -130C-62 -170 -66 -200 -70 -230';
const trunkR = 'M75 0C62 -20 58 -70 60 -130C62 -170 70 -200 80 -230';
const roots = 'M-75 0C-82 4 -92 4 -100 2M75 0C84 4 96 3 104 1M-30 -2c-4 2-6 4-10 4M30 -2c4 2 6 4 10 4';
export const oakDoor = 'M-51 -20C-53 -100 -46 -166 0 -168C46 -166 53 -100 51 -20Z';
const bark = 'M-54 -170c4 10 4 20 0 30M52 -186c-4 10-4 22 0 32M-52 -60c3 8 3 16 0 22M54 -70c-3 8-3 16 0 24M-20 -186c3 6 3 12 0 18M20 -176c-2 6-2 10 0 14';
const sill = 'M-56 -20C-30 -16 30 -16 56 -20';
const crown =
  'M-70 -226C-112 -222 -128 -262 -100 -282C-108 -312 -70 -330 -44 -314C-30 -340 20 -342 34 -318C62 -334 104 -316 98 -286C126 -270 112 -226 76 -228C50 -214 -40 -212 -70 -226Z';
const leaves = 'M-80 -250c4 -6 10 -6 14 0M-20 -300c4 -6 10 -6 14 0M40 -260c4 -6 10 -6 14 0M70 -296c4 -6 10 -6 14 0M-56 -290c4 -6 10 -6 14 0';
const oakWashShort = 'M-75 0C-62 -20 -58 -70 -60 -130C-61 -160 -63 -180 -66 -196C-50 -186 -40 -200 -24 -192C-8 -184 4 -204 20 -194C36 -186 50 -200 70 -192C66 -180 61 -160 60 -130C58 -70 62 -20 75 0Z';
const oakWash = 'M-75 0C-62 -20 -58 -70 -60 -130C-62 -170 -66 -200 -70 -234L80 -234C70 -200 62 -170 60 -130C58 -70 62 -20 75 0Z';

/**
 * The hollow oak, with its dark door. cut: path data to keep out of the door's shadow (the owl);
 * cutAll: path data to keep out of the whole tree's wash (a squirrel in front of it).
 */
export function oak({ cut = '', cutAll = '', crown: withCrown = true } = {}) {
  if (!withCrown) {
    // a close-up: the trunk fades out upwards, with no crown
    return {
      lines: ['M-75 0C-62 -20 -58 -70 -60 -130C-61 -150 -62 -166 -64 -180', 'M75 0C62 -20 58 -70 60 -130C61 -150 62 -166 64 -180', roots, oakDoor],
      fine: ['M-52 -60c3 8 3 16 0 22M54 -70c-3 8-3 16 0 24M-64 -190l-1 6M64 -190l1 6M-30 -176c3 6 3 12 0 18M30 -170c-2 6-2 10 0 14', sill],
      washes: [
        { c: PAL.ochre, o: 0.45, d: oakWashShort + cutAll, rule: 'evenodd' },
        { c: PAL.grey, o: 0.45, d: oakWashShort + cutAll, rule: 'evenodd' },
        { c: PAL.slate, o: 0.6, d: oakDoor + cut + cutAll, rule: 'evenodd' },
      ],
    };
  }
  return {
    lines: [trunkL, trunkR, roots, oakDoor, crown],
    fine: [bark, sill, leaves],
    washes: [
      { c: PAL.green, o: 0.6, d: crown },
      { c: PAL.green, o: 0.3, d: 'M-60 -240C-40 -270 20 -276 60 -250C40 -232 -30 -228 -60 -240Z' },
      { c: PAL.ochre, o: 0.45, d: oakWash },
      { c: PAL.grey, o: 0.45, d: oakWash },
      { c: PAL.slate, o: 0.6, d: oakDoor + cut, rule: 'evenodd' },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Little extras: a pot of honey (base centre 0,0, about 22 wide), a feather (quill at 0,0, about
// 50 long, pointing up and to the right), music notes, a twig raft (centre 0,0, about 80 wide).
export function honeyPot() {
  const pot = 'M-10 -2C-14 -8 -14 -18 -8 -22L8 -22C14 -18 14 -8 10 -2C4 1 -4 1 -10 -2Z';
  const lid = 'M-10 -22C-10 -27 10 -27 10 -22M-3 -26c0 -3 6 -3 6 0';
  const drip = 'M-8 -20C-8 -14 -4 -14 -4 -19C-2 -14 2 -15 2 -20';
  return {
    lines: [pot, lid],
    fine: [drip],
    washes: [
      { c: PAL.ochre, o: 0.85, d: pot },
      { c: PAL.terracotta, o: 0.35, d: 'M-8 -20C-8 -14 -4 -14 -4 -19C-2 -14 2 -15 2 -20L8 -22L-8 -22Z' },
      { c: PAL.rose, o: 0.5, d: 'M-10 -22C-10 -27 10 -27 10 -22Z' },
    ],
  };
}

export function feather() {
  const quill = 'M0 0C10 -14 22 -32 34 -48';
  const vane = 'M6 -8C2 -20 10 -38 28 -48C36 -52 40 -50 34 -46C32 -34 24 -22 10 -12Z';
  const barbs = 'M10 -14l-4 -6M16 -22l-5 -7M22 -30l-5 -7M28 -38l-4 -6M14 -16l5 -2M20 -24l6 -2M26 -32l6 -3';
  return {
    lines: [vane],
    fine: [quill, barbs],
    washes: [
      { c: PAL.sky, o: 0.55, d: vane },
      { c: PAL.slate, o: 0.25, d: vane },
    ],
  };
}

/** A little music note at (x, y) (the bottom of its stem), of size s. */
export const note = (x, y, s = 1) =>
  `M${f(x)} ${f(y)}L${f(x)} ${f(y - 14 * s)}C${f(x + 3 * s)} ${f(y - 12 * s)} ${f(x + 7 * s)} ${f(y - 10 * s)} ${f(x + 6 * s)} ${f(y - 5 * s)}`;
export const noteHead = (x, y, s = 1) => oval(x - 2.6 * s, y, 3 * s, 2.3 * s);

export function raft() {
  const logs = 'M-40 -6L40 -6M-42 0L42 0M-40 6L40 6';
  const ends = 'M-40 -6c-3 0-3 6 0 6c-3 0-3 6 0 6M40 -6c3 0 3 6 0 6c3 0 3 6 0 6';
  const ties = 'M-28 -9l2 18M28 -9l-2 18';
  return {
    lines: [logs, ends],
    fine: [ties, 'M-20 -6l6 -4M10 6l5 4'],
    washes: [{ c: PAL.ochre, o: 0.6, d: 'M-42 -7L42 -7L42 7L-42 7Z' }, { c: PAL.terracotta, o: 0.25, d: 'M-42 -7L42 -7L42 7L-42 7Z' }],
  };
}
