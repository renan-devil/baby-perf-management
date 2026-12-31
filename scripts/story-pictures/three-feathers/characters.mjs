import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { K_HEAD, kingHead, king as tailorKing } from '../brave-little-tailor/characters.mjs';
import { horse as greyHorse, mouse } from '../cinderella/characters.mjs';

// The Three Feathers: the old King, Dummling (the gentle youngest son), his two proud elder brothers,
// the big fat green Toad and her little toads, the young woman (the littlest toad, transformed), and
// the things of the story (the white feathers, the trapdoor, the chest, the carpet, the blanket, the
// ring, the broken cart wheel, the turnip cart, the golden coach and the white horse), drawn once here
// and placed in each picture with a transform (place); flip with scale(-1 1). The build only draws
// files named <n>.mjs, so this file is not a picture. Standing characters have their feet at y = 0
// and look at us.

export { at, compose, dot, f, limb, merge, oval, place, K_HEAD, mouse };

const Z = (d) => `${d}Z`;

/** A little four-pointed sparkle at (x, y) of size s. */
export const sparkle = (x, y, s) =>
  `M${f(x)} ${f(y - s)}Q${f(x + s * 0.18)} ${f(y - s * 0.18)} ${f(x + s)} ${f(y)}Q${f(x + s * 0.18)} ${f(y + s * 0.18)} ${f(x)} ${f(y + s)}Q${f(x - s * 0.18)} ${f(y + s * 0.18)} ${f(x - s)} ${f(y)}Q${f(x - s * 0.18)} ${f(y - s * 0.18)} ${f(x)} ${f(y - s)}Z`;

/** Golden sparkles at [x, y, size] points: ink outline and an ochre wash. */
export function sparkles(list, c = PAL.ochre) {
  const d = list.map(([x, y, s]) => sparkle(x, y, s)).join('');
  return { fine: [d], washes: [{ c, o: 0.95, d }] };
}

/** An arm (limb along pts) in a sleeve of colour c, with a round hand at its end. */
function arm(pts, c, o = 0.7, r = 4.4, hand = PAL.rose) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [{ c, o, d: Z(d) }, { c: hand, o: hand === PAL.rose ? 0.6 : 0.9, d: h }] };
}

/** The angle (degrees) of the last segment of a limb, for turning a boot along it. */
const endAngle = (pts) => {
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
};

