import { PAL, rng, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Androcles and the Lion: the characters shared by the ten pictures, drawn once here and placed in
// each picture with a transform (place). The build only draws files named <n>.mjs, so this file is
// not a picture.
//
// The Lion is the lion of The Lion and the Mouse and The Old Lion and the Fox (same mane, face,
// ears, nose, whiskers, lying body and tail, from the same coordinates), here young and friendly:
// no grey streaks, no cloth. He is drawn in those "lion units" (his face centred at x = 197, ground
// at y = 255) and handed out at 0.55 of that size, with his feet on y = 0. Poses: 'lie' (lying, facing
// us, as in The Lion and the Mouse: his face at x = 0, his body stretching away to the left), 'sit'
// (sitting up, facing us, face at x = 0), 'stand' and 'walk' (side on, walking to the right, his face
// turned to us).
//
// Androcles is a gentle young man (feet at y = 0, about 130 tall): dark curly hair, a short
// terracotta tunic with an ochre belt, bare legs and ochre sandals. The soldier is built the same way,
// with a red tunic and a grey helmet with a red crest.

export { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

const f1 = (n) => Math.round(n * 10) / 10;
const Z = (d) => `${d}Z`;

// =============================================================================================
// THE LION'S HEAD (lion units, face centred at 197, 150)
// =============================================================================================

/** A shaggy mane: a closed loop of curly bumps around (cx, cy) (as in The Lion and the Mouse). */
function mane(cx, cy, rx, ry, n, bump, seed) {
  const r = rng(seed);
  const pt = (a, k) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const [x, y] = pt(a, 1 + (r() - 0.5) * 0.08);
    if (i === 0) d += `M${f1(x)} ${f1(y)}`;
    else {
      const am = ((i - 0.5) / n) * Math.PI * 2;
      const [qx, qy] = pt(am, 1 + bump * (0.8 + r() * 0.5));
      d += `Q${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`;
    }
  }
  return d + 'Z';
}
const maneOut = mane(196, 150, 74, 70, 17, 0.22, 4);
const maneCurls = (() => {
  const r = rng(9);
  let d = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.2;
    const x = 196 + Math.cos(a) * 56;
    const y = 150 + Math.sin(a) * 53;
    const s = 5 + r() * 3;
    d += `M${f1(x)} ${f1(y)}q${f1(Math.cos(a) * s - Math.sin(a) * s)} ${f1(Math.sin(a) * s + Math.cos(a) * s)} ${f1(Math.cos(a) * s * 1.6)} ${f1(Math.sin(a) * s * 1.6)}`;
  }
  return d;
})();
const face = 'M164 140C162 118 180 106 197 106C216 106 232 118 230 140C230 166 220 194 197 196C174 194 164 166 164 140Z';
const faceWash = 'M166 140C164 120 180 108 197 108C214 108 230 120 228 140C228 164 220 192 197 194C176 192 166 166 166 140Z';
const ears = 'M166 112C160 100 168 90 178 96M228 112C234 100 226 90 216 96';
const nose = 'M186 160C186 153 208 153 208 160C208 168 200 174 197 174C194 174 186 168 186 160Z';
const eyes = 'M176 142C176 133 189 133 189 142C189 151 176 151 176 142ZM205 142C205 133 218 133 218 142C218 151 205 151 205 142Z';
const whiskers = 'M178 176l-12-2M178 181l-12 3M216 176l12-2M216 181l12 3';

const BROWS = {
  kind: 'M172 131Q180 125 188 127M206 127Q214 125 222 131',
  sad: 'M172 133Q180 124 190 123M222 133Q214 124 204 123',
};
const MOUTHS = {
  smile: 'M197 174L197 179M183 182Q197 195 211 182',
  sad: 'M197 174L197 180M185 188Q191 181 197 180Q203 181 209 188',
  calm: 'M197 174L197 181M183 186C189 192 195 187 197 181C199 187 205 192 211 186',
};

/**
 * The Lion's head. mood: 'happy' (kind brows, a smile), 'calm' (as in The Lion and the Mouse),
 * 'sad' (brows up in the middle, a frown), 'sleep' (eyes shut, a little smile), 'lick' (eyes shut with
 * joy, his tongue out to his right, x+). look: [dx, dy] for the pupils.
 */
