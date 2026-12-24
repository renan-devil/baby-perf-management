import { PAL, rng, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { fluff, note, noteHead } from '../squirrel-nutkin/characters.mjs';

// The Tale of Timmy Tiptoes: Timmy (a plump little grey squirrel), his wife Goody (with a little
// rose kerchief), the other squirrels, Chippy Hackee the striped chipmunk, the old hollow tree with
// its little round woodpecker hole, sacks of nuts and a little bird, shared by the five pictures.
// The squirrels are redrawn from Squirrel Nutkin's shapes, in grey. Each is drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture.

export { at, compose, dot, merge, oval, place } from '../squirrel-nutkin/characters.mjs';
export { note, noteHead };

// ---------------------------------------------------------------------------------------------
// A squirrel sitting up on its haunches and facing right, between its feet at 0,0: about 48 wide
// and 80 tall without the tail, the bushy tail rising behind. Grey squirrels have round ears with
// no tufts. plump widens the body (Timmy is plump, and fatter still after all those nuts).
const sBody = 'M-13 -8C-19 -22 -15 -38 -3 -44C7 -48 16 -42 17 -30C18 -18 15 -8 9 -2';
const sHaunch = 'M-14 -12C-13 -24 4 -27 8 -14';
const sFoot = 'M-4 -1C4 -4 14 -3 20 -1C20 2 6 2 -6 1';
const sBelly = 'M9 -40C15 -32 15 -16 9 -6C5 -16 5 -30 9 -40Z';
const sBodyWash = `${sBody}L-6 1Z${sFoot}Z`;

// head (pivot at the neck, 4,-44), snout pointing right
const sHead = 'M-5 -52C-7 -64 5 -70 13 -66C19 -63 23 -58 26 -54C28 -51 26 -47 22 -46C14 -43 2 -42 -3 -46C-5 -48 -5 -50 -5 -52Z';
const sEars = ['M-1 -63C-6 -70 -4 -77 1 -76C5 -75 7 -70 6 -66', 'M7 -67C6 -74 10 -79 13 -77C16 -75 16 -69 14 -64'];
const sInner = 'M0 -66C-2 -70 -1 -73 1 -72C3 -71 4 -69 4 -67ZM9 -67C9 -72 11 -74 12 -73C14 -71 13 -68 12 -65Z';
const S_EYE = [12, -57];
const sNose = oval(25.5, -52, 2.4, 2);
const sCheek = 'M6 -49c-2 2-3 3-3 5';
export const S_PIVOT = [4, -44];

// Goody's little rose kerchief over the back of her head, knotted under her chin
const kerchief = 'M15 -65C8 -71 -4 -68 -7 -58C-9 -52 -8 -46 -4 -42L-12 -36L-2 -38C4 -42 6 -46 6 -50C8 -56 12 -60 15 -65Z';
const kerchiefFolds = 'M10 -64C4 -62 0 -56 -2 -48M-7 -42l-3 4';
const knot = oval(4, -44, 3.2, 2.6);

// Chippy's stripes: a dark stripe through the eye, light cheek
const chipEye = 'M-4 -57C-1 -55 3 -54 7 -55';
const chipCheek = 'M10 -51C14 -54 20 -52 22 -48C18 -45 12 -46 10 -51Z';

const COAT = {
  // Timmy and Goody: a grey coat with a cool slate shadow
  grey: (o) => [
    { c: PAL.grey, o },
    { c: PAL.slate, o: o * 0.32 },
  ],
  // the other squirrels: a little lighter, so Timmy and Goody stand out
  pale: (o) => [
    { c: PAL.grey, o: o * 0.8 },
    { c: PAL.slate, o: o * 0.18 },
  ],
  // Chippy the chipmunk: warm ochre and terracotta
  chip: (o) => [
    { c: PAL.ochre, o: o * 0.85 },
    { c: PAL.terracotta, o: o * 0.45 },
  ],
};
const coat = (kind, o, d) => COAT[kind](o).map((w) => ({ ...w, d }));

function squirrelHead(mood, { kind, bonnet }) {
  const [ex, ey] = S_EYE;
  const fine = [sCheek, sInner, 'M26 -50l7 -2M26 -49l7 2'];
  const h = { lines: [sHead, ...sEars], fine, washes: [], whites: [], fills: [sNose], glints: [], once: [] };
  if (mood === 'shut') {
    fine.push(`M${ex - 4} ${ey}Q${ex} ${ey + 3} ${ex + 4} ${ey}`, 'M18 -46Q21 -44 24 -46');
  } else if (mood === 'munch') {
    // eyes shut in bliss, cheeks round and full
    fine.push(`M${ex - 4} ${ey}Q${ex} ${ey + 3} ${ex + 4} ${ey}`, 'M18 -46Q21 -44 24 -46', 'M8 -50C10 -44 18 -42 22 -45');
  } else {
    // open eye: 'happy' (a grin), 'wow' (wide, little "o"), 'back' (worried), 'cross' (frowning)
    const big = mood === 'wow' || mood === 'back';
    const rr = big ? 4.2 : 3.4;
    const look = mood === 'back' ? [-1.4, -0.4] : [1, 0];
    h.whites.push(dot(ex, ey, rr));
    fine.push(dot(ex, ey, rr));
    h.fills.push(dot(ex + look[0], ey + look[1], big ? 2 : 2.1));
    h.glints.push(dot(ex + look[0] + 0.6, ey + look[1] - 0.7, 0.6));
    if (mood === 'happy') fine.push('M16 -47Q20 -43 24 -47');
    else if (mood === 'cross') {
      // a brow slanting down to the snout, and a turned-down mouth
      fine.push(`M${ex - 7} ${ey - 9}L${ex + 5} ${ey - 4}`, 'M17 -45Q20 -48 24 -46');
    } else {
      h.fills.push(oval(20, -45.5, 1.7, 2));
      fine.push(`M${ex - 6} ${ey - 8}Q${ex} ${ey - 11} ${ex + 5} ${ey - 7}`);
    }
  }
  const tone = kind === 'chip' ? 0.8 : 0.72;
  h.washes.push(...coat(kind, tone, sHead + sEars.map((e) => `${e}Z`).join('')), { c: PAL.rose, o: 0.5, d: sInner }, { c: PAL.rose, o: 0.4, d: oval(14, -50, 3, 2) });
  if (kind === 'chip') {
    h.lines.push(chipEye);
    h.whites.push(chipCheek);
  }
  if (bonnet) {
    h.lines.push(kerchief);
    h.fine.push(kerchiefFolds, knot);
    h.washes.push({ c: PAL.rose, o: 0.85, d: kerchief }, { c: PAL.rose, o: 0.85, d: knot });
  }
  return h;
}

// arms: from the shoulder, ending in a little paw
export const S_ARMS = {
  chest: [[9, -36, 6], [16, -32, 5], [21, -29, 4.6]],
  forward: [[9, -36, 6], [21, -36, 5], [32, -40, 4.6]],
  point: [[9, -36, 6], [20, -38, 5], [32, -41, 4.2]],
  up: [[8, -37, 6], [18, -46, 5], [26, -58, 4.6]],
  reach: [[9, -36, 6], [22, -40, 5], [36, -48, 4.6]],
  hold: [[9, -36, 6], [18, -30, 5], [22, -38, 4.6]],
};
/** Where the paw of each arm pose is, before plumpness. */
export const S_PAW = Object.fromEntries(Object.entries(S_ARMS).map(([k, v]) => [k, v[v.length - 1]]));

// tails: the root at the back of the body (-13,-14), rising behind (or streaming back as he leaps)
export const S_TAILS = {
  full: [[-13, -14, 13], [-30, -18, 22], [-44, -36, 28], [-46, -62, 28], [-36, -82, 22], [-22, -90, 14], [-14, -84, 7]],
  low: [[-13, -12, 13], [-30, -12, 20], [-48, -22, 24], [-58, -40, 22], [-56, -58, 16], [-48, -64, 8]],
  stream: [[-13, -12, 13], [-30, -10, 19], [-50, -12, 23], [-70, -18, 21], [-86, -28, 15], [-92, -38, 8]],
  chip: [[-12, -10, 8], [-24, -14, 10], [-34, -26, 11], [-36, -42, 10], [-30, -52, 7], [-24, -50, 4]],
};

// How much wider each squirrel is: the body is stretched about its middle (x = 2).
const widen = (plump) => `translate(2 0) scale(${1 + plump} 1) translate(-2 0)`;
/** Where a point of a squirrel's body lands once widened (for paws: arms move with the chest). */
export const paw = (key, plump = 0) => {
  const [x, y] = S_PAW[key];
  return [x + 15 * plump, y];
};

/**
 * A squirrel. mood: 'happy' | 'munch' | 'shut' | 'wow' | 'back' | 'cross'; arms: a key of S_ARMS;
 * tail: a key of S_TAILS (or false); head: tilt of the head in degrees (+ nods down); body: 'sit' |
 * 'leap'; kind: 'grey' (Timmy, Goody), 'pale' (the other squirrels), 'chip' (Chippy); plump: 0 for
 * slim, 0.2 for Timmy, more when he is fat; bonnet: Goody's kerchief.
 */
export function squirrel({ mood = 'happy', arms = 'chest', tail = 'full', head = 0, body = 'sit', kind = 'grey', plump = 0, bonnet = false, seed = 5 } = {}) {
  const parts = [];
  const tint = 0.72;
  if (tail) {
    const small = tail === 'chip';
    const t = fluff(S_TAILS[tail], { seed, hairs: small ? 4 : 7, bump: small ? 2 : 3.2, step: small ? 10 : 17 });
    let tl = { lines: [t.line], fine: [t.fur], washes: coat(kind, tint * 0.95, t.wash) };
    if (small) tl.fine.push('M-26 -16C-34 -24 -35 -36 -32 -46');
    if (body === 'leap') tl = place(tl, 'translate(-10 -12)');
    parts.push(tl);
  }
  const shift = 15 * plump;
  const armPts = S_ARMS[arms].map(([x, y, w]) => [x + shift, y, w]);
  const arm = limb(armPts);
  const [px, py] = armPts[armPts.length - 1];
  if (body === 'sit') {
    const W = widen(plump);
    const b = place(
      {
        lines: [sBody, sFoot],
        fine: [sHaunch, 'M-10 -38l-2 4M-12 -30l-2 3'],
        washes: coat(kind, tint, sBodyWash),
        whites: [sBelly],
      },
      W,
    );
    b.lines.push(arm);
    b.fine.push(arms === 'point' ? `M${px + 2} ${py - 1}l6 -2` : `M${px + 1} ${py - 1}l2 -1M${px + 1} ${py + 1}l2 1`);
    b.washes.push(...coat(kind, 0.5, `${arm}Z`));
    if (kind === 'chip') b.lines.push(...place({ lines: ['M-11 -14C-15 -26 -11 -38 -1 -43', 'M-5 -14C-7 -24 -4 -34 3 -40'] }, W).lines);
    parts.push(b);
  } else {
    // leaping: a long body stretched out, hind legs kicked back, front paws reaching forward
    const rBody = 'M18 -36C10 -42 -8 -40 -18 -32C-26 -26 -24 -16 -16 -14C-4 -12 10 -16 18 -22';
    const hind = limb([[-14, -18, 13], [-26, -12, 8], [-38, -8, 6], [-46, -8, 5]]);
    const hindFar = limb([[-8, -16, 9], [-16, -8, 6], [-24, -2, 5], [-30, 0, 5]]);
    const fore = limb([[14, -24, 7], [24, -26, 5], [34, -30, 4.6], [42, -34, 4.6]]);
    const foreFar = limb([[10, -22, 6], [20, -20, 5], [30, -22, 4.4], [38, -24, 4.4]]);
    parts.push({
      lines: [rBody, hind, hindFar, fore, foreFar],
      fine: ['M-12 -30l-2 4M0 -36l-2 3'],
      washes: [...coat(kind, tint, `${rBody}Z`), ...coat(kind, 0.6, `${hind}Z${fore}Z`), ...coat(kind, 0.5, `${hindFar}Z${foreFar}Z`)],
      whites: ['M10 -20C2 -16 -6 -15 -12 -16C-4 -20 4 -21 10 -20Z'],
    });
  }
  let h = squirrelHead(mood, { kind, bonnet });
  if (head) h = place(h, `rotate(${head} ${S_PIVOT[0]} ${S_PIVOT[1]})`);
  if (body === 'leap') h = place(h, 'translate(14 18)');
  else if (shift) h = place(h, `translate(${shift * 0.5} 0)`);
  return merge(...parts, h);
}

/** Timmy: a plump grey squirrel (fat: fatter still). */
export const timmy = (o = {}) => squirrel({ plump: 0.2, seed: 5, ...o });
/** Goody: a slim grey squirrel with a rose kerchief. */
export const goody = (o = {}) => squirrel({ bonnet: true, seed: 6, ...o });
/** Chippy Hackee: a little striped chipmunk, smaller, with a thin tail. */
export const chippy = (o = {}) => squirrel({ kind: 'chip', tail: 'chip', seed: 7, ...o });

/** Timmy's round face alone (as seen in the tree's hole), facing right, centred near 10,-56. */
export function timmyFace(mood = 'wow') {
  return squirrelHead(mood, { kind: 'grey', bonnet: false });
}

// ---------------------------------------------------------------------------------------------
// A little sack of nuts, its neck tied with string, hanging from 0,0 (the knot): about 26 wide and
// 30 tall. A couple of nuts peep out of the top.
const sack = 'M-4 2C-8 6 -14 12 -14 20C-14 28 -8 32 0 32C8 32 14 28 14 20C14 12 8 6 4 2Z';
const sackNeck = 'M-6 2C-3 4 3 4 6 2M-4 2C-6 -2 -6 -4 -2 -4M4 2C6 -2 6 -4 2 -4';
const sackSeams = 'M-8 14c2 4 2 10 0 14M6 12c-2 6 0 10 2 14M-2 22l3 1';
export function nutSack() {
  return {
    lines: [sack, sackNeck],
    fine: [sackSeams],
    washes: [
      { c: PAL.ochre, o: 0.62, d: sack },
      { c: PAL.terracotta, o: 0.22, d: sack },
      { c: PAL.ochre, o: 0.5, d: 'M-6 2C-6 -4 6 -4 6 2Z' },
    ],
  };
}

// A nut (a hazelnut with a pointy tip and a pale base), centred on x,y, about 2s wide.
export function nut(x, y, s = 5, turn = 0) {
  const n = transformPath('M-5 2C-6 -3 -2 -7 0 -8C2 -7 6 -3 5 2C4 6 -4 6 -5 2Z', `translate(${x} ${y}) rotate(${turn}) scale(${s / 5})`);
  const base = transformPath('M-4.5 3C-2 5 2 5 4.5 3', `translate(${x} ${y}) rotate(${turn}) scale(${s / 5})`);
  return { lines: [], fine: [n, base], washes: [{ c: PAL.terracotta, o: 0.5, d: n }, { c: PAL.ochre, o: 0.5, d: n }] };
}

/** A heap of nuts, a rough mound centred on 0,0 at the bottom: w wide and rows high. */
export function nutHeap(w = 80, rows = 4, seed = 11) {
  const r = rng(seed);
  const parts = [];
  for (let row = 0; row < rows; row++) {
    const width = w * (1 - row / (rows + 0.6));
    const count = Math.max(1, Math.round(width / 14));
    for (let i = 0; i < count; i++) {
      const x = -width / 2 + (width * (i + 0.5)) / count + (r() - 0.5) * 3;
      const y = -7 - row * 11 + (r() - 0.5) * 2;
      parts.push(nut(x, y, 6.5, (r() - 0.5) * 70));
    }
  }
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
// A little bird singing (a robin-ish wren), perched on 0,0 and facing left: about 30 wide.
const bBody = 'M-10 -12C-10 -20 -4 -24 2 -22C8 -22 12 -16 12 -10C12 -4 6 0 0 0C-6 0 -10 -6 -10 -12Z';
const bTail = 'M10 -10C14 -14 18 -20 22 -24C22 -18 18 -10 12 -6';
const bWing = 'M-2 -12C2 -6 8 -6 11 -11';
const bBeak = 'M-9 -16L-16 -19L-10 -13M-9 -15L-15 -13';
const bLegs = 'M-2 0l-1 4M3 0l1 4';
export function bird() {
  return {
    lines: [bBody, bTail],
    fine: [bWing, bBeak, bLegs],
    washes: [
      { c: PAL.terracotta, o: 0.5, d: `${bBody}${bTail}Z` },
      { c: PAL.grey, o: 0.4, d: `${bBody}${bTail}Z` },
      { c: PAL.red, o: 0.5, d: 'M-10 -12C-10 -6 -6 -1 0 0C-1 -6 -3 -10 -8 -14Z' },
      { c: PAL.ochre, o: 0.85, d: 'M-9 -16L-16 -19L-10 -13Z' },
    ],
    fills: [dot(-5, -16, 1.3)],
  };
}

// ---------------------------------------------------------------------------------------------
// The old hollow tree: a wide, gnarled trunk standing on 0,0 (its base about 130 wide), rising out of
// the picture, with a stubby branch on each side and a little round woodpecker hole at HOLE.
// top: 'tall' (it goes on up out of the picture), 'broken' (the top snapped off: a jagged edge at
// about -190).
export const HOLE = [6, -150];
const tL = 'M-66 0C-52 -18 -50 -60 -52 -110C-54 -150 -52 -200 -48 -260';
const tR = 'M66 0C54 -18 50 -60 52 -110C54 -150 54 -200 50 -260';
const tLb = 'M-66 0C-52 -18 -50 -60 -52 -110C-53 -140 -52 -170 -50 -190';
const tRb = 'M66 0C54 -18 50 -60 52 -110C53 -140 53 -170 52 -194';
const jag = 'M-50 -190L-40 -204L-30 -192L-18 -214L-6 -196L6 -210L18 -194L30 -208L42 -192L52 -194';
const tRoots = 'M-66 0C-74 4 -84 4 -92 2M66 0C76 4 86 3 94 1M-24 -2c-4 2-6 4-10 4M24 -2c4 2 6 4 10 4';
const tBranchL = 'M-52 -122C-66 -130 -80 -136 -92 -142C-98 -140 -100 -134 -96 -130C-82 -124 -66 -114 -52 -106';
const tBranchR = 'M53 -98C68 -104 82 -110 94 -116C100 -114 101 -108 97 -105C84 -100 70 -90 53 -84';
const brWash = `${tBranchL}Z${tBranchR}Z`;
const tBark =
  'M24 -60c6 -4 12 -2 12 4c0 6 -8 8 -12 4M-30 -214c5 -3 10 -1 10 4c0 5 -7 6 -10 3M-40 -40c4 10 4 22 0 32M36 -60c-4 10-4 22 0 32M-34 -170c3 8 3 16 0 24M32 -200c-3 8-3 18 0 26M-14 -80c3 6 3 12 0 18M18 -120c-2 6-2 12 0 16M-40 -230c3 8 3 14 0 20';
const tWash = 'M-66 0C-52 -18 -50 -60 -52 -110C-54 -150 -52 -200 -48 -262L50 -262C54 -200 54 -150 52 -110C50 -60 54 -18 66 0Z';
const tWashB = 'M-66 0C-52 -18 -50 -60 -52 -110C-53 -140 -52 -170 -50 -190L-40 -204L-30 -192L-18 -214L-6 -196L6 -210L18 -194L30 -208L42 -192L52 -194C53 -170 53 -140 52 -110C50 -60 54 -18 66 0Z';

/** The hole's rim and dark inside, at HOLE, radius r (larger in a close-up). */
export function hole(r = 9, [x, y] = HOLE) {
  const rim = oval(x, y, r, r * 1.05);
  const lip = oval(x, y, r + 4, r * 1.05 + 4);
  return { rim, lip };
}

/**
 * The old tree. cut: path data to keep out of the trunk's wash (a squirrel in front of it); holeR:
 * the hole's radius; holeAt: where the hole is (a close-up moves it near the edge).
 */
export function tree({ top = 'tall', cut = '', holeR = 9, holeAt = HOLE, branches = true } = {}) {
  const broken = top === 'broken';
  const { rim, lip } = hole(holeR, holeAt);
  const wash = broken ? tWashB : tWash;
  const lines = [broken ? tLb : tL, broken ? tRb : tR, tRoots, rim];
  if (broken) lines.push(jag);
  const fine = [tBark, lip.replace(/Z$/, '')];
  const washes = [
    { c: PAL.ochre, o: 0.42, d: wash + cut, rule: 'evenodd' },
    { c: PAL.grey, o: 0.55, d: wash + cut, rule: 'evenodd' },
    { c: PAL.slate, o: 0.2, d: broken ? 'M-66 0C-52 -18 -50 -60 -52 -110C-53 -150 -52 -170 -50 -190L-40 -204L-34 -196C-36 -150 -36 -110 -36 -110C-36 -60 -40 -20 -46 0Z' : 'M-66 0C-52 -18 -50 -60 -52 -110C-53 -160 -52 -200 -48 -262L-30 -262C-34 -200 -36 -150 -36 -110C-36 -60 -40 -20 -46 0Z' },
    { c: PAL.slate, o: 0.9, d: rim + cut, rule: 'evenodd' },
    { c: PAL.ink, o: 0.35, d: rim + cut, rule: 'evenodd' },
  ];
  if (branches) {
    lines.push(tBranchL, tBranchR);
    washes.push(
      { c: PAL.ochre, o: 0.42, d: brWash },
      { c: PAL.grey, o: 0.55, d: brWash },
    );
  }
  return { lines, fine, washes };
}

/** The top of the old tree, snapped off and flying away: a jagged log, its bottom edge at 0,0. */
export function treeTop() {
  const log = 'M-50 0L-40 -14L-30 -2L-18 -24L-6 -6L6 -20L18 -4L30 -18L42 -2L52 -4C54 -30 52 -50 50 -70L-48 -70C-50 -50 -52 -30 -50 0Z';
  const twig = 'M-44 -50C-60 -58 -70 -60 -84 -58M50 -40C62 -46 72 -56 80 -66M74 -60l8 -2';
  return {
    lines: [log, twig],
    fine: ['M-24 -50c3 6 3 12 0 16M20 -44c-2 6-2 10 0 14'],
    washes: [
      { c: PAL.ochre, o: 0.42, d: log },
      { c: PAL.grey, o: 0.55, d: log },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// An autumn leaf at x,y, turned by deg, about 2s long; colour: ochre, terracotta or red.
export function leaf(x, y, s = 6, deg = 0, c = PAL.ochre) {
  const t = `translate(${x} ${y}) rotate(${deg}) scale(${s / 6})`;
  const d = transformPath('M-6 0C-3 -5 3 -5 6 0C3 5 -3 5 -6 0Z', t);
  const rib = transformPath('M-6 0L6 0', t);
  return { lines: [], fine: [d, rib], washes: [{ c, o: 0.8, d }] };
}

/** Wind: long swirling lines across the picture, starting at x,y. */
export function gust(x, y, len = 120, seed = 1) {
  const r = rng(seed);
  const k = 0.8 + r() * 0.4;
  return `M${f(x)} ${f(y)}C${f(x + len * 0.3)} ${f(y - 10 * k)} ${f(x + len * 0.6)} ${f(y + 8 * k)} ${f(x + len)} ${f(y - 4)}c8 -2 10 -12 2 -14c-6 -1 -8 6 -3 8`;
}
