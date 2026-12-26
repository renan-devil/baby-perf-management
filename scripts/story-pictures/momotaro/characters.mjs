import { PAL } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { dog as bremenDog } from '../bremen-town-musicians/characters.mjs';
import { monkey as crocMonkey } from '../monkey-and-crocodile/characters.mjs';

// Momotaro, the Peach Boy: Momotaro (a baby and a big boy), the old man and the old woman, the Dog,
// the Monkey, the Pheasant, the Ogre King, the giant peach, the dumplings and the treasure cart,
// shared by the five pictures. Each is drawn once here and placed in each picture with a transform
// (place). The build only draws files named <n>.mjs, so this file is not a picture. Standing people
// have their feet at y = 0 and look at us; animals face right (flip with scale(-1 1)).
// The Dog comes from the Bremen Town Musicians and the Monkey from the Monkey and the Crocodile.

export { compose, place, merge, dot, oval, limb, at } from '../stone-soup/characters.mjs';

/** The Dog: the friendly ochre dog of the Bremen Town Musicians, facing right, feet at y = 0. */
export const dog = ({ mouth = 'smile' } = {}) => bremenDog({ pose: 'stand', mouth });

// The Monkey: the little terracotta monkey of the Monkey and the Crocodile (seat at 0,0). Extra poses
// for this story: 'walk' (standing on his feet at y = 18, one arm swinging up, tail curled high) and
// 'wave' (sitting, one arm waving).
export const MONKEY = {
  walk: {
    arms: [[[-8, -19, 4], [-14, -11, 3.6], [-15, -2, 3.4]], [[8, -19, 4], [16, -27, 3.6], [19, -38, 3.4]]],
    legs: [[[-6, -3, 5], [-9, 7, 4], [-12, 17, 3.6]], [[6, -3, 5], [10, 7, 4], [14, 16, 3.6]]],
    tail: [[-7, -3, 3.4], [-20, -4, 3], [-30, -12, 2.8], [-32, -24, 2.6], [-26, -30, 2.4], [-21, -26, 2.2], [-24, -21, 2]],
  },
  wave: {
    arms: [[[-8, -19, 4], [-14, -12, 3.6], [-13, -3, 3.4]], [[8, -19, 4], [16, -28, 3.6], [20, -40, 3.4]]],
    legs: [[[-6, -3, 5], [-12, 3, 4], [-13, 11, 3.6]], [[6, -3, 5], [12, 3, 4], [13, 11, 3.6]]],
    tail: [[7, -3, 3.4], [20, 4, 3], [26, 16, 2.8], [22, 26, 2.6], [15, 26, 2.4], [15, 20, 2.2], [19, 19, 2]],
  },
};
export const monkey = ({ mood = 'happy', pose = MONKEY.walk } = {}) => crocMonkey({ mood, pose });

/** A peach (pink with a golden blush, a crease and a green leaf), centred on (x, y), radius r. */
export function peachShape(x, y, r) {
  return `M${f(x)} ${f(y - r)}C${f(x + r * 0.3)} ${f(y - r * 1.12)} ${f(x + r)} ${f(y - r * 0.9)} ${f(x + r)} ${f(y)}C${f(x + r)} ${f(y + r * 0.7)} ${f(x + r * 0.5)} ${f(y + r)} ${f(x)} ${f(y + r)}C${f(x - r * 0.5)} ${f(y + r)} ${f(x - r)} ${f(y + r * 0.7)} ${f(x - r)} ${f(y)}C${f(x - r)} ${f(y - r * 0.9)} ${f(x - r * 0.3)} ${f(y - r * 1.12)} ${f(x)} ${f(y - r)}Z`;
}
export function peach(r = 10, { leaf = true, ink = 'fine' } = {}) {
  const body = peachShape(0, 0, r);
  const crease = `M0 ${f(-r)}C${f(-r * 0.3)} ${f(-r * 0.3)} ${f(-r * 0.25)} ${f(r * 0.4)} ${f(-r * 0.05)} ${f(r * 0.8)}`;
  const lf = `M0 ${f(-r)}C${f(r * 0.2)} ${f(-r * 1.5)} ${f(r * 0.7)} ${f(-r * 1.6)} ${f(r * 0.95)} ${f(-r * 1.45)}C${f(r * 0.7)} ${f(-r * 1.1)} ${f(r * 0.3)} ${f(-r * 1)} 0 ${f(-r)}Z`;
  const out = {
    lines: [],
    fine: [crease],
    washes: [
      { c: PAL.rose, o: 0.8, d: body },
      { c: PAL.ochre, o: 0.55, d: `M${f(r * 0.15)} ${f(r * 0.95)}C${f(r * 0.7)} ${f(r * 0.8)} ${f(r)} ${f(r * 0.3)} ${f(r * 0.95)} ${f(-r * 0.2)}C${f(r * 0.6)} ${f(r * 0.1)} ${f(r * 0.3)} ${f(r * 0.5)} ${f(r * 0.15)} ${f(r * 0.95)}Z` },
    ],
  };
  out[ink].push(body);
  if (leaf) {
    out.fine.push(lf);
    out.washes.push({ c: PAL.green, o: 0.8, d: lf });
  }
  return out;
}