export function lionHead({ mood = 'happy', look = [0, 0] } = {}) {
  const fine = [maneCurls, whiskers];
  const lines = [maneOut, face, ears, nose];
  const washes = [
    { c: PAL.terracotta, o: 0.7, d: maneOut },
    { c: PAL.ochre, o: 0.7, d: faceWash },
    { c: PAL.terracotta, o: 0.75, d: nose },
  ];
  const whites = [];
  const fills = [];
  const glints = [];
  const open = mood === 'happy' || mood === 'calm' || mood === 'sad';
  if (open) {
    lines.push(eyes);
    whites.push('M177 142C177 134 188 134 188 142C188 150 177 150 177 142ZM206 142C206 134 217 134 217 142C217 150 206 150 206 142Z');
    const [dx, dy] = look;
    fills.push(dot(182.5 + dx, 143 + dy, 3.2), dot(211.5 + dx, 143 + dy, 3.2));
    glints.push(dot(181.6 + dx, 141.8 + dy, 1), dot(210.6 + dx, 141.8 + dy, 1));
    fine.push(mood === 'sad' ? BROWS.sad : BROWS.kind, MOUTHS[mood === 'happy' ? 'smile' : mood]);
  } else if (mood === 'sleep') {
    fine.push('M175 143q7 6 14 0M205 143q7 6 14 0', BROWS.kind, 'M197 174L197 180M188 184Q197 189 206 184');
  } else if (mood === 'lick') {
    const mouth = 'M184 180Q197 186 210 180Q207 192 197 193Q187 192 184 180Z';
    const tongue = 'M201 186C206 196 216 204 226 202C234 200 234 192 226 188C218 185 210 184 204 183Z';
    fine.push('M175 146q7 -8 14 0M205 146q7 -8 14 0', BROWS.kind, 'M197 174L197 181', mouth, tongue, 'M207 187q8 6 18 8');
    washes.push({ c: PAL.red, o: 0.8, d: mouth }, { c: PAL.rose, o: 0.95, d: tongue });
  }
  // rosy cheeks: he is young and friendly
  washes.push({ c: PAL.rose, o: 0.5, d: oval(174, 162, 6, 4) + oval(220, 162, 6, 4) });
  return { lines, fine, washes, whites, fills, glints };
}

// =============================================================================================
// THE LION'S BODIES (lion units, ground at y = 255)
// =============================================================================================

const tuft = (x, y) => `M${x - 8} ${y + 4}C${x - 12} ${y - 8} ${x + 4} ${y - 14} ${x + 8} ${y - 4}C${x + 10} ${y + 4} ${x} ${y + 10} ${x - 8} ${y + 4}Z`;
const sidePaw = (x, y) => `M${x - 17} 255C${x - 19} ${y - 6} ${x + 18} ${y - 8} ${x + 21} 255Z`;
const sideToes = (x) => `M${x + 4} 248l0 7M${x + 11} 247l0 8`;

// Lying, as in The Lion and the Mouse.
const lieBody = 'M136 192C112 182 86 184 66 198C46 212 40 236 46 255M46 255L150 255';
const lieBodyWash =
  'M136 194C112 184 86 186 66 200C46 214 40 236 46 255L240 254C246 230 236 206 216 196C196 186 166 190 136 194ZM48 232C26 228 16 210 24 194C28 188 34 188 36 194L40 200C34 210 40 224 52 228Z';
const lieTail = 'M48 232C24 228 14 208 24 192C28 186 36 186 38 192';
const lieTuft = 'M38 192C42 184 34 176 28 180C22 184 24 192 30 194Z';
const pawL = 'M150 255C146 244 150 232 162 230C176 230 182 240 180 255Z';
const pawR = 'M196 255C194 242 200 232 212 232C226 232 230 244 228 255Z';
const toesL = 'M158 248l0 7M166 247l0 8';
const toesR = 'M206 248l0 7M214 247l0 8';
// his right front paw stretched out to the right along the ground, the soft pad turned up
const reachLeg = limb([[206, 238, 30], [246, 244, 27], [276, 245, 26]]);
const reachPaw = 'M266 256C262 238 282 228 296 236C306 242 304 256 292 258Z';
const reachPad = oval(288, 247, 7, 5.5) + dot(280, 238, 2.6) + dot(289, 235, 2.6) + dot(298, 239, 2.6);

