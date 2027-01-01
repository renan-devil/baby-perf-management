import { PAL, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Clumsy Hans: Hans (cheerful and scruffy, in a patched green jacket), his billy goat, his two clever
// brothers (one with a fat book, one with a fancy tie) and their black and white horses, the
// Princess, the floppy rag crow, the old wooden shoe and the mud. Each is drawn once here and placed
// in each picture with a transform (place); flip with scale(-1 1). The build only draws files named
// <n>.mjs, so this file is not a picture. Standing people have their feet at y = 0 and look at us.

export { at, compose, dot, merge, oval, place };

const Z = (d) => `${d}Z`;
const close = (list) => list.map(Z).join('');

/** An arm (limb along pts) in a sleeve of colour c, with a round hand at its end. */
function arm(pts, c, o = 0.6, r = 4.4) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [{ c, o, d: Z(d) }, { c: PAL.rose, o: 0.6, d: h }] };
}

/** Where a hand is: the last point of an arm. */
export const handOf = (arms, i) => arms[i][arms[i].length - 1].slice(0, 2);

// Mud: a muddy brown, made of terracotta with a little ink.
const mudWash = (d, o = 1) => [
  { c: PAL.terracotta, o: 0.7 * o, d },
  { c: PAL.ink, o: 0.45 * o, d },
];

// =============================================================================================
// FACES: eyes at (±ex, ey), mouth at my, w half the mouth's width. mood: 'grin' (eyes open and bright,
// a huge open grin with teeth), 'laugh' (eyes squeezed shut in a smile, mouth wide open), 'smug'
// (eyelids half down, a small pleased smile), 'read' (looking down), 'yuck' (eyes screwed shut, a
// wobbly mouth), 'happy' (eyes open, a smile).
// =============================================================================================
function face({ mood, ex, ey, my, w = 6, r = 1.9, look = [0, 0] }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const [lx, ly] = look;
  const eyes = (rr = r, dy = 0) => {
    fills.push(dot(-ex + lx, ey + ly + dy, rr), dot(ex + lx, ey + ly + dy, rr));
    glints.push(dot(-ex + lx - 0.5, ey + ly + dy - 0.6, 0.55), dot(ex + lx - 0.5, ey + ly + dy - 0.6, 0.55));
  };
  const openMouth = (h) =>
    `M${-w} ${my}C${-w * 0.7} ${my + h} ${w * 0.7} ${my + h} ${w} ${my}C${w * 0.4} ${my + 1.2} ${-w * 0.4} ${my + 1.2} ${-w} ${my}Z`;
  if (mood === 'grin') {
    eyes(r + 0.2);
    fine.push(`M${-ex - 3} ${ey - 5.5}q3 -2.6 6 0M${ex - 3} ${ey - 5.5}q3 -2.6 6 0`);
    const mouth = openMouth(10);
    fine.push(mouth, `M${-w + 1.6} ${my + 2.6}C${-w * 0.3} ${my + 3.6} ${w * 0.3} ${my + 3.6} ${w - 1.6} ${my + 2.6}`);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
    whites.push(`M${-w + 0.8} ${my + 0.5}C${-w * 0.4} ${my + 1.6} ${w * 0.4} ${my + 1.6} ${w - 0.8} ${my + 0.5}L${w - 1.6} ${my + 2.8}C${w * 0.3} ${my + 3.8} ${-w * 0.3} ${my + 3.8} ${-w + 1.6} ${my + 2.8}Z`);
    // dimples at the corners
    fine.push(`M${-w - 1.5} ${my - 1.5}q-1 1.5 0 3M${w + 1.5} ${my - 1.5}q1 1.5 0 3`);
  } else if (mood === 'laugh') {
    fine.push(`M${-ex - 3} ${ey}q3 -3.6 6 0M${ex - 3} ${ey}q3 -3.6 6 0`, `M${-ex - 3} ${ey - 6}q3 -2.4 6 0M${ex - 3} ${ey - 6}q3 -2.4 6 0`);
    const mouth = openMouth(11);
    fine.push(mouth);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
    whites.push(`M${-w + 0.8} ${my + 0.5}C${-w * 0.4} ${my + 1.6} ${w * 0.4} ${my + 1.6} ${w - 0.8} ${my + 0.5}L${w - 1.6} ${my + 2.4}C${w * 0.3} ${my + 3.4} ${-w * 0.3} ${my + 3.4} ${-w + 1.6} ${my + 2.4}Z`);
  } else if (mood === 'smug') {
    eyes(r * 0.9, 0.7);
    fine.push(`M${-ex - 3.2} ${ey - 0.4}l6.4 0M${ex - 3.2} ${ey - 0.4}l6.4 0`, `M${-ex - 3} ${ey - 6}q3 -2.6 6 0M${ex - 3} ${ey - 6}q3 -2.6 6 0`);
    fine.push(`M${-w + 2} ${my + 0.6}q${w - 1} 3 ${2 * w - 3} -1.6`);
  } else if (mood === 'read') {
    eyes(r * 0.9, 1.6);
    fine.push(`M${-ex - 3.2} ${ey + 0.4}q3.2 -1.6 6.4 0M${ex - 3.2} ${ey + 0.4}q3.2 -1.6 6.4 0`, `M${-ex - 3} ${ey - 6}q3 -2 6 0M${ex - 3} ${ey - 6}q3 -2 6 0`);
    fine.push(`M${-w + 2.5} ${my + 1}q${w - 2.5} 1.6 ${2 * w - 5} 0`);
  } else if (mood === 'yuck') {
    fine.push(`M${-ex - 3} ${ey - 1.6}l6 1.6l-6 1.6M${ex + 3} ${ey - 1.6}l-6 1.6l6 1.6`, `M${-ex - 3.5} ${ey - 7}l6 2.4M${ex + 3.5} ${ey - 7}l-6 2.4`);
    fine.push(`M${-w + 1} ${my + 2}q1.5 -2 3 0q1.5 2 3 0q1.5 -2 3 0q1.5 2 3 0`);
  } else {
    eyes();
    fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes, whites };
}

