import { PAL } from '../lib.mjs';
import { at, compose, dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { bumpy } from '../puss-in-boots/characters.mjs';

// The Butterfly That Stamped: the Butterfly, his Wife, King Suleiman, the palace with round domes,
// the camphor tree and the leaf, drawn once here and placed in each picture with a transform
// (place). The build only draws files named <n>.mjs, so this file is not a picture. Butterflies
// stand with their feet at y = 0 and look at us.

export { at, bumpy, compose, dot, limb, merge, oval, place };

const Z = (d) => `${d}Z`;
const mirror = (list) => list.map((d) => place({ lines: [d] }, 'scale(-1 1)').lines[0]);

// =============================================================================================
// THE BUTTERFLIES, about 112 tall (antennae included), wings about 124 wide. The Butterfly has
// ochre wings with terracotta and red spots; his Wife has sky-blue wings with slate spots and
// eyelashes. The body is drawn with its legs' hips at y = -13, then lifted by LIFT so the legs
// show below the wings: head at B_HEAD, shoulders at (±5,-56 - LIFT).
// =============================================================================================
export const LIFT = 12;
export const B_HEAD = [0, -76 - LIFT];
const upperWing = 'M5 -62C14 -86 34 -106 57 -101C72 -97 71 -78 59 -66C47 -56 24 -53 6 -54Z';
const lowerWing = 'M5 -50C23 -51 43 -43 45 -27C46 -14 33 -9 22 -17C14 -24 8 -35 4 -44Z';
const upperSpots = dot(44, -84, 7.5) + dot(60, -80, 3.2);
const lowerSpot = dot(29, -29, 5);
const abdomen = oval(0, -28, 7.5, 19);
const thorax = oval(0, -55, 9.5, 10);
const head = oval(0, -76, 12.5, 11.5);
const antenna = 'M4 -86C8 -98 14 -106 22 -110';
const stripes = 'M-6 -36q6 3 12 0M-7 -26q7 3 14 0M-5 -16q5 2.5 10 0';
// legs in final coordinates (feet at y = 0, hips at y = -25)
const LEGS = {
  stand: ['M3.5 -25C7 -16 9 -8 10 0l7 0', 'M-3.5 -25C-7 -16 -9 -8 -10 0l-7 0'],
  // the right foot lifted high, ready to stamp
  stamp: ['M4 -25C14 -26 24 -24 28 -16l8 -1', 'M-3.5 -25C-7 -16 -9 -8 -10 0l-7 0'],
  // sitting: legs dangling a little round a perch at y = 0
  sit: ['M3.5 -25C6 -16 7 -8 5 0l5 1', 'M-3.5 -25C-6 -16 -7 -8 -5 0l-5 1'],
};
export const STAMP_FOOT = [32, -17];
const ARMS = {
  hips: ['M8 -58C17 -55 20 -47 15 -42C12 -40 9 -41 7 -43', 'M-8 -58C-17 -55 -20 -47 -15 -42C-12 -40 -9 -41 -7 -43'],
  down: ['M8 -57C12 -51 13 -45 12 -38', 'M-8 -57C-12 -51 -13 -45 -12 -38'],
  // hands clasped shyly in front
  shy: ['M8 -57C12 -52 9 -46 2 -45', 'M-8 -57C-12 -52 -9 -46 -2 -45'],
  // hands up to the cheeks in surprise
  cheeks: ['M8 -56C16 -60 16 -68 11 -72', 'M-8 -56C-16 -60 -16 -68 -11 -72'],
  // pointing up at the sky (right arm), the other on the hip
  point: ['M8 -58C18 -64 24 -74 28 -86', 'M-8 -58C-17 -55 -20 -47 -15 -42C-12 -40 -9 -41 -7 -43'],
};

/** Face marks of the butterflies, centred on the head (0,-76). */
function bFace(mood, wife) {
  const [ex, ey, my] = [4.6, -77.5, -70.5];
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const eyes = (dx = 0, dy = 0, r = 1.9) => {
    for (const x of [-ex, ex]) {
      fills.push(dot(x + dx, ey + dy, r));
      glints.push(dot(x + dx - 0.5, ey + dy - 0.6, 0.6));
    }
  };
  if (mood === 'boast') {
    // chin up, eyes shut proudly, a big smug smile
    fine.push(`M${-ex - 3} ${ey}q3 -3 6 0M${ex - 3} ${ey}q3 -3 6 0`, `M-5 ${my - 1}q5 5 10 -1`);
  } else if (mood === 'shy') {
    eyes(0, 1.2, 1.7);
    fine.push(`M-3 ${my + 0.5}q1.5 -1.5 3 0q1.5 1.5 3 0`);
  } else if (mood === 'wow') {
    eyes(0, 0, 2.4);
    fills.push(oval(0, my + 1.5, 2.3, 3));
    fine.push(`M${-ex - 3} ${ey - 5.5}q3 -2 6 0M${ex - 3} ${ey - 5.5}q3 -2 6 0`);
  } else if (mood === 'cross') {
    eyes(0, 0.5);
    fine.push(`M${-ex - 3.5} ${ey - 5}l6.5 2.5M${ex + 3.5} ${ey - 5}l-6.5 2.5`, `M-4 ${my + 2}q4 -3.5 8 0`);
  } else if (mood === 'stamp') {
    // fierce and pleased: brows down, a wide grin
    eyes(0, 0.5);
    const mouth = `M-6 ${my - 1.5}C-5 ${my + 5} 5 ${my + 5} 6 ${my - 1.5}Z`;
    fine.push(`M${-ex - 3.5} ${ey - 5}l6.5 2M${ex + 3.5} ${ey - 5}l-6.5 2`, mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'listen') {
    eyes(-1.6, -1.2, 2.1);
    fills.push(oval(-0.6, my + 1.5, 1.6, 2));
  } else {
    eyes();
    fine.push(`M-4.5 ${my}q4.5 4.5 9 0`);
  }
  if (wife) fine.push(`M${-ex - 2.5} ${ey - 2.5}l-2.5 -2.5M${ex + 2.5} ${ey - 2.5}l2.5 -2.5M${-ex - 0.5} ${ey - 3}l-1 -3M${ex + 0.5} ${ey - 3}l1 -3`);
  return { fine, fills, glints, washes };
}

/**
 * A butterfly. wife: the Wife's colours; mood: happy, boast, shy, wow, cross, stamp, listen;
 * legs: stand, stamp, sit; arms: hips, down, shy, cheeks, point; wings: open or flat (drooping,
 * pressed down in surprise); blush: pink to the tips of his wings.
 */
export function butterfly({ wife = false, mood = 'happy', legs = 'stand', arms = 'down', wings = 'open', blush = false } = {}) {
  const wingC = blush ? PAL.rose : wife ? PAL.sky : PAL.ochre;
  const spotC = blush ? PAL.red : wife ? PAL.slate : PAL.terracotta;
  const turn = wings === 'flat' ? 'rotate(62 5 -56)' : '';
  const R = (d) => (turn ? place({ lines: [d] }, turn).lines[0] : d);
  const right = [R(upperWing), R(lowerWing)];
  const wingsD = [...right, ...mirror(right)];
  const spots = [R(upperSpots), R(lowerSpot)];
  const spotsD = [...spots, ...mirror(spots)].join('');
  const ants = [antenna, ...mirror([antenna])];
  const tips = dot(23, -111, 3.2) + dot(-23, -111, 3.2);
  const face = bFace(mood, wife);
  const upper = {
    lines: [...wingsD, abdomen, thorax, head],
    fine: [spotsD, stripes, ...ants, ...ARMS[arms], ...face.fine],
    washes: [
      { c: wingC, o: blush ? 0.85 : 0.85, d: wingsD.map(Z).join('') },
      { c: spotC, o: 0.85, d: spotsD },
      { c: PAL.slate, o: 0.55, d: abdomen + thorax },
      { c: PAL.grey, o: 0.35, d: head },
      { c: PAL.rose, o: blush ? 0.95 : 0.7, d: dot(-8.5, -72, blush ? 3.4 : 2.4) + dot(8.5, -72, blush ? 3.4 : 2.4) },
      ...face.washes,
    ],
    fills: [tips, ...face.fills],
    glints: face.glints,
  };
  return merge({ lines: LEGS[legs] }, place(upper, `translate(0 ${-LIFT})`));
}

// =============================================================================================
// THE LEAF the butterflies stand on: its top at y = 0 from x = -80 to 90, stalk on the left.
// =============================================================================================
export function leaf(stalk = true) {
  const blade = 'M-82 0C-50 -9 40 -11 92 -2C52 14 -40 18 -82 0Z';
  const rib = 'M-78 0C-30 3 40 1 86 -1';
  const veins = 'M-40 2l18 -8M-40 2l16 8M0 2l20 -9M0 2l18 9M40 1l18 -7M40 1l16 7';
  return {
    lines: [blade, ...(stalk ? ['M-82 0C-94 2 -104 8 -112 16'] : [])],
    fine: [rib, veins],
    washes: [{ c: PAL.green, o: 0.75, d: blade }],
  };
}

// =============================================================================================
// THE PALACE with round domes: ground at y = 0, about 150 wide and 130 tall (finials included).
// =============================================================================================
export function palace() {
  const walls = 'M-50 0L-50 -52L50 -52L50 0';
  const dome = 'M-34 -52C-44 -70 -22 -88 0 -106C22 -88 44 -70 34 -52Z';
  const finial = 'M0 -106L0 -118';
  const tower = (x) => `M${x - 9} 0L${x - 9} -74L${x + 9} -74L${x + 9} 0`;
  const towerDome = (x) => `M${x - 12} -74C${x - 15} -86 ${x - 6} -94 ${x} -100C${x + 6} -94 ${x + 15} -86 ${x + 12} -74Z`;
  const door = 'M-11 0L-11 -20C-11 -32 11 -32 11 -20L11 0';
  const win = (x, y) => `M${x - 4} ${y}L${x - 4} ${y - 8}C${x - 4} ${y - 13} ${x + 4} ${y - 13} ${x + 4} ${y - 8}L${x + 4} ${y}Z`;
  const wins = win(-32, -24) + win(32, -24) + win(-62, -40) + win(62, -40);
  const domes = dome + towerDome(-62) + towerDome(62);
  return {
    lines: [walls, dome, tower(-62), tower(62), towerDome(-62), towerDome(62), door, 'M-74 0L74 0'],
    fine: [finial, 'M-62 -100l0 -8M62 -100l0 -8', wins, 'M-50 -52L-34 -52M34 -52L50 -52', 'M-20 -70C-14 -80 -8 -88 0 -94'],
    washes: [
      { c: PAL.rose, o: 0.25, d: 'M-50 0L-50 -52L50 -52L50 0Z' + 'M-71 0L-71 -74L-53 -74L-53 0ZM53 0L53 -74L71 -74L71 0Z' },
      { c: PAL.ochre, o: 0.9, d: domes },
      { c: PAL.sky, o: 0.8, d: wins },
      { c: PAL.slate, o: 0.6, d: Z(door) },
    ],
    glints: ['M-18 -74C-14 -82 -8 -88 -3 -92C-7 -86 -11 -80 -14 -72Z'],
  };
}

// =============================================================================================
// THE CAMPHOR TREE: trunk base at (0,0), a broad bumpy crown about 230 wide round (0,-150).
// =============================================================================================
export function camphorTree() {
  const trunk = 'M-18 0C-12 -30 -14 -70 -8 -110M16 0C10 -34 12 -76 10 -110M-18 0C-6 4 6 4 16 0';
  const boughs = 'M-6 -100C-30 -116 -52 -122 -74 -124M8 -104C30 -120 52 -126 76 -128M0 -110L2 -140';
  const crown = bumpy(0, -150, 116, 52, 13, 1.18);
  return {
    lines: [trunk, crown],
    fine: [boughs, 'M-6 -30c3 6 3 12 0 18M4 -64c-3 6-3 12 0 16', 'M-70 -160c4-5 9-5 12 0M-10 -178c4-5 9-5 12 0M48 -160c4-5 9-5 12 0M-40 -136c4-5 9-5 12 0M20 -132c4-5 9-5 12 0'],
    washes: [
      { c: PAL.green, o: 0.7, d: crown },
      { c: PAL.green, o: 0.3, d: bumpy(-20, -160, 70, 30, 9, 1.2) },
      { c: PAL.ochre, o: 0.55, d: 'M-18 0C-12 -30 -14 -70 -8 -110L10 -110C12 -76 10 -34 16 0Z' },
    ],
  };
}

// =============================================================================================
// KING SULEIMAN: a big white turban with a gold band and a red jewel, a big curly dark beard, a
// kind face. Head centred on the face at (0,0), about 104 tall (turban top -54, beard bottom 48).
// mood: happy (smiling, eyes open), laugh (eyes shut, mouth wide open), kind (looking up-right).
// =============================================================================================
export function kingHead({ mood = 'happy' } = {}) {
  const face = 'M-17 -2C-18 12 -10 23 0 23C10 23 18 12 17 -2C17 -10 10 -13 0 -13C-10 -13 -17 -10 -17 -2Z';
  // the beard curls round the jaw, leaving the face (and its laughing mouth) clear
  const beardOut = bumpy(0, 22, 27, 25, 12, 1.18, -10);
  const beard = `${beardOut}${face}`;
  const turban = 'M-27 -6C-38 -24 -28 -52 0 -55C28 -52 38 -24 27 -6C14 -13 -14 -13 -27 -6Z';
  const band = 'M-29 -12C-14 -20 14 -20 29 -12L27 -4C14 -11 -14 -11 -27 -4Z';
  const wraps = 'M-24 -30C-10 -40 12 -40 26 -32M-16 -44C-6 -50 8 -50 18 -44';
  const jewel = oval(0, -15, 4.5, 5.5);
  const curls = 'M-22 12c-3-4 3-7 4-2M-6 33c-3-4 3-7 4-2M17 16c-3-4 3-7 4-2M-14 40c-3-4 3-7 4-2M4 41c-3-4 3-7 4-2M16 33c-3-4 3-7 4-2M-21 28c-3-4 3-7 4-2';
  const nose = 'M-1 1C-4 6 -2 9 2 8';
  const fine = [wraps, jewel, curls, nose, 'M-11 -6q4 -3 8 0M3 -6q4 -3 8 0'];
  const fills = [];
  const glints = [dot(-1.5, -17, 1.2)];
  const washes = [];
  // moustache sits above the mouth
  const moustache = 'M-15 11C-10 5 -4 6 0 9C4 6 10 5 15 11C11 9 6 10 0 12C-6 10 -11 9 -15 11Z';
  if (mood === 'laugh') {
    const mouth = 'M-8 13C-7 23 7 23 8 13C3 15 -3 15 -8 13Z';
    fine.push('M-11 0q4 -4 8 0M3 0q4 -4 8 0', mouth);
    washes.push({ c: PAL.red, o: 0.85, d: mouth });
  } else {
    const dx = mood === 'kind' ? 1.6 : 0;
    const dy = mood === 'kind' ? -0.8 : 0;
    for (const x of [-7, 7]) {
      fills.push(dot(x + dx, 0 + dy, 2.1));
      glints.push(dot(x + dx - 0.6, -0.7 + dy, 0.65));
    }
    fine.push('M-6 15q6 4 12 0');
  }
  return {
    lines: [beardOut, face, turban],
    fine: [...fine, band, moustache],
    washes: [
      { c: PAL.slate, o: 0.8, d: beard, rule: 'evenodd' },
      { c: PAL.ink, o: 0.25, d: beard, rule: 'evenodd' },
      { c: PAL.rose, o: 0.4, d: face },
      { c: PAL.grey, o: 0.15, d: turban },
      { c: PAL.ochre, o: 0.9, d: band },
      { c: PAL.red, o: 0.95, d: jewel },
      { c: PAL.slate, o: 0.9, d: moustache },
      { c: PAL.rose, o: 0.75, d: dot(-11, 6, 3) + dot(11, 6, 3) + dot(0.5, 5, 2.6) },
      ...washes,
    ],
    fills,
    glints,
  };
}

/** The King's gold ring with a red stone, round (0,0). */
export function ring(r = 4) {
  const band = oval(0, 0, r, r * 0.45);
  const stone = dot(0, -r * 0.5, r * 0.55);
  return {
    fine: [band, stone],
    washes: [
      { c: PAL.ochre, o: 0.95, d: band },
      { c: PAL.red, o: 0.95, d: stone },
    ],
    glints: [dot(-r * 0.2, -r * 0.65, r * 0.18)],
  };
}

/** An arm (limb along pts) of the King's sky-blue robe, ending in a hand. */
export function kingArm(pts, hand = 7) {
  const d = limb(pts);
  if (!hand) return { lines: [d], washes: [{ c: PAL.sky, o: 0.8, d: Z(d) }] };
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const l = Math.hypot(x - px, y - py);
  // the hand sticks out of the sleeve
  const h = dot(x + ((x - px) / l) * hand, y + ((y - py) / l) * hand, hand);
  return { lines: [d, h], washes: [{ c: PAL.sky, o: 0.8, d: Z(d) }, { c: PAL.rose, o: 0.75, d: h }] };
}

/**
 * The King standing, feet at (0,0), about 205 tall: a long sky-blue robe with a gold sash, red
 * slippers. Head at K_HEAD (scale 1.25); arms from the shoulders (±38,-128).
 */
export const K_HEAD = [0, -158];
export function king({ mood = 'laugh', arms } = {}) {
  const robe = 'M-24 -140C-46 -134 -58 -106 -60 -70C-62 -36 -64 -14 -66 -2C-30 4 30 4 66 -2C64 -14 62 -36 60 -70C58 -106 46 -134 24 -140';
  const sash = 'M-60 -80C-20 -72 20 -72 60 -80L60 -68C20 -60 -20 -60 -61 -68Z';
  const slippers = 'M-30 -2C-40 2 -46 2 -50 -2C-48 6 -36 7 -26 3ZM30 -2C40 2 46 2 50 -2C48 6 36 7 26 3Z';
  const hem = 'M-64 -12C-30 -6 30 -6 64 -12';
  const a = arms ?? [
    [
      [-40, -126, 18],
      [-56, -100, 16],
      [-48, -80, 15],
      [-30, -74, 14],
    ],
    [
      [40, -126, 18],
      [56, -100, 16],
      [48, -80, 15],
      [30, -74, 14],
    ],
  ];
  return merge(
    {
      lines: [robe, sash, slippers],
      fine: [hem, 'M0 -60L0 -6', 'M-24 -40c3 10 3 20 0 30M28 -44c-3 10-3 20 0 30'],
      washes: [
        { c: PAL.sky, o: 0.75, d: Z(robe) },
        { c: PAL.ochre, o: 0.9, d: sash },
        { c: PAL.red, o: 0.8, d: slippers },
      ],
    },
    ...a.map((p) => kingArm(p, 8.5)),
    place(ring(3.4), `translate(${a[0][a[0].length - 1][0] + 9} ${a[0][a[0].length - 1][1] - 3})`),
    place(kingHead({ mood }), `translate(${K_HEAD[0]} ${K_HEAD[1]}) scale(1.25)`),
  );
}

/** Little motion arcs (a stamping foot, a shaking tree): n arcs of radius r round (0,0), opening down. */
export function shakes(n = 3, r = 8, gap = 5) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const rr = r + i * gap;
    d += `M${-rr} 0C${-rr} ${-rr * 0.6} ${rr} ${-rr * 0.6} ${rr} 0`;
  }
  return d;
}