// Sitting up, facing us.
const sitHaunches = 'M152 255C110 252 100 200 128 176C138 168 150 168 160 176M242 255C284 252 294 200 266 176C256 168 244 168 234 176';
const sitWash = 'M152 255C110 252 100 200 128 176C150 156 244 156 266 176C294 200 284 252 242 255Z';
const sitLegs = [limb([[180, 184, 34], [178, 220, 30], [176, 246, 28]]), limb([[214, 184, 34], [216, 220, 30], [218, 246, 28]])];
const sitPaws = 'M158 256C154 242 160 234 174 234C188 234 194 242 192 256ZM202 256C200 242 206 234 220 234C234 234 240 242 236 256Z';
const sitToes = 'M168 249l0 7M176 248l0 8M214 248l0 8M222 249l0 7';
const sitTail = 'M262 248C286 256 306 252 316 240';

// Side on, facing right.
const sideBody = 'M212 98C166 86 98 86 64 98C34 110 28 148 38 172C44 186 60 192 78 190C120 194 180 194 216 188';
const sideBodyWash = 'M212 98C166 86 98 86 64 98C34 110 28 148 38 172C44 186 60 192 78 190C120 194 180 194 216 188L250 150Z';
const SIDE_LEGS = {
  stand: [
    [[70, 176, 44], [62, 210, 32], [62, 244, 28]],
    [[206, 178, 40], [212, 210, 30], [212, 244, 28]],
    [[98, 178, 46], [102, 210, 32], [100, 244, 28]],
    [[236, 178, 42], [240, 210, 30], [242, 244, 28]],
  ],
  walk: [
    [[70, 176, 44], [50, 206, 32], [40, 244, 28]],
    [[206, 178, 40], [194, 208, 30], [188, 244, 28]],
    [[98, 178, 46], [114, 208, 32], [124, 244, 28]],
    [[236, 178, 42], [256, 206, 30], [266, 244, 28]],
  ],
  paw: [
    [[70, 176, 44], [62, 210, 32], [62, 244, 28]],
    [[206, 178, 40], [212, 210, 30], [212, 244, 28]],
    [[98, 178, 46], [102, 210, 32], [100, 244, 28]],
    [[238, 178, 42], [254, 222, 32], [286, 214, 28]],
  ],
};
const SIDE_TAIL = {
  down: { d: limb([[40, 122, 10], [12, 138, 9], [0, 170, 8], [8, 200, 7]]), tuft: [10, 206] },
  up: { d: limb([[40, 118, 10], [12, 106, 9], [0, 80, 8], [8, 54, 7]]), tuft: [10, 46] },
};
// the raised paw, its soft pad turned to us (and a long thorn in it, when there is one)
const raisedPaw = 'M286 226C278 210 286 194 302 194C318 194 324 210 318 224C312 232 292 232 286 226Z';
const raisedPad = oval(302, 216, 8, 6) + dot(292, 203, 3) + dot(302, 200, 3) + dot(312, 204, 3);
export const THORN = 'M304 212L340 194L308 219Z';

const HEAD_AT = { lie: [197, 150], sit: [197, 96], stand: [276, 96], walk: [276, 96], paw: [276, 96] };

