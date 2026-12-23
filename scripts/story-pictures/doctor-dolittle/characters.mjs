import { PAL, rng, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Doctor Dolittle and the Animals: the round, kind Doctor, Polynesia the grey parrot, Jip the dog,
// Dab-Dab the duck, Gub-Gub the little pig, the old plough horse, the swallow, the monkeys and the
// shy pushmi-pullyu, shared by the ten pictures. Each is drawn once here and placed in each picture
// with a transform (place); flip with scale(-1 1). The build only draws files named <n>.mjs, so this
// file is not a picture. The Doctor stands facing us with his feet at y = 0; the animals face right
// with their feet at y = 0.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;
const wash = (pairs, d) => pairs.map(([c, o]) => ({ c, o, d }));

/** Two little eyes and a mouth for a face seen from the front (eyes at ±ex, ey; mouth at my). */
function face({ mood = 'happy', ex, ey, my, r = 2, w = 5, look = [0, 0] }) {
  const out = { fine: [], fills: [], glints: [], washes: [] };
  const [lx, ly] = look;
  if (mood === 'shut' || mood === 'sleep') {
    out.fine.push(`M${-ex - 3} ${ey}q3 ${mood === 'sleep' ? 2.4 : -3.4} 6 0M${ex - 3} ${ey}q3 ${mood === 'sleep' ? 2.4 : -3.4} 6 0`);
  } else {
    out.fills.push(dot(-ex + lx, ey + ly, r), dot(ex + lx, ey + ly, r));
    out.glints.push(dot(-ex + lx - 0.5, ey + ly - 0.7, r * 0.32), dot(ex + lx - 0.5, ey + ly - 0.7, r * 0.32));
  }
  if (mood === 'wow' || mood === 'talk') {
    const m = oval(0, my + 1.5, mood === 'wow' ? 2.6 : 3.4, mood === 'wow' ? 3.2 : 2.4);
    out.fine.push(m);
    out.washes.push({ c: PAL.red, o: 0.7, d: m });
  } else if (mood === 'sad') {
    out.fine.push(`M${-w * 0.7} ${my + 2}q${w * 0.7} -3.5 ${w * 1.4} 0`);
  } else if (mood !== 'sleep') {
    out.fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return out;
}

// =============================================================================================
// THE DOCTOR (feet at 0,0, facing us), about 186 tall with his hat: a round tummy in a slate-blue
// coat, an ochre waistcoat with buttons, a red bow tie, a round pink face with a big nose and grey
// side whiskers, and a tall black top hat. Head centre at D_HEAD; shoulders at (±27, -96).
// =============================================================================================
export const D_HEAD = [0, -122];
const COAT = [[PAL.slate, 0.62], [PAL.sky, 0.25]];
const dBody = 'M-22 -100C-40 -92 -48 -70 -46 -52C-44 -36 -36 -28 -26 -26L26 -26C36 -28 44 -36 46 -52C48 -70 40 -92 22 -100C10 -104 -10 -104 -22 -100Z';
const dVest = 'M-12 -100C-20 -82 -22 -56 -14 -32C-6 -29 6 -29 14 -32C22 -56 20 -82 12 -100L0 -84Z';
const dCollar = 'M-12 -102L0 -88L12 -102C6 -105 -6 -105 -12 -102Z';
const dTie = 'M0 -96L-10 -101L-10 -90ZM0 -96L10 -101L10 -90Z';
const dButtons = [dot(0, -72, 1.8), dot(0, -60, 1.8), dot(0, -48, 1.8)];
const dWatch = 'M2 -64C8 -62 12 -58 14 -54';
const dHead = oval(0, 0, 22, 21);
const dNose = 'M-5 5C-7.5 1 -6 -5 0 -5C6 -5 7.5 1 5 5C3 8 -3 8 -5 5Z';
const dWhiskers = 'M-21 -4C-27 0 -27 8 -22 13C-20 8 -19 4 -20 -2ZM21 -4C27 0 27 8 22 13C20 8 19 4 20 -2Z';
const dEars = 'M-21 -6C-26 -8 -27 0 -22 2M21 -6C26 -8 27 0 22 2';
// the top hat sits on his head (brim at y = -15 in head coordinates)
const hBrim = 'M-30 -15C-20 -22 20 -22 30 -15C22 -10 -22 -10 -30 -15Z';
const hCrown = 'M-17 -18C-18 -36 -19 -50 -20 -62C-8 -66 8 -66 20 -62C19 -50 18 -36 17 -18';
const hCrownFill = `${hCrown}C8 -15 -8 -15 -17 -18Z`;
const hBand = 'M-17.5 -26C-6 -29 6 -29 17.5 -26L17.2 -20C6 -23 -6 -23 -17.2 -20Z';
const hTop = 'M-20 -62C-8 -58 8 -58 20 -62';

function doctorHead({ mood = 'happy', look = [0, 0], hat = true } = {}) {
  const m = face({ mood, ex: 10.5, ey: -5, my: 12, r: 2.9, w: 6, look });
  const parts = [
    {
      lines: [dHead, dNose],
      fine: [dEars, ...m.fine, 'M-15 -11q4 -3 8 -1M7 -12q4 -2 8 1'],
      washes: [
        { c: PAL.rose, o: 0.35, d: dHead },
        { c: PAL.rose, o: 0.75, d: dNose },
        { c: PAL.rose, o: 0.7, d: dot(-14, 6, 3.4) + dot(14, 6, 3.4) },
        { c: PAL.grey, o: 0.85, d: dWhiskers },
        ...m.washes,
      ],
      fills: m.fills,
      glints: [...m.glints, dot(-2.4, -1.5, 1)],
    },
    { fine: [dWhiskers] },
  ];
  if (hat) {
    parts.push({
      lines: [hBrim, hCrown, hTop].map((d) => transformPath(d, 'translate(0 -3)')),
      washes: [
        { c: PAL.ink, o: 0.6, d: transformPath(hCrownFill + hBrim, 'translate(0 -3)') },
        { c: PAL.slate, o: 0.5, d: transformPath(hCrownFill + hBrim, 'translate(0 -3)') },
        { c: PAL.red, o: 0.85, d: transformPath(hBand, 'translate(0 -3)') },
      ],
      fine: [transformPath(hBand, 'translate(0 -3)')],
    });
  }
  return merge(...parts);
}

/** A sleeve along pts with a round pink hand at the end (radius r). */
function sleeve(pts, r = 5.5) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.8) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [...wash(COAT, Z(d)), { c: PAL.rose, o: 0.6, d: h }] };
}