// =============================================================================================
// HANS (feet at 0,0), about 128 tall: a round freckled face with a huge grin and sticking-out ears,
// a shock of untidy straw-coloured hair, a green jacket a little too small with a rose patch on his
// chest and an ochre patch on his tummy, a string belt, baggy slate trousers with a sky patch on the
// knee, and big old boots. Head at HANS_HEAD; shoulders at (±17, -86); hips at (0, -46).
// legs: 'stand' or 'ride' (sitting astride the goat, seen from the side: only his near leg shows,
// hanging down). mud: his breast pocket (our right) stuffed with mud.
// =============================================================================================
export const HANS_HEAD = [0, -106];
export const HANS_SEAT = [0, -46];
const hFace = oval(0, 0, 15, 16);
const hEars = 'M-14 -3C-21 -6 -22 5 -14 5M14 -3C21 -6 22 5 14 5';
// spiky untidy hair, falling over his forehead in points
const hHair =
  'M-15 -1C-19 -6 -20 -12 -17 -16L-24 -18L-15 -21L-19 -28L-9 -24L-8 -33L-2 -25L3 -34L6 -25L14 -31L13 -22L22 -23L16 -16C19 -12 18 -6 15 -1C13 -6 11 -9 9 -10L8 -5L5 -10L2 -6L0 -11L-3 -5L-5 -11L-8 -6L-9 -10C-12 -8 -14 -5 -15 -1Z';
const hHairStrands = 'M-6 -19q2 -3 5 -4M4 -20q3 -1 5 1M-12 -14q1 -3 4 -5';
const hNose = 'M-1 2q2 3 0 4';
const hFreckles = 'M-11 5l0.1 0M-9 7l0.1 0M-12 8l0.1 0M11 5l0.1 0M9 7l0.1 0M12 8l0.1 0';