/**
 * The King's raised hand, one finger up: fist round (0,0), wrist at (0,30), the fingertip at
 * FINGERTIP, and the gold ring on that finger.
 */
export const FINGERTIP = [2, -64];
export function raisedHand() {
  const fist = 'M-4 -24C-14 -22 -21 -12 -19 2C-17 14 -6 20 4 19C14 18 21 10 19 -4C18 -14 14 -22 8 -24';
  const finger = 'M-4 -22L-4.5 -57C-4.5 -67 8.5 -67 8.5 -57L8 -22';
  const folded = 'M8 -14C14 -16 18 -12 17 -6M6 -4C13 -6 18 -2 17 4M4 6C10 4 15 8 13 13';
  const thumb = 'M-17 -6C-12 -12 -4 -12 2 -8';
  const wrist = 'M-15 14L-14 34M15 12L14 34';
  const nail = 'M-1 -60C-1 -65 5 -65 5 -60';
  const skin = `${fist}Z${finger}Z`;
  return merge(
    {
      lines: [fist, finger, wrist],
      fine: [folded, thumb, nail],
      washes: [{ c: PAL.rose, o: 0.6, d: skin }, { c: PAL.rose, o: 0.6, d: 'M-15 14L-14 34L14 34L15 12Z' }],
    },
    place(ring(7), 'translate(2 -32)'),
  );
}