/**
 * Eyes and mouth shared by the faces: eyes at (±ex, ey), mouth at my. mood: 'happy' (open eyes, big
 * smile), 'laugh' (eyes squeezed shut, mouth wide open), 'wow' (eyes wide, mouth a small "o"),
 * 'sorry' (eyes shut, brows up in the middle, mouth turned down). look moves the pupils sideways.
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 5, look = 0, brows = true }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 9} ${w} ${my + 9} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(`M${-ex - 3} ${ey}q3 -3.4 6 0M${ex - 3} ${ey}q3 -3.4 6 0`, mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'sorry') {
    fine.push(
      `M${-ex - 3} ${ey}q3 3 6 0M${ex - 3} ${ey}q3 3 6 0`,
      `M${-w} ${my + 2}q${w} -5 ${2 * w} 0`,
    );
    if (brows) fine.push(`M${-ex - 4} ${ey - 5}L${-ex + 3} ${ey - 8}M${ex + 4} ${ey - 5}L${ex - 3} ${ey - 8}`);
  } else {
    const rr = mood === 'wow' ? r + 0.5 : r;
    fills.push(dot(-ex + look, ey, rr), dot(ex + look, ey, rr));
    glints.push(dot(-ex + look - 0.5, ey - 0.6, 0.55), dot(ex + look - 0.5, ey - 0.6, 0.55));
    if (mood === 'wow') {
      fills.push(dot(0, my + 1, 2.4));
      if (brows) fine.push(`M${-ex - 3} ${ey - 6}q3 -3 6 0M${ex - 3} ${ey - 6}q3 -3 6 0`);
    } else fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.6, hand = 4.6) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.55, d: h }] };
}

/** Where the hand at the end of an arm centreline is. */
export const handAt = (pts) => pts[pts.length - 1].slice(0, 2);