// =============================================================================================
// FACES: eyes at (±ex, ey), mouth at my. mood: 'happy' (eyes open, smile), 'gentle' (eyes shut in a
// smile), 'sad' (brows up in the middle, mouth turned down), 'wow' (eyes round, mouth a little "o",
// brows up), 'puzzled' (one brow up, a small wavy mouth), 'smug' (eyelids half down, brows high, a
// one-sided smirk), 'grumpy' (brows down, mouth turned down), 'strain' (eyes squeezed shut, teeth gritted), 'laugh' (eyes shut, mouth open).
// look: [dx, dy] moves the pupils.
// =============================================================================================
function faceMarks({ mood, ex, ey, my, r = 1.9, w = 5, look = [0, 0] }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const [lx, ly] = look;
  const shutUp = `M${-ex - 3} ${ey}q3 -3.4 6 0M${ex - 3} ${ey}q3 -3.4 6 0`;
  const eyes = (rr = r, dy = 0) => {
    fills.push(dot(-ex + lx, ey + ly + dy, rr), dot(ex + lx, ey + ly + dy, rr));
    glints.push(dot(-ex + lx - 0.5, ey + ly + dy - 0.6, 0.55), dot(ex + lx - 0.5, ey + ly + dy - 0.6, 0.55));
  };
  if (mood === 'gentle') {
    fine.push(shutUp, `M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  } else if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 8} ${w} ${my + 8} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(shutUp, mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'strain') {
    fine.push(`M${-ex - 3} ${ey - 1.5}l6 1.5l-6 1.5M${ex + 3} ${ey - 1.5}l-6 1.5l6 1.5`, `M${-ex - 3.5} ${ey - 6}l6 2M${ex + 3.5} ${ey - 6}l-6 2`);
    const mouth = `M${-w} ${my - 1}L${w} ${my - 1}L${w - 0.5} ${my + 3}L${-w + 0.5} ${my + 3}Z`;
    fine.push(mouth, `M${-w} ${my + 1}L${w} ${my + 1}M-1.5 ${my - 1}l0 4M1.5 ${my - 1}l0 4`);
    whites.push(mouth);
  } else if (mood === 'smug') {
    eyes(r * 0.9, 0.6);
    fine.push(`M${-ex - 3.2} ${ey - 0.6}l6.4 0M${ex - 3.2} ${ey - 0.6}l6.4 0`, `M${-ex - 3} ${ey - 6}q3 -2.4 6 0M${ex - 3} ${ey - 6}q3 -2.4 6 0`);
    fine.push(`M${-w + 1} ${my + 1}q${w} 2 ${2 * w - 1} -2.4`);
  } else if (mood === 'sad') {
    eyes(r, 0.6);
    fine.push(`M${-ex - 3} ${ey - 4.5}l6 -2M${ex + 3} ${ey - 4.5}l-6 -2`, `M${-w + 1} ${my + 2}q${w - 1} -3.4 ${2 * w - 2} 0`);
  } else if (mood === 'grumpy') {
    eyes(r, 0.8);
    fine.push(`M${-ex - 3.5} ${ey - 6}l7 2.5M${ex + 3.5} ${ey - 6}l-7 2.5`, `M${-w + 1} ${my + 2.4}q${w - 1} -3 ${2 * w - 2} 0`);
  } else if (mood === 'wow') {
    eyes(r + 0.5);
    fine.push(`M${-ex - 3} ${ey - 6}q3 -2.5 6 0M${ex - 3} ${ey - 6}q3 -2.5 6 0`);
    fills.push(oval(0, my + 1.5, 2.2, 2.8));
  } else if (mood === 'puzzled') {
    eyes();
    fine.push(`M${-ex - 3} ${ey - 5}l6 0.6M${ex - 3} ${ey - 6.5}q3 -2.6 6 0`, `M-3.5 ${my + 1}q1.75 -1.5 3.5 0q1.75 1.5 3.5 0`);
  } else {
    eyes();
    fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes, whites };
}

// =============================================================================================
// THE OLD KING (feet at 0,0), about 150 tall with his crown: the brave little tailor's king — a gold
// crown, a fluffy white beard, a long red robe with a white fur trim. Head at K_HEAD, arms from the
// shoulders (±17,-98). mood: 'happy', 'wow', 'whistle' (blowing), 'shut' (beaming), 'laugh'.
// =============================================================================================
export const KING_ARMS = {
  // our right hand raised beside his mouth (the feathers fly off it), our left hand on his hip
  blow: [
    [[-17, -98, 9], [-32, -82, 8.5], [-22, -68, 8]],
    [[17, -98, 9], [34, -100, 8.5], [32, -120, 8]],
  ],
  // both hands just under his beard, holding up the top corners of the carpet
  carpet: [
    [[-17, -98, 9], [-36, -94, 8.5], [-48, -86, 8]],
    [[17, -98, 9], [36, -94, 8.5], [48, -86, 8]],
  ],
  // clapping, his hands together in front of his tummy
  clap: [
    [[-17, -98, 9], [-24, -80, 8.5], [-6, -76, 8]],
    [[17, -98, 9], [24, -80, 8.5], [6, -76, 8]],
  ],
};
export const KING_HAND = { blow: [32, -120], carpet: [[-48, -86], [48, -86]] };
export function king({ mood = 'happy', arms = KING_ARMS.blow, tilt = 0 } = {}) {
  return tailorKing({ mood, arms, tilt });
}

/**
 * The King holding something big up in front of him (the carpet) by its top corners, at
 * KING_HAND.carpet: only what shows round it — his head, the shoulders of his robe down to y = top,
 * his arms, and the hem of his robe and his shoes below y = bottom.
 */
export function kingBehind({ mood = 'wow', top = -86, bottom = -16 } = {}) {
  const side = (y) => 27 + ((y + 80) / 78) * 11;
  const shoulders = `M${-side(top)} ${top}C-27 -92 -22 -104 -10 -106C-5 -109 5 -109 10 -106C22 -104 27 -92 ${side(top)} ${top}`;
  const hem = `M${-side(bottom)} ${bottom}L-38 -2C-12 2 12 2 38 -2L${side(bottom)} ${bottom}`;
  const fur = `M-4 -106L-4 ${top}L4 ${top}L4 -106ZM-38 -2C-12 2 12 2 38 -2L39 -10C12 -6 -12 -6 -39 -10Z`;
  const shoes = 'M-18 -1C-26 -1 -26 5 -20 5L-6 5L-6 -1ZM18 -1C26 -1 26 5 20 5L6 5L6 -1Z';
  return merge(
    {
      lines: [shoes, shoulders, hem, `M-4 -106L-4 ${top}M4 -106L4 ${top}`, 'M-39 -10C-12 -6 12 -6 39 -10'],
      washes: [
        { c: PAL.red, o: 0.75, d: `${shoulders}Z${hem}Z` },
        { c: PAL.terracotta, o: 0.3, d: `${shoulders}Z${hem}Z` },
        { c: PAL.slate, o: 0.6, d: shoes },
      ],
      whites: [fur],
      once: ['M-28 -5l0 2M-14 -3l0 2M14 -3l0 2M28 -5l0 2'],
    },
    ...KING_ARMS.carpet.map((a) => arm(a, PAL.red, 0.75, 4.8)),
    place(kingHead({ mood }), `translate(${K_HEAD[0]} ${K_HEAD[1]})`),
  );
}

// =============================================================================================
// THE SONS (feet at 0,0, facing us), about 134 tall. DUMMLING, the gentle youngest: soft straw-ochre
// hair in a round mop, rosy cheeks, a plain green tunic tied with a bit of rope, grey trousers and
// terracotta boots. His proud elder BROTHERS, the same build (place them a little bigger): 'east' has
// black hair swept up in a quiff and a red tunic with a gold belt; 'west' has terracotta hair with a
// sharp parting and a sky-blue tunic with a slate belt; both wear black boots and look down their
// noses. Head at Y_HEAD; arms are limb centrelines from the shoulders (±12,-90), legs from the hips
// (±7,-42). lean: the upper body turns round the hips by this many degrees (a bow, a pull).
// crop: draw only what shows above y = crop of something held up in front (cropLegs: and the legs).
// =============================================================================================
export const Y_HEAD = [0, -108];
const yFace = oval(0, 0, 13, 14);
const HAIR = {
  dummling: {
    d: 'M-14.5 3C-18 -7 -14 -17 -5 -19C2 -21 11 -18 15 -10C17 -5 16 0 14.5 3C13 -1 11 -4 9.5 -5L7.5 -1.5L5.5 -6L2.5 -2.5L0 -7L-3 -2.5L-5.5 -6L-8 -1.5L-10 -5.5C-12 -3 -13.5 0 -14.5 3Z',
    strands: 'M-4 -14q3 -3 7 -2M5 -18q4 0 6 3',
    c: [PAL.ochre, 0.85, PAL.terracotta, 0.15],
  },
  east: {
    d: 'M-14 1C-17 -8 -14 -16 -6 -18C-6 -22 0 -26 8 -25C14 -24 16 -20 12 -17C16 -13 17 -6 14 1C12 -5 8 -9 2 -9C-4 -9 -10 -6 -14 1Z',
    strands: 'M-2 -21q6 -3 11 -1M-8 -14q6 -4 14 -4',
    c: [PAL.slate, 0.9, PAL.ink, 0.55],
  },
  west: {
    d: 'M-14 2C-17 -8 -13 -17 -4 -18C4 -19 12 -17 15 -10C17 -5 16 -1 14 2C12 -4 8 -9 -2 -10C-4 -10 -6 -9 -6 -9C-8 -6 -12 -3 -14 2Z',
    strands: 'M-6 -10C-4 -14 -4 -16 -5 -18M0 -12q6 -4 12 -2M2 -9q6 -2 10 1',
    c: [PAL.terracotta, 0.9, PAL.ink, 0.15],
  },
};
export function youthHead({ who = 'dummling', mood = 'happy', look = [0, 0] } = {}) {
  const h = HAIR[who];
  const proud = who !== 'dummling';
  const m = faceMarks({ mood, ex: 5, ey: 1, my: 7.5, look });
  return {
    lines: [yFace, h.d],
    fine: [h.strands, proud ? 'M0 1c3 1.5 4 3.4 0.5 4' : 'M0 2c2 1.5 2 3.4 -0.5 3.6', 'M-13 2q-3 2 -1 5M13 2q3 2 1 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: yFace },
      { c: h.c[0], o: h.c[1], d: h.d },
      { c: h.c[2], o: h.c[3], d: h.d },
      { c: PAL.rose, o: proud ? 0.35 : 0.65, d: dot(-8.5, 6, 2.6) + dot(8.5, 6, 2.6) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

export const Y_ARMS = {
  down: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [19, -74, 7], [21, -58, 7]],
  ],
  // sitting: our left hand on his knee, our right arm reaching down to the right (the ring)
  reach: [
    [[-12, -90, 8], [-20, -74, 7], [-17, -58, 7]],
    [[12, -90, 8], [26, -76, 7], [38, -60, 7]],
  ],
  // a polite bow: our right hand on his heart, our left arm swept out low behind
  bow: [
    [[-12, -90, 8], [-26, -76, 7], [-40, -70, 7]],
    [[12, -90, 8], [14, -74, 7], [1, -74, 7]],
  ],
  // both hands up at the height of his shoulders, holding the top corners of the carpet
  carpet: [
    [[-12, -90, 8], [-30, -86, 7], [-40, -98, 7]],
    [[12, -90, 8], [30, -86, 7], [40, -98, 7]],
  ],
  // both hands at the height of his chest, holding up the top corners of the carpet in front of him
  carpetLow: [
    [[-12, -90, 8], [-26, -84, 7], [-36, -78, 7]],
    [[12, -90, 8], [26, -84, 7], [36, -78, 7]],
  ],
  // both hands on his hips, elbows out (proud and cross)
  hips: [
    [[-12, -90, 8], [-28, -76, 7], [-19, -60, 7]],
    [[12, -90, 8], [28, -76, 7], [19, -60, 7]],
  ],
  // puzzled: our right hand scratching his head, our left arm down
  scratch: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [28, -100, 7], [16, -116, 7]],
  ],
  // clapping, both hands together in front of his chest
  clap: [
    [[-12, -90, 8], [-20, -74, 7], [-4, -76, 7]],
    [[12, -90, 8], [20, -74, 7], [4, -76, 7]],
  ],
  // our left arm down, our right arm out to the right at chest height (holding one end of something)
  holdR: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [28, -84, 7], [42, -88, 7]],
  ],
  // both hands reaching out low to the right, close together (pulling the nail)
  pull: [
    [[-12, -90, 8], [4, -78, 7], [26, -66, 7]],
    [[12, -90, 8], [28, -78, 7], [38, -66, 7]],
  ],
  // holding a big wheel up in front with both hands, at the height of the belt
  wheel: [
    [[-12, -90, 8], [-26, -76, 7], [-30, -60, 7]],
    [[12, -90, 8], [26, -76, 7], [30, -60, 7]],
  ],
};
export const handOf = (arms, i) => arms[i][arms[i].length - 1].slice(0, 2);
export const Y_LEGS = {
  stand: [
    [[-7, -42, 10.5], [-9, -24, 9.5], [-10, -6, 8.5]],
    [[7, -42, 10.5], [9, -24, 9.5], [10, -6, 8.5]],
  ],
  // sitting on the ground (the ground at y = -36): knees up, boots in front
  sit: [
    [[-7, -42, 10.5], [-20, -56, 9.5], [-24, -40, 8.5]],
    [[7, -42, 10.5], [20, -56, 9.5], [24, -40, 8.5]],
  ],
  // feet planted wide, braced for a pull to the right
  brace: [
    [[-7, -42, 10.5], [-18, -24, 9.5], [-26, -6, 8.5]],
    [[7, -42, 10.5], [16, -24, 9.5], [22, -6, 8.5]],
  ],
};
const yTunic = 'M-12 -93C-17 -80 -19 -56 -21 -34C-8 -31 8 -31 21 -34C19 -56 17 -80 12 -93C4 -96 -4 -96 -12 -93Z';
const yTunicSit = 'M-12 -93C-17 -80 -19 -62 -19 -44C-8 -41 8 -41 19 -44C19 -62 17 -80 12 -93C4 -96 -4 -96 -12 -93Z';
const yBoot = 'M-4.5 -3L-5 5C-1 7 7 7 10 5C11 1 7 -1 4.5 -2Z';
const LOOK = {
  dummling: { tunic: PAL.green, o: 0.72, belt: PAL.ochre, legs: PAL.grey, legO: 0.75, boot: PAL.terracotta },
  east: { tunic: PAL.red, o: 0.7, belt: PAL.ochre, legs: PAL.slate, legO: 0.75, boot: PAL.ink },
  west: { tunic: PAL.sky, o: 0.85, belt: PAL.slate, legs: PAL.slate, legO: 0.75, boot: PAL.ink },
};

/** One of the three sons. who: 'dummling', 'east' or 'west'. toes: which way each boot points (±1). */
export function youth({ who = 'dummling', mood = 'happy', look = [0, 0], tilt = 0, arms = Y_ARMS.down, legs = Y_LEGS.stand, lean = 0, toes = [-1, 1], crop = null, cropLegs = false } = {}) {
  const L = LOOK[who];
  const legParts = legs.map((l, i) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const b = place({ lines: [yBoot] }, `translate(${x} ${y}) rotate(${endAngle(l) - 90}) scale(${toes[i]} 1)`).lines[0];
    return {
      lines: [d, b],
      washes: [
        { c: L.legs, o: L.legO, d: Z(d) },
        { c: L.boot, o: L.boot === PAL.ink ? 0.7 : 0.8, d: b },
        ...(L.boot === PAL.ink ? [] : [{ c: PAL.ink, o: 0.3, d: b }]),
      ],
    };
  });
  if (crop !== null) {
    // only what shows above something held in front of him (a carpet): head, shoulders and arms
    const c = crop;
    const top = `M-17 ${c}C-17 ${c - 6} -15 -86 -12 -93C-4 -96 4 -96 12 -93C15 -86 17 ${c - 6} 17 ${c}`;
    const upper = {
      lines: [top],
      fine: ['M-7 -94q7 7 14 0'],
      washes: [{ c: L.tunic, o: L.o, d: `${top}Z` }],
    };
    const head = place(youthHead({ who, mood, look }), `translate(${Y_HEAD[0]} ${Y_HEAD[1]}) rotate(${tilt})`);
    return merge(...(cropLegs ? legParts : []), upper, ...arms.map((a) => arm(a, L.tunic, L.o)), head);
  }
  const sit = legs === Y_LEGS.sit;
  const tunic = sit ? yTunicSit : yTunic;
  const bottom = sit ? -44 : -34;
  const proud = who !== 'dummling';
  const belt = 'M-18 -59C-6 -56 6 -56 18 -59L18 -54C6 -51 -6 -51 -18 -54Z';
  const body = {
    lines: [tunic],
    fine: [
      'M-7 -94q7 7 14 0',
      proud ? `M0 -88L0 ${bottom + 3}` : 'M0 -88L0 -80',
      belt,
      ...(proud ? [dot(0, -56.5, 2.6)] : ['M2 -56l-3 9M2 -56l5 8']),
    ],
    washes: [
      { c: L.tunic, o: L.o, d: tunic },
      { c: L.belt, o: 0.85, d: belt },
      ...(proud ? [{ c: PAL.ochre, o: 1, d: dot(0, -56.5, 2.6) }] : []),
    ],
    fills: proud ? [dot(0, -80, 1.1), dot(0, -70, 1.1)] : [],
  };
  const armParts = arms.map((a) => arm(a, L.tunic, L.o));
  const head = place(youthHead({ who, mood, look }), `translate(${Y_HEAD[0]} ${Y_HEAD[1]}) rotate(${tilt})`);
  const upper = merge(body, ...armParts, head);
  return merge(...legParts, lean ? place(upper, `rotate(${lean} 0 -42)`) : upper);
}

// =============================================================================================
// THE TOAD (sitting, bottom centre at 0,0, facing us), about 118 wide and 84 tall: a great, fat,
// green toad, squat and warty, with a pale tummy, two big kind eyes under heavy lids on top of her
// head, a very wide smile and folded back legs. The little toads are the same toad drawn small
// (little: true): round eyes without lids, no warts. bow: a little red bow on top of the head (the
// littlest toad, who becomes the young woman). mood: 'happy', 'wow' (a little "o" mouth, eyes
// wide). arm: 'rest' or 'up' (our right arm raised, holding something at TOAD_HAND) or 'out' (our
// right arm held out to the side, showing something at TOAD_OUT).
// =============================================================================================
const tBody = 'M-48 -6C-62 -22 -56 -56 -32 -66C-16 -73 16 -73 32 -66C56 -56 62 -22 48 -6C26 2 -26 2 -48 -6Z';
const tEyeL = 'M-40 -60C-44 -80 -24 -90 -14 -80C-10 -76 -10 -70 -12 -64';
const tEyeR = 'M40 -60C44 -80 24 -90 14 -80C10 -76 10 -70 12 -64';
const tEyeFill = `${tEyeL}Z${tEyeR}Z`;
const tLegL = 'M-46 -10C-70 -10 -76 -34 -60 -44C-55 -47 -52 -40 -53 -28M-50 -2L-70 -2C-78 -2 -78 5 -70 5L-48 5';
const tLegR = 'M46 -10C70 -10 76 -34 60 -44C55 -47 52 -40 53 -28M50 -2L70 -2C78 -2 78 5 70 5L48 5';
const tLegWash =
  'M-46 -10C-70 -10 -76 -34 -60 -44C-55 -47 -52 -40 -53 -28ZM-50 -2L-70 -2C-78 -2 -78 5 -70 5L-48 5ZM46 -10C70 -10 76 -34 60 -44C55 -47 52 -40 53 -28ZM50 -2L70 -2C78 -2 78 5 70 5L48 5Z';
const tToes = 'M-70 -2l-4 -3M-70 5l-5 2M70 -2l4 -3M70 5l5 2';
const tTummy = 'M-28 -9C-32 -26 -18 -40 0 -40C18 -40 32 -26 28 -9C14 -4 -14 -4 -28 -9Z';
const tWarts = [[-40, -40, 2.6], [-30, -54, 2], [-46, -26, 2.2], [38, -44, 2.4], [30, -56, 1.8], [44, -26, 2], [-20, -62, 1.6], [20, -63, 1.6], [0, -64, 1.8]];
const tArmRest = 'M-22 -26C-26 -16 -26 -8 -22 0M22 -26C26 -16 26 -8 22 0';
const tArmRestWash = `${limb([[-22, -28, 9], [-25, -14, 8], [-22, -1, 7]])}Z${limb([[22, -28, 9], [25, -14, 8], [22, -1, 7]])}Z`;
const tFingersL = 'M-30 2l5 -2l5 2l4 -1M-24 0l-1 3M-19 0l1 3';
export const TOAD_EYES = [[-25, -71], [25, -71]];
export const TOAD_HAND = [50, -96];
export const TOAD_OUT = [80, -52];
export function toad({ mood = 'happy', look = [0, 0], little = false, bow = false, arm: a = 'rest' } = {}) {
  const lines = [tLegL, tLegR, tBody, tEyeL, tEyeR];
  const fine = [tToes];
  const washes = [
    { c: PAL.green, o: 0.85, d: tBody + tEyeFill + tLegWash },
    { c: PAL.ochre, o: 0.45, d: tTummy },
    ...(little ? [] : [{ c: PAL.green, o: 0.4, d: tBody }]),
  ];
  const whites = [];
  const fills = [];
  const glints = [];
  if (!little) {
    fine.push('M-20 -20q4 4 8 2M6 -24q4 4 8 1M-6 -14q4 3 8 1');
    washes.push({ c: PAL.green, o: 0.9, d: tWarts.map(([x, y, r]) => dot(x, y, r)).join('') }, { c: PAL.ochre, o: 0.5, d: dot(-36, -32, 1.6) + dot(36, -34, 1.6) + dot(-26, -46, 1.3) + dot(24, -48, 1.3) });
    fine.push(tWarts.map(([x, y, r]) => dot(x, y, r)).join(''));
  }
  // the eyes: big white eyes, with heavy green lids for the big toad
  const [lx, ly] = look;
  const er = little ? 8.6 : 8;
  for (const [x, y] of TOAD_EYES) {
    whites.push(dot(x, y, er));
    fine.push(dot(x, y, er));
    const pr = mood === 'wow' ? 4.4 : little ? 4 : 3.4;
    fills.push(dot(x + lx, y + (little ? 0 : 2) + ly, pr));
    glints.push(dot(x + lx - 1.1, y + (little ? -1.2 : 0.8) + ly, 1));
    if (!little) {
      const lid = `M${x - er} ${y}C${x - er} ${y - 11} ${x + er} ${y - 11} ${x + er} ${y}C${x + 4} ${y - 2.2} ${x - 4} ${y - 2.2} ${x - er} ${y}Z`;
      washes.push({ c: PAL.green, o: 0.95, d: lid }, { c: PAL.ochre, o: 0.25, d: lid });
      fine.push(`M${x - er} ${y}C${x - 4} ${y - 2.2} ${x + 4} ${y - 2.2} ${x + er} ${y}`);
    }
  }
  // her mouth: a very wide smile, or a little "o"
  if (mood === 'wow') {
    fine.push('M-26 -50C-14 -45 14 -45 26 -50');
    fills.push(oval(0, -44, little ? 6 : 4.6, little ? 7 : 5.4));
  } else fine.push('M-34 -52C-18 -38 18 -38 34 -52M-35 -51l-3 -3M35 -51l3 -3');
  washes.push({ c: PAL.rose, o: little ? 0.7 : 0.55, d: dot(-34, -42, 5) + dot(34, -42, 5) });
  // arms
  if (a === 'rest') {
    fine.push(tFingersL, 'M30 2l-5 -2l-5 2l-4 -1M24 0l1 3M19 0l-1 3');
    lines.push(tArmRest);
    washes.push({ c: PAL.green, o: 0.5, d: tArmRestWash });
  } else {
    const end = a === 'up' ? TOAD_HAND : TOAD_OUT;
    const pts = a === 'up' ? [[30, -34, 15], [54, -50, 13], [58, -76, 12], end.concat(10)] : [[30, -32, 14], [52, -40, 12], [68, -48, 11], end.concat(10)];
    const d = limb(pts);
    lines.push('M-22 -26C-26 -16 -26 -8 -22 0', d);
    fine.push(tFingersL);
    washes.push({ c: PAL.green, o: 0.5, d: `${limb([[-22, -28, 9], [-25, -14, 8], [-22, -1, 7]])}Z` }, { c: PAL.green, o: 0.85, d: Z(d) });
    const [hx, hy] = end;
    // three round toe-tips spread round the end of the arm
    const tips = a === 'up' ? [[-6, -6], [0, -9], [6, -6]] : [[6, -6], [9, 0], [6, 6]];
    const t = tips.map(([dx, dy]) => dot(hx + dx, hy + dy, 3)).join('');
    fine.push(t);
    washes.push({ c: PAL.green, o: 0.85, d: t });
  }
  if (bow) {
    const b = 'M0 -80C-8 -93 -23 -95 -23 -82C-23 -71 -8 -71 0 -80C8 -93 23 -95 23 -82C23 -71 8 -71 0 -80Z';
    lines.push(b);
    fine.push(dot(0, -80, 3.4));
    washes.push({ c: PAL.red, o: 0.9, d: b });
  }
  return { lines, fine, washes, whites, fills, glints };
}
/** A little toad (bottom centre at 0,0), about 36 wide: the toad, small and round-eyed. */
export const littleToad = ({ mood = 'happy', look = [0, 0], bow = false, s = 0.32 } = {}) =>
  place(toad({ mood, look, little: true, bow }), `scale(${s})`);

/**
 * The big soft cushion (the middle of its bottom at 0,0), about 230 wide and 44 tall: red velvet with
 * gold tassels. The toad sits on it at CUSHION_SEAT (place her with the same transform, then move her
 * there); the middle of its back edge is left out, hidden behind her.
 */
export const CUSHION_SEAT = [0, -30];
export function cushion() {
  const back = 'M-115 -16C-117 -30 -100 -36 -84 -37M84 -37C100 -36 117 -30 115 -16';
  const front = 'M-115 -16C-117 -2 -90 6 0 6C90 6 117 -2 115 -16';
  const wash = 'M-115 -16C-117 -30 -100 -36 -84 -37L-80 -30C-40 -26 40 -26 80 -30L84 -37C100 -36 117 -30 115 -16C117 -2 90 6 0 6C-90 6 -117 -2 -115 -16Z';
  const tassels = 'M-114 -18l-12 13l8 3ZM114 -18l12 13l-8 3Z';
  return {
    lines: [back, front],
    fine: [tassels, 'M-104 -10q-2 6 6 10M104 -10q2 6 -6 10'],
    washes: [{ c: PAL.red, o: 0.8, d: wash }, { c: PAL.terracotta, o: 0.25, d: wash }, { c: PAL.ochre, o: 1, d: tassels }],
  };
}

// =============================================================================================
// THE YOUNG WOMAN (feet at 0,0, facing us), about 130 tall: long brown hair with a red ribbon (the
// littlest toad's red bow), kind brown eyes and a big smile, a simple green dress with an ochre sash
// and a white collar. Head at W_HEAD; arms from the shoulders (±11,-88).
// =============================================================================================
export const W_HEAD = [0, -106];
const wFace = oval(0, 0, 12, 13);
const wHairBack = 'M-15 -3C-17 -16 -9 -23 0 -22C9 -23 17 -16 15 -3C17 8 19 20 17 30C12 32 7 30 5 26L-5 26C-7 30 -12 32 -17 30C-19 20 -17 8 -15 -3Z';
const wFringe = 'M-12.5 -2C-13 -13 -6 -18 0 -17C6 -18 13 -13 12.5 -2C9 -8 5 -10 1 -10C-2 -7 -9 -7 -12.5 -2Z';
const wRibbon = 'M-11 -14C-17 -22 -24 -20 -22 -14C-20 -10 -15 -11 -11 -14C-12 -8 -16 -4 -18 -4C-16 -8 -14 -11 -11 -14Z';
export function womanHead({ mood = 'happy', look = [0, 0] } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 7, r: 1.7, w: 4.6, look });
  return {
    lines: [wHairBack, wFace, wFringe, wRibbon],
    fine: ['M-15 6q1 10 -1 18M15 6q-1 10 1 18', 'M0 2c1.6 1.4 1.6 3 -0.5 3.2', dot(-11, -14, 1.6), ...m.fine],
    washes: [
      { c: PAL.terracotta, o: 0.75, d: wHairBack + wFace, rule: 'evenodd' },
      { c: PAL.ink, o: 0.35, d: wHairBack + wFace, rule: 'evenodd' },
      { c: PAL.terracotta, o: 0.75, d: wFringe },
      { c: PAL.ink, o: 0.35, d: wFringe },
      { c: PAL.rose, o: 0.3, d: wFace },
      { c: PAL.rose, o: 0.65, d: dot(-7.5, 6, 2.4) + dot(7.5, 6, 2.4) },
      { c: PAL.red, o: 0.9, d: wRibbon },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export const W_ARMS = {
  down: [
    [[-11, -88, 7], [-17, -72, 6.5], [-19, -56, 6]],
    [[11, -88, 7], [17, -72, 6.5], [19, -56, 6]],
  ],
  // our right arm raised in a little wave, our left arm down
  wave: [
    [[-11, -88, 7], [-17, -72, 6.5], [-19, -56, 6]],
    [[11, -88, 7], [26, -94, 6.5], [30, -112, 6]],
  ],
  // both arms stretched up over her head (in the leap they point forward)
  up: [
    [[-11, -90, 7], [-16, -108, 6.5], [-10, -126, 6]],
    [[11, -90, 7], [17, -108, 6.5], [12, -128, 6]],
  ],
};
const wBodice = 'M-10 -92C-13 -84 -13 -72 -11 -62L11 -62C13 -72 13 -84 10 -92C4 -95 -4 -95 -10 -92Z';
const wSkirt = 'M-11 -62C-20 -42 -28 -20 -32 -1C-12 3 12 3 32 -1C28 -20 20 -42 11 -62Z';
const wSash = 'M-12 -64L12 -64L12 -58L-12 -58Z';
const wCollar = 'M-8 -93C-6 -86 6 -86 8 -93C4 -95 -4 -95 -8 -93Z';
function wDress(skirt) {
  return {
    lines: [skirt, wBodice],
    fine: [wCollar, wSash, 'M-14 -40q2 18 -6 36M8 -48q4 20 6 44'],
    washes: [
      { c: PAL.green, o: 0.68, d: skirt + wBodice },
      { c: PAL.sky, o: 0.2, d: skirt },
      { c: PAL.ochre, o: 0.95, d: wSash },
    ],
    whites: [wCollar],
  };
}
export function woman({ mood = 'happy', look = [0, 0], tilt = 0, arms = W_ARMS.down } = {}) {
  const shoes = `${oval(-9, 1, 6, 3.4)}${oval(9, 1, 6, 3.4)}`;
  return merge(
    { lines: [shoes], washes: [{ c: PAL.slate, o: 0.8, d: shoes }] },
    wDress(wSkirt),
    ...arms.map((a) => arm(a, PAL.green, 0.68, 4)),
    place(womanHead({ mood, look }), `translate(${W_HEAD[0]} ${W_HEAD[1]}) rotate(${tilt})`),
  );
}

/**
 * The young woman leaping to the right like a deer (the middle of her waist at 0,0): her body leans
 * forward, one arm reaching ahead and one behind, her legs stretched out in a wide split, front and
 * back, and her skirt flying out behind.
 */
export function womanLeap({ mood = 'laugh' } = {}) {
  const arms = [
    [[-11, -88, 7], [-26, -92, 6.5], [-42, -98, 6]],
    [[11, -88, 7], [26, -98, 6.5], [38, -114, 6]],
  ];
  const upper = merge(
    { lines: [wBodice], fine: [wCollar], washes: [{ c: PAL.green, o: 0.68, d: wBodice }], whites: [wCollar] },
    ...arms.map((a) => arm(a, PAL.green, 0.68, 4)),
    place(womanHead({ mood }), `translate(${W_HEAD[0]} ${W_HEAD[1]}) rotate(-8)`),
  );
  const skirt = 'M-12 -2C-26 4 -44 12 -58 26C-50 28 -44 26 -38 30C-30 32 -24 26 -16 30C-8 26 2 30 10 28C18 30 24 26 26 22C24 12 20 4 12 -2C4 -4 -4 -4 -12 -2Z';
  const sash = 'M-12 -4L12 -4L12 2L-12 2Z';
  const front = [[16, 24, 9], [36, 20, 8], [58, 14, 7]];
  const back = [[-24, 26, 9], [-46, 22, 8], [-68, 12, 7]];
  const legs = [limb(front), limb(back)];
  const shoes = `${oval(62, 13, 6, 3.4)}${oval(-72, 10, 6, 3.4)}`;
  return merge(
    {
      lines: [...legs, shoes, skirt],
      fine: [sash, 'M-20 8q-12 8 -22 16M2 8q2 8 -2 18'],
      washes: [
        { c: PAL.rose, o: 0.4, d: legs.map(Z).join('') },
        { c: PAL.slate, o: 0.8, d: shoes },
        { c: PAL.green, o: 0.68, d: skirt },
        { c: PAL.sky, o: 0.2, d: skirt },
        { c: PAL.ochre, o: 0.95, d: sash },
      ],
    },
    place(upper, 'rotate(18) translate(0 62)'),
  );
}

// =============================================================================================
// THINGS
// =============================================================================================

/** A white feather (centre 0,0, about 46 long), pointing up; turn it with rotate. */
const featherD = 'M0 -23C9 -16 10 2 3 16L0 23L-3 16C-10 2 -9 -16 0 -23Z';
export function feather() {
  return {
    lines: [featherD],
    fine: ['M0 25L0 -19M0 -10l-6 -5M0 -2l6 -6M0 5l-6 -5M0 11l6 -5'],
    washes: [{ c: PAL.grey, o: 0.35, d: 'M0 -23C9 -16 10 2 3 16L0 23Z' }, { c: PAL.sky, o: 0.15, d: featherD }],
    whites: ['M0 -23C-9 -16 -10 2 -3 16L0 23Z'],
  };
}

/** The little wooden trapdoor set in the grass (centre 0,0), about 70 wide, with its iron ring at TRAP_RING. */
export const TRAP_RING = [0, -2];
export function trapdoor() {
  const d = 'M-36 -12C-20 -16 20 -16 36 -12L40 12C20 16 -20 16 -40 12Z';
  const planks = 'M-12 -15L-13 15M12 -15L13 15';
  const ring = oval(0, 2, 7, 5);
  const plate = oval(0, -4, 3.6, 2.4);
  return {
    lines: [d, ring],
    fine: [planks, plate, 'M-30 -6l8 0M20 6l10 0', 'M-34 -4l66 0M-36 4l70 0'],
    washes: [
      { c: PAL.terracotta, o: 0.7, d },
      { c: PAL.ochre, o: 0.4, d },
      { c: PAL.slate, o: 0.95, d: plate },
    ],
  };
}

/**
 * The wooden chest (the middle of its bottom at 0,0), about 120 wide, with its lid open behind. open:
 * false hides the lid, thrown back out of sight behind what comes out of the chest.
 */
export const CHEST_TOP = -52;
export function chest({ open = true } = {}) {
  const box = 'M-60 -52L60 -52L58 0L-58 0Z';
  const lid = 'M-60 -52C-62 -70 -58 -86 -54 -96L54 -96C58 -86 62 -70 60 -52Z';
  const inside = 'M-56 -52L56 -52L54 -88L-54 -88Z';
  const bands = 'M-60 -40L60 -40M-59 -12L59 -12';
  const lock = 'M-7 -52L7 -52L7 -34L-7 -34Z';
  if (!open) {
    // the lid is thrown back out of sight: only the dark inside shows along the open top
    const rim = 'M-60 -52L-56 -60L56 -60L60 -52Z';
    return {
      lines: [box, lock, rim],
      fine: [bands, 'M-30 -52L-30 0M30 -52L30 0', dot(0, -42, 1.6)],
      washes: [
        { c: PAL.terracotta, o: 0.8, d: box },
        { c: PAL.ink, o: 0.55, d: rim },
        { c: PAL.ochre, o: 1, d: lock },
        { c: PAL.ochre, o: 0.5, d: 'M-60 -42L60 -42L60 -38L-60 -38ZM-59 -14L59 -14L59 -10L-59 -10Z' },
      ],
    };
  }
  return {
    lines: [lid, box, lock],
    fine: [bands, 'M-30 -52L-30 0M30 -52L30 0', 'M-50 -88L50 -88', 'M-40 -70l20 0M10 -78l30 0', dot(0, -42, 1.6)],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: box + lid },
      { c: PAL.ink, o: 0.25, d: inside },
      { c: PAL.ochre, o: 1, d: lock },
      { c: PAL.ochre, o: 0.5, d: 'M-60 -42L60 -42L60 -38L-60 -38ZM-59 -14L59 -14L59 -10L-59 -10Z' },
    ],
  };
}

/**
 * The shining carpet (its top edge from (-w/2, 0) to (w/2, 0), hanging down h): a red border with
 * green leaves twisting round it, a little fringe along the top, and on the cream middle red roses,
 * blue birds and golden stars.
 */
export function carpet(w = 100, h = 100) {
  const x0 = -w / 2;
  const x1 = w / 2;
  const d = `M${x0} 0L${x1} 0C${x1 + 2} ${h * 0.4} ${x1 - 3} ${h * 0.7} ${x1 + 1} ${h}C${w * 0.2} ${h + 5} ${-w * 0.2} ${h - 3} ${x0 - 1} ${h + 2}C${x0 + 2} ${h * 0.7} ${x0 - 2} ${h * 0.4} ${x0} 0Z`;
  const b = 11;
  const inner = `M${x0 + b} ${b}L${x1 - b} ${b}L${x1 - b} ${h - b + 1}L${x0 + b} ${h - b + 2}Z`;
  // the green leaves along the border
  let leaves = '';
  const leaf = (x, y, a) => {
    const r = (a * Math.PI) / 180;
    const [dx, dy] = [Math.cos(r) * 4.4, Math.sin(r) * 4.4];
    return `M${f(x - dx)} ${f(y - dy)}Q${f(x - dy)} ${f(y + dx)} ${f(x + dx)} ${f(y + dy)}Q${f(x + dy)} ${f(y - dx)} ${f(x - dx)} ${f(y - dy)}Z`;
  };
  const n = Math.round(w / 13);
  for (let i = 0; i <= n; i++) {
    const x = x0 + 6 + ((w - 12) * i) / n;
    leaves += leaf(x, b / 2, i % 2 ? 30 : -30) + leaf(x, h - b / 2 + 1, i % 2 ? -30 : 30);
  }
  const m = Math.round(h / 13);
  for (let i = 1; i < m; i++) {
    const y = b / 2 + ((h - b) * i) / m;
    leaves += leaf(x0 + b / 2, y, i % 2 ? 60 : 120) + leaf(x1 - b / 2, y, i % 2 ? 120 : 60);
  }
  const cx = 0;
  const cy = h / 2;
  const rose = (x, y, r) => dot(x, y, r);
  const roses = rose(cx, cy, 7.5) + rose(x0 + 24, b + 12, 5) + rose(x1 - 24, h - b - 12, 5);
  const petals = `M${cx - 4} ${cy - 1}q4 -4 8 0q-4 4 -8 0`;
  const bird = (x, y, s) => `M${f(x - 7 * s)} ${f(y)}C${f(x - 4 * s)} ${f(y - 6 * s)} ${f(x + 2 * s)} ${f(y - 5 * s)} ${f(x + 7 * s)} ${f(y - 2 * s)}L${f(x + 10 * s)} ${f(y - 1 * s)}L${f(x + 7 * s)} ${f(y + 1 * s)}C${f(x + 2 * s)} ${f(y + 4 * s)} ${f(x - 4 * s)} ${f(y + 3 * s)} ${f(x - 7 * s)} ${f(y)}ZM${f(x - 7 * s)} ${f(y)}L${f(x - 11 * s)} ${f(y - 3 * s)}L${f(x - 11 * s)} ${f(y + 3 * s)}Z`;
  const birds = bird(x1 - 26, b + 12, 1.1) + bird(x0 + 26, h - b - 12, 1.1);
  const star = (x, y, r) => {
    let st = '';
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const rr = i % 2 ? r * 0.45 : r;
      st += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}`;
    }
    return `${st}Z`;
  };
  const stars = star(cx - 24, cy, 6.5) + star(cx + 24, cy, 6.5) + star(cx, cy - 20, 5) + star(cx, cy + 20, 5);
  let fringe = '';
  for (let x = x0 + 4; x < x1 - 2; x += 6) fringe += `M${f(x)} 0l-1 -5`;
  return {
    lines: [d],
    fine: [inner, roses, birds, stars, petals, fringe],
    washes: [
      { c: PAL.red, o: 0.75, d: d + inner, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.22, d: inner },
      { c: PAL.green, o: 1, d: leaves },
      { c: PAL.red, o: 0.95, d: roses },
      { c: PAL.sky, o: 1, d: birds },
      { c: PAL.ochre, o: 1, d: stars },
    ],
  };
}