/** The Lion in lion units (ground 255). See lion() for the options. */
function lionBig({ pose = 'lie', mood = 'happy', look = [0, 0], tail = 'down', reach = false, thorn = false, headDrop = 0, tilt = 0 } = {}) {
  const [hx, hy] = HEAD_AT[pose];
  const head = place(lionHead({ mood, look }), `translate(${hx - 197} ${hy - 150 + headDrop}) rotate(${tilt} 197 150)`);
  const fur = (d, o = 0.55) => ({ c: PAL.ochre, o, d });
  let body;
  if (pose === 'lie') {
    body = {
      lines: [lieBody, lieTail, lieTuft, pawL, ...(reach ? [reachLeg, reachPaw] : [pawR])],
      fine: [toesL, ...(reach ? ['M292 244l8 -4M286 250l10 0'] : [toesR])],
      washes: [fur(lieBodyWash), { c: PAL.terracotta, o: 0.75, d: lieTuft }, fur(pawL + (reach ? '' : pawR), 0.35), ...(reach ? [fur(Z(reachLeg) + reachPaw, 0.6)] : [])],
    };
    if (reach) {
      body.fine.push(reachPad);
      body.washes.push({ c: PAL.rose, o: 0.75, d: reachPad });
    }
  } else if (pose === 'sit') {
    const t = tuft(320, 236);
    body = {
      lines: [sitHaunches, ...sitLegs, sitPaws, sitTail, t],
      fine: [sitToes],
      washes: [fur(sitWash), fur(sitLegs.map(Z).join('') + sitPaws, 0.4), { c: PAL.terracotta, o: 0.75, d: t }],
    };
  } else {
    const legs = SIDE_LEGS[pose].map(limb);
    const ends = SIDE_LEGS[pose].map((l) => l[l.length - 1]);
    const raised = pose === 'paw';
    const paws = ends.map(([x], i) => (raised && i === 3 ? raisedPaw : sidePaw(x, 244))).join('');
    const toes = ends.map(([x], i) => (raised && i === 3 ? '' : sideToes(x))).join('');
    const T = SIDE_TAIL[tail];
    const tt = tuft(...T.tuft);
    body = {
      lines: [legs[0], legs[1], T.d, sideBody, legs[2], legs[3], paws, tt],
      fine: [toes, 'M110 120q16 -6 32 0M140 150q12 -4 22 1', ...(raised ? [raisedPad] : [])],
      washes: [
        fur(Z(legs[0]) + Z(legs[1]), 0.62),
        fur(sideBodyWash + Z(T.d), 0.55),
        fur(Z(legs[2]) + Z(legs[3]) + paws, 0.5),
        { c: PAL.terracotta, o: 0.75, d: tt },
        ...(raised ? [{ c: PAL.rose, o: 0.75, d: raisedPad }] : []),
      ],
    };
    if (raised && thorn) {
      body.lines.push(THORN);
      body.washes.push({ c: PAL.ink, o: 0.6, d: THORN });
    }
  }
  return merge(body, head);
}

export const LION_T = 'scale(0.55) translate(-197 -255)';

/**
 * The Lion, feet at y = 0, at the size the pictures use (his mane about 95 across). For 'lie' and
 * 'sit' his face is centred at x = 0; for 'stand', 'walk' and 'paw' his body runs from about x = -86
 * to x = 87 and his face is at x = 43 (facing right: flip with scale(-1 1)).
 *   pose: 'lie' | 'sit' | 'stand' | 'walk' | 'paw' (standing on three legs, his near front paw held up)
 *   mood, look: as for lionHead; tail: 'down' | 'up' (side poses); reach: (lying) his right front paw
 *   stretched out to the right; thorn: (paw) a long thorn in the raised paw; headDrop, tilt: lower or
 *   tip his head (lion units, degrees).
 */
export function lion(opts = {}) {
  return place(lionBig(opts), LION_T);
}
/** Where a point given in lion units lands on the Lion placed with lion(). */
export const lionPoint = (x, y) => [f((x - 197) * 0.55), f((y - 255) * 0.55)];

// =============================================================================================
// PEOPLE (feet at y = 0, facing us): Androcles and the soldier
// =============================================================================================
const R = 15; // face radius
const faceShape = oval(0, 0, R, R * 1.03);

/** Eyes and mouth, centre of the face at 0,0. mood: happy, plain, wow, sad, sleep, worried, content. look: pupils' dx. */
function faceMarks(mood, look = 0) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const eyes = (r = 2, dy = 0) => {
    fills.push(dot(-5.5 + look, -1 + dy, r), dot(5.5 + look, -1 + dy, r));
    glints.push(dot(-6.1 + look, -1.7 + dy, 0.6), dot(4.9 + look, -1.7 + dy, 0.6));
  };
  if (mood === 'sleep') fine.push('M-9 -1q3.5 3.5 7 0M2 -1q3.5 3.5 7 0', 'M-3 7q3 2 6 0');
  else if (mood === 'content') fine.push('M-9 0q3.5 -4 7 0M2 0q3.5 -4 7 0', 'M-6 6q6 6 12 0');
  else if (mood === 'wow') {
    eyes(2.4);
    fine.push('M-9 -8q3 -3 7 -1M2 -9q4 -2 7 1');
    fills.push(oval(0, 8, 2.6, 3.2));
  } else if (mood === 'sad') {
    eyes(2, 0.5);
    fine.push('M-9 -6L-3 -8M3 -8L9 -6', 'M-4 9q4 -3 8 0');
  } else if (mood === 'worried') {
    eyes(2);
    fine.push('M-9 -6q3 -3 6 -2M3 -8q3 -1 6 2', 'M-4 8q2 -2 4 0q2 2 4 0');
  } else if (mood === 'plain') {
    eyes();
    fine.push('M-4 7.5q4 1 8 0');
  } else {
    eyes();
    fine.push('M-5 6q5 5 10 0');
  }
  washes.push({ c: PAL.rose, o: 0.6, d: dot(-10, 5, 2.8) + dot(10, 5, 2.8) });
  return { fine, fills, glints, washes };
}