export function hansHead({ mood = 'grin' } = {}) {
  const m = face({ mood, ex: 5.5, ey: -3, my: 6, w: 7.5 });
  return {
    lines: [hFace, hHair],
    fine: [hEars, hHairStrands, hNose, ...m.fine],
    once: [hFreckles],
    washes: [
      { c: PAL.rose, o: 0.3, d: hFace },
      { c: PAL.rose, o: 0.5, d: `${hEars}` },
      { c: PAL.ochre, o: 0.85, d: hHair },
      { c: PAL.rose, o: 0.65, d: dot(-10, 6, 3) + dot(10, 6, 3) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

const hJacket = 'M-15 -90C-24 -87 -26 -74 -25 -60L-24 -44C-10 -42 10 -42 24 -44L25 -60C26 -74 24 -87 15 -90C6 -93 -6 -93 -15 -90Z';
const hShirt = 'M-7 -91L0 -78L7 -91C3 -93 -3 -93 -7 -91Z';
const hPatch1 = 'M-20 -80L-10 -81L-9 -70L-19 -69Z';
const hPatch2 = 'M4 -62L14 -63L15 -53L5 -52Z';
const hStitch1 = 'M-19 -82l0 3M-14 -83l0 3M-21 -75l3 0M-11 -71l0 3M-17 -71l0 3';
const hStitch2 = 'M6 -64l0 3M11 -65l0 3M16 -59l-3 0M8 -54l0 3M13 -55l0 3';
const hBelt = 'M-24 -50C-10 -48 10 -48 24 -50';
const hPocket = 'M6 -64L6 -78L22 -79L22 -64Z';
// the mud bulging out of the pocket and dribbling down
const hMud = 'M4 -77C2 -84 9 -89 13 -85C16 -92 26 -90 25 -83C28 -80 27 -76 24 -75C24 -71 24 -66 22 -65C20 -64 20 -67 20 -70L19 -74C17 -73 15 -73 13 -74C13 -69 12 -65 10 -66C8 -67 9 -71 9 -74C7 -74 6 -74 6 -73C6 -71 5 -69 4 -70C3 -72 3 -75 4 -77Z';

const hLegsStand = [
  [[-9, -46, 13], [-10, -24, 12], [-10, -6, 11]],
  [[9, -46, 13], [10, -24, 12], [10, -6, 11]],
];
const hBootsStand = 'M-17 -7C-19 -1 -19 2 -14 2L-3 2C-2 -2 -3 -5 -4 -7ZM17 -7C19 -1 19 2 14 2L3 2C2 -2 3 -5 4 -7Z';
// riding: the near leg, thigh forward and the shin hanging down; a boot at the end
const H_LEG_RIDE = [[0, -50, 16], [12, -42, 14], [16, -20, 12.5], [15, 4, 11.5]];
const H_BOOT_RIDE = 'M8 2C7 8 8 11 13 11L26 11C27 7 24 4 21 2Z';

export const HANS_ARMS = {
  down: [
    [[-17, -86, 9], [-26, -68, 8.5], [-26, -50, 8]],
    [[17, -86, 9], [26, -68, 8.5], [26, -50, 8]],
  ],
  // waving something high above his head (our left hand), holding the goat's horn (our right)
  wave: [
    [[-17, -86, 9], [-36, -100, 8.5], [-40, -120, 8]],
    [[17, -86, 9], [30, -76, 8.5], [42, -74, 8]],
  ],
  // holding something up proudly (our left), the other hand on the goat's horn
  show: [
    [[-17, -86, 9], [-36, -92, 8.5], [-44, -112, 8]],
    [[17, -86, 9], [30, -76, 8.5], [42, -74, 8]],
  ],
  // riding in: one hand up in greeting, the other on the goat's horn
  hello: [
    [[-17, -86, 9], [-34, -100, 8.5], [-40, -122, 8]],
    [[17, -86, 9], [30, -76, 8.5], [42, -74, 8]],
  ],
  // laughing: holding the shoe out (our right), the other hand on his tummy
  laugh: [
    [[-17, -86, 9], [-26, -70, 8.5], [-10, -60, 8]],
    [[17, -86, 9], [32, -84, 8.5], [44, -94, 8]],
  ],
};

export function hans({ mood = 'grin', arms = HANS_ARMS.down, legs = 'stand', mud = false, tilt = 0 } = {}) {
  const body = {
    lines: [hJacket, hPatch1, hPatch2],
    fine: [hShirt, hStitch1, hStitch2, hBelt, 'M0 -78L0 -50', dot(-3, -60, 1) + dot(-3, -70, 1)],
    washes: [
      { c: PAL.green, o: 0.75, d: hJacket },
      { c: PAL.rose, o: 0.85, d: hPatch1 },
      { c: PAL.ochre, o: 0.9, d: hPatch2 },
      { c: PAL.ochre, o: 0.9, d: 'M-24 -51C-10 -49 10 -49 24 -51L24 -48C10 -46 -10 -46 -24 -48Z' },
    ],
    whites: [hShirt],
  };
  if (mud) {
    body.lines.push(hPocket, hMud);
    body.washes.push({ c: PAL.green, o: 0.5, d: hPocket }, ...mudWash(hMud, 1.2));
    body.fine = [...body.fine, 'M9 -83q3 -2 6 0M17 -87q3 -1 5 1'];
  }
  let legParts;
  if (legs === 'ride') {
    const leg = limb(H_LEG_RIDE);
    legParts = {
      lines: [leg, H_BOOT_RIDE],
      fine: ['M10 -38L20 -39L21 -30L11 -29Z'],
      washes: [
        { c: PAL.slate, o: 0.7, d: Z(leg) },
        { c: PAL.sky, o: 0.9, d: 'M10 -38L20 -39L21 -30L11 -29Z' },
        { c: PAL.ink, o: 0.7, d: H_BOOT_RIDE },
      ],
    };
  } else {
    const legD = hLegsStand.map(limb);
    legParts = {
      lines: [...legD, hBootsStand],
      fine: ['M3 -30L13 -31L14 -21L4 -20Z'],
      washes: [
        { c: PAL.slate, o: 0.7, d: close(legD) },
        { c: PAL.sky, o: 0.9, d: 'M3 -30L13 -31L14 -21L4 -20Z' },
        { c: PAL.ink, o: 0.7, d: hBootsStand },
      ],
    };
  }
  const armParts = arms.map((a) => arm(a, PAL.green, 0.75));
  // elbow patches: a little rose square on each sleeve
  const head = place(hansHead({ mood }), `translate(${HANS_HEAD[0]} ${HANS_HEAD[1]}) rotate(${tilt})`);
  return merge(legParts, body, ...armParts, head);
}

// =============================================================================================
// THE BILLY GOAT (feet at y = 0, facing right), about 125 long and 145 tall to his horn tips: a
// stocky brown goat with two big curled-back grey horns, a long shaggy dark beard, a perky tail, and
// one front leg lifted (clippety-clop). He looks cheerful. rider: leaves gaps in his outline where
// Hans sits and where Hans's leg hangs over his side. Hans sits at GOAT_SEAT.
// =============================================================================================
export const GOAT_SEAT = [-6, -86];
const gTorso =
  'M-46 -60C-54 -72 -46 -88 -28 -88C-8 -90 12 -88 28 -90C42 -91 50 -80 48 -68C46 -56 36 -50 22 -50C4 -48 -16 -48 -32 -50C-40 -52 -44 -55 -46 -60Z';
// the same outline with gaps for the rider (on the back, and where his leg crosses the belly)
const gTorsoRider =
  'M-20 -89C-24 -88.6 -26 -88 -28 -88C-46 -88 -54 -72 -46 -60C-44 -55 -40 -52 -32 -50C-24 -49 -16 -48.6 -12 -48.4M12 -48.6C16 -49 19 -49.6 22 -50C36 -50 46 -56 48 -68C50 -80 42 -91 28 -90C24 -89.8 20 -89.6 14 -89.5';
const gNeckHead =
  'M26 -89C31 -100 36 -110 42 -116C48 -122 58 -120 62 -113C66 -106 72 -100 75 -93C77 -87 70 -83 64 -86C58 -89 54 -91 52 -92C49 -84 47 -76 45 -66';
const gMuzzle = 'M66 -101C72 -98 76 -94 75 -90C74 -86 69 -85 65 -87';
const gBeard = 'M56 -89C54 -80 55 -70 60 -62C61 -68 62 -72 64 -70C64 -76 65 -82 66 -86';
const gEar = 'M42 -108C34 -109 26 -106 21 -101C29 -98 37 -100 43 -103Z';
const gHornNear = 'M45 -116C42 -130 32 -140 18 -140C10 -139 8 -131 14 -128C18 -126 22 -130 20 -133C28 -132 34 -124 37 -113Z';
const gHornFar = 'M53 -118C54 -133 47 -145 33 -148C27 -149 24 -144 28 -141C32 -140 34 -142 34 -144C42 -139 45 -129 44 -117Z';
const gHornRidges = 'M40 -122l-5 3M35 -129l-5 2M28 -135l-3 3M50 -126l-5 2M47 -134l-5 1M41 -141l-3 3';
const gTail = 'M-42 -82C-48 -88 -50 -96 -47 -102C-42 -98 -38 -92 -36 -86';
const gShade = 'M-46 -60C-40 -52 -10 -48 22 -50C38 -50 46 -58 48 -68C38 -60 10 -58 -20 -58C-34 -58 -42 -59 -46 -60Z';
const gShag = 'M-30 -52l-2 5M-20 -50l-1 5M-8 -49l0 5M30 -52l2 5M40 -58l3 4';
const G_LEGS = [
  [[-38, -56, 11], [-40, -30, 6.5], [-38, -5, 5.5]],
  [[-26, -54, 10], [-25, -30, 6.5], [-24, -5, 5.5]],
  [[28, -56, 10], [30, -30, 6.5], [30, -5, 5.5]],
  [[40, -58, 11], [50, -38, 6.5], [44, -22, 5.5]],
];
function hoof(pts) {
  const [x0, y0] = pts[pts.length - 2];
  const [x, y] = pts[pts.length - 1];
  const a = (Math.atan2(y - y0, x - x0) * 180) / Math.PI - 90;
  const t = `translate(${x} ${y}) rotate(${Math.round(a * 10) / 10})`;
  return { shape: transformPath('M-4 -3L4 -3L5 5L-5 5Z', t), split: transformPath('M0 1L0 5', t) };
}
export function goat({ rider = false, hole = '' } = {}) {
  const legs = G_LEGS.map(limb);
  const hooves = G_LEGS.map(hoof);
  const hoofShapes = hooves.map((h) => h.shape).join('');
  // hole: the rider's leg (in goat coordinates), left out of the coat's wash so his trousers keep
  // their own colour
  const torso = `${gTorso}${gTail}Z${hole}`;
  const legD = close(legs);
  return {
    lines: [gTail, ...legs, rider ? gTorsoRider : gTorso, gHornFar, gNeckHead, gEar, gHornNear, gBeard],
    fine: [...hooves.map((h) => h.split), hoofShapes, gMuzzle, gHornRidges, gShag, ...(rider ? [] : ['M-26 -84q12 -3 26 -1'])],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: torso, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.35, d: torso, rule: 'evenodd' },
      { c: PAL.terracotta, o: 0.6, d: legD },
      { c: PAL.ochre, o: 0.35, d: legD },
      { c: PAL.ink, o: 0.25, d: `${gShade}${hole}${legs[0]}Z${legs[1]}Z`, rule: 'evenodd' },
      { c: PAL.terracotta, o: 0.6, d: `${gNeckHead}Z${gEar}` },
      { c: PAL.ochre, o: 0.35, d: `${gNeckHead}Z` },
      { c: PAL.ochre, o: 0.5, d: `${gMuzzle}Z` },
      { c: PAL.ink, o: 0.6, d: `${gBeard}Z` },
      { c: PAL.ink, o: 0.85, d: hoofShapes },
      { c: PAL.grey, o: 0.85, d: `${gHornNear}${gHornFar}` },
      { c: PAL.rose, o: 0.6, d: transformPath(gEar, 'translate(31 -104) scale(0.6) translate(-31 104)') },
    ],
    whites: [dot(52, -107, 3.6)],
    fills: [dot(53, -107, 2.1), dot(72, -95, 1.3)],
    glints: [dot(52.2, -108.2, 0.7)],
    once: ['M47 -113q5 -4 11 -1', 'M66 -89q5 2 9 -2'],
  };
}

/** Hans riding the goat, placed together with the goat's transform gt. */
export function hansOnGoat(gt, opts = {}) {
  const seat = `translate(${GOAT_SEAT[0]} ${GOAT_SEAT[1]}) scale(0.92) translate(${-HANS_SEAT[0]} ${-HANS_SEAT[1]})`;
  const hole = transformPath(`${Z(limb(H_LEG_RIDE))}${H_BOOT_RIDE}`, seat);
  const t = `${gt} ${seat}`;
  return { goat: place(goat({ rider: true, hole }), gt), hans: place(hans({ ...opts, legs: 'ride' }), t), t };
}

// =============================================================================================
// THE BROTHERS (feet at 0,0 standing; hips at (0, -46)), about 130 tall: neat, combed and pleased with
// themselves. who: 'book' (the first brother: round spectacles, dark slate hair with a neat parting,
// a slate suit; he carries a fat red dictionary) or 'tie' (the second brother: slicked brown hair, a
// sky-blue suit and a long fancy red tie with ochre spots). legs: 'stand' or 'ride'.
// =============================================================================================
export const BRO_HEAD = [0, -108];
export const BRO_SEAT = [0, -46];
const bFace = 'M-12 -8C-13 6 -8 17 0 17C8 17 13 6 12 -8C12 -14 -12 -14 -12 -8Z';
const bHair = 'M-13 -2C-15 -14 -8 -20 1 -20C10 -20 15 -14 13 -2C12 -7 10 -10 6 -11C0 -12 -6 -10 -8 -7L-6 -12C-9 -10 -12 -6 -13 -2Z';
const bParting = 'M-6 -12C-4 -16 0 -18 4 -19';
const bEars = 'M-12 -2C-17 -4 -17 5 -12 5M12 -2C17 -4 17 5 12 5';
const bNose = 'M0 0q3 4 0 5';
const bSpecs = `${dot(-5.5, -1, 4.2)}${dot(5.5, -1, 4.2)}M-1.3 -1.5q1.3 -1.4 2.6 0M-9.7 -1.5l-2.5 -1M9.7 -1.5l2.5 -1`;

export function brotherHead({ who = 'book', mood = 'smug' } = {}) {
  const m = face({ mood, ex: 5.5, ey: -1, my: 9, w: 5 });
  const hairC = who === 'book' ? PAL.slate : PAL.terracotta;
  return {
    lines: [bFace, bHair],
    fine: [bEars, bNose, bParting, ...(who === 'book' ? [bSpecs] : ['M-2 -19q4 -4 9 -2']), ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.28, d: Z(bFace) },
      { c: PAL.rose, o: 0.45, d: bEars },
      { c: hairC, o: 0.85, d: bHair },
      ...(who === 'tie' ? [{ c: PAL.ink, o: 0.3, d: bHair }] : []),
      { c: PAL.rose, o: 0.5, d: dot(-8, 7, 2.4) + dot(8, 7, 2.4) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

const bJacket = 'M-14 -91C-22 -88 -23 -76 -22 -62L-21 -44L21 -44L22 -62C23 -76 22 -88 14 -91C6 -94 -6 -94 -14 -91Z';
const bShirt = 'M-7 -92L0 -70L7 -92C3 -94 -3 -94 -7 -92Z';
const bLapels = 'M-7 -92L-10 -80L-4 -78L0 -70M7 -92L10 -80L4 -78L0 -70';
const bButtons = dot(0, -62, 1.1) + dot(0, -53, 1.1);
const bLegsStand = [
  [[-8, -46, 11], [-8, -24, 10], [-8, -6, 9.5]],
  [[8, -46, 11], [8, -24, 10], [8, -6, 9.5]],
];
const bShoesStand = 'M-14 -6C-16 -1 -15 2 -12 2L-2 2L-2 -6ZM14 -6C16 -1 15 2 12 2L2 2L2 -6Z';
const bLegRide = [[0, -48, 12], [10, -40, 11], [12, -20, 10], [10, -4, 9.5]];
const bShoeRide = 'M4 -5C3 0 4 2 8 2L20 2C20 -1 18 -4 15 -5Z';
// the fancy tie: a big knot and a long wide blade with spots
const tieKnot = 'M-4.5 -92L4.5 -92L3 -85L-3 -85Z';
const tieBlade = 'M-3 -85L3 -85L9 -58L0 -50L-9 -58Z';
const spots = (list) => list.map(([x, y]) => dot(x, y, 1.2)).join('');
const tieSpots = spots([[0, -79], [-3, -70], [3, -68], [-2, -60], [4, -61], [-5, -63], [2, -74]]);
// the tie held out by its tip (fixing it)
const tieSwoop = 'M-3 -85L3 -85C6 -79 12 -75 22 -74L29 -67L20 -63C9 -64 -1 -72 -3 -85Z';
const tieSwoopSpots = spots([[1, -80], [6, -74], [12, -70], [18, -68], [23, -67], [9, -66]]);

export const BRO_ARMS = {
  down: [
    [[-15, -88, 8.5], [-24, -70, 8], [-24, -52, 7.5]],
    [[15, -88, 8.5], [24, -70, 8], [24, -52, 7.5]],
  ],
  // holding the open book up in front of his chest by its bottom corners
  book: [
    [[-15, -88, 8.5], [-30, -80, 8], [-31, -68, 7.5]],
    [[15, -88, 8.5], [30, -80, 8], [31, -68, 7.5]],
  ],
  // fixing his tie: one hand at the knot, the other holding the tip of the tie out
  tie: [
    [[-15, -88, 8.5], [-26, -78, 8], [-6, -90, 7.5]],
    [[15, -88, 8.5], [32, -82, 8], [29, -67, 7.5]],
  ],
  // pinching his nose (our left hand), the other hand on the reins
  nose: [
    [[-15, -88, 8.5], [-22, -96, 8], [-3, -106, 7.5]],
    [[15, -88, 8.5], [26, -74, 8], [32, -60, 7.5]],
  ],
};
export const BOOK_AT = [0, -75];

/** The fat red dictionary, open (centre of its spine at 0,0), about 40 wide. */
export function book({ open = true } = {}) {
  if (open) {
    const cover = 'M-21 -12L0 -9L21 -12L22 8L0 11L-22 8Z';
    const pages = 'M-19 -13C-12 -15 -5 -14 0 -10C5 -14 12 -15 19 -13L19 6C12 5 5 6 0 9C-5 6 -12 5 -19 6Z';
    const thick = 'M-22 8L-22 12L0 15L22 12L22 8';
    return {
      lines: [cover, thick, pages],
      fine: ['M0 -10L0 9', 'M-16 -8l12 1M-16 -4l12 1M-16 0l10 1M4 -7l12 -1M4 -3l12 -1M4 1l10 -1'],
      washes: [
        { c: PAL.red, o: 0.8, d: `${cover}${thick}Z` },
      ],
      whites: [pages],
    };
  }
  const d = 'M-14 -20L14 -20L14 20L-14 20Z';
  return {
    lines: [d, 'M-14 20L-10 24L18 24L18 -16L14 -20M14 20L18 24'],
    fine: ['M-10 -12L10 -12M-10 -8L10 -8'],
    washes: [{ c: PAL.red, o: 0.8, d }, { c: PAL.ochre, o: 0.9, d: 'M-10 -13L10 -13L10 -7L-10 -7Z' }],
    whites: ['M-14 20L-10 24L18 24L18 -16L14 -20L14 20Z'],
  };
}

export function brother({ who = 'book', mood = 'smug', arms = BRO_ARMS.down, legs = 'stand', tilt = 0 } = {}) {
  const suit = who === 'book' ? PAL.slate : PAL.sky;
  const so = who === 'book' ? 0.6 : 0.75;
  // behind the book only the bottom of his jacket shows
  const reading = arms === BRO_ARMS.book;
  const body = reading
    ? { lines: ['M-22 -58L-21 -44L21 -44L22 -58'], fine: [], washes: [{ c: suit, o: so, d: bJacket }] }
    : { lines: [bJacket, bLapels], fine: [bShirt, bButtons], washes: [{ c: suit, o: so, d: bJacket }], whites: [bShirt] };
  if (who === 'tie') {
    const swoop = arms === BRO_ARMS.tie;
    const blade = swoop ? tieSwoop : tieBlade;
    body.lines.push(tieKnot, blade);
    body.washes.push({ c: PAL.red, o: 0.85, d: tieKnot + blade });
    body.glints = [swoop ? tieSwoopSpots : tieSpots];
  } else if (!reading) {
    body.fine.push('M-3 -90l3 3l3 -3');
  }
  let legParts;
  if (legs === 'ride') {
    const leg = limb(bLegRide);
    legParts = { lines: [leg, bShoeRide], washes: [{ c: suit, o: so, d: Z(leg) }, { c: PAL.ink, o: 0.75, d: bShoeRide }] };
  } else {
    const legD = bLegsStand.map(limb);
    legParts = { lines: [...legD, bShoesStand], washes: [{ c: suit, o: so, d: close(legD) }, { c: PAL.ink, o: 0.75, d: bShoesStand }] };
  }
  const a = arms;
  const armParts = a.map((pts) => arm(pts, suit, so, 4.2));
  const head = place(brotherHead({ who, mood }), `translate(${BRO_HEAD[0]} ${BRO_HEAD[1]}) rotate(${tilt})`);
  const extras = [];
  if (reading) extras.push(place(book(), `translate(${BOOK_AT[0]} ${BOOK_AT[1]}) scale(1.25)`));
  return merge(legParts, body, ...armParts, head, ...extras);
}

// =============================================================================================
// THE HORSES (hooves at y = 0, facing left), about 190 long: a tall horse with a long neck, a flowing
// mane and tail and a saddle cloth. coat: 'black' (ink wash, black mane, ochre saddle cloth) or 'white'
// (paper with grey shading, grey mane, a green saddle cloth). A rider sits at HORSE_SEAT.
// =============================================================================================
export const HORSE_SEAT = [0, -100];
export function horse({ coat = 'white' } = {}) {
  const body =
    'M22 -104C40 -106 56 -98 56 -84C56 -72 48 -62 38 -60C20 -55 -20 -55 -34 -60C-46 -62 -54 -72 -52 -86C-56 -98 -60 -110 -64 -118C-72 -112 -82 -108 -88 -108C-95 -108 -97 -114 -93 -120C-87 -128 -81 -134 -75 -140L-73 -151L-66 -142C-56 -132 -42 -112 -30 -104C-27 -104 -24 -104 -22 -104';
  const legs = [
    [[-40, -62, 11], [-46, -36, 9], [-52, -14, 8]],
    [[-26, -58, 11], [-24, -32, 9], [-26, -7, 8]],
    [[30, -60, 12], [36, -34, 9], [32, -7, 8]],
    [[44, -66, 12], [56, -42, 9], [66, -30, 8]],
  ];
  const legD = legs.map((l) => limb(l));
  const hooves = legs.map((l) => {
    const [x0, y0] = l[l.length - 2];
    const [x, y] = l[l.length - 1];
    const a = (Math.atan2(y - y0, x - x0) * 180) / Math.PI - 90;
    return transformPath('M-5 -2L-6 6L6 6L5 -2Z', `translate(${x} ${y}) rotate(${Math.round(a * 10) / 10})`);
  });
  const mane = 'M-66 -142C-56 -132 -42 -114 -30 -104C-36 -106 -40 -106 -42 -110C-46 -110 -50 -114 -52 -118C-56 -118 -58 -124 -60 -128C-64 -130 -66 -136 -66 -142Z';
  const tail = 'M55 -92C70 -92 78 -74 76 -50C70 -56 66 -64 63 -70C61 -62 57 -58 54 -56C58 -66 58 -76 54 -84';
  const cloth = 'M-24 -106L-27 -72C-10 -68 10 -68 27 -72L24 -106C10 -108 -10 -108 -24 -106Z';
  const bridle = 'M-67 -136L-90 -115M-75 -128L-62 -117M-62 -117C-50 -104 -40 -92 -36 -86';
  const black = coat === 'black';
  const all = `${body}L22 -104Z${close(legD)}`;
  return {
    lines: [body, ...legD, ...hooves, tail, cloth],
    fine: [mane, bridle, 'M-90 -113c1 1 2 1 3 0', 'M-46 -112l4 -3M-50 -118l3 -3M-56 -124l4 -3', 'M-22 -76C-10 -73 10 -73 22 -76'],
    washes: black
      ? [
          { c: PAL.ink, o: 0.62, d: all },
          { c: PAL.slate, o: 0.4, d: all },
          { c: PAL.ink, o: 0.85, d: hooves.join('') + mane + Z(tail) },
          { c: PAL.ochre, o: 0.9, d: cloth },
          { c: PAL.red, o: 0.85, d: 'M-27 -76C-10 -72 10 -72 27 -76L27 -72C10 -68 -10 -68 -27 -72Z' },
        ]
      : [
          { c: PAL.grey, o: 0.14, d: `${body}L22 -104Z` },
          { c: PAL.grey, o: 0.28, d: close(legD) },
          { c: PAL.ink, o: 0.55, d: hooves.join('') },
          { c: PAL.grey, o: 0.85, d: mane + Z(tail) },
          { c: PAL.green, o: 0.8, d: cloth },
          { c: PAL.ochre, o: 0.95, d: 'M-27 -76C-10 -72 10 -72 27 -76L27 -72C10 -68 -10 -68 -27 -72Z' },
        ],
    fills: [dot(-79, -128, 1.9)],
    glints: [dot(-79.6, -128.7, 0.7)],
  };
}

/** A brother riding his horse, placed together with the horse's transform ht. */
export function brotherOnHorse(ht, opts = {}) {
  const t = `${ht} translate(${HORSE_SEAT[0]} ${HORSE_SEAT[1]}) scale(-1.08 1.08) translate(${-BRO_SEAT[0]} ${-BRO_SEAT[1]})`;
  const coat = opts.who === 'tie' ? 'white' : 'black';
  return { horse: place(horse({ coat }), ht), rider: place(brother({ ...opts, legs: 'ride' }), t), t };
}

// =============================================================================================
// THE PRINCESS (feet at 0,0), about 120 tall standing: long golden hair, a little golden crown with
// a red jewel, rosy cheeks, a long rose dress with a red sash. sit: sitting on a low stool (her head
// 20 lower, her skirt spread over her knees, her shoes peeping out). arms: 'lap' (hands folded on
// her lap), 'tummy' (hugging her tummy as she laughs), 'wave' (one hand up).
// =============================================================================================
export const PR_HEAD = [0, -100];
const prFace = oval(0, 0, 13, 14);
const prTop = 'M-14 1C-17 -13 -9 -19 0 -19C9 -19 17 -13 14 1C12 -5 7 -10 1 -8C-4 -11 -11 -6 -14 1Z';
const prLockL = 'M-13 -2C-20 8 -21 26 -17 40C-13 42 -10 38 -10 32C-11 22 -10 10 -10 2Z';
const prLockR = 'M13 -2C20 8 21 26 17 40C13 42 10 38 10 32C11 22 10 10 10 2Z';
const prCrown = 'M-8 -17L-10 -28L-4 -22L0 -30L4 -22L10 -28L8 -17C3 -19 -3 -19 -8 -17Z';
export function princessHead({ mood = 'happy', look = [0, 0] } = {}) {
  const m = face({ mood, ex: 5, ey: 0, my: 6.5, w: 5, look });
  return {
    lines: [prFace, prTop, prLockL, prLockR, prCrown],
    fine: ['M-6 -12q2 4 1 7M2 -12q2 3 4 5', 'M0 2q1.5 1.5 0 3', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.28, d: prFace },
      { c: PAL.ochre, o: 0.8, d: prTop + prLockL + prLockR },
      { c: PAL.ochre, o: 0.95, d: prCrown },
      { c: PAL.red, o: 0.85, d: dot(0, -22, 1.5) },
      { c: PAL.rose, o: 0.7, d: dot(-8.5, 5.5, 2.6) + dot(8.5, 5.5, 2.6) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export const PR_ARMS = {
  lap: [
    [[-12, -80, 7], [-18, -62, 6.5], [-5, -52, 6]],
    [[12, -80, 7], [18, -62, 6.5], [5, -54, 6]],
  ],
  tummy: [
    [[-12, -80, 7], [-22, -66, 6.5], [-6, -56, 6]],
    [[12, -80, 7], [22, -66, 6.5], [6, -58, 6]],
  ],
};
export function princess({ mood = 'happy', arms = 'lap', sit = false, tilt = 0, look = [0, 0] } = {}) {
  // sitting: everything above her lap drops by 18
  const drop = sit ? 18 : 0;
  const waist = -58 + drop;
  const skirt = sit
    ? `M-13 ${waist}C-28 ${waist + 6} -42 -26 -42 -6C-30 -1 30 -1 42 -6C42 -26 28 ${waist + 6} 13 ${waist}Z`
    : `M-13 ${waist}C-22 -42 -30 -22 -34 -3C-20 1 20 1 34 -3C30 -22 22 -42 13 ${waist}Z`;
  const folds = sit ? 'M-22 -26q-4 10 -6 18M22 -26q4 10 6 18M0 -22l0 16' : 'M-12 -34q-4 14 -8 28M12 -34q4 14 8 28M0 -36l0 30';
  const shoes = sit ? 'M-16 -4C-20 0 -18 3 -12 3L-6 3L-6 -3ZM16 -4C20 0 18 3 12 3L6 3L6 -3Z' : 'M-12 -2C-15 1 -13 3 -9 3L-3 3L-3 -2ZM12 -2C15 1 13 3 9 3L3 3L3 -2Z';
  const lower = {
    lines: [skirt, shoes],
    fine: [folds],
    washes: [
      { c: PAL.rose, o: 0.7, d: skirt },
      { c: PAL.red, o: 0.8, d: shoes },
    ],
  };
  const bodice = 'M-11 -83C-15 -74 -15 -66 -13 -58L13 -58C15 -66 15 -74 11 -83C4 -87 -4 -87 -11 -83Z';
  const sash = 'M-13 -60C-4 -57 4 -57 13 -60L13 -55C4 -52 -4 -52 -13 -55Z';
  const upper = merge(
    {
      lines: [bodice],
      fine: ['M-5 -85q5 5 10 0'],
      washes: [
        { c: PAL.rose, o: 0.7, d: bodice },
        { c: PAL.red, o: 0.8, d: sash },
      ],
    },
    ...PR_ARMS[arms].map((a) => arm(a, PAL.rose, 0.7, 3.8)),
    place(princessHead({ mood, look }), `translate(${PR_HEAD[0]} ${PR_HEAD[1]}) rotate(${tilt})`),
  );
  return merge(lower, place(upper, `translate(0 ${drop})`));
}

// =============================================================================================
// THE RAG CROW (held by the tip of its foot at 0,0; hangs down along +y), about 46 long: a floppy
// old scarecrow crow sewn from black rags, ragged wings with tatters, a stubby ochre beak and a big
// button eye with cross stitches.
// =============================================================================================
export function crow() {
  const body = 'M-2 6C-10 10 -16 20 -14 32C-13 40 -8 46 -2 48C6 50 14 44 14 34C15 24 10 12 4 6Z';
  const head = oval(0, 52, 10, 9);
  const beak = 'M8 50L20 56L8 58Z';
  const wingL = 'M-12 18C-22 20 -30 30 -28 42L-24 38L-22 46L-18 40L-14 46L-12 36Z';
  const wingR = 'M12 18C22 20 30 28 30 40L26 36L24 44L20 38L16 44L14 34Z';
  const legs = 'M0 0L-2 7M0 0L4 6M0 0L-4 1M0 0L4 -1';
  const tatters = 'M-6 44l-2 3M4 46l1 4';
  const all = body + head + wingL + wingR;
  return {
    lines: [wingL, wingR, body, head, beak],
    fine: [legs, tatters, 'M-6 26l6 2M2 34l6 -2', `M-4.5 49.5l3 3M-1.5 49.5l-3 3`],
    washes: [
      { c: PAL.ink, o: 0.72, d: all },
      { c: PAL.slate, o: 0.5, d: all },
      { c: PAL.ochre, o: 0.95, d: beak },
    ],
    glints: [dot(-3, 51, 2.6)],
    fills: [],
  };
}

// =============================================================================================
// THE OLD WOODEN SHOE (the middle of its sole at 0,0, toe pointing right), about 40 long: a chunky
// ochre clog with a turned-up pointed toe, a dark opening on top and a hole in its side. mud: filled
// to the brim with dribbling mud.
// =============================================================================================
export function clog({ mud = false } = {}) {
  const shoe = 'M-20 -2C-22 -10 -20 -18 -14 -20L-4 -20C4 -20 12 -14 18 -10C22 -8 24 -12 24 -16C27 -12 26 -4 20 -1C10 2 -10 2 -20 -2Z';
  const opening = 'M-17 -19C-16 -23 -4 -24 -2 -20C-4 -16 -15 -16 -17 -19Z';
  const hole = 'M8 -9L11 -11L13 -8L16 -10L15 -5L11 -4L9 -6Z';
  const out = {
    lines: [shoe],
    fine: [opening, hole, 'M-19 -6C-8 -3 8 -3 20 -5', 'M4 -16q6 1 10 5'],
    washes: [
      { c: PAL.ochre, o: 0.85, d: shoe },
      { c: PAL.terracotta, o: 0.35, d: 'M-20 -2C-10 2 10 2 20 -1C8 -4 -8 -4 -20 -6Z' },
      { c: PAL.ink, o: 0.75, d: opening + hole },
    ],
  };
  if (mud) {
    const blob = 'M-20 -18C-25 -26 -15 -33 -8 -28C-4 -34 7 -32 6 -24C10 -22 10 -17 6 -16C6 -12 5 -8 3 -9C1 -10 2 -13 2 -16L-4 -16C-4 -11 -6 -7 -8 -8C-10 -9 -9 -13 -9 -16L-14 -16C-14 -12 -16 -9 -18 -10C-20 -12 -19 -15 -20 -18Z';
    out.lines.push(blob);
    out.washes.push(...mudWash(blob));
    out.washes.push(...mudWash('M-6 -8C-8 -6 -8 -3 -6 -3C-4 -3 -4 -6 -6 -8Z'));
    out.fine.push('M-6 -8C-8 -6 -8 -3 -6 -3C-4 -3 -4 -6 -6 -8Z');
  }
  return out;
}

/** A splat of mud (centre 0,0), about 20 wide. */
export function mudSplat(s = 1) {
  const d = `M${f(-10 * s)} 0C${f(-10 * s)} ${f(-5 * s)} ${f(-4 * s)} ${f(-6 * s)} 0 ${f(-4 * s)}C${f(4 * s)} ${f(-7 * s)} ${f(11 * s)} ${f(-4 * s)} ${f(9 * s)} 0C${f(11 * s)} ${f(3 * s)} ${f(4 * s)} ${f(5 * s)} 0 ${f(3 * s)}C${f(-5 * s)} ${f(5 * s)} ${f(-11 * s)} ${f(3 * s)} ${f(-10 * s)} 0Z`;
  return { fine: [d], washes: mudWash(d) };
}

/** Wavy pong lines rising from (x, y), n of them, h tall. */
export function pong(x, y, n = 3, h = 22, gap = 8) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x0 = x + (i - (n - 1) / 2) * gap;
    d += `M${f(x0)} ${f(y)}q-4 ${f(-h / 4)} 0 ${f(-h / 2)}q4 ${f(-h / 4)} 0 ${f(-h / 2)}`;
  }
  return d;
}

// =============================================================================================
// THE FIREPLACE (bottom centre at 0,0), about 108 wide and 154 tall: a stone surround with a mantel
// shelf and a big roaring fire on two logs, throwing up sparks.
// =============================================================================================
export function fireplace() {
  const frame = 'M-54 0L-54 -140L54 -140L54 0';
  const mantel = 'M-62 -140L62 -140L62 -152L-62 -152Z';
  const opening = 'M-38 0L-38 -92C-38 -120 38 -120 38 -92L38 0';
  const stones = 'M-54 -110l16 0M-54 -70l16 0M-54 -30l16 0M38 -110l16 0M38 -70l16 0M38 -30l16 0M-46 -140l0 14M-46 -50l0 14M46 -100l0 14M46 -20l0 14M-20 -140l0 12M20 -140l0 12';
  const logs = 'M-30 -4L20 -16L24 -8L-26 4ZM30 -4L-20 -16L-24 -8L26 4Z';
  const flames =
    'M-34 -6C-40 -30 -34 -50 -26 -66C-24 -54 -20 -48 -16 -50C-20 -70 -12 -88 -2 -104C0 -86 6 -78 10 -72C12 -82 18 -92 22 -98C24 -80 36 -60 34 -40C36 -30 36 -18 32 -6Z';
  const middle = 'M-24 -8C-28 -26 -22 -40 -16 -50C-12 -42 -8 -40 -6 -46C-6 -60 0 -70 4 -78C8 -64 16 -56 18 -60C22 -46 26 -30 22 -8Z';
  const core = 'M-12 -8C-14 -20 -8 -28 -4 -36C0 -28 4 -26 6 -30C10 -22 12 -14 10 -8Z';
  const sparks = 'M-16 -112l-2 -5M8 -116l1 -5M26 -108l3 -4M-30 -98l-3 -3';
  return {
    lines: [frame, mantel, opening, logs],
    fine: [stones, flames, middle],
    once: [sparks],
    washes: [
      { c: PAL.grey, o: 0.55, d: `M-54 0L-54 -140L54 -140L54 0L38 0L38 -92C38 -120 -38 -120 -38 -92L-38 0Z${mantel}` },
      { c: PAL.ink, o: 0.3, d: `${opening}Z` },
      { c: PAL.red, o: 0.9, d: flames },
      { c: PAL.ochre, o: 1, d: middle },
      { c: PAL.ochre, o: 0.8, d: middle },
      { c: PAL.terracotta, o: 0.85, d: logs },
    ],
    whites: [core],
  };
}

/** A drop of sweat (top at 0,0), about 7 tall. */
export const sweat = (x, y, s = 1) =>
  `M${f(x)} ${f(y)}C${f(x + 3 * s)} ${f(y + 4 * s)} ${f(x + 3 * s)} ${f(y + 7 * s)} ${f(x)} ${f(y + 7 * s)}C${f(x - 3 * s)} ${f(y + 7 * s)} ${f(x - 3 * s)} ${f(y + 4 * s)} ${f(x)} ${f(y)}Z`;
