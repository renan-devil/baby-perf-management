import { PAL } from '../lib.mjs';
import { dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Wolf and the Dog: the thin wild wolf and the plump, shiny farm dog, shared by the two
// pictures. Each is drawn once here and placed in each picture with a transform (place). The build
// only draws files named <n>.mjs, so this file is not a picture.

export { compose, place, merge, dot, oval, limb } from '../stone-soup/characters.mjs';

// ---------------------------------------------------------------------------------------------
// The wolf, side-on and facing right (between his feet at 0,0), about 160 long and 120 tall: a
// lean grey body with a tucked-up belly and ribs showing, long thin legs, a low bushy tail, and a
// long narrow head with pointed ears.
const wBody =
  'M50 -79C48 -68 44 -56 38 -46C28 -40 16 -46 4 -52C-12 -57 -30 -54 -42 -50C-52 -50 -54 -60 -50 -66C-40 -76 -14 -73 6 -73C20 -73 30 -80 42 -90';
const wLegs = [
  limb([[-46, -54, 9], [-52, -34, 6], [-50, -14, 4.5], [-48, -4, 4.5], [-42, -1, 4.5]]),
  limb([[40, -50, 7], [44, -28, 5], [46, -8, 4.5], [52, -1, 4.5]]),
];
const wNearLegs = [
  limb([[-38, -56, 11], [-32, -36, 7], [-40, -16, 5], [-38, -4, 5], [-32, -1, 5]]),
  limb([[30, -50, 8], [30, -26, 5.5], [30, -6, 5], [36, -1, 5]]),
];
// the body's wash stops where the head begins, so the two washes do not darken the neck
const wBodyWash =
  'M-50 -66C-40 -76 -14 -73 6 -73C20 -73 30 -80 42 -90L50 -79C48 -68 44 -56 38 -46C28 -40 16 -46 4 -52C-12 -57 -30 -54 -42 -50C-52 -50 -54 -60 -50 -66Z';
const wTail = limb([[-50, -64, 7], [-62, -56, 11], [-68, -40, 10], [-66, -24, 4]]);
const wRibs = 'M8 -70C4 -64 4 -58 8 -53M16 -71C12 -65 12 -58 16 -52M24 -72C20 -66 20 -58 24 -51';
const wHip = 'M-42 -70C-36 -74 -28 -72 -26 -66';
const wFur = 'M36 -46l-2 5l-2 -4M24 -45l-1 4l-3 -3M-20 -55l-1 4l-2 -3M-62 -40l-5 1M-66 -30l-4 2';
const wPaws = 'M-34 -1l3 1M38 -1l3 1M54 -1l3 1M-40 -1l3 1';

// The head (pivots at its neck, 50,-82), with the snout's tip at about 94,-83.
const wHead = 'M44 -96C48 -106 58 -108 66 -102C72 -98 76 -94 80 -91L92 -86C95 -84 94 -80 90 -79L72 -77C62 -74 50 -76 44 -82C41 -86 41 -92 44 -96Z';
const wEars = ['M47 -100L45 -120L57 -104Z', 'M56 -104L61 -122L67 -101Z'];
const wInner = 'M48.5 -103L47.5 -114L53 -105ZM58.5 -105L61 -115L64 -103Z';
const W_EYE = [64, -94];
const wNose = oval(92, -83, 3, 2.6);
const wMouth = 'M90 -79C82 -78 74 -78 68 -80';
const wCheek = 'M52 -80l-4 3M56 -78l-3 4';
export const W_EYE_AT = W_EYE;
export const W_PIVOT = [50, -82];

/**
 * The wolf. mood: 'hungry' (a sad, slanted brow, a hungry drip at his mouth), 'stare' (brow raised,
 * eye wide). head: how far his head turns down (+) or up (-), in degrees. look: the pupil's shift.
 */
export function wolf({ mood = 'hungry', head = 0, look = [1.2, 0] } = {}) {
  const [ex, ey] = W_EYE;
  const fine = [wMouth, wCheek, wInner];
  if (mood === 'stare') fine.push('M58 -101C61 -104 66 -104 70 -101');
  else fine.push('M58 -99L70 -101.5', 'M78 -78c0 3 0 5 -1 7');
  const h = {
    lines: [wHead, ...wEars],
    fine: [...fine, dot(ex, ey, 3.6)],
    washes: [
      { c: PAL.slate, o: 0.6, d: wHead + wEars.join('') },
      { c: PAL.rose, o: 0.55, d: wInner },
      { c: PAL.ink, o: 0.85, d: wNose },
    ],
    whites: [dot(ex, ey, 3.6)],
    fills: [wNose, dot(ex + look[0], ey + look[1], 2)],
    glints: [dot(ex + look[0] - 0.6, ey + look[1] - 0.7, 0.6)],
  };
  const body = {
    lines: [...wLegs, wTail, wBody, ...wNearLegs],
    fine: [wRibs, wHip, wFur, wPaws],
    washes: [
      { c: PAL.slate, o: 0.5, d: wLegs.map((d) => `${d}Z`).join('') },
      { c: PAL.slate, o: 0.6, d: wBodyWash + wTail + 'Z' },
      { c: PAL.slate, o: 0.55, d: wNearLegs.map((d) => `${d}Z`).join('') },
      { c: PAL.grey, o: 0.5, d: 'M34 -48C24 -44 14 -48 4 -54C14 -56 26 -54 34 -48Z' },
    ],
  };
  return merge(body, place(h, `rotate(${head} ${W_PIVOT[0]} ${W_PIVOT[1]})`));
}

// ---------------------------------------------------------------------------------------------
// The dog, side-on and facing left (between his feet at 0,0), about 140 long and 105 tall: a big
// round golden body on short stubby legs, a round head with a short muzzle and a floppy russet
// ear, a happy closed eye and a tail held high. His neck (where the collar goes) is at about -30,-74.
const dBody = oval(2, -46, 46, 31);
const dLegs = [
  limb([[-22, -24, 11], [-22, -8, 10], [-26, -1, 10]]),
  limb([[34, -26, 11], [36, -8, 10], [32, -1, 10]]),
];
const dNearLegs = [
  limb([[-34, -26, 12], [-34, -8, 11], [-38, -1, 11]]),
  limb([[22, -24, 12], [22, -8, 11], [18, -1, 11]]),
];
const dHead =
  'M-28 -92C-38 -100 -56 -98 -63 -88C-67 -82 -73 -80 -78 -76C-83 -70 -79 -61 -70 -61C-62 -59 -54 -56 -44 -58C-32 -60 -22 -68 -23 -80C-24 -86 -26 -89 -28 -92Z';
const dEar = limb([[-46, -97, 12], [-38, -92, 16], [-35, -80, 15], [-37, -68, 9]]);
const dTail = limb([[44, -58, 8], [54, -72, 7], [58, -86, 5.5], [54, -96, 4]]);
const dNose = oval(-79, -73, 3.4, 3);
const dEye = 'M-58 -82q4 -4.5 8 0';
const dBrow = 'M-60 -89q4 -2 8 0';
const dMouth = 'M-77 -66C-71 -61 -65 -62 -61 -66';
const dTongue = 'M-71 -63C-72 -57 -66 -56 -66 -62Z';
const dWag = 'M44 -100q-5 4 -3 11M64 -96q4 3 2 9';
const dToes = 'M-42 -1l0 -4M-38 -1l0 -4M14 -1l0 -4M18 -1l0 -4';
// the shine of his glossy coat: curved paper highlights and little twinkles
const twinkle = (x, y, s) => `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}`;
// The head is drawn above, then set on his neck (HEAD_AT) and turned at D_PIVOT to lift his chin.
const HEAD_AT = 'translate(-12 -10)';
export const D_PIVOT = [-40, -80];
// his short thick neck, with the throat underneath
const dNeckBack = 'M-40 -98C-30 -92 -24 -84 -20 -73';
const dThroat = 'M-58 -68C-52 -62 -46 -58 -40 -56';
const dNeck = 'M-40 -98C-30 -92 -24 -84 -20 -73L-30 -62L-40 -56C-46 -58 -52 -62 -58 -68L-50 -84Z';
// The bare, rubbed patch round his neck where the collar goes: a pale band with worn-away fur.
const dPatch = 'M-31 -93C-37 -83 -44 -71 -53 -62L-41 -56C-35 -63 -26 -71 -18 -76Z';
export const D_PATCH = [-36, -70];
const dPatchEdges = 'M-31 -93C-37 -83 -44 -71 -53 -62M-18 -76C-26 -71 -35 -63 -41 -56';
const dPatchMarks = 'M-30 -84l5 1M-34 -77l6 2M-39 -70l6 2M-44 -64l5 2M-25 -78l1 -1M-40 -62l1 1M-30 -72l1 1';

/**
 * The dog. patch: show the bare collar patch on his neck. shine: little twinkles round his coat.
 * head: how far he lifts his chin (-) or drops it (+), in degrees, which shows off his neck.
 */
export function dog({ patch = false, shine = true, head = 0 } = {}) {
  const h = {
    lines: [dHead, dEar],
    fine: [dEye, dBrow, dMouth],
    washes: [
      { c: PAL.ochre, o: 0.8, d: dHead },
      { c: PAL.terracotta, o: 0.75, d: `${dEar}Z` },
      { c: PAL.rose, o: 0.5, d: oval(-62, -70, 4.5, 3) },
      { c: PAL.red, o: 0.7, d: dTongue },
    ],
    whites: ['M-62 -94C-56 -97 -48 -97 -42 -95C-48 -95 -56 -94 -62 -94Z'],
    fills: [dNose],
    glints: [dot(-80.5, -74.5, 0.9)],
    once: [dTongue],
  };
  const fine = [dToes, dWag];
  const whites = ['M-14 -72C0 -76 18 -74 30 -66C18 -70 2 -71 -14 -72Z'];
  const washes = [
    { c: PAL.ochre, o: 0.62, d: dLegs.map((d) => `${d}Z`).join('') },
    { c: PAL.ochre, o: 0.8, d: dBody + dTail + 'Z' + dNeck },
    { c: PAL.ochre, o: 0.8, d: dNearLegs.map((d) => `${d}Z`).join('') },
    { c: PAL.terracotta, o: 0.45, d: oval(10, -50, 14, 10) },
  ];
  const lines = [...dLegs, dTail, dBody, dNeckBack, dThroat, ...dNearLegs];
  if (patch) {
    whites.push(dPatch);
    lines.push(dPatchEdges);
    fine.push(dPatchMarks);
  }
  if (shine) fine.push(twinkle(-8, -94, 5), twinkle(52, -40, 4), twinkle(-58, -40, 3.5));
  const body = { lines, fine, washes, whites };
  return merge(body, place(h, `rotate(${-head} ${D_PIVOT[0]} ${D_PIVOT[1]}) ${HEAD_AT}`));
}