// Androcles' dark curly hair: a crown of round curls over the top of his head.
const curls = (() => {
  const r = rng(21);
  const n = 10;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = ((188 + (i / n) * 164) * Math.PI) / 180;
    const rr = R + 3 + r() * 1.5;
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr - 1;
    if (i === 0) d += `M${f1(x)} ${f1(y)}`;
    else {
      const am = ((188 + ((i - 0.5) / n) * 164) * Math.PI) / 180;
      d += `Q${f1(Math.cos(am) * (rr + 7))} ${f1(Math.sin(am) * (rr + 7) - 1)} ${f1(x)} ${f1(y)}`;
    }
  }
  // the hairline over the forehead, in little curls
  return `${d}Q12 -6 9 -9Q6 -5 3 -10Q0 -5 -3 -10Q-6 -5 -9 -9Q-12 -6 -15.5 -5.3Z`;
})();
const curlMarks = 'M-10 -16q3 -2 4 1M-1 -20q3 -2 4 1M8 -17q3 -1 3 2M-15 -10q2 -3 4 -1';

// the soldier's helmet with a red crest
const helmet = 'M-17 -2C-18 -16 -10 -22 0 -22C10 -22 18 -16 17 -2L14 -2L13 -8C8 -12 -8 -12 -13 -8L-14 -2Z';
const crest = 'M-17 -16C-20 -42 20 -42 17 -16C10 -26 -10 -26 -17 -16Z';
const crestMarks = 'M-12 -24l-2 -7M-6 -27l-1 -7M0 -27l0 -8M6 -27l1 -7M12 -24l2 -7';
const cheeks = 'M-16 -3L-16 9L-11 7L-12 -3M16 -3L16 9L11 7L12 -3';

function head({ who, mood, look }) {
  const m = faceMarks(mood, look);
  const isA = who === 'androcles';
  return {
    lines: [faceShape, ...(isA ? [curls] : [helmet, crest, cheeks])],
    fine: [...m.fine, ...(isA ? [curlMarks] : [crestMarks, 'M-13 -8C-8 -12 8 -12 13 -8']), 'M0.4 1.6c1.6 1.2 1.6 2.6 -0.6 2.9'],
    washes: [
      { c: PAL.rose, o: 0.3, d: faceShape },
      ...m.washes,
      ...(isA ? [{ c: PAL.ink, o: 0.62, d: curls }] : [{ c: PAL.grey, o: 0.8, d: helmet }, { c: PAL.grey, o: 0.8, d: cheeks + 'Z' }, { c: PAL.slate, o: 0.35, d: helmet }, { c: PAL.red, o: 0.8, d: crest }]),
    ],
    whites: [],
    fills: m.fills,
    glints: m.glints,
  };
}

export const HEAD = [0, -108];
export const SHOULDER = [11, -88];
/** Arm centrelines from his left shoulder (-11, -88) to the hand; mirror with right(). */
export const ARMS = {
  down: [[-11, -88, 8], [-17, -72, 7], [-19, -56, 7]],
  swing: [[-11, -88, 8], [-21, -74, 7], [-30, -64, 7]],
  fwd: [[-11, -88, 8], [-6, -73, 7], [6, -66, 7]],
  wall: [[-11, -88, 8], [-26, -92, 7], [-40, -100, 7]],
  out: [[-11, -88, 8], [-26, -80, 7], [-40, -76, 7]],
  up: [[-11, -88, 8], [-22, -100, 7], [-28, -116, 7]],
  knee: [[-11, -88, 8], [-18, -72, 7], [-14, -58, 7]],
};
export const right = (pts) => pts.map(([x, y, w]) => [-x, y, w]);
export const handOf = (arm) => arm[arm.length - 1].slice(0, 2);