/** The brothers' scratchy old grey sheepskin blanket, hanging from its top corners (-w/2,0) and (w/2,0). */
export function blanket(w = 90, h = 60) {
  const d = `M${-w / 2} 0C${-w / 4} 8 ${w / 4} 8 ${w / 2} 0C${w / 2 + 4} ${h * 0.4} ${w / 2 - 2} ${h * 0.8} ${w / 2 + 2} ${h}L${w * 0.3} ${h - 6}L${w * 0.14} ${h + 2}L${-w * 0.06} ${h - 5}L${-w * 0.24} ${h + 3}L${-w * 0.4} ${h - 4}L${-w / 2 - 2} ${h}C${-w / 2 + 2} ${h * 0.7} ${-w / 2 - 4} ${h * 0.3} ${-w / 2} 0Z`;
  const patch = `M${-w * 0.3} ${h * 0.3}L${-w * 0.08} ${h * 0.28}L${-w * 0.1} ${h * 0.55}L${-w * 0.32} ${h * 0.55}Z`;
  const scratch = Array.from({ length: 9 }, (_, i) => {
    const x = -w * 0.4 + (i % 5) * w * 0.2 + (i > 4 ? w * 0.1 : 0);
    const y = (i > 4 ? h * 0.7 : h * 0.22) + (i % 2) * 4;
    return `M${f(x)} ${f(y)}l3 -4l2 4l3 -4`;
  }).join('');
  return {
    lines: [d],
    fine: [patch, scratch, `M${f(w * 0.12)} ${f(h * 0.4)}l8 4M${f(w * 0.18)} ${f(h * 0.36)}l-2 8`],
    washes: [{ c: PAL.grey, o: 0.9, d }, { c: PAL.slate, o: 0.25, d }, { c: PAL.ochre, o: 0.4, d: patch }],
  };
}