// ---------------------------------------------------------------------------------------------
// Momotaro's head (centre of the face at 0,0): black hair with a little topknot, a white headband
// with a pink peach on the front and two ties flying out on the right, rosy cheeks.
const moFace = 'M-14 -7C-15 4 -8 15 0 15C8 15 15 4 14 -7';
const moHair = 'M-15.2 -11C-16 -19 -9 -24 0 -24C9 -24 16 -19 15.2 -11';
const moBand = 'M-15.6 -12C-6 -15 6 -15 15.6 -12L15.2 -6.5C6 -9.5 -6 -9.5 -15.2 -6.5Z';
const moKnot = oval(0, -27.5, 5, 4);
const moTies = 'M15 -11C21 -14 25 -11 31 -15C29 -10 23 -7 15.2 -8ZM15.2 -8C20 -5 23 -2 29 -3C26 1 20 0 15 -6.5Z';
const moEars = 'M-14 -3c-4 -1 -5 6 -0.6 6.4M14 -3c4 -1 5 6 0.6 6.4';
export function momoHead({ mood = 'happy', look = 0 } = {}) {
  const m = faceMarks({ mood, ex: 5.5, ey: -0.5, my: 7.5, w: 4.5, look });
  const emblem = peachShape(0, -10.6, 2.4);
  return {
    lines: [moFace, moHair, moKnot],
    fine: [moBand, moTies, moEars, emblem, 'M-3 -24.5l1 -4M3 -24.5l-1 -4', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.32, d: `${moFace}C10 -10 -10 -10 -14 -7Z${moEars}` },
      { c: PAL.ink, o: 0.62, d: `M-15.2 -11.5C-16 -19 -9 -24 0 -24C9 -24 16 -19 15.2 -11.5C6 -14.6 -6 -14.6 -15.2 -11.5Z${moKnot}` },
      { c: PAL.rose, o: 0.95, d: emblem },
      { c: PAL.rose, o: 0.6, d: dot(-9, 5, 2.6) + dot(9, 5, 2.6) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

// Momotaro grown big (feet at 0,0), about 150 tall: a sky-blue tunic crossed at the collar, a red
// sash, bare legs and straw sandals. Head at (0, -120), 1.15 times bigger. arms: two limb centrelines
// from the shoulders (±19, -96). legs: 'stand' or 'march' (striding to the right).
export const MO_HEAD = [0, -120];
export const MO_ARMS = {
  down: [
    [[-19, -96, 10], [-25, -82, 9], [-28, -68, 9], [-28, -60, 9]],
    [[19, -96, 10], [25, -82, 9], [28, -68, 9], [28, -60, 9]],
  ],
};
const MO_LEGS = {
  stand: [
    [[-9, -42, 9], [-10, -22, 8], [-10, -6, 7.5]],
    [[9, -42, 9], [10, -22, 8], [10, -6, 7.5]],
  ],
  march: [
    [[-9, -42, 9], [-14, -22, 8], [-18, -6, 7.5]],
    [[9, -42, 9], [18, -28, 8], [20, -10, 7.5]],
  ],
};
export function momotaro({ mood = 'happy', look = 0, tilt = 0, arms = MO_ARMS.down, legs = 'stand' } = {}) {
  const tunicFill =
    'M-10 -104C-20 -102 -23 -94 -23 -84C-24 -70 -26 -56 -28 -42C-10 -38 10 -38 28 -42C26 -56 24 -70 23 -84C23 -94 20 -102 10 -104Z';
  const tunic = 'M-10 -104C-20 -102 -23 -94 -23 -84C-24 -70 -26 -56 -28 -42C-10 -38 10 -38 28 -42C26 -56 24 -70 23 -84C23 -94 20 -102 10 -104';
  const collar = 'M-10 -104L5 -80M10 -104L-1 -88';
  const sash = 'M-24 -74C-8 -71 8 -71 24 -74L24.5 -64C8 -61 -8 -61 -24.5 -64Z';
  const legPts = MO_LEGS[legs];
  const legD = legPts.map((p) => limb(p));
  const feet = legPts.map((p) => {
    const [x, y] = p[p.length - 1];
    return `M${f(x - 7)} ${f(y + 1)}C${f(x - 8)} ${f(y + 7)} ${f(x + 9)} ${f(y + 7)} ${f(x + 9)} ${f(y + 2)}`;
  });
  const parts = arms.map((a) => arm(a, PAL.sky, 0.7, 5));
  const head = place(momoHead({ mood, look }), `translate(${MO_HEAD[0]} ${MO_HEAD[1]}) rotate(${tilt}) scale(1.15)`);
  return merge(
    {
      lines: [...legD, ...feet, tunic],
      fine: [collar, sash, 'M-12 -56q2 6 1 10M14 -58q-1 7 1 13'],
      washes: [
        { c: PAL.rose, o: 0.4, d: legD.map((d) => `${d}Z`).join('') },
        { c: PAL.ochre, o: 0.8, d: feet.map((d) => `${d}Z`).join('') },
        { c: PAL.sky, o: 0.7, d: tunicFill },
        { c: PAL.red, o: 0.82, d: sash },
      ],
      whites: ['M-10 -104L5 -80L9 -86L-1 -100Z'],
    },
    ...parts,
    head,
  );
}

// Baby Momotaro (the middle of his tummy at 0,0), about 70 tall with his arms up: a round rosy
// baby in a little red bib, a curl of black hair, legs kicking.
export function baby({ mood = 'laugh' } = {}) {
  const body = 'M-15 -2C-16 -12 -9 -16 0 -16C9 -16 16 -12 15 -2C15 10 9 17 0 17C-9 17 -15 10 -15 -2Z';
  const bib = 'M0 -13C4 -9 9 -5 10 0C10 6 5 11 0 13C-5 11 -10 6 -10 0C-9 -5 -4 -9 0 -13Z';
  const arms = [
    limb([[-11, -9, 7.5], [-19, -18, 7], [-25, -32, 6.5]]),
    limb([[11, -9, 7.5], [19, -18, 7], [25, -32, 6.5]]),
  ];
  const legs = [limb([[-8, 12, 8], [-16, 20, 7.5], [-24, 22, 7]]), limb([[8, 12, 8], [15, 22, 7.5], [16, 31, 7]])];
  const hands = dot(-25, -33, 4) + dot(25, -33, 4);
  const headC = [0, -28];
  const headD = 'M-13 -28C-13 -37 -7 -42 0 -42C7 -42 13 -37 13 -28C13 -19 7 -14 0 -14C-7 -14 -13 -19 -13 -28Z';
  const m = faceMarks({ mood, ex: 5, ey: headC[1] - 1, my: headC[1] + 5, w: 4 });
  return {
    lines: [...legs, ...arms, body, headD],
    fine: [hands, bib, 'M-2 -41C-3 -46 2 -48 4 -45C5 -43 3 -42 2 -43', 'M-23 22l2 2M-20 23l1 2M15 30l-1 2M18 30l0 2', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.45, d: `${body}${legs.map((d) => `${d}Z`).join('')}` },
      { c: PAL.rose, o: 0.45, d: `${arms.map((d) => `${d}Z`).join('')}${hands}` },
      { c: PAL.rose, o: 0.4, d: headD },
      { c: PAL.red, o: 0.82, d: bib },
      { c: PAL.ochre, o: 0.55, d: peachShape(0, 1, 3.6) },
      { c: PAL.rose, o: 0.7, d: dot(-8, headC[1] + 4, 2.4) + dot(8, headC[1] + 4, 2.4) },
      { c: PAL.ink, o: 0.6, d: 'M-2 -41C-3 -46 2 -48 4 -45C5 -43 3 -42 2 -43Z' },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

// ---------------------------------------------------------------------------------------------
// The old woman's head (centre of the face at 0,0): grey hair in a bun with a red hairpin, rosy
// cheeks, little smile lines.
const owFace = 'M-13 -5C-14 6 -8 15 0 15C8 15 14 6 13 -5';
const owHair = 'M-14 -3C-16 -16 -9 -22 0 -22C9 -22 16 -16 14 -3C11 -10 4 -12 0 -9C-4 -12 -11 -10 -14 -3Z';
const owBun = oval(0, -25, 8, 5.5);
export function oldWomanHead({ mood = 'happy', look = 0 } = {}) {
  const m = faceMarks({ mood, ex: 5.2, ey: 0, my: 7.5, w: 4.5, look });
  return {
    lines: [owFace, owHair, owBun],
    fine: ['M-9 -26l18 -4', 'M-13 1l-2 -1M13 1l2 -1', 'M-2 -18q2 3 4 0', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.32, d: `${owFace}C10 -10 -10 -10 -13 -5Z` },
      { c: PAL.grey, o: 0.75, d: owHair + owBun },
      { c: PAL.red, o: 0.9, d: 'M-9 -26L9 -30L9.5 -28.5L-8.5 -24.5Z' },
      { c: PAL.rose, o: 0.6, d: dot(-8.5, 6, 2.6) + dot(8.5, 6, 2.6) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

// The old woman (feet at 0,0), about 135 tall: a long green kimono with a wide red sash. Head at
// (0, -112), 1.1 times bigger. arms: two limb centrelines from the shoulders (±18, -92).
export const OW_HEAD = [0, -112];
export const OW_ARMS = {
  down: [
    [[-18, -92, 11], [-23, -78, 10], [-25, -64, 10], [-25, -56, 10]],
    [[18, -92, 11], [23, -78, 10], [25, -64, 10], [25, -56, 10]],
  ],
};
export function oldWoman({ mood = 'happy', look = 0, tilt = 0, arms = OW_ARMS.down } = {}) {
  const robe = 'M-9 -98C-19 -96 -22 -88 -22 -78C-23 -54 -25 -30 -27 -6C-10 -3 10 -3 27 -6C25 -30 23 -54 22 -78C22 -88 19 -96 9 -98';
  const collar = 'M-9 -98L4 -76M9 -98L-1 -84';
  const obi = 'M-22.4 -72C-8 -69 8 -69 22.4 -72L23 -58C8 -55 -8 -55 -23 -58Z';
  const feet = 'M-15 -5C-19 0 -15 2 -9 2L-4 2L-4 -4M15 -5C19 0 15 2 9 2L4 2L4 -4';
  const parts = arms.map((a) => arm(a, PAL.green, 0.66, 4.6));
  const head = place(oldWomanHead({ mood, look }), `translate(${OW_HEAD[0]} ${OW_HEAD[1]}) rotate(${tilt}) scale(1.1)`);
  return merge(
    {
      lines: [robe, feet],
      fine: [collar, obi, 'M0 -55L-2 -6', 'M-12 -40q2 8 0 16M14 -44q-1 8 1 16'],
      washes: [
        { c: PAL.green, o: 0.66, d: `${robe}Z` },
        { c: PAL.red, o: 0.8, d: obi },
        { c: PAL.terracotta, o: 0.8, d: 'M-15 -5C-19 0 -15 2 -9 2L-4 2L-4 -4ZM15 -5C19 0 15 2 9 2L4 2L4 -4Z' },
      ],
      whites: ['M-9 -98L4 -76L8 -82L-1 -95Z'],
    },
    ...parts,
    head,
  );
}

// The old man's head (centre of the face at 0,0): bald and shiny, grey tufts over the ears, bushy
// grey eyebrows, a moustache and a long pointed grey beard.
const omFace = 'M-13 -8C-14 5 -8 13 0 13C8 13 14 5 13 -8';
const omTop = 'M-13 -8C-14 -18 -8 -23 0 -23C8 -23 14 -18 13 -8';
const omTufts = 'M-12.5 -9C-19 -10 -20 -1 -14.5 3C-17 -2 -15 -6 -12.5 -5ZM12.5 -9C19 -10 20 -1 14.5 3C17 -2 15 -6 12.5 -5Z';
const omBeard = 'M-10 6C-11 18 -5 28 0 34C5 28 11 18 10 6C6 10 -6 10 -10 6Z';
export function oldManHead({ mood = 'happy', look = 0 } = {}) {
  const m = faceMarks({ mood, ex: 5.2, ey: -2, my: 8.5, w: 3.5, look, brows: false });
  return {
    lines: [omFace, omTop],
    fine: [omTufts, omBeard, 'M-8 -8q3 -2 6 0M2 -8q3 -2 6 0', 'M-7 5q3.5 -3 7 0q3.5 -3 7 0', 'M-3 16l1 8M3 16l-1 8M0 18l0 10', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.32, d: `${omFace}${omTop}Z` },
      { c: PAL.grey, o: 0.6, d: omTufts },
      { c: PAL.grey, o: 0.35, d: omBeard },
      { c: PAL.rose, o: 0.6, d: dot(-9, 3, 2.4) + dot(9, 3, 2.4) },
      { c: PAL.rose, o: 0.7, d: dot(0, 2, 2.6) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: [...m.glints, 'M-6 -19C-3 -21 1 -21 3 -20C0 -19 -3 -18 -6 -19Z'],
  };
}

// The old man (feet at 0,0), about 145 tall: a long terracotta kimono with a narrow ochre sash. Head
// at (0, -118), 1.1 times bigger. arms: two limb centrelines from the shoulders (±19, -98).
export const OM_HEAD = [0, -118];
export const OM_ARMS = {
  down: [
    [[-19, -98, 11], [-24, -84, 10], [-26, -70, 10], [-26, -62, 10]],
    [[19, -98, 11], [24, -84, 10], [26, -70, 10], [26, -62, 10]],
  ],
};
export function oldMan({ mood = 'happy', look = 0, tilt = 0, arms = OM_ARMS.down } = {}) {
  const robe = 'M-9 -104C-20 -102 -23 -94 -23 -84C-24 -58 -25 -32 -26 -6C-10 -3 10 -3 26 -6C25 -32 24 -58 23 -84C23 -94 20 -102 9 -104';
  const collar = 'M-9 -104L5 -82M9 -104L-1 -90';
  const sash = 'M-23.5 -72C-8 -69 8 -69 23.5 -72L23.7 -65C8 -62 -8 -62 -23.7 -65Z';
  const feet = 'M-15 -5C-19 0 -15 2 -9 2L-4 2L-4 -4M15 -5C19 0 15 2 9 2L4 2L4 -4';
  const parts = arms.map((a) => arm(a, PAL.terracotta, 0.62, 4.8));
  const head = place(oldManHead({ mood, look }), `translate(${OM_HEAD[0]} ${OM_HEAD[1]}) rotate(${tilt}) scale(1.1)`);
  return merge(
    {
      lines: [robe, feet],
      fine: [collar, sash, 'M0 -62L-1 -6', 'M-12 -44q2 8 0 16M14 -48q-1 8 1 16'],
      washes: [
        { c: PAL.terracotta, o: 0.62, d: `${robe}Z` },
        { c: PAL.ochre, o: 0.9, d: sash },
        { c: PAL.slate, o: 0.7, d: 'M-15 -5C-19 0 -15 2 -9 2L-4 2L-4 -4ZM15 -5C19 0 15 2 9 2L4 2L4 -4Z' },
      ],
      whites: ['M-9 -104L5 -82L9 -88L-1 -101Z'],
    },
    ...parts,
    head,
  );
}

// ---------------------------------------------------------------------------------------------
// The Pheasant (feet at 0,0, facing right), about 56 tall and 95 long with its tail: a green body
// and neck, a red face, terracotta wings and a long ochre tail with ink bars. pose 'walk' or 'fly'
// (a wing raised high, the feet tucked in).
export function pheasant({ pose = 'walk' } = {}) {
  const body = 'M-16 -20C-14 -34 2 -38 14 -32C20 -28 20 -18 12 -14C2 -10 -10 -12 -16 -20Z';
  const neck = 'M10 -31C12 -40 14 -48 18 -52C22 -57 31 -56 31 -50C31 -46 27 -45 25 -41C23 -36 21 -31 19 -27';
  const wing = pose === 'fly' ? 'M-10 -30C-20 -42 -22 -60 -16 -76C-11 -72 -8 -70 -6 -68C-4 -73 -1 -75 3 -76C4 -70 4 -66 4 -64C7 -67 10 -68 13 -67C13 -60 13 -56 12 -52C14 -53 16 -53 18 -52C16 -42 14 -36 10 -30C4 -27 -4 -27 -10 -30Z' : 'M-10 -27C-2 -32 8 -30 12 -24C6 -19 -4 -18 -12 -21Z';
  const tail = 'M-14 -24C-30 -30 -48 -36 -66 -44C-54 -32 -34 -22 -15 -16Z';
  const face = 'M22 -54C25 -56 29 -54 28 -50C27 -47 24 -46 22 -48C21 -50 21 -52 22 -54Z';
  const beak = 'M30.5 -52L36 -49.5L30.5 -48';
  const legs = pose === 'fly' ? 'M2 -12L-6 -6M6 -12L-2 -5' : 'M2 -12L0 0M-4 0L4 0M10 -13L12 0M8 0L16 0';
  return {
    lines: [tail, body, neck, wing],
    fine: [face, beak, legs, 'M-26 -26l-2 6M-36 -30l-2 6M-46 -34l-2 6M-56 -38l-2 5', pose === 'fly' ? 'M-8 -40q8 -4 18 -2M-12 -54q8 -4 20 -4' : 'M-4 -26q6 -2 12 1M-6 -23q7 -1 13 1'],
    washes: [
      { c: PAL.ochre, o: 0.8, d: tail },
      { c: PAL.green, o: 0.8, d: `${body}${neck}C16 -28 12 -30 10 -31Z` },
      { c: PAL.terracotta, o: 0.75, d: wing },
      { c: PAL.red, o: 0.9, d: face },
      { c: PAL.ochre, o: 0.9, d: `${beak}Z` },
    ],
    fills: [dot(26, -51, 1.4)],
    glints: [dot(25.6, -51.5, 0.45)],
  };
}

// ---------------------------------------------------------------------------------------------
// The Ogre King's head (centre of the face at 0,0): big, round and red, two little ochre horns, a
// small golden crown between them, pointy ears, bushy slate eyebrows, a round nose (with a rosy bump
// from the Pheasant), and two little white tusks. Comical, not scary.
const ogHead = 'M-26 -2C-27 -18 -14 -27 0 -27C14 -27 27 -18 26 -2C26 14 14 22 0 22C-14 22 -26 14 -26 -2Z';
const ogHorns = 'M-20 -18L-27 -36L-11 -24M11 -24L27 -36L20 -18';
const ogCrown = 'M-6 -26.5L-6.5 -34L-3 -30.5L0 -36.5L3 -30.5L6.5 -34L6 -26.5C3 -27.5 -3 -27.5 -6 -26.5Z';
const ogEars = 'M-25 -6L-35 -12L-26 4M25 -6L35 -12L26 4';
// down: how far the eyes, nose and mouth slide down the face (a head bent forward in a bow).
export function ogreHead({ mood = 'sorry', down = 0 } = {}) {
  const y = down;
  const m = faceMarks({ mood, ex: 10, ey: -6 + y, my: 12 + y * 0.6, w: 7, r: 2.4, brows: false });
  const nose = oval(0, 4 + y * 0.8, 6, 5);
  const ty = 12 + y * 0.6;
  const tusks = `M-6 ${ty}L-5 ${ty - 5}L-3 ${ty}M3 ${ty}L5 ${ty - 5}L6 ${ty}`;
  const by = y * 0.9;
  const brows = `M-17 ${-12 + by}C-14 ${-15 + by} -9 ${-16 + by} -5 ${-16 + by}M17 ${-12 + by}C14 ${-15 + by} 9 ${-16 + by} 5 ${-16 + by}`;
  const browFill = `M-17 ${-12 + by}C-14 ${-15 + by} -9 ${-16 + by} -5 ${-16 + by}L-5 ${-13.5 + by}C-9 ${-13.5 + by} -13 ${-12.5 + by} -16 ${-10 + by}ZM17 ${-12 + by}C14 ${-15 + by} 9 ${-16 + by} 5 ${-16 + by}L5 ${-13.5 + by}C9 ${-13.5 + by} 13 ${-12.5 + by} 16 ${-10 + by}Z`;
  const tear = `M-15 ${-1 + y}C-18 ${4 + y} -17 ${7 + y} -14.5 ${7 + y}C-12 ${7 + y} -12 ${4 + y} -15 ${-1 + y}Z`;
  const sorry = mood === 'sorry';
  return {
    lines: [ogEars, ogHead, ogHorns],
    fine: [ogCrown, nose, tusks, brows, ...(sorry ? [tear] : []), ...m.fine],
    washes: [
      { c: PAL.red, o: 0.62, d: `${ogHead}M-25 -6L-35 -12L-26 4ZM25 -6L35 -12L26 4Z` },
      { c: PAL.ochre, o: 0.85, d: 'M-20 -18L-27 -36L-11 -24ZM11 -24L27 -36L20 -18Z' },
      { c: PAL.ochre, o: 0.95, d: ogCrown },
      { c: PAL.red, o: 0.5, d: nose },
      { c: PAL.rose, o: 0.9, d: dot(2, 1 + y * 0.8, 2.4) },
      { c: PAL.slate, o: 0.8, d: browFill },
      ...(sorry ? [{ c: PAL.sky, o: 0.95, d: tear }] : []),
      ...m.washes,
    ],
    whites: [`M-6 ${ty}L-5 ${ty - 5}L-3 ${ty}ZM3 ${ty}L5 ${ty - 5}L6 ${ty}Z`],
    fills: m.fills,
    glints: [...m.glints, dot(-2, 1.5 + y * 0.8, 1)],
  };
}

// The Ogre King (feet at 0,0), about 170 tall, round as a barrel: red skin, a tiger-striped ochre
// loincloth, short thick legs. pose 'bow': head bent forward and down, hands pressed together, a
// tear; 'stand': head up, arms down.
export function ogre({ pose = 'bow', mood = 'sorry' } = {}) {
  const belly = 'M-30 -108C-48 -104 -56 -82 -56 -62C-56 -40 -44 -26 -28 -22L28 -22C44 -26 56 -40 56 -62C56 -82 48 -104 30 -108';
  const cloth = 'M-50 -42C-24 -32 24 -32 50 -42L40 -18C14 -12 -14 -12 -40 -18Z';
  const stripes = 'M-36 -35l4 12M-22 -32l3 14M-8 -31l2 15M8 -31l-1 15M22 -32l-3 14M36 -35l-4 12';
  const legs = [limb([[-20, -20, 20], [-21, -10, 19], [-22, -4, 19]]), limb([[20, -20, 20], [21, -10, 19], [22, -4, 19]])];
  const feet = 'M-34 -4C-36 2 -10 3 -10 -4M34 -4C36 2 10 3 10 -4';
  const arms =
    pose === 'bow'
      ? [
          limb([[-44, -94, 16], [-48, -74, 14], [-30, -64, 13], [-10, -70, 12]]),
          limb([[44, -94, 16], [48, -74, 14], [30, -64, 13], [10, -70, 12]]),
        ]
      : [limb([[-46, -92, 16], [-58, -70, 14], [-60, -48, 13]]), limb([[46, -92, 16], [58, -70, 14], [60, -48, 13]])];
  const hands =
    pose === 'bow'
      ? 'M-9 -80C-3 -84 3 -84 9 -80C12 -72 8 -62 0 -62C-8 -62 -12 -72 -9 -80Z'
      : dot(-60, -46, 8) + dot(60, -46, 8);
  const head = pose === 'bow' ? place(ogreHead({ mood, down: 7 }), 'translate(4 -110) rotate(10) scale(1.05)') : place(ogreHead({ mood }), 'translate(0 -130)');
  // in a bow, little curved marks on each side show the head going down
  const extra = pose === 'bow' ? { fine: ['M-48 -150C-54 -140 -54 -128 -50 -118M-50 -118l-5 -3M-50 -118l1 -6', 'M56 -146C62 -136 62 -124 58 -114M58 -114l5 -3M58 -114l-1 -6'] } : {};
  return merge(
    {
      lines: [...legs, feet, belly, ...arms, hands],
      fine: [cloth, stripes, 'M-3 -52q3 3 6 0', 'M-30 -96q10 4 20 2'],
      washes: [
        { c: PAL.red, o: 0.6, d: `${belly}C14 -112 -14 -112 -30 -108Z` },
        { c: PAL.red, o: 0.6, d: `${legs.map((d) => `${d}Z`).join('')}` },
        { c: PAL.red, o: 0.6, d: `${arms.map((d) => `${d}Z`).join('')}${hands}` },
        { c: PAL.ochre, o: 0.85, d: cloth },
        { c: PAL.slate, o: 0.6, d: 'M-34 -4C-36 2 -10 3 -10 -4ZM34 -4C36 2 10 3 10 -4Z' },
      ],
    },
    head,
    extra,
  );
}

// ---------------------------------------------------------------------------------------------
/** A round millet dumpling centred on (0,0), radius r. */
export function dumpling(r = 5) {
  const d = dot(0, 0, r);
  return { lines: [d], washes: [{ c: PAL.ochre, o: 0.5, d }], glints: [dot(-r * 0.35, -r * 0.35, r * 0.25)] };
}

/** The bag of dumplings: a sky-blue cloth bundle with white spots, knotted on top; bottom at (0,0), about 32 wide. */
export function bag() {
  const body = 'M-15 -18C-20 -12 -19 -2 -12 0C-4 2 4 2 12 0C19 -2 20 -12 15 -18C8 -22 -8 -22 -15 -18Z';
  const knot = 'M-4 -21C-9 -26 -11 -32 -7 -33C-4 -32 -2 -26 0 -22C2 -26 4 -32 7 -33C11 -32 9 -26 4 -21Z';
  const spots = dot(-8, -10, 1.8) + dot(2, -14, 1.8) + dot(9, -6, 1.8) + dot(-2, -5, 1.8);
  return {
    lines: [body],
    fine: [knot, 'M-6 -19q6 3 12 0'],
    washes: [{ c: PAL.sky, o: 0.8, d: body + knot }],
    whites: [spots],
  };
}

/** Momotaro's banner: a pole standing on (0,0), about 130 tall, with a white banner and a peach on it. */
export function banner(h = 130) {
  const pole = limb([[0, 0, 3.4], [0, -h * 0.5, 3.4], [0, -h, 3.4]]);
  const top = -h + 6;
  const cloth = `M2 ${top}L28 ${top}C30 ${top + 18} 26 ${top + 34} 29 ${top + 54}L2 ${top + 54}`;
  const bar = `M-3 ${top}L31 ${top}`;
  return merge(
    {
      lines: [pole, cloth, bar],
      washes: [{ c: PAL.terracotta, o: 0.7, d: `${pole}Z` }],
    },
    place(peach(8, { leaf: true }), `translate(15 ${top + 30})`),
  );
}

/** The giant peach split in two, the halves rocked apart; the bottom of the crack at (0,0). R is its radius. */
export function bigPeach(R = 50) {
  const half = (s) => {
    const outer = `M0 ${-R}C${-R * 0.3 * s} ${-R * 1.12} ${-R * s} ${-R * 0.9} ${-R * s} 0C${-R * s} ${R * 0.7} ${-R * 0.5 * s} ${R} 0 ${R}`;
    const cut = `M0 ${R}L${-5 * s} ${R * 0.6}L${4 * s} ${R * 0.25}L${-5 * s} ${-R * 0.1}L${4 * s} ${-R * 0.45}L${-3 * s} ${-R * 0.75}L0 ${-R}`;
    const fill = `${outer}L${-5 * s} ${R * 0.6}L${4 * s} ${R * 0.25}L${-5 * s} ${-R * 0.1}L${4 * s} ${-R * 0.45}L${-3 * s} ${-R * 0.75}Z`;
    const blush = `M${-R * 0.15 * s} ${R * 0.9}C${-R * 0.7 * s} ${R * 0.8} ${-R * 0.95 * s} ${R * 0.3} ${-R * 0.9 * s} ${-R * 0.25}C${-R * 0.55 * s} ${R * 0.2} ${-R * 0.35 * s} ${R * 0.55} ${-R * 0.15 * s} ${R * 0.9}Z`;
    const rim = `M${2 * s} ${R * 0.95}L${-9 * s} ${R * 0.6}L${-2 * s} ${R * 0.25}L${-11 * s} ${-R * 0.1}L${-2 * s} ${-R * 0.45}L${-9 * s} ${-R * 0.75}L${-1 * s} ${-R * 0.98}L${-3 * s} ${-R * 0.75}L${4 * s} ${-R * 0.45}L${-5 * s} ${-R * 0.1}L${4 * s} ${R * 0.25}L${-5 * s} ${R * 0.6}Z`;
    return {
      lines: [outer],
      fine: [cut, `M${-R * 0.55 * s} ${-R * 0.5}q${-6 * s} 8 ${-4 * s} 18`],
      washes: [
        { c: PAL.rose, o: 0.8, d: fill },
        { c: PAL.ochre, o: 0.55, d: blush },
        { c: PAL.ochre, o: 0.85, d: rim },
      ],
    };
  };
  const leaf = 'M0 0C6 -12 18 -16 28 -12C22 -2 10 2 0 0Z';
  return merge(
    place(half(1), `translate(-8 ${-R}) rotate(-14 0 ${R})`),
    place(half(-1), `translate(8 ${-R}) rotate(14 0 ${R})`),
    place({ fine: [leaf, 'M2 -1C10 -6 18 -9 26 -11'], washes: [{ c: PAL.green, o: 0.8, d: leaf }] }, `translate(${R * 0.55} ${-R * 1.85}) rotate(10)`),
  );
}

/** The treasure cart, side view, wheels on y = 0, about 150 long with its shaft to the left. */
export function cart() {
  const bed = 'M-58 -64L62 -64L58 -38L-54 -38Z';
  const shaft = 'M-56 -52L-96 -40M-56 -46L-96 -36';
  const wheel = (x) => dot(x, -22, 22);
  const spokes = (x) => `M${x - 20} -22L${x + 20} -22M${x} -42L${x} -2M${x - 14} -36L${x + 14} -8M${x + 14} -36L${x - 14} -8`;
  const sack = (x, y, w, h) =>
    `M${x - w} ${y}C${x - w - 3} ${y - h * 0.6} ${x - w} ${y - h} ${x} ${y - h}C${x + w} ${y - h} ${x + w + 3} ${y - h * 0.6} ${x + w} ${y}C${x + w * 0.5} ${y + 2} ${x - w * 0.5} ${y + 2} ${x - w} ${y}Z`;
  const s1 = sack(-36, -64, 17, 30);
  const s2 = sack(-4, -64, 16, 34);
  const s3 = sack(-20, -92, 14, 26);
  const pot = 'M22 -64C14 -70 14 -84 22 -90L22 -95L40 -95L40 -90C48 -84 48 -70 40 -64Z';
  const coins = dot(52, -70, 5) + dot(46, -66, 5) + dot(56, -77, 5);
  const jewel = 'M31 -104L36 -110L42 -104L36.5 -96Z';
  return {
    lines: [shaft, bed, wheel(-30), wheel(36), s1, s2, s3, pot],
    fine: [
      spokes(-30),
      spokes(36),
      'M-58 -52L60 -52',
      'M-44 -84q8 3 16 0M-12 -88q8 3 16 0M-26 -108q6 3 12 0',
      'M-47 -64q-1 -14 2 -26M-25 -64q1 -14 -2 -26M-14 -64q-1 -16 2 -30M6 -64q1 -16 -2 -30',
      coins,
      jewel,
      'M24 -86q8 -3 14 0',
    ],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: `${bed}M-56 -52L-96 -40L-96 -36L-56 -46Z` },
      { c: PAL.ochre, o: 0.55, d: s1 + s3 },
      { c: PAL.ochre, o: 0.55, d: s2 },
      { c: PAL.red, o: 0.75, d: pot },
      { c: PAL.ochre, o: 0.95, d: coins },
      { c: PAL.sky, o: 0.95, d: jewel },
      { c: PAL.grey, o: 0.5, d: wheel(-30) + wheel(36) },
    ],
    glints: [dot(33, -104, 1), dot(26, -80, 1.4)],
  };
}