export const D_ARMS = {
  down: [
    [[-27, -94, 13], [-44, -76, 12], [-52, -56, 11]],
    [[27, -94, 13], [44, -76, 12], [52, -56, 11]],
  ],
  // waving hello with his left hand (on our right)
  wave: [
    [[-27, -94, 13], [-40, -74, 12], [-44, -52, 11]],
    [[27, -94, 13], [46, -104, 12], [56, -126, 11]],
  ],
  // both hands up in surprise
  up: [
    [[-27, -94, 13], [-46, -104, 12], [-56, -126, 11]],
    [[27, -94, 13], [46, -104, 12], [56, -126, 11]],
  ],
  // reaching forward to our right (fitting spectacles, giving a spoonful)
  reach: [
    [[-27, -94, 13], [-40, -74, 12], [-44, -52, 11]],
    [[27, -94, 13], [48, -88, 12], [68, -96, 11]],
  ],
  // both hands forward to our right, a little apart
  offer: [
    [[-27, -94, 13], [-6, -78, 12], [16, -82, 11]],
    [[27, -94, 13], [48, -84, 12], [68, -90, 11]],
  ],
  // resting on his tummy (sitting in his armchair)
  rest: [
    [[-27, -94, 13], [-40, -72, 12], [-14, -58, 11]],
    [[27, -94, 13], [40, -72, 12], [14, -58, 11]],
  ],
};
export const D_LEGS = {
  stand: [
    [[-14, -30, 13], [-15, -14, 12], [-15, -4, 11]],
    [[14, -30, 13], [15, -14, 12], [15, -4, 11]],
  ],
  walk: [
    [[-14, -30, 13], [-19, -14, 12], [-22, -4, 11]],
    [[14, -30, 13], [17, -16, 12], [20, -4, 11]],
  ],
  // sitting (front view): knees come forward, feet down at y = 0 and a bit apart
  sit: [
    [[-14, -30, 14], [-20, -24, 13], [-22, -12, 12], [-22, -4, 11]],
    [[14, -30, 14], [20, -24, 13], [22, -12, 12], [22, -4, 11]],
  ],
};