/** The golden ring with jewels (centre of the band at 0,0, about 30 wide), standing up, a big red stone on top. */
export function ring(s = 1) {
  const band = `M${-14 * s} 0A${14 * s} ${12 * s} 0 1 0 ${14 * s} 0A${14 * s} ${12 * s} 0 1 0 ${-14 * s} 0ZM${-9.5 * s} ${1 * s}A${9.5 * s} ${8 * s} 0 1 1 ${9.5 * s} ${1 * s}A${9.5 * s} ${8 * s} 0 1 1 ${-9.5 * s} ${1 * s}Z`;
  const red = dot(0, -14 * s, 5 * s);
  const blue = dot(-10 * s, -8.5 * s, 2.8 * s);
  const green = dot(10 * s, -8.5 * s, 2.8 * s);
  return {
    lines: [band, red],
    fine: [blue, green],
    washes: [
      { c: PAL.ochre, o: 1, d: band, rule: 'evenodd' },
      { c: PAL.red, o: 0.95, d: red },
      { c: PAL.sky, o: 1, d: blue },
      { c: PAL.slate, o: 0.3, d: blue },
      { c: PAL.green, o: 1, d: green },
    ],
    glints: [dot(-1.6 * s, -15.6 * s, 1.3 * s), dot(-9 * s, 6 * s, 1 * s)],
  };
}