const tunicShape = 'M-11 -93C-18 -78 -22 -60 -24 -40C-8 -36 8 -36 24 -40C22 -60 18 -78 11 -93C6 -90 -6 -90 -11 -93Z';
const tunicHem = 'M-23 -42l4 3M-14 -39l3 3M-4 -38l2 3M7 -38l2 3M17 -39l3 3';
const belt = 'M-19 -66C-6 -63 6 -63 19 -66L19.5 -61C6 -58 -6 -58 -19.5 -61Z';
const LEGS = {
  stand: [[[-8, -44, 10], [-9, -22, 9], [-9, -5, 8]], [[8, -44, 10], [9, -22, 9], [9, -5, 8]]],
  walk: [[[-7, -44, 10], [-12, -22, 9], [-17, -5, 8]], [[7, -44, 10], [12, -22, 9], [17, -5, 8]]],
  run: [[[-7, -44, 10], [-20, -28, 9], [-34, -20, 8]], [[7, -44, 10], [20, -28, 9], [20, -5, 8]]],
  sit: [[[-8, -36, 10], [-11, -28, 10], [-11, -5, 8]], [[8, -36, 10], [11, -28, 10], [11, -5, 8]]],
  // curled up (for sleeping on his side): both knees drawn up to his left (+x)
  curl: [[[-6, -44, 10], [16, -38, 9], [6, -16, 8]], [[6, -44, 10], [28, -32, 9], [18, -10, 8]]],
};
const foot = ([x, y], dir = 1) => oval(x + 2 * dir, y + 1.5, 6.5, 3.4);
const straps = ([x, y]) => `M${f1(x - 4)} ${f1(y - 2)}l8 -5M${f1(x - 4)} ${f1(y - 8)}l8 -4`;

/**
 * A person, feet at y = 0, about 130 tall. who: 'androcles' | 'soldier'. mood: faces above. look:
 * the pupils' dx. tilt: head turn (deg). arms: [left, right] arm centrelines. legs: 'stand' | 'walk' |
 * 'run' | 'sit' | 'curl' | 'kneel' (kneeling, his right knee forward to the right, his left knee on the ground).
 */
export function person({ who = 'androcles', mood = 'happy', look = 0, tilt = 0, arms = [ARMS.down, right(ARMS.down)], legs = 'stand' } = {}) {
  const tunicC = who === 'androcles' ? PAL.terracotta : PAL.red;
  const kneel = legs === 'kneel';
  const drop = kneel ? 14 : legs === 'sit' ? 8 : 0; // the body sits lower when he kneels or sits
  const up = `translate(0 ${drop})`;
  let legPts;
  if (kneel) {
    legPts = [
      [[-7, -30, 10], [-6, -7, 9], [-26, -5, 8]],
      [[7, -30, 10], [24, -34, 9], [25, -5, 8]],
    ];
  } else legPts = LEGS[legs];
  const legPaths = legPts.map(limb);
  const ends = legPts.map((l) => l[l.length - 1]);
  const feet = ends.map((e, i) => (kneel && i === 0 ? oval(e[0] - 4, e[1] + 1.5, 6, 3.2) : foot(e, i ? 1 : -1))).join('');
  const armPaths = arms.map(limb);
  const hands = arms.map((a) => dot(...handOf(a), 4.6)).join('');
  const sleeves = arms.map((a) => limb([a[0], [a[0][0] + (a[1][0] - a[0][0]) * 0.45, a[0][1] + (a[1][1] - a[0][1]) * 0.45, 9.5]]) + 'Z').join('');
  const legsPart = {
    lines: legPaths,
    fine: [ends.map(straps).join(''), feet],
    washes: [
      { c: PAL.rose, o: 0.3, d: legPaths.map(Z).join('') },
      { c: who === 'androcles' ? PAL.ochre : PAL.terracotta, o: 0.8, d: feet },
    ],
  };
  const torso = place(
    {
      lines: [...armPaths, tunicShape],
      fine: [
        tunicHem,
        hands,
        'M-6 -90q6 4 12 0',
        'M-4 -76l3 4M-12 -50l3 3M10 -52l3 -3',
        ...(who === 'soldier' ? ['M-19 -61l-2 16M-12 -60l-1 16M-5 -59l0 16M3 -59l0 16M10 -60l1 16M17 -61l2 16'] : []),
      ],
      washes: [
        { c: tunicC, o: 0.78, d: tunicShape + sleeves },
        { c: PAL.rose, o: 0.35, d: armPaths.map(Z).join('') },
        { c: PAL.rose, o: 0.5, d: hands },
        { c: who === 'androcles' ? PAL.ochre : PAL.terracotta, o: 0.8, d: belt },
      ],
    },
    up,
  );
  const h = place(head({ who, mood, look }), `translate(${HEAD[0]} ${HEAD[1] + drop}) rotate(${tilt})`);
  return merge(legsPart, torso, h);
}