/** The Doctor. arms / legs: poses from D_ARMS / D_LEGS; tilt turns his head; hat: his top hat on. */
export function doctor({ mood = 'happy', look = [0, 0], arms = D_ARMS.down, legs = D_LEGS.stand, tilt = 0, hat = true } = {}) {
  const parts = legs.map((pts, i) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const shoe = oval(x + (i ? 4 : -4), y + 1, 11, 5.5);
    return { lines: [d, shoe], washes: [...wash([[PAL.slate, 0.75], [PAL.ink, 0.2]], Z(d)), { c: PAL.ink, o: 0.75, d: shoe }] };
  });
  parts.push({
    lines: [dBody, dVest],
    fine: [dCollar, dTie, dWatch, 'M-24 -40q-8 -10 -8 -24M24 -40q8 -10 8 -24'],
    washes: [...wash(COAT, dBody), { c: PAL.ochre, o: 0.85, d: dVest }, { c: PAL.red, o: 0.9, d: dTie }],
    whites: [dCollar],
    fills: dButtons,
  });
  parts.push(...arms.map((a) => sleeve(a)));
  parts.push(place(doctorHead({ mood, look, hat }), `translate(${D_HEAD[0]} ${D_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

/** Where the Doctor's hand i (0: on our left, 1: on our right) is, in his coordinates. */
export const doctorHand = (arms, i) => arms[i][arms[i].length - 1].slice(0, 2);

/** The Doctor's little black bag (bottom middle at 0,0), about 34 wide. */
export function bag() {
  const b = 'M-17 0L-15 -20C-8 -24 8 -24 15 -20L17 0Z';
  const handle = 'M-7 -22C-7 -30 7 -30 7 -22';
  return { lines: [b, handle], fine: ['M-15 -14L15 -14', dot(0, -14, 1.8)], washes: [{ c: PAL.ink, o: 0.65, d: b }, { c: PAL.terracotta, o: 0.3, d: b }] };
}

/** A spoon (bowl at 0,0, handle going back to the left). */
export function spoon() {
  const bowl = oval(0, 0, 6, 3.6);
  return { lines: ['M-5 0L-30 4', bowl], washes: [{ c: PAL.grey, o: 0.8, d: bowl }, { c: PAL.ochre, o: 0.6, d: oval(0.5, -0.5, 3.8, 2) }] };
}

// =============================================================================================
// POLYNESIA, the clever grey parrot (perched, facing right, feet at 0,0), about 50 tall: grey
// feathers, a darker wing, a bright red tail, a hooked dark beak and a white ring round her eye.
// talk: beak open.
// =============================================================================================
const pHead = 'M-2 -40C-2 -50 6 -56 14 -54C20 -53 24 -48 24 -42';
const pBody = 'M24 -42C24 -36 21 -32 19 -28C24 -18 20 -6 12 -2C6 1 -2 0 -6 -6C-12 -14 -10 -28 -4 -36C-3 -38 -2 -39 -2 -40';
const pBodyFill = `${pHead.slice(0)}${pBody.slice(pBody.indexOf('C'))}Z`;
const pWing = 'M-4 -32C-10 -22 -10 -8 -2 0C4 -6 8 -16 6 -26C4 -32 0 -34 -4 -32Z';
const pWingMarks = 'M-4 -20l5 2M-4 -12l5 2M-2 -5l4 1';
const pTail = 'M-4 -4L-18 16L-12 15L-10 20L-2 2Z';
const pFeet = 'M2 -1L1 3M-2 3L1 3L5 4M8 -2L8 3M4 3L8 3L12 4';
const pEyeRing = oval(13, -45, 5, 5);

export function parrot({ talk = false } = {}) {
  const beak = talk
    ? ['M22 -51C29 -53 35 -49 34 -42C33.5 -39 32 -37 30 -36C29 -39 27 -42 22.5 -43', 'M23 -40C28 -38 30 -35 28 -31C25.5 -31 23.5 -33 22 -36']
    : ['M22 -51C29 -53 35 -48 34 -40C33.5 -36 32 -33 29.5 -32C29.5 -35 27 -39 22.5 -41', 'M23 -41C26.5 -40 27.5 -37.5 26 -35.5C24.5 -35.5 23 -37 22 -38'];
  return {
    lines: [pHead, pBody, pWing, pTail, beak[0]],
    fine: [pWingMarks, pFeet, beak[1], pEyeRing, 'M8 -32l3 2M12 -22l3 2M6 -14l3 2'],
    washes: [
      { c: PAL.grey, o: 0.95, d: pBodyFill },
      { c: PAL.slate, o: 0.35, d: pBodyFill },
      { c: PAL.slate, o: 0.6, d: pWing },
      { c: PAL.red, o: 0.95, d: pTail },
      { c: PAL.ink, o: 0.85, d: `${beak[0]}Z${beak[1]}Z` },
    ],
    whites: [pEyeRing],
    fills: [dot(14, -45, 2.1)],
    glints: [dot(14.6, -45.8, 0.7)],
  };
}

// =============================================================================================
// JIP the dog (sitting, facing right, feet at 0,0), about 66 tall: a cream dog with a sandy back,
// a big brown ear, a brown patch on his eye, a red collar and a waggy tail. wiggle: his ear up.
// =============================================================================================
const jBack = 'M8 -44C-6 -40 -20 -26 -22 -10C-22 -4 -18 0 -12 0L22 0';
const jChest = 'M28 -38C24 -26 22 -12 22 0';
const jHaunch = 'M-18 -12C-16 -26 0 -28 2 -14C3 -6 0 -2 -4 0';
const jLegs = 'M12 -20L12 -1M20 -24L20 -1';
const jPaws = 'M7 0C7 -4 13 -4 14 0M16 0C16 -4 22 -4 24 0';
const jHead = 'M6 -52C4 -64 14 -72 24 -70C30 -69 33 -64 36 -60C42 -60 46 -56 45 -51C44 -46 38 -44 32 -44C26 -40 14 -40 8 -46C6 -48 6 -50 6 -52Z';
const jEarDown = 'M12 -66C6 -66 2 -60 2 -52C2 -46 4 -42 8 -42C12 -46 14 -56 12 -66Z';
const jEarUp = 'M12 -66C8 -72 6 -80 8 -86C12 -90 20 -86 21 -78C21 -73 19 -69 17 -66Z';
const jTail = 'M-20 -8C-28 -12 -32 -20 -32 -30C-28 -26 -24 -20 -18 -16';

export function dog({ wiggle = false, mood = 'happy', look = [0.8, 0] } = {}) {
  const ear = wiggle ? jEarUp : jEarDown;
  // when one ear wiggles up, the far ear still hangs down behind his head
  const farEar = 'M6 -62C0 -60 -2 -52 0 -46C4 -46 6 -52 8 -58Z';
  const eye = [24 + look[0], -58 + look[1]];
  const fine = [jPaws, 'M38 -50q-4 5 -9 4', 'M-6 -30l5 2M-10 -20l5 2'];
  const fills = [oval(45, -55, 2.8, 2.2)];
  const glints = [];
  if (mood === 'shut') fine.push('M20 -58q4 -3 8 0');
  else {
    fills.push(dot(eye[0], eye[1], 2.2));
    glints.push(dot(eye[0] - 0.5, eye[1] - 0.8, 0.7));
  }
  const collar = 'M8 -46C14 -42 24 -40 30 -42L30 -37C24 -35 14 -37 8 -41Z';
  return {
    lines: [jTail, jBack, jChest, jHaunch, jLegs, jHead, ear],
    fine: wiggle ? [...fine, farEar, 'M2 -84l-6 -2M4 -92l-5 -6M14 -96l0 -7'] : fine,
    washes: [
      ...(wiggle ? [{ c: PAL.terracotta, o: 0.85, d: farEar }] : []),
      { c: PAL.ochre, o: 0.32, d: `${jBack}L28 -38Z${jHead}${jTail}Z` },
      { c: PAL.ochre, o: 0.4, d: 'M8 -44C-6 -40 -18 -28 -20 -14C-10 -24 2 -30 10 -40Z' },
      { c: PAL.terracotta, o: 0.85, d: ear },
      { c: PAL.terracotta, o: 0.55, d: oval(24, -58, 6, 5) },
      { c: PAL.red, o: 0.85, d: collar },
    ],
    fills,
    glints,
  };
}

// =============================================================================================
// DAB-DAB the duck (standing, facing right, feet at 0,0), about 64 tall: white, with a round head,
// an orange beak and feet, and a little sky-blue apron because she keeps house.
// =============================================================================================
const kBody = 'M12 -40C16 -30 22 -24 24 -16C26 -4 16 2 4 2C-10 2 -22 -6 -26 -18C-30 -14 -34 -12 -38 -14C-34 -20 -30 -26 -24 -30C-18 -36 -8 -38 4 -36';
const kNeck = 'M4 -36C2 -42 0 -50 2 -56';
const kHead = 'M2 -56C0 -66 8 -72 16 -70C22 -68 24 -62 22 -56C20 -50 16 -46 12 -40';
const kBeak = 'M21 -61C28 -63 34 -60 35 -56C30 -54 26 -54 21 -55Z';
const kWing = 'M-14 -26C-6 -30 6 -28 10 -20C4 -14 -8 -14 -14 -26Z';
const kApron = 'M4 -30C14 -30 22 -22 22 -12C16 -6 8 -4 2 -6C0 -14 0 -22 4 -30Z';
const kFeet = 'M-2 2L-2 6M-8 7L-2 6L4 8M8 1L8 6M3 7L8 6L14 8';

export function duck({ mood = 'happy' } = {}) {
  const fill = `${kBody}${kNeck.slice(kNeck.indexOf('C'))}${kHead.slice(kHead.indexOf('C'))}Z`;
  const fine = [kWing, kFeet, 'M-6 -24l6 2M-4 -20l6 1', 'M23 -58L33 -57'];
  const fills = [];
  const glints = [];
  if (mood === 'cross') {
    fills.push(dot(14, -61, 2));
    fine.push('M9 -66L18 -64');
  } else {
    fills.push(dot(14, -61, 2));
    glints.push(dot(13.5, -61.8, 0.7));
  }
  return {
    lines: [kBody, kNeck, kHead, kBeak, kApron],
    fine,
    washes: [
      { c: PAL.grey, o: 0.28, d: fill },
      { c: PAL.sky, o: 0.15, d: fill },
      { c: PAL.ochre, o: 0.95, d: kBeak },
      { c: PAL.terracotta, o: 0.45, d: kBeak },
      { c: PAL.sky, o: 0.75, d: kApron },
      { c: PAL.ochre, o: 0.9, d: 'M-8 7L-2 6L4 8L-2 4ZM3 7L8 6L14 8L8 4Z' },
    ],
    fills,
    glints,
  };
}

/** A broom (bristles at 0,0, the handle going up to the right). */
export function broom() {
  const brush = 'M-14 0C-12 -8 -6 -14 0 -14C6 -14 10 -8 12 0Z';
  return {
    lines: ['M0 -14L22 -80', brush],
    fine: ['M-8 0L-4 -10M-2 0L0 -12M4 0L4 -12M9 0L6 -10', 'M-6 -10C-2 -12 4 -12 6 -10'],
    washes: [{ c: PAL.ochre, o: 0.9, d: brush }, { c: PAL.terracotta, o: 0.7, d: 'M-1.5 -14L20.5 -80L23.5 -80L1.5 -14Z' }],
  };
}

// =============================================================================================
// GUB-GUB the little pig (standing, facing right, feet at 0,0), about 46 tall: round and pink,
// with a big snout, floppy ears and a curly tail.
// =============================================================================================
const gBody = 'M-26 -22C-26 -36 -12 -42 4 -42C16 -42 24 -38 28 -32C32 -26 32 -14 26 -8C18 -4 -14 -4 -20 -8C-24 -12 -26 -16 -26 -22Z';
const gHead = 'M14 -40C18 -52 32 -54 40 -46C46 -40 46 -28 38 -22C32 -18 22 -20 18 -26';
const gSnout = 'M42 -40C48 -40 50 -34 48 -30C46 -27 42 -28 40 -30';
const gEar = 'M22 -50C20 -58 24 -62 28 -62C30 -56 30 -52 28 -48Z';
const gLegs = ['M-16 -7L-16 0', 'M-6 -6L-6 0', 'M12 -6L12 0', 'M20 -7L20 0'];
const gTail = 'M-26 -24c-6 -2 -8 -8 -4 -10c4 -2 4 4 0 4';

export function pig({ mood = 'happy' } = {}) {
  const fill = `${gBody}${gHead}Z`;
  const fine = [gSnout, gTail, 'M45 -35l0 1M47 -34l0 1'];
  const fills = [dot(45, -35, 1), dot(47.4, -33.6, 1)];
  const glints = [];
  if (mood === 'shut' || mood === 'munch') fine.push('M30 -42q3 -3 6 0');
  else {
    fills.push(dot(33, -42, 2));
    glints.push(dot(32.5, -42.8, 0.7));
  }
  if (mood === 'munch') fine.push('M36 -27q4 2 8 -1');
  else fine.push('M36 -28q4 3 8 0');
  return {
    lines: [gBody, gHead, gEar, ...gLegs],
    fine,
    washes: [
      { c: PAL.rose, o: 0.8, d: fill },
      { c: PAL.rose, o: 0.9, d: `${gSnout}Z${gEar}` },
      { c: PAL.red, o: 0.3, d: dot(30, -32, 3) },
    ],
    fills,
    glints,
  };
}

/** A red apple (centre 0,0) with a little leaf. */
export function apple(r = 7) {
  const d = `M0 ${-r * 0.7}C${r * 0.6} ${-r * 1.2} ${r * 1.2} ${-r * 0.6} ${r} ${r * 0.2}C${r * 0.8} ${r} ${r * 0.2} ${r * 1.1} 0 ${r * 0.9}C${-r * 0.2} ${r * 1.1} ${-r * 0.8} ${r} ${-r} ${r * 0.2}C${-r * 1.2} ${-r * 0.6} ${-r * 0.6} ${-r * 1.2} 0 ${-r * 0.7}Z`;
  const leaf = `M0 ${-r * 0.7}C${r * 0.3} ${-r * 1.3} ${r * 0.8} ${-r * 1.4} ${r} ${-r * 1.2}C${r * 0.6} ${-r * 0.9} ${r * 0.3} ${-r * 0.8} 0 ${-r * 0.7}Z`;
  return { lines: [d], fine: [leaf], washes: [{ c: PAL.red, o: 0.85, d }, { c: PAL.green, o: 0.9, d: leaf }] };
}

// =============================================================================================
// THE OLD PLOUGH HORSE (standing, facing right, feet at 0,0), about 170 tall: a big chestnut horse
// with a dark mane, a pale blaze and, once the Doctor has made them, round green spectacles.
// =============================================================================================
const HCOL = [[PAL.terracotta, 0.6], [PAL.ochre, 0.45]];
const xBody = 'M-60 -112C-40 -122 20 -122 40 -112C52 -106 56 -92 52 -80C48 -68 38 -64 26 -64L-50 -64C-66 -66 -74 -80 -72 -94C-70 -104 -66 -108 -60 -112Z';
const xNeck = 'M30 -116C38 -134 48 -150 60 -160L80 -146C70 -132 62 -114 52 -96';
const xHead = 'M58 -162C66 -172 80 -172 88 -164C98 -152 108 -138 112 -128C114 -120 108 -114 100 -116C92 -118 84 -126 78 -132C72 -140 66 -146 60 -150';
const xEar = 'M66 -168L64 -184L76 -170';
const xMane = 'M56 -164C48 -154 40 -140 34 -124C30 -118 28 -116 26 -116C34 -132 42 -148 52 -162Z';
const xTail = 'M-70 -100C-82 -96 -88 -80 -86 -56C-80 -62 -76 -74 -74 -86';
const xLegs = [
  [[-56, -70, 15], [-58, -36, 12], [-58, -6, 11]],
  [[-36, -68, 15], [-34, -36, 12], [-34, -6, 11]],
  [[24, -68, 15], [22, -36, 12], [22, -6, 11]],
  [[42, -72, 15], [44, -36, 12], [44, -6, 11]],
];
const xHooves = xLegs.map((l) => {
  const [x] = l[l.length - 1];
  return `M${x - 7} -6L${x + 7} -6L${x + 8} 0L${x - 8} 0Z`;
});

export function horse({ specs = true, mood = 'happy' } = {}) {
  const legs = xLegs.map((p) => limb(p));
  const fill = `${xBody}${xNeck}L60 -160Z${xHead}Z`;
  const eye = [84, -152];
  const fine = [xEar, 'M104 -124q-2 4 -6 4', 'M-20 -96q10 -6 22 -2', xHooves.join('')];
  const fills = [oval(106, -126, 1.6, 2.2)];
  const glints = [];
  if (mood === 'shut') fine.push(`M${eye[0] - 4} ${eye[1]}q4 -3 8 0`);
  else {
    fills.push(dot(eye[0] + 1, eye[1], 2.5));
    glints.push(dot(eye[0] + 0.3, eye[1] - 0.8, 0.8));
  }
  const out = {
    lines: [...legs, xBody, xNeck, xHead, xTail, xMane],
    fine,
    washes: [
      ...wash(HCOL, `${fill}${legs.map(Z).join('')}`),
      { c: PAL.ink, o: 0.55, d: `${xMane}${xTail}C-84 -70 -82 -90 -70 -100Z` },
      { c: PAL.ink, o: 0.6, d: xHooves.join('') },
      { c: PAL.ochre, o: 0.4, d: 'M88 -160C96 -150 102 -138 106 -128C100 -134 94 -144 88 -160Z' },
    ],
    fills,
    glints,
  };
  if (specs) {
    const lens = oval(eye[0], eye[1], 12, 12);
    // the far lens peeps out beyond his forehead
    const far = oval(eye[0] + 19, eye[1] - 5, 4.5, 8);
    out.lines.push(lens, far, `M${eye[0] + 11} ${eye[1] - 4}L${eye[0] + 15} ${eye[1] - 5}`, `M${eye[0] - 12} ${eye[1] - 1}L${eye[0] - 22} ${eye[1] - 8}`);
    out.washes.push({ c: PAL.green, o: 0.7, d: lens + far });
    out.glints.push(oval(eye[0] - 6, eye[1] - 5, 2.4, 1.6));
  }
  return out;
}

// =============================================================================================
// THE SWALLOW (perched, facing left, feet at 0,0), about 34 long: dark blue back, a red throat, a
// cream tummy and a long forked tail.
// =============================================================================================
export function swallow() {
  const back = 'M-16 -20C-12 -28 -2 -28 4 -22C12 -16 20 -12 34 -14C28 -8 20 -6 12 -6C2 -4 -10 -6 -14 -12C-15 -14 -16 -17 -16 -20Z';
  const belly = 'M-14 -12C-10 -6 2 -4 12 -6C6 -2 -4 0 -10 -4C-13 -6 -14 -9 -14 -12Z';
  const tail = 'M24 -10L52 -18L34 -10L50 -4L22 -6Z';
  const throat = oval(-12, -14, 4, 3.4);
  const beak = 'M-16 -20L-23 -18L-16 -16';
  return {
    lines: [back, tail, beak],
    fine: [belly, 'M-4 -18C4 -20 14 -16 22 -12', 'M-2 -2L-2 1M4 -3L4 1'],
    washes: [
      { c: PAL.slate, o: 0.95, d: back + tail },
      { c: PAL.sky, o: 0.5, d: back },
      { c: PAL.red, o: 0.85, d: throat },
    ],
    whites: [belly],
    fills: [dot(-10, -20, 1.8)],
    glints: [dot(-10.4, -20.6, 0.6)],
  };
}

// =============================================================================================
// THE MONKEYS: a little brown monkey sitting up and facing us (seat at 0,0), about 60 tall, with a
// pale face and tummy and a curly tail; and the same monkey stretched out flat (monkeyStretch, from
// his feet at -32,0 to his hands at 32,0) to make the bridge. mood: 'happy', 'sick' (tired eyes).
// =============================================================================================
const MCOL = [[PAL.terracotta, 0.62], [PAL.grey, 0.4]];
const mHead = oval(0, 0, 15, 14);
const mFace = 'M-10 2C-12 -6 -6 -9 0 -6C6 -9 12 -6 10 2C9 9 4 12 0 12C-4 12 -9 9 -10 2Z';
const mEars = [oval(-16, -1, 5, 6), oval(16, -1, 5, 6)];

function monkeyHead({ mood = 'happy' } = {}) {
  const sick = mood === 'sick';
  const fine = [mFace, sick ? 'M-3 8q3 -2 6 0' : 'M-4 7q4 3 8 0', 'M-1.5 3l0 0.5M1.5 3l0 0.5'];
  const fills = [];
  const glints = [];
  if (sick || mood === 'shut') fine.push(sick ? 'M-8 -2q3 2 6 0M2 -2q3 2 6 0' : 'M-8 -1q3 -3 6 0M2 -1q3 -3 6 0');
  else {
    fills.push(dot(-4.5, -1, 1.8), dot(4.5, -1, 1.8));
    glints.push(dot(-5, -1.6, 0.6), dot(4, -1.6, 0.6));
  }
  return {
    lines: [mHead, ...mEars],
    fine,
    washes: [...wash(MCOL, mHead + mEars.join('')), { c: PAL.ochre, o: 0.45, d: mFace }, { c: PAL.rose, o: 0.5, d: mEars.map((e) => e).join('') }],
    whites: [mFace],
    fills,
    glints,
  };
}

/** A monkey sitting up (seat at 0,0). arms: [left pts, right pts] of [x, y, w]. */
export function monkey({ mood = 'happy', arms } = {}) {
  const body = 'M-14 -46C-22 -40 -22 -12 -16 -2C-8 2 8 2 16 -2C22 -12 22 -40 14 -46C8 -50 -8 -50 -14 -46Z';
  const tummy = oval(0, -20, 9, 14);
  const A = arms ?? [
    [[-14, -40, 7], [-24, -24, 6], [-14, -12, 6]],
    [[14, -40, 7], [24, -24, 6], [14, -12, 6]],
  ];
  const armD = A.map((p) => limb(p));
  const legs = [limb([[-10, -6, 8], [-20, -2, 7], [-16, 2, 6]]), limb([[10, -6, 8], [20, -2, 7], [16, 2, 6]])];
  const tail = 'M16 -4C30 -2 36 -14 32 -24C30 -30 24 -30 24 -24';
  const parts = [
    {
      lines: [tail, body, ...legs, ...armD],
      fine: [tummy],
      washes: [...wash(MCOL, `${body}${legs.map(Z).join('')}${armD.map(Z).join('')}`), { c: PAL.ochre, o: 0.4, d: tummy }],
    },
    place(monkeyHead({ mood }), 'translate(0 -58)'),
  ];
  return merge(...parts);
}

/** A monkey stretched out flat for the bridge, feet at (-32, 0) and hands at (32, 0), looking at us. */
export function monkeyStretch({ mood = 'happy' } = {}) {
  const body = oval(0, 0, 18, 10);
  const arm = limb([[10, -4, 7], [22, -3, 6], [30, -1, 6]]);
  const leg = limb([[-10, 3, 8], [-22, 2, 7], [-30, 1, 6]]);
  const tail = 'M-12 8C-16 18 -12 28 -4 30C2 30 2 24 -2 22';
  return merge(
    {
      lines: [tail, leg, arm, body],
      fine: [dot(31, -1, 3.4), dot(-31, 1, 3.4)],
      washes: [...wash(MCOL, `${body}${Z(arm)}${Z(leg)}`), { c: PAL.ochre, o: 0.4, d: oval(0, 3, 10, 5) }],
    },
    place(monkeyHead({ mood }), 'translate(10 -14) scale(0.85)'),
  );
}

/** A banana (middle at 0,0), curved, about 30 long. */
export function banana() {
  const d = 'M-15 -8C-11 8 9 11 17 -3C10 -1 -4 -1 -15 -8Z';
  return { lines: [d], fine: ['M-15 -8l-3 -3M17 -3l2 -1', 'M-10 -2C-4 4 6 5 12 0'], washes: [{ c: PAL.ochre, o: 0.95, d }, { c: PAL.green, o: 0.2, d }] };
}

// =============================================================================================
// THE PUSHMI-PULLYU (standing side-on, feet at 0,0), about 130 long and 96 tall: a little gazelle
// with soft fawn fur, slim legs, and a head with two little horns and shy eyes at EACH end.
// =============================================================================================
const uBody = 'M-40 -66C-20 -74 20 -74 40 -66C50 -60 52 -46 42 -40C20 -34 -20 -34 -42 -40C-52 -46 -50 -60 -40 -66Z';
const uNeck = 'M34 -66C42 -74 48 -84 52 -92L64 -86C60 -76 54 -62 46 -48';
const uLegs = [
  [[-34, -42, 8], [-36, -20, 6], [-36, -3, 5]],
  [[-22, -40, 8], [-20, -20, 6], [-20, -3, 5]],
  [[22, -40, 8], [20, -20, 6], [20, -3, 5]],
  [[34, -42, 8], [36, -20, 6], [36, -3, 5]],
];

/** One of its two heads, at the end of the neck (neck top at 0,0), pointing right. */
function uHead({ mood = 'happy', eat = false } = {}) {
  const head = 'M-6 -6C-4 -14 6 -16 14 -12C20 -9 26 -4 28 2C29 6 25 8 20 7C14 6 6 6 0 4C-4 2 -6 -2 -6 -6Z';
  const horns = 'M0 -12C-2 -22 -6 -28 -12 -32M6 -14C6 -24 4 -30 -1 -36';
  const ear = 'M-2 -8C-10 -10 -16 -8 -18 -4C-12 -3 -6 -4 -2 -6Z';
  const fine = [horns, eat ? 'M20 6q4 -1 7 -4' : 'M18 5q4 2 8 -1'];
  const fills = [oval(26, 0, 1.2, 1.6)];
  const glints = [];
  if (mood === 'shut') fine.push('M7 -6q3 -3 6 0');
  else {
    fills.push(dot(10, -6, 2.2));
    glints.push(dot(9.5, -6.8, 0.7));
  }
  return {
    lines: [head, ear],
    fine,
    washes: [{ c: PAL.ochre, o: 0.6, d: head + ear }, { c: PAL.terracotta, o: 0.3, d: head + ear }, { c: PAL.rose, o: 0.6, d: dot(14, 0, 2.6) }],
    fills,
    glints,
  };
}

export function pushmi({ moods = ['happy', 'happy'], eat = [false, false] } = {}) {
  const legs = uLegs.map((p) => limb(p));
  const neckR = uNeck;
  const fur = [[PAL.ochre, 0.55], [PAL.terracotta, 0.32]];
  const hooves = uLegs.map((l) => {
    const [x] = l[l.length - 1];
    return `M${x - 3} -3L${x + 3} -3L${x + 3.5} 0L${x - 3.5} 0Z`;
  });
  const side = {
    lines: [neckR],
    washes: wash(fur, `${neckR}L52 -92Z`),
  };
  return merge(
    {
      lines: [...legs, uBody],
      fine: [hooves.join(''), 'M-24 -52q8 4 16 2M10 -50q8 -2 14 -6'],
      washes: [...wash(fur, `${uBody}${legs.map(Z).join('')}`), { c: PAL.ink, o: 0.6, d: hooves.join('') }, { c: PAL.ochre, o: 0.25, d: 'M-36 -42C-20 -38 20 -38 36 -42C20 -46 -20 -46 -36 -42Z' }],
      whites: ['M-34 -44C-16 -40 16 -40 34 -44C16 -42 -16 -42 -34 -44Z'],
    },
    side,
    place(side, 'scale(-1 1)'),
    place(uHead({ mood: moods[1], eat: eat[1] }), 'translate(58 -92) rotate(8)'),
    place(uHead({ mood: moods[0], eat: eat[0] }), 'translate(-58 -92) scale(-1 1) rotate(8)'),
  );
}

// =============================================================================================
// SCENE BITS: snowflakes, waves, a little ship, an armchair, a fire, a table.
// =============================================================================================

/** Little six-armed snowflakes at the given points. */
export function flakes(points, s = 3) {
  return points.map(([x, y]) => `M${x - s} ${y}L${x + s} ${y}M${x - s / 2} ${y - s * 0.87}L${x + s / 2} ${y + s * 0.87}M${x - s / 2} ${y + s * 0.87}L${x + s / 2} ${y - s * 0.87}`).join('');
}

/** A row of choppy waves along y from x0 to x1, each w wide. */
export function waves(x0, x1, y, w = 30, h = 7) {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1; x += w) d += `q${w / 4} ${-h} ${w / 2} 0q${w / 4} ${h * 0.6} ${w / 2} 0`;
  return d;
}

/** Scattered short strokes (rain, speed, grass) in a box, seeded. */
export function marks(x0, y0, x1, y1, n, dx, dy, seed = 1) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) d += `M${f(x0 + r() * (x1 - x0))} ${f(y0 + r() * (y1 - y0))}l${dx} ${dy}`;
  return d;
}

/** A sailing ship (waterline middle at 0,0), about 220 wide: a terracotta hull, a mast and a big white sail, a red flag. */
export function ship() {
  const hull = 'M-110 -30L110 -30C104 -12 90 0 70 0L-74 0C-94 0 -106 -12 -110 -30Z';
  const rail = 'M-110 -30L-110 -40L110 -40L110 -30';
  const mast = 'M0 -40L0 -196';
  const sail = 'M6 -186C50 -170 66 -110 60 -56L6 -56Z';
  const sail2 = 'M-6 -170C-40 -150 -56 -100 -54 -60L-6 -60Z';
  const flag = 'M0 -196L24 -190L0 -182Z';
  return {
    lines: [hull, rail, mast, sail, sail2, flag],
    fine: ['M-100 -16L100 -16', 'M-80 -40L-80 -30M-50 -40L-50 -30M-20 -40L-20 -30M20 -40L20 -30M50 -40L50 -30M80 -40L80 -30', dot(-60, -24, 3), dot(-20, -24, 3), dot(20, -24, 3), dot(60, -24, 3)],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: hull },
      { c: PAL.ink, o: 0.15, d: hull },
      { c: PAL.grey, o: 0.18, d: sail + sail2 },
      { c: PAL.red, o: 0.9, d: flag },
    ],
  };
}

/** An armchair seen from the front (floor middle at 0,0), about 130 wide. */
export function armchair() {
  const back = 'M-50 -60C-52 -110 -40 -140 0 -140C40 -140 52 -110 50 -60Z';
  const armL = 'M-66 -50C-70 -80 -56 -88 -46 -84L-46 -20L-62 -20Z';
  const armR = 'M66 -50C70 -80 56 -88 46 -84L46 -20L62 -20Z';
  const seat = 'M-50 -46L50 -46L54 -20L-54 -20Z';
  const legs = 'M-56 -20L-56 0M56 -20L56 0';
  return {
    lines: [back, armL, armR, seat, legs],
    fine: ['M-30 -120q6 4 0 8M30 -120q-6 4 0 8M0 -128q4 6 0 10'],
    washes: [{ c: PAL.red, o: 0.6, d: back + armL + armR + seat }, { c: PAL.terracotta, o: 0.35, d: back + armL + armR + seat }],
  };
}

/** A cosy fire in a little stone hearth (floor middle at 0,0), about 100 wide. */
export function fireplace() {
  const hearth = 'M-50 0L-50 -96L50 -96L50 0';
  const shelf = 'M-60 -96L60 -96L60 -106L-60 -106Z';
  const opening = 'M-30 0L-30 -50C-30 -66 30 -66 30 -50L30 0';
  const flame = 'M-18 -4C-24 -16 -16 -26 -12 -34C-10 -26 -6 -24 -4 -30C-2 -40 4 -46 8 -52C8 -40 14 -34 16 -26C18 -18 16 -8 12 -4Z';
  const inner = 'M-8 -4C-10 -12 -6 -18 -2 -22C0 -16 4 -14 6 -10C8 -6 6 -4 4 -4Z';
  return {
    lines: [hearth, shelf, opening, flame, 'M-22 -2L20 -6M-20 -6L22 -2'],
    fine: [inner, 'M-50 -70L-30 -70M30 -70L50 -70M-50 -40L-30 -40M30 -40L50 -40M-40 -96L-40 -70M40 -96L40 -70M-40 -40L-40 -10M40 -40L40 -10'],
    washes: [
      { c: PAL.grey, o: 0.5, d: `${hearth}Z` },
      { c: PAL.ink, o: 0.6, d: `${opening}Z` },
      { c: PAL.terracotta, o: 0.7, d: shelf },
      { c: PAL.ochre, o: 0.95, d: flame },
      { c: PAL.red, o: 0.6, d: flame },
      { c: PAL.ochre, o: 0.9, d: inner },
    ],
    whites: [inner],
  };
}

/** A kitchen table (floor middle at 0,0), w wide and 70 tall. */
export function table(w = 150) {
  const h = w / 2;
  const top = `M${-h - 6} -70L${h + 6} -70L${h + 6} -62L${-h - 6} -62Z`;
  const legs = `M${-h + 6} -62L${-h + 6} 0M${h - 6} -62L${h - 6} 0`;
  return {
    lines: [top, legs],
    fine: [`M${-h} -66L${h} -66`],
    washes: [{ c: PAL.terracotta, o: 0.65, d: top }, { c: PAL.ochre, o: 0.4, d: top }, { c: PAL.terracotta, o: 0.5, d: `M${-h + 3} -62L${-h + 9} -62L${-h + 9} 0L${-h + 3} 0ZM${h - 9} -62L${h - 3} -62L${h - 3} 0L${h - 9} 0Z` }],
  };
}