/** The broken old cart wheel (centre 0,0, radius r): a wooden rim with a gap, spokes (one snapped), a hub, rusty nails. */
export function cartWheel(r = 50) {
  const rimOut = (a0, a1, rr) => `M${f(Math.cos(a0) * rr)} ${f(Math.sin(a0) * rr)}A${rr} ${rr} 0 1 1 ${f(Math.cos(a1) * rr)} ${f(Math.sin(a1) * rr)}`;
  const g0 = 1.0;
  const g1 = 0.55;
  const rim = `${rimOut(g0, g1, r)}L${f(Math.cos(g1) * (r - 8))} ${f(Math.sin(g1) * (r - 8))}A${r - 8} ${r - 8} 0 1 0 ${f(Math.cos(g0) * (r - 8))} ${f(Math.sin(g0) * (r - 8))}Z`;
  let spokes = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    const len = i === 1 ? r * 0.5 : r - 8;
    spokes += `M${f(Math.cos(a) * 7)} ${f(Math.sin(a) * 7)}L${f(Math.cos(a) * len)} ${f(Math.sin(a) * len)}`;
  }
  const hub = dot(0, 0, 8);
  const nails = [-2.2, -1.2, 2.6, 3.6].map((a) => dot(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4), 1.6)).join('');
  return {
    lines: [rim, hub],
    fine: [spokes, 'M17 30l3 -5l3 4'],
    washes: [{ c: PAL.terracotta, o: 0.6, d: rim + hub }, { c: PAL.grey, o: 0.5, d: rim }, { c: PAL.ink, o: 0.2, d: hub }],
    fills: [nails],
  };
}