/** Androcles, as person() with who 'androcles'. */
export const androcles = (o = {}) => person({ ...o, who: 'androcles' });
/** Where a hand ends up for an arm centreline, when the body sits lower (kneel 14, sit 8). */
export const handAt = (arm, legs = 'stand') => {
  const [x, y] = handOf(arm);
  return [x, y + (legs === 'kneel' ? 14 : legs === 'sit' ? 8 : 0)];
};

// =============================================================================================
// THINGS
// =============================================================================================
/** The soldier's spear, held at (0, 0), upright. */
export function spear(len = 150) {
  const shaft = `M0 ${f(len * 0.35)}L0 ${f(-len * 0.6)}`;
  const tip = `M-4 ${f(-len * 0.6)}L0 ${f(-len * 0.6 - 16)}L4 ${f(-len * 0.6)}Z`;
  return {
    lines: [shaft, tip],
    washes: [{ c: PAL.terracotta, o: 0.6, d: `M-1.8 ${f(len * 0.35)}L-1.8 ${f(-len * 0.6)}L1.8 ${f(-len * 0.6)}L1.8 ${f(len * 0.35)}Z` }, { c: PAL.grey, o: 0.9, d: tip }],
  };
}

/** A grey boulder (bottom centre at 0,0). */
export function rock(w = 60, h = 30) {
  const a = w / 2;
  const d = `M${-a} 0C${f(-a - 4)} ${f(-h * 0.6)} ${f(-a * 0.5)} ${-h} ${f(-a * 0.05)} ${f(-h * 0.95)}C${f(a * 0.4)} ${f(-h * 1.05)} ${f(a + 3)} ${f(-h * 0.7)} ${a} 0`;
  return {
    lines: [d],
    fine: [`M${f(a * 0.3)} ${f(-h * 0.5)}l${f(a * 0.25)} ${f(h * 0.25)}`],
    washes: [{ c: PAL.grey, o: 0.7, d: Z(d) }],
  };
}

/**
 * Little people in the crowd (a head and shoulders each, in many colours) along an ellipse arc
 * (centre cx, cy, radii rx, ry), from angle a0 to a1 (deg); skip(x, y) leaves gaps.
 */
export function crowdRow(cx, cy, rx, ry, a0, a1, n, r = 3.2, seed = 1, skip = () => false) {
  const rand = rng(seed);
  const cols = [PAL.rose, PAL.ochre, PAL.sky, PAL.green, PAL.terracotta, PAL.grey];
  const byCol = cols.map(() => '');
  let ink = '';
  let heads = '';
  for (let i = 0; i < n; i++) {
    const a = ((a0 + ((a1 - a0) * (i + 0.5)) / n) * Math.PI) / 180;
    const x = cx + Math.cos(a) * rx + (rand() - 0.5) * 2;
    const y = cy + Math.sin(a) * ry + (rand() - 0.5) * 2;
    const k = Math.floor(rand() * cols.length);
    if (skip(x, y)) continue;
    const head = dot(x, y, r);
    const shoulders = `M${f1(x - r * 1.7)} ${f1(y + r * 2.6)}Q${f1(x - r * 1.6)} ${f1(y + r * 0.8)} ${f1(x)} ${f1(y + r * 0.9)}Q${f1(x + r * 1.6)} ${f1(y + r * 0.8)} ${f1(x + r * 1.7)} ${f1(y + r * 2.6)}`;
    ink += head + shoulders;
    byCol[k] += `${shoulders}Z`;
    heads += head;
  }
  return {
    fine: [ink],
    washes: [{ c: PAL.rose, o: 0.45, d: heads }, ...cols.map((c, i) => ({ c, o: 0.9, d: byCol[i] })).filter((w) => w.d)],
  };
}