/** A rusty old nail (head at 0,0, pointing down, about 30 long), a little bent. */
export function nail() {
  const d = 'M-1.6 2L1.6 2C2 10 3 18 6 26L4 27C0 19 -1.4 10 -1.6 2Z';
  const head = 'M-5 0L5 0L5 3L-5 3Z';
  return { lines: [d, head], washes: [{ c: PAL.terracotta, o: 0.9, d: d + head }, { c: PAL.ink, o: 0.35, d: d + head }] };
}

/**
 * The hollow yellow turnip cart (the bottom of its little wheels at 0,0), about 160 long and 86
 * tall: a fat yellow turnip lying on its side, its rosy round end and a tuft of leaves at the front
 * (right), its thin root curling up at the back, its top cut open and hollowed out like a little
 * boat, on two little wheels. Someone sits in it at TURNIP_SEAT (seat: true leaves out the back of
 * the hollow there; at: the seat's x); the mice's reins tie on at TURNIP_HITCH.
 */
export const TURNIP_SEAT = [0, -55];
export const TURNIP_HITCH = [66, -30];
export function turnip({ seat = false, at: sx = TURNIP_SEAT[0] } = {}) {
  const body = 'M-52 -58L58 -58C72 -52 72 -22 50 -12C28 -4 -8 -6 -32 -14C-50 -20 -62 -32 -70 -42C-66 -50 -60 -56 -52 -58Z';
  const lip = 'M-52 -58C-30 -50 30 -50 58 -58';
  // the back edge of the opening, as a row of points, with a gap where someone sits (at x = sx)
  const backPts = Array.from({ length: 23 }, (_, i) => {
    const t = i / 22;
    const x = (1 - t) ** 3 * -52 + 3 * (1 - t) ** 2 * t * -30 + 3 * (1 - t) * t * t * 40 + t ** 3 * 58;
    const y = (1 - t) ** 3 * -58 + 3 * (1 - t) ** 2 * t * -66 + 3 * (1 - t) * t * t * -66 + t ** 3 * -58;
    return [x, y];
  });
  const back = backPts
    .map(([x, y], i) => (seat && Math.abs(x - sx) < 22 ? null : `${i && !(seat && Math.abs(backPts[i - 1][0] - sx) < 22) ? 'L' : 'M'}${f(x)} ${f(y)}`))
    .filter(Boolean)
    .join('');
  const hollow = 'M-52 -58C-30 -50 30 -50 58 -58C40 -66 -30 -66 -52 -58Z';
  const tail = 'M-70 -42C-78 -44 -84 -50 -86 -60C-82 -54 -78 -52 -72 -50';
  const leaves = 'M56 -58C56 -72 64 -84 76 -88C74 -76 68 -66 62 -58ZM62 -56C70 -66 82 -70 94 -66C86 -58 76 -54 64 -52Z';
  const rosy = 'M40 -58L58 -58C72 -52 72 -22 50 -12C62 -26 60 -46 40 -58Z';
  const w1 = dot(-34, -11, 11);
  const w2 = dot(34, -11, 11);
  return {
    lines: [w1, w2, body, tail, leaves],
    fine: [lip, back, dot(-34, -11, 2.4), dot(34, -11, 2.4), 'M-40 -30C-20 -24 10 -24 34 -30', 'M-56 -40q-2 6 2 10', 'M66 -62l6 -10M70 -58l12 -6'],
    washes: [
      { c: PAL.ochre, o: 0.95, d: body },
      { c: PAL.rose, o: 0.7, d: rosy },
      { c: PAL.terracotta, o: 0.45, d: hollow },
      { c: PAL.ink, o: 0.2, d: hollow },
      { c: PAL.green, o: 1, d: leaves },
      { c: PAL.terracotta, o: 0.75, d: w1 + w2 },
    ],
  };
}

/**
 * The golden coach (the bottom of its wheels at 0,0), facing right, about 170 long and 166 tall: the
 * turnip grown into a great round golden coach, still a turnip, with a rosy top, three big leaves
 * and a curly root at the back, an arched sky-blue window, a red door, two big wheels and a shaft
 * reaching forward.
 */
export const COACH_SHAFT = [112, -48];
export function coach() {
  const body = 'M-60 -42C-80 -60 -76 -108 -44 -122C-24 -130 24 -130 44 -122C76 -108 80 -60 60 -42C40 -32 -40 -32 -60 -42Z';
  const cap = 'M-44 -122C-24 -130 24 -130 44 -122C58 -116 68 -106 73 -94C40 -104 -40 -104 -73 -94C-68 -106 -58 -116 -44 -122Z';
  const leaves = 'M-3 -127C-14 -142 -14 -158 -6 -168C3 -158 5 -142 1 -127ZM3 -126C10 -142 22 -150 36 -150C30 -138 18 -130 6 -124ZM-7 -126C-16 -137 -30 -142 -42 -138C-34 -129 -20 -124 -9 -123Z';
  const root = 'M-70 -56C-84 -56 -92 -64 -96 -78C-90 -70 -84 -66 -74 -64';
  const win = 'M-30 -72L-30 -90C-30 -102 -6 -102 -6 -90L-6 -72Z';
  const door = 'M4 -44L4 -88C4 -98 30 -98 30 -88L30 -44';
  const wheel = (cx, cy, r) => {
    let sp = '';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + 0.3;
      sp += `M${f(cx + Math.cos(a) * 4)} ${f(cy + Math.sin(a) * 4)}L${f(cx + Math.cos(a) * (r - 3))} ${f(cy + Math.sin(a) * (r - 3))}`;
    }
    return { rim: dot(cx, cy, r), hub: dot(cx, cy, 4), spokes: sp };
  };
  const w1 = wheel(-44, -26, 26);
  const w2 = wheel(48, -22, 22);
  const shaft = 'M60 -46C76 -48 94 -50 112 -48';
  return {
    lines: [w1.rim, w2.rim, root, body, win, door, leaves, shaft],
    fine: [w1.spokes, w2.spokes, w1.hub, w2.hub, 'M-30 -81L-6 -81', dot(24, -66, 2), 'M-73 -94C-40 -104 40 -104 73 -94', 'M-8 -150l4 10M18 -142l-8 8M-26 -136l10 4'],
    washes: [
      { c: PAL.ochre, o: 1, d: `${body}${win}`, rule: 'evenodd' },
      { c: PAL.rose, o: 0.45, d: cap },
      { c: PAL.terracotta, o: 0.18, d: 'M-60 -42C-80 -60 -76 -108 -44 -122C-30 -128 -44 -100 -44 -80C-44 -60 -40 -44 -36 -36C-44 -36 -54 -38 -60 -42Z' },
      { c: PAL.sky, o: 0.95, d: win },
      { c: PAL.red, o: 0.6, d: `${door}Z` },
      { c: PAL.green, o: 1, d: leaves },
      { c: PAL.ochre, o: 0.85, d: `${w1.rim}${w2.rim}` },
      { c: PAL.terracotta, o: 0.3, d: `${w1.rim}${w2.rim}` },
    ],
    glints: ['M-54 -98C-60 -86 -60 -72 -58 -62C-55 -74 -54 -86 -54 -98Z', dot(42, -82, 1.8), dot(-18, -86, 1.4), dot(50, -60, 1.2)],
  };
}

/** A white horse (hooves on y = 0) facing right, prancing: Cinderella's horse, but white, with a pale grey mane. */
export function whiteHorse() {
  const h = greyHorse();
  return {
    ...h,
    washes: h.washes.map((w) => {
      if (w.c === PAL.grey) return { ...w, o: 0.22 };
      if (w.c === PAL.slate && w.o === 0.25) return { ...w, o: 0.12 };
      if (w.c === PAL.slate && w.o === 0.9) return { ...w, c: PAL.grey, o: 0.8 };
      return w;
    }),
    whites: [],
  };
}
